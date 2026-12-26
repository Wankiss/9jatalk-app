import { SymbolView } from 'expo-symbols';
import { Text, View } from 'react-native';

import { getWeek, toDayKey } from '@/lib/dates';
import colors from '@/theme/colors';

const DAY_LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

type DailyGoalCardProps = {
  lessonsToday: number;
  goal: number;
  activeDays: string[];
  today: Date;
};

export function DailyGoalCard({ lessonsToday, goal, activeDays, today }: DailyGoalCardProps) {
  const todayKey = toDayKey(today);

  return (
    <View className="rounded-3xl bg-white p-4 shadow-sm">
      <View className="flex-row items-center justify-between">
        <Text className="font-title text-lg text-deep">Daily goal</Text>
        <Text className="font-body text-sm text-deep">
          {goal > 0 ? `${Math.min(lessonsToday, goal)} of ${goal} lessons` : 'No goal set'}
        </Text>
      </View>

      {goal > 0 && (
        <View className="mt-3 flex-row gap-1">
          {Array.from({ length: goal }, (_, index) => (
            <View
              key={index}
              className={`h-2 flex-1 rounded-full ${index < lessonsToday ? 'bg-amber' : 'bg-sand'}`}
            />
          ))}
        </View>
      )}

      <View className="mt-4 flex-row justify-between">
        {getWeek(today).map((date, index) => {
          const key = toDayKey(date);
          const done = activeDays.includes(key);
          const isToday = key === todayKey;

          return (
            <View
              key={key}
              className="items-center gap-1"
              accessible
              accessibilityLabel={`${date.toDateString()}${done ? ', done' : ''}`}>
              {done ? (
                <View className="h-8 w-8 items-center justify-center rounded-full bg-brand">
                  <SymbolView
                    name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                    size={18}
                    tintColor={colors.deep}
                  />
                </View>
              ) : isToday ? (
                <View className="h-8 w-8 items-center justify-center rounded-full border-2 border-amber">
                  <View className="h-3 w-3 rounded-full bg-amber" />
                </View>
              ) : (
                <View className="h-8 w-8 rounded-full border-2 border-dashed border-sand" />
              )}
              <Text
                className={`text-xs ${isToday ? 'font-body-bold text-deep' : 'font-body text-text-secondary'}`}>
                {DAY_LETTERS[index]}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
