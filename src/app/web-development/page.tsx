import { WebHero, Services, BuildProcess, Technology } from "@/components/web/sections";
import { ContactSection } from "@/components/sections/contact-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web and Mobile App Development",
  description:
    "Responsive websites, custom web applications, e-commerce stores and cross-platform mobile apps, designed and built by ERNST Technologies in Dubai.",
  path: "/web-development",
});

export default function WebDevelopmentPage() {
  return (
    <>
      <WebHero />
      <Services />
      <BuildProcess />
      <Technology />
      <ContactSection
        interest="Web or mobile application"
        title="What would you like us to build?"
        text="Share a link to your current site if you have one, and tell us what the new one should do better."
      />
    </>
  );
}
