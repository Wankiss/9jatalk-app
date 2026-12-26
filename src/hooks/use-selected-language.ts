import { useAuth } from '@clerk/expo';

import { useLanguageStore } from '@/store/language-store';

/** The signed-in learner's language, or undefined if they have not chosen one. */
export function useSelectedLanguage() {
  const { userId } = useAuth();
  return useLanguageStore((state) => (userId ? state.languageByUser[userId] : undefined));
}
