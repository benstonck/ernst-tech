import Image from "next/image";
import { LeavePhone } from "@/components/hr/leave-phone";
import { MonthLock } from "@/components/hr/month-lock";
import { MonthToPayslip } from "@/components/hr/month-to-payslip";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { MadeByErnst } from "@/components/products/frame";
import { ArrowLink } from "@/components/ui/arrow-link";
import photo from "../../../public/images/hr-meeting.jpg";

export function HrHero() {
  return (
    <section className="bg-teal-deep text-white">
      <div className="shell pt-8 pb-20 lg:pb-28">
        <Breadcrumbs
          parent={{ label: "Products", href: "/products" }}
          current={{ label: "HR, Payroll & Finance", href: "/products/hr-payroll-finance" }}
        />
        <div className="mt-10 grid grid-cols-1 items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h1 className="max-w-[11ch] text-title">HR, Payroll & Finance in one place.</h1>
            <p className="mt-6 max-w-[44ch] text-lede">
              One connected platform for employee records, attendance, leave and pay, with your expenses, invoices and
              VAT reports beside them.
            </p>
            <div className="mt-8">
              <ArrowLink href="#demo" variant="inverse">
                Request a demo
              </ArrowLink>
            </div>
            <MadeByErnst className="mt-6 font-medium [&>span]:bg-white" />
          </div>
          <div>
            <MonthToPayslip />
            <p className="mt-6">Tap a day to change it and watch the payslip. The figures are a simple sample.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const life = [
  {
    title: "They join",
    text: "Create a profile with salary and bank details, store documents and work through the onboarding checklist.",
    tag: "Employee directory",
  },
  {
    title: "They come to work",
    text: "Daily attendance, working hours and overtime are recorded, then approved.",
    tag: "Attendance",
  },
  {
    title: "They take time off",
    text: "Annual, sick, unpaid and emergency leave are managed together, with accurate balances.",
    tag: "Leave",
  },
  {
    title: "They get paid",
    text: "Monthly payroll brings in overtime and deductions, then generates the payslips.",
    tag: "Payroll",
  },
  {
    title: "They need a letter",
    text: "Professional letters and certificates are generated from predefined templates.",
    tag: "Letters and documents",
  },
  {
    title: "They move on",
    text: "The final settlement is handled in the same place as every payslip before it.",
    tag: "Final settlement",
  },
];

/** The product explained through one person's time at a company. */
export function WorkingLife() {
  return (
    <section className="shell grid grid-cols-1 gap-x-20 gap-y-14 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-36">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Reveal>
          <h2 className="max-w-[13ch] text-section">From someone&rsquo;s first day to their last.</h2>
          <p className="mt-5 max-w-[42ch] text-lede text-muted-foreground">
            HR teams often keep each of these steps in a different file. Here they share one record.
          </p>
          <Image
            src={photo}
            alt="HR manager taking notes while talking with a colleague at an office desk"
            placeholder="blur"
            sizes="(min-width: 1024px) 32rem, 92vw"
            className="mt-9 aspect-4/3 w-full rounded-2xl object-cover object-[50%_35%]"
          />
        </Reveal>
      </div>
      <ol className="lg:pt-2">
        {life.map((s) => (
          <li key={s.title} className="border-b border-l-4 border-b-border border-l-amber py-9 pl-6 last:border-b-0 sm:pl-10 lg:py-11">
            <Reveal>
              <h3 className="text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] leading-[1.1] tracking-tight">{s.title}</h3>
              <p className="mt-3 max-w-[46ch] text-lede text-muted-foreground">{s.text}</p>
              <p className="mt-4 font-medium text-primary">{s.tag}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SelfService() {
  return (
    <section className="overflow-hidden bg-amber/25">
      <div className="shell grid grid-cols-1 items-center gap-x-16 gap-y-14 py-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:py-32">
        <Reveal>
          <h2 className="max-w-[13ch] text-section">Staff can sort out the small things themselves.</h2>
          <p className="mt-6 max-w-[46ch] text-lede text-navy/75">
            Employees update their own profile, ask for leave and open the documents they need. It installs from the
            browser like an app, so a phone is enough.
          </p>
          <p className="mt-5 max-w-[46ch] text-lede text-navy/75">
            An internet connection is needed to record data.
          </p>
        </Reveal>
        <Reveal from="right">
          <LeavePhone />
        </Reveal>
      </div>
    </section>
  );
}

const ledger = [
  ["Expenses", "Employee-related costs, kept beside the payroll they belong to."],
  ["Invoices", "Company invoices handled on the same platform."],
  ["VAT reports", "Reports prepared for you, ready for your own filing."],
];

export function Finance() {
  return (
    <section className="shell py-24 lg:py-36">
      <Reveal>
        <h2 className="max-w-[18ch] text-section">The finance side is already there.</h2>
      </Reveal>
      <dl className="mt-12 border-t-2 border-navy lg:mt-16">
        {ledger.map(([name, text]) => (
          <Reveal
            key={name}
            className="grid items-baseline gap-x-12 gap-y-2 border-b py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-9"
          >
            <dt className="font-heading text-[clamp(1.75rem,1.4rem+1.6vw,2.75rem)] leading-none font-semibold tracking-tight">
              {name}
            </dt>
            <dd className="max-w-[50ch] text-lede text-muted-foreground">{text}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

export function Control() {
  return (
    <section className="bg-teal-deep text-white">
      <div className="shell grid grid-cols-1 items-center gap-x-20 gap-y-12 py-24 lg:grid-cols-2 lg:py-32">
        <Reveal>
          <h2 className="max-w-[12ch] text-section">A closed month stays closed.</h2>
          <p className="mt-6 max-w-[44ch] text-lede">
            Once payroll is finalised, the month is locked. Reopening it takes an authorised user and a reason.
          </p>
          <p className="mt-8 max-w-[44ch] border-t border-white/35 pt-6 text-lede">
            The platform prepares payroll and VAT reports. Sending salaries to the bank and filing VAT stay with you.
          </p>
        </Reveal>
        <Reveal from="right">
          <MonthLock />
        </Reveal>
      </div>
    </section>
  );
}

export const hrFaqs: [string, string][] = [
  [
    "Can employees use it on a phone?",
    "Yes. It installs from the browser like an app. An internet connection is needed to record data.",
  ],
  [
    "Can a closed payroll month be changed?",
    "A finalised month is locked. Reopening it requires an authorised user and a reason.",
  ],
  [
    "Does it submit salaries to the bank or file VAT?",
    "No. It prepares payroll and VAT reports. Bank and tax submissions are done separately.",
  ],
];
