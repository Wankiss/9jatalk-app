import { languages } from '@/data/languages';
import type { LanguageCode, LanguageItem, Lesson } from '@/types/learning';

// The English outline is shared by every language. Each entry is an English meaning.
type LessonOutline = {
  title: string;
  goal: string;
  vocabulary: string[];
  phrases: string[];
};

const greetingLessons: LessonOutline[] = [
  {
    title: 'Say hello',
    goal: 'Greet someone and welcome them.',
    vocabulary: ['Greeting', 'Welcome', 'Friend'],
    phrases: ['Hello, friend', 'You are welcome here'],
  },
  {
    title: 'Morning and night',
    goal: 'Greet someone at different times of day.',
    vocabulary: ['Morning', 'Afternoon', 'Night'],
    phrases: ['Good morning', 'Good night'],
  },
  {
    title: "What's your name?",
    goal: 'Ask for a name and give yours.',
    vocabulary: ['Name', 'I', 'You'],
    phrases: ["What's your name?", 'My name is …'],
  },
  {
    title: 'How are you?',
    goal: 'Ask how someone is and answer.',
    vocabulary: ['Fine', 'Well', 'And you?'],
    phrases: ['How are you?', 'I am fine'],
  },
  {
    title: 'Please and thank you',
    goal: 'Be polite when you ask and receive.',
    vocabulary: ['Please', 'Thank you', 'Sorry'],
    phrases: ['Thank you very much', 'Please help me'],
  },
  {
    title: 'Goodbye',
    goal: 'Say goodbye politely.',
    vocabulary: ['Goodbye', 'Later', 'Tomorrow'],
    phrases: ['See you later', 'See you tomorrow'],
  },
];

// Nigerian-language text, by item id. Anything not listed stays "TODO" until a
// native speaker supplies it. Never translate or guess.
const knownText: Record<string, string> = {
  'ha-1-v1': 'Sannu',
  'yo-1-v1': 'Ẹ káàbọ̀',
  'ig-1-v1': 'Nnọọ',
  'urh-1-v1': 'Migwo',
};

function createItem(id: string, meaning: string): LanguageItem {
  return {
    id,
    text: knownText[id] ?? 'TODO',
    meaning,
    pronunciation: 'TODO',
    dialect: 'TODO',
    audioKey: id,
    reviewedBy: '',
  };
}

function createLesson(languageCode: LanguageCode, outline: LessonOutline, order: number): Lesson {
  const prefix = `${languageCode}-${order}`;
  const vocabulary = outline.vocabulary.map((meaning, i) => createItem(`${prefix}-v${i + 1}`, meaning));
  const phrases = outline.phrases.map((meaning, i) => createItem(`${prefix}-p${i + 1}`, meaning));
  const itemIds = [...vocabulary, ...phrases].map((item) => item.id);

  return {
    id: prefix,
    unitId: 'greetings',
    languageCode,
    order,
    title: outline.title,
    goal: outline.goal,
    estimatedMinutes: 5,
    xp: 10,
    vocabulary,
    phrases,
    activities: [
      { id: `${prefix}-listen`, type: 'listen', itemIds },
      { id: `${prefix}-repeat`, type: 'repeat', itemIds },
      { id: `${prefix}-match`, type: 'match', itemIds },
    ],
    teacherPrompt: {
      opening: `Today we will practise: ${outline.title}`,
      instructions: `Help the learner to: ${outline.goal} Use only the reviewed words of this lesson. Speak mostly English, one or two short sentences at a time. Ask the learner to repeat, then wait.`,
    },
  };
}

export const lessons: Lesson[] = languages.flatMap((language) =>
  greetingLessons.map((outline, index) => createLesson(language.code, outline, index + 1)),
);

export function getLessons(languageCode: LanguageCode) {
  return lessons.filter((lesson) => lesson.languageCode === languageCode);
}
