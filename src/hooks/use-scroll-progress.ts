"use client";

import type { RefObject } from "react";
import { useMotionValue, useReducedMotion, useScroll, type UseScrollOptions } from "motion/react";

/** Scroll progress of an element from 0 to 1. Always 1 when reduced motion is on. */
export function useScrollProgress(target: RefObject<HTMLElement | null>, offset: UseScrollOptions["offset"]) {
  const { scrollYProgress } = useScroll({ target, offset });
  const finished = useMotionValue(1);
  return useReducedMotion() ? finished : scrollYProgress;
}
