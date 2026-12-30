import { AboutHero, Overview, VisionMission, Capabilities, Values, WhyErnst } from "@/components/about/sections";
import { ContactSection } from "@/components/sections/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Meet ERNST Technologies, a Dubai company working in ERP, web development, IT consulting and digital marketing. Read our vision, mission and approach.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <Overview />
      <VisionMission />
      <Capabilities />
      <Values />
      <WhyErnst />
      <ContactSection
        title="Tell us what you want to improve."
        text="Whether you have a full brief or only a rough idea, we are happy to talk it through."
      />
    </>
  );
}
