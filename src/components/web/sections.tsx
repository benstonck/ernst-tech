import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ArrowLink } from "@/components/ui/arrow-link";
import { contactHref } from "@/lib/enquiry";
import { ResponsiveDemo } from "@/components/web/responsive-demo";
import { cn } from "@/lib/utils";

export function WebHero() {
  return (
    <section className="bg-linear-to-b from-white to-mint">
      <div className="shell pt-8">
        <Breadcrumbs
          parent={{ label: "Solutions", href: "/solutions" }}
          current={{ label: "Web Development", href: "/web-development" }}
          className="text-muted-foreground"
        />
        <div className="mt-10 grid items-end gap-x-14 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="max-w-[15ch] text-display">Websites and apps that fit every screen.</h1>
          <div className="lg:pb-2">
            <p className="max-w-[48ch] text-lede text-muted-foreground">
              We design and build responsive websites, custom web applications, online stores and mobile apps. Try the
              sample below to see a page adapt.
            </p>
            <div className="mt-7">
              <ArrowLink href={contactHref("web")}>Discuss your website or app</ArrowLink>
            </div>
          </div>
        </div>
        <div className="mt-12 lg:mt-16">
          <ResponsiveDemo />
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Custom web applications",
    text: "Tools built around your own process, for staff, partners or customers to use in the browser.",
    points: ["Secure and scalable", "Works on any device", "Designed around your steps"],
  },
  {
    title: "E-commerce",
    text: "Online stores that are easy to browse and simple to buy from, with a strong base to grow on.",
    points: ["Attractive product pages", "Built to welcome new customers", "Interactive storefronts"],
  },
  {
    title: "WordPress websites",
    text: "Business websites on a platform your team can update, designed to connect your brand with your clients.",
    points: ["Custom design", "Editable by your team", "Mobile-first layouts"],
  },
  {
    title: "Mobile apps",
    text: "Cross-platform apps, including iPhone, planned and built from the first idea to launch.",
    points: ["One project, several platforms", "Smooth performance", "Planned end to end"],
  },
  {
    title: "PHP development",
    text: "Custom back-end work and improvements by specialists in PHP, MySQL and JavaScript.",
    points: ["New builds", "Database-driven features", "Web-based business tools"],
  },
];

export function Services() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[16ch] text-section">Five ways we can build it.</h2>
      </Reveal>
      <div className="mt-12 lg:mt-16">
        {services.map((s) => (
          <article key={s.title} className="border-t last:border-b">
            <Reveal className="grid gap-x-12 gap-y-4 py-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)] lg:py-11">
              <h3 className="text-[clamp(1.5rem,1.25rem+1.1vw,2.125rem)] leading-tight tracking-tight">{s.title}</h3>
              <p className="max-w-[46ch] text-lede text-muted-foreground">{s.text}</p>
              <ul className="grid content-start gap-2 lg:pt-1">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" /> {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Brainstorm",
    text: "All our teams look at your brand, your competitors and what the project has to achieve.",
  },
  {
    title: "Design",
    text: "We present options for the look and structure, and refine them with your feedback.",
    gate: "You approve the design",
  },
  {
    title: "Develop",
    text: "We build from the approved design and give you a beta version.",
    gate: "You test the beta",
  },
  { title: "Launch", text: "The finished, optimised site or app goes live as scheduled." },
];

/** Four steps with the client's two decision points marked on the line. */
export function BuildProcess() {
  return (
    <section className="bg-teal-deep text-white">
      <div className="shell py-24 lg:py-36">
        <Reveal>
          <h2 className="max-w-[18ch] text-section">Nothing moves forward without your approval.</h2>
        </Reveal>
        <ol className="mt-14 grid gap-y-10 lg:mt-20 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative max-lg:border-l-2 max-lg:border-white/35 max-lg:pl-7">
              <div aria-hidden="true" className="flex items-center max-lg:absolute max-lg:top-1 max-lg:-left-[11px]">
                <span
                  className={cn("size-5 rounded-full border-4 border-white", s.gate ? "bg-amber" : "bg-teal-deep")}
                />
                {i < steps.length - 1 && <span className="h-0.5 flex-1 bg-white/35 max-lg:hidden" />}
              </div>
              <Reveal delay={i * 0.08} className="lg:pt-7 lg:pr-10">
                <h3 className="text-2xl tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-[34ch]">{s.text}</p>
                {s.gate && (
                  <p className="mt-4 inline-block rounded-md bg-white px-3 py-1.5 font-medium text-navy">{s.gate}</p>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const stack = ["HTML", "CSS", "JavaScript", "jQuery", "Ajax", "PHP", "MySQL", "WordPress"];
const qualities = [
  ["Secure", "Protection for your site and the data in it is part of the build."],
  ["Fast", "Pages are built for performance, on phones as well as desktops."],
  ["Easy to use", "Layouts are planned around what visitors came to do."],
  ["Easy to find", "Search engine basics are included from the start."],
];

export function Technology() {
  return (
    <section className="shell grid gap-x-20 gap-y-16 py-24 lg:grid-cols-2 lg:py-36">
      <div>
        <Reveal>
          <h2 className="text-section">What we work with.</h2>
        </Reveal>
        <ul className="mt-9 flex flex-wrap gap-x-7 gap-y-1 font-heading text-[clamp(1.875rem,1.4rem+2.2vw,3.25rem)] leading-[1.25] font-semibold tracking-tight">
          {stack.map((s) => (
            <li key={s} className="text-primary transition-colors duration-200 hover:text-navy">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Reveal>
          <h2 className="text-section">What you get.</h2>
        </Reveal>
        <dl className="mt-9">
          {qualities.map(([q, text]) => (
            <Reveal key={q} className="grid gap-x-8 gap-y-1 border-t py-5 last:border-b sm:grid-cols-[9rem_1fr]">
              <dt className="font-heading text-xl font-semibold tracking-tight">{q}</dt>
              <dd className="text-muted-foreground">{text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
