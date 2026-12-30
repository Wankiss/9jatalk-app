# Recordings

Native speaker recordings go in one folder per language: `ha/`, `yo/`, `ig/`, `urh/`.

1. Create the recording sheet: `node scripts/make-recording-sheet.mjs yo`
2. The speaker checks and corrects each line, then records it.
3. Save each clip with the file name in the sheet (`.m4a`, mono, one item per file).
4. Add the clip to `src/constants/audio.ts`.
5. Put approved text in `src/data/translations/<code>.ts` and add the speaker's name under `reviewed`.
