import { useUser } from '@clerk/expo';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { DailyGoalCard } from '@/components/daily-goal-card';
import { LanguageEmblem } from '@/components/language-emblem';
import { LessonCard } from '@/components/lesson-card';
import { DEFAULT_LANGUAGE, getLanguage } from '@/data/languages';
import { getLessons, getUnits } from '@/data/lessons';
import { useLearnerProfile } from '@/hooks/use-learner-profile';
import { useSelectedLanguage } from '@/hooks/use-selected-language';
import { clearStoredData } from '@/lib/clear-stored-data';
import { getStreak, toDayKey } from '@/lib/dates';
import { findResumeLesson } from '@/lib/resume';
import { useLearningStore } from '@/store/learning-store';
import colors from '@/theme/colors';

export default function HomeScreen() {
  const { user } = useUser();
  const selectedLanguage = useSelectedLanguage();
  const profile = useLearnerProfile();
  const { hydrated, dailyGoal, completedLessons, activeDays, lastLessons, spots } = useLearningStore();

  if (!hydrated) {
    return (
      <View className="screen items-center justify-center">
        <ActivityIndicator size="large" color={colors.deep} />
      </View>
    );
  }

  const language = getLanguage(selectedLanguage ?? DEFAULT_LANGUAGE);
  const lessons = getLessons(language.code);
  // Where the learner stopped.
  const lesson = findResumeLesson(lessons, completedLessons, lastLessons[language.code]);
  const items = [...lesson.vocabulary, ...lesson.phrases];
  const spot = spots[lesson.id];
  const started = spot !== undefined || lessons.some((item) => completedLessons[item.id]);
  const units = getUnits(language.code);
  const unit = units.find((item) => item.id === lesson.unitId) ?? units[0];
  // The card shows progress through the current unit.
  const unitLessons = lessons.filter((item) => item.unitId === unit.id);
  const completed = unitLessons.filter((item) => completedLessons[item.id]).length;

  const name = profile?.name ?? user?.firstName;
  const today = new Date();
  const todayKey = toDayKey(today);
  const lessonsToday = Object.values(completedLessons).filter((day) => day === todayKey).length;
  const streak = getStreak(activeDays, today);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.cream }}>
      <StatusBar style="dark" />
      <ScrollView contentContainerClassName="gap-5 px-5 pb-6 pt-3">
        <View className="flex-row items-center gap-3">
          <LanguageEmblem language={language} size={48} />
          <View className="flex-1">
            <Text className="font-lang-bold text-2xl text-deep" numberOfLines={1} adjustsFontSizeToFit>
              {language.greeting}!
            </Text>
            <Text className="font-body text-sm text-text-secondary" numberOfLines={1}>
              {name ? `Hello, ${name}` : 'Hello!'}
            </Text>
          </View>
          <View
            className="h-10 flex-row items-center gap-1 rounded-full bg-white px-3"
            accessible
            accessibilityLabel={`${streak} day streak`}>
            <SymbolView
              name={{ ios: 'flame.fill', android: 'local_fire_department', web: 'local_fire_department' }}
              size={20}
              tintColor={colors.amber}
            />
            <Text className="font-body-bold text-base text-deep">{streak}</Text>
          </View>
          {/* Notifications are not built yet, so the bell does nothing. */}
          <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
            <SymbolView
              name={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
              size={22}
              tintColor={colors.deep}
            />
          </View>
        </View>

        <LessonCard
          unit={unit}
          lesson={lesson}
          completed={completed}
          total={unitLessons.length}
          preview={items[Math.min(spot ?? 0, items.length - 1)]}
          started={started}
          onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: lesson.id } })}
        />

        <DailyGoalCard
          lessonsToday={lessonsToday}
          goal={dailyGoal}
          activeDays={activeDays}
          today={today}
        />

        <View className="gap-3">
          <Text className="font-title text-xl text-deep">Quick practice</Text>
          {/* Two cards to a row. */}
          <View className="flex-row flex-wrap gap-3">
            <PracticeCard
              title="Speak"
              description="Practise your lesson"
              icon={{ ios: 'mic', android: 'mic', web: 'mic' }}
              tileClassName="bg-coral-soft"
              iconColor={colors['on-fill']}
              href="/practice"
            />
            <PracticeCard
              title="Review"
              description="Words to refresh"
              icon={{ ios: 'bookmark', android: 'bookmark', web: 'bookmark' }}
              tileClassName="bg-mint"
              iconColor={colors.deep}
              href="/practice"
            />
            <PracticeCard
              title="Listen"
              description="Hear native speakers"
              icon={{ ios: 'headphones', android: 'headphones', web: 'headphones' }}
              tileClassName="bg-mint"
              iconColor={colors.deep}
              href="/learn"
            />
            <PracticeCard
              title="Match"
              description="Pair words and meanings"
              icon={{ ios: 'puzzlepiece', android: 'extension', web: 'extension' }}
              tileClassName="bg-coral-soft"
              iconColor={colors['on-fill']}
              href="/practice"
            />
          </View>
        </View>

        <Pressable
          className="items-center py-2 active:opacity-60"
          onPress={() => router.push('/language')}
          accessibilityRole="link">
          <Text className="font-body-bold text-base text-accent-text">
            {language.name} · Change language
          </Text>
        </Pressable>

        {__DEV__ && (
          <Pressable
            className="items-center py-2 active:opacity-60"
            onPress={clearStoredData}
            accessibilityRole="button">
            <Text className="caption">Clear saved data (development only)</Text>
          </Pressable>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

type PracticeCardProps = {
  title: string;
  description: string;
  icon: SymbolViewProps['name'];
  tileClassName: string;
  iconColor: string;
  href: '/learn' | '/practice';
};

function PracticeCard({ title, description, icon, tileClassName, iconColor, href }: PracticeCardProps) {
  return (
    <Pressable
      className="grow basis-[45%] rounded-3xl bg-white p-4 shadow-sm active:opacity-80"
      onPress={() => router.navigate(href)}
      accessibilityRole="button">
      <View className={`h-12 w-12 items-center justify-center rounded-2xl ${tileClassName}`}>
        <SymbolView name={icon} size={26} tintColor={iconColor} />
      </View>
      <Text className="mt-3 font-title text-lg text-deep">{title}</Text>
      <Text className="font-body text-sm text-text-secondary">{description}</Text>
    </Pressable>
  );
}
