import { Mail, MapPin, Phone } from "lucide-react";
import { mapUrl, site } from "@/data/site";

const link = "flex h-9 items-center gap-2 transition-colors hover:text-white";

export function TopBar() {
  return (
    <section aria-label="Contact details" className="bg-navy text-[0.8125rem] text-white/75">
      <div className="shell flex items-center justify-between gap-6">
        <a href={mapUrl} target="_blank" rel="noreferrer" className={`${link} max-sm:hidden`}>
          <MapPin className="size-3.5 text-teal" aria-hidden="true" />
          {site.address.area}, {site.address.city}
          <span className="sr-only">(opens Google Maps in a new tab)</span>
        </a>
        <div className="flex items-center gap-6 max-sm:w-full max-sm:justify-between">
          <a href={`mailto:${site.email}`} className={link}>
            <Mail className="size-3.5 text-teal" aria-hidden="true" />
            {site.email}
          </a>
          {site.phone && (
            <a href={site.phone.href} className={link}>
              <Phone className="size-3.5 text-teal" aria-hidden="true" />
              <span className="max-sm:sr-only">{site.phone.display}</span>
              <span className="sm:hidden">Call now</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
