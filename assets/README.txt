# Magical Birthday Adventure – Ankita Mishra Edition

An interactive, story-driven three-level birthday experience built with pure HTML5, CSS3, Vanilla JavaScript, HTML5 Canvas, and the Web Audio API. No frameworks, backend, database, or paid APIs required.

## What's Inside

1. **Cinematic Loading Screen & Magical Envelope Intro**
   - Dark pastel-purple starry night with a floating envelope sealed with a heart.
   - Clicking the envelope animates it opening, releases floating pink hearts, and reveals the birthday invitation.
2. **Three-Level Adventure (with Level Selection & Progress Tracking)**
   - **Level 1 – Heart Collection**: Pink magical garden with butterflies and swaying flowers. Tap 5 glowing hearts to unlock Mystery Gift 1 and Level 2.
   - **Level 2 – Gift Hunt**: Dreamy pastel birthday room with fairy string lights and bunting. Catch 10 falling gifts using Arrow/A/D keys, on-screen buttons, or touch drag. Each gift reveals a positive note and unlocks Mystery Gift 2 and Level 3.
   - **Level 3 – Star Wish**: Purple night sky with a crescent moon. Collect 7 sparkling stars and watch them glide together into a glowing heart constellation to unlock Mystery Gift 3, the Interactive Birthday Cake, and the Final Surprise.
3. **Mystery Gift System**
   - Three locked animated boxes (Gift 1: personalized message, Gift 2: Memory Universe photo, Gift 3: hidden note).
4. **Secret Easter Egg – 7 Hidden Glowing Hearts**
   - Discover 7 softly glowing hearts tucked across the screens (counter in top bar). Finding all 7 triggers a harp chime, heart-shaped confetti, a secret envelope note, and the completion badge.
5. **Interactive Birthday Cake**
   - Click individual candles to light or extinguish them, hold the **Make a Wish** button and release for a wish burst, or try optional Microphone Blow detection (with full button fallback).
6. **Memory Universe**
   - Floating Polaroid frames with gentle parallax movement, drag-and-drop multi-photo upload, editable captions, and full-screen lightbox. Uses only creator-uploaded photos.
7. **Cinematic Final Surprise**
   - 7-step choreographed finale: darkening starry sky, glowing heart constellation, rising cake, heart confetti, romantic Web Audio melody, and typewriter birthday letter with customizable sender name.
8. **Creator Customization & Music Controls**
   - Click **Edit** in the header anytime to customize the sender name, mystery gift messages, secret 7-hearts message, and final birthday letter (saved automatically in browser localStorage).
   - Click **Music** in the header to play/pause the built-in music-box melody, adjust volume, see live visualizer bars, or upload your own MP3.

## How to Run Locally (VS Code + Live Server)

1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## How to Add Permanent Hosted Photos or Default Song

- Photos: Put image files in `assets/images/` and add them to `HOSTED_GALLERY_PHOTOS` in `script.js`.
- Music: Put an MP3 file in `assets/music/` and set `HOSTED_DEFAULT_AUDIO` in `script.js`.

## How to Deploy on GitHub Pages

1. Create a public GitHub repository and upload `index.html`, `style.css`, `script.js`, and `assets/`.
2. Go to **Settings → Pages**, pick branch `main` and folder `/ (root)`, and click **Save**.
3. Open your live link once GitHub finishes publishing.

Made with ❤️ and a little bit of code.
