Read AGENTS.md first and follow it strictly.

Use the installed Vision Agents and Stream skills to connect the audio lesson screen to the Vision Agent so the teacher joins the same call as the user.

Add Expo API routes to start and stop the agent that proxy to the agent server (use 127.0.0.1 in development). Both routes must verify the Clerk session token, and return an error status when they fail.

Pack the lesson, language, goals, vocabulary, phrases and teacher prompt into the call's custom data, and update the Python agent to read them. Give the agent permission to publish audio (admin role and goLive). Stop the agent when the call ends and when the screen unmounts.

Show idle, connecting, connected and failed states.

Constraints: no secrets in the app. Keep the existing Stream audio flow and UI intact.
