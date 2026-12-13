"use client";

import { useEffect } from "react";

interface NavigatorPerf extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

/**
 * Detects genuinely constrained hardware (<= 4 GB RAM, <= 4 CPU cores,
 * Save-Data enabled, or slow 2G/3G networks) and marks html[data-perf="low"]
 * so CSS and canvas effects automatically step down to a 60fps-friendly tier.
 */
export default function PerformanceTier() {
  useEffect(() => {
    const nav = navigator as NavigatorPerf;
    const cores = nav.hardwareConcurrency ?? 8;
    const memory = nav.deviceMemory ?? 8;
    const saveData = Boolean(nav.connection?.saveData);
    const slowNet =
      nav.connection?.effectiveType === "slow-2g" ||
      nav.connection?.effectiveType === "2g";
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    const isLowEnd =
      saveData ||
      slowNet ||
      memory <= 4 ||
      (isCoarse && cores <= 4) ||
      cores <= 2;

    if (isLowEnd) {
      document.documentElement.setAttribute("data-perf", "low");
    } else {
      document.documentElement.removeAttribute("data-perf");
    }
  }, []);

  return null;
}
