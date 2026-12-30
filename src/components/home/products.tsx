import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ErnixQueue } from "@/components/products/ernix-queue";
import { PayrollRun } from "@/components/products/payroll-run";
import { RemitIqOverview } from "@/components/products/remitiq-overview";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const products = [
  {
    name: "Ernix",
    title: "Keep every claim moving.",
    text: "Ernix gives healthcare billing teams one place to raise authorisations, check coding, submit claims and work through rejections, with the oldest items first.",
    href: "/products/ernix",
    visual: <ErnixQueue />,
    panel: "bg-mist",
    quiet: "text-muted-foreground",
    layout: "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
  },
  {
    name: "RemitIQ",
    title: "See where the money is.",
    text: "RemitIQ shows healthcare finance teams what was claimed, received, rejected and still outstanding, across one facility or several.",
    href: "/products/remitiq",
    visual: <RemitIqOverview />,
    panel: "bg-navy-soft text-white",
    quiet: "text-white/75",
    layout: "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]",
    flip: true,
  },
  {
    name: "HR, Payroll & Finance",
    title: "Close the month with less effort.",
    text: "Attendance, leave, overtime and deductions feed straight into payroll and payslips, beside your expenses, invoices and VAT reports.",
    href: "/products/hr-payroll-finance",
    visual: <PayrollRun />,
    panel: "bg-teal-deep text-white",
    quiet: "text-white",
    layout: "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]",
  },
];

/** Three full-width panels. On tall desktop screens each one slides over the last. */
export function Products() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[18ch] text-section">Three products, ready to see in a demo.</h2>
        <p className="mt-5 max-w-[52ch] text-lede text-muted-foreground">
          Our own software for healthcare billing, financial reporting and HR. The screens below are illustrations with
          sample data.
        </p>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16">
        {products.map((p) => (
          <article
            key={p.name}
            className={cn(
              "grid grid-cols-1 items-center gap-x-14 gap-y-10 rounded-2xl p-6 ring-1 ring-white sm:p-10 lg:min-h-[34rem] lg:p-14 lg:[@media(min-height:44rem)]:sticky lg:[@media(min-height:44rem)]:top-24",
              p.panel,
              p.layout,
            )}
          >
            <div className={cn(p.flip && "lg:order-2")}>
              <h3 className="text-[clamp(1.75rem,1.4rem+1.4vw,2.625rem)] leading-[1.1] tracking-tight">
                {p.name}
                <span className="mt-1 block opacity-75">{p.title}</span>
              </h3>
              <p className={`mt-5 max-w-[44ch] text-lede ${p.quiet}`}>{p.text}</p>
              <Button asChild size="lg" variant={p.panel === "bg-mist" ? "default" : "inverse"} className="group mt-8">
                <Link href={p.href}>
                  See {p.name}
                  <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            {p.visual}
          </article>
        ))}
      </div>
    </section>
  );
}
