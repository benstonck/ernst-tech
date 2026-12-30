import { ErnixCheck, ErnixDenials, ErnixHero, ErnixProblem, ernixFaqs } from "@/components/ernix/sections";
import { OtherProducts, ProductData } from "@/components/products/frame";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { pageMetadata } from "@/lib/seo";

const description =
  "Ernix brings prior authorisation, medical coding, claim submission, remittance, denials and resubmission into one platform for healthcare billing teams.";

export const metadata = pageMetadata({
  title: "Ernix: Healthcare Revenue Cycle Management",
  description,
  path: "/products/ernix",
});

export default function ErnixPage() {
  return (
    <>
      <ProductData name="Ernix" description={description} path="/products/ernix" />
      <ErnixHero />
      <ErnixProblem />
      <ErnixCheck />
      <ErnixDenials />
      <FaqSection title="Your Ernix questions, answered." items={ernixFaqs} />
      <OtherProducts current="Ernix" />
      <ContactSection
        demo
        interest="Ernix"
        title="See Ernix with your billing workflow."
        text="Tell us how claims move through your team today, and which step slows them down. We will show you how Ernix handles it."
      />
    </>
  );
}
