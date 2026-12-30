import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Celebration } from '@/components/celebration';
import { LessonItemCard } from '@/components/lesson-item-card';
import { LessonProgress } from '@/components/lesson-progress';
import { LessonQuiz } from '@/components/lesson-quiz';
import { images } from '@/constants/images';
import { languages } from '@/data/languages';
import { getLesson } from '@/data/lessons';
import { buildQuiz, hasQuiz, PASS_MARK, type QuizQuestion } from '@/lib/quiz';
import { useLearningStore } from '@/store/learning-store';
import colors from '@/theme/colors';
import type { Lesson } from '@/types/learning';

/** A lesson goes: introduction, one card per item, then a quiz and its result. */
type Step =
  | { name: 'intro' }
  | { name: 'card'; index: number }
  /** Shown after the last card when there is no quiz yet. */
  | { name: 'learnt' }
  | { name: 'quiz'; questions: QuizQuestion[] }
  | { name: 'result'; score: number; total: number };

function leave() {
  if (router.canGoBack()) router.back();
  else router.replace('/learn');
}

/** An unfinished lesson opens where the learner left it. */
function openingStep(lesson: Lesson | undefined): Step {
  if (!lesson) return { name: 'intro' };

  const { spots, completedLessons } = useLearningStore.getState();
  const spot = spots[lesson.id];
  if (spot === undefined || completedLessons[lesson.id]) return { name: 'intro' };

  const cards = lesson.vocabulary.length + lesson.phrases.length;
  if (spot >= cards && hasQuiz(lesson)) return { name: 'quiz', questions: buildQuiz(lesson) };
  return { name: 'card', index: Math.min(spot, cards - 1) };
}

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(id);
  const completeLesson = useLearningStore((state) => state.completeLesson);
  const xp = useLearningStore((state) => state.xp);
  const saveSpot = useLearningStore((state) => state.saveSpot);
  const [step, setStep] = useState<Step>(() => openingStep(lesson));

  if (!lesson) {
    return (
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.cream }}>
        <Text className="heading mb-4 text-center">Lesson not found</Text>
        <PrimaryButton label="Back" onPress={leave} />
      </SafeAreaView>
    );
  }

  const passed = step.name === 'result' && step.score / step.total >= PASS_MARK;
  const items = [...lesson.vocabulary, ...lesson.phrases];
  const startQuiz = () => {
    saveSpot(lesson.id, items.length);
    setStep({ name: 'quiz', questions: buildQuiz(lesson) });
  };
  const languageName = languages.find((language) => language.code === lesson.languageCode)?.name ?? '';
  const showCard = (index: number) => {
    saveSpot(lesson.id, index);
    setStep({ name: 'card', index });
  };
  const keepGoing = (index: number) => {
    if (index + 1 < items.length) showCard(index + 1);
    else if (hasQuiz(lesson)) startQuiz();
    else setStep({ name: 'learnt' });
  };
  const title =
    step.name === 'card' ? (step.index < lesson.vocabulary.length ? 'Vocabulary' : 'Phrases') : lesson.title;
  const finishQuiz = (score: number, total: number) => {
    if (score / total >= PASS_MARK) completeLesson(lesson.id, lesson.xp);
    setStep({ name: 'result', score, total });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.cream }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-2 px-3">
        <Pressable
          className="h-12 w-12 items-center justify-center active:opacity-60"
          onPress={leave}
          accessibilityRole="button"
          accessibilityLabel="Close lesson">
          <SymbolView
            name={{ ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' }}
            size={26}
            tintColor={colors.deep}
          />
        </Pressable>
        <Text className="flex-1 text-center font-title text-xl text-deep" numberOfLines={1}>
          {title}
        </Text>
        <View
          className="min-w-12 flex-row items-center justify-center gap-1 rounded-full bg-deep px-3 py-2"
          accessible
          accessibilityLabel={`${xp} XP`}>
          <SymbolView
            name={{ ios: 'diamond.fill', android: 'diamond', web: 'diamond' }}
            size={16}
            tintColor={colors.amber}
          />
          <Text className="font-body-bold text-sm text-white">{xp}</Text>
        </View>
      </View>

      {step.name !== 'intro' && (
        <View className="px-5 pt-3">
          <LessonProgress
            total={items.length}
            current={step.name === 'card' ? step.index : items.length - 1}
            done={step.name !== 'card'}
          />
        </View>
      )}

      <ScrollView
        contentContainerClassName={`grow gap-4 px-5 py-6 ${step.name === 'card' ? '' : 'justify-center'}`}>
        {step.name === 'intro' && (
          <>
            <Text className="heading text-center">{lesson.goal}</Text>
            {lesson.tip && <Text className="body-text text-center">{lesson.tip}</Text>}
            <Text className="caption text-center">
              {items.length} to learn{hasQuiz(lesson) ? ', then a short quiz' : ''}
            </Text>
            <PrimaryButton label="Start" onPress={() => showCard(0)} />
          </>
        )}

        {step.name === 'card' && (
          <>
            <LessonItemCard item={items[step.index]} languageName={languageName} />
            <View className="mt-auto gap-2">
              <PrimaryButton label="Keep going" onPress={() => keepGoing(step.index)} />
              {step.index > 0 && <SecondaryButton label="Previous" onPress={() => showCard(step.index - 1)} />}
            </View>
          </>
        )}

        {step.name === 'learnt' && (
          <>
            <Text className="heading text-center">All words learnt!</Text>
            <Text className="caption text-center">The quiz opens once these words are added.</Text>
            <PrimaryButton label="Back to lessons" onPress={leave} />
          </>
        )}

        {step.name === 'quiz' && <LessonQuiz questions={step.questions} onFinish={finishQuiz} />}

        {step.name === 'result' && (
          <>
            <Image
              source={passed ? images.mascotCelebrate : images.mascotEncourage}
              style={{ alignSelf: 'center', width: 220, height: 200 }}
              contentFit="contain"
              accessibilityLabel={
                passed ? 'The 9jaTalk mascot jumping for joy' : 'The 9jaTalk mascot giving a thumbs up'
              }
            />
            <Text className="heading text-center">{passed ? 'Lesson complete!' : 'Try again!'}</Text>
            <Text className="body-text text-center">
              You got {step.score} of {step.total} right.
              {passed ? '' : ' Get them all right to complete this lesson.'}
            </Text>
            {passed ? (
              <PrimaryButton label="Back to lessons" onPress={leave} />
            ) : (
              <>
                <PrimaryButton label="Try the quiz again" onPress={startQuiz} />
                <SecondaryButton label="Review the lesson" onPress={() => showCard(0)} />
              </>
            )}
          </>
        )}
      </ScrollView>
      {passed && <Celebration />}
    </SafeAreaView>
  );
}

type ButtonProps = { label: string; onPress: () => void };

function PrimaryButton({ label, onPress }: ButtonProps) {
  return (
    <Pressable className="btn-primary active:opacity-80" onPress={onPress} accessibilityRole="button">
      <Text className="btn-primary-label">{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({ label, onPress }: ButtonProps) {
  return (
    <Pressable className="items-center py-2 active:opacity-60" onPress={onPress} accessibilityRole="button">
      <Text className="font-body-bold text-base text-accent-text">{label}</Text>
    </Pressable>
  );
}
