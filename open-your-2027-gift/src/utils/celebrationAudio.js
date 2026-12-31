/**
 * Luxury Celebration Audio Engine
 * --------------------------------
 * - Automatically detects any custom royalty-free audio track placed in
 *   src/assets/audio/ (mp3, ogg, wav, m4a).
 * - If no custom file exists (or fails to load/play), seamlessly synthesizes
 *   a warm, original instrumental New Year celebration score using the
 *   Web Audio API (celesta bell arpeggios, lush velvet pads, hall reverb,
 *   and gentle pyrotechnic sparkle chimes).
 * - Provides smooth fade-in / fade-out and handles missing/blocked audio gracefully.
 */

const CUSTOM_AUDIO_MODULES = import.meta.glob(
  '../assets/audio/*.{mp3,ogg,wav,m4a}',
  { eager: true, query: '?url', import: 'default' }
);

const CUSTOM_AUDIO_URL = Object.values(CUSTOM_AUDIO_MODULES)[0] || null;

// Warm uplifting progression in D Major:
// Dmaj9 -> A/C# -> Bm9 -> Gmaj7 -> D/F# -> Em9 -> A13sus4 -> A
const CHORD_PROGRESSION = [
  { pad: [146.83, 220.0, 277.18, 329.63], arp: [587.33, 659.25, 739.99, 880.0, 1108.73] },
  { pad: [138.59, 220.0, 277.18, 329.63], arp: [554.37, 659.25, 880.0, 1108.73, 1318.51] },
  { pad: [123.47, 185.0, 293.66, 369.99], arp: [493.88, 587.33, 739.99, 987.77, 1174.66] },
  { pad: [196.0, 246.94, 293.66, 369.99], arp: [587.33, 739.99, 987.77, 1174.66, 1479.98] },
  { pad: [185.0, 220.0, 293.66, 369.99], arp: [587.33, 739.99, 880.0, 1174.66, 1318.51] },
  { pad: [164.81, 246.94, 293.66, 392.0], arp: [493.88, 659.25, 783.99, 987.77, 1318.51] },
  { pad: [110.0, 196.0, 246.94, 293.66], arp: [440.0, 587.33, 739.99, 880.0, 1174.66] },
  { pad: [110.0, 164.81, 220.0, 277.18], arp: [554.37, 659.25, 880.0, 1108.73, 1479.98] },
];

class CelebrationAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.isPlaying = false;
    this.usingCustomFile = false;
    this.audioEl = null;
    this.fadeTimer = null;
    this.schedulerTimer = null;
    this.barIndex = 0;
    this.targetVolume = 0.58;
    this.lastPopTime = 0;
  }

  _ensureContext() {
    if (this.ctx) return true;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.reverbNode = this._createHallReverb(this.ctx, 2.8, 2.4);
      this.reverbNode.connect(this.masterGain);

      return true;
    } catch {
      return false;
    }
  }

  _createHallReverb(ctx, duration = 2.6, decay = 2.2) {
    const convolver = ctx.createConvolver();
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const env = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * env * 0.45;
      }
    }

    convolver.buffer = impulse;
    return convolver;
  }

  _playCustomFile() {
    if (!CUSTOM_AUDIO_URL) return false;
    try {
      if (!this.audioEl) {
        this.audioEl = new Audio(CUSTOM_AUDIO_URL);
        this.audioEl.loop = true;
        this.audioEl.preload = 'auto';
        this.audioEl.volume = 0;
        this.audioEl.addEventListener('error', () => {
          // Gracefully switch to procedural score if the custom file fails
          this.usingCustomFile = false;
          if (this.isPlaying) {
            this._startSynthLoop();
          }
        });
      }

      const playPromise = this.audioEl.play();
      this.usingCustomFile = true;
      this._fadeHtmlAudio(this.targetVolume, 1800);

      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          this.usingCustomFile = false;
          if (this.isPlaying) {
            this._startSynthLoop();
          }
        });
      }
      return true;
    } catch {
      this.usingCustomFile = false;
      return false;
    }
  }

  _fadeHtmlAudio(target, durationMs = 1500) {
    if (!this.audioEl) return;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    const startVol = this.audioEl.volume;
    const steps = 30;
    const stepTime = Math.max(20, Math.floor(durationMs / steps));
    let current = 0;

    this.fadeTimer = setInterval(() => {
      current += 1;
      const ratio = Math.min(1, current / steps);
      const nextVol = startVol + (target - startVol) * ratio;
      this.audioEl.volume = Math.max(0, Math.min(1, nextVol));
      if (ratio >= 1) {
        clearInterval(this.fadeTimer);
        this.fadeTimer = null;
        if (target === 0 && !this.isPlaying) {
          this.audioEl.pause();
        }
      }
    }, stepTime);
  }

  _playPadChord(freqs, startTime, duration) {
    if (!this.ctx || !this.masterGain || !this.reverbNode) return;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, startTime);
    filter.frequency.exponentialRampToValueAtTime(980, startTime + duration * 0.42);
    filter.frequency.exponentialRampToValueAtTime(420, startTime + duration);

    const chordGain = this.ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, startTime);
    chordGain.gain.linearRampToValueAtTime(0.085, startTime + 1.15);
    chordGain.gain.linearRampToValueAtTime(0.06, startTime + duration - 0.9);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.3);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);
    chordGain.connect(this.reverbNode);

    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4.5, startTime);
      osc.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.35);
    });
  }

  _playCelestaNote(freq, startTime, volume = 0.085, duration = 2.3) {
    if (!this.ctx || !this.masterGain || !this.reverbNode) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);
    gain.connect(this.reverbNode);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.1);
    overtone.stop(startTime + duration + 0.1);
  }

  _scheduleBar() {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;
    const barDuration = 4.2;
    const chord = CHORD_PROGRESSION[this.barIndex % CHORD_PROGRESSION.length];
    const now = this.ctx.currentTime + 0.06;

    // Warm string pad chord
    this._playPadChord(chord.pad, now, barDuration);

    // Delicate music-box arpeggio
    const step = 0.52;
    chord.arp.forEach((note, i) => {
      this._playCelestaNote(note, now + i * step, i === 4 ? 0.062 : 0.072, 2.2);
    });

    // Shimmering echo note on the tail of the bar
    const echoNote = chord.arp[this.barIndex % 2 === 0 ? 3 : 4];
    this._playCelestaNote(echoNote, now + 3.15, 0.048, 2.6);

    // Deep subtle bass anchor
    const bass = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bass.type = 'sine';
    bass.frequency.setValueAtTime(chord.pad[0] * 0.5, now);
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.linearRampToValueAtTime(0.09, now + 0.4);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + barDuration - 0.15);
    bass.connect(bassGain);
    bassGain.connect(this.masterGain);
    bass.start(now);
    bass.stop(now + barDuration);

    this.barIndex += 1;
  }

  _startSynthLoop() {
    if (!this._ensureContext()) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.targetVolume, now + 1.9);

    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    this._scheduleBar();
    this.schedulerTimer = setInterval(() => {
      if (this.isPlaying) this._scheduleBar();
    }, 4200);
  }

  start() {
    if (this.isPlaying) return true;
    this.isPlaying = true;

    // Try optional user-provided audio file first
    if (CUSTOM_AUDIO_URL && this._playCustomFile()) {
      return true;
    }

    this._startSynthLoop();
    return true;
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    if (this.usingCustomFile && this.audioEl) {
      this._fadeHtmlAudio(0, 700);
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  /** Magical ascending golden harp glissando when the gift opens */
  playOpenFlourish() {
    if (!this._ensureContext()) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime + 0.02;
    const glissando = [
      293.66, 369.99, 440.0, 554.37, 587.33, 739.99, 880.0, 1108.73, 1174.66, 1479.98, 1760.0,
    ];
    glissando.forEach((freq, i) => {
      this._playCelestaNote(freq, now + i * 0.068, 0.095, 2.8);
    });

    // Warm golden whoosh sweep
    try {
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.95);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(320, now);
      filter.frequency.exponentialRampToValueAtTime(2200, now + 0.7);
      filter.Q.setValueAtTime(1.4, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      gain.connect(this.reverbNode);
      noise.start(now);
    } catch {
      // Ignore if noise synthesis is unavailable
    }
  }

  /** Subtle warm distant firework burst pop (throttled & gentle) */
  playFireworkPop(intensity = 0.7) {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (now - this.lastPopTime < 0.42) return;
    this.lastPopTime = now;

    try {
      // Low muted thump
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.28);
      oscGain.gain.setValueAtTime(0.0001, now);
      oscGain.gain.linearRampToValueAtTime(0.055 * intensity, now + 0.015);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      osc.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.32);

      // Soft sparkle shimmer crackle
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.22);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.8);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1800, now);

      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.032 * intensity, now);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.reverbNode);
      noise.start(now);
    } catch {
      // Silent fallback
    }
  }
}

export const celebrationAudio = new CelebrationAudioEngine();
