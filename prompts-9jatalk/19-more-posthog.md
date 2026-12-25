Read AGENTS.md first and follow it strictly.

Add PostHog event tracking using the instance already initialized in lib/posthog.ts.

Identify:
- After Clerk sign-in or sign-up, call posthog.identify() with the Clerk user id.
- Set signup_date once ($set_once), and preferred_language (or null). Update preferred_language when it changes.

Events:
1. language_selected (on Continue): language_code, language_name
2. lesson_started: lesson_id, language, lesson_number, mode ("vocabulary" or "teacher")
3. lesson_completed: lesson_id, language, mode, duration_seconds
4. lesson_abandoned (leaving before completion): lesson_id, language, mode, duration_seconds, last_item_index
5. audio_played: lesson_id, language, item_id

Use a ref captured on mount for duration_seconds.

Constraints: do not reinitialize PostHog or change the provider. Do not send email addresses or anything the user said. Do not change the UI. No keys in code.
