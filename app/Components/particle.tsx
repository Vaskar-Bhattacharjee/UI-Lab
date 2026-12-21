'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  startX: number;
  startY: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  delay: number;
}

interface ParticleTextProps {
  text?: string;
  className?: string;
  background?: string;
  particleColor?: string;
  lateParticleMinPercent?: number;
  lateParticleMaxPercent?: number;
  lateParticleMinDelay?: number;
  lateParticleMaxDelay?: number;
}

function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean;

  const n = parseInt(full, 16);

  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

export default function ParticleText({
  text = 'Build',
  className = 'tracking-[-0.05em]',
  background = '#06070b',
  particleColor = '#ffffff',
  lateParticleMinPercent = 0.18,
  lateParticleMaxPercent = 0.3,
  lateParticleMinDelay = 250,
  lateParticleMaxDelay = 900,
}: ParticleTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const sizeRef = useRef({ w: 0, h: 0 });
  const rafRef = useRef(0);
  const particleRgbRef = useRef('255, 255, 255');

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    let backgroundGlow: CanvasGradient | null = null;

    // ==========================================
    // FORMATION CONFIGURATION
    // ==========================================

    const formationDuration = 3000;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let formationStart: number | null = null;
    let formationComplete = prefersReducedMotion;

    // ==========================================
    // PARTICLE GENERATION
    // ==========================================

    const buildParticles = (w: number, h: number) => {
      const off = document.createElement('canvas');

      off.width = w;
      off.height = h;

      const octx = off.getContext('2d');

      if (!octx) return;

      let fontSize = Math.floor(h * 0.5);

      const textContext = octx as CanvasRenderingContext2D & {
        letterSpacing: string;
      };

      const setTextStyle = () => {
        octx.font = `900 ${fontSize}px ui-sans-serif, system-ui, sans-serif`;
        textContext.letterSpacing = `${fontSize * -0.05}px`;
      };

      setTextStyle();

      const maxWidth = w * 0.86;
      const measured = octx.measureText(text).width;

      if (measured > maxWidth) {
        fontSize = Math.floor(fontSize * (maxWidth / measured));
        setTextStyle();
      }

      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#fff';

      octx.fillText(text, w / 2, h / 2);

      const data = octx.getImageData(0, 0, w, h).data;

      const step = Math.max(2, Math.floor(Math.min(w, h) / 100));

      const particles: Particle[] = [];

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (data[(y * w + x) * 4 + 3] > 128) {
            const startX = prefersReducedMotion
              ? x
              : Math.random() * w;

            const startY = prefersReducedMotion
              ? y
              : Math.random() * h;

            particles.push({
              x: startX,
              y: startY,
              startX,
              startY,
              tx: x,
              ty: y,
              vx: 0,
              vy: 0,
              size: 0.6 + Math.random() * 0.7,
              delay: 0,
            });
          }
        }
      }

      // A trailing group of particles lags behind the rest during
      // formation so the whole word doesn't lock into place on the
      // same frame. Size and delay range come from props, so this
      // can be tuned per usage without touching this file again.
      const lateCount = Math.max(
        10,
        Math.floor(
          particles.length *
            (lateParticleMinPercent +
              Math.random() *
                (lateParticleMaxPercent - lateParticleMinPercent))
        )
      );

      const lateIndices = new Set<number>();

      while (lateIndices.size < lateCount) {
        lateIndices.add(Math.floor(Math.random() * particles.length));
      }

      particles.forEach((p, i) => {
        if (lateIndices.has(i)) {
          p.delay =
            lateParticleMinDelay +
            Math.random() * (lateParticleMaxDelay - lateParticleMinDelay);
        }
      });

      particlesRef.current = particles;
    };

    // ==========================================
    // CANVAS SETUP
    // ==========================================

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const rect = container.getBoundingClientRect();

      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));

      sizeRef.current = { w, h };

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particleRgbRef.current = hexToRgb(particleColor);

      // Subtle, diffused background illumination.
      backgroundGlow = ctx.createRadialGradient(
        w * 0.5,
        h * 0.44,
        0,
        w * 0.5,
        h * 0.44,
        Math.max(w, h) * 0.72
      );

      backgroundGlow.addColorStop(0, 'rgba(82, 96, 143, 0.22)');
      backgroundGlow.addColorStop(0.38, 'rgba(48, 58, 91, 0.12)');
      backgroundGlow.addColorStop(0.72, 'rgba(19, 24, 39, 0.035)');
      backgroundGlow.addColorStop(1, 'rgba(6, 7, 11, 0)');

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);

      if (backgroundGlow) {
        ctx.fillStyle = backgroundGlow;
        ctx.fillRect(0, 0, w, h);
      }

      buildParticles(w, h);

      // Reset formation state.
      formationStart = null;
      formationComplete = prefersReducedMotion;
    };

    // ==========================================
    // MOUSE INTERACTION
    // ==========================================

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onLeave = () => {
      mouseRef.current.active = false;
    };

    const onDown = (e: PointerEvent) => {
      // Prevent interaction during initial formation.
      if (!formationComplete) return;

      const rect = canvas.getBoundingClientRect();

      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      for (const p of particlesRef.current) {
        const dx = p.x - cx;
        const dy = p.y - cy;

        const dist = Math.max(1, Math.sqrt(dx * dx + dy * dy));

        const force = Math.min(2400 / (dist * dist), 28);

        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('pointerdown', onDown);

    // ==========================================
    // PARTICLE PHYSICS
    // ==========================================

    const touchRadius = 95;
    const vibrate = 1.3;
    const spring = 0.009;
    const friction = 0.84;
    const maxSpeed = 2.7;

    // ==========================================
    // MAIN ANIMATION LOOP
    // ==========================================

    const loop = (timestamp: number) => {
      const { w, h } = sizeRef.current;

      if (w === 0) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      if (formationStart === null) {
        formationStart = timestamp;
      }

      // Formation progress.
      const rawProgress = prefersReducedMotion
        ? 1
        : Math.min(
            1,
            (timestamp - formationStart) / formationDuration
          );

      const isForming = !formationComplete;

      // ==========================================
      // FADE AND BLUR CONFIGURATION
      // ==========================================

      // Particles gradually become visible.
      const fadeProgress = Math.max(
        0,
        Math.min(1, (rawProgress - 0.03) / 0.65)
      );

      // Smoothstep visibility.
      const particleVisibility =
        fadeProgress * fadeProgress * (3 - 2 * fadeProgress);

      // Blur gradually disappears.
      const particleBlur = (1 - particleVisibility) * 3.5;

      // ==========================================
      // BACKGROUND
      // ==========================================

      // Fully redraw to prevent trails and ghosting.
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.filter = 'none';

      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);

      if (backgroundGlow) {
        ctx.fillStyle = backgroundGlow;
        ctx.fillRect(0, 0, w, h);
      }

      // ==========================================
      // PARTICLE MOVEMENT
      // ==========================================

      const m = mouseRef.current;

      for (const p of particlesRef.current) {
        if (isForming) {
          // Initial movement from scattered positions. A trailing
          // group of particles carries a delay so they lag behind
          // the rest instead of all landing on the same frame.
          const particleRaw = prefersReducedMotion
            ? 1
            : Math.max(
                0,
                Math.min(
                  1,
                  (timestamp - (formationStart as number) - p.delay) /
                    formationDuration
                )
              );

          const particleEased = 1 - Math.pow(1 - particleRaw, 2);

          p.x = p.startX + (p.tx - p.startX) * particleEased;
          p.y = p.startY + (p.ty - p.startY) * particleEased;

          p.vx = 0;
          p.vy = 0;
        } else {
          // Normal interactive particle physics.
          const dx = p.tx - p.x;
          const dy = p.ty - p.y;

          p.vx += dx * spring;
          p.vy += dy * spring;

          if (m.active) {
            const mdx = p.x - m.x;
            const mdy = p.y - m.y;

            const dist = Math.sqrt(mdx * mdx + mdy * mdy);

            if (dist < touchRadius) {
              p.vx += (Math.random() - 0.5) * vibrate;
              p.vy += (Math.random() - 0.5) * vibrate;
            }
          }

          const speed = Math.hypot(p.vx, p.vy);

          if (speed > maxSpeed) {
            p.vx = (p.vx / speed) * maxSpeed;
            p.vy = (p.vy / speed) * maxSpeed;
          }

          p.vx *= friction;
          p.vy *= friction;

          p.x += p.vx;
          p.y += p.vy;
        }
      }

      // ==========================================
      // SOFT, BLURRED PARTICLE PASS
      // ==========================================

      if (isForming && particleVisibility < 1) {
        ctx.save();

        ctx.globalAlpha = 0.14 * (1 - particleVisibility);
        ctx.filter = `blur(${particleBlur}px)`;

        const softFill = `rgb(${particleRgbRef.current})`;

        ctx.beginPath();

        for (const p of particlesRef.current) {
          ctx.moveTo(p.x + p.size, p.y);
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        }

        ctx.fillStyle = softFill;
        ctx.fill();

        ctx.restore();
      }

      // ==========================================
      // SHARP PARTICLE PASS
      // ==========================================

      ctx.save();

      ctx.filter = 'none';
      ctx.globalAlpha = isForming ? particleVisibility : 1;

      const fill = `rgb(${particleRgbRef.current})`;

      ctx.beginPath();

      for (const p of particlesRef.current) {
        ctx.moveTo(p.x + p.size, p.y);
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      }

      ctx.fillStyle = fill;
      ctx.fill();

      ctx.restore();

      // ==========================================
      // FORMATION COMPLETE
      // ==========================================

      if (isForming && rawProgress >= 1) {
        formationComplete = true;
      }

      // Schedule exactly one animation frame.
      rafRef.current = requestAnimationFrame(loop);
    };

    // ==========================================
    // INITIALIZE
    // ==========================================

    const ro = new ResizeObserver(setup);

    ro.observe(container);

    setup();

    rafRef.current = requestAnimationFrame(loop);

    // ==========================================
    // CLEANUP
    // ==========================================

    return () => {
      cancelAnimationFrame(rafRef.current);

      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerdown', onDown);

      ro.disconnect();
    };
  }, [
    text,
    background,
    particleColor,
    lateParticleMinPercent,
    lateParticleMaxPercent,
    lateParticleMinDelay,
    lateParticleMaxDelay,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl ${className}`}
      style={{ backgroundColor: background }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none"
      />
    </div>
  );
}