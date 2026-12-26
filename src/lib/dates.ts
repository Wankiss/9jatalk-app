// Days are compared in the phone's own time zone, as "2026-12-25".
export function toDayKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/** Monday to Sunday of the week that contains `date`. */
export function getWeek(date: Date) {
  const monday = addDays(date, -((date.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

/** Days in a row with a finished lesson. Today may still be unfinished. */
export function getStreak(activeDays: string[], today: Date) {
  const days = new Set(activeDays);
  let day = days.has(toDayKey(today)) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(toDayKey(day))) {
    streak += 1;
    day = addDays(day, -1);
  }
  return streak;
}
