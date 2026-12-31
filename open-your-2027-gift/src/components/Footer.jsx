import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, delay: 1.25 }}
      className="safe-pad-bottom relative z-20 mt-10 w-full px-5 pt-6 pb-12 text-center"
    >
      <div className="mx-auto mb-5 h-px w-28 bg-gradient-to-r from-transparent via-[#d4af37]/45 to-transparent sm:w-44" />
      <p className="text-xs font-medium tracking-[0.1em] text-[#dfd1ae]/82 sm:text-[13px]">
        Crafted with <span role="img" aria-label="love">❤️</span>
      </p>
      <p className="font-display mt-2 text-[10px] font-medium tracking-[0.26em] text-[#d9b864]/78 uppercase sm:text-[11px]">
        GOODBYE 2026 | WELCOME 2027
      </p>
    </motion.footer>
  );
}
