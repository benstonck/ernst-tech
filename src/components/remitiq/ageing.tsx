"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/** Sample outstanding balances in thousands of dirhams, split by payer. Total: 210k. */
const buckets = [
  { name: "0 to 30 days", payers: [52, 38.4, 23] },
  { name: "31 to 60 days", payers: [18.2, 24.5, 14] },
  { name: "61 to 90 days", payers: [6, 9.2, 10] },
  { name: "Over 90 days", payers: [2.1, 4.4, 8.2] },
];
const sum = (n: number[]) => n.reduce((a, b) => a + b, 0);
const k = (n: number) => `AED ${n.toFixed(1)}k`;
const max = sum(buckets[0].payers);

/** Four columns by age. Choosing one shows whose balance to chase first. */
export function Ageing() {
  const [open, setOpen] = useState(3);
  const ranked = buckets[open].payers
    .map((value, i) => ({ name: `Payer ${"ABC"[i]}`, value }))
    .sort((a, b) => b.value - a.value);
  return (
    <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
      <div role="group" aria-label="Age of balance" className="grid grid-cols-4 gap-2 sm:gap-4">
        {buckets.map((b, i) => {
          const value = sum(b.payers);
          return (
            <button
              key={b.name}
              type="button"
              aria-pressed={i === open}
              onClick={() => setOpen(i)}
              className="group flex flex-col rounded-lg text-left"
            >
              <span className="flex h-60 w-full flex-col justify-end sm:h-80">
                <span className="mb-2 font-heading font-semibold max-sm:text-sm sm:text-2xl">
                  {value.toFixed(1)}k
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-full rounded-t-sm transition-colors",
                    i === open ? "bg-teal" : "bg-white/20 group-hover:bg-white/35",
                  )}
                  style={{ height: `${(value / max) * 82}%` }}
                />
              </span>
              <span
                className={cn(
                  "w-full border-t-2 pt-3 leading-tight max-sm:text-sm",
                  i === open ? "border-teal font-medium" : "border-white/25 text-white/75",
                )}
              >
                {b.name}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="self-end">
        <p className="font-heading text-2xl font-semibold tracking-tight">{buckets[open].name}</p>
        <ul key={open} className="mt-4 border-t border-white/20">
          {ranked.map((p, i) => (
            <li
              key={p.name}
              className="rise-in flex justify-between gap-4 border-b border-white/20 py-4 text-lg"
              style={{ "--delay": `${i * 60}ms` } as React.CSSProperties}
            >
              {p.name} <span className="font-medium tabular-nums">{k(p.value)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-white/75">Largest balance first.</p>
      </div>
    </div>
  );
}
