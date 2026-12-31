import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import GiftBox from './GiftBox.jsx';

export default function WelcomeScreen({
  isOpening = false,
  onOpen,
  reducedMotion = false,
}) {
  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="safe-pad-top safe-pad-bottom relative z-20 flex min-h-dvh w-full flex-col items-center justify-center px-5 pt-18 pb-10 text-center sm:py-10"
    >
      {/* Top ornamental eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={isOpening ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-5 flex items-center justify-center gap-3 sm:mb-6"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#e6bf5e]/70 sm:w-14" />
        <span className="flex items-center gap-1.5 text-[10px] font-medium tracking-[0.28em] text-[#e7ca7b]/90 uppercase sm:text-[11px]">
          <Sparkles className="h-3 w-3 text-[#f5d77c]" aria-hidden="true" />
          New Year 2027
          <Sparkles className="h-3 w-3 text-[#f5d77c]" aria-hidden="true" />
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#e6bf5e]/70 sm:w-14" />
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={
          isOpening
            ? { opacity: 0, y: -16, filter: 'blur(4px)' }
            : { opacity: 1, y: 0, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.85, delay: isOpening ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-gold-shimmer max-w-3xl text-[clamp(1.65rem,5.4vw,3.35rem)] leading-[1.16] font-semibold tracking-[0.12em] uppercase drop-shadow-[0_6px_24px_rgba(212,175,55,0.22)]"
      >
        A LITTLE SURPRISE
        <br />
        FOR YOU
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={isOpening ? { opacity: 0, y: -10 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: isOpening ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif-luxury mt-3 max-w-xl text-[clamp(1.18rem,3.3vw,1.6rem)] font-normal tracking-[0.06em] text-[#efe5cb]/88 italic"
      >
        Something special is waiting...
      </motion.p>

      {/* Center 3D Golden Gift Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.86, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="my-5 flex w-full items-center justify-center sm:my-7"
      >
        <GiftBox
          isOpening={isOpening}
          onOpen={onOpen}
          reducedMotion={reducedMotion}
        />
      </motion.div>

      {/* Primary CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={isOpening ? { opacity: 0, y: 24, scale: 0.95 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: isOpening ? 0.45 : 0.8, delay: isOpening ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-3.5"
      >
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="btn-gold-primary font-display flex min-h-[54px] cursor-pointer items-center justify-center gap-3 rounded-full px-8 py-3.5 text-[13px] font-bold tracking-[0.16em] uppercase sm:px-11 sm:text-sm"
        >
          <Gift className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
          <span>OPEN YOUR 2027 GIFT</span>
        </motion.button>

        <p className="text-[11px] font-medium tracking-[0.2em] text-[#e7d6ad]/82 uppercase">
          Tap the gift or button · Best with sound
        </p>
      </motion.div>
    </motion.section>
  );
}
