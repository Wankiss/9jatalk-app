Read AGENTS.md first and follow it strictly.

Implement the 9jaTalk design system using NativeWind: global CSS utilities, design tokens in the theme folder, centralized image imports, and font loading.

Colors:
- brand #02BC63 (mascot, highlights, progress)
- deep #03462A (headlines, primary buttons, tab bar)
- accent-text #027A42
- mint #D6F3E4
- cream #F2E9DA (screen background)
- sand #E9DEC9 (borders)
- white #FFFFFF (cards)
- amber #FEA60A (call to action, active tab)
- coral #FD9F78, coral-soft #FBD9C8
- on-fill #4A1B0C (text on amber and coral)
- text-secondary #55655A

Fonts: Baloo 2 for titles, Nunito for body and UI. Install them through the Expo Google Fonts packages (approved).

Constraints: do not use white or small text on the brand green. Add a temporary test on the home route showing Hausa, Yoruba, Igbo and Urhobo characters (ɓ ɗ ƙ ẹ ọ ṣ ị ụ, including tone marks such as ẹ̀ and ọ́) in both fonts, and tell me if any do not render. Do not build any other screens.

Visual reference: @prompt_material/06-home.jpg
