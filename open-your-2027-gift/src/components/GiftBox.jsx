import { useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Photorealistic Studio-Lit 3D Golden Gift Box
 * Enhanced 6-Act Cinematic Opening Choreography:
 *  Act 1 (0.00–0.55s): Physical squash anticipation + pulsing seam light + swaying 2027 seal
 *  Act 2 (0.42–1.25s): Volumetric satin bow lifts, unties & dissolves into golden halo
 *  Act 3 (0.68–1.85s): Real rear-hinged lid swings open past 100° revealing gold underside
 *  Act 4 (0.82–2.55s): Feathered god-rays + rising spiral magic wisps + 3 delicate ripples
 *  Act 5 (1.12–2.60s): Camera gently peeks in toward the glowing velvet core cavity
 *  Act 6 (2.20–2.65s): Smooth luminous dissolve into the 2027 greeting
 */
export default function GiftBox({
  isOpening = false,
  onOpen,
  reducedMotion = false,
}) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 18, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 18, mass: 0.65 });

  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const sheenShift = useTransform(smoothX, [-0.5, 0.5], ['-35%', '35%']);

  const handlePointerMove = (e) => {
    if (isOpening || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const orbitSparkles = useMemo(
    () => [
      { id: 1, x: -130, y: -44, size: 4.5, delay: 0.1, duration: 3.2 },
      { id: 2, x: 126, y: -64, size: 3.5, delay: 0.7, duration: 3.8 },
      { id: 3, x: -108, y: 60, size: 3, delay: 1.2, duration: 2.9 },
      { id: 4, x: 132, y: 42, size: 5, delay: 0.4, duration: 3.5 },
      { id: 5, x: -48, y: -120, size: 3.8, delay: 1.6, duration: 3.1 },
      { id: 6, x: 62, y: -112, size: 3.2, delay: 0.9, duration: 3.9 },
      { id: 7, x: -8, y: -136, size: 4, delay: 0.3, duration: 2.7 },
    ],
    []
  );

  // Magic golden orbs & light wisps rising gracefully from inside the box mouth
  const risingWisps = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const spread = (i / 17 - 0.5) * 2; // -1 to 1
        return {
          id: i,
          startX: spread * 46 + (i % 3 - 1) * 8,
          driftX: spread * 145 + (i % 2 === 0 ? 22 : -22),
          peakY: -(170 + (i % 5) * 48),
          size: 3.5 + (i % 4) * 2.1,
          delay: 0.74 + (i % 7) * 0.095,
          duration: 1.35 + (i % 3) * 0.28,
        };
      }),
    []
  );

  const boxVars = {
    '--s': 'clamp(150px, 39vw, 204px)',
    '--half': 'calc(var(--s) / 2)',
    '--body-h': 'calc(var(--s) * 0.78)',
    '--lid-s': 'calc(var(--s) + 18px)',
    '--lid-half': 'calc(var(--lid-s) / 2)',
    '--lid-h': 'calc(var(--s) * 0.24)',
    '--ribbon-w': 'calc(var(--s) * 0.165)',
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center select-none"
      style={boxVars}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Rotating volumetric god-rays behind the gift */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="gift-god-rays pointer-events-none absolute top-1/2 left-1/2 h-[390px] w-[390px] rounded-full sm:h-[540px] sm:w-[540px]"
          animate={
            isOpening
              ? {
                  opacity: [0.28, 0.55, 1, 0.85, 0],
                  scale: [1, 1.08, 1.65, 2.1, 2.45],
                }
              : { opacity: [0.22, 0.42, 0.22], scale: 1 }
          }
          transition={
            isOpening
              ? { duration: 2.5, times: [0, 0.22, 0.48, 0.78, 1], ease: [0.22, 1, 0.36, 1] }
              : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      )}

      {/* Ambient volumetric key spotlight halo */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full sm:h-[440px] sm:w-[440px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 224, 128, 0.26) 0%, rgba(212, 165, 52, 0.11) 36%, rgba(212, 165, 52, 0) 70%)',
        }}
        animate={
          isOpening
            ? {
                scale: [1, 0.94, 1.55, 2.7, 3.2],
                opacity: [0.65, 0.9, 1, 0.85, 0],
              }
            : reducedMotion
              ? { opacity: 0.6 }
              : { scale: [0.95, 1.07, 0.95], opacity: [0.52, 0.78, 0.52] }
        }
        transition={
          isOpening
            ? { duration: 2.4, times: [0, 0.18, 0.42, 0.78, 1], ease: [0.22, 1, 0.36, 1] }
            : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
        }
      />

      {/* Orbiting ambient sparkle stars (idle) */}
      {!isOpening &&
        !reducedMotion &&
        orbitSparkles.map((sp) => (
          <motion.span
            key={sp.id}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 rounded-full bg-[#fff5cd]"
            style={{
              width: sp.size,
              height: sp.size,
              marginLeft: sp.x,
              marginTop: sp.y,
              boxShadow: '0 0 12px 2px rgba(247, 212, 108, 0.9)',
            }}
            animate={{
              opacity: [0.12, 0.95, 0.12],
              scale: [0.55, 1.35, 0.55],
              y: [0, -12, 0],
            }}
            transition={{
              duration: sp.duration,
              delay: sp.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

      {/* Clickable 3D Stage */}
      <button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Open your 2027 golden gift box"
        data-interactive="true"
        className="gift-stage group relative flex h-[242px] w-[274px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#f3d780] disabled:cursor-default sm:h-[296px] sm:w-[340px]"
      >
        {/* 3 Staggered delicate shimmering golden shockwave ripples */}
        {isOpening && !reducedMotion && (
          <>
            {[
              { delay: 0.78, dur: 1.55, maxScale: 6.2, border: '1.5px solid rgba(255,246,208,0.9)' },
              { delay: 0.96, dur: 1.45, maxScale: 4.8, border: '1px solid rgba(246,210,108,0.75)' },
              { delay: 1.18, dur: 1.35, maxScale: 3.6, border: '1px solid rgba(255,240,188,0.55)' },
            ].map((ring, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  border: ring.border,
                  boxShadow:
                    idx === 0
                      ? '0 0 42px rgba(247, 212, 114, 0.72), 0 0 84px rgba(212, 165, 52, 0.35)'
                      : '0 0 24px rgba(247, 212, 114, 0.45)',
                }}
                initial={{ scale: 0.25, opacity: 0 }}
                animate={{ scale: [0.25, ring.maxScale], opacity: [0, 0.88, 0] }}
                transition={{
                  duration: ring.dur,
                  delay: ring.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            ))}
          </>
        )}

        {/* Dual-layer feathered volumetric light pillar erupting from inside the open mouth */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[36%] left-1/2 z-0 w-[165px] origin-bottom -translate-x-1/2 sm:w-[240px]"
          style={{
            height: '470px',
            background:
              'linear-gradient(to top, rgba(255, 250, 224, 0.96) 0%, rgba(248, 212, 108, 0.68) 28%, rgba(226, 174, 52, 0.22) 64%, rgba(226, 174, 52, 0) 100%)',
            clipPath: 'polygon(34% 100%, 66% 100%, 100% 0%, 0% 0%)',
            filter: 'blur(12px)',
          }}
          initial={{ opacity: 0, scaleY: 0.04, scaleX: 0.42 }}
          animate={
            isOpening
              ? {
                  opacity: [0, 0.35, 0.98, 0.9, 0],
                  scaleY: [0.04, 0.2, 1.25, 1.45, 1.6],
                  scaleX: [0.42, 0.62, 1.55, 2.05, 2.55],
                }
              : { opacity: 0, scaleY: 0.04, scaleX: 0.42 }
          }
          transition={{
            duration: 2.05,
            delay: isOpening ? 0.64 : 0,
            times: isOpening ? [0, 0.16, 0.38, 0.72, 1] : undefined,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        {/* Tight bright ivory inner light core */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[38%] left-1/2 z-0 w-[96px] origin-bottom -translate-x-1/2 sm:w-[132px]"
          style={{
            height: '340px',
            background:
              'linear-gradient(to top, rgba(255, 255, 240, 0.95) 0%, rgba(255, 232, 152, 0.52) 40%, transparent 100%)',
            clipPath: 'polygon(38% 100%, 62% 100%, 92% 0%, 8% 0%)',
            filter: 'blur(6px)',
          }}
          initial={{ opacity: 0, scaleY: 0.05 }}
          animate={
            isOpening
              ? { opacity: [0, 0.9, 0.65, 0], scaleY: [0.05, 1.15, 1.35, 1.4] }
              : { opacity: 0, scaleY: 0.05 }
          }
          transition={{
            duration: 1.7,
            delay: isOpening ? 0.78 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* 18 Magic Golden Wisps Spiraling Out of the Open Box Mouth */}
        {isOpening &&
          !reducedMotion &&
          risingWisps.map((w) => (
            <motion.span
              key={w.id}
              aria-hidden="true"
              className="pointer-events-none absolute top-[46%] left-1/2 z-20 rounded-full"
              style={{
                width: w.size,
                height: w.size,
                marginLeft: -w.size / 2,
                background:
                  'radial-gradient(circle, #fffef4 0%, #ffe28c 45%, rgba(235, 178, 48, 0) 100%)',
                boxShadow: '0 0 12px 2px rgba(255, 224, 128, 0.85)',
              }}
              initial={{ x: w.startX, y: 12, opacity: 0, scale: 0.25 }}
              animate={{
                x: [w.startX, w.startX + w.driftX * 0.42, w.startX + w.driftX],
                y: [12, w.peakY * 0.56, w.peakY],
                opacity: [0, 1, 0.9, 0],
                scale: [0.25, 1.25, 0.9, 0.15],
              }}
              transition={{
                duration: w.duration,
                delay: w.delay,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          ))}

        {/* Interactive Mouse Parallax Tilt Wrapper */}
        <motion.div
          className="preserve-3d relative flex items-center justify-center"
          style={
            !isOpening && !reducedMotion
              ? { rotateX: tiltRotateX, rotateY: tiltRotateY }
              : undefined
          }
        >
          {/* Entire 3D Gift Assembly — physical squash, anticipation, camera peek & graceful float */}
          <motion.div
            className="preserve-3d relative"
            style={{ width: 'var(--s)', height: 'var(--body-h)', marginTop: '34px' }}
            initial={{ rotateX: -19, rotateY: -28, y: 0, scale: 1, scaleY: 1, opacity: 1 }}
            animate={
              isOpening
                ? reducedMotion
                  ? { rotateX: -19, rotateY: -28, scale: 0.92, opacity: 0 }
                  : {
                      // Act 1: settle down + anticipation squash
                      // Act 2: slight micro-tremor building pressure
                      // Act 3: recoil downward as lid blasts upward
                      // Act 4: camera gently peeks in & down to show glowing cavity
                      // Act 5: dissolve into golden mist
                      rotateX: [-19, -15, -20, -17, -23, -30, -33],
                      rotateY: [-28, -24, -31, -25, -22, -14, -8],
                      rotateZ: [0, -1.5, 2.2, -1.8, 0.8, 0, 0],
                      scaleX: [1, 1.055, 0.985, 1.02, 1.04, 1.12, 0.86],
                      scaleY: [1, 0.915, 1.03, 0.97, 1.05, 1.12, 0.86],
                      y: [0, 14, 6, 12, 22, 18, 54],
                      opacity: [1, 1, 1, 1, 1, 0.94, 0],
                    }
                : reducedMotion
                  ? { rotateX: -19, rotateY: -28 }
                  : {
                      rotateX: [-19, -16.8, -19],
                      rotateY: [-28, -21, -28],
                      y: [0, -9, 0],
                    }
            }
            whileHover={
              !isOpening && !reducedMotion
                ? { scale: 1.05, transition: { duration: 0.45 } }
                : undefined
            }
            transition={
              isOpening
                ? {
                    duration: reducedMotion ? 0.5 : 2.65,
                    times: reducedMotion
                      ? undefined
                      : [0, 0.14, 0.24, 0.31, 0.42, 0.78, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }
                : { duration: 5.4, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* ================= BOX BODY ================= */}
            {/* Front Face */}
            <div
              className="gift-face-surface absolute inset-0 overflow-hidden"
              style={{ transform: 'translateZ(var(--half))' }}
            >
              <div className="pointer-events-none absolute inset-[8px] border border-[#f5d376]/26" />
              <div className="pointer-events-none absolute inset-[12px] border border-[#f5d376]/10" />

              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-y-8 left-0 w-24 rotate-[18deg] bg-gradient-to-r from-transparent via-[#fff3c4]/12 to-transparent"
                  style={{ x: sheenShift }}
                />
              )}

              {/* Overhang shadow cast by the lid (fades away once lid opens!) */}
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-8"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.42) 50%, transparent 100%)',
                }}
                animate={isOpening ? { opacity: [1, 0.8, 0] } : { opacity: 1 }}
                transition={{ duration: 0.5, delay: isOpening ? 0.68 : 0 }}
              />

              {/* Vertical golden internal rim reflection appearing when box opens */}
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-14"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(255, 240, 178, 0.65) 0%, rgba(242, 198, 78, 0.16) 45%, transparent 100%)',
                }}
                initial={{ opacity: 0 }}
                animate={isOpening ? { opacity: [0, 0.9, 1] } : { opacity: 0 }}
                transition={{ duration: 0.7, delay: isOpening ? 0.55 : 0 }}
              />

              {/* Vertical Satin Ribbon */}
              <div
                className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                style={{ width: 'var(--ribbon-w)' }}
              >
                <span className="pointer-events-none absolute inset-y-0 left-[3px] w-px bg-[#fff5d2]/45" />
                <span className="pointer-events-none absolute inset-y-0 right-[3px] w-px bg-[#6e4608]/55" />
              </div>

              {/* Hanging Embossed Gold Seal Medallion "2027" (sways realistically on anticipation!) */}
              <motion.div
                className="pointer-events-none absolute left-1/2 z-10 flex origin-top -translate-x-1/2 flex-col items-center"
                style={{ top: '26%' }}
                animate={
                  isOpening && !reducedMotion
                    ? {
                        rotateZ: [0, -14, 18, -10, 6],
                        y: [0, -2, 8, 28, 60],
                        opacity: [1, 1, 1, 0.5, 0],
                      }
                    : reducedMotion
                      ? { rotateZ: 0 }
                      : { rotateZ: [-2.2, 2.2, -2.2] }
                }
                transition={
                  isOpening
                    ? {
                        duration: 1.1,
                        times: [0, 0.2, 0.42, 0.72, 1],
                        ease: [0.22, 1, 0.36, 1],
                      }
                    : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <span
                  aria-hidden="true"
                  className="h-3 w-px bg-gradient-to-b from-[#fff2bd] to-[#b5821b]"
                />
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#fff3c2]/80 sm:h-12 sm:w-12"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, #fff7d4 0%, #e7be55 36%, #94630f 80%, #d19c2e 100%)',
                    boxShadow:
                      '0 6px 14px rgba(0, 0, 0, 0.72), 0 0 18px rgba(247, 212, 114, 0.45), 0 1px 1px rgba(255, 255, 255, 0.6) inset, 0 -2px 4px rgba(72, 44, 4, 0.6) inset',
                  }}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#6e4608]/45 sm:h-9 sm:w-9">
                    <span className="font-display text-[9px] font-bold tracking-[0.06em] text-[#281904] drop-shadow-[0_1px_0_rgba(255,244,196,0.65)] sm:text-[10px]">
                      2027
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Back Face */}
            <div
              className="gift-face-surface absolute inset-0 overflow-hidden brightness-75"
              style={{ transform: 'rotateY(180deg) translateZ(var(--half))' }}
            >
              <div className="pointer-events-none absolute inset-[8px] border border-[#f5d376]/20" />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-8"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(0, 0, 0, 0.85) 0%, transparent 100%)',
                }}
              />
              <div
                className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                style={{ width: 'var(--ribbon-w)' }}
              />
            </div>

            {/* Right Face */}
            <div
              className="gift-face-surface absolute inset-0 overflow-hidden brightness-[0.82]"
              style={{ transform: 'rotateY(90deg) translateZ(var(--half))' }}
            >
              <div className="pointer-events-none absolute inset-[8px] border border-[#f5d376]/22" />
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-8"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(0, 0, 0, 0.88) 0%, rgba(0, 0, 0, 0.45) 52%, transparent 100%)',
                }}
                animate={isOpening ? { opacity: [1, 0] } : { opacity: 1 }}
                transition={{ duration: 0.45, delay: isOpening ? 0.72 : 0 }}
              />
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-14"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(255, 240, 178, 0.58) 0%, transparent 100%)',
                }}
                initial={{ opacity: 0 }}
                animate={isOpening ? { opacity: [0, 0.85, 1] } : { opacity: 0 }}
                transition={{ duration: 0.7, delay: isOpening ? 0.55 : 0 }}
              />
              <div
                className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                style={{ width: 'var(--ribbon-w)' }}
              >
                <span className="pointer-events-none absolute inset-y-0 left-[3px] w-px bg-[#fff5d2]/32" />
                <span className="pointer-events-none absolute inset-y-0 right-[3px] w-px bg-[#583806]/65" />
              </div>
            </div>

            {/* Left Face */}
            <div
              className="gift-face-surface absolute inset-0 overflow-hidden brightness-110"
              style={{ transform: 'rotateY(-90deg) translateZ(var(--half))' }}
            >
              <div className="pointer-events-none absolute inset-[8px] border border-[#f5d376]/30" />
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-8"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.36) 50%, transparent 100%)',
                }}
                animate={isOpening ? { opacity: [1, 0] } : { opacity: 1 }}
                transition={{ duration: 0.45, delay: isOpening ? 0.72 : 0 }}
              />
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-14"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(255, 240, 178, 0.62) 0%, transparent 100%)',
                }}
                initial={{ opacity: 0 }}
                animate={isOpening ? { opacity: [0, 0.9, 1] } : { opacity: 0 }}
                transition={{ duration: 0.7, delay: isOpening ? 0.55 : 0 }}
              />
              <div
                className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                style={{ width: 'var(--ribbon-w)' }}
              >
                <span className="pointer-events-none absolute inset-y-0 left-[3px] w-px bg-[#fff5d2]/48" />
                <span className="pointer-events-none absolute inset-y-0 right-[3px] w-px bg-[#6e4608]/50" />
              </div>
            </div>

            {/* Bottom Face */}
            <div
              className="absolute left-0"
              style={{
                width: 'var(--s)',
                height: 'var(--s)',
                top: 'calc(var(--body-h) - var(--half))',
                transform: 'rotateX(-90deg)',
                background: '#060504',
              }}
            />

            {/* Glowing Inner Velvet Cavity (shines brilliantly as the lid swings open!) */}
            <motion.div
              className="pointer-events-none absolute left-0"
              style={{
                width: 'var(--s)',
                height: 'var(--s)',
                top: 'calc(var(--half) * -1)',
                transform: 'rotateX(90deg)',
                background:
                  'radial-gradient(circle, #fffef6 0%, #fff0ad 28%, #ebb53a 58%, #2e1f08 92%, #120c05 100%)',
                boxShadow: '0 0 80px rgba(255, 224, 122, 0.98)',
              }}
              animate={
                isOpening
                  ? {
                      opacity: [0.35, 0.65, 1, 1],
                      filter: [
                        'brightness(1)',
                        'brightness(1.5)',
                        'brightness(2.5)',
                        'brightness(2.8)',
                      ],
                    }
                  : { opacity: 0.45, filter: 'brightness(1)' }
              }
              transition={{ duration: 1.2, times: isOpening ? [0, 0.35, 0.65, 1] : undefined }}
            />

            {/* Razor-bright golden seam slit pulsing beneath lid during Act 1 */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 rounded-full"
              style={{
                width: 'calc(var(--s) * 1.32)',
                height: '22px',
                background:
                  'radial-gradient(ellipse, rgba(255, 250, 224, 0.98) 0%, rgba(247, 206, 84, 0.68) 42%, transparent 74%)',
                transform: 'translateZ(var(--half))',
                filter: 'blur(3.5px)',
              }}
              animate={
                isOpening
                  ? { opacity: [0, 0.4, 0.95, 1, 0], scaleX: [0.5, 0.95, 1.3, 1.9, 2.3] }
                  : reducedMotion
                    ? { opacity: 0.25 }
                    : { opacity: [0.16, 0.52, 0.16] }
              }
              transition={
                isOpening
                  ? { duration: 1.05, times: [0, 0.2, 0.45, 0.7, 1], ease: 'easeOut' }
                  : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
              }
            />

            {/* ================= BOX LID (REAL REAR HINGE!) + VOLUMETRIC BOW ================= */}
            <motion.div
              className="preserve-3d absolute left-1/2"
              style={{
                width: 'var(--lid-s)',
                height: 'var(--lid-h)',
                marginLeft: 'calc(var(--lid-s) / -2)',
                top: 'calc(var(--lid-h) * -0.52)',
                transformOrigin: '50% 100% calc(var(--lid-half) * -1)',
              }}
              initial={{ y: 0, x: 0, rotateX: 0, rotateZ: 0, opacity: 1 }}
              animate={
                isOpening
                  ? reducedMotion
                    ? { opacity: 0, y: -32 }
                    : {
                        // Subtle breath lift -> clears rim -> hinges powerfully back -> floats away
                        y: [0, -5, -16, -24, -148, -285],
                        x: [0, 0, 0, -6, -34, -84],
                        rotateX: [0, -3, -9, -18, 108, 134],
                        rotateZ: [0, -1, 1.5, -2.5, -14, -24],
                        opacity: [1, 1, 1, 1, 0.92, 0],
                      }
                  : { y: 0, x: 0, rotateX: 0, rotateZ: 0, opacity: 1 }
              }
              transition={
                isOpening
                  ? {
                      duration: reducedMotion ? 0.45 : 1.78,
                      delay: reducedMotion ? 0 : 0.22,
                      times: reducedMotion
                        ? undefined
                        : [0, 0.14, 0.26, 0.36, 0.68, 1],
                      ease: [0.22, 1, 0.36, 1],
                    }
                  : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* Lid Front Skirt */}
              <div
                className="gift-face-gold absolute inset-0"
                style={{ transform: 'translateZ(var(--lid-half))' }}
              >
                <div
                  className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                  style={{ width: 'var(--ribbon-w)' }}
                />
              </div>

              {/* Lid Back Skirt */}
              <div
                className="gift-face-gold absolute inset-0 brightness-85"
                style={{ transform: 'rotateY(180deg) translateZ(var(--lid-half))' }}
              >
                <div
                  className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                  style={{ width: 'var(--ribbon-w)' }}
                />
              </div>

              {/* Lid Right Skirt */}
              <div
                className="gift-face-gold absolute inset-0 brightness-[0.82]"
                style={{ transform: 'rotateY(90deg) translateZ(var(--lid-half))' }}
              >
                <div
                  className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                  style={{ width: 'var(--ribbon-w)' }}
                />
              </div>

              {/* Lid Left Skirt */}
              <div
                className="gift-face-gold absolute inset-0 brightness-108"
                style={{ transform: 'rotateY(-90deg) translateZ(var(--lid-half))' }}
              >
                <div
                  className="gift-ribbon-satin absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                  style={{ width: 'var(--ribbon-w)' }}
                />
              </div>

              {/* Lid Top Panel (visible metallic underside when swung backward!) */}
              <div
                className="preserve-3d absolute left-0 flex items-center justify-center"
                style={{
                  width: 'var(--lid-s)',
                  height: 'var(--lid-s)',
                  top: 'calc(var(--lid-half) * -1)',
                  transform: 'rotateX(90deg)',
                  backfaceVisibility: 'visible',
                  WebkitBackfaceVisibility: 'visible',
                  backgroundColor: '#c39020',
                  backgroundImage:
                    'radial-gradient(circle at 30% 26%, #fff9dc 0%, #f1cc68 28%, #c08c1f 68%, #8f6210 100%)',
                  boxShadow:
                    '0 0 0 1.5px rgba(255, 252, 226, 0.8) inset, 0 0 34px rgba(68, 42, 4, 0.36) inset',
                }}
              >
                <div
                  className="gift-ribbon-satin absolute inset-y-0 left-1/2 -translate-x-1/2"
                  style={{ width: 'var(--ribbon-w)' }}
                />
                <div
                  className="gift-ribbon-satin-h absolute inset-x-0 top-1/2 -translate-y-1/2"
                  style={{ height: 'var(--ribbon-w)' }}
                />

                {/* Soft AO shadow directly under the bow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-24 w-24 rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(58, 34, 4, 0.62) 0%, rgba(58, 34, 4, 0.22) 52%, transparent 74%)',
                    transform: 'translateZ(1px)',
                  }}
                />

                {/* Act 2: Volumetric Satin Bow gracefully unties & ascends FIRST */}
                <motion.div
                  className="preserve-3d relative flex items-center justify-center"
                  style={{ transform: 'translateZ(8px)' }}
                  animate={
                    isOpening && !reducedMotion
                      ? {
                          translateZ: [8, 22, 85, 175],
                          rotateZ: [0, -12, 45, 155],
                          scale: [1, 1.12, 1.28, 0.45],
                          opacity: [1, 1, 0.9, 0],
                        }
                      : { translateZ: 8, rotateZ: 0, scale: 1, opacity: 1 }
                  }
                  transition={{
                    duration: isOpening ? 1.18 : 0.4,
                    delay: isOpening ? 0.34 : 0,
                    times: isOpening ? [0, 0.22, 0.62, 1] : undefined,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-12 -left-6 h-16 w-6 origin-top rounded-b-sm"
                    style={{
                      transform: 'rotateZ(30deg) rotateX(-68deg)',
                      background:
                        'linear-gradient(100deg, #8c5e0f 0%, #fff3be 34%, #d9a42f 68%, #734b08 100%)',
                      clipPath: 'polygon(12% 0, 88% 0, 100% 100%, 50% 80%, 0 100%)',
                      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.55)',
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -bottom-12 h-16 w-6 origin-top rounded-b-sm"
                    style={{
                      transform: 'rotateZ(-30deg) rotateX(-68deg)',
                      background:
                        'linear-gradient(100deg, #734b08 0%, #d9a42f 32%, #fff3be 66%, #8c5e0f 100%)',
                      clipPath: 'polygon(12% 0, 88% 0, 100% 100%, 50% 80%, 0 100%)',
                      boxShadow: '0 8px 16px rgba(0, 0, 0, 0.55)',
                    }}
                  />

                  {[
                    { rotZ: 0, rotY: 56, tx: -30, h: 42, w: 60 },
                    { rotZ: 180, rotY: 56, tx: -30, h: 42, w: 60 },
                    { rotZ: 90, rotY: 54, tx: -29, h: 42, w: 58 },
                    { rotZ: 270, rotY: 54, tx: -29, h: 42, w: 58 },
                    { rotZ: 45, rotY: 46, tx: -24, h: 36, w: 50 },
                    { rotZ: 135, rotY: 46, tx: -24, h: 36, w: 50 },
                    { rotZ: 225, rotY: 46, tx: -24, h: 36, w: 50 },
                    { rotZ: 315, rotY: 46, tx: -24, h: 36, w: 50 },
                  ].map((loop, idx) => (
                    <span
                      key={idx}
                      aria-hidden="true"
                      className="pointer-events-none absolute rounded-[56%_44%_50%_50%/72%_60%_40%_28%]"
                      style={{
                        width: `${loop.w}px`,
                        height: `${loop.h}px`,
                        border: '9px solid transparent',
                        background:
                          'linear-gradient(135deg, #fff9db 0%, #f1cc68 24%, #8f5f0e 56%, #d9a32f 82%, #fff0b3 100%) border-box',
                        WebkitMask:
                          'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                        transform: `rotateZ(${loop.rotZ}deg) translateX(${loop.tx}px) rotateY(${loop.rotY}deg) rotateX(18deg)`,
                        boxShadow:
                          '0 0 18px rgba(255, 224, 128, 0.3), 0 4px 10px rgba(48, 28, 2, 0.55) inset',
                      }}
                    />
                  ))}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute h-9 w-9 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 26%, #fffef0 0%, #f8d87a 36%, #bd8619 76%, #7d5209 100%)',
                      transform: 'translateZ(21px)',
                      boxShadow:
                        '0 0 22px rgba(255, 232, 148, 0.72), 0 6px 14px rgba(0, 0, 0, 0.58), 0 2px 3px rgba(255, 255, 255, 0.6) inset',
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </button>

      {/* Dual-Layer Studio Contact Shadow + Reflective Pedestal Plane (reacts to squash!) */}
      <motion.div
        aria-hidden="true"
        className="gift-pedestal-floor pointer-events-none -mt-5 flex h-12 w-[260px] items-center justify-center rounded-full sm:w-[340px]"
        animate={
          isOpening
            ? {
                scale: [1, 1.14, 1.04, 1.4, 0.45],
                opacity: [0.9, 1, 0.92, 0.85, 0],
              }
            : reducedMotion
              ? { opacity: 0.85 }
              : { scale: [1, 0.92, 1], opacity: [0.9, 0.68, 0.9] }
        }
        transition={
          isOpening
            ? { duration: 2.3, times: [0, 0.16, 0.34, 0.7, 1], ease: [0.22, 1, 0.36, 1] }
            : { duration: 5.4, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <span
          className="h-5 w-[138px] rounded-full sm:w-[186px]"
          style={{
            background:
              'radial-gradient(ellipse, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.65) 55%, transparent 80%)',
            filter: 'blur(3px)',
          }}
        />
      </motion.div>
    </div>
  );
}
