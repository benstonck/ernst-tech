"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Plus } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const bar = "rounded-full bg-navy/14";

function AppScreen() {
  return (
    <div className="grid h-full grid-cols-[22%_1fr] gap-4">
      <div className="space-y-3 rounded-md bg-navy p-3">
        <div className="h-2.5 w-3/4 rounded-full bg-teal" />
        {[60, 80, 50, 70].map((w) => (
          <div key={w} className="h-2 rounded-full bg-white/30" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <div className={cn(bar, "h-3 w-1/3 bg-navy/70")} />
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-1 items-center gap-3 rounded-md border px-3">
            <span className={cn("grid size-4 place-items-center rounded-sm border", i < 3 && "border-teal bg-teal")}>
              {i < 3 && <Check className="size-3 text-white" strokeWidth={3} />}
            </span>
            <span className={cn(bar, "h-2 flex-1")} />
            <span className={cn("h-2 w-[18%] rounded-full", i < 3 ? "bg-teal/45" : "bg-amber/60")} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SiteScreen() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="relative grid flex-1 grid-cols-2 items-center gap-4 overflow-hidden rounded-md bg-mint p-5">
        <div className="space-y-2.5">
          <div className="h-3.5 rounded-full bg-navy/80" />
          <div className="h-3.5 w-3/4 rounded-full bg-navy/80" />
          <div className="mt-4 h-2 w-full rounded-full bg-navy/20" />
          <div className="mt-4 h-7 w-1/2 rounded-md bg-primary" />
        </div>
        <div className="hexagon mx-auto aspect-[0.88] h-[80%] bg-teal/55" />
      </div>
      <div className="grid h-[24%] grid-cols-3 gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-2">
            <div className={cn(bar, "h-2.5 w-2/3 bg-navy/60")} />
            <div className={cn(bar, "h-2")} />
            <div className={cn(bar, "h-2 w-4/5")} />
          </div>
        ))}
      </div>
    </div>
  );
}

function StoreScreen() {
  return (
    <div className="grid h-full grid-cols-3 grid-rows-2 gap-3">
      {["bg-mint", "bg-teal/45", "bg-navy/12", "bg-amber/35", "bg-navy/80", "bg-mint"].map((c, i) => (
        <div key={i} className="flex flex-col gap-2 rounded-md border p-2">
          <div className={cn("flex-1 rounded-sm", c)} />
          <div className="flex items-center justify-between gap-2">
            <span className={cn(bar, "h-2 w-1/2")} />
            <span className="grid size-5 place-items-center rounded-sm bg-primary text-white">
              <Plus className="size-3" />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function PhoneScreen() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="h-3 w-1/2 rounded-full bg-navy/75" />
      <div className="flex flex-1 flex-col justify-end gap-2 rounded-lg bg-navy p-3">
        <div className="h-2 w-1/2 rounded-full bg-white/35" />
        <div className="h-4 w-4/5 rounded-full bg-white" />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-2.5 rounded-lg border p-2.5">
          <span className="size-6 rounded-full bg-mint" />
          <span className={cn(bar, "h-2 flex-1")} />
        </div>
      ))}
      <div className="h-9 rounded-lg bg-primary" />
    </div>
  );
}

const capabilities = [
  {
    title: "Web applications",
    text: "Custom tools your staff and customers use in the browser, secure and ready to scale.",
    screen: <AppScreen />,
  },
  {
    title: "Business websites",
    text: "Responsive sites, designed for your brand and built in WordPress or custom code.",
    screen: <SiteScreen />,
  },
  {
    title: "Online stores",
    text: "E-commerce that makes it easy to browse, buy and come back.",
    screen: <StoreScreen />,
  },
  {
    title: "Mobile apps",
    text: "Cross-platform apps, taken from the first idea through to launch.",
    screen: <PhoneScreen />,
    phone: true,
  },
];

/** A large type index. The device on the right reshapes itself for each kind of software. */
export function Software() {
  const [active, setActive] = useState(0);
  const { phone, screen, title } = capabilities[active];

  return (
    <section className="shell py-24 lg:py-36">
      <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <h2 className="max-w-[17ch] text-section">Custom software for the web and for phones.</h2>
        <p className="max-w-[44ch] text-lede text-muted-foreground">
          You approve the design before we start building, and test a beta version before anything goes live.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 items-center gap-x-16 gap-y-8 lg:mt-20 lg:grid-cols-2">
        <Reveal className="max-lg:sticky max-lg:top-18 max-lg:z-10 max-lg:bg-white max-lg:py-3 lg:order-2">
          <div
            role="img"
            aria-label={`Illustration of ${title.toLowerCase()}`}
            className="flex h-64 items-center justify-center rounded-2xl bg-mist p-4 sm:h-[28rem] sm:p-8"
          >
            <div
              className={cn(
                "flex max-w-full flex-col overflow-hidden border-navy bg-white shadow-[0_30px_60px_-30px_rgb(8_25_43/0.35)] transition-[width,height,border-width,border-radius] duration-500 ease-out-soft",
                phone ? "h-full w-44 rounded-[1.75rem] border-[6px] sm:w-52" : "h-[88%] w-[36rem] rounded-xl border",
              )}
            >
              <div className="flex h-7 shrink-0 items-center justify-center gap-1.5 border-b">
                {phone ? (
                  <i className="h-1.5 w-12 rounded-full bg-navy/20" />
                ) : (
                  <i className="h-2.5 w-2/5 rounded-full bg-navy/8" />
                )}
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="min-h-0 flex-1 p-3 sm:p-4"
                >
                  {screen}
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <div>
          <ul>
            {capabilities.map((c, i) => {
              const on = i === active;
              return (
                <li key={c.title} className="border-b first:border-t">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                    className="block w-full py-4 text-left lg:py-5"
                  >
                    <span
                      className={cn(
                        "block font-heading text-[clamp(1.625rem,1.2rem+1.8vw,2.5rem)] leading-tight font-semibold tracking-tight transition-[color,translate] duration-300 ease-out-soft",
                        on ? "translate-x-0 text-navy lg:translate-x-3" : "text-navy/50 hover:text-navy",
                      )}
                    >
                      {c.title}
                    </span>
                    <span
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out-soft lg:pl-3",
                        on ? "grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <span className="min-h-0 overflow-hidden">
                        <span className="block max-w-[44ch] pt-2 text-muted-foreground">{c.text}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <Button asChild size="lg" className="group mt-8">
            <Link href="/web-development">
              See web and app development
              <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
