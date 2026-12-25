Read AGENTS.md first and follow it strictly.

Use the installed Stream agent skills and Stream docs to add an audio-only Stream call to the existing audio lesson screen: start, join, mute/unmute and end. The mic is muted on join and is on only while the mic button is held.

Use Expo API routes for token generation and call creation. Each route must verify the Clerk session token and take the user id from it, never from the request query. Use the selected lesson and language when creating the call.

Show loading, joined, muted, connecting, ended and error states. Leave the call only once.

Constraints: no Stream secret in the app. No camera permission. Preserve the existing UI and lesson data. This needs a development build on Android, not Expo Go.
