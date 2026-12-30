"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/** Sample month: 30 days starting on a Monday, 22 of them working days at AED 300 each. */
const DAYS = 30;
const RATE = 300;
const OVERTIME = 100;
const BASIC = 22 * RATE;
const isOff = (day: number) => (day - 1) % 7 > 4;

const states = ["Present", "Overtime", "Unpaid leave"] as const;
type State = (typeof states)[number];
const looks: Record<State, string> = {
  Present: "bg-mint text-navy hover:bg-[#c3e9e4]",
  Overtime: "bg-amber text-navy",
  "Unpaid leave": "bg-navy text-white",
};
const aed = (n: number) => n.toLocaleString("en-GB");

/** Tap a day in the sample month and the payslip beside it follows. */
export function MonthToPayslip() {
  const [marks, setMarks] = useState<Record<number, State>>({ 9: "Overtime", 10: "Overtime", 18: "Unpaid leave" });
  const count = (s: State) => Object.values(marks).filter((m) => m === s).length;
  const overtime = count("Overtime") * OVERTIME;
  const unpaid = count("Unpaid leave") * RATE;

  return (
    <div className="grid grid-cols-1 text-navy sm:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center">
      <div className="rounded-2xl bg-white p-5 sm:p-7 sm:pr-12">
        <p className="flex items-baseline justify-between gap-3">
          <span className="font-heading text-xl font-semibold tracking-tight">Attendance</span>
          <span className="text-sm text-muted-foreground">Sample month</span>
        </p>
        <div className="mt-5 grid grid-cols-7 gap-1.5 text-center text-sm">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} aria-hidden="true" className="pb-1 text-muted-foreground">
              {d}
            </span>
          ))}
          {Array.from({ length: DAYS }, (_, i) => i + 1).map((day) => {
            if (isOff(day))
              return (
                <span key={day} className="grid aspect-square place-items-center rounded-md text-muted-foreground">
                  {day}
                </span>
              );
            const state = marks[day] ?? "Present";
            return (
              <button
                key={day}
                type="button"
                aria-label={`Day ${day}: ${state}. Change`}
                onClick={() => setMarks({ ...marks, [day]: states[(states.indexOf(state) + 1) % states.length] })}
                className={cn(
                  "grid aspect-square place-items-center rounded-md font-medium tabular-nums transition-[background-color,color,scale] duration-200 active:scale-90",
                  looks[state],
                )}
              >
                {day}
              </button>
            );
          })}
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
          {states.map((s) => (
            <li key={s} className="flex items-center gap-1.5">
              <i aria-hidden="true" className={cn("size-3 rounded-sm", looks[s])} /> {s}
            </li>
          ))}
        </ul>
      </div>
      <div
        aria-live="polite"
        className="relative z-10 mx-4 -mt-4 rounded-xl bg-mist p-5 shadow-[0_30px_60px_-24px_rgb(8_25_43/0.6)] sm:mx-0 sm:-ml-6 sm:mt-10 sm:self-start sm:p-6 lg:self-center"
      >
        <p className="font-heading text-xl font-semibold tracking-tight">Payslip</p>
        <dl className="mt-4 grid gap-3 tabular-nums">
          {[
            ["Basic pay", aed(BASIC)],
            ["Overtime", overtime ? `+${aed(overtime)}` : "0"],
            ["Unpaid leave", unpaid ? `−${aed(unpaid)}` : "0"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
          <div className="mt-1 border-t border-dashed border-navy/30 pt-4">
            <dt className="text-muted-foreground">Net pay, AED</dt>
            <dd key={overtime - unpaid} className="rise-in font-heading text-4xl font-semibold tracking-tight proportional-nums">
              {aed(BASIC + overtime - unpaid)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
