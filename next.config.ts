import type { NextConfig } from "next";

/** URLs from the WordPress site that have a permanent new home. */
const moved: Record<string, string> = {
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/our-product": "/products",
  "/ernix": "/products/ernix",
  "/remitiq": "/products/remitiq",
  "/hr-payroll-finance": "/products/hr-payroll-finance",
  "/gallery": "/about",
  "/category/erp-solutions": "/erp-solutions",
  "/category/digital-marketing": "/digital-marketing",
  "/blogs": "/",
  "/hello-world": "/",
  "/author/redsky": "/",
};

/**
 * The five marketing services share one page for now. These stay temporary so
 * that browsers do not remember them if a service gets its own page later.
 */
const marketing: Record<string, string> = {
  "/search-engine-optimization": "seo",
  "/social-media-marketing": "social-media",
  "/content-marketing": "content",
  "/online-advertising": "advertising",
  "/email-marketing": "email",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  redirects() {
    return [
      ...Object.entries(moved).map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
      ...Object.entries(marketing).map(([source, section]) => ({
        source,
        destination: `/digital-marketing#${section}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
