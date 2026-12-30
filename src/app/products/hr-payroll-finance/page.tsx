import { Control, Finance, HrHero, SelfService, WorkingLife, hrFaqs } from "@/components/hr/sections";
import { OtherProducts, ProductData } from "@/components/products/frame";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { pageMetadata } from "@/lib/seo";

const description =
  "Manage employee records, attendance, leave, monthly payroll, payslips, expenses, invoices and VAT reports in one platform from ERNST Technologies.";

export const metadata = pageMetadata({
  title: "HR, Payroll & Finance Software",
  description,
  path: "/products/hr-payroll-finance",
});

export default function HrPayrollFinancePage() {
  return (
    <>
      <ProductData name="HR, Payroll & Finance" description={description} path="/products/hr-payroll-finance" />
      <HrHero />
      <WorkingLife />
      <SelfService />
      <Finance />
      <Control />
      <FaqSection title="Questions from HR teams." items={hrFaqs} />
      <OtherProducts current="HR, Payroll & Finance" />
      <ContactSection
        demo
        interest="HR, Payroll & Finance"
        title="See your next payroll run."
        text="Tell us how many people you pay and how attendance reaches payroll today. We will arrange a demo that fits."
      />
    </>
  );
}
