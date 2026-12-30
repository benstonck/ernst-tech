import { Check, Search } from "lucide-react";
import { ContentWeek } from "@/components/marketing/content-week";
import { FivePlaces } from "@/components/marketing/five-places";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs } from "@/components/navigation/breadcrumbs";
import { ArrowLink } from "@/components/ui/arrow-link";
import { contactHref } from "@/lib/enquiry";

export function MarketingHero() {
  return (
    <section>
      <div className="shell pt-8 pb-24 lg:pb-32">
        <Breadcrumbs
          current={{ label: "Digital Marketing", href: "/digital-marketing" }}
          className="text-muted-foreground"
        />
        <div className="mt-10 grid items-end gap-x-16 gap-y-7 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="max-w-[14ch] text-display">Digital marketing for what you have built.</h1>
          <div>
            <p className="max-w-[46ch] text-lede text-muted-foreground">
              Software is our main work. When your website, store or product is ready, we can also help the right people
              find it, in the five places they are likely to look.
            </p>
            <div className="mt-7">
              <ArrowLink href={contactHref("marketing")}>Discuss your marketing</ArrowLink>
            </div>
          </div>
        </div>
        <div className="mt-16 lg:mt-24">
          <FivePlaces />
        </div>
      </div>
    </section>
  );
}

function Included({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-6 grid gap-2.5">
      {items.map((x) => (
        <li key={x} className="flex gap-3">
          <Check className={`mt-0.5 size-5 shrink-0 ${dark ? "text-teal" : "text-primary"}`} aria-hidden="true" /> {x}
        </li>
      ))}
    </ul>
  );
}

/** Search and advertising share one results page, so they are explained on one. */
export function WhenTheySearch() {
  return (
    <section className="bg-mint">
      <div className="shell py-24 lg:py-36">
        <Reveal>
          <h2 className="max-w-[15ch] text-title">When people are searching</h2>
          <p className="mt-5 max-w-[54ch] text-lede text-navy/75">
            There are two ways onto a results page. You can earn a place over time, or pay for one while a campaign
            runs. Many businesses use both.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 items-start gap-x-12 gap-y-14 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)_minmax(0,1fr)]">
          <div id="seo" className="max-lg:order-2">
            <Reveal>
              <p className="font-medium text-primary">Earned</p>
              <h3 className="mt-1 text-3xl tracking-tight">Search engine optimisation</h3>
              <p className="mt-3 text-navy/75">
                We study your brand, your competitors and the words your customers use, then improve the site around
                them. No spam and no black hat techniques.
              </p>
              <Included
                items={[
                  "Google Business Profile and local search",
                  "On-page optimisation",
                  "Blog writing",
                  "Backlinks from relevant, authoritative sites",
                  "Keyword and competitor analysis",
                  "Analytics tools set up and reviewed",
                ]}
              />
            </Reveal>
          </div>
          <Reveal className="max-lg:order-1">
            <div
              role="img"
              aria-label="Illustration of a search results page, with a paid result at the top and an earned result below it"
              className="rounded-2xl bg-white p-5 shadow-[0_40px_80px_-50px_rgb(8_25_43/0.5)] sm:p-6"
            >
              <div className="flex h-11 items-center gap-3 rounded-full px-4 text-muted-foreground ring-1 ring-border">
                <Search className="size-4.5" /> office furniture near me
              </div>
              <div className="mt-6 rounded-lg border-2 border-amber p-4">
                <p className="text-sm font-medium">Paid place</p>
                <div className="mt-3 h-3.5 w-4/5 rounded-full bg-navy/75" />
                <div className="mt-3 h-2.5 rounded-full bg-navy/15" />
                <div className="mt-2 h-2.5 w-2/3 rounded-full bg-navy/15" />
              </div>
              <div className="mt-3 rounded-lg border-2 border-teal p-4">
                <p className="text-sm font-medium">Earned place</p>
                <div className="mt-3 h-3.5 w-3/5 rounded-full bg-primary" />
                <div className="mt-3 h-2.5 rounded-full bg-navy/15" />
                <div className="mt-2 h-2.5 w-3/4 rounded-full bg-navy/15" />
              </div>
              {[70, 55].map((w) => (
                <div key={w} className="mt-3 p-4 opacity-60">
                  <div className="h-3.5 rounded-full bg-navy/25" style={{ width: `${w}%` }} />
                  <div className="mt-3 h-2.5 rounded-full bg-navy/12" />
                </div>
              ))}
            </div>
          </Reveal>
          <div id="advertising" className="max-lg:order-3">
            <Reveal delay={0.1}>
              <p className="font-medium text-[#85500a]">Paid</p>
              <h3 className="mt-1 text-3xl tracking-tight">Online advertising</h3>
              <p className="mt-3 text-navy/75">
                We look at who your customers are and how they decide, choose where the ads should appear, then write
                and design them.
              </p>
              <Included
                items={[
                  "Google Ads and pay per click",
                  "Display ads",
                  "YouTube ads",
                  "Shopping campaigns",
                  "App campaigns",
                  "Local and smart campaigns",
                ]}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const platforms = ["Facebook", "Instagram", "X, formerly Twitter", "LinkedIn", "YouTube"];

