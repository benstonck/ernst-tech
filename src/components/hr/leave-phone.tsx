"use client";

import { useState } from "react";
import { CircleCheck, Clock3 } from "lucide-react";
import { cn } from "@/lib/utils";

const kinds = { Annual: 18, Sick: 10, Unpaid: 5, Emergency: 3 } as const;
type Kind = keyof typeof kinds;

/** Staff self-service on a phone: ask for a day off, then see it from the manager's side. */
export function LeavePhone() {
  const [kind, setKind] = useState<Kind>("Annual");
  const [step, setStep] = useState(0);
  const balance = kinds[kind];

  return (
    <div className="mx-auto w-full max-w-[21rem] rounded-[2.75rem] bg-navy p-3 shadow-[0_60px_100px_-50px_rgb(8_25_43/0.7)]">
      <div className="flex min-h-[31.5rem] flex-col rounded-[2.1rem] bg-white px-5 pt-5 pb-6 text-navy">
        <p className="text-center text-sm text-muted-foreground">Illustration, sample data</p>
        <h3 className="mt-5 text-2xl tracking-tight">Request leave</h3>
        <div role="group" aria-label="Type of leave" className="mt-4 grid grid-cols-2 gap-2">
          {(Object.keys(kinds) as Kind[]).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === kind}
              onClick={() => {
                setKind(name);
                setStep(0);
              }}
              className="h-12 rounded-lg bg-mist font-medium transition-colors hover:bg-mint aria-pressed:bg-primary aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-5 border-t pt-5">
          <p className="flex items-end justify-between gap-3">
            <span className="text-muted-foreground">Days left</span>
            <span
              key={`${kind}${step}`}
              className={cn("font-heading text-4xl font-semibold tracking-tight", step === 2 && "rise-in")}
            >
              {balance - (step === 2 ? 1 : 0)}
            </span>
          </p>
          <p className="mt-3 flex justify-between gap-3">
            <span className="text-muted-foreground">Asking for</span>
            <span className="font-medium">1 day</span>
          </p>
          {step > 0 && (
            <p
              key={step}
              className={cn(
                "rise-in mt-5 flex items-center gap-3 rounded-lg p-4 font-medium",
                step === 1 ? "bg-amber/20" : "bg-mint",
              )}
            >
              {step === 1 ? (
                <Clock3 className="size-5" aria-hidden="true" />
              ) : (
                <CircleCheck className="size-5 text-primary" aria-hidden="true" />
              )}
              {step === 1 ? "Waiting for approval" : "Leave approved"}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setStep((step + 1) % 3)}
          className="mt-auto h-13 rounded-xl bg-navy font-medium text-white transition-colors hover:bg-primary"
        >
          {["Send request", "Approve as the manager", "Start again"][step]}
        </button>
      </div>
    </div>
  );
}
