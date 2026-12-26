import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { LanguageCode } from '@/types/learning';

type LanguageState = {
  /** Clerk user id to chosen language, so people sharing a phone each keep their own. */
  languageByUser: Record<string, LanguageCode>;
  /** True once the saved choices have been read from the device. */
  hydrated: boolean;
  setLanguage: (userId: string, code: LanguageCode) => void;
};

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      languageByUser: {},
      hydrated: false,
      setLanguage: (userId, code) =>
        set((state) => ({ languageByUser: { ...state.languageByUser, [userId]: code } })),
    }),
    {
      name: 'language',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ languageByUser }) => ({ languageByUser }),
      // If reading fails, ask again rather than loading forever.
      onRehydrateStorage: () => () => useLanguageStore.setState({ hydrated: true }),
    },
  ),
);
