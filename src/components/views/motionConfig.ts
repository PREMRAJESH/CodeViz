"use client";

import { createContext, createElement, useContext } from "react";
import type { Transition } from "framer-motion";

/** Smooth GPU-friendly spring physics shared across every visualizer. */
export const FLUID_SPRING: Transition = {
  type: "spring",
  stiffness: 230,
  damping: 27,
  mass: 0.9,
};

export const SNAPPY_SPRING: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

export const STORY_SPRING: Transition = {
  type: "spring",
  stiffness: 210,
  damping: 22,
  mass: 0.95,
};

export const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

/** Ensures SVG groups scale smoothly around their own center instead of drifting from (0,0). */
export const SVG_ORIGIN_STYLE = {
  transformBox: "fill-box",
  transformOrigin: "center",
} as const;

export interface MotionTuning {
  speed: number;
  spring: Transition;
  snappy: Transition;
  story: Transition;
  duration: number;
}

function buildTuning(speed: number): MotionTuning {
  const safe = Math.max(0.5, Math.min(4, speed || 1));
  // Keep springs silky at 0.5x-1x and crisp/non-colliding at 2x-4x.
  const stiffScale = safe <= 1 ? 0.9 + safe * 0.15 : Math.min(2.1, 1 + (safe - 1) * 0.36);
  const dampScale = safe <= 1 ? 0.95 + safe * 0.05 : Math.min(1.55, 1 + (safe - 1) * 0.22);
  const duration = Math.max(0.14, Math.min(0.42, 0.3 / Math.sqrt(safe)));

  return {
    speed: safe,
    spring: {
      type: "spring",
      stiffness: Math.round(230 * stiffScale),
      damping: Math.round(27 * dampScale),
      mass: safe >= 3 ? 0.72 : 0.9,
    },
    snappy: {
      type: "spring",
      stiffness: Math.round(290 * stiffScale),
      damping: Math.round(28 * dampScale),
      mass: safe >= 3 ? 0.68 : 0.82,
    },
    story: {
      type: "spring",
      stiffness: Math.round(200 * stiffScale),
      damping: Math.round(22 * dampScale),
      mass: safe >= 3 ? 0.75 : 0.95,
    },
    duration,
  };
}

const DEFAULT_TUNING = buildTuning(1);
const MotionTuningContext = createContext<MotionTuning>(DEFAULT_TUNING);

export function MotionTuningProvider({
  speed,
  children,
}: {
  speed: number;
  children: React.ReactNode;
}) {
  return createElement(MotionTuningContext.Provider, { value: buildTuning(speed) }, children);
}

export function useMotionTuning(): MotionTuning {
  return useContext(MotionTuningContext);
}
