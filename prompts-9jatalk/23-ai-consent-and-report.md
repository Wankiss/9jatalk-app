Read AGENTS.md first and follow it strictly.

Make the AI teacher meet store rules:
1. Before the first teacher session, show a consent screen saying that voice audio and lesson data are sent to Stream and Google (Gemini) to run the teacher, with a privacy policy link, "I agree" and "Not now". Ask for the microphone only after "I agree". Profile gets a switch to withdraw consent.
2. Set a clear microphone permission message: "9jaTalk uses your microphone so you can speak with the AI teacher." Remove the camera permission from the app config.
3. Show a visible indicator while the microphone is on.
4. Add a "Report" button on the audio lesson screen that records the lesson id, language, reason and optional comment as a PostHog event, and confirms it was sent.
5. Limit each teacher session to a maximum length and end it cleanly.

Constraints: "Not now" must leave all recorded lessons working. Do not send audio or transcripts to analytics. Keep the existing Stream flow.
