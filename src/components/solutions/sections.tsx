import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { Finder } from "@/components/solutions/finder";
import { ArrowLink } from "@/components/ui/arrow-link";
import { contactHref } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

export function SolutionsHero() {
  return (
    <section className="relative">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(100%-9rem)] bg-mint" />
      <div className="relative shell pt-8">
        <Breadcrumbs current={{ label: "Solutions", href: "/solutions" }} className="text-navy/75" />
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h1 className="max-w-[14ch] text-title">Choose the system your business needs next.</h1>
          <p className="max-w-[42ch] text-lede text-navy/75">
            Start with the problem. Tell us where you are today and we will point you to the right place.
          </p>
        </div>
        <div className="mt-12 lg:mt-16">
          <Finder />
        </div>
      </div>
    </section>
  );
}

function ErpFigure() {
  const rows = [
    ["Finance", 72],
    ["Sales", 54],
    ["Stock", 88],
    ["People", 63],
  ] as const;
  return (
    <div className="grid grid-cols-2 gap-3" aria-hidden="true">
      {rows.map(([name, w]) => (
        <div key={name} className="rounded-xl border border-white/15 bg-navy-soft p-4">
          <p className="text-sm font-medium">{name}</p>
          <div className="mt-6 h-1.5 rounded-full bg-white/15">
            <div className="h-full rounded-full bg-teal" style={{ width: `${w}%` }} />
          </div>
        </div>
      ))}
      <div className="col-span-2 h-2.5 rounded-full bg-teal" />
    </div>
  );
}

function WebFigure() {
  return (
    <div className="relative h-44" aria-hidden="true">
      <div className="absolute inset-y-0 right-10 left-0 overflow-hidden rounded-lg border border-navy/80 bg-white">
        <div className="h-5 border-b" />
        <div className="grid grid-cols-2 gap-4 p-4">
          <div className="space-y-2.5">
            <div className="h-3 rounded-full bg-navy/80" />
            <div className="h-3 w-2/3 rounded-full bg-navy/80" />
            <div className="mt-5 h-6 w-1/2 rounded-md bg-primary" />
          </div>
          <div className="h-24 rounded-md bg-mint" />
        </div>
      </div>
      <div className="absolute right-0 bottom-0 flex h-36 w-20 flex-col gap-2 rounded-xl border-4 border-navy bg-white p-2">
        <div className="h-12 rounded-md bg-mint" />
        <div className="h-2 rounded-full bg-navy/70" />
        <div className="h-2 w-2/3 rounded-full bg-navy/20" />
        <div className="mt-auto h-4 rounded-sm bg-primary" />
      </div>
    </div>
  );
}

function ClaimFigure() {
  return (
    <div className="grid gap-2.5 text-sm text-navy" aria-hidden="true">
      {[
        ["Authorised", "bg-teal"],
        ["Coding checked", "bg-teal"],
        ["Waiting for payment", "bg-amber"],
      ].map(([label, dot], i) => (
        <div
          key={label}
          className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 font-medium"
          style={{ marginLeft: `${i * 9}%`, marginRight: `${(2 - i) * 9}%` }}
        >
          <i className={cn("size-2.5 rounded-full", dot)} /> {label}
        </div>
      ))}
    </div>
  );
}

const tile = "group flex flex-col justify-between gap-10 rounded-2xl p-7 sm:p-10";
const heading =
  "flex items-start justify-between gap-4 text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] leading-[1.1] tracking-tight";
const arrow =
  "mt-1 size-6 shrink-0 text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