export function WhenTheyScroll() {
  return (
    <section className="bg-navy text-white">
      <div className="shell py-24 lg:py-36">
        <div className="grid grid-cols-1 gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <h2 className="max-w-[12ch] text-title">When people are scrolling</h2>
            <div id="social-media" className="mt-10">
              <h3 className="text-3xl tracking-tight">Social media marketing</h3>
              <p className="mt-3 max-w-[48ch] text-lede text-white/75">
                We learn about your customers and competitors, plan the campaign, then create the posts and manage the
                accounts and ads.
              </p>
              <p className="mt-5 font-heading text-xl leading-relaxed font-semibold tracking-tight text-teal">
                {platforms.join(" / ")}
              </p>
            </div>
            <div id="content" className="mt-12 border-t border-white/20 pt-10">
              <h3 className="text-3xl tracking-tight">Content marketing</h3>
              <p className="mt-3 max-w-[48ch] text-lede text-white/75">
                Something worth reading or watching, on subjects your customers care about. A dedicated team handles it
                for you.
              </p>
              <Included dark items={["Blog articles", "Social media content", "Video, from concept to finished film"]} />
            </div>
          </div>
          <Reveal className="lg:pt-4">
            <h3 className="max-w-[20ch] text-[clamp(1.75rem,1.4rem+1.3vw,2.5rem)] leading-[1.1] tracking-tight">
              You see every piece before it is published.
            </h3>
            <p className="mt-4 mb-9 max-w-[48ch] text-lede text-white/75">
              We share content with you for review first, then schedule it. Try approving this sample week.
            </p>
            <ContentWeek />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const emails = [
  ["Automated campaigns", "Personal messages for a specific group of customers, sent on a recurring schedule."],
  ["Personalised emails", "Written around what is useful to the person reading."],
  ["Email ads", "Your offer, in a message made to reach the inbox and not the spam folder."],
  ["Newsletters", "Designed and built for you, to keep customers up to date."],
];

export function WhenTheyKnowYou() {
  return (
    <section id="email" className="shell py-24 lg:py-36">
      <Reveal className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <h2 className="max-w-[13ch] text-title">When people already know you</h2>
        <div>
          <h3 className="text-3xl tracking-tight">Email marketing</h3>
          <p className="mt-3 max-w-[46ch] text-lede text-muted-foreground">
            We analyse your business, share a report with our findings and agree the emails with you before anything is
            sent.
          </p>
        </div>
      </Reveal>
      <ul className="mt-14 lg:mt-20">
        {emails.map(([title, text], i) => (
          <li key={title} className="sm:nth-2:ml-[6%] sm:nth-3:ml-[12%] sm:nth-4:ml-[18%]">
            <Reveal
              delay={i * 0.08}
              className={`relative mb-3 grid gap-x-10 gap-y-1 overflow-hidden rounded-xl px-6 py-6 sm:px-8 md:grid-cols-[16rem_1fr] md:items-baseline ${["bg-mist", "bg-mint", "bg-amber/30", "bg-teal-deep text-white"][i]}`}
            >
              <span className="font-heading text-2xl font-semibold tracking-tight">{title}</span>
              <span className={i === 3 ? "" : "text-navy/75"}>{text}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Brings the page back to the main work: marketing is only as good as the place it leads to. */
export function SoftwareFirst() {
  return (
    <section className="bg-teal-deep text-white">
      <div className="shell grid items-center gap-x-16 gap-y-8 py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:py-28">
        <Reveal from="left">
          <h2 className="max-w-[17ch] text-section">Is the website ready for visitors?</h2>
        </Reveal>
        <Reveal>
          <p className="max-w-[46ch] text-lede">
            More traffic will not fix a slow or confusing site. Building websites, stores and business systems is what
            we do first, so we can put that right before you pay to promote it.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ArrowLink href="/web-development" variant="inverse">
              See web development
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export const marketingFaqs: [string, string][] = [
  ["Which social media platforms do you work with?", "Facebook, Instagram, X (formerly Twitter), LinkedIn and YouTube."],
  [
    "Do you run paid social media ads as well?",
    "Yes. We create paid campaigns on social media, alongside search, display, YouTube, shopping and app ads.",
  ],
  [
    "Will we see content before it goes out?",
    "Yes. Every piece of content is shared with you for review before it is published.",
  ],
  [
    "Do we need all five services?",
    "No. Tell us who you want to reach and we will plan around your goals and the platforms your customers use.",
  ],
];
