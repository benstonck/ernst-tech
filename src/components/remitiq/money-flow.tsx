"use client";

import { useState } from "react";
import { Choice } from "@/components/products/frame";

/** Sample amounts in thousands of dirhams. The two facilities add up to the first row. */
const facilities = {
  "All facilities": [680, 210, 110],
  "Facility A": [444, 102, 54],
  "Facility B": [236, 108, 56],
} as const;
type Facility = keyof typeof facilities;

const parts = [
  { name: "Received", color: "#00a79f" },
  { name: "Pending", color: "#5b86e5" },
  { name: "Rejected", color: "#d18a1f" },
];
const H = 400;
const GAP = 22;

/** Claimed money splitting into what was received, what is pending and what was rejected. */
export function MoneyFlow({ filter = true }: { filter?: boolean }) {
  const [facility, setFacility] = useState<Facility>("All facilities");
  const amounts = facilities[facility];
  const total = amounts.reduce((a, b) => a + b, 0);

  const left = H - GAP * 2;
  const flows = parts.map((p, i) => {
    const amount = amounts[i];
    const above = (amounts.slice(0, i).reduce((a, b) => a + b, 0) / total) * left;
    return {
      ...p,
      amount,
      share: Math.round((amount / total) * 100),
      h: (amount / total) * left,
      from: GAP + above,
      to: above + GAP * i,
    };
  });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <p aria-live="polite">
          <span className="block text-white/70">Claimed, {facility === "All facilities" ? "all facilities" : facility}</span>
          <span className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            AED {total === 1000 ? "1,000" : total}k
          </span>
        </p>
        {filter && (
          <Choice
            dark
            label="Facility"
            options={Object.keys(facilities) as Facility[]}
            value={facility}
            onChange={setFacility}
          />
        )}
      </div>
      <div className="relative">
        <svg
          viewBox={`0 0 1000 ${H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="wipe-in h-72 w-full sm:h-96"
          style={{ "--delay": "200ms" } as React.CSSProperties}
        >
          <defs>
            {flows.map((f) => (
              <linearGradient key={f.name} id={`flow-${f.name}`}>
                <stop offset="0" stopColor={f.color} stopOpacity="0.3" />
                <stop offset="0.46" stopColor={f.color} />
              </linearGradient>
            ))}
          </defs>
          {flows.map((f) => (
            <path
              key={f.name}
              fill={`url(#flow-${f.name})`}
              className="transition-[d] duration-700 ease-out-soft"
              d={`M0 ${f.from}C420 ${f.from} 380 ${f.to} 720 ${f.to}L1000 ${f.to}L1000 ${f.to + f.h}L720 ${f.to + f.h}C380 ${f.to + f.h} 420 ${f.from + f.h} 0 ${f.from + f.h}Z`}
            />
          ))}
          <rect y={GAP} width="6" height={left} fill="#fff" />
        </svg>
        <ul className="absolute inset-y-0 right-0 w-[52%] text-navy sm:w-[34%]">
          {flows.map((f) => (
            <li
              key={f.name}
              className="absolute inset-x-0 flex -translate-y-1/2 items-center justify-between gap-3 pr-3 leading-none font-medium transition-[top] duration-700 ease-out-soft max-sm:text-sm sm:pr-6 sm:text-lg"
              style={{ top: `${((f.to + f.h / 2) / H) * 100}%` }}
            >
              {f.name}
              <span className="tabular-nums">
                <span className="max-sm:hidden">AED {f.amount}k, </span>
                {f.share}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
