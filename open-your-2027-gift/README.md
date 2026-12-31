# OPEN YOUR 2027 GIFT

A luxury black-and-gold interactive **New Year 2027** digital gift experience built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and high-DPI **HTML5 Canvas**.

## Features

- **Welcome Screen**: Luxury velvet obsidian & champagne gold stage featuring a sculpted **CSS 3D golden gift box** with satin ribbons, multi-loop bow, orbiting sparkles, and volumetric lighting.
- **Cinematic Gift Opening**:
  - Anticipation wiggle with glowing light leaking from beneath the lid seam
  - Metallic ribbon bow lifts & spins away as the lid pops open in 3D
  - Golden pillar of light, shockwave rings, and radial flash burst
  - 200+ metallic tumbling golden confetti ribbons & glowing embers erupt from the box
  - Choreographed opening fireworks salvo
- **New Year 2027 Greeting**: Staggered cinematic typography reveal with shimmering metallic `2027` numerals, frosted obsidian-gold ornamental card, heartfelt message, and interactive **tap-anywhere-in-the-sky fireworks**.
- **Celebration Background Music**:
  - Built-in royalty-free original Web Audio API instrumental score (celesta arpeggios, warm pads, hall reverb, gift-open harp flourish, subtle firework pops) — works offline with zero broken links.
  - Optional custom audio drop-in: place any royalty-free `.mp3` / `.ogg` / `.wav` / `.m4a` file in `src/assets/audio/` and it will automatically play with smooth fade-in and graceful fallback.
  - Floating **Music ON / OFF** button with animated equalizer bars.
- **Sharing & Replay**:
  - **Share This Gift** (Web Share API with automatic clipboard fallback)
  - **Share on WhatsApp** (pre-filled message with the live website URL)
  - **Copy Link** (Clipboard API + legacy fallback + toast notification)
  - **Open Again** button to replay the entire gift-opening sequence
- **Accessibility & Performance**:
  - Respects `prefers-reduced-motion` across both Framer Motion and Canvas effects
  - Mobile-first, responsive from 360px phones to wide desktops, safe-area inset aware, zero horizontal scrolling
  - DPR-scaled Canvas rendering for crisp retina visuals

## Project Structure

```text
open-your-2027-gift/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── audio/          # Optional custom royalty-free MP3/OGG/WAV track
│   │   └── images/         # Optional custom imagery (e.g., OG social card)
│   ├── components/
│   │   ├── WelcomeScreen.jsx
│   │   ├── GiftBox.jsx
│   │   ├── GreetingScreen.jsx
│   │   ├── Fireworks.jsx
│   │   ├── ParticleEffects.jsx
│   │   ├── MusicControl.jsx
│   │   ├── ShareButtons.jsx
│   │   └── Footer.jsx
│   ├── utils/
│   │   └── celebrationAudio.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Installation & Local Development

```bash
cd open-your-2027-gift
npm install
npm run dev
```

Open the local URL printed by Vite (default: `http://localhost:5173`).

## Production Build

```bash
npm run build
npm run preview
```

The production-ready static bundle is output to `dist/`.

## Deploy to GitHub

```bash
cd open-your-2027-gift
git init
git add .
git commit -m "Initial commit: Open Your 2027 Gift"
git branch -M main
git remote add origin https://github.com/<your-username>/open-your-2027-gift.git
git push -u origin main
```

## Deploy to Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository (`open-your-2027-gift`).
3. Vercel automatically detects **Vite** (configured via `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Your interactive New Year 2027 gift will be live in seconds!

*(If deploying from the parent monorepo instead, set **Root Directory** to `open-your-2027-gift` in Vercel Project Settings.)*

## License

Free to share and customize for New Year 2027 celebrations.
