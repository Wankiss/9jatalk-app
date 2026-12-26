import { images } from '@/constants/images';
import type { Language, LanguageCode } from '@/types/learning';

// Greetings are not yet reviewed by native speakers. Do not edit them without one.
export const languages: Language[] = [
  { code: 'ha', name: 'Hausa', greeting: 'Sannu', emblem: images.emblemHausa, liveTeacher: true },
  { code: 'yo', name: 'Yoruba', greeting: 'Ẹ káàbọ̀', emblem: images.emblemYoruba, liveTeacher: true },
  { code: 'ig', name: 'Igbo', greeting: 'Nnọọ', emblem: images.emblemIgbo, liveTeacher: false },
  { code: 'urh', name: 'Urhobo', greeting: 'Migwo', emblem: images.emblemUrhobo, liveTeacher: false },
];

// Highlighted first on the language screen.
export const DEFAULT_LANGUAGE: LanguageCode = 'ha';

export function getLanguage(code: LanguageCode) {
  return languages.find((language) => language.code === code) ?? languages[0];
}
