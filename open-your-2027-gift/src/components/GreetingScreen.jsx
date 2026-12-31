import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Footer from './Footer.jsx';

const GREETING_PARAGRAPHS = [
  'Another year, another chapter, and another chance to create beautiful memories.',
  'Thank you to everyone who made my 2026 special.',
  'May 2027 bring you happiness, good health, endless opportunities, success and countless reasons to smile.',
  'May this new year bring peace to your heart, warmth to your home, and bright moments every single day.',
  'Cheers to new beginnings and beautiful memories!',
];

function CornerOrnament({ className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={`pointer-events-none h-7 w-7 text-[#e8c260]/60 sm:h-9 sm:w-9 ${className}`}
    >
      <path d="M2 22V2H22" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 15V7H15" stroke="currentColor" strokeWidth="0.7" opacity="0.65" />
      <circle cx="7" cy="7" r="1.4" fill="currentColor" />
    </svg>
  );
}

export default function GreetingScreen({ reducedMotion = false }) {
  const itemVariants = {
    hidden: reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 16, filter: 'blur(3px)' },
    visible: (delay) => ({
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: reducedMotion ? 0.3 : 0.68,
        delay: reducedMotion ? delay * 0.2 : delay,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <motion.section
      key="greeting-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="safe-pad-top relative z-20 flex min-h-dvh w-full flex-col items-center justify-between px-4 pt-20 sm:px-6 lg:pt-14"
    >
      <div className="flex w-full flex-1 flex-col items-center justify-center">
        {/* Ceremonial Frosted Obsidian-Gold Card */}
        <motion.article
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="greeting-card relative w-full max-w-[720px] rounded-[28px] px-6 py-10 text-center sm:px-12 sm:py-14"
        >
          {/* Ornamental gold corners */}
          <CornerOrnament className="absolute top-4 left-4" />
          <CornerOrnament className="absolute top-4 right-4 rotate-90" />
          <CornerOrnament className="absolute bottom-4 left-4 -rotate-90" />
          <CornerOrnament className="absolute right-4 bottom-4 rotate-180" />

          {/* Subtle ambient crest line */}
          <motion.div
            custom={0.12}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#e8c260]/75 sm:w-16" />
            <Sparkles className="h-4 w-4 text-[#f6d97e]" aria-hidden="true" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#e8c260]/75 sm:w-16" />
          </motion.div>

          {/* HAPPY NEW YEAR */}
          <motion.h1
            custom={0.22}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="font-display text-gold-gradient text-[clamp(1.4rem,4.6vw,2.65rem)] leading-[1.2] font-semibold tracking-[0.2em] uppercase"
          >
            HAPPY NEW YEAR
          </motion.h1>

          {/* Monumental 2027 Numerals */}
          <motion.div
            custom={0.36}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="relative my-2 flex items-center justify-center sm:my-3"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-20 w-48 rounded-full bg-[#e5b842]/18 blur-2xl sm:h-28 sm:w-72"
            />
            <span className="font-display text-gold-shimmer relative text-[clamp(4.1rem,16vw,7.4rem)] leading-none font-bold tracking-[0.12em] drop-shadow-[0_10px_36px_rgba(212,175,55,0.34)]">
              2027
            </span>
          </motion.div>

          {/* Hairline ornament under 2027 */}
          <motion.div
            custom={0.48}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto my-6 flex max-w-xs items-center justify-center gap-3 sm:my-7"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e6bf5c]/60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#f7dc84] shadow-[0_0_10px_rgba(247,220,132,0.85)]" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e6bf5c]/60" />
          </motion.div>

          {/* Heartfelt Greeting Paragraphs */}
          <div className="mx-auto max-w-[540px] space-y-4 sm:space-y-5">
            {GREETING_PARAGRAPHS.map((line, index) => (
              <motion.p
                key={index}
                custom={0.44 + index * 0.09}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                className="font-serif-luxury text-[clamp(1.18rem,2.7vw,1.44rem)] leading-[1.6] font-normal tracking-[0.01em] text-[#f3ead4]/92"
              >
                {line}
              </motion.p>
            ))}
          </div>

          {/* Closing Ornament */}
          <motion.div
            custom={0.94}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mx-auto my-7 flex max-w-[200px] items-center justify-center gap-3 sm:my-8"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#e6bf5c]/55" />
            <Sparkles className="h-3.5 w-3.5 text-[#f4d271]" aria-hidden="true" />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#e6bf5c]/55" />
          </motion.div>

          {/* Final Message */}
          <motion.div
            custom={1.04}
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            <p className="font-display text-[clamp(0.95rem,2.6vw,1.2rem)] leading-relaxed font-semibold tracking-[0.14em] text-[#fae7b1] uppercase">
              May all your dreams come true in 2027!
            </p>
            <p className="font-display text-gold-shimmer text-[clamp(1.05rem,2.8vw,1.3rem)] font-semibold tracking-[0.22em] uppercase">
              WITH LOVE <span role="img" aria-label="heart">❤️</span>
            </p>
            <div className="flex justify-center pt-3">
              <p className="font-display inline-flex items-center gap-2.5 rounded-full border border-[#e8c260]/50 bg-gradient-to-b from-[#2f230f]/90 to-[#140e07]/92 px-5 py-2 text-[clamp(0.78rem,2.2vw,0.95rem)] font-semibold tracking-[0.16em] text-[#f8e6b4] uppercase shadow-[0_0_28px_rgba(212,175,55,0.26),0_1px_0_rgba(255,244,196,0.28)_inset] sm:px-7 sm:py-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#f7dc84] shadow-[0_0_10px_rgba(247,220,132,0.95)]"
                />
                <span>
                  Greetings from{' '}
                  <span className="text-gold-shimmer font-bold">Umesh</span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#f7dc84] shadow-[0_0_10px_rgba(247,220,132,0.95)]"
                />
              </p>
            </div>
          </motion.div>
        </motion.article>

        {/* Interactive fireworks hint */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 text-[11px] font-medium tracking-[0.18em] text-[#e7d6ad]/80 uppercase sm:mt-8"
        >
          Tap anywhere in the night sky for extra fireworks
        </motion.p>
      </div>

      <Footer />
    </motion.section>
  );
}
