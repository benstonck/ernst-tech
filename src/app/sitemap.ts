import type { MetadataRoute } from "next";
import { allPaths } from "@/data/navigation";
import { siteUrl } from "@/data/site";

/** Empty until the live domain is set. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const base = siteUrl;
  return allPaths.map((path) => ({ url: new URL(path, base).toString() }));
}
