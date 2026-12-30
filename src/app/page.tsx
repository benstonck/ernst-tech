import { ClaimJourney } from "@/components/home/claim-journey";
import { ErpScene } from "@/components/home/erp-scene";
import { Hero } from "@/components/home/hero";
import { Faq, Marketing } from "@/components/home/marketing-and-faq";
import { Problems } from "@/components/home/problems";
import { Process } from "@/components/home/process";
import { Products } from "@/components/home/products";
import { Software } from "@/components/home/software";
import { Statement } from "@/components/home/statement";
import { Why } from "@/components/home/why";
import { MotionProvider } from "@/components/motion/provider";
import { ContactSection } from "@/components/sections/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ERNST Technologies | ERP, Web and Healthcare Software in Dubai",
  description:
    "ERNST Technologies builds ERP systems, web and mobile applications, and healthcare revenue software for businesses, from its base in Dubai Silicon Oasis.",
  path: "/",
});

export default function HomePage() {
  return (
    <MotionProvider>
      <Hero />
      <Statement />
      <ErpScene />
      <Software />
      <ClaimJourney />
      <Products />
      <Process />
      <Why />
      <Problems />
      <Marketing />
      <Faq />
      <ContactSection />
    </MotionProvider>
  );
}
