import type { SymbolViewProps } from 'expo-symbols';

import type { Level } from '@/types/learning';

export const levels: { id: Level; title: string; description: string }[] = [
  { id: 'beginner', title: 'Beginner', description: 'I know a few words or nothing at all.' },
  { id: 'intermediate', title: 'Intermediate', description: 'I can have basic conversations.' },
  { id: 'advanced', title: 'Advanced', description: 'I can express myself fluently.' },
];

export const reasons: { title: string; icon: SymbolViewProps['name'] }[] = [
  { title: 'Travel', icon: { ios: 'airplane', android: 'flight', web: 'flight' } },
  { title: 'Work', icon: { ios: 'briefcase', android: 'work', web: 'work' } },
  { title: 'Family', icon: { ios: 'person.2', android: 'group', web: 'group' } },
  { title: 'Culture', icon: { ios: 'book', android: 'menu_book', web: 'menu_book' } },
  { title: 'Hobby', icon: { ios: 'gamecontroller', android: 'sports_esports', web: 'sports_esports' } },
];

export const interests = [
  'Food & Dining',
  'Business',
  'Daily Life',
  'Technology',
  'Art',
  'Music',
  'Politics',
  'Sports',
];
