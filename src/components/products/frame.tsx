import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { absoluteUrl, site } from "@/data/site";
import { cn } from "@/lib/utils";

/** Window around an interface illustration. The label keeps the sample data from passing as real. */
export function AppWindow({
  name,
  dark,
  className,
  children,
}: {
  name: string;
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl text-left shadow-[0_50px_100px_-50px_rgb(8_25_43/0.55)] ring-1",
        dark ? "bg-navy text-white ring-white/15" : "bg-white text-navy ring-navy/10",
        className,
      )}
    >
      <div
        className={cn(
          "flex min-h-13 items-center gap-2.5 border-b px-4 sm:px-6",
          dark ? "border-white/15" : "border-border",
        )}
      >
        <span aria-hidden="true" className="hexagon h-5 w-[1.125rem] bg-teal" />
        <span className="font-heading font-semibold tracking-tight">{name}</span>
        <span className={cn("ml-auto text-sm", dark ? "text-white/70" : "text-muted-foreground")}>
          Illustration, sample data
        </span>
      </div>
      {children}
    </div>
  );
}

/** Says whose product it is, under the main buttons. */
export function MadeByErnst({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className="hexagon h-5 w-[1.125rem] bg-teal" /> An ERNST Technologies product
    </p>
  );
}

/** Row of buttons where one is always chosen. */
export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
  dark,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  dark?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex flex-wrap gap-1 rounded-lg p-1", dark ? "bg-white/10" : "bg-white ring-1 ring-border")}
    >
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className={cn(
            "h-11 rounded-md px-3 font-medium transition-colors sm:px-4",
            dark
              ? "hover:bg-white/10 aria-pressed:bg-white aria-pressed:text-navy"
              : "hover:bg-mist aria-pressed:bg-navy aria-pressed:text-white",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

const all = [
  { name: "Ernix", href: "/products/ernix", text: "Runs healthcare claims, from authorisation to payment." },
  { name: "RemitIQ", href: "/products/remitiq", text: "Shows healthcare finance teams what is paid and what is owed." },
  {
    name: "HR, Payroll & Finance",
    href: "/products/hr-payroll-finance",
    text: "Looks after staff, pay and company finances.",
  },
];

/** Quiet links to the other two products, before the demo form. */
export function OtherProducts({ current }: { current: string }) {
  return (
    <nav aria-label="Other products" className="border-t">
      <ul className="shell grid md:grid-cols-2">
        {all
          .filter((p) => p.name !== current)
          .map((p) => (
            <li key={p.name} className="border-b py-3 last:border-b-0 md:border-b-0 md:first:border-r md:first:pr-10 md:last:pl-10">
              <Link href={p.href} className="group flex items-center justify-between gap-6 py-7">
                <span>
                  <span className="block font-heading text-2xl font-semibold tracking-tight">{p.name}</span>
                  <span className="mt-1 block text-muted-foreground">{p.text}</span>
                </span>
                <ArrowRight
                  className="size-6 shrink-0 text-primary transition-transform group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}

/** Structured data for a product page. Only facts we can stand behind: no price, rating or platform. */
export function ProductData({ name, description, path }: { name: string; description: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: "BusinessApplication",
    url: absoluteUrl(path),
    provider: { "@type": "Organization", name: site.name, url: absoluteUrl() },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
