import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { Pressable, Text, View } from 'react-native';

import { images } from '@/constants/images';
import colors from '@/theme/colors';
import type { Lesson } from '@/types/learning';

export type LessonStatus = 'completed' | 'current' | 'upcoming';

type LessonRowProps = {
  lesson: Lesson;
  status: LessonStatus;
  /** Shown under the current lesson. */
  currentLabel: string;
  onPress: () => void;
};

export function LessonRow({ lesson, status, currentLabel, onPress }: LessonRowProps) {
  const isCurrent = status === 'current';

  return (
    <Pressable
      className={`flex-row items-center gap-3 rounded-2xl border-2 px-4 py-3 active:opacity-80 ${
        isCurrent ? 'border-brand bg-mint' : 'border-sand bg-white'
      }`}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Lesson ${lesson.order}: ${lesson.title}, ${status}`}>
      <View className="flex-1 gap-1">
        <Text
          className={`font-body text-sm ${isCurrent ? 'text-accent-text' : 'text-text-secondary'}`}>
          Lesson {lesson.order}
        </Text>
        <Text className="font-body-bold text-base text-deep">{lesson.title}</Text>
        <Text
          className={`font-body text-xs ${isCurrent ? 'text-accent-text' : 'text-text-secondary'}`}>
          {isCurrent ? currentLabel : `About ${lesson.estimatedMinutes} min`}
        </Text>
      </View>

      {status === 'completed' && (
        <View className="h-8 w-8 items-center justify-center rounded-full bg-brand">
          <SymbolView
            name={{ ios: 'checkmark', android: 'check', web: 'check' }}
            size={20}
            tintColor={colors.deep}
          />
        </View>
      )}
      {isCurrent && (
        <Image source={images.logoFace} style={{ width: 48, height: 40 }} contentFit="contain" />
      )}
      {status === 'upcoming' && (
        // Not a lock: every lesson can be opened.
        <SymbolView
          name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
          size={24}
          tintColor={colors['text-secondary']}
        />
      )}
    </Pressable>
  );
}
