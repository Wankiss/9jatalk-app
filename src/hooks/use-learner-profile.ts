import { useAuth } from '@clerk/expo';

import { useProfileStore } from '@/store/profile-store';

/** The signed-in learner's setup answers, or undefined if they have not finished setup. */
export function useLearnerProfile() {
  const { userId } = useAuth();
  return useProfileStore((state) => (userId ? state.profileByUser[userId] : undefined));
}
