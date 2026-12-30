import type { ImageRequireSource } from 'react-native';

export type LanguageCode =
  | 'ha'
  | 'yo'
  | 'ig'
  | 'urh'
  | 'bin'
  | 'iso'
  | 'ibb'
  | 'ijo'
  | 'efi'
  | 'ikw'
  | 'idu'
  | 'ish'
  | 'igl';

export type Language = {
  code: LanguageCode;
  name: string;
  greeting: string;
  /** Left out until there is artwork for the language. */
  emblem?: ImageRequireSource;
  /** Whether the AI voice teacher is offered for this language. */
  liveTeacher: boolean;
};

/** A word or phrase in a Nigerian language. Only native speakers fill in `text`. */
export type LanguageItem = {
  id: string;
  text: string;
  meaning: string;
  pronunciation: string;
  dialect: string;
  /** Names the recorded clip of a native speaker. */
  audioKey: string;
  /** Empty until a native speaker approves the item. */
  reviewedBy: string;
};

export type ActivityType = 'listen' | 'repeat' | 'quiz';

export type Activity = {
  id: string;
  type: ActivityType;
  /** Vocabulary and phrase ids the activity uses. */
  itemIds: string[];
};

export type TeacherPrompt = {
  opening: string;
  instructions: string;
};

export type Unit = {
  id: string;
  order: number;
  title: string;
  description: string;
};

export type Lesson = {
  id: string;
  unitId: string;
  languageCode: LanguageCode;
  order: number;
  title: string;
  goal: string;
  /** A short note shown before the lesson starts. */
  tip?: string;
  estimatedMinutes: number;
  xp: number;
  vocabulary: LanguageItem[];
  phrases: LanguageItem[];
  activities: Activity[];
  teacherPrompt: TeacherPrompt;
};

export type Level = 'beginner' | 'intermediate' | 'advanced';

/** What a learner tells us about themselves. Stored on the device only. */
export type LearnerProfile = {
  name: string;
  level: Level;
  reasons: string[];
  interests: string[];
};
