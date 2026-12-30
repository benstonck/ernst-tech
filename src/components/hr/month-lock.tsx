"use client";

import { useState } from "react";
import { LockKeyhole, LockKeyholeOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const reasons = ["Missing overtime", "Wrong deduction"];

/** A finalised month stays locked until someone gives a reason. */
export function MonthLock() {
  const [state, setState] = useState<"locked" | "asking" | "open">("locked");
  const [reason, setReason] = useState("");
  const Icon = state === "open" ? LockKeyholeOpen : LockKeyhole;
  return (
    <div className="flex min-h-80 flex-col rounded-2xl bg-white p-6 text-navy sm:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-heading text-2xl font-semibold tracking-tight">Payroll, last month</p>
          <p className="mt-1 text-muted-foreground">Illustration, sample data</p>
        </div>
        <Icon
          key={state === "open" ? 1 : 0}
          className={`rise-in size-10 shrink-0 ${state === "open" ? "text-[#a5660b]" : "text-primary"}`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
      <div aria-live="polite" className="mt-auto pt-8">
        {state === "locked" && (
          <>
            <p className="mb-5 text-lg">Finalised and locked. Nobody can change it by accident.</p>
            <Button onClick={() => setState("asking")}>Reopen this month</Button>
          </>
        )}
        {state === "asking" && (
          <>
            <p className="mb-5 text-lg">You are an authorised user. Why does it need to be reopened?</p>
            <div className="flex flex-wrap gap-2.5">
              {reasons.map((r) => (
                <Button
                  key={r}
                  variant="outline"
                  onClick={() => {
                    setReason(r);
                    setState("open");
                  }}
                >
                  {r}
                </Button>
              ))}
            </div>
          </>
        )}
        {state === "open" && (
          <>
            <p className="mb-5 text-lg">Reopened. Reason given: {reason.toLowerCase()}.</p>
            <Button onClick={() => setState("locked")}>Finalise and lock again</Button>
          </>
        )}
      </div>
    </div>
  );
}
