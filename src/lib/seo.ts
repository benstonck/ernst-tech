import type { Metadata } from "next";
import { site, siteUrl } from "@/data/site";

/**
 * Builds the full metadata set for a page from its own title, description and path.
 * Anything that needs the live domain is left out until the domain is set.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title.includes("ERNST") ? title : `${title} | ${site.name}`;
  const image = { url: "/og.png", width: 1200, height: 630, alt: `${site.name}, software built in Dubai` };
  const live = siteUrl !== null;
  return {
    title: { absolute: fullTitle },
    description,
    ...(live ? { alternates: { canonical: path } } : { robots: { index: false, follow: false } }),
    openGraph: {
      title: fullTitle,
      description,
      siteName: site.name,
      locale: "en_AE",
      type: "website",
      ...(live && { url: path, images: [image] }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, ...(live && { images: [image] }) },
  };
}
