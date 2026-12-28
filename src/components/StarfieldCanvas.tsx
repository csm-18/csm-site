import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const STAR_COLORS = ['#e6f2ff', '#bae6fd', '#7dd3fc', '#c7d2fe'];

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let stars: Star[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootAt = performance.now() + 4500;

    const initStars = () => {
      const count = Math.min(90, Math.max(40, Math.floor((width * height) / 18000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.72,
        radius: 0.6 + Math.random() * 1.4,
        baseAlpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        speed: 0.0008 + Math.random() * 0.0018,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const spawnShootingStar = () => {
      const startX = width * (0.2 + Math.random() * 0.55);
      const startY = height * (0.06 + Math.random() * 0.26);
      const speed = 7 + Math.random() * 3.5;
      shootingStar = {
        x: startX,
        y: startY,
        vx: -speed * 0.92,
        vy: speed * 0.42,
        length: 90 + Math.random() * 65,
        life: 0,
        maxLife: 48 + Math.random() * 20,
      };
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        const twinkle = prefersReducedMotion
          ? 1
          : 0.62 + 0.38 * Math.sin(time * star.speed + star.phase);
        const alpha = star.baseAlpha * twinkle;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        if (star.radius > 1.5) {
          ctx.globalAlpha = alpha * 0.28;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        if (!shootingStar && time >= nextShootAt) {
          spawnShootingStar();
          nextShootAt = time + 7500 + Math.random() * 8000;
        }

        if (shootingStar) {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;

          const progress = shootingStar.life / shootingStar.maxLife;
          const opacity = Math.sin(progress * Math.PI) * 0.78;
          const tailX = shootingStar.x - (shootingStar.vx / 10) * shootingStar.length;
          const tailY = shootingStar.y - (shootingStar.vy / 10) * shootingStar.length;

          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            tailX,
            tailY
          );
          grad.addColorStop(0, `rgba(224, 242, 254, ${opacity})`);
          grad.addColorStop(0.35, `rgba(125, 211, 252, ${opacity * 0.55})`);
          grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
          }
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    rafId = requestAnimationFrame(drawFrame);

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
