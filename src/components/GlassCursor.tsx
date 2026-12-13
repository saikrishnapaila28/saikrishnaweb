"use client";

import { useEffect, useRef } from "react";

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

const INTERACTIVE_SELECTOR =
  'a[href], button, summary, [role="tab"], [role="button"], .glass-interactive, .glass-chip';

const SPARKLE_PALETTE = [
  "rgba(244, 162, 97, ", // Warm amber
  "rgba(232, 180, 128, ", // Soft champagne gold
  "rgba(247, 244, 238, ", // Warm ivory highlight
  "rgba(136, 182, 148, ", // Botanical moss
];

export default function GlassCursor() {
  const orbRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const orb = orbRef.current;
    const canvas = canvasRef.current;
    if (!orb || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let lastEmitX = -100;
    let lastEmitY = -100;
    let visible = false;
    let interactive = false;
    let pressed = false;
    let rafId = 0;
    let running = false;

    const sparkles: Sparkle[] = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnSparkle = (x: number, y: number) => {
      if (sparkles.length >= 24) return;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.45 + 0.15;
      sparkles.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.18,
        size: Math.random() * 1.4 + 0.85,
        alpha: Math.random() * 0.35 + 0.42,
        decay: Math.random() * 0.018 + 0.018,
        color:
          SPARKLE_PALETTE[Math.floor(Math.random() * SPARKLE_PALETTE.length)],
      });
    };

    const tick = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.22;
      currentY += dy * 0.22;

      const scale = pressed ? 0.88 : interactive ? 1.45 : 1;
      orb.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0) scale(${scale})`;

      ctx.clearRect(0, 0, width, height);

      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparkles.splice(i, 1);
          continue;
        }

        // Soft ambient halo
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${(s.alpha * 0.24).toFixed(3)})`;
        ctx.fill();

        // Crisp sparkle core
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${s.alpha.toFixed(3)})`;
        ctx.fill();
      }

      const settled =
        Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2 && sparkles.length === 0;

      if (!settled && visible) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const ensureRunning = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        lastEmitX = targetX;
        lastEmitY = targetY;
        orb.dataset.visible = "true";
      }

      const dist = Math.hypot(targetX - lastEmitX, targetY - lastEmitY);
      if (dist > 18) {
        spawnSparkle(targetX, targetY);
        lastEmitX = targetX;
        lastEmitY = targetY;
      }

      const targetEl = e.target as Element | null;
      const nextInteractive = Boolean(targetEl?.closest(INTERACTIVE_SELECTOR));
      if (nextInteractive !== interactive) {
        interactive = nextInteractive;
        orb.dataset.interactive = interactive ? "true" : "false";
      }

      ensureRunning();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      spawnSparkle(e.clientX, e.clientY);
      spawnSparkle(e.clientX, e.clientY);
      ensureRunning();
    };

    const handlePointerUp = () => {
      pressed = false;
      ensureRunning();
    };

    const handlePointerLeave = () => {
      visible = false;
      orb.dataset.visible = "false";
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        visible = false;
        orb.dataset.visible = "false";
        sparkles.length = 0;
        ctx.clearRect(0, 0, width, height);
        window.cancelAnimationFrame(rafId);
        running = false;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("resize", resize, { passive: true });
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[490] w-full h-full"
      />
      <div
        ref={orbRef}
        aria-hidden="true"
        data-visible="false"
        data-interactive="false"
        className="glass-cursor-orb"
      />
    </>
  );
}
