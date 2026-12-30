import { BulkResubmit } from "@/components/ernix/bulk-resubmit";
import { ClaimCheck } from "@/components/ernix/claim-check";
import { Workspace } from "@/components/ernix/workspace";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { MadeByErnst } from "@/components/products/frame";
import { ArrowLink } from "@/components/ui/arrow-link";

export function ErnixHero() {
  return (
    <section className="relative">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(100%-14rem)] bg-mint" />
      <div className="relative shell pt-8">
        <Breadcrumbs
          parent={{ label: "Products", href: "/products" }}
          current={{ label: "Ernix", href: "/products/ernix" }}
          className="text-navy/75"
        />
        <div className="mx-auto mt-12 flex max-w-4xl flex-col items-center text-center">
          <h1 className="max-w-[14ch] text-display">Ernix keeps every claim moving.</h1>
          <p className="mt-6 max-w-[56ch] text-lede text-navy/75">
            Revenue cycle software for healthcare providers. Authorisations, coding, claims, payments and resubmissions
            sit together in one platform.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ArrowLink href="#demo">Request a demo</ArrowLink>
          </div>
          <MadeByErnst className="mt-6 font-medium" />
        </div>
        <div className="rise-in mt-14 lg:mt-16" style={{ "--delay": "150ms" } as React.CSSProperties}>
          <Workspace />
        </div>
      </div>
    </section>
  );
}

/** The problem and the answer, set as one long statement. */
export function ErnixProblem() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[24ch] text-section">
          A claim passes through many hands. <span className="text-primary">Ernix shows whose turn it is.</span>
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-x-16 gap-y-8 lg:mt-16 lg:grid-cols-2">
        <Reveal className="border-t-2 border-navy pt-6">
          <h3 className="text-2xl tracking-tight">For billing teams</h3>
          <p className="mt-3 max-w-[50ch] text-lede text-muted-foreground">
            Work queues put the oldest claims first and give each one an owner. Rejections stay on the list until they
            are resolved, so nobody has to remember them.
          </p>
        </Reveal>
        <Reveal className="border-t-2 border-teal pt-6" delay={0.1}>
          <h3 className="text-2xl tracking-tight">For healthcare providers</h3>
          <p className="mt-3 max-w-[50ch] text-lede text-muted-foreground">
            You can see where each claim stands, from authorisation to payment, with less manual work in between. Your
            billing team stays in charge.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ErnixCheck() {
  return (
    <section className="bg-mist">
      <div className="shell grid grid-cols-1 items-center gap-x-20 gap-y-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-36">
        <Reveal>
          <h2 className="max-w-[13ch] text-section">Find the mistake before the insurer does.</h2>
          <p className="mt-6 max-w-[44ch] text-lede text-muted-foreground">
            Coding screens have validation built in, so problems show up while the claim is still in your facility. Try
            it on this sample claim.
          </p>
        </Reveal>
        <Reveal from="right">
          <ClaimCheck />
        </Reveal>
      </div>
    </section>
  );
}

export function ErnixDenials() {
  return (
    <section className="bg-navy text-white">
      <div className="shell grid grid-cols-1 items-center gap-x-20 gap-y-12 py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-36">
        <Reveal from="left" className="max-lg:order-2">
          <BulkResubmit />
        </Reveal>
        <Reveal>
          <h2 className="max-w-[12ch] text-section">Send rejected claims back in one go.</h2>
          <p className="mt-6 max-w-[42ch] text-lede text-white/75">
            Review the denial code, correct the issue, then resubmit claims one at a time or in bulk. Tick a few and
            try it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export const ernixFaqs: [string, string][] = [
  ["Who is Ernix for?", "Healthcare providers and billing teams who submit insurance claims."],
  ["Does it replace our billing team?", "No. It organises their work, checks claims and shows what needs attention."],
  ["Can it work with our current system?", "Tell us what you use today and we will review the options with you."],
];
