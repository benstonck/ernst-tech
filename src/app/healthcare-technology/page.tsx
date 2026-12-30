import { HealthcareHero, Pains, Cycle, ProductPair, healthcareFaqs } from "@/components/healthcare/sections";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Healthcare Technology Solutions",
  description:
    "Software for healthcare providers and billing teams. Ernix manages claims from authorisation to payment and RemitIQ shows where revenue stands.",
  path: "/healthcare-technology",
});

export default function HealthcareTechnologyPage() {
  return (
    <>
      <HealthcareHero />
      <Pains />
      <Cycle />
      <ProductPair />
      <FaqSection title="Before you book a demo." items={healthcareFaqs} />
      <ContactSection
        interest="Healthcare technology"
        title="See it with your own workflow in mind."
        text="Tell us how your team handles claims today and we will arrange a demo of Ernix, RemitIQ or both."
      />
    </>
  );
}
