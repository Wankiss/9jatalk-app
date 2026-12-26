import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { LearnerProfile } from '@/types/learning';

type ProfileState = {
  /** Clerk user id to the answers given during setup. */
  profileByUser: Record<string, LearnerProfile>;
  /** True once the saved answers have been read from the device. */
  hydrated: boolean;
  saveProfile: (userId: string, profile: LearnerProfile) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profileByUser: {},
      hydrated: false,
      saveProfile: (userId, profile) =>
        set((state) => ({ profileByUser: { ...state.profileByUser, [userId]: profile } })),
    }),
    {
      name: 'profile',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ profileByUser }) => ({ profileByUser }),
      // If reading fails, ask again rather than loading forever.
      onRehydrateStorage: () => () => useProfileStore.setState({ hydrated: true }),
    },
  ),
);
