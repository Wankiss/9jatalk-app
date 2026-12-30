import { curriculum, type LessonOutline } from '@/data/curriculum';
import { DEFAULT_LANGUAGE } from '@/data/languages';
import * as yoruba from '@/data/translations/yo';
import { units } from '@/data/units';
import type { LanguageCode, LanguageItem, Lesson, Unit } from '@/types/learning';

type Translation = {
  text: Record<string, string>;
  /** Item key to the native speaker who approved it. */
  reviewed: Record<string, string>;
  /** Lessons only this language has, by unit id. */
  ownLessons: Record<string, (LessonOutline & { text: Record<string, string>; hints?: Record<string, string> })[]>;
};

// A language without a file here has the same lessons, with every word "TODO".
const translations: Partial<Record<LanguageCode, Translation>> = {
  yo: yoruba,
};

function buildLessons(languageCode: LanguageCode): Lesson[] {
  const translation = translations[languageCode];

  return curriculum.flatMap((unit) => {
    const outlines = [...unit.lessons, ...(translation?.ownLessons[unit.id] ?? [])];

    return outlines.map((outline, index): Lesson => {
      const own = 'text' in outline ? (outline as Translation['ownLessons'][string][number]) : undefined;

      const createItem = ([key, meaning]: [string, string]): LanguageItem => {
        const reviewedBy = translation?.reviewed[key] ?? '';
        const draft = own?.text[key] ?? translation?.text[key];
        return {
          id: `${languageCode}-${key}`,
          // Unreviewed drafts are for checking during development. Learners never see them.
          text: draft && (reviewedBy || __DEV__) ? draft : 'TODO',
          meaning,
          pronunciation: own?.hints?.[key] ?? 'TODO',
          dialect: translation ? 'Standard' : 'TODO',
          audioKey: `${languageCode}-${key}`,
          reviewedBy,
        };
      };

      const id = `${languageCode}-${outline.id}`;
      const vocabulary = Object.entries(outline.words ?? {}).map(createItem);
      const phrases = Object.entries(outline.phrases ?? {}).map(createItem);
      const itemIds = [...vocabulary, ...phrases].map((item) => item.id);

      return {
        id,
        unitId: unit.id,
        languageCode,
        order: index + 1,
        title: outline.title,
        goal: outline.goal,
        tip: outline.tip,
        estimatedMinutes: Math.max(3, Math.ceil(itemIds.length / 2)),
        xp: 10,
        vocabulary,
        phrases,
        activities: [
          { id: `${id}-listen`, type: 'listen', itemIds },
          { id: `${id}-repeat`, type: 'repeat', itemIds },
          { id: `${id}-quiz`, type: 'quiz', itemIds },
        ],
        teacherPrompt: {
          opening: `Today we will practise: ${outline.title}`,
          instructions: `Help the learner to: ${outline.goal} Use only the reviewed words of this lesson. Speak mostly English, one or two short sentences at a time. Ask the learner to repeat, then wait.`,
        },
      };
    });
  });
}

const cache: Partial<Record<LanguageCode, Lesson[]>> = {};

/** A language's lessons in teaching order. */
export function getLessons(languageCode: LanguageCode) {
  return (cache[languageCode] ??= buildLessons(languageCode));
}

/** Lesson ids start with the language code. */
export function getLesson(lessonId: string) {
  const languageCode = (lessonId.split('-')[0] || DEFAULT_LANGUAGE) as LanguageCode;
  return getLessons(languageCode).find((lesson) => lesson.id === lessonId);
}

/** The units that have lessons in this language, numbered in order. */
export function getUnits(languageCode: LanguageCode): Unit[] {
  const lessons = getLessons(languageCode);
  return units
    .filter((unit) => lessons.some((lesson) => lesson.unitId === unit.id))
    .map((unit, index) => ({ ...unit, order: index + 1 }));
}
