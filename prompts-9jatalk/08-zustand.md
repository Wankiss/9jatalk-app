Read AGENTS.md first and follow it strictly.

Integrate language selection state. Store the selected language with Zustand and @react-native-async-storage/async-storage (approved). An authenticated user with no selected language goes to the language selection screen, and reaches the home route (/) only after choosing one.

Wait for both Clerk and the stored state to finish loading before redirecting.

Show the selected language on the home route so I can verify it. Add a development-only button there that clears stored data for testing.

Constraints: preserve the existing UI exactly.
