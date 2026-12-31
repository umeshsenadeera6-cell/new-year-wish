import { useEffect, useRef } from 'react';

const GOLD_FOIL_COLORS = [
  '#fff8d6',
  '#f7de88',
  '#e7be55',
  '#d4a12e',
  '#b88217',
  '#f5e6bd',
  '#ffeaa8',
];

/**
 * Photorealistic Atmospheric Particles & Metallic Foil Confetti
 * - Depth-of-field bokeh circles (out-of-focus foreground & soft distant motes)
 * - Twinkling luxury starfield with occasional cross-lens flare sparkles
 * - Varied tumbling foil confetti (ribbons, curved petals, diamond glints)
 *   with realistic face-on specular flash as pieces catch the spotlight
 */
export default function ParticleEffects({
  stage = 'welcome',
  burstKey = 0,
  reducedMotion = false,
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    stars: [],
    motes: [],
    confetti: [],
    embers: [],
    stage,
    lastBurstKey: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    stateRef.current.stage = stage;
  }, [stage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const s = stateRef.current;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      s.width = w;
      s.height = h;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = w < 640 ? 72 : 128;
      s.stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.35,
        baseAlpha: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.018 + 0.006,
        warm: Math.random() > 0.3,
      }));

      // Depth-of-field golden dust & soft foreground bokeh orbs
      const moteCount = w < 640 ? 24 : 46;
      s.motes = Array.from({ length: moteCount }, (_, i) => {
        const isBokeh = i % 7 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: isBokeh ? Math.random() * 10 + 6 : Math.random() * 2.4 + 0.9,
          vx: (Math.random() - 0.5) * (isBokeh ? 0.16 : 0.24),
          vy: -(Math.random() * (isBokeh ? 0.18 : 0.36) + 0.09),
          alpha: isBokeh ? Math.random() * 0.08 + 0.04 : Math.random() * 0.42 + 0.14,
          twinkle: Math.random() * Math.PI * 2,
          isBokeh,
        };
      });
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let frame = 0;

    if (reducedMotion) {
      ctx.clearRect(0, 0, s.width, s.height);
      s.stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.warm
          ? `rgba(255, 232, 168, ${star.baseAlpha})`
          : `rgba(248, 244, 230, ${star.baseAlpha * 0.85})`;
        ctx.fill();
      });
      return () => window.removeEventListener('resize', resize);
    }

    const drawFoilPiece = (c) => {
      const scaleX = Math.cos(c.tilt);
      const faceOn = Math.abs(scaleX);

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.scale(scaleX, 1);
      ctx.globalAlpha = Math.max(0, c.alpha * Math.min(1, c.life * 1.55));
      ctx.fillStyle = c.color;

      if (c.shape === 'diamond') {
        ctx.beginPath();
        ctx.moveTo(0, -c.h);
        ctx.lineTo(c.w * 0.65, 0);
        ctx.lineTo(0, c.h);
        ctx.lineTo(-c.w * 0.65, 0);
        ctx.closePath();
        ctx.fill();
      } else if (c.shape === 'ribbon') {
        ctx.beginPath();
        ctx.moveTo(-c.w / 2, -c.h / 2);
        ctx.quadraticCurveTo(0, c.h * 0.4, c.w / 2, -c.h * 0.4);
        ctx.lineTo(c.w / 2, c.h * 0.6);
        ctx.quadraticCurveTo(0, c.h * 1.2, -c.w / 2, c.h * 0.4);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      }

      // Realistic metallic spotlight flash when facing the camera
      if (faceOn > 0.78) {
        ctx.fillStyle = `rgba(255, 253, 236, ${(faceOn - 0.78) * 3.1})`;
        ctx.fillRect(-c.w * 0.45, -c.h * 0.45, c.w * 0.9, c.h * 0.9);
      }

      ctx.restore();
    };

    const render = () => {
      frame += 1;
      const w = s.width;
      const h = s.height;
      ctx.clearRect(0, 0, w, h);

      // 1. Twinkling stars + subtle cross diffraction spikes
      for (let i = 0; i < s.stars.length; i += 1) {
        const star = s.stars[i];
        star.phase += star.speed;
        const alpha = star.baseAlpha * (0.56 + 0.44 * Math.sin(star.phase));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = star.warm
          ? `rgba(255, 232, 168, ${alpha})`
          : `rgba(255, 251, 240, ${alpha})`;
        ctx.fill();

        if (star.r > 1.3 && alpha > 0.5) {
          ctx.strokeStyle = `rgba(255, 244, 198, ${alpha * 0.58})`;
          ctx.lineWidth = 0.7;
          const len = star.r * 3.6;
          ctx.beginPath();
          ctx.moveTo(star.x - len, star.y);
          ctx.lineTo(star.x + len, star.y);
          ctx.moveTo(star.x, star.y - len);
          ctx.lineTo(star.x, star.y + len);
          ctx.stroke();
        }
      }

      // 2. Depth-of-field bokeh orbs & floating golden dust motes
      const moteBoost = s.stage === 'greeting' ? 1.25 : 1;
      for (let i = 0; i < s.motes.length; i += 1) {
        const m = s.motes[i];
        m.x += m.vx + Math.sin(frame * 0.011 + m.twinkle) * 0.14;
        m.y += m.vy * moteBoost;
        m.twinkle += 0.022;

        if (m.y < -30) {
          m.y = h + 30;
          m.x = Math.random() * w;
        }
        if (m.x < -30) m.x = w + 30;
        if (m.x > w + 30) m.x = -30;

        const a = m.alpha * (0.68 + 0.32 * Math.sin(m.twinkle));
        const glowRadius = m.isBokeh ? m.r * 1.9 : m.r * 3.8;
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, glowRadius);

        if (m.isBokeh) {
          // Soft camera lens aperture bokeh ring
          grad.addColorStop(0, `rgba(255, 232, 160, ${a * 0.45})`);
          grad.addColorStop(0.65, `rgba(232, 186, 68, ${a * 0.8})`);
          grad.addColorStop(0.88, `rgba(255, 238, 178, ${a * 0.5})`);
          grad.addColorStop(1, 'rgba(218, 174, 62, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 238, 172, ${a})`);
          grad.addColorStop(0.4, `rgba(218, 174, 62, ${a * 0.42})`);
          grad.addColorStop(1, 'rgba(218, 174, 62, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Gentle continuous ambient confetti rain on greeting stage
      if (s.stage === 'greeting' && s.confetti.length < 36 && frame % 11 === 0) {
        const shapes = ['rect', 'diamond', 'ribbon'];
        s.confetti.push({
          x: Math.random() * w,
          y: -18,
          vx: (Math.random() - 0.5) * 0.9,
          vy: Math.random() * 1.15 + 0.65,
          w: Math.random() * 6.5 + 4.5,
          h: Math.random() * 3.8 + 2.4,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          color: GOLD_FOIL_COLORS[Math.floor(Math.random() * GOLD_FOIL_COLORS.length)],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          tilt: Math.random() * Math.PI * 2,
          vTilt: Math.random() * 0.1 + 0.04,
          alpha: Math.random() * 0.46 + 0.4,
          gravity: 0.011,
          drag: 0.996,
          life: 1,
          decay: 0.00075,
        });
      }

      // 4. Confetti pieces
      for (let i = s.confetti.length - 1; i >= 0; i -= 1) {
        const c = s.confetti[i];
        c.vx *= c.drag;
        c.vy = c.vy * c.drag + c.gravity;
        c.x += c.vx + Math.sin(c.tilt) * 0.42;
        c.y += c.vy;
        c.rot += c.vRot;
        c.tilt += c.vTilt;
        c.life -= c.decay;

        if (c.y > h + 32 || c.life <= 0) {
          s.confetti.splice(i, 1);
          continue;
        }
        drawFoilPiece(c);
      }

      // 5. Explosive golden embers from gift opening
      for (let i = s.embers.length - 1; i >= 0; i -= 1) {
        const e = s.embers[i];
        e.vx *= 0.968;
        e.vy = e.vy * 0.968 + 0.065;
        e.x += e.vx;
        e.y += e.vy;
        e.life -= e.decay;

        if (e.life <= 0) {
          s.embers.splice(i, 1);
          continue;
        }

        const r = Math.max(0.5, e.r * e.life);
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, r * 3.4);
        grad.addColorStop(0, `rgba(255, 252, 228, ${e.life})`);
        grad.addColorStop(0.35, `rgba(245, 200, 82, ${e.life * 0.85})`);
        grad.addColorStop(1, 'rgba(212, 150, 28, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  // Dramatic fountain burst when the gift opens
  useEffect(() => {
    if (burstKey === 0 || reducedMotion) return;
    const s = stateRef.current;
    if (s.lastBurstKey === burstKey) return;
    s.lastBurstKey = burstKey;

    const originX = s.width * 0.5;
    const originY = s.height * 0.49;
    const isMobile = s.width < 640;
    const confettiCount = isMobile ? 130 : 230;
    const emberCount = isMobile ? 80 : 140;
    const shapes = ['rect', 'diamond', 'ribbon'];

    for (let i = 0; i < confettiCount; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.48;
      const speed = Math.random() * (isMobile ? 10.5 : 14.5) + 4.5;
      s.confetti.push({
        x: originX + (Math.random() - 0.5) * 34,
        y: originY + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 2.5,
        w: Math.random() * 9.5 + 5,
        h: Math.random() * 5.2 + 3,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        color: GOLD_FOIL_COLORS[Math.floor(Math.random() * GOLD_FOIL_COLORS.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        tilt: Math.random() * Math.PI * 2,
        vTilt: Math.random() * 0.24 + 0.08,
        alpha: 0.96,
        gravity: 0.145,
        drag: 0.978,
        life: 1,
        decay: Math.random() * 0.0044 + 0.003,
      });
    }

    for (let i = 0; i < emberCount; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * (isMobile ? 9.5 : 13.5) + 2;
      s.embers.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        r: Math.random() * 2.9 + 1.1,
        life: 1,
        decay: Math.random() * 0.015 + 0.0085,
      });
    }
  }, [burstKey, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
