import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ArrowLink } from "@/components/ui/arrow-link";
import { site } from "@/data/site";
import photo from "../../../public/images/workstation.jpg";

const disciplines = ["ERP solutions", "Web development", "IT consulting", "Digital marketing"];

/** The logo's hexagon and brace at full size, opening to the four things the company does. */
function LogoFigure() {
  return (
    <div className="relative mx-auto aspect-[0.9] w-full max-w-[32rem]">
      <svg viewBox="0 0 450 500" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <clipPath id="about-hex">
            <path d="M205 12Q225 0 245 12L425 114Q445 126 445 149V351Q445 374 425 386L245 488Q225 500 205 488L25 386Q5 374 5 351V149Q5 126 25 114Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#about-hex)">
          <rect width="450" height="500" fill="#00a79f" />
          <path d="M178 118L330 92L450 292V500H232L160 420Z" fill="#007a72" />
        </g>
        <g className="brace-open-y" fill="none" stroke="#fff" strokeWidth="14">
          <path d="M196 108H168Q128 108 128 150V205Q128 250 88 250Q128 250 128 295V350Q128 392 168 392H196" />
          <circle cx="200" cy="108" r="15" fill="#fff" stroke="none" />
          <circle cx="200" cy="392" r="15" fill="#fff" stroke="none" />
        </g>
      </svg>
      <ul className="absolute inset-y-[28%] right-[5%] left-[40%] flex flex-col justify-between">
        {disciplines.map((d, i) => (
          <li
            key={d}
            className="rise-in font-heading text-[clamp(1.25rem,5.2vw,1.875rem)] leading-none font-semibold tracking-tight text-white"
            style={{ "--delay": `${350 + i * 90}ms` } as React.CSSProperties}
          >
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AboutHero() {
  return (
    <section className="overflow-hidden bg-mist">
      <div className="shell pt-8 pb-20 lg:pb-28">
        <Breadcrumbs current={{ label: "About", href: "/about" }} className="text-muted-foreground" />
        <div className="mt-10 grid grid-cols-1 items-center gap-x-12 gap-y-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h1 className="max-w-[12ch] text-display">A technology partner based in Dubai.</h1>
            <p className="mt-7 max-w-[50ch] text-lede text-muted-foreground">
              ERNST Technologies helps businesses adapt and grow with better software. We bring business systems, web
              development, consulting and marketing together in one company.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ArrowLink href="/contact">Talk to us</ArrowLink>
              <ArrowLink href="/solutions" variant="outline">
                See our solutions
              </ArrowLink>
            </div>
          </div>
          <LogoFigure />
        </div>
      </div>
    </section>
  );
}

const facts: [string, React.ReactNode][] = [
  ["Office", `${site.address.street}, ${site.address.area}, ${site.address.city}`],
  ["Main work", "ERP systems, websites, web applications and mobile apps"],
  ["Our own products", "Ernix, RemitIQ, and HR, Payroll & Finance"],
  ["Also available", "IT consulting and digital marketing"],
];

export function Overview() {
  return (
    <section className="shell grid gap-x-20 gap-y-14 py-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-36">
      <Reveal>
        <h2 className="text-2xl tracking-tight text-primary">Who we are</h2>
        <p className="mt-5 font-heading text-[clamp(1.5rem,1.1rem+1.7vw,2.375rem)] leading-[1.25] font-semibold tracking-tight">
          We started ERNST Technologies to give businesses technology that is useful every day and still fits
          as they change.
        </p>
        <p className="mt-7 max-w-[60ch] text-lede text-muted-foreground">
          Our specialists work in enterprise resource planning, web development, IT consulting and digital marketing.
          That range means the people planning your business system can also think about the website, the application
          and the customers around it.
        </p>
      </Reveal>
      <dl className="self-end border-t">
        {facts.map(([term, detail], i) => (
          <Reveal key={term} delay={i * 0.06} className="border-b py-5">
            <dt className="text-muted-foreground">{term}</dt>
            <dd className="mt-1 text-lg font-medium">{detail}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

export function VisionMission() {
  const big = "mt-5 font-heading text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.25] font-semibold tracking-tight";
  return (
    <section className="grid text-white lg:grid-cols-2">
      <div className="bg-navy px-[clamp(1.25rem,4vw,2.5rem)] py-20 lg:py-32 lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]">
        <Reveal from="left">
          <h2 className="text-xl text-teal">Our vision</h2>
          <p className={big}>
            To become a leading technology partner in the Middle East, empowering businesses with next-generation
            digital and IT solutions.
          </p>
        </Reveal>
      </div>
      <div className="bg-teal-deep px-[clamp(1.25rem,4vw,2.5rem)] py-20 lg:py-32 lg:pr-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))] lg:pl-16">
        <Reveal from="right">
          <h2 className="text-xl text-white">Our mission</h2>
          <p className={big}>
            To deliver excellence through innovative ERP, digital marketing, and IT services, helping businesses achieve
            growth, efficiency, and long-term success.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const capabilities: [string, string, string][] = [
  [
    "Business systems",
    "ERP planning, workflow design, customisation, integration, data migration and training",
    "/erp-solutions",
  ],
  [
    "Web and mobile",
    "Websites, web applications, online stores, WordPress, PHP and cross-platform apps",
    "/web-development",
  ],
  [
    "Healthcare software",
    "Claims management and financial analytics for providers and billing teams",
    "/healthcare-technology",
  ],
  [
    "People and payroll",
    "Attendance, leave, payroll, expenses, invoices and VAT reports",
    "/products/hr-payroll-finance",
  ],
  ["Digital marketing", "Search, social media, content, online advertising and email", "/digital-marketing"],
];

export function Capabilities() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[16ch] text-section">What we have the skills to build.</h2>
      </Reveal>
      <ul className="mt-12 border-t lg:mt-16">
        {capabilities.map(([name, detail, href]) => (
          <li key={href} className="border-b">
            <Link
              href={href}
              className="group grid items-center gap-x-10 gap-y-2 py-6 transition-colors hover:bg-mist lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] lg:py-8"
            >
              <span className="font-heading text-[clamp(1.5rem,1.2rem+1.3vw,2.25rem)] leading-tight font-semibold tracking-tight transition-transform duration-300 ease-out-soft group-hover:translate-x-3">
                {name}
              </span>
              <span className="text-muted-foreground transition-transform duration-300 ease-out-soft max-lg:group-hover:translate-x-3">
                {detail}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="mr-3 size-6 text-teal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-lg:hidden"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const values = [
  [
    "Clients come first",
    "Your needs set the direction. We shape each solution around your goals instead of asking you to fit ours.",
  ],
  [
    "Build for growth",
    "We choose designs that scale, so a system you start with today can carry a larger business later.",
  ],
  ["Bring real expertise", "Experienced people work on every project, with the care and fresh thinking it deserves."],
  [
    "Stay responsible",
    "We answer quickly and keep supporting what we deliver, so your operations continue without interruption.",
  ],
];

export function Values() {
  return (
    <section className="bg-mint">
      <div className="shell grid gap-x-20 gap-y-14 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-36">
        <div className="self-start lg:sticky lg:top-28">
          <Reveal>
            <h2 className="max-w-[12ch] text-section">The values behind our work.</h2>
            <Image
              src={photo}
              alt="Person at a desk reviewing charts on a wide monitor"
              placeholder="blur"
              sizes="(min-width: 1024px) 33rem, 92vw"
              className="mt-10 aspect-4/3 w-full rounded-2xl object-cover"
            />
          </Reveal>
        </div>
        <div className="lg:pt-2">
          {values.map(([title, text]) => (
            <Reveal key={title} className="border-b border-navy/15 py-9 first:pt-0 last:border-b-0 last:pb-0 lg:py-14">
              <h3 className="text-[clamp(1.75rem,1.4rem+1.4vw,2.625rem)] leading-tight tracking-tight">{title}</h3>
              <p className="mt-3 max-w-[46ch] text-lede text-navy/75">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const promises = [
  "You approve the design before development starts",
  "You test a beta version before your site or app launches",
  "Your ERP can run in the cloud or on your own servers",
  "New systems can go live in phases, most needed first",
  "Your staff are trained on the system they will use",
  "We stay on for maintenance and further customisation",
];

export function WhyErnst() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal className="max-w-[60rem]">
        <h2 className="max-w-[18ch] text-section">Why companies choose to work with us.</h2>
        <p className="mt-5 max-w-[54ch] text-lede text-muted-foreground">
          You always know what happens next and have a say in it. These points are part of how we run a project.
        </p>
      </Reveal>
      <ul className="mt-12 grid gap-x-16 md:grid-cols-2 lg:mt-16">
        {promises.map((p, i) => (
          <li key={p} className="border-t">
            <Reveal delay={(i % 2) * 0.08} className="flex gap-4 py-6">
              <Check className="mt-1 size-6 shrink-0 text-teal" aria-hidden="true" />
              <span className="font-heading text-xl leading-snug font-semibold tracking-tight">{p}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
