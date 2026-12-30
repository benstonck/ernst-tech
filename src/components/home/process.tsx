"use client";

import { useRef } from "react";
import * as m from "motion/react-m";
import { Reveal } from "@/components/motion/reveal";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const stages = [
  [
    "Discovery and planning",
    "We look at how you work today, find what slows you down, and agree the scope, roles and timeline.",
  ],
  ["Design", "We map the new workflows and show you options. Nothing is built until you approve them."],
  ["Development", "We customise the software, connect it to your other systems and prepare your data to move."],
  ["Testing", "Your team tries finished modules while others are still in progress, then we test the whole system."],
  ["Deployment", "We go live in phases or all at once, starting with the modules you need most."],
  ["Support and updates", "We stay on for maintenance, further customisation and training as your team grows."],
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const progress = useScrollProgress(ref, ["start 0.6", "end 0.6"]);
  return (
    <section className="bg-mist">
      <div className="shell grid gap-x-16 gap-y-14 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-36">
        <Reveal className="self-start lg:sticky lg:top-32">
          <h2 className="max-w-[12ch] text-section">Six stages, and you see each one.</h2>
          <p className="mt-6 max-w-[42ch] text-lede text-muted-foreground">
            This is how we deliver an ERP system. Websites and apps follow the same path, with fewer steps.
          </p>
        </Reveal>
        <ol ref={ref} className="relative">
          <li aria-hidden="true" className="absolute top-3 bottom-12 left-[11px] w-0.5 bg-navy/12">
            <m.span data-reveal="" style={{ scaleY: progress }} className="block size-full origin-top bg-teal" />
          </li>
          {stages.map(([title, text]) => (
            <li key={title} className="relative pb-12 pl-14 last:bg-mist last:pb-0 lg:pl-18">
              <m.span
                aria-hidden="true"
                data-reveal=""
                initial={{ scale: 0.45 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                transition={{ duration: 0.4 }}
                className="absolute top-1.5 left-0 size-6 rounded-full border-[6px] border-teal bg-white"
              />
              <h3 className="text-[clamp(1.5rem,1.3rem+0.9vw,2rem)] leading-tight tracking-tight">{title}</h3>
              <p className="mt-2 max-w-[54ch] text-lede text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
