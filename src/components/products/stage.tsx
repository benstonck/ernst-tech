"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const tabs = [
  { name: "Ernix", line: "Healthcare claims" },
  { name: "RemitIQ", line: "Healthcare finance" },
  { name: "HR, Payroll & Finance", line: "People and pay" },
];
/** Where a screen sits, by how far it is from the front one. */
const places = [
  "z-20",
  "z-10 translate-x-[9%] -rotate-y-12 scale-[0.84] brightness-50 lg:translate-x-[34%]",
  "z-10 -translate-x-[9%] rotate-y-12 scale-[0.84] brightness-50 lg:-translate-x-[34%]",
];

/** Three product screens on one stage. Choosing a product brings its screen to the front. */
export function ProductStage({ screens }: { screens: React.ReactNode[] }) {
  const [front, setFront] = useState(0);
  return (
    <div>
      <div role="group" aria-label="Product on show" className="mx-auto grid max-w-4xl grid-cols-3 border-b border-white/20">
        {tabs.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={i === front}
            onClick={() => setFront(i)}
            className="relative px-1.5 pt-2 pb-4 text-white/75 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-1 after:origin-center after:scale-x-0 after:bg-teal after:transition-transform after:duration-500 hover:text-white aria-pressed:text-white aria-pressed:after:scale-x-100"
          >
            <span className="block font-heading text-base leading-tight font-semibold tracking-tight sm:text-2xl">
              {t.name}
            </span>
            <span className="mt-1 block max-sm:hidden">{t.line}</span>
          </button>
        ))}
      </div>
      <div className="relative mt-10 grid grid-cols-1 items-center perspective-[1600px] sm:mt-14">
        {screens.map((screen, i) => (
          <div
            key={i}
            aria-hidden={i !== front}
            className={cn(
              "col-start-1 row-start-1 mx-auto w-full max-w-3xl transition-[translate,scale,rotate,transform,filter] duration-700 ease-out-soft",
              places[(i - front + 3) % 3],
            )}
          >
            {screen}
          </div>
        ))}
      </div>
    </div>
  );
}
