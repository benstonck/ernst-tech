import { ContactHero, Office, OtherStarts, WhatHappensNext } from "@/components/contact/sections";
import { absoluteUrl, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Email ERNST Technologies or visit us at Technohub 1, Dubai Silicon Oasis, to discuss an ERP system, web application, product demo or marketing project.",
  path: "/contact",
});

const contactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${site.name}`,
  url: absoluteUrl("/contact"),
  mainEntity: {
    "@type": "Organization",
    name: site.name,
    url: absoluteUrl(),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      ...(site.phone && { telephone: site.phone.display }),
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPage) }} />
      <ContactHero />
      <WhatHappensNext />
      <Office />
      <OtherStarts />
    </>
  );
}