export function SolutionTiles() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[20ch] text-section">Three areas, one team to talk to.</h2>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <Reveal className="grid lg:row-span-2">
          <Link href="/erp-solutions" className={cn(tile, "bg-navy text-white lg:p-14")}>
            <span>
              <h3 className={heading}>
                ERP Solutions <ArrowUpRight className={arrow} aria-hidden="true" />
              </h3>
              <span className="mt-4 block max-w-[44ch] text-lede text-white/70">
                One platform for every department, planned with you, customised to your workflows and supported after it
                goes live.
              </span>
            </span>
            <ErpFigure />
          </Link>
        </Reveal>
        <Reveal className="grid" delay={0.08}>
          <Link href="/web-development" className={cn(tile, "bg-mist")}>
            <span>
              <h3 className={heading}>
                Web Development <ArrowUpRight className={arrow} aria-hidden="true" />
              </h3>
              <span className="mt-3 block max-w-[44ch] text-muted-foreground">
                Websites, web applications, online stores and mobile apps for your customers and your staff.
              </span>
            </span>
            <WebFigure />
          </Link>
        </Reveal>
        <Reveal className="grid" delay={0.16}>
          <Link href="/healthcare-technology" className={cn(tile, "bg-mint")}>
            <span>
              <h3 className={heading}>
                Healthcare Technology <ArrowUpRight className={arrow} aria-hidden="true" />
              </h3>
              <span className="mt-3 block max-w-[44ch] text-navy/75">
                Software for providers and billing teams who need to know where every claim stands.
              </span>
            </span>
            <ClaimFigure />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const compare = [
  {
    name: "ERP Solutions",
    when: "Departments keep separate records and managers wait for reports.",
    covers: "Workflow design, customisation, integration, data migration, training and support.",
    first: "We look at how you work today and agree a plan, roles and timeline.",
  },
  {
    name: "Web Development",
    when: "Customers or staff need something they can use in a browser or on a phone.",
    covers: "Websites, web applications, e-commerce, WordPress, PHP and mobile apps.",
    first: "We talk about your brand, your competitors and what the site has to do.",
  },
  {
    name: "Healthcare Technology",
    when: "Claims are rejected, payments do not match or balances keep getting older.",
    covers: "Authorisations, coding checks, claim files, remittances, denials and reports.",
    first: "We show you Ernix or RemitIQ in a demo and review the system you use now.",
  },
];

export function Compare() {
  const rows = [
    ["Choose it when", "when"],
    ["What it covers", "covers"],
    ["How it starts", "first"],
  ] as const;
  return (
    <section className="bg-mist">
      <div className="shell py-24 lg:py-32">
        <Reveal>
          <h2 className="text-section">Compare the three.</h2>
        </Reveal>
        <table className="mt-10 w-full text-left max-lg:block lg:mt-14 lg:table-fixed">
          <thead className="max-lg:sr-only">
            <tr>
              <td className="w-[15%]" />
              {compare.map((c) => (
                <th key={c.name} scope="col" className="pr-10 pb-6 font-heading text-2xl font-semibold tracking-tight">
                  {c.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-lg:block">
            {rows.map(([label, key]) => (
              <tr key={key} className="border-t border-navy/15 max-lg:block max-lg:py-7">
                <th
                  scope="row"
                  className="py-7 pr-6 align-top font-medium text-primary max-lg:block max-lg:pt-0 max-lg:pb-4 max-lg:text-lg"
                >
                  {label}
                </th>
                {compare.map((c) => (
                  <td
                    key={c.name}
                    className="py-7 pr-10 align-top text-muted-foreground max-lg:block max-lg:py-2 max-lg:pr-0"
                  >
                    <span className="block font-medium text-navy lg:hidden" aria-hidden="true">
                      {c.name}
                    </span>
                    {c[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function Consulting() {
  return (
    <section className="shell py-24 lg:py-32">
      <Reveal className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <h2 className="max-w-[18ch] text-section">Need advice before you need software?</h2>
        <div>
          <p className="mb-7 max-w-[46ch] text-lede text-muted-foreground">
            IT consulting is part of what we do. Bring us the question you are stuck on, and we will help you decide
            what to build, what to keep and what to leave alone.
          </p>
          <ArrowLink href={contactHref("consulting")} variant="outline">
            Ask about IT consulting
          </ArrowLink>
        </div>
      </Reveal>
    </section>
  );
}
