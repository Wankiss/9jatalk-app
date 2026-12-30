import type { LanguageItem, Lesson } from '@/types/learning';

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: string;
  /** Which side of the question is in the Nigerian language. */
  promptIsLanguage: boolean;
};

const MAX_QUESTIONS = 8;
/** Share of right answers needed to finish a lesson: every one. */
export const PASS_MARK = 1;

function shuffle<T>(list: T[]) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** The lesson's items that have text, without repeats that would give two right answers. */
function quizItems(lesson: Lesson) {
  const items: LanguageItem[] = [];
  for (const item of [...lesson.vocabulary, ...lesson.phrases]) {
    const repeated = items.some((other) => other.text === item.text || other.meaning === item.meaning);
    if (item.text !== 'TODO' && !repeated) items.push(item);
  }
  return items;
}

export function hasQuiz(lesson: Lesson) {
  return quizItems(lesson).length >= 2;
}

/** Multiple choice questions, asked and answered only with this lesson's items. */
export function buildQuiz(lesson: Lesson): QuizQuestion[] {
  const items = quizItems(lesson);

  return shuffle(items)
    .slice(0, MAX_QUESTIONS)
    .map((item, index) => {
      // Alternate between reading the language and producing it.
      const promptIsLanguage = index % 2 === 0;
      const side = promptIsLanguage ? 'meaning' : 'text';
      const wrong = shuffle(items.filter((other) => other !== item)).slice(0, 3);

      return {
        id: item.id,
        prompt: promptIsLanguage ? item.text : item.meaning,
        options: shuffle([item, ...wrong]).map((option) => option[side]),
        answer: item[side],
        promptIsLanguage,
      };
    });
}
