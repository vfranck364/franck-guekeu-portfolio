import { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  z: number;
  r: number;
  twinkle: number;
  phase: number;
  hue: number;
};

/**
 * Lightweight decorative starfield. It is deliberately static when reduced
 * motion is enabled, throttled on mobile, and fully paused in hidden tabs.
 */
export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;

    const ctx = context;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    let reducedMotion = motionQuery.matches;
    let pageVisible = document.visibilityState === 'visible';
    let width = 0;
    let height = 0;
    let raf = 0;
    let scrollY = window.scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let lastFrame = 0;
    let frameInterval = 1000 / 30;
    let stars: Star[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const mobile = width < 700;
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.1 : 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      frameInterval = mobile ? 1000 / 24 : 1000 / 30;
      const count = mobile ? 76 : 180;
      stars = Array.from({ length: count }, () => {
        const z = Math.pow(Math.random(), 0.62);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: 0.32 + z * (1.25 + Math.random() * 2.2),
          twinkle: 0.5 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          hue: Math.random(),
        };
      });
    };

    const onPointer = (event: PointerEvent) => {
      targetX = (event.clientX / Math.max(width, 1) - 0.5) * 44;
      targetY = (event.clientY / Math.max(height, 1) - 0.5) * 34;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      pointerX += (targetX - pointerX) * 0.075;
      pointerY += (targetY - pointerY) * 0.075;
      const scrollShift = reducedMotion ? 0 : (scrollY * 0.055) % (height + 40);

      for (const star of stars) {
        const depth = 0.18 + star.z * 1.08;
        const x = ((star.x + pointerX * depth) % (width + 12) + (width + 12)) % (width + 12) - 6;
        const y = ((star.y + pointerY * depth + scrollShift * star.z) % (height + 20) + (height + 20)) % (height + 20) - 10;
        const pulse = reducedMotion
          ? 1
          : 0.76 + Math.sin(time * (0.00065 + star.z * 0.00045) + star.phase) * 0.18;
        const alpha = Math.min(1, star.twinkle * pulse * (0.48 + star.z * 0.52));
        const radius = star.r * (0.72 + star.z * 0.82);

        if (star.z > 0.92 && radius > 2.35) {
          ctx.shadowBlur = 3 + radius;
          ctx.shadowColor = star.hue > 0.5
            ? 'rgba(189,145,255,.58)'
            : 'rgba(162,178,255,.52)';
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = star.hue > 0.66
          ? `rgba(202,176,255,${alpha})`
          : star.hue > 0.33
            ? `rgba(189,202,255,${alpha})`
            : `rgba(238,232,255,${alpha})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const tick = (time: number) => {
      if (!pageVisible || reducedMotion) return;
      if (time - lastFrame >= frameInterval) {
        draw(time);
        lastFrame = time;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      stop();
      if (!pageVisible) return;
      if (reducedMotion) {
        draw(0);
        return;
      }
      lastFrame = 0;
      raf = requestAnimationFrame(tick);
    };

    const onMotionChange = () => {
      reducedMotion = motionQuery.matches;
      start();
    };

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === 'visible';
      if (pageVisible) start();
      else stop();
    };

    const onResize = () => {
      resize();
      start();
    };

    resize();
    start();

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    motionQuery.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (finePointerQuery.matches) {
      window.addEventListener('pointermove', onPointer, { passive: true });
    }

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      motionQuery.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="space-background" aria-hidden="true" />;
}
