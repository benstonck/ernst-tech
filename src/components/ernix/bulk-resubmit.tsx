"use client";

import { useState } from "react";
import { Check, RotateCcw, Send } from "lucide-react";
import { AppWindow } from "@/components/products/frame";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const claims = [
  { id: "CLM-2041", reason: "Approval added", age: 42 },
  { id: "CLM-2046", reason: "Code corrected", age: 38 },
  { id: "CLM-2052", reason: "Duplicate removed", age: 35 },
  { id: "CLM-2058", reason: "Code corrected", age: 29 },
  { id: "CLM-2061", reason: "Approval added", age: 21 },
];

/** Corrected claims, oldest first. The visitor ticks some and sends them back together. */
export function BulkResubmit() {
  const [picked, setPicked] = useState<string[]>(["CLM-2041", "CLM-2046"]);
  const [sent, setSent] = useState<string[]>([]);
  const waiting = claims.filter((c) => !sent.includes(c.id));
  const every = waiting.length > 0 && picked.length === waiting.length;

  return (
    <AppWindow name="Corrected claims" dark className="bg-navy-soft">
      <label className="flex min-h-14 cursor-pointer items-center gap-4 border-b border-white/15 px-5 text-white/75 sm:px-7">
        <input
          type="checkbox"
          className="size-5 accent-teal"
          checked={every}
          disabled={!waiting.length}
          onChange={() => setPicked(every ? [] : waiting.map((c) => c.id))}
        />
        Select every claim
      </label>
      <ul>
        {claims.map((c) => {
          const done = sent.includes(c.id);
          return (
            <li key={c.id} className="border-b border-white/15">
              <label
                className={cn(
                  "grid min-h-16 grid-cols-[1.25rem_1fr_auto] items-center gap-4 px-5 transition-colors sm:grid-cols-[1.25rem_1fr_1.3fr_auto] sm:px-7",
                  done ? "bg-teal/12" : "cursor-pointer hover:bg-white/5",
                )}
              >
                {done ? (
                  <Check className="rise-in size-5 text-teal" aria-hidden="true" />
                ) : (
                  <input
                    type="checkbox"
                    className="size-5 accent-teal"
                    checked={picked.includes(c.id)}
                    onChange={() =>
                      setPicked(picked.includes(c.id) ? picked.filter((p) => p !== c.id) : [...picked, c.id])
                    }
                  />
                )}
                <span className="font-medium tabular-nums">
                  {c.id}
                  <span className="block text-sm font-normal text-white/70 sm:hidden">{c.reason}</span>
                </span>
                <span className="text-white/75 max-sm:hidden">{c.reason}</span>
                <span className="text-right tabular-nums">{done ? "Resubmitted" : `${c.age} days old`}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-7">
        <p aria-live="polite">
          {waiting.length ? `${sent.length} of ${claims.length} resubmitted` : "Every claim has been resubmitted."}
        </p>
        {waiting.length ? (
          <Button
            variant="inverse"
            disabled={!picked.length}
            onClick={() => {
              setSent([...sent, ...picked]);
              setPicked([]);
            }}
          >
            {picked.length > 1 ? `Resubmit ${picked.length} together` : "Resubmit"} <Send aria-hidden="true" />
          </Button>
        ) : (
          <Button variant="inverse" onClick={() => setSent([])}>
            Start again <RotateCcw aria-hidden="true" />
          </Button>
        )}
      </div>
    </AppWindow>
  );
}
