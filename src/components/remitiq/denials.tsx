"use client";

import { useState } from "react";
import { AppWindow, Choice } from "@/components/products/frame";

/** Sample rejected value in thousands of dirhams. Each view adds up to the same 110k. */
const views = {
  "By code": {
    rows: [
      ["D-01 Approval missing", 38],
      ["D-02 Coding mismatch", 31],
      ["D-03 Submitted late", 23],
      ["D-04 Duplicate claim", 18],
    ],
    note: "Missing approvals are the largest reason, so check authorisations first.",
  },
  "By payer": {
    rows: [
      ["Payer C", 46],
      ["Payer B", 35],
      ["Payer A", 29],
    ],
    note: "Payer C rejects the most value. Start the conversation there.",
  },
  "By clinician": {
    rows: [
      ["Clinician 1", 44],
      ["Clinician 2", 39],
      ["Clinician 3", 27],
    ],
    note: "The spread is fairly even, so this is not down to one clinician.",
  },
} as const;
type View = keyof typeof views;

/** The same rejected money, cut three ways. */
export function DenialExplorer() {
  const [view, setView] = useState<View>("By code");
  const { rows, note } = views[view];
  return (
    <AppWindow name="Denials">
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 pt-6 sm:px-8">
        <p>
          <span className="block text-muted-foreground">Rejected</span>
          <span className="font-heading text-3xl font-semibold tracking-tight">AED 110k</span>
        </p>
        <Choice label="Group denials" options={Object.keys(views) as View[]} value={view} onChange={setView} />
      </div>
      <div aria-live="polite" className="px-5 pt-7 pb-7 sm:px-8">
        <ul key={view} className="mb-7 grid min-h-60 content-start gap-5">
          {rows.map(([name, value], i) => (
            <li key={name}>
              <span className="flex justify-between gap-4 font-medium">
                {name} <span className="tabular-nums">AED {value}k</span>
              </span>
              <span
                aria-hidden="true"
                className="wipe-in mt-2 block h-4 rounded-r-sm bg-[#d18a1f]"
                style={{ width: `${(value / 46) * 100}%`, "--delay": `${i * 70}ms` } as React.CSSProperties}
              />
            </li>
          ))}
        </ul>
        <p className="border-t pt-5 font-medium">{note}</p>
      </div>
    </AppWindow>
  );
}
