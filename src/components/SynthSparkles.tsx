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

export default function SynthSparkles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let isRunning = false;

    const sizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return { w: 0, h: 0 };
      const rect = parent.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      canvas.width = w;
      canvas.height = h;
      return { w, h };
    };

    let { w: width, h: height } = sizeCanvas();

    const palette = [
      "rgba(244, 162, 97, ",
      "rgba(235, 148, 76, ",
      "rgba(247, 244, 238, ",
      "rgba(128, 178, 142, ",
    ];

    const count = width < 768 ? 14 : 24;
    const particles: SporeParticle[] = Array.from({ length: count }, () => {
      const maxAlpha = Math.random() * 0.35 + 0.28;
      return {
        x: width * 0.38 + Math.random() * (width * 0.62),
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.8,
        color: palette[Math.floor(Math.random() * palette.length)],
        vx: Math.random() * 0.1 + 0.03,
        vy: -(Math.random() * 0.16 + 0.06),
        alpha: Math.random() * maxAlpha,
        alphaSpeed: (Math.random() * 0.006 + 0.003) * (Math.random() > 0.5 ? 1 : -1),
        maxAlpha,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.01 + 0.005,
      };
    });

    const render = () => {
      if (!isVisible) {
        isRunning = false;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.12;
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
          p.x = width * 0.35 + Math.random() * (width * 0.65);
        }
        if (p.x > width + 12) p.x = width * 0.35;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${(p.alpha * 0.28).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha.toFixed(3)})`;
        ctx.fill();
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

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && !document.hidden;
        if (isVisible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) start();
      else stop();
    };

    const handleResize = () => {
      const next = sizeCanvas();
      width = next.w;
      height = next.h;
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

    const timer = window.setTimeout(start, 180);

    return () => {
      window.clearTimeout(timer);
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-[1] w-full h-full"
    />
  );
}
