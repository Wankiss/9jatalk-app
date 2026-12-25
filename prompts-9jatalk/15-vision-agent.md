Read AGENTS.md first and follow it strictly.

Use the installed Vision Agents skill to create a Python service in vision-agent/. It is a voice-only language teacher using Gemini Live (realtime) as the model and Stream Edge for transport. It speaks mostly English and teaches the selected language (Hausa or Yoruba) through English.

Reuse STREAM_API_KEY and STREAM_API_SECRET, and add the Gemini API key in vision-agent/.env using the variable name the installed plugin expects. Fail at startup with a clear message if any variable is missing.

Constraints: check the join and lifecycle method shapes against the installed SDK and confirm it starts cleanly. Keep .env out of Git. Do not change the mobile app.

(Change the model here if your voice test picks a different one.)
