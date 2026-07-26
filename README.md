# SightQuest MVP

This repository contains a browser-first MVP for **SightQuest**, a playful English learning adventure for children ages 5-8.

## What is implemented

- Adult setup flow with parent and child name inputs
- Photo upload with OCR-assisted word extraction
- Manual word confirmation and theme selection
- A fixed 10-word mission where each uploaded word is learned during play
- Three mini-games cycled across the 10 rounds:
  - Ice Word Jump
  - Feed the Word Monster
  - Silly Sentence Builder
- Voice-guided play using the browser speech synthesis API when available
- Stars, progress report, tricky-word replay, and restart flow
- Local persistence for the basic parent progress report

## Run locally

Open `index.html` in a browser. No build step is required.

If you want better local file loading behavior, serve the folder with any static server, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Notes

- OCR uses Tesseract.js from a CDN when available. If OCR cannot run, the app falls back to manual word entry.
- The app is intentionally front-end only so it matches the current MVP scope and can be exercised quickly in a browser.
