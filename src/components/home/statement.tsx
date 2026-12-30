"use client";

import { useRef } from "react";
import { useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const text =
  "Finance has one system. Sales has another. HR keeps its own files. We build the software that lets them work as one.";
const words = text.split(" ");
const turn = words.indexOf("We");

function Word({ children, index, progress }: { children: string; index: number; progress: MotionValue<number> }) {
  const start = index / words.length;
  const color = useTransform(
    progress,
    [start, start + 1 / words.length],
    index >= turn ? ["#667582", "#007a72"] : ["#667582", "#08192b"],
  );
  return <m.span style={{ color }}>{children} </m.span>;
}

/** The problem in one breath. Words come into focus as the reader scrolls. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const progress = useScrollProgress(ref, ["start 0.85", "end 0.5"]);
  return (
    <section className="shell py-28 lg:py-44">
      <p
        ref={ref}
        className="relative max-w-[22ch] font-heading text-[clamp(2.125rem,1.2rem+4vw,4.5rem)] leading-[1.1] font-semibold tracking-[-0.035em]"
      >
        {words.map((w, i) => (
          <Word key={i} index={i} progress={progress}>
            {w}
          </Word>
        ))}
      </p>
    </section>
  );
}
