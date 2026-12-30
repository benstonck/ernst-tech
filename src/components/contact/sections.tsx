import Link from "next/link";
import { ArrowRight, Mail, Navigation, Phone } from "lucide-react";
import { CopyEmail } from "@/components/contact/copy-email";
import { OfficeMap } from "@/components/contact/office-map";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import { directionsUrl, site } from "@/data/site";

export function ContactHero() {
  return (
    <section className="relative">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(100%-16rem)] bg-navy" />
      <div className="relative shell pt-8">
        <Breadcrumbs current={{ label: "Contact", href: "/contact" }} className="text-white/70" />
        <div className="mt-10 grid items-end gap-x-16 gap-y-8 text-white lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="max-w-[12ch] text-display">Tell us what you want to fix.</h1>
          <div>
            <p className="max-w-[44ch] text-lede text-white/75">
              A rough idea is enough. Choose a topic below and write a few lines, or use our direct details.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {site.phone && (
                <Button asChild size="lg">
                  <a href={site.phone.href}>
                    <Phone aria-hidden="true" /> Call now
                    <span className="sr-only">on {site.phone.display}</span>
                  </a>
                </Button>
              )}
              <Button asChild size="lg" variant="inverse">
                <a href={`mailto:${site.email}`}>
                  <Mail aria-hidden="true" /> Email us
                </a>
              </Button>
              <CopyEmail email={site.email} />
            </div>
            <p className="mt-4 text-white/75">{site.email}</p>
          </div>
        </div>
        <div
          data-contact-form=""
          className="mt-12 rounded-2xl bg-white shadow-[0_50px_100px_-50px_rgb(8_25_43/0.55)] ring-1 ring-navy/10 lg:mt-16"
        >
          <noscript>
            <p className="px-5 pt-6 font-medium sm:px-9 lg:px-12">
              This form needs JavaScript. You can reach us at {site.email} instead.
            </p>
          </noscript>
          <EnquiryForm picker />
        </div>
      </div>
    </section>
  );
}

const next = [
  ["You write to us", "Say what you use today and what gets in the way. No specification needed."],
  ["We reply by email", "If something is unclear, we will ask before suggesting anything."],
  ["We talk it through", "We go over the options with you, or arrange a demo if you asked about a product."],
];

export function WhatHappensNext() {
  return (
    <section className="shell grid grid-cols-1 gap-x-20 gap-y-10 py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-36">
      <Reveal>
        <h2 className="max-w-[10ch] text-section">What happens next</h2>
      </Reveal>
      <ol>
        {next.map(([title, text], i) => (
          <li key={title} className="border-t last:border-b">
            <Reveal
              delay={i * 0.08}
              className="grid gap-x-8 gap-y-1.5 py-7 sm:grid-cols-[3rem_minmax(0,5fr)_minmax(0,7fr)] sm:items-baseline lg:py-9"
            >
              <span aria-hidden="true" className="font-heading text-2xl font-semibold text-primary">
                {i + 1}
              </span>
              <h3 className="text-2xl tracking-tight lg:text-3xl">{title}</h3>
              <p className="text-lede text-muted-foreground">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Office() {
  const { address } = site;
  return (
    <section className="grid grid-cols-1 bg-mint lg:grid-cols-2">
      <div className="flex items-center px-[clamp(1.25rem,4vw,2.5rem)] py-20 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]">
        <Reveal>
          <h2 className="text-section">Our office</h2>
          <address className="mt-6 font-heading text-[clamp(1.375rem,1.1rem+1.2vw,2rem)] leading-snug font-semibold tracking-tight not-italic">
            {address.street}
            <br />
            {address.area}
            <br />
            {address.city}, {address.country}
          </address>
          <p className="mt-5 max-w-[40ch] text-lede text-navy/75">
            If you would like to meet in person, write first so we can agree a time.
          </p>
          <Button asChild size="lg" className="mt-7">
            <a href={directionsUrl} target="_blank" rel="noreferrer">
              <Navigation aria-hidden="true" /> Get directions
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </Button>
          {site.social.length > 0 && (
            <div className="mt-10 border-t border-navy/20 pt-6">
              <h3 className="text-xl">Follow us</h3>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                {site.social.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
                    >
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
      </div>
      <OfficeMap />
    </section>
  );
}

const demos = [
  ["Ernix", "Healthcare claims and billing", "/products/ernix#demo"],
  ["RemitIQ", "Healthcare financial analytics", "/products/remitiq#demo"],
  ["HR, Payroll & Finance", "People, pay and company finances", "/products/hr-payroll-finance#demo"],
];

export function OtherStarts() {
  return (
    <section className="shell grid grid-cols-1 gap-x-20 gap-y-16 py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-36">
      <Reveal>
        <h2 className="max-w-[14ch] text-section">Here to see a product?</h2>
        <ul className="mt-9 border-t">
          {demos.map(([name, text, href]) => (
            <li key={name} className="border-b">
              <Link href={href} className="group flex items-center justify-between gap-6 py-5">
                <span>
                  <span className="block font-heading text-2xl font-semibold tracking-tight">{name}</span>
                  <span className="block text-muted-foreground">{text}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 font-medium text-primary">
                  <span className="max-sm:sr-only">Request a demo</span>
                  <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={0.1} className="self-end rounded-2xl bg-mist p-7 sm:p-10">
        <h2 className="max-w-[14ch] text-3xl tracking-tight">Not sure what you need yet?</h2>
        <p className="mt-3 mb-7 max-w-[38ch] text-lede text-muted-foreground">
          Pick the problem that sounds like yours and we will suggest where to start.
        </p>
        <ArrowLink href="/solutions" variant="outline">
          Find a solution
        </ArrowLink>
      </Reveal>
    </section>
  );
}
