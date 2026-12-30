"use client";

import { useState } from "react";
import { ArrowLink } from "@/components/ui/arrow-link";

const options = [
  {
    need: "Each department has its own tools",
    answer: "An ERP system",
    text: "Put finance, stock, sales and people on one platform, so everyone works from the same live information.",
    href: "/erp-solutions",
    action: "Explore ERP solutions",
  },
  {
    need: "A process that runs on spreadsheets",
    answer: "A custom web application",
    text: "Turn the process into a tool your staff can use in the browser, designed around the steps you already follow.",
    href: "/web-development",
    action: "Explore web development",
  },
  {
    need: "A website that needs replacing",
    answer: "A new website or online store",
    text: "Get a responsive site that suits your brand. You approve the design, then test it before it launches.",
    href: "/web-development",
    action: "Explore web development",
  },
  {
    need: "Insurance claims that are hard to track",
    answer: "Healthcare billing software",
    text: "Follow each claim from authorisation to payment with Ernix, and see the financial picture in RemitIQ.",
    href: "/healthcare-technology",
    action: "Explore healthcare technology",
  },
  {
    need: "Payroll that takes days each month",
    answer: "HR, Payroll & Finance",
    text: "Record attendance, leave and overtime in one place, then run payroll and payslips from the same data.",
    href: "/products/hr-payroll-finance",
    action: "See HR, Payroll & Finance",
  },
  {
    need: "I am not sure yet",
    answer: "Start with a conversation",
    text: "Tell us what is slowing you down. We will talk through the options with you before you choose anything.",
    href: "/contact",
    action: "Contact us",
  },
];

/** Visitors pick their situation and get one clear recommendation. */
export function Finder() {
  const [picked, setPicked] = useState(0);
  const result = options[picked];
  return (
    <div className="grid overflow-hidden rounded-2xl bg-white shadow-[0_40px_80px_-48px_rgb(8_25_43/0.5)] lg:grid-cols-2">
      <fieldset className="p-5 sm:p-9">
        <legend className="float-left mb-4 font-heading text-xl font-semibold tracking-tight">
          What are you working with today?
        </legend>
        <div className="clear-both grid gap-1.5">
          {options.map((o, i) => (
            <label
              key={o.need}
              className="flex min-h-12 cursor-pointer items-center gap-3.5 rounded-lg px-3.5 transition-colors hover:bg-mist has-checked:bg-mint has-focus-visible:outline-2 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name="situation"
                checked={i === picked}
                onChange={() => setPicked(i)}
                className="size-5 shrink-0 appearance-none rounded-full border-2 border-input bg-white transition-[border-width,border-color] duration-200 checked:border-[6px] checked:border-primary focus-visible:outline-none"
              />
              <span className="py-2 font-medium">{o.need}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div
        aria-live="polite"
        className="flex min-h-80 flex-col justify-center bg-navy p-7 text-white sm:p-12 lg:min-h-[29rem]"
      >
        <div key={picked} className="rise-in">
          <p className="text-white/70">We would suggest</p>
          <p className="mt-2 max-w-[14ch] font-heading text-[clamp(1.875rem,1.4rem+1.9vw,3rem)] leading-[1.08] font-semibold tracking-tight">
            {result.answer}
          </p>
          <p className="mt-5 mb-8 max-w-[42ch] text-lede text-white/75">{result.text}</p>
          <ArrowLink href={result.href} variant="inverse">
            {result.action}
          </ArrowLink>
        </div>
      </div>
    </div>
  );
}
