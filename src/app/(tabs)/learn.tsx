import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LessonRow, type LessonStatus } from '@/components/lesson-row';
import { images } from '@/constants/images';
import { DEFAULT_LANGUAGE, getLanguage } from '@/data/languages';
import { getLessons, getUnits } from '@/data/lessons';
import { useSelectedLanguage } from '@/hooks/use-selected-language';
import { findResumeLesson } from '@/lib/resume';
import { useLearningStore } from '@/store/learning-store';
import colors from '@/theme/colors';

const SECTIONS = ['Lessons', 'Practice'] as const;

export default function LearnScreen() {
  const language = getLanguage(useSelectedLanguage() ?? DEFAULT_LANGUAGE);
  const { hydrated, completedLessons, lastLessons, spots } = useLearningStore();
  const [section, setSection] = useState<(typeof SECTIONS)[number]>('Lessons');

  if (!hydrated) {
    return (
      <View className="screen items-center justify-center">
        <ActivityIndicator size="large" color={colors.deep} />
      </View>
    );
  }

  const lessons = getLessons(language.code);
  const units = getUnits(language.code);
  // Where the learner stopped, the same lesson Home offers.
  const current = findResumeLesson(lessons, completedLessons, lastLessons[language.code]);
  const unit = units.find((item) => item.id === current.unitId) ?? units[0];
  const unitLessons = lessons.filter((lesson) => lesson.unitId === unit.id);
  const completed = unitLessons.filter((lesson) => completedLessons[lesson.id]).length;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.cream }}>
      <StatusBar style="dark" />
      <ScrollView contentContainerClassName="pb-6">
        <View className="flex-row items-center gap-1 px-3 pt-2">
          <Pressable
            className="h-12 w-12 items-center justify-center active:opacity-60"
            onPress={() => router.navigate('/')}
            accessibilityRole="button"
            accessibilityLabel="Back to Home">
            <SymbolView
              name={{ ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' }}
              size={30}
              tintColor={colors.deep}
            />
          </Pressable>
          <View className="flex-1">
            <Text className="font-title text-2xl text-deep">{unit.title}</Text>
            <Text className="font-body text-sm text-text-secondary">
              Unit {unit.order} • {completed} / {unitLessons.length} lessons
            </Text>
          </View>
        </View>

        {/* Scene: the landscape with the mascot in front of it. */}
        <View className="-mt-4 h-52 justify-end">
          <Image
            source={images.nigeriaLandscape}
            style={{ position: 'absolute', bottom: 0, width: '100%', height: '100%' }}
            contentFit="cover"
            contentPosition="bottom"
          />
          <Image
            source={images.mascotEncourage}
            style={{ alignSelf: 'center', width: 160, height: 129 }}
            contentFit="contain"
            accessibilityLabel="The 9jaTalk mascot giving a thumbs up"
          />
        </View>

        <View className="-mt-2 mx-4 flex-row rounded-2xl bg-sand p-1" accessibilityRole="tablist">
          {SECTIONS.map((name) => {
            const selected = name === section;
            return (
              <Pressable
                key={name}
                className={`flex-1 items-center rounded-xl border-b-4 py-3 ${
                  selected ? 'border-brand bg-white' : 'border-transparent'
                }`}
                onPress={() => setSection(name)}
                accessibilityRole="tab"
                accessibilityState={{ selected }}>
                <Text
                  className={`font-body-bold text-base ${selected ? 'text-accent-text' : 'text-text-secondary'}`}>
                  {name}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View className="mt-4 gap-3 px-4">
          {section === 'Practice' ? (
            <Text className="caption py-8 text-center">Practice activities are coming soon.</Text>
          ) : (
            units.map((item) => (
              <View key={item.id} className="gap-3">
                <View className="pt-2">
                  <Text className="font-title text-xl text-deep">
                    Unit {item.order}: {item.title}
                  </Text>
                  <Text className="font-body text-sm text-text-secondary">{item.description}</Text>
                </View>
                {lessons
                  .filter((lesson) => lesson.unitId === item.id)
                  .map((lesson) => {
                    const status: LessonStatus = completedLessons[lesson.id]
                      ? 'completed'
                      : lesson.id === current.id
                        ? 'current'
                        : 'upcoming';
                    return (
                      <LessonRow
                        key={lesson.id}
                        lesson={lesson}
                        status={status}
                        currentLabel={
                          completed > 0 || spots[current.id] !== undefined ? 'In progress' : 'Start here'
                        }
                        onPress={() =>
                          router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })
                        }
                      />
                    );
                  })}
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
