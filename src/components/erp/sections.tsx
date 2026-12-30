import { Check, Cloud, Server } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ArrowLink } from "@/components/ui/arrow-link";
import { contactHref } from "@/lib/enquiry";

const events = [
  ["Sales", "Order confirmed"],
  ["Stock", "Items reserved"],
  ["Purchasing", "Low item reordered"],
  ["Finance", "Invoice raised"],
  ["Management", "Report updated"],
];

/** One order, entered once, updating each department in turn. */
function OrderFlow() {
  return (
    <div
      role="img"
      aria-label="Illustration: one sales order updates sales, stock, purchasing, finance and management in turn"
    >
      <div className="flex items-center justify-between rounded-xl bg-teal px-5 py-4 text-navy sm:px-6">
        <span className="font-heading text-xl font-semibold tracking-tight">Order SO-1182</span>
        <span className="font-medium">Entered once</span>
      </div>
      <ol className="ml-8 pt-4">
        {events.map(([dept, what], i) => (
          <li
            key={dept}
            className="rise-in relative border-l-2 border-teal py-1.5 pl-8 first:before:absolute first:before:-top-4 first:before:-left-0.5 first:before:h-4 first:before:w-0.5 first:before:bg-teal last:border-transparent"
            style={{ "--delay": `${450 + i * 260}ms` } as React.CSSProperties}
          >
            {i === events.length - 1 && <span className="absolute top-0 -left-0.5 h-1/2 w-0.5 bg-teal" />}
            <span className="absolute top-1/2 left-0 h-0.5 w-8 bg-teal" />
            <span className="absolute top-1/2 -left-[7px] size-3 -translate-y-[5px] rounded-full bg-teal" />
            <span className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-navy-soft px-4 py-3.5 sm:px-5">
              <span>
                <span className="block text-sm text-white/65">{dept}</span>
                <span className="block font-medium">{what}</span>
              </span>
              <Check className="size-5 shrink-0 text-teal" />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ErpHero() {
  return (
    <section className="bg-navy text-white">
      <div className="shell pt-8 pb-24 lg:pb-32">
        <Breadcrumbs
          parent={{ label: "Solutions", href: "/solutions" }}
          current={{ label: "ERP Solutions", href: "/erp-solutions" }}
          className="text-white/70"
        />
        <div className="mt-12 grid grid-cols-1 items-center gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div>
            <h1 className="max-w-[11ch] text-display">One system for every department.</h1>
            <p className="mt-7 max-w-[50ch] text-lede text-white/75">
              Enter something once and everyone who needs it can see it. We plan, customise and support ERP systems that
              bring your departments onto one platform, in the cloud or on your own servers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ArrowLink href={contactHref("erp")} variant="inverse">
                Discuss an ERP project
              </ArrowLink>
            </div>
          </div>
          <OrderFlow />
        </div>
      </div>
    </section>
  );
}

const changes = [
  ["Each team keeps its own version of the numbers", "Everyone reads the same record"],
  ["Managers wait for someone to compile a report", "Real-time data sits in a single interface"],
  ["Staff copy details from one tool to another", "Routine steps happen automatically"],
  ["Problems surface after the month has closed", "Internal controls catch them as you work"],
];

export function BeforeAfter() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[17ch] text-section">What changes when you have an ERP.</h2>
        <p className="mt-5 max-w-[56ch] text-lede text-muted-foreground">
          Enterprise resource planning software joins the separate systems a company runs on. The difference shows in
          ordinary working days.
        </p>
      </Reveal>
      <div className="mt-12 lg:mt-16">
        <div
          className="hidden grid-cols-[minmax(0,5fr)_4rem_minmax(0,6fr)] pb-4 text-lg font-medium md:grid"
          aria-hidden="true"
        >
          <span className="text-muted-foreground">Separate tools</span>
          <span />
          <span className="text-primary">One platform</span>
        </div>
        <ul>
          {changes.map(([before, after]) => (
            <li key={after} className="border-t last:border-b">
              <Reveal className="grid items-center gap-y-3 py-6 md:grid-cols-[minmax(0,5fr)_4rem_minmax(0,6fr)] lg:py-8">
                <span className="text-lg text-muted-foreground">
                  <span className="sr-only">With separate tools: </span>
                  {before}
                </span>
                <span aria-hidden="true" className="flex items-center max-md:hidden">
                  <i className="h-0.5 w-7 bg-teal" />
                  <i className="size-2.5 rounded-full bg-teal" />
                </span>
                <span className="font-heading text-[clamp(1.375rem,1.15rem+0.9vw,1.875rem)] leading-tight font-semibold tracking-tight max-md:border-l-2 max-md:border-teal max-md:pl-4">
                  <span className="sr-only">With one platform: </span>
                  {after}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const hosting = [
  {
    icon: Cloud,
    title: "In the cloud",
    text: "A good fit when you want less to maintain and people who work from several places.",
    points: ["No servers to buy or house", "We provide updates as your ERP partner", "We help you compare providers"],
    style: "bg-mint",
  },
  {
    icon: Server,
    title: "On your own servers",
    text: "A good fit when you want the system and its data to stay on your premises.",
    points: [
      "You control the hardware and access",
      "Needs hardware, software and in-house expertise",
      "Installed and set up as part of the project",
    ],
    style: "bg-white ring-1 ring-border",
  },
];

export function Hosting() {
  return (
    <section className="bg-mist">
      <div className="shell py-24 lg:py-36">
        <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <h2 className="max-w-[14ch] text-section">Cloud or on‑premise. You decide.</h2>
          <p className="max-w-[42ch] text-lede text-muted-foreground">
            We work with both and compare them with you during planning, before anything is bought.
          </p>
        </Reveal>
        <div className="mt-12 grid lg:mt-16 lg:grid-cols-2">
          {hosting.map(({ icon: Icon, title, text, points, style }, i) => (
            <Reveal
              key={title}
              from={i ? "right" : "left"}
              className={`p-7 sm:p-12 ${style} ${i ? "max-lg:rounded-b-2xl lg:rounded-r-2xl" : "max-lg:rounded-t-2xl lg:rounded-l-2xl"}`}
            >
              <Icon className="size-10 text-primary" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-6 text-3xl tracking-tight">{title}</h3>
              <p className="mt-3 max-w-[42ch] text-lede text-navy/75">{text}</p>
              <ul className="mt-7 grid gap-3">
                {points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const stages = [
  ["Discover", "Document workflows, find inefficiencies, choose cloud or on-premise, assign roles."],
  ["Design", "Create efficient workflows and decide what the software must adapt to."],
  ["Develop", "Customise the software, integrate other systems and select the data to move."],
  ["Test", "Try finished modules early, then test the whole system together."],
  ["Deploy", "Go live in phases or in full, with your essential modules first."],
  ["Support", "Maintain, update and extend the system, and train new staff."],
];

/** Six stages as a staircase on wide screens and a plain list on small ones. */
export function Stages() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[16ch] text-section">Six steps up to a working system.</h2>
      </Reveal>
      <ol className="mt-12 max-lg:grid max-lg:gap-8 lg:mt-4 lg:flex lg:items-end">
        {stages.map(([title, text], i) => (
          <li key={title} className="min-w-0 lg:flex-1">
            <Reveal delay={i * 0.07}>
              <div className="max-lg:border-l-4 max-lg:border-teal max-lg:pl-5 lg:border-t-4 lg:border-teal lg:pt-5 lg:pr-4 lg:pl-4">
                <h3 className="text-2xl tracking-tight">
                  <span className="mr-2 text-primary tabular-nums">{i + 1}</span>
                  {title}
                </h3>
                <p className="mt-2 text-muted-foreground lg:min-h-36 lg:text-[0.9375rem]">{text}</p>
              </div>
              <div
                aria-hidden="true"
                className="bg-linear-to-b from-mint to-white max-lg:hidden"
                style={{ height: `${1 + i * 2.75}rem` }}
              />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export const erpFaqs: [string, string][] = [
  [
    "What is ERP software?",
    "ERP stands for enterprise resource planning. It is one platform that joins the systems your departments use, so people share the same information and managers can follow operations in real time.",
  ],
  [
    "Can it be changed to match how we work?",
    "Yes. Some workflows are better served by customising the software and others by adjusting the process. We look at both during the design stage.",
  ],
  [
    "What happens to our existing data?",
    "Data migration is part of the development stage. We work with you to select what should move across, so the new system starts with the records you need.",
  ],
  [
    "Do our staff get training?",
    "Yes. Training takes place around testing and launch, and support continues afterwards, including training for people who join later.",
  ],
];
