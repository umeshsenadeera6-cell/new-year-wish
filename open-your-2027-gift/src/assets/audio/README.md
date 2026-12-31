# Audio Assets

By default, **OPEN YOUR 2027 GIFT** generates a lush, royalty-free original instrumental celebration score in real time using the Web Audio API (`src/utils/celebrationAudio.js`)—complete with warm ambient string pads, celesta/bell arpeggios, shimmering reverb, smooth volume fade-in, and a magical gift-opening harp flourish.

It requires **zero external downloads**, works offline, and never fails with 404 or CORS errors.

## Optional: Use a Custom Royalty-Free Audio Track

If you would like to replace the built-in instrumental with your own MP3, OGG, WAV, or M4A file:

1. Place a royalty-free instrumental file inside this folder (`src/assets/audio/`), for example:
   `celebration.mp3`
2. Rebuild or restart Vite (`npm run dev` / `npm run build`).
3. The app automatically detects it via `import.meta.glob` and plays it with smooth fade-in. If the file is missing, corrupted, or blocked by the browser, the app falls back gracefully to the built-in celebration score.
