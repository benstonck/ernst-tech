"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Brace } from "@/components/brand/brace";
import { cn } from "@/lib/utils";

const cell = "rounded-md border border-white/15 bg-white/6";

function ErpVisual() {
  return (
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-4 gap-2">
        {["Finance", "Sales", "Stock", "People"].map((d) => (
          <div key={d} className="flex flex-col items-center">
            <span className={cn(cell, "w-full py-1.5 text-center")}>{d}</span>
            <span className="h-4 w-0.5 bg-teal" />
          </div>
        ))}
      </div>
      <div className="flex flex-1 items-center justify-between rounded-md bg-teal-deep px-3 text-white">
        One shared record <Check className="size-4" />
      </div>
    </div>
  );
}

function WebVisual() {
  return (
    <div className="flex h-full items-end gap-3">
      <div className={cn(cell, "h-full flex-1 overflow-hidden")}>
        <div className="flex h-4 items-center gap-1 border-b border-white/15 px-2">
          <i className="size-1.5 rounded-full bg-white/40" />
          <i className="size-1.5 rounded-full bg-white/40" />
        </div>
        <div className="grid grid-cols-[1.3fr_1fr] gap-3 p-2.5">
          <div className="space-y-1.5">
            <div className="h-2 rounded-full bg-white/80" />
            <div className="h-2 w-2/3 rounded-full bg-white/80" />
            <div className="mt-2.5 h-3.5 w-1/2 rounded-sm bg-teal" />
          </div>
          <div className="h-12 rounded-sm bg-white/15" />
        </div>
      </div>
      <div className={cn(cell, "flex h-full w-11 flex-col gap-1.5 p-1.5")}>
        <div className="h-7 rounded-sm bg-white/15" />
        <div className="h-1.5 rounded-full bg-white/80" />
        <div className="mt-auto h-3 rounded-sm bg-teal" />
      </div>
    </div>
  );
}

function ClaimVisual() {
  const steps = ["Authorised", "Coded", "Submitted", "Paid"];
  return (
    <div className="flex h-full flex-col justify-center">
      <ol className="grid grid-cols-4">
        {steps.map((s, i) => (
          <li key={s} className="relative flex flex-col items-center gap-2.5">
            {i > 0 && (
              <span className={cn("absolute top-2.5 right-1/2 h-0.5 w-full", i < 3 ? "bg-teal" : "bg-white/20")} />
            )}
            <span
              className={cn(
                "relative grid size-5.5 place-items-center rounded-full",
                i < 3 ? "bg-teal text-navy" : "border-2 border-white/30 bg-navy",
              )}
            >
              {i < 3 && <Check className="size-3.5" strokeWidth={3} />}
            </span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function PayrollVisual() {
  return (
    <div className="grid h-full grid-rows-3 gap-1.5">
      {[
        ["Attendance and overtime", "Checked"],
        ["Leave balances", "Checked"],
        ["Payslips", "Ready to approve"],
      ].map(([label, state], i) => (
        <div key={label} className={cn(cell, "flex items-center justify-between px-3")}>
          {label}
          <span className={i === 2 ? "text-amber" : "text-white/60"}>{state}</span>
        </div>
      ))}
    </div>
  );
}

const modules: { title: string; text: string; href: string; visual: ReactNode }[] = [
  {
    title: "ERP systems",
    text: "Every department on one platform",
    href: "/erp-solutions",
    visual: <ErpVisual />,
  },
  {
    title: "Web and mobile applications",
    text: "Built around your customers and staff",
    href: "/web-development",
    visual: <WebVisual />,
  },
  {
    title: "Healthcare software",
    text: "Claims followed until they are paid",
    href: "/healthcare-technology",
    visual: <ClaimVisual />,
  },
  {
    title: "HR, payroll and finance",
    text: "From onboarding to final settlement",
    href: "/products/hr-payroll-finance",
    visual: <PayrollVisual />,
  },
];

/** Closed module height plus gap: how far the connector moves per module. */
const STEP = 92;

/**
 * The logo's brace opening to what ERNST builds. One module is always open, so
 * the stack keeps its height, and a connector slides along the brace to it.
 */
export function HeroModules() {
  const [active, setActive] = useState(0);
  return (
    <div className="lg:flex lg:gap-5">
      <div className="relative z-10 -my-7 shrink-0 max-lg:hidden">
        <Brace className="brace-open-y h-full" />
        <span
          aria-hidden="true"
          style={{ transform: `translateY(${active * STEP}px)` }}
          className="connector-in absolute top-[66px] left-6 h-1.5 w-[52px] bg-teal transition-transform duration-500 ease-out-soft"
        >
          <span className="absolute -top-[5px] -right-1.5 size-4 rounded-full bg-teal ring-4 ring-white" />
          <span key={active} className="signal absolute top-0 left-0 h-1.5 w-4 rounded-full bg-white" />
        </span>
      </div>
      <Brace direction="down" className="brace-open-x mb-5 lg:hidden" />
      <ul className="grid flex-1 gap-2.5">
        {modules.map((m, i) => {
          const open = i === active;
          return (
            <li key={m.href} className="rise-in" style={{ "--delay": `${200 + i * 70}ms` } as React.CSSProperties}>
              <Link
                href={m.href}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group block rounded-xl border px-5 py-4 transition-colors duration-300",
                  open ? "border-navy bg-navy text-white" : "bg-white",
                )}
              >
                <span className="flex items-center justify-between gap-4">
                  <span>
                    <span className="block font-heading text-lg leading-snug font-semibold tracking-tight">
                      {m.title}
                    </span>
                    <span className={cn("block text-[0.9375rem]", open ? "text-white/70" : "text-muted-foreground")}>
                      {m.text}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 shrink-0 text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <div
                  aria-hidden="true"
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-out-soft",
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="mt-4 block h-24 text-[0.8125rem]">{m.visual}</div>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
