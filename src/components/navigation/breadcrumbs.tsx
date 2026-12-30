import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/data/site";

type Crumb = { label: string; href: string };

/** Visible breadcrumb trail plus the matching structured data. */
export function Breadcrumbs({
  parent,
  current,
  className = "",
}: {
  parent?: Crumb;
  current: Crumb;
  className?: string;
}) {
  const trail = [{ label: "Home", href: "/" }, ...(parent ? [parent] : [])];
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...trail, current].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((c) => (
          <li key={c.href} className="flex items-center gap-1.5">
            <Link href={c.href} className="inline-flex min-h-8 items-center underline-offset-4 hover:underline">
              {c.label}
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page">{current.label}</li>
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </nav>
  );
}
