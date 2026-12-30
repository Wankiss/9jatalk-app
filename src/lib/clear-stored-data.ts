import { useLanguageStore } from '@/store/language-store';
import { useLearningStore } from '@/store/learning-store';
import { useProfileStore } from '@/store/profile-store';

// For testing only: forgets the language choices, answers and progress saved on this phone.
export function clearStoredData() {
  useLearningStore.setState({ xp: 0, completedLessons: {}, activeDays: [], lastLessons: {}, spots: {} });
  useLanguageStore.setState({ languageByUser: {} });
  useProfileStore.setState({ profileByUser: {} });
}
