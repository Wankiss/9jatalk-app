import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { toDayKey } from '@/lib/dates';

type LearningState = {
  xp: number;
  /** Lessons to finish each day. */
  dailyGoal: number;
  /** Lesson id to the day it was last finished. */
  completedLessons: Record<string, string>;
  /** Every day with at least one finished lesson. The streak is worked out from these. */
  activeDays: string[];
  /** True once the saved progress has been read from the device. */
  hydrated: boolean;
  completeLesson: (lessonId: string, xp: number) => void;
};

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      xp: 0,
      dailyGoal: 3,
      completedLessons: {},
      activeDays: [],
      hydrated: false,
      completeLesson: (lessonId, xp) =>
        set((state) => {
          const today = toDayKey(new Date());
          return {
            // XP is earned once per lesson.
            xp: state.completedLessons[lessonId] ? state.xp : state.xp + xp,
            completedLessons: { ...state.completedLessons, [lessonId]: today },
            activeDays: state.activeDays.includes(today)
              ? state.activeDays
              : [...state.activeDays, today],
          };
        }),
    }),
    {
      name: 'learning',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ xp, dailyGoal, completedLessons, activeDays }) => ({
        xp,
        dailyGoal,
        completedLessons,
        activeDays,
      }),
      // If reading fails, carry on with a fresh start rather than loading forever.
      onRehydrateStorage: () => () => useLearningStore.setState({ hydrated: true }),
    },
  ),
);
