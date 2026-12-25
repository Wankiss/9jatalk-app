# 9jaTalk prompts

Run one prompt per new chat, in order. Verify on a device, then commit.

## Before you start
- Copy the screen images from Assets/App screens into the project's prompt_material folder.
- Write AGENTS.md in the project root.
- Add .env to .gitignore.

## Screens still to design
- 03 Sign In and 04 verification pop-up (prompt 04 builds them from the Sign Up style)
- 07-learn.jpg (prompt 11)
- 08-audio-lesson.jpg (prompt 13)
- 09-vocabulary.jpg (prompt 12)

## Assets still to fix
- Transparent backgrounds for the mascot images
- Separate emblem files for Yoruba, Igbo and Urhobo

## Content needed
- Native speaker text, review and recordings (before prompt 12 can be fully tested)

## Non-prompt steps
- Install the Expo skills (before prompt 01), Clerk skills (before 05), Stream skills (before 14), Vision Agents skills (before 15)
- After prompt 10: npx -y @posthog/wizard@latest
- Before prompt 15: test Hausa and Yoruba voice quality with native speakers
- Before prompts 14-18: set up an Android development build
- After each feature: CodeRabbit review, then merge dev into main
