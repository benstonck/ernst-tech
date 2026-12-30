import type { Metadata, Viewport } from "next";
import { Geist, Schibsted_Grotesk } from "next/font/google";
import { FloatingContact } from "@/components/layout/floating-contact";
import { Footer } from "@/components/layout/footer";
import { TopBar } from "@/components/layout/top-bar";
import { Navbar } from "@/components/navigation/navbar";
import { absoluteUrl, site, siteUrl } from "@/data/site";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });

export const metadata: Metadata = { metadataBase: siteUrl ? new URL(siteUrl) : null, title: site.name };
export const viewport: Viewport = { themeColor: "#08192b" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: absoluteUrl(),
  logo: absoluteUrl("/logos/ernst-logo.png"),
  email: site.email,
  ...(site.phone && { telephone: site.phone.display }),
  ...(site.social.length > 0 && { sameAs: site.social.map((s) => s.href) }),
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.area}`,
    addressLocality: site.address.city,
    addressCountry: "AE",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${schibsted.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{`[data-reveal],[data-from]{opacity:1!important;transform:none!important;translate:none!important;clip-path:none!important}.draw-line{stroke-dashoffset:0!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-navy text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
        >
          Skip to content
        </a>
        <TopBar />
        <Navbar />
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
        <FloatingContact />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
