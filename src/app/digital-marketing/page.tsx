import {
  MarketingHero,
  SoftwareFirst,
  WhenTheyKnowYou,
  WhenTheyScroll,
  WhenTheySearch,
  marketingFaqs,
} from "@/components/marketing/sections";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { absoluteUrl, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Digital Marketing Services in Dubai",
  description:
    "SEO, social media, content, online advertising and email marketing from ERNST Technologies in Dubai, planned around the goals of your business.",
  path: "/digital-marketing",
});

const services = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital marketing",
  url: absoluteUrl("/digital-marketing"),
  provider: { "@type": "Organization", name: site.name, url: absoluteUrl() },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digital marketing services",
    itemListElement: [
      "Search engine optimisation",
      "Social media marketing",
      "Content marketing",
      "Online advertising",
      "Email marketing",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
};

export default function DigitalMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(services) }} />
      <MarketingHero />
      <WhenTheySearch />
      <WhenTheyScroll />
      <WhenTheyKnowYou />
      <SoftwareFirst />
      <FaqSection title="Marketing questions, answered." items={marketingFaqs} />
      <ContactSection
        interest="Digital marketing"
        title="Who do you want to reach?"
        text="Tell us about your customers and share a link to your website. We will talk through where to start."
      />
    </>
  );
}
