Read AGENTS.md first and follow it strictly.

Implement the vocabulary lesson screen as shown in the attached design, opened when a lesson is tapped on the Learn screen. Show one word or phrase at a time: the text, its meaning, pronunciation hint and dialect, with a large play button for the native speaker recording and a slower replay.

Use expo-audio (approved). Clips are bundled in assets/audio/<language code>/ and mapped by audioKey in constants/audio.ts.

After the last word, show a lesson complete state with mascot-celebrate, mark the lesson completed and add XP. If the language has liveTeacher set to true, also offer "Practise with teacher".

Constraints: must work offline and without microphone permission, for all four languages. If a clip is missing, show the button disabled with "Recording coming soon"; never use text-to-speech as a substitute. Preserve diacritics exactly. Do not change other screens.

@prompt_material/09-vocabulary.jpg
