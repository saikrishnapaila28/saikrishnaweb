"use client";

import { useEffect, useRef } from "react";

interface SporeParticle {
  x: number;
  y: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
  alpha: number;
  alphaSpeed: number;
  maxAlpha: number;
  swayPhase: number;
  swaySpeed: number;
}

interface NavigatorPerf extends Navigator {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
}

export default function SynthSparkles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const nav = navigator as NavigatorPerf;
    const isLowEnd =
      Boolean(nav.connection?.saveData) ||
      (nav.deviceMemory ?? 8) <= 4 ||
      (nav.hardwareConcurrency ?? 8) <= 4;

    // Skip continuous canvas animation on mobile/touch, reduced motion, or low-end devices
    // to keep scroll compositing locked at 60 FPS and save battery.
    if (motionQuery.matches || coarseQuery.matches || window.innerWidth < 1024 || isLowEnd) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = !document.hidden;
    let isRunning = false;
    let lastFrameTime = 0;
    const FRAME_INTERVAL = 1000 / 30; // 30 FPS is silky for slow drifting motes and halves CPU/GPU cost

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = [
      "rgba(244, 162, 97, ",
      "rgba(232, 146, 86, ",
      "rgba(247, 244, 238, ",
      "rgba(128, 178, 142, ",
    ];

    const count = 20;
    const particles: SporeParticle[] = Array.from({ length: count }, () => {
      const maxAlpha = Math.random() * 0.34 + 0.24;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.35 + 0.75,
        color: palette[Math.floor(Math.random() * palette.length)],
        vx: Math.random() * 0.16 + 0.05,
        vy: -(Math.random() * 0.24 + 0.09),
        alpha: Math.random() * maxAlpha,
        alphaSpeed: (Math.random() * 0.008 + 0.004) * (Math.random() > 0.5 ? 1 : -1),
        maxAlpha,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.014 + 0.007,
      };
    });

    const render = (now: number) => {
      if (!isVisible) {
        isRunning = false;
        return;
      }

      if (now - lastFrameTime >= FRAME_INTERVAL) {
        lastFrameTime = now;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.swayPhase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.swayPhase) * 0.18;
          p.y += p.vy;
          p.alpha += p.alphaSpeed;

          if (p.alpha >= p.maxAlpha) {
            p.alpha = p.maxAlpha;
            p.alphaSpeed = -Math.abs(p.alphaSpeed);
          } else if (p.alpha <= 0.08) {
            p.alpha = 0.08;
            p.alphaSpeed = Math.abs(p.alphaSpeed);
          }

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x > width + 12) p.x = -12;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${(p.alpha * 0.24).toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const start = () => {
      if (!isRunning && isVisible) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const stop = () => {
      isRunning = false;
      cancelAnimationFrame(animationFrameId);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) start();
      else stop();
    };

    const handleResize = () => {
      if (window.innerWidth < 1024) {
        stop();
        ctx.clearRect(0, 0, width, height);
        return;
      }
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        stop();
        ctx.clearRect(0, 0, width, height);
      } else {
        start();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("resize", handleResize, { passive: true });
    motionQuery.addEventListener("change", handleMotionChange);

    const timer = window.setTimeout(start, 240);

    return () => {
      window.clearTimeout(timer);
      stop();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="hidden lg:block fixed inset-0 pointer-events-none z-[1] w-full h-lvh"
    />
  );
}
