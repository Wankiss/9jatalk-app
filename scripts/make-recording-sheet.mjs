// Writes recording-sheets/<code>.csv: every item a speaker must check and record.
// Usage: node scripts/make-recording-sheet.mjs yo   (needs Node 23.6 or newer)
import { mkdirSync, writeFileSync } from 'node:fs';

import { curriculum } from '../src/data/curriculum.ts';

const code = process.argv[2] ?? 'yo';
const translation = await import(`../src/data/translations/${code}.ts`);

const rows = [['Unit', 'Lesson', 'Audio file', 'English', 'Draft (unreviewed)', 'Check closely', 'Correct text', 'Speaker name']];
const seen = new Set();

for (const unit of curriculum) {
  for (const lesson of [...unit.lessons, ...(translation.ownLessons[unit.id] ?? [])]) {
    for (const [key, english] of Object.entries({ ...lesson.words, ...lesson.phrases })) {
      // An item used in two lessons is recorded once.
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push([
        unit.title,
        lesson.title,
        `${code}/${key}.m4a`,
        english,
        lesson.text?.[key] ?? translation.text[key] ?? 'TODO',
        translation.needsCare.includes(key) ? 'YES' : '',
        '',
        '',
      ]);
    }
  }
}

const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\r\n');
mkdirSync('recording-sheets', { recursive: true });
// The leading mark makes Excel read the tone marks correctly.
writeFileSync(`recording-sheets/${code}.csv`, `\uFEFF${csv}\r\n`);

const missing = rows.filter((row) => row[4] === 'TODO').length;
console.log(`recording-sheets/${code}.csv: ${rows.length - 1} items, ${missing} without a draft`);
