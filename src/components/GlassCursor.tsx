"use client";

import { useEffect, useRef } from "react";

interface Sparkle {
  active: boolean;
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
  'a[href], button, summary, [role="tab"], [role="button"], .liquid-glass-interactive, .glass-chip';
const TEXT_INPUT_SELECTOR = 'input, textarea, [contenteditable="true"]';

const SPARKLE_PALETTE = [
  "rgba(244, 162, 97, ", // Warm amber
  "rgba(224, 122, 95, ", // Sunset copper
  "rgba(126, 178, 138, ", // Botanical moss green
  "rgba(247, 240, 228, ", // Champagne ivory highlight
];

const POOL_SIZE = 20;

export default function GlassCursor() {
  const orbRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isLow =
      document.documentElement.getAttribute("data-perf") === "low" ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

    if (!finePointer.matches || reducedMotion.matches || isLow) {
      return;
    }

    const orb = orbRef.current;
    const canvas = canvasRef.current;
    if (!orb || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let pointerX = -100;
    let pointerY = -100;
    let lastEmitX = -100;
    let lastEmitY = -100;
    let visible = false;
    let interactive = false;
    let overTextInput = false;
    let pressed = false;
    let rafId = 0;
    let running = false;

    // Pre-allocated sparkle pool (zero GC churn)
    const pool: Sparkle[] = Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 1,
      alpha: 0,
      decay: 0.03,
      color: SPARKLE_PALETTE[0],
    }));

    const enableCustomCursor = () => {
      if (!overTextInput) {
        root.setAttribute("data-custom-cursor", "active");
      }
    };

    const disableCustomCursor = () => {
      root.removeAttribute("data-custom-cursor");
      visible = false;
      orb.dataset.visible = "false";
    };

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnSparkle = (x: number, y: number) => {
      const slot = pool.find((p) => !p.active);
      if (!slot) return;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.55 + 0.15;
      slot.active = true;
      slot.x = x + (Math.random() - 0.5) * 7;
      slot.y = y + (Math.random() - 0.5) * 7;
      slot.vx = Math.cos(angle) * speed;
      slot.vy = Math.sin(angle) * speed - 0.2;
      slot.size = Math.random() * 1.25 + 0.75;
      slot.alpha = Math.random() * 0.35 + 0.45;
      slot.decay = Math.random() * 0.025 + 0.026;
      slot.color =
        SPARKLE_PALETTE[Math.floor(Math.random() * SPARKLE_PALETTE.length)];
    };

    const renderFrame = () => {
      // Immediate, zero-lag centering directly on the real pointer coordinates
      const scale = pressed ? 0.84 : 1;
      orb.style.transform = `translate3d(${pointerX.toFixed(1)}px, ${pointerY.toFixed(1)}px, 0) scale(${scale})`;

      ctx.clearRect(0, 0, width, height);
      let activeCount = 0;

      for (let i = 0; i < POOL_SIZE; i++) {
        const s = pool[i];
        if (!s.active) continue;

        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          s.active = false;
          continue;
        }

        activeCount++;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${(s.alpha * 0.26).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `${s.color}${s.alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (activeCount > 0) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        running = false;
      }
    };

    const scheduleFrame = () => {
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        disableCustomCursor();
        return;
      }

      pointerX = e.clientX;
      pointerY = e.clientY;

      const targetEl = e.target as Element | null;
      const nextText = Boolean(targetEl?.closest(TEXT_INPUT_SELECTOR));
      if (nextText !== overTextInput) {
        overTextInput = nextText;
        if (overTextInput) {
          root.removeAttribute("data-custom-cursor");
          orb.dataset.visible = "false";
        } else {
          enableCustomCursor();
          orb.dataset.visible = "true";
        }
      }

      if (!visible && !overTextInput) {
        visible = true;
        lastEmitX = pointerX;
        lastEmitY = pointerY;
        enableCustomCursor();
        orb.dataset.visible = "true";
      }

      const dist = Math.hypot(pointerX - lastEmitX, pointerY - lastEmitY);
      if (dist > 20 && !overTextInput) {
        spawnSparkle(pointerX, pointerY);
        lastEmitX = pointerX;
        lastEmitY = pointerY;
      }

      const nextInteractive = Boolean(targetEl?.closest(INTERACTIVE_SELECTOR));
      if (nextInteractive !== interactive) {
        interactive = nextInteractive;
        orb.dataset.interactive = interactive ? "true" : "false";
      }

      scheduleFrame();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || overTextInput) return;
      pressed = true;
      spawnSparkle(e.clientX, e.clientY);
      spawnSparkle(e.clientX, e.clientY);
      scheduleFrame();
    };

    const handlePointerUp = () => {
      pressed = false;
      scheduleFrame();
    };

    const handleLeave = () => {
      disableCustomCursor();
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        disableCustomCursor();
        for (let i = 0; i < POOL_SIZE; i++) pool[i].active = false;
        ctx.clearRect(0, 0, width, height);
        window.cancelAnimationFrame(rafId);
        running = false;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);
    window.addEventListener("resize", resize, { passive: true });
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      disableCustomCursor();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[890] w-full h-full"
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
