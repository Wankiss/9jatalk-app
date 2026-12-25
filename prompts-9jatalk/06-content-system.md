Read AGENTS.md first and follow it strictly.

Create the learning content system using hardcoded TypeScript data: types/learning.ts, data/languages.ts, data/units.ts and data/lessons.ts.

Languages: Hausa (ha), Yoruba (yo), Igbo (ig), Urhobo (urh). Each has: name, greeting, emblem and a liveTeacher flag (true for ha and yo only, until voice testing says otherwise).

Define units, lessons, activities, vocabulary, phrases, lesson goals and AI teacher prompts.

Each vocabulary item and phrase has: id, text, English meaning, pronunciation hint, dialect, audioKey (for a recorded clip by a native speaker) and reviewedBy (empty until a native speaker approves it).

Start with one unit, "Everyday greetings", with 6 lessons per language.

Constraints: NEVER write, translate or guess Nigerian-language words. Use "TODO" for all text and pronunciation. The only exceptions are these greetings, left unreviewed: Sannu, Ẹ káàbọ̀, Nnọọ, Migwo. Do not change any screens.
