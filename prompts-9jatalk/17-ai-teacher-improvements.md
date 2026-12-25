Read AGENTS.md first and follow it strictly.

Improve the AI teacher so it feels warm, encouraging and interactive. Update only the agent's prompts and turn handling, and the per-lesson teacher entries in data/lessons.ts.

Behavior:
- Speak mostly English, in one or two short sentences.
- Teach one word at a time with its meaning, ask me to repeat, then stop and wait.
- Never praise or judge before actually hearing me.
- Holding the mic button interrupts the teacher immediately; releasing it ends my turn.

Constraints: use only the current lesson's reviewed vocabulary and goal. Never invent words, translations or tone marks, and never switch languages. Do not claim to grade pronunciation or tone. Keep the existing UI and Stream audio flow.
