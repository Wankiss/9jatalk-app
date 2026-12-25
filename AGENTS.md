# 9jaTalk

## Role
You are an expert React Native + Expo engineer. Write clean, simple, maintainable code. Prioritize clarity over unnecessary abstraction. Think like a senior mobile developer, and implement like someone building a practical learning project.

## Project overview
9jaTalk teaches Nigerian languages (Hausa, Yoruba, Igbo, Urhobo) through English, with a friendly, mobile-first design.

- Short lessons grouped into units
- Vocabulary taught with **recorded native speaker audio**
- An optional AI voice teacher, only for languages with `liveTeacher: true`
- XP, daily goal and streak stored on the device

Android comes first. There is no database yet: content is hardcoded TypeScript and user progress is stored locally.

## Tech stack
- Expo, React Native, TypeScript
- Expo Router (screens and API routes)
- NativeWind / Tailwind CSS
- Zustand + AsyncStorage (state and persistence)
- expo-audio (recorded vocabulary)
- Clerk (authentication)
- Stream (audio calls)
- Stream Vision Agents (AI teacher, Python service)
- PostHog (analytics)

Check the installed versions in package.json and follow the docs or agent skills for those versions.

## Folder structure
```
src/app/             screens, layouts and API routes (+api.ts)
  (auth)/            sign up, sign in
  (tabs)/            home, learn, practice, profile
src/components/      reusable UI
src/constants/       images.ts, audio.ts
src/data/            languages.ts, units.ts, lessons.ts
src/types/           learning.ts
src/store/           Zustand stores
src/theme/           design tokens
src/lib/             service setup (posthog.ts, etc.)
assets/images/       artwork
assets/audio/<code>/ recordings: ha, yo, ig, urh
prompt_material/     screen designs
vision-agent/        Python AI teacher service
```
Prompts that name a folder without src/ (app/, components/, data/ ...) mean the folder under src/.

## This computer
Windows PC with no Android Studio or emulator. Do not run or suggest emulator or simulator commands (including `dev --android` and `smoke`). The app is tested on a physical Android phone with a development build made by EAS in the cloud.

## Screens and navigation
Flow: onboarding → sign up / sign in → language selection → tabs.

Tabs: **Home, Learn, Practice, Profile**. Practice and Profile are placeholders until requested.

Lesson flow: Learn → vocabulary lesson (recorded audio) → optional "Practise with teacher" (audio lesson).

## Design system
| Token | Value | Use |
|---|---|---|
| brand | #02BC63 | mascot, highlights, progress |
| deep | #03462A | headlines, primary buttons, tab bar |
| accent-text | #027A42 | green text on cream |
| mint | #D6F3E4 | chips, selected fills |
| cream | #F2E9DA | screen background |
| sand | #E9DEC9 | borders |
| white | #FFFFFF | cards |
| amber | #FEA60A | call to action, active tab |
| coral / coral-soft | #FD9F78 / #FBD9C8 | accents |
| on-fill | #4A1B0C | text on amber and coral |
| text-secondary | #55655A | captions, descriptions |

- Fonts: **Baloo 2** for titles, **Nunito** for body and UI.
- All Hausa, Yoruba, Igbo and Urhobo text uses **Noto Sans** (`font-lang`, `font-lang-bold`), including in titles. Baloo 2 and Nunito lack some of their letters.
- Do not put white or small text on `brand`.
- Rounded cards, pill buttons, generous spacing.
- Match designs in prompt_material/ closely. If a design conflicts with this file, ask.

## Styling rules
- Use NativeWind class names.
- Use StyleSheet or inline styles only where class names do not work (SafeAreaView, some third-party components, animated values, shadows that need it).
- Use theme tokens. Do not hardcode colors in screens.
- Import every image through constants/images.ts.
- Draw progress bars, lesson paths, day circles and sound waves in code.
- Use one icon library.

## Content rules (most important)
- **NEVER write, translate, guess or "correct" Nigerian-language text, pronunciation hints or tone marks.** Use only what is in data/.
- Preserve every diacritic and hooked letter exactly (ɓ ɗ ƙ ẹ ọ ṣ ị ụ and tone marks).
- Mark missing content as "TODO".
- An item is approved only when `reviewedBy` is filled in by a native speaker.
- Keep lesson data typed and easy to extend. Adding a language must not require new screens.

## Audio rules
- Vocabulary audio is always a recorded human clip. Never substitute text-to-speech.
- Clips live in assets/audio/<code>/ and are mapped by `audioKey` in constants/audio.ts (static requires).
- Recorded audio must work offline and without microphone permission.
- Missing clip: disable the button and show "Recording coming soon".

## AI teacher rules
- Offer it only when `liveTeacher` is true.
- Speak mostly English, one or two short sentences at a time.
- Use only the current lesson's reviewed vocabulary and goal.
- Ask the learner to repeat, then wait. Never praise before hearing them.
- Press and hold the mic to talk; this interrupts the teacher.
- Audio only. No camera. No pronunciation or tone scores.

## Security
- Secrets stay server-side: API routes or vision-agent/. Only public keys may use `EXPO_PUBLIC_`.
- Every API route verifies the Clerk session token and takes the user id from it.
- Never commit .env files.
- Do not send email addresses or anything the learner says to analytics.

## Performance
Many users have low-cost phones and costly data. Compress images and audio, avoid heavy animation, and keep core lessons usable offline.

