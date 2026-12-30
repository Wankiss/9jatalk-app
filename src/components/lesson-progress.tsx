import { Text, View } from 'react-native';

/** Numbers under the segments only stay readable up to this many. */
const MAX_NUMBERED = 12;

type LessonProgressProps = {
  total: number;
  /** The word on screen, counting from 0. */
  current: number;
  /** True once the last word has been learnt. */
  done: boolean;
};

/** One segment per word: orange as they are learnt, then all green at the end. */
export function LessonProgress({ total, current, done }: LessonProgressProps) {
  const numbered = total <= MAX_NUMBERED;

  return (
    <View
      className="gap-1"
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={done ? 'All words learnt' : `Word ${current + 1} of ${total}`}>
      <View className={`flex-row ${numbered ? 'gap-2' : 'gap-0.5'}`}>
        {Array.from({ length: total }, (_, index) => (
          <View key={index} className="flex-1 items-center gap-1">
            <View
              className={`h-2 self-stretch rounded-full ${
                done ? 'bg-brand' : index <= current ? 'bg-amber' : 'bg-sand'
              }`}
            />
            {numbered && (
              <Text
                className={`font-body-bold text-sm ${
                  done || index <= current ? 'text-deep' : 'text-text-secondary opacity-50'
                }`}>
                {index + 1}
              </Text>
            )}
          </View>
        ))}
      </View>
      {!numbered && (
        <Text className="caption text-center">
          {done ? total : current + 1} of {total}
        </Text>
      )}
    </View>
  );
}
