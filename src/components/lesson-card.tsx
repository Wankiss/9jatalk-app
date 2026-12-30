import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';

import { images } from '@/constants/images';
import colors from '@/theme/colors';
import type { LanguageItem, Lesson, Unit } from '@/types/learning';

type LessonCardProps = {
  unit: Unit;
  lesson: Lesson;
  completed: number;
  total: number;
  /** The word the learner will see next. */
  preview: LanguageItem;
  /** Whether the learner has begun this language. */
  started: boolean;
  onPress: () => void;
};

export function LessonCard({ unit, lesson, completed, total, preview, started, onPress }: LessonCardProps) {
  const progress = total > 0 ? completed / total : 0;

  return (
    <View className="rounded-3xl bg-deep p-4">
      <Text className="font-body text-sm text-mint">
        Unit {unit.order} · {unit.title}
      </Text>
      <Text className="font-title text-xl text-white">
        Lesson {lesson.order}: {lesson.title}
      </Text>

      <View className="mt-2 flex-row items-center gap-3">
        <View className="flex-1">
          <Text className="font-lang-bold text-3xl text-white" numberOfLines={2} adjustsFontSizeToFit>{preview.text}</Text>
          <Text className="font-body text-base text-amber">{preview.meaning}</Text>
        </View>

        {/* Sound lines, then the mascot. */}
        <View className="gap-2">
          <View className="h-1 w-3 rotate-[20deg] rounded-full bg-mint" />
          <View className="h-1 w-3 rounded-full bg-mint" />
          <View className="h-1 w-3 -rotate-[20deg] rounded-full bg-mint" />
        </View>
        <Image source={images.logoFace} style={{ width: 72, height: 60 }} contentFit="contain" />
      </View>

      <View className="mt-3 h-2 overflow-hidden rounded-full bg-white/20">
        <View className="h-2 rounded-full bg-amber" style={{ width: `${progress * 100}%` }} />
      </View>
      <View className="mt-1 flex-row justify-between">
        <Text className="font-body text-sm text-mint">
          {completed} of {total} lessons
        </Text>
        <Text className="font-body text-sm text-mint">About {lesson.estimatedMinutes} min</Text>
      </View>

      <Pressable
        className="btn-cta mt-4 flex-row justify-center gap-2 py-3 active:opacity-80"
        onPress={onPress}
        accessibilityRole="button">
        <SymbolView
          name={{ ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' }}
          size={22}
          tintColor={colors['on-fill']}
        />
        <Text className="btn-cta-label">{started ? 'Continue Lesson' : 'Start Lesson'}</Text>
      </Pressable>
    </View>
  );
}
