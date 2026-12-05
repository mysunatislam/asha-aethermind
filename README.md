# Asha · static frontend mockup (AetherMind 2026, Round 1)

Asha is a care companion for people in Bangladesh who cannot speak or move after a stroke, or because of ALS, cerebral palsy or a spinal injury. They ask for help by looking, blinking, a hand sign or a few spoken words, and a family member gets the request on their own phone.

**Live mockup:** https://mysunatislam.github.io/asha-aethermind/

- **Track:** Medical and Healthcare
- **UN SDG target:** 3.8 (universal health coverage)
- **Team Asha:** Mysunat Islam (lead, MIST BME), Md Sifat Bin Jibon (UIU CSE), Hasibul Hasan Rahim (DIU CSE), Mashiyat Borno

## What this repository is

This repository holds only the **static frontend mockup** allowed for Round 1 (rulebook section 5.3). It is plain HTML, CSS and JavaScript with no build step:

- `index.html`: all screens (landing, patient, eye typing, caregiver, wellbeing, how it works)
- `styles.css`: calm, high-contrast styling with large touch targets and dark mode
- `app.js`: hash routing, the English/Bangla toggle and simulated interactions

There is **no backend, no database, no API integration and no AI/ML code** here. The camera is never opened. Requests are kept in page memory and "delivery" (Sent, Received, Acknowledged) is simulated with timers. Word suggestions in eye typing come from a fixed list. All people and numbers are sample data.

**FaceSpeak and FingerSpeak are simulated.** The patient screen shows a drawn face and a drawn hand with landmark dots, moved by a script (`app.js`, "Simulated FaceSpeak and FingerSpeak"). Nothing is detected: the "camera" panel is an SVG animation, and the gaze, blinks and hand signs are pre-set poses. It shows the planned interaction only; real face and hand tracking will be written in the build phase.

## Core user flow to try

1. **Patient → FaceSpeak** → press **Play demo**: the gaze ring moves to a tile, two blinks choose it, a long blink sends it. Or use the Look / Blink twice / Long blink buttons.
2. **Patient → FingerSpeak** → press **Play demo**: two fingers choose Water and a thumbs up sends it. Or tap a sign (✌ Water, ☝ Toilet, ✊ Pain, 🖐 Call family, 👍 Yes).
3. Any tile can also be tapped → confirm → watch Sent, Received, Acknowledged.
4. **Patient → Spell a message** → pick a letter group, then a letter, or a suggested word → Send to family.
5. **Caregiver** → see incoming requests and tap "I'm coming".
6. Switch **বাংলা / English** at the top right.

Run locally: open `index.html` in a browser, or `python3 -m http.server` in this folder.

## Planned build (December 11–20)

On-device face, eye and hand landmark sensing in the browser (camera images stay on the phone), a request service with delivery receipts and push notifications, and a Bangla assistant that turns unclear speech into a sentence the person confirms before it is sent. All of this will be written during the build window.

## AI tools and APIs disclosure

- **In this mockup:** none. No AI model, AI API or external API is called.
- **Planned for the build phase:** browser-based landmark models (such as Google MediaPipe) for eye, face and hand sensing, and a large language model API for the Bangla assistant. The exact providers will be listed here when that code is added.
- **Used to make this repository:** Anthropic's Claude (Claude Code) helped write the mockup and this README; the team reviewed it.
- **Used to make the 3-minute pitch video:** Google Gemini generated the short scenes labelled "AI-generated · illustrative" on screen. The app screens in the video are this mockup.

## Disclaimer

Asha is an assistive communication tool, not a medical device or an emergency service. In an emergency, call 999.

## License

[MIT](LICENSE)
