import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { FaqSection } from "@/components/sections/faq-section";
import { Button } from "@/components/ui/button";

const channels = ["Search", "social media", "content", "online advertising", "email"];

export function Marketing() {
  return (
    <section className="shell pt-24 lg:pt-32">
      <Reveal className="grid items-end gap-x-16 gap-y-8 border-b pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pb-28">
        <div>
          <h2 className="text-2xl tracking-tight">We also help people find you.</h2>
          <p className="mt-4 font-heading text-[clamp(1.75rem,1.2rem+2.2vw,3rem)] leading-[1.18] font-semibold tracking-tight text-primary">
            {channels.join(", ")}.
          </p>
        </div>
        <div>
          <p className="max-w-[44ch] text-lede text-muted-foreground">
            Digital marketing is an additional service, for when your website or product needs more visitors.
          </p>
          <Button asChild variant="outline" size="lg" className="group mt-6">
            <Link href="/digital-marketing">
              See digital marketing
              <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

const faqs: [string, string][] = [
  [
    "What does ERNST Technologies do?",
    "We design, build and support business software: ERP systems, websites, web and mobile applications, and our own products for healthcare billing and HR. We also offer IT consulting and digital marketing. Our office is in Dubai Silicon Oasis.",
  ],
  [
    "Can an ERP system run on our own servers?",
    "Yes. We work with both on-premise and cloud ERP. On-premise needs hardware and the people to look after it, while cloud hosting is maintained for you. We compare the options with you during planning.",
  ],
  [
    "Do we have to switch everything over at once?",
    "No. A new system can go live in phases, starting with the modules you need most, or all at once if that suits you better.",
  ],
  [
    "Can you work with the systems we already use?",
    "ERP projects include system integration and data migration. For our own products, tell us what you use today and we will review the options with you.",
  ],
  [
    "Will we see a website or app before it launches?",
    "Yes. You approve the design first, then test a beta version for responsiveness, functionality and performance before launch.",
  ],
  [
    "Which of your products are for healthcare?",
    "Ernix and RemitIQ. Ernix manages the claims process for billing teams, and RemitIQ gives finance teams a view of payments, denials and outstanding balances.",
  ],
];

export function Faq() {
  return <FaqSection title="Questions we can answer now." items={faqs} />;
}
