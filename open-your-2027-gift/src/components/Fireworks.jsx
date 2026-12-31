import { useEffect, useRef } from 'react';

const PALETTES = [
  ['#fffdf2', '#fae292', '#e0a932', '#9f6c10'], // Imperial Champagne Gold
  ['#fffaf0', '#ffeaa8', '#f2b85e', '#b6701f'], // Warm Amber Gold
  ['#ffffff', '#fff3c6', '#e6c26c', '#a98130'], // Diamond Starlight
  ['#fff6ea', '#f8d49c', '#e49f6c', '#a85f30'], // Antique Rose Gold
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Cinema-Grade Midnight-Sky Pyrotechnic Fireworks Engine
 * Features:
 * - Shedding incandescent comet tails on rising shells
 * - Two-stage illuminated smoke-glow puffs lingering after each detonation
 * - Horizon atmospheric reflection glow softly pulsing with bursts
 * - Depth-layered shells (crisp foreground + softer distant background)
 * - Sparkling two-stage strobe/glitter crackle dying embers
 * - Tap anywhere in the night sky to launch a custom firework
 */
export default function Fireworks({
  active = false,
  salvoKey = 0,
  reducedMotion = false,
  onBurst,
}) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);
  const onBurstRef = useRef(onBurst);
  const systemRef = useRef({
    rockets: [],
    sparks: [],
    flashes: [],
    smokes: [],
    cometEmbers: [],
    horizonGlow: 0,
    width: 0,
    height: 0,
    lastSalvoKey: 0,
    autoTimer: 0,
    spawnRocket: null,
    spawnInstantBurst: null,
  });

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    onBurstRef.current = onBurst;
  }, [onBurst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const sys = systemRef.current;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      sys.width = w;
      sys.height = h;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const explode = (x, y, styleOverride, depthScale = 1) => {
      const isMobile = sys.width < 640;
      const palette = pick(PALETTES);
      const styles = ['chrysanthemum', 'willow', 'doubleRing', 'brocade'];
      const style = styleOverride || pick(styles);
      const scale = (isMobile ? 0.78 : 1) * depthScale;

      // Incandescent burst epicenter flash
      sys.flashes.push({
        x,
        y,
        r: 145 * scale,
        life: 1,
        color: palette[1],
      });

      // Soft warm illuminated smoke haze cloud lingering behind sparks
      sys.smokes.push({
        x,
        y,
        r: 42 * scale,
        maxR: 138 * scale,
        life: 1,
        decay: 0.0085,
        vy: -0.18,
      });

      // Gently illuminate bottom horizon atmospheric glow
      sys.horizonGlow = Math.min(1, sys.horizonGlow + 0.34 * depthScale);

      if (onBurstRef.current) {
        onBurstRef.current((style === 'brocade' ? 0.95 : 0.72) * depthScale);
      }

      if (style === 'willow') {
        const count = Math.floor((isMobile ? 58 : 96) * Math.max(0.7, depthScale));
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.09;
          const speed = (Math.random() * 4.8 + 2.4) * scale;
          sys.sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.9,
            gravity: 0.072 * depthScale,
            drag: 0.968,
            life: 1,
            decay: Math.random() * 0.007 + 0.0055,
            color: i % 3 === 0 ? palette[0] : palette[1],
            size: (Math.random() * 1.9 + 1.0) * Math.max(0.75, depthScale),
            twinkle: Math.random() > 0.35,
            crackle: Math.random() > 0.76,
          });
        }
      } else if (style === 'doubleRing') {
        const outerCount = Math.floor((isMobile ? 46 : 72) * Math.max(0.72, depthScale));
        const innerCount = Math.floor((isMobile ? 24 : 38) * Math.max(0.72, depthScale));
        for (let i = 0; i < outerCount; i += 1) {
          const angle = (Math.PI * 2 * i) / outerCount;
          const speed = (7.4 + (Math.random() - 0.5) * 0.35) * scale;
          sys.sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.044 * depthScale,
            drag: 0.964,
            life: 1,
            decay: Math.random() * 0.009 + 0.009,
            color: palette[1],
            size: (Math.random() * 2 + 1.1) * Math.max(0.75, depthScale),
            twinkle: true,
            crackle: Math.random() > 0.8,
          });
        }
        for (let i = 0; i < innerCount; i += 1) {
          const angle = (Math.PI * 2 * i) / innerCount;
          const speed = (3.9 + (Math.random() - 0.5) * 0.25) * scale;
          sys.sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.036 * depthScale,
            drag: 0.96,
            life: 1,
            decay: Math.random() * 0.011 + 0.011,
            color: palette[0],
            size: 1.9 * Math.max(0.75, depthScale),
            twinkle: false,
            crackle: false,
          });
        }
      } else if (style === 'brocade') {
        const count = Math.floor((isMobile ? 68 : 118) * Math.max(0.7, depthScale));
        for (let i = 0; i < count; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = (Math.pow(Math.random(), 0.62) * 8.8 + 0.9) * scale;
          sys.sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.062 * depthScale,
            drag: 0.955,
            life: 1,
            decay: Math.random() * 0.009 + 0.007,
            color: pick(palette),
            size: (Math.random() * 2.3 + 1.0) * Math.max(0.75, depthScale),
            twinkle: Math.random() > 0.22,
            crackle: Math.random() > 0.72,
          });
        }
      } else {
        const count = Math.floor((isMobile ? 58 : 98) * Math.max(0.72, depthScale));
        for (let i = 0; i < count; i += 1) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const speed = (Math.random() * 0.55 + 0.48) * 8.8 * scale;
          sys.sparks.push({
            x,
            y,
            px: x,
            py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.048 * depthScale,
            drag: 0.964,
            life: 1,
            decay: Math.random() * 0.009 + 0.009,
            color: i % 4 === 0 ? palette[0] : i % 2 === 0 ? palette[1] : palette[2],
            size: (Math.random() * 2 + 1.0) * Math.max(0.75, depthScale),
            twinkle: Math.random() > 0.55,
            crackle: Math.random() > 0.85,
          });
        }
      }
    };

    sys.spawnRocket = (xRatio, targetYRatio, styleOverride, depthScale) => {
      const w = sys.width;
      const h = sys.height;
      const depth = depthScale !== undefined ? depthScale : 0.68 + Math.random() * 0.42;
      const startX =
        xRatio !== undefined ? w * xRatio : w * (0.1 + Math.random() * 0.8);
      const targetY =
        targetYRatio !== undefined
          ? h * targetYRatio
          : h * (0.12 + Math.random() * 0.34);
      const drift = (Math.random() - 0.5) * 1.45;
      sys.rockets.push({
        x: startX,
        y: h + 14,
        px: startX,
        py: h + 14,
        vx: drift,
        vy: -(Math.sqrt(Math.max(90, (h - targetY) * 2 * 0.112)) * 1.0),
        targetY,
        style: styleOverride,
        depth,
      });
    };

    sys.spawnInstantBurst = (clientX, clientY) => {
      if (reducedMotion) return;
      explode(clientX, clientY, undefined, 1.05);
    };

    if (reducedMotion) {
      ctx.clearRect(0, 0, sys.width, sys.height);
      return () => window.removeEventListener('resize', resize);
    }

    let rafId = 0;

    const tick = () => {
      const w = sys.width;
      const h = sys.height;

      // Soft photographic motion-trail fade preserving transparent velvet backdrop
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.145)';
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'lighter';

      // Periodic depth-varied golden fireworks
      if (activeRef.current) {
        sys.autoTimer += 1;
        const interval = w < 640 ? 92 : 62;
        if (sys.autoTimer >= interval) {
          sys.autoTimer = 0;
          sys.spawnRocket();
          if (Math.random() > 0.52) {
            setTimeout(() => {
              if (activeRef.current && sys.spawnRocket) {
                sys.spawnRocket();
              }
            }, 280);
          }
        }
      }

      // Soft atmospheric horizon reflection glow
      if (sys.horizonGlow > 0.01) {
        sys.horizonGlow *= 0.968;
        const hg = ctx.createLinearGradient(0, h, 0, h * 0.58);
        hg.addColorStop(0, `rgba(220, 168, 52, ${sys.horizonGlow * 0.14})`);
        hg.addColorStop(1, 'rgba(220, 168, 52, 0)');
        ctx.fillStyle = hg;
        ctx.fillRect(0, h * 0.58, w, h * 0.42);
      }

      // Illuminated lingering smoke haze clouds
      for (let i = sys.smokes.length - 1; i >= 0; i -= 1) {
        const sm = sys.smokes[i];
        sm.life -= sm.decay;
        sm.y += sm.vy;
        sm.r += (sm.maxR - sm.r) * 0.055;
        if (sm.life <= 0) {
          sys.smokes.splice(i, 1);
          continue;
        }
        const sg = ctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, sm.r);
        sg.addColorStop(0, `rgba(255, 224, 148, ${sm.life * 0.075})`);
        sg.addColorStop(0.55, `rgba(182, 134, 48, ${sm.life * 0.032})`);
        sg.addColorStop(1, 'rgba(182, 134, 48, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sm.x, sm.y, sm.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Incandescent burst flashes
      for (let i = sys.flashes.length - 1; i >= 0; i -= 1) {
        const f = sys.flashes[i];
        f.life -= 0.048;
        if (f.life <= 0) {
          sys.flashes.splice(i, 1);
          continue;
        }
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(255, 250, 226, ${f.life * 0.46})`);
        g.addColorStop(0.32, `rgba(246, 204, 88, ${f.life * 0.22})`);
        g.addColorStop(1, 'rgba(212, 152, 34, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rising rockets with shedding golden comet embers
      for (let i = sys.rockets.length - 1; i >= 0; i -= 1) {
        const r = sys.rockets[i];
        r.px = r.x;
        r.py = r.y;
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.112;

        // Shed subtle glittering sparks along the comet tail
        if (Math.random() > 0.25) {
          sys.cometEmbers.push({
            x: r.x + (Math.random() - 0.5) * 3,
            y: r.y + (Math.random() - 0.5) * 3,
            vx: (Math.random() - 0.5) * 0.65,
            vy: Math.random() * 0.8 + 0.25,
            life: 1,
            decay: 0.042 + Math.random() * 0.025,
            size: Math.random() * 1.4 + 0.6,
          });
        }

        // Smooth tapering incandescent tail
        const tailGrad = ctx.createLinearGradient(
          r.px - r.vx * 1.8,
          r.py - r.vy * 1.8,
          r.x,
          r.y
        );
        tailGrad.addColorStop(0, 'rgba(255, 210, 110, 0)');
        tailGrad.addColorStop(1, 'rgba(255, 244, 198, 0.92)');
        ctx.beginPath();
        ctx.moveTo(r.px - r.vx * 1.8, r.py - r.vy * 1.8);
        ctx.lineTo(r.x, r.y);
        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 2.0 * r.depth;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.8 * r.depth, 0, Math.PI * 2);
        ctx.fillStyle = '#fffdf0';
        ctx.fill();

        if (r.vy >= -0.6 || r.y <= r.targetY) {
          explode(r.x, r.y, r.style, r.depth);
          sys.rockets.splice(i, 1);
        }
      }

      // Draw shedding comet embers
      for (let i = sys.cometEmbers.length - 1; i >= 0; i -= 1) {
        const ce = sys.cometEmbers[i];
        ce.x += ce.vx;
        ce.y += ce.vy;
        ce.life -= ce.decay;
        if (ce.life <= 0) {
          sys.cometEmbers.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = ce.life * 0.72;
        ctx.fillStyle = '#ffe59c';
        ctx.beginPath();
        ctx.arc(ce.x, ce.y, ce.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Burst sparks with realistic twinkle + secondary micro-crackle
      for (let i = sys.sparks.length - 1; i >= 0; i -= 1) {
        const sp = sys.sparks[i];
        sp.px = sp.x;
        sp.py = sp.y;
        sp.vx *= sp.drag;
        sp.vy = sp.vy * sp.drag + sp.gravity;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= sp.decay;

        if (sp.life <= 0) {
          sys.sparks.splice(i, 1);
          continue;
        }

        // Secondary dying glitter micro-pop
        if (sp.crackle && sp.life < 0.28 && sp.life > 0.22 && Math.random() > 0.65) {
          sp.crackle = false;
          for (let j = 0; j < 2; j += 1) {
            const a = Math.random() * Math.PI * 2;
            sys.sparks.push({
              x: sp.x,
              y: sp.y,
              px: sp.x,
              py: sp.y,
              vx: Math.cos(a) * 1.4,
              vy: Math.sin(a) * 1.4,
              gravity: 0.03,
              drag: 0.94,
              life: 0.42,
              decay: 0.032,
              color: '#fff9df',
              size: 1.0,
              twinkle: true,
              crackle: false,
            });
          }
        }

        const flicker = sp.twinkle
          ? Math.random() > 0.25
            ? sp.life
            : sp.life * 0.28
          : sp.life;

        ctx.globalAlpha = Math.max(0, Math.min(1, flicker));
        ctx.beginPath();
        ctx.moveTo(sp.px, sp.py);
        ctx.lineTo(sp.x, sp.y);
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = Math.max(0.75, sp.size * (0.42 + sp.life * 0.68));
        ctx.lineCap = 'round';
        ctx.stroke();

        // Hot incandescent tip on young sparks
        if (sp.life > 0.58) {
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = '#fffdf0';
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const handlePointerDown = (e) => {
      if (!activeRef.current) return;
      const target = e.target;
      if (target && target.closest && target.closest('button, a, [data-interactive="true"]')) {
        return;
      }
      if (sys.spawnInstantBurst) {
        sys.spawnInstantBurst(e.clientX, e.clientY);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [reducedMotion]);

  // Choreographed opening salvo with varied depth layers
  useEffect(() => {
    if (salvoKey === 0 || reducedMotion) return;
    const sys = systemRef.current;
    if (sys.lastSalvoKey === salvoKey) return;
    sys.lastSalvoKey = salvoKey;
    sys.autoTimer = 0;

    const salvo = [
      { delay: 80, x: 0.5, y: 0.24, style: 'doubleRing', depth: 1.05 },
      { delay: 250, x: 0.22, y: 0.29, style: 'willow', depth: 0.92 },
      { delay: 390, x: 0.78, y: 0.28, style: 'willow', depth: 0.94 },
      { delay: 680, x: 0.35, y: 0.19, style: 'brocade', depth: 0.78 },
      { delay: 860, x: 0.65, y: 0.2, style: 'chrysanthemum', depth: 0.82 },
      { delay: 1180, x: 0.5, y: 0.17, style: 'brocade', depth: 1.08 },
    ];

    const timers = salvo.map(({ delay, x, y, style, depth }) =>
      setTimeout(() => {
        if (sys.spawnRocket) sys.spawnRocket(x, y, style, depth);
      }, delay)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [salvoKey, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
