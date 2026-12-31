import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicControl({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Turn celebration music off' : 'Turn celebration music on'}
      aria-pressed={isPlaying}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.94 }}
      className="absolute top-3.5 right-3.5 z-50 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#e8c260]/45 bg-[#0c0a0d]/88 px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] text-[#f7e7b6] uppercase shadow-[0_10px_30px_rgba(0,0,0,0.6),0_0_20px_rgba(212,175,55,0.16)] backdrop-blur-md transition-colors hover:border-[#f7dc88]/80 hover:bg-[#19130b]/92 hover:text-[#fff8e0] lg:fixed lg:top-auto lg:right-6 lg:bottom-6 lg:min-h-[48px] lg:gap-2.5 lg:px-4 lg:py-2.5 lg:text-xs"
      style={{
        marginTop: 'env(safe-area-inset-top)',
        marginBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      {isPlaying ? (
        <>
          <Volume2 className="h-4 w-4 text-[#f5d576]" aria-hidden="true" />
          <span className="hidden sm:inline">Music On</span>
          <span
            aria-hidden="true"
            className="flex h-3.5 items-end gap-[2px]"
          >
            {[0, 0.18, 0.34].map((delay, idx) => (
              <motion.span
                key={idx}
                className="w-[2px] rounded-full bg-[#f5d576]"
                animate={{ height: ['35%', '100%', '45%', '85%', '35%'] }}
                transition={{
                  duration: 1.15,
                  repeat: Infinity,
                  delay,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-4 w-4 text-[#cbb88c]" aria-hidden="true" />
          <span className="hidden sm:inline">Music Off</span>
        </>
      )}
    </motion.button>
  );
}
