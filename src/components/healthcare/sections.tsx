import Image from "next/image";
import { Check, CircleCheck } from "lucide-react";
import { ClaimCycle } from "@/components/healthcare/claim-cycle";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ErnixQueue } from "@/components/products/ernix-queue";
import { RemitIqOverview } from "@/components/products/remitiq-overview";
import { ArrowLink } from "@/components/ui/arrow-link";
import { contactHref } from "@/lib/enquiry";
import photo from "../../../public/images/clinic-desk.jpg";

export function HealthcareHero() {
  return (
    <section className="relative bg-mint lg:min-h-[42rem]">
      <div className="shell relative z-10 grid lg:min-h-[42rem] lg:grid-cols-2">
        <div className="flex flex-col pt-8 pb-14 lg:pr-10 lg:pb-20">
          <Breadcrumbs
            parent={{ label: "Solutions", href: "/solutions" }}
            current={{ label: "Healthcare Technology", href: "/healthcare-technology" }}
            className="text-navy/75"
          />
          <div className="my-auto pt-10">
            <h1 className="max-w-[10ch] text-display">Know where every claim stands.</h1>
            <p className="mt-6 max-w-[44ch] text-lede text-navy/75">
              Software for healthcare providers and billing teams, covering the route from authorisation to payment and
              the finances behind it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowLink href={contactHref("healthcare")}>Request a demo</ArrowLink>
              <ArrowLink href="/products" variant="outline">
                See our products
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
      <div className="relative h-80 sm:h-[28rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
        <Image
          src={photo}
          alt="Doctor in a white coat typing at a desk in a clinic office"
          fill
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-[70%_50%] lg:[clip-path:polygon(16%_0,100%_0,100%_100%,16%_100%,0_50%)]"
        />
        <div
          className="rise-in absolute bottom-6 left-5 flex items-center gap-3.5 rounded-xl bg-white py-3.5 pr-6 pl-4 shadow-[0_24px_50px_-20px_rgb(8_25_43/0.5)] lg:bottom-14 lg:left-[22%]"
          style={{ "--delay": "500ms" } as React.CSSProperties}
        >
          <CircleCheck className="size-8 text-teal" aria-hidden="true" />
          <p>
            <span className="block font-semibold">Claim checked</span>
            <span className="block text-sm text-muted-foreground">Ready to submit</span>
          </p>
        </div>
      </div>
    </section>
  );
}

const pains = [
  [
    "Claims come back rejected",
    "See the denial code and the reason, then correct and resubmit one claim or many at once.",
  ],
  ["Payments do not match", "Find remittances with no matching claim, and trace the difference sooner."],
  ["Balances keep getting older", "Sort outstanding claims by age and assign the oldest to someone on your team."],
];

export function Pains() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[18ch] text-section">Where revenue gets stuck, and what helps.</h2>
      </Reveal>
      <div className="mt-14 grid gap-y-12 lg:mt-20 lg:grid-cols-3">
        {pains.map(([title, text], i) => (
          <Reveal key={title} delay={i * 0.1} className="lg:border-l lg:px-9 lg:first:border-l-0 lg:first:pl-0">
            <h3 className="max-w-[14ch] text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] leading-[1.1] tracking-tight">
              {title}
            </h3>
            <p className="mt-4 max-w-[38ch] text-lede text-muted-foreground">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Cycle() {
  return (
    <section className="overflow-hidden bg-navy text-white">
      <div className="shell py-24 lg:py-36">
        <Reveal className="mb-14 text-center lg:mb-20">
          <h2 className="mx-auto max-w-[20ch] text-section">The whole revenue cycle, connected.</h2>
          <p className="mx-auto mt-5 max-w-[54ch] text-lede text-white/70">
            A claim that is rejected has to go round again. Keeping all six stages in one place means it does not get
            lost on the way.
          </p>
        </Reveal>
        <ClaimCycle />
      </div>
    </section>
  );
}

const products = [
  {
    team: "For billing teams",
    name: "Ernix",
    text: "Runs the daily work: authorisations, coding, submissions and resubmissions.",
    points: ["Validation before claims leave", "Work queues for each person", "Bulk resubmission"],
    href: "/products/ernix",
    visual: <ErnixQueue />,
  },
  {
    team: "For finance teams",
    name: "RemitIQ",
    text: "Explains the results: what was paid, what was rejected and what is still owed.",
    points: ["Denials by code, payer and clinician", "One facility or several", "Scheduled email summaries and alerts"],
    href: "/products/remitiq",
    visual: <RemitIqOverview />,
  },
];

export function ProductPair() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[18ch] text-section">Two products for two teams.</h2>
        <p className="mt-5 max-w-[54ch] text-lede text-muted-foreground">
          Billing and finance look at the same claims with different questions. The screens are illustrations with
          sample data.
        </p>
      </Reveal>
      <div className="mt-14 grid grid-cols-1 gap-x-16 gap-y-20 lg:mt-20 lg:grid-cols-2">
        {products.map((p, i) => (
          <Reveal key={p.name} className={i ? "lg:mt-28" : ""}>
            {p.visual}
            <h3 className="mt-9 text-3xl tracking-tight">
              {p.name} <span className="block text-xl text-primary">{p.team}</span>
            </h3>
            <p className="mt-3 max-w-[46ch] text-lede text-muted-foreground">{p.text}</p>
            <ul className="mt-5 mb-8 grid gap-2.5">
              {p.points.map((x) => (
                <li key={x} className="flex gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" /> {x}
                </li>
              ))}
            </ul>
            <ArrowLink href={p.href} variant="outline">
              See {p.name}
            </ArrowLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export const healthcareFaqs: [string, string][] = [
  [
    "Who is the software for?",
    "Healthcare providers and billing teams who submit insurance claims, and the finance teams who follow the payments.",
  ],
  [
    "Does Ernix replace our billing team?",
    "No. It organises their work, checks claims and shows what needs attention.",
  ],
  [
    "Can we use it across several facilities?",
    "RemitIQ lets you view each facility individually and follow its claims, payments and outstanding amounts.",
  ],
  ["Will it work with our current system?", "Tell us what you use today and we will review the options with you."],
];
