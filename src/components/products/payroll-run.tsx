import { Check, LockKeyhole } from "lucide-react";
import { cn } from "@/lib/utils";

const days = ["P", "P", "P", "L", "P", "O", "O", "P", "P", "P", "P", "P", "O", "O"];
const steps = ["Attendance approved", "Leave balances updated", "Overtime and deductions applied"];

/** Illustrative month end: attendance feeding a payroll run. */
export function PayrollRun() {
  return (
    <div
      role="img"
      aria-label="Illustration of a monthly payroll run, with sample attendance on one side and three completed checks before payslips are issued"
      className="grid gap-3 text-sm text-navy sm:grid-cols-[1fr_1.25fr]"
    >
      <div className="rounded-xl bg-white p-5">
        <p className="text-base font-semibold">Attendance</p>
        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {days.map((d, i) => (
            <span
              key={i}
              className={cn(
                "aspect-square rounded-sm",
                d === "P" && "bg-teal",
                d === "L" && "bg-amber",
                d === "O" && "bg-navy/10",
              )}
            />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <i className="size-2.5 rounded-sm bg-teal" /> Present
          </span>
          <span className="flex items-center gap-1.5">
            <i className="size-2.5 rounded-sm bg-amber" /> Leave
          </span>
          <span className="flex items-center gap-1.5">
            <i className="size-2.5 rounded-sm bg-navy/10" /> Day off
          </span>
        </div>
      </div>
      <div className="flex flex-col rounded-xl bg-white p-5">
        <p className="text-base font-semibold">Monthly payroll</p>
        <ul className="mt-4 mb-5 grid gap-3">
          {steps.map((s) => (
            <li key={s} className="flex items-center gap-2.5">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-mint text-primary">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between rounded-lg bg-navy px-4 py-3 font-medium text-white">
          Finalise and lock month <LockKeyhole className="size-4" />
        </div>
      </div>
    </div>
  );
}
