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
  /** Language code to the last unfinished lesson the learner was in, or the last one finished. */
  lastLessons: Partial<Record<string, string>>;
  /** Unfinished lesson id to the card the learner is on. The number of cards means the quiz. */
  spots: Partial<Record<string, number>>;
  /** True once the saved progress has been read from the device. */
  hydrated: boolean;
  completeLesson: (lessonId: string, xp: number) => void;
  saveSpot: (lessonId: string, card: number) => void;
};

/** Lesson ids start with the language code. */
const languageOf = (lessonId: string) => lessonId.split('-')[0];

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      xp: 0,
      dailyGoal: 3,
      completedLessons: {},
      activeDays: [],
      lastLessons: {},
      spots: {},
      hydrated: false,
      completeLesson: (lessonId, xp) =>
        set((state) => {
          const today = toDayKey(new Date());
          const firstTime = !state.completedLessons[lessonId];
          const spots = { ...state.spots };
          delete spots[lessonId];
          return {
            spots,
            // Going back over a finished lesson does not move the learner's place.
            lastLessons: firstTime
              ? { ...state.lastLessons, [languageOf(lessonId)]: lessonId }
              : state.lastLessons,
            // XP is earned once per lesson.
            xp: state.completedLessons[lessonId] ? state.xp : state.xp + xp,
            completedLessons: { ...state.completedLessons, [lessonId]: today },
            activeDays: state.activeDays.includes(today)
              ? state.activeDays
              : [...state.activeDays, today],
          };
        }),
      saveSpot: (lessonId, card) =>
        set((state) =>
          state.completedLessons[lessonId]
            ? state
            : {
                spots: { ...state.spots, [lessonId]: card },
                lastLessons: { ...state.lastLessons, [languageOf(lessonId)]: lessonId },
              },
        ),
    }),
    {
      name: 'learning',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ xp, dailyGoal, completedLessons, activeDays, lastLessons, spots }) => ({
        xp,
        dailyGoal,
        completedLessons,
        activeDays,
        lastLessons,
        spots,
      }),
      // If reading fails, carry on with a fresh start rather than loading forever.
      onRehydrateStorage: () => () => useLearningStore.setState({ hydrated: true }),
    },
  ),
);
