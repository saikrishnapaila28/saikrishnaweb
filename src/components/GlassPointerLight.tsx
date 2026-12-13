"use client";

import { useEffect } from "react";

/**
 * Lightweight delegated pointer tracker that updates CSS custom properties
 * (--mx, --my, --glass-active) on hovered .liquid-glass surfaces without
 * triggering any React re-renders.
 */
export default function GlassPointerLight() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isLow =
      document.documentElement.getAttribute("data-perf") === "low" ||
      ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

    if (!finePointer.matches || reducedMotion.matches || isLow) {
      return;
    }

    let activeEl: HTMLElement | null = null;
    let rafId = 0;
    let pendingEvent: PointerEvent | null = null;

    const clearActive = () => {
      if (activeEl) {
        activeEl.style.setProperty("--glass-active", "0");
        activeEl = null;
      }
    };

    const flush = () => {
      rafId = 0;
      const e = pendingEvent;
      pendingEvent = null;
      if (!e || e.pointerType !== "mouse") return;

      const target = (e.target as Element | null)?.closest(
        ".liquid-glass"
      ) as HTMLElement | null;

      if (target !== activeEl) {
        if (activeEl) {
          activeEl.style.setProperty("--glass-active", "0");
        }
        activeEl = target;
      }

      if (activeEl) {
        const rect = activeEl.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        activeEl.style.setProperty("--mx", `${x.toFixed(1)}px`);
        activeEl.style.setProperty("--my", `${y.toFixed(1)}px`);
        activeEl.style.setProperty("--glass-active", "1");
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pendingEvent = e;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", clearActive);
    window.addEventListener("blur", clearActive);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      clearActive();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", clearActive);
      window.removeEventListener("blur", clearActive);
    };
  }, []);

  return null;
}
