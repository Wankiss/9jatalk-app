import type { Lesson } from '@/types/learning';

/**
 * The lesson to carry on with. `lessons` are one language's, in teaching order.
 * An unfinished last lesson comes back as it is; a finished one leads to the next unfinished one.
 */
export function findResumeLesson(
  lessons: Lesson[],
  completedLessons: Record<string, string>,
  lastLessonId: string | undefined,
): Lesson {
  let last = lessons.findIndex((lesson) => lesson.id === lastLessonId);

  // Progress saved before the last lesson was recorded: take the newest finished one.
  if (last === -1) {
    const finished = Object.entries(completedLessons).filter(([id]) =>
      lessons.some((lesson) => lesson.id === id),
    );
    // Sorting keeps the saved order within a day, so the last entry is the newest.
    const newest = finished.sort((a, b) => a[1].localeCompare(b[1])).at(-1)?.[0];
    last = lessons.findIndex((lesson) => lesson.id === newest);
  }

  const unfinished = (lesson: Lesson) => !completedLessons[lesson.id];
  return (
    lessons.slice(Math.max(last, 0)).find(unfinished) ??
    lessons.find(unfinished) ??
    lessons[lessons.length - 1]
  );
}
