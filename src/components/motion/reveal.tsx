"use client";

import { useEffect, useRef } from "react";

let observer: IntersectionObserver | undefined;

/** One observer serves every block on the page. */
function watch(el: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-seen", "");
        observer?.unobserve(target);
      }
    },
    { threshold: 0.2 },
  );
  observer.observe(el);
  return () => observer?.unobserve(el);
}

/**
 * Lifts its content into place the first time it is scrolled into view.
 * "draw" leaves the content alone and draws any `.draw-line` path inside it.
 * The movement itself is CSS, in globals.css.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "below",
}: {
  children: React.ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  from?: "below" | "left" | "right" | "draw";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  return (
    <div
      ref={ref}
      data-from={from}
      className={className}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
