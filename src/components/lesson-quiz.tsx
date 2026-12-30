import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import type { QuizQuestion } from '@/lib/quiz';

type LessonQuizProps = {
  questions: QuizQuestion[];
  onFinish: (score: number, total: number) => void;
};

/** One question at a time. The right answer is shown after each choice. */
export function LessonQuiz({ questions, onFinish }: LessonQuizProps) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);

  const question = questions[index];
  const isLast = index === questions.length - 1;

  const choose = (option: string) => {
    setChoice(option);
    if (option === question.answer) setScore(score + 1);
  };

  const next = () => {
    if (isLast) return onFinish(score, questions.length);
    setIndex(index + 1);
    setChoice(null);
  };

  return (
    <View className="gap-3">
      <Text className="caption text-center">
        Question {index + 1} of {questions.length}
      </Text>
      <Text className="caption text-center">
        {question.promptIsLanguage ? 'What does this mean?' : 'Which one means this?'}
      </Text>
      <Text className="mb-2 text-center font-lang-bold text-2xl text-deep">{question.prompt}</Text>

      {question.options.map((option) => {
        const isAnswer = choice !== null && option === question.answer;
        const isWrong = choice === option && option !== question.answer;
        return (
          <Pressable
            key={option}
            className={`rounded-2xl border-2 px-4 py-4 active:opacity-80 ${
              isAnswer ? 'border-brand bg-mint' : isWrong ? 'border-coral bg-coral-soft' : 'border-sand bg-white'
            }`}
            disabled={choice !== null}
            onPress={() => choose(option)}
            accessibilityRole="button">
            <Text className="text-center font-lang text-lg text-deep">{option}</Text>
          </Pressable>
        );
      })}

      {choice !== null && (
        <>
          <Text className="text-center font-body-bold text-base text-deep" accessibilityLiveRegion="polite">
            {choice === question.answer ? 'Correct!' : 'Not quite. The right answer is highlighted.'}
          </Text>
          <Pressable className="btn-primary active:opacity-80" onPress={next} accessibilityRole="button">
            <Text className="btn-primary-label">{isLast ? 'See my result' : 'Next question'}</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}
