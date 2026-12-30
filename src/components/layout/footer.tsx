import { cacheLife } from "next/cache";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { company, products, solutions } from "@/data/navigation";
import { mapUrl, site } from "@/data/site";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-base text-white">{title}</h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex min-h-9 items-center transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const contact = "flex items-start gap-3 py-1.5 transition-colors hover:text-teal";

export async function Footer() {
  const { address } = site;
  return (
    <footer className="border-t border-white/12 bg-navy text-[0.9375rem] text-white/70">
      <div className="shell grid grid-cols-2 gap-x-8 gap-y-12 py-16 lg:grid-cols-[1.7fr_1fr_1.15fr_1fr] lg:py-20">
        <div className="max-lg:col-span-2">
          <Logo tone="light" className="h-14" />
          <p className="mt-5 max-w-[36ch] leading-relaxed">
            ERP systems, web applications and healthcare software, built in Dubai.
          </p>
          <div className="mt-5 text-base text-white">
            {site.phone && (
              <a href={site.phone.href} className={contact}>
                <Phone className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" /> {site.phone.display}
              </a>
            )}
            <a href={`mailto:${site.email}`} className={contact}>
              <Mail className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" /> {site.email}
            </a>
            <a href={mapUrl} target="_blank" rel="noreferrer" className={contact}>
              <MapPin className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
              <address className="not-italic">
                {address.street}, {address.area}
                <br />
                {address.city}, {address.country}
              </address>
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </div>
          {site.social.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-5">
              {site.social.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center hover:text-white">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Column title="Solutions" links={[...solutions.links, solutions.overview]} />
        <Column title="Products" links={[...products.links, products.overview]} />
        <Column title="Company" links={company} />
      </div>
      <div className="border-t border-white/12">
        <p className="shell py-6 text-sm">
          © {await currentYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
