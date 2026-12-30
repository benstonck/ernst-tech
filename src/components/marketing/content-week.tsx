"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const week = [
  { day: "Monday", kind: "Blog post", title: "A question customers often ask" },
  { day: "Tuesday", kind: "Instagram", title: "Behind the scenes" },
  { day: "Wednesday", kind: "Video", title: "How it works, in one minute" },
  { day: "Thursday", kind: "LinkedIn", title: "What we learned this month" },
  { day: "Friday", kind: "Facebook", title: "Open for the holiday weekend" },
];

/** A sample week of drafts. Each one waits for the client before it is scheduled. */
export function ContentWeek() {
  const [approved, setApproved] = useState([0, 1]);
  return (
    <div>
      <ul className="border-t border-white/20">
        {week.map((w, i) => {
          const done = approved.includes(i);
          return (
            <li
              key={w.day}
              className="grid grid-cols-[1fr_auto] items-center gap-x-5 border-b border-white/20 py-4 sm:grid-cols-[7.5rem_1fr_auto]"
            >
              <span className="text-white/75 max-sm:col-span-2">{w.day}</span>
              <span className="min-w-0">
                <span className="block font-heading text-xl font-semibold tracking-tight">{w.title}</span>
                <span className="block text-white/75">{w.kind}</span>
              </span>
              <button
                type="button"
                aria-label={`${done ? "Approved" : "Approve"}, ${w.day}: ${w.title}`}
                onClick={() => setApproved(done ? approved.filter((a) => a !== i) : [...approved, i])}
                className={cn(
                  "flex h-11 w-32 items-center justify-center gap-2 rounded-lg font-medium transition-colors",
                  done ? "bg-teal text-navy" : "bg-white text-navy hover:bg-mint",
                )}
              >
                {done && <Check className="rise-in size-5" aria-hidden="true" />}
                {done ? "Approved" : "Approve"}
              </button>
            </li>
          );
        })}
      </ul>
      <p aria-live="polite" className="mt-5 text-white/75">
        {approved.length === week.length
          ? "The whole week is approved and ready to schedule."
          : `${approved.length} of ${week.length} approved. Drafts are not published.`}{" "}
        Illustration with sample posts.
      </p>
    </div>
  );
}
