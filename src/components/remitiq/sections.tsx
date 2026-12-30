import { BellRing, Mail } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { MadeByErnst } from "@/components/products/frame";
import { Ageing } from "@/components/remitiq/ageing";
import { DenialExplorer } from "@/components/remitiq/denials";
import { MoneyFlow } from "@/components/remitiq/money-flow";
import { ArrowLink } from "@/components/ui/arrow-link";
import { cn } from "@/lib/utils";

export function RemitIqHero() {
  return (
    <section className="bg-navy text-white">
      <div className="shell pt-8 pb-20 lg:pb-28">
        <Breadcrumbs
          parent={{ label: "Products", href: "/products" }}
          current={{ label: "RemitIQ", href: "/products/remitiq" }}
          className="text-white/70"
        />
        <div className="mt-10 grid items-end gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="max-w-[12ch] text-display">RemitIQ shows where the money went.</h1>
          <div>
            <p className="max-w-[46ch] text-lede text-white/75">
              Financial analytics for healthcare finance teams. Follow what was claimed, received, rejected and still
              owed, for one facility or several.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ArrowLink href="#demo" variant="inverse">
                Request a demo
              </ArrowLink>
              <MadeByErnst className="font-medium" />
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-white/15 pt-10 lg:mt-20">
          <MoneyFlow />
          <p className="mt-5 text-white/70">Illustration with sample data.</p>
        </div>
      </div>
    </section>
  );
}

export function WhyRejected() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-2">
        <h2 className="max-w-[12ch] text-title">Why was it rejected?</h2>
        <p className="max-w-[48ch] text-lede text-muted-foreground">
          A rejection rate alone does not tell you what to change. RemitIQ breaks denials down by code, payer and
          clinician, so you can see the reason behind the number.
        </p>
      </Reveal>
      <Reveal className="mt-12 lg:mt-16">
        <DenialExplorer />
      </Reveal>
    </section>
  );
}

const payments = [
  { ref: "REM-552", claim: "CLM-2098", amount: "AED 1,240" },
  { ref: "REM-551", claim: "CLM-2095", amount: "AED 380" },
  { ref: "REM-550", claim: null, amount: "AED 2,150" },
  { ref: "REM-549", claim: "CLM-2088", amount: "AED 615" },
];

