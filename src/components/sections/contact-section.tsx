import { Mail, MapPin, Phone } from "lucide-react";
import { Brace } from "@/components/brand/brace";
import { DeferredEnquiryForm } from "@/components/forms/deferred-enquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { mapUrl, site } from "@/data/site";
import type { Interest } from "@/lib/enquiry";

const row = "flex min-h-11 items-center gap-3 text-lg text-white transition-colors hover:text-teal";

/** Enquiry section shown at the end of every page, with the page's topic already chosen. */
export function ContactSection({
  title = "Tell us what your systems should do.",
  text = "Describe the problem in your own words. We will talk through the options with you.",
  interest,
  demo,
}: {
  title?: string;
  text?: string;
  interest?: Interest;
  /** Words the form as a demo request, for product pages. */
  demo?: boolean;
}) {
  return (
    <section id={demo ? "demo" : undefined} className="bg-navy text-white">
      <div className="shell grid items-center gap-y-6 py-20 lg:grid-cols-[minmax(0,1fr)_3.5rem_minmax(0,36rem)] lg:gap-x-6 lg:py-28">
        <Reveal from="left">
          <h2 className="max-w-[13ch] text-title">{title}</h2>
          <p className="mt-5 max-w-[42ch] text-lede text-white/70">{text}</p>
          <div className="mt-8 grid justify-items-start gap-1">
            {site.phone && (
              <a href={site.phone.href} className={row}>
                <Phone className="size-5 shrink-0 text-teal" aria-hidden="true" /> Call {site.phone.display}
              </a>
            )}
            <a href={`mailto:${site.email}`} className={row}>
              <Mail className="size-5 shrink-0 text-teal" aria-hidden="true" /> {site.email}
            </a>
            <a href={mapUrl} target="_blank" rel="noreferrer" className={row}>
              <MapPin className="size-5 shrink-0 text-teal" aria-hidden="true" />
              {site.address.area}, {site.address.city}
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </div>
        </Reveal>
        <Brace className="self-stretch max-lg:hidden" />
        <Brace direction="down" className="lg:hidden" />
        <div className="rounded-2xl bg-white p-5 text-foreground sm:p-8">
          <DeferredEnquiryForm interest={interest} demo={demo} />
        </div>
      </div>
    </section>
  );
}
