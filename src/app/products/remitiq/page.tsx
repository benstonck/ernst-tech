import { OtherProducts, ProductData } from "@/components/products/frame";
import {
  RemitIqHero,
  Reports,
  Unmatched,
  WhatIsOverdue,
  WhoPaysWell,
  WhyRejected,
  remitIqFaqs,
} from "@/components/remitiq/sections";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { pageMetadata } from "@/lib/seo";

const description =
  "RemitIQ shows healthcare finance teams what was claimed, received, rejected and still outstanding, with denial analysis, ageing, reports and alerts.";

export const metadata = pageMetadata({
  title: "RemitIQ: Healthcare Financial Analytics",
  description,
  path: "/products/remitiq",
});

export default function RemitIqPage() {
  return (
    <>
      <ProductData name="RemitIQ" description={description} path="/products/remitiq" />
      <RemitIqHero />
      <WhyRejected />
      <Unmatched />
      <WhatIsOverdue />
      <WhoPaysWell />
      <Reports />
      <FaqSection title="More about RemitIQ." items={remitIqFaqs} />
      <OtherProducts current="RemitIQ" />
      <ContactSection
        demo
        interest="RemitIQ"
        title="Bring us your hardest revenue question."
        text="Tell us what your finance team struggles to see today. We will arrange a demo of RemitIQ around it."
      />
    </>
  );
}
