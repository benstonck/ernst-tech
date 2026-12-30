/**
 * The one place for company details and outside services.
 *
 * Only confirmed information belongs here. Anything left as `null` or empty is
 * not shown anywhere on the site. README.md explains each setting.
 */
type Phone = { display: string; href: `tel:+${string}` };
type Social = { name: string; href: `https://${string}` };

export const site = {
  name: "ERNST Technologies",
  email: "sales@ernsttechnologies.ae",
  /**
   * The WordPress site shows five different numbers, so this waits for a confirmed one.
   * Setting it turns on every "Call now" link in the top bar, menu, footer and contact page.
   * Example: { display: "+971 4 000 0000", href: "tel:+97140000000" }
   */
  phone: null as Phone | null,
  /**
   * The WordPress icons had no working profile links. Confirmed ones appear in the footer and on the contact page.
   * Example: { name: "LinkedIn", href: "https://www.linkedin.com/company/your-page" }
   */
  social: [] as Social[],
  address: {
    street: "Technohub 1, Block B",
    area: "Dubai Silicon Oasis",
    city: "Dubai",
    country: "United Arab Emirates",
  },
  /**
   * Share link of the company's own Google Maps listing. While it is null,
   * links search for the address above, which may show nearby buildings too.
   */
  mapsListing: null as `https://${string}` | null,
} as const;

/* Google Maps */

const { street, area, city, country } = site.address;
const place = encodeURIComponent([street, area, city, country].join(", "));
export const mapUrl = site.mapsListing ?? `https://www.google.com/maps/search/?api=1&query=${place}`;
export const directionsUrl = site.mapsListing ?? `https://www.google.com/maps/dir/?api=1&destination=${place}`;
/** The map on the contact page. It loads only when a visitor asks for it. */
export const mapEmbedUrl = `https://maps.google.com/maps?q=${place}&t=m&z=16&output=embed&iwloc=near`;

/* Live domain: NEXT_PUBLIC_SITE_URL */

function readDomain() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return null;
  if (!URL.canParse(value) || !value.startsWith("https://")) {
    throw new Error(`NEXT_PUBLIC_SITE_URL must be a full address such as https://www.example.com. It is "${value}".`);
  }
  return new URL(value).origin;
}

/**
 * Null until the live domain is confirmed. Until then search engines are kept
 * out, and no page states an address for itself.
 */
export const siteUrl = readDomain();

/** Full address of a page, or undefined while there is no live domain. */
export const absoluteUrl = (path = "/") => (siteUrl ? new URL(path, siteUrl).toString() : undefined);

/* Enquiry form service: see lib/form-service.ts */

type FormService =
  | { type: "site" }
  | { type: "json"; endpoint: string }
  | { type: "emailjs"; serviceId: string; templateId: string; publicKey: string };

function readFormService(): FormService {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  if (endpoint) return { type: "json", endpoint };
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  if (serviceId && templateId && publicKey) return { type: "emailjs", serviceId, templateId, publicKey };
  return { type: "site" };
}

/**
 * By default the forms use the site's own mail route (app/api/enquiry), which
 * reads the SMTP settings on the server. Setting an outside service replaces it.
 */
export const formService = readFormService();
