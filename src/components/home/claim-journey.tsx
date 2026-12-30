"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import * as m from "motion/react-m";
import { Brace } from "@/components/brand/brace";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import photo from "../../../public/images/billing-desk.jpg";

const steps = [
  { title: "Authorise", text: "Raise the e-authorisation request and track it." },
  { title: "Code", text: "Validate the coding before the claim leaves." },
  { title: "Submit", text: "Create the claim file and manage the batch." },
  { title: "Reconcile", text: "Match each remittance to its claim." },
  { title: "Resubmit", text: "Correct rejected claims and send them again." },
];

/** A claim's route through billing, gathered by the brace into the two products that manage it. */
export function ClaimJourney() {
  const ref = useRef<HTMLOListElement>(null);
  const progress = useScrollProgress(ref, ["start 0.8", "end 0.55"]);

  return (
    <section className="bg-mint">
      <div className="shell py-24 lg:py-36">
        <div className="grid grid-cols-1 items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal>
            <h2 className="max-w-[15ch] text-section">Healthcare claims, followed until they are paid.</h2>
            <p className="mt-6 max-w-[52ch] text-lede text-navy/75">
              Every claim passes through many hands before the money arrives. Our healthcare software keeps each step
              visible, so billing teams know what needs attention next.
            </p>
            <Button asChild size="lg" className="group mt-8">
              <Link href="/healthcare-technology">
                Explore healthcare technology
                <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
          <m.div initial="closed" whileInView="open" viewport={{ once: true, amount: 0.25 }}>
            <m.div
              data-reveal=""
              variants={{
                closed: { clipPath: "inset(0% 0% 100% 0% round 16px)" },
                open: { clipPath: "inset(0% 0% 0% 0% round 16px)" },
              }}
              transition={{ duration: 0.9 }}
            >
              <Image
                src={photo}
                alt="Hands typing on a laptop beside a teal stethoscope on a wooden desk"
                placeholder="blur"
                sizes="(min-width: 1024px) 34rem, 92vw"
                className="aspect-3/2 w-full object-cover"
              />
            </m.div>
          </m.div>
        </div>

        <ol ref={ref} className="relative mt-16 grid gap-y-8 lg:mt-24 lg:grid-cols-5 lg:gap-x-6">
          <li
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[9px] w-0.5 bg-navy/12 lg:top-[9px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-full"
          >
            <m.span
              data-reveal=""
              style={{ scaleY: progress }}
              className="block size-full origin-top bg-teal lg:hidden"
            />
            <m.span
              data-reveal=""
              style={{ scaleX: progress }}
              className="hidden size-full origin-left bg-teal lg:block"
            />
          </li>
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-10 lg:pt-10 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-1 left-0 size-5 rounded-full border-[5px] border-primary bg-white lg:top-0"
              />
              <Reveal delay={i * 0.08}>
                <h3 className="text-2xl tracking-tight">{s.title}</h3>
                <p className="mt-1.5 max-w-[30ch] text-navy/75">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-10 lg:mt-14">
          <Brace direction="down" className="rotate-180 text-primary" />
          <div className="mt-6 grid gap-x-12 gap-y-8 text-center sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            <Link href="/products/ernix" className="group">
              <span className="font-heading text-3xl font-semibold tracking-tight underline decoration-transparent decoration-2 underline-offset-6 transition-colors group-hover:decoration-teal">
                Ernix
              </span>
              <span className="mt-2 block text-navy/75">runs the work, from authorisation to payment.</span>
            </Link>
            <Link href="/products/remitiq" className="group">
              <span className="font-heading text-3xl font-semibold tracking-tight underline decoration-transparent decoration-2 underline-offset-6 transition-colors group-hover:decoration-teal">
                RemitIQ
              </span>
              <span className="mt-2 block text-navy/75">shows the money: paid, pending and rejected.</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
