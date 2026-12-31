import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import WelcomeScreen from './components/WelcomeScreen.jsx';
import GreetingScreen from './components/GreetingScreen.jsx';
import ParticleEffects from './components/ParticleEffects.jsx';
import Fireworks from './components/Fireworks.jsx';
import MusicControl from './components/MusicControl.jsx';
import { celebrationAudio } from './utils/celebrationAudio.js';

export default function App() {
  // Stages: 'welcome' -> 'opening' -> 'greeting'
  const [stage, setStage] = useState('welcome');
  const [burstKey, setBurstKey] = useState(0);
  const [salvoKey, setSalvoKey] = useState(0);
  const [showLightFlash, setShowLightFlash] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const timersRef = useRef([]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', update);
      return () => mq.removeEventListener('change', update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, []);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
      celebrationAudio.stop();
    };
  }, [clearScheduledTimers]);

  const handleOpenGift = useCallback(() => {
    if (stage !== 'welcome') return;

    clearScheduledTimers();
    setStage('opening');

    // Start music gracefully on first user interaction (unless user manually muted it)
    if (!userMuted) {
      const started = celebrationAudio.start();
      if (started) setIsMusicPlaying(true);
    }

    if (reducedMotion) {
      const t = setTimeout(() => {
        setStage('greeting');
      }, 480);
      timersRef.current.push(t);
      return;
    }

    // 1. Subtle golden lid-unseal chime right as the lid swings open
    const lidTimer = setTimeout(() => {
      if (!userMuted) {
        celebrationAudio.playOpenFlourish();
      }
    }, 620);

    // 2. Canvas fountain burst (confetti ribbons + embers) erupts from open mouth
    const burstTimer = setTimeout(() => {
      setBurstKey((k) => k + 1);
      setShowLightFlash(true);
    }, 860);

    // 3. Choreographed fireworks salvo arcs upward framing the open box
    const salvoTimer = setTimeout(() => {
      setSalvoKey((k) => k + 1);
    }, 1060);

    // 4. Softly fade warm golden veil
    const flashOffTimer = setTimeout(() => {
      setShowLightFlash(false);
    }, 2400);

    // 5. Transition smoothly into the New Year 2027 greeting
    const greetingTimer = setTimeout(() => {
      setStage('greeting');
    }, 2620);

    timersRef.current.push(lidTimer, burstTimer, salvoTimer, flashOffTimer, greetingTimer);
  }, [stage, userMuted, reducedMotion, clearScheduledTimers]);

  const handleToggleMusic = useCallback(() => {
    const nowPlaying = celebrationAudio.toggle();
    setIsMusicPlaying(nowPlaying);
    setUserMuted(!nowPlaying);
  }, []);

  const handleFireworkBurst = useCallback(
    (intensity) => {
      if (isMusicPlaying) {
        celebrationAudio.playFireworkPop(intensity);
      }
    },
    [isMusicPlaying]
  );

  return (
    <main className="relative min-h-dvh w-full overflow-x-clip">
      {/* Ambient cinematic vignette + spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 42%, rgba(212, 168, 52, 0.14) 0%, rgba(120, 82, 18, 0.05) 42%, rgba(5, 5, 7, 0) 72%)',
        }}
      />

      {/* Subtle luxury grain texture */}
      <div
        aria-hidden="true"
        className="luxury-grain pointer-events-none fixed inset-0 z-0 opacity-40"
      />

      {/* Full-screen starfield, ambient golden dust & burst confetti */}
      <ParticleEffects
        stage={stage}
        burstKey={burstKey}
        reducedMotion={reducedMotion}
      />

      {/* Spectacular golden fireworks canvas */}
      <Fireworks
        active={stage === 'greeting'}
        salvoKey={salvoKey}
        reducedMotion={reducedMotion}
        onBurst={handleFireworkBurst}
      />

      {/* Warm champagne golden mist veil blooming softly as the box opens */}
      <AnimatePresence>
        {showLightFlash && (
          <motion.div
            key="golden-explosion-flash"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: [0, 0.56, 0.34, 0], scale: [0.4, 1.3, 1.8, 2.25] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.55, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-30"
            style={{
              background:
                'radial-gradient(circle at 50% 49%, rgba(255, 250, 224, 0.9) 0%, rgba(247, 212, 108, 0.52) 28%, rgba(212, 162, 42, 0.16) 58%, rgba(5, 5, 7, 0) 82%)',
            }}
          />
        )}
      </AnimatePresence>

      {/* Main Screens */}
      <AnimatePresence mode="wait">
        {stage === 'greeting' ? (
          <GreetingScreen
            key="greeting"
            reducedMotion={reducedMotion}
          />
        ) : (
          <WelcomeScreen
            key="welcome"
            isOpening={stage === 'opening'}
            onOpen={handleOpenGift}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>

      {/* Floating Music ON/OFF control */}
      <MusicControl isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
    </main>
  );
}
