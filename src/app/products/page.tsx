import { ErnixBand, HrBand, ProductsHero, RemitIqBand, WhoItIsFor } from "@/components/products/overview";
import { ContactSection } from "@/components/sections/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Products",
  description:
    "See the three ERNST products: Ernix for healthcare claims, RemitIQ for healthcare financial analytics, and HR, Payroll & Finance for company operations.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <ProductsHero />
      <ErnixBand />
      <RemitIqBand />
      <HrBand />
      <WhoItIsFor />
      <ContactSection
        demo
        title="Which one would you like to see?"
        text="Choose a product and tell us a little about your team. We will arrange a demo with you."
      />
    </>
  );
}
