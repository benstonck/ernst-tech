import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const problems = [
  ["Our departments all keep separate records", "ERP Solutions", "/erp-solutions"],
  ["Our staff still do this in spreadsheets", "Web Development", "/web-development"],
  ["Too many insurance claims come back rejected", "Ernix", "/products/ernix"],
  ["We cannot tell which claims have been paid", "RemitIQ", "/products/remitiq"],
  ["Payroll takes days every month", "HR, Payroll & Finance", "/products/hr-payroll-finance"],
];

/** Visitors know their problem before they know our product names, so this starts there. */
export function Problems() {
  return (
    <section className="bg-teal-deep text-white">
      <div className="shell py-24 lg:py-32">
        <Reveal>
          <h2 className="text-section">Which of these sounds familiar?</h2>
        </Reveal>
        <ul className="mt-10 lg:mt-14">
          {problems.map(([problem, answer, href]) => (
            <li key={href} className="border-t border-white/25 last:border-b">
              <Link
                href={href}
                className="group relative isolate flex flex-col gap-x-8 gap-y-1 py-5 sm:flex-row sm:items-center sm:justify-between lg:py-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 rounded-lg bg-navy transition-transform duration-400 ease-out-soft group-hover:scale-x-100 group-focus-visible:scale-x-100 lg:-inset-x-6"
                />
                <span className="font-heading text-[clamp(1.25rem,1rem+1.2vw,1.875rem)] leading-snug font-semibold tracking-tight">
                  {problem}
                </span>
                <span className="flex shrink-0 items-center gap-2 text-white">
                  {answer}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