## Development philosophy
1. Understand the request and check this file before coding.
2. Build one feature at a time, the smallest useful version first.
3. Prefer readable code over clever code. Avoid overengineering.
4. Do not change screens or working flows outside the task.
5. Handle loading and error states.
6. Wait for stored state and Clerk to load before redirecting.
7. Run the type check and linter after each task.
8. Finish by saying what changed and how to test it on a device.

## Decisions and clarifications
- If something is unclear, ask before implementing.
- Suggest better approaches when you see them.
- Do not install a new library without approval. Say what it does and why, then ask.

Already approved: the tech stack above, @react-native-async-storage/async-storage, expo-audio and the Expo Google Fonts packages for Baloo 2 and Nunito, plus the packages those services officially require for Expo.

---

# Expo guidance (from the project template)

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo SDK, Expo Services, or React Native API:

1. Run `npx @expo/agent-cli docs:search <query>`.
2. If the CLI can't find docs for this SDK, use the major version of `expo` in `package.json` to fetch `https://docs.expo.dev/versions/v<major>.0.0/`.
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Expo Services

- Use Expo Build (`eas build`, formerly EAS Build) to build and sign the app in the cloud without local Xcode or Android Studio.
- Use Expo Submit (`eas submit`, formerly EAS Submit) to submit builds to the app stores.
- Use Expo Update (`eas update`, formerly EAS Update) to ship over-the-air updates.

Run EAS CLI as `bunx eas-cli <command>` in Bun projects or `npx eas-cli@latest <command>` otherwise. Use that form wherever the docs show `eas <command>`.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library, run `npx @expo/agent-cli status` to learn whether the app is compatible with Expo Go or needs a development build.
- Install packages with `npx @expo/agent-cli install <package>`, never with npm, yarn, pnpm, or bun add. It resolves SDK-compatible versions.
- Before you declare a task done, run `npx @expo/agent-cli typecheck` and `npx @expo/agent-cli lint`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies.

<!-- BEGIN EXPO AGENT CLI MANAGED BLOCK -->
<!-- Generated by `npx @expo/agent-cli agents:setup`. Everything inside the markers is overwritten on the next run. -->

## Commands

For the operations listed below, use `@expo/agent-cli` in place of the equivalent commands elsewhere in this file or in loaded skills. Use `bunx` instead of `npx` when `bun.lock` is present.

- `npx @expo/agent-cli status` — the SDK version, the native directories, whether Expo Go can run the app, and suggested next steps
- `npx @expo/agent-cli install <pkg>` — install a package at the version this SDK wants, and report what it changes natively. `install --fix` repairs incompatible versions.
- `npx @expo/agent-cli dev --ios` (or `--android` or `--web`) — get the app onto a device: it prints the plan, then runs it, and builds only when the project needs a build. Add `--plan` to print the steps without running them.
- If Metro is running when you add a platform-specific file (such as `*.web.ts`) or add, edit, or remove Metro config, run `npx @expo/agent-cli dev:stop` and repeat the original dev or start command before checking the app.
- `npx @expo/agent-cli smoke --ios` (or `--android`) — the gate before you are done: the dev server bundles, the app is up, and nothing threw. It also saves a screenshot of the app and prints its path; open it to check what the screen shows.

For everything else, run `npx @expo/agent-cli help workflow`: the other commands in order, the exit codes, and the `--json` contract. `npx @expo/agent-cli help <command>` gives the options and examples of one command.

## Expo docs

- `npx @expo/agent-cli docs:search <query>` detects the project’s SDK, downloads missing docs, and returns ranked matches with local file paths and line numbers.
- `npx @expo/agent-cli docs:sync` downloads or refreshes the docs without a search.

Both commands print the docs root and the selected SDK’s API reference directory. Skip other SDKs under `versions/`. Prefer local files over web requests. For `https://docs.expo.dev/<path>.md`, open `<path>.md` under the docs root.

## Devices

Each worktree gets its own device: `dev` and `smoke` create or reuse a simulator or emulator bound to this worktree, and `navigate` and the `runtime:*` commands use that device. Agents in parallel worktrees do not share one.
Run `npx @expo/agent-cli dev --ios` (or `--android`) before `navigate`, `runtime:reload` or `runtime:stop`, or they refuse with `NO_BOUND_DEVICE` and name the command. Never boot, shut down or delete a simulator named `agent-cli …` yourself, and never kill an emulator instance started with `-read-only`; it may be bound to another worktree.

## Expo skills

For work on Expo apps or Expo Services, start with the `expo-overview` skill. If unavailable, ask the user whether to run `npx @expo/agent-cli agents:setup` to install Expo skills for their user account. Then read any relevant package skills listed below.

<!-- BEGIN EXPO PACKAGE SKILLS -->

## Package skills

No package skills are available.

Run `npx @expo/agent-cli skills:sync` after changing dependencies to refresh this index. Run `npx @expo/agent-cli skills:list` to see available package skills.

<!-- END EXPO PACKAGE SKILLS -->

Commands end with a `Suggested next:` section — suggested follow-up commands, not required steps. Run one only when it serves your current goal.

## Feedback

If an Expo tool, skill, or doc leaves you guessing, forces a workaround, or gives incorrect guidance, offer to send feedback with `npx @expo/agent-cli feedback`.

Never include secrets or personal data. Show the user the message and get their consent before sending. If they decline, do not ask again this session.

<!-- END EXPO AGENT CLI MANAGED BLOCK -->
