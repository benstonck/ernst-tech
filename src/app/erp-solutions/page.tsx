import { ErpHero, BeforeAfter, Hosting, Stages, erpFaqs } from "@/components/erp/sections";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ERP Solutions and Implementation",
  description:
    "Cloud and on-premise ERP from ERNST Technologies: planning, workflow design, customisation, data migration, testing, deployment and ongoing support.",
  path: "/erp-solutions",
});

export default function ErpSolutionsPage() {
  return (
    <>
      <ErpHero />
      <BeforeAfter />
      <Hosting />
      <Stages />
      <FaqSection title="ERP questions, answered." items={erpFaqs} />
      <ContactSection
        interest="ERP system"
        title="Plan your ERP with us."
        text="Tell us which departments and tools you want to bring together, and roughly how many people will use the system."
      />
    </>
  );
}