export function Unmatched() {
  return (
    <section className="bg-mint">
      <div className="shell grid grid-cols-1 items-center gap-x-20 gap-y-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-36">
        <Reveal>
          <h2 className="max-w-[11ch] text-title">Which payment has no claim?</h2>
          <p className="mt-6 max-w-[42ch] text-lede text-navy/75">
            RemitIQ picks out remittances that do not match a submitted claim, so discrepancies are found sooner.
          </p>
        </Reveal>
        <div>
          <div className="grid grid-cols-[1fr_2.5rem_1fr] pb-3 font-medium text-navy/75 sm:grid-cols-[1fr_7rem_1fr]">
            <span>Payment received</span>
            <span />
            <span>Submitted claim</span>
          </div>
          <ul className="grid gap-3">
            {payments.map((p, i) => (
              <li key={p.ref}>
                <Reveal delay={i * 0.12} className="grid grid-cols-[1fr_2.5rem_1fr] items-center sm:grid-cols-[1fr_7rem_1fr]">
                  <span className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 rounded-xl bg-white px-4 py-2.5 tabular-nums sm:px-5">
                    <span className="font-medium">{p.ref}</span>
                    <span className="text-muted-foreground">{p.amount}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative border-t-2",
                      p.claim ? "border-primary" : "mr-3 border-dashed border-[#a5660b] sm:mr-8",
                    )}
                  />
                  <span
                    className={cn(
                      "flex min-h-16 items-center rounded-xl px-4 font-medium tabular-nums sm:px-5",
                      p.claim ? "bg-white" : "border-2 border-dashed border-[#a5660b]",
                    )}
                  >
                    {p.claim ?? "No matching claim"}
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-navy/75">Illustration with sample data.</p>
        </div>
      </div>
    </section>
  );
}

export function WhatIsOverdue() {
  return (
    <section className="bg-navy text-white">
      <div className="shell py-24 lg:py-36">
        <Reveal className="mb-12 max-w-3xl lg:mb-16">
          <h2 className="text-title">What is overdue, and who owes it?</h2>
          <p className="mt-5 max-w-[52ch] text-lede text-white/75">
            Outstanding balances are grouped by age, so your team can chase the oldest ones first. Choose a column to
            see the payers behind it.
          </p>
        </Reveal>
        <Ageing />
        <p className="mt-8 text-white/70">Illustration with sample data.</p>
      </div>
    </section>
  );
}

const services = ["Consultation", "Lab tests", "Procedures"];
const paid: [string, number[]][] = [
  ["Payer A", [92, 84, 71]],
  ["Payer B", [81, 76, 58]],
  ["Payer C", [77, 63, 44]],
];

export function WhoPaysWell() {
  return (
    <section className="shell py-24 lg:py-36">
      <div className="grid grid-cols-1 items-start gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal from="left" className="max-lg:order-2">
          <table className="w-full table-fixed border-separate border-spacing-1 text-left">
            <caption className="caption-bottom pt-4 text-left text-muted-foreground">
              Share of claimed value paid. Illustration with sample data.
            </caption>
            <thead>
              <tr className="align-bottom max-sm:text-sm">
                <td className="w-[22%]" />
                {services.map((s) => (
                  <th key={s} scope="col" className="pb-2 font-medium text-muted-foreground">
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paid.map(([payer, row]) => (
                <tr key={payer}>
                  <th scope="row" className="font-medium">
                    {payer}
                  </th>
                  {row.map((v, i) => (
                    <td
                      key={i}
                      className="h-20 rounded-md px-3 align-bottom font-heading text-xl font-semibold sm:h-28 sm:px-4 sm:text-3xl"
                      style={{ background: `color-mix(in oklab, #00a79f ${(v - 35) * 1.6}%, #eef6f6)` }}
                    >
                      <span className="block pb-3">{v}%</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <Reveal>
          <h2 className="max-w-[11ch] text-title">Where do we get paid best?</h2>
          <p className="mt-6 max-w-[42ch] text-lede text-muted-foreground">
            Compare payers, clinicians and services side by side. Trends that hide in separate reports become easier to
            spot.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const summary = [
  ["Received", "AED 680k"],
  ["Pending", "AED 210k"],
  ["Rejected", "AED 110k"],
];

export function Reports() {
  return (
    <section className="overflow-hidden bg-mist">
      <div className="shell grid grid-cols-1 items-center gap-x-20 gap-y-14 py-24 lg:grid-cols-2 lg:py-32">
        <Reveal>
          <h2 className="max-w-[14ch] text-title">Can someone just tell me?</h2>
          <p className="mt-6 max-w-[44ch] text-lede text-muted-foreground">
            Yes. Generate a financial report when you need one, schedule email summaries, and get an alert when
            something important changes.
          </p>
        </Reveal>
        <div
          role="img"
          aria-label="Illustration of a scheduled email summary with sample totals, and an alert about one unmatched payment"
          className="relative pb-20 sm:pr-16"
        >
          <Reveal from="right" className="rounded-2xl bg-white p-6 shadow-[0_40px_80px_-50px_rgb(8_25_43/0.5)] ring-1 ring-border sm:p-8">
            <p className="flex items-center gap-3 font-medium">
              <Mail className="size-5 text-primary" /> Your scheduled summary
            </p>
            <div className="mt-5 grid border-t">
              {summary.map(([label, value]) => (
                <p key={label} className="flex justify-between border-b py-3.5">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium tabular-nums">{value}</span>
                </p>
              ))}
            </div>
            <p className="mt-4 pb-8 text-sm text-muted-foreground">Illustration, sample data</p>
          </Reveal>
          <Reveal
            delay={0.25}
            className="absolute right-0 bottom-0 left-8 flex items-center gap-4 rounded-xl bg-navy p-5 text-white sm:left-auto sm:w-80"
          >
            <BellRing className="size-7 shrink-0 text-amber" strokeWidth={1.75} />
            <p>
              <span className="block font-medium">One payment has no claim</span>
              <span className="block text-white/70 tabular-nums">REM-550, AED 2,150</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export const remitIqFaqs: [string, string][] = [
  [
    "What can we track using RemitIQ?",
    "Submitted claims, received payments, rejected claims, pending amounts and unmatched remittances, so your team understands where revenue stands.",
  ],
  [
    "Does RemitIQ support multiple healthcare facilities?",
    "Yes. You can view each facility individually and monitor its claims, payments and outstanding amounts.",
  ],
  [
    "Can we generate financial reports and track outstanding claims?",
    "Yes. RemitIQ helps you analyse denials, monitor ageing claims, track collections and access reports and alerts.",
  ],
];
