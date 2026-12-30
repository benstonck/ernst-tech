import { SolutionsHero, SolutionTiles, Compare, Consulting } from "@/components/solutions/sections";
import { ContactSection } from "@/components/sections/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "IT and Software Solutions",
  description:
    "Compare the systems ERNST Technologies designs and builds: ERP implementation, websites and web applications, and technology for healthcare providers.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHero />
      <SolutionTiles />
      <Compare />
      <Consulting />
      <ContactSection
        title="Describe the problem. We will suggest the system."
        text="You do not need a specification to start. Tell us how you work now and what gets in the way."
      />
    </>
  );
}
