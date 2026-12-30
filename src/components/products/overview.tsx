import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { LeavePhone } from "@/components/hr/leave-phone";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ErnixQueue } from "@/components/products/ernix-queue";
import { PayrollRun } from "@/components/products/payroll-run";
import { RemitIqOverview } from "@/components/products/remitiq-overview";
import { ProductStage } from "@/components/products/stage";
import { MoneyFlow } from "@/components/remitiq/money-flow";
import { ArrowLink } from "@/components/ui/arrow-link";

export function ProductsHero() {
  return (
    <section className="overflow-hidden bg-navy text-white">
      <div className="shell pt-8 pb-24 lg:pb-32">
        <Breadcrumbs current={{ label: "Products", href: "/products" }} className="text-white/70" />
        <div className="mx-auto mt-10 max-w-4xl text-center lg:mt-14">
          <h1 className="mx-auto max-w-[16ch] text-display">Our own software, made to take work off your team.</h1>
          <p className="mx-auto mt-6 max-w-[54ch] text-lede text-white/75">
            ERNST Technologies makes three products: two for healthcare revenue, and one for people, pay and finance.
          </p>
        </div>
        <div className="mt-12 lg:mt-16">
          <ProductStage
            screens={[<ErnixQueue key="e" />, <RemitIqOverview key="r" />, <PayrollRun key="p" />]}
          />
        </div>
        <p className="mt-10 text-center text-white/70">The screens on this page are illustrations with sample data.</p>
      </div>
    </section>
  );
}

const name = "text-[clamp(3.25rem,1.5rem+8vw,8.5rem)] leading-[0.92] tracking-[-0.045em]";

const ticket = ["Authorised", "Coded", "Submitted", "Paid"];

/** Ernix: the name at full size, with one claim travelling underneath it. */
export function ErnixBand() {
  return (
    <section className="bg-mint">
      <div className="shell py-24 lg:py-36">
        <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal from="left">
            <h2 className={name}>Ernix</h2>
          </Reveal>
          <Reveal>
            <p className="max-w-[24ch] font-heading text-3xl leading-tight font-semibold tracking-tight">
              For billing teams with claims to get paid.
            </p>
            <p className="mt-4 max-w-[46ch] text-lede text-navy/75">
              Claims stall when nobody can see who has them. Ernix keeps every stage in one platform, checks claims
              before they leave and tracks rejections until they are resolved.
            </p>
          </Reveal>
        </div>
        <ol className="mt-16 grid gap-3 sm:grid-cols-4 lg:mt-24">
          {ticket.map((t, i) => (
            <li key={t}>
              <Reveal
                delay={i * 0.18}
                className={`flex items-center gap-4 rounded-xl px-6 py-6 sm:justify-between font-heading text-xl font-semibold tracking-tight sm:h-40 sm:flex-col sm:items-start ${i === 3 ? "bg-primary text-white" : "bg-white"}`}
              >
                <Check className={`size-7 ${i === 3 ? "text-white" : "text-teal"}`} aria-hidden="true" />
                {t}
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <ArrowLink href="/products/ernix">Explore Ernix</ArrowLink>
        </div>
      </div>
    </section>
  );
}

/** RemitIQ: the chart leads and the words follow. */
export function RemitIqBand() {
  return (
    <section className="bg-navy text-white">
      <div className="shell py-24 lg:py-36">
        <MoneyFlow filter={false} />
        <div className="mt-14 grid items-start gap-x-16 gap-y-8 lg:mt-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal from="left">
            <h2 className={name}>RemitIQ</h2>
          </Reveal>
          <Reveal>
            <p className="max-w-[24ch] font-heading text-3xl leading-tight font-semibold tracking-tight">
              For finance teams asking where the money is.
            </p>
            <p className="mt-4 mb-8 max-w-[46ch] text-lede text-white/75">
              Totals do not explain a shortfall. RemitIQ shows denial reasons, unmatched payments and overdue balances,
              so you know what to follow up.
            </p>
            <ArrowLink href="/products/remitiq" variant="inverse">
              Explore RemitIQ
            </ArrowLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const hrPoints = ["Payroll and payslips", "Staff self-service", "Accounting and VAT reports"];

/** HR, Payroll & Finance: the phone every employee would hold. */
export function HrBand() {
  return (
    <section className="overflow-hidden bg-teal-deep text-white">
      <div className="shell grid grid-cols-1 items-center gap-x-16 gap-y-16 py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-28">
        <div>
          <Reveal from="left">
            <h2 className="text-[clamp(2.75rem,1.5rem+5.4vw,6.5rem)] leading-[0.95] tracking-[-0.045em]">
              HR, Payroll <span className="block">&amp; Finance</span>
            </h2>
          </Reveal>
          <Reveal>
            <p className="mt-9 max-w-[26ch] font-heading text-3xl leading-tight font-semibold tracking-tight">
              For companies that want one record per person.
            </p>
            <p className="mt-4 max-w-[48ch] text-lede">
              Attendance, leave and pay often sit in separate files. This platform joins them up, for the HR team and
              for the staff who use it on a phone.
            </p>
            <ul className="mt-7 mb-9 grid gap-3">
              {hrPoints.map((p) => (
                <li key={p} className="flex gap-3 text-lg">
                  <Check className="mt-0.5 size-6 shrink-0 text-amber" aria-hidden="true" /> {p}
                </li>
              ))}
            </ul>
            <ArrowLink href="/products/hr-payroll-finance" variant="inverse">
              Explore HR, Payroll & Finance
            </ArrowLink>
          </Reveal>
        </div>
        <Reveal from="right">
          <LeavePhone />
        </Reveal>
      </div>
    </section>
  );
}

const roles = [
  ["submit insurance claims", "Ernix", "/products/ernix"],
  ["follow up unpaid balances", "RemitIQ", "/products/remitiq"],
  ["run payroll every month", "HR, Payroll & Finance", "/products/hr-payroll-finance"],
  ["report on several facilities", "RemitIQ", "/products/remitiq"],
  ["approve leave and overtime", "HR, Payroll & Finance", "/products/hr-payroll-finance"],
];

export function WhoItIsFor() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[16ch] text-section">Start from what your team does.</h2>
      </Reveal>
      <ul className="mt-12 border-t lg:mt-16">
        {roles.map(([job, product, href]) => (
          <li key={job} className="border-b">
            <Link
              href={href}
              className="group grid items-center gap-x-8 gap-y-1 py-6 transition-colors hover:bg-mist md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-8"
            >
              <span className="font-heading text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] leading-tight font-semibold tracking-tight">
                <span className="text-muted-foreground">We</span> {job}
              </span>
              <span className="flex items-center justify-between gap-4 text-lg font-medium text-primary md:pr-4">
                {product}
                <ArrowRight
                  className="size-6 shrink-0 transition-transform group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
