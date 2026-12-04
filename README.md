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

## Core user flow to try

1. **Patient** → pick a tile (for example Water) → confirm → watch Sent, Received, Acknowledged.
2. **Patient → Spell a message** → pick a letter group, then a letter, or a suggested word → Send to family.
3. **Caregiver** → see incoming requests and tap "I'm coming".
4. Switch **বাংলা / English** at the top right.

Run locally: open `index.html` in a browser, or `python3 -m http.server` in this folder.

## Planned build (December 11–20)

On-device face, eye and hand landmark sensing in the browser (camera images stay on the phone), a request service with delivery receipts and push notifications, and a Bangla assistant that turns unclear speech into a sentence the person confirms before it is sent. All of this will be written during the build window.

## AI tools and APIs disclosure

- **In this mockup:** none. No AI model, AI API or external API is called.
- **Planned for the build phase:** browser-based landmark models (such as Google MediaPipe) for eye, face and hand sensing, and a large language model API for the Bangla assistant. The exact providers will be listed here when that code is added.
- **Used to make this repository:** Anthropic's Claude (Claude Code) helped write the mockup and this README; the team reviewed it.

## Disclaimer

Asha is an assistive communication tool, not a medical device or an emergency service. In an emergency, call 999.

## License

[MIT](LICENSE)
