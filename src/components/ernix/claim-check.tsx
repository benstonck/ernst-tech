"use client";

import { useState } from "react";
import { ArrowRight, Check, CircleAlert, RotateCcw } from "lucide-react";
import { AppWindow } from "@/components/products/frame";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  { note: "This claim has not been checked yet.", action: "Check this claim" },
  { note: "One problem found. The lab test has no code.", action: "Add the missing code" },
  { note: "Checked. This claim is ready to submit.", action: "Start again" },
];

/** A claim with a mistake in it. The visitor runs the check, fixes the line and gets a clean claim. */
export function ClaimCheck() {
  const [step, setStep] = useState(0);
  const fields = [
    ["Claim", "CLM-2067"],
    ["Clinician", "Clinician 2"],
    ["Authorisation", "AUTH-307"],
    ["Line 1, consultation", "Code entered"],
    ["Line 2, lab test", step === 2 ? "Code entered" : "No code"],
  ];
  return (
    <AppWindow name="Claim check">
      <div className="relative">
        {step > 0 && (
          <span key={step} aria-hidden="true" className="scan absolute inset-x-0 z-10 h-0.5 bg-teal shadow-[0_0_24px_6px_rgb(0_167_159/0.45)]" />
        )}
        <dl>
          {fields.map(([label, value], i) => {
            const wrong = step === 1 && i === 4;
            return (
              <div
                key={label}
                className={cn(
                  "flex min-h-15 items-center justify-between gap-4 border-b px-5 transition-colors duration-500 sm:px-7",
                  wrong && "bg-destructive/8",
                )}
                style={{ transitionDelay: step ? `${i * 150}ms` : "0ms" }}
              >
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="flex items-center gap-2.5 text-right font-medium">
                  {value}
                  {step > 0 && (
                    <span
                      key={`${step}-${i}`}
                      className={cn("rise-in", wrong ? "text-destructive" : "text-primary")}
                      style={{ "--delay": `${i * 150}ms` } as React.CSSProperties}
                    >
                      {wrong ? (
                        <CircleAlert className="size-5" aria-label="Problem" />
                      ) : (
                        <Check className="size-5" aria-label="Passed" />
                      )}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 bg-mist px-5 py-5 sm:px-7">
        <p aria-live="polite" className="font-medium">
          {steps[step].note}
        </p>
        <Button variant={step === 2 ? "outline" : "default"} onClick={() => setStep((step + 1) % 3)}>
          {steps[step].action}
          {step === 2 ? <RotateCcw aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
        </Button>
      </div>
    </AppWindow>
  );
}
