import { images } from '@/constants/images';
import type { Language, LanguageCode } from '@/types/learning';

// Greetings are not yet reviewed by native speakers. Do not edit them without one.
export const languages: Language[] = [
  { code: 'ha', name: 'Hausa', greeting: 'Sannu', emblem: images.emblemHausa, liveTeacher: true },
  { code: 'yo', name: 'Yoruba', greeting: 'Ẹ káàbọ̀', emblem: images.emblemYoruba, liveTeacher: true },
  { code: 'ig', name: 'Igbo', greeting: 'Nnọọ', emblem: images.emblemIgbo, liveTeacher: false },
  { code: 'urh', name: 'Urhobo', greeting: 'Migwo', emblem: images.emblemUrhobo, liveTeacher: false },
  // Greetings for these have not been supplied yet.
  { code: 'bin', name: 'Edo', greeting: 'TODO', emblem: images.emblemEdo, liveTeacher: false },
  { code: 'iso', name: 'Isoko', greeting: 'TODO', emblem: images.emblemIsoko, liveTeacher: false },
  { code: 'ibb', name: 'Ibibio', greeting: 'TODO', emblem: images.emblemIbibio, liveTeacher: false },
  { code: 'ijo', name: 'Ijaw', greeting: 'TODO', emblem: images.emblemIjaw, liveTeacher: false },
  { code: 'efi', name: 'Efik', greeting: 'TODO', emblem: images.emblemEfik, liveTeacher: false },
  { code: 'ikw', name: 'Ikwerre', greeting: 'TODO', emblem: images.emblemIkwerre, liveTeacher: false },
  { code: 'idu', name: 'Idoma', greeting: 'TODO', emblem: images.emblemIdoma, liveTeacher: false },
  { code: 'ish', name: 'Esan', greeting: 'TODO', emblem: images.emblemEsan, liveTeacher: false },
  { code: 'igl', name: 'Igala', greeting: 'TODO', emblem: images.emblemIgala, liveTeacher: false },
];

// Highlighted first on the language screen.
export const DEFAULT_LANGUAGE: LanguageCode = 'ha';

export function getLanguage(code: LanguageCode) {
  return languages.find((language) => language.code === code) ?? languages[0];
}
