"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Check } from "lucide-react";
import { useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/button";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

/** Where each department's tile drifts before the platform pulls it into place. */
const tiles = [
  { name: "Finance", record: "Invoice", x: -70, y: -40, r: -9 },
  { name: "Sales", record: "Order", x: 30, y: -55, r: 6 },
  { name: "Stock", record: "Item", x: 80, y: -30, r: 11 },
  { name: "Purchasing", record: "Request", x: -90, y: 50, r: 7 },
  { name: "People", record: "Employee", x: -10, y: 80, r: -8 },
  { name: "Projects", record: "Task", x: 90, y: 70, r: -6 },
];

function Tile({ tile, progress }: { tile: (typeof tiles)[number]; progress: MotionValue<number> }) {
  const x = useTransform(progress, [0, 0.8], [`${tile.x}%`, "0%"]);
  const y = useTransform(progress, [0, 0.8], [`${tile.y}%`, "0%"]);
  const rotate = useTransform(progress, [0, 0.8], [tile.r, 0]);
  return (
    <m.div
      data-reveal=""
      style={{ x, y, rotate }}
      className="rounded-xl border border-white/18 bg-navy-soft p-3 text-white sm:p-4"
    >
      <p className="text-sm font-medium sm:text-base">{tile.name}</p>
      <div className="mt-4 space-y-2 sm:mt-6">
        <div className="h-1.5 w-full rounded-full bg-white/22" />
        <div className="h-1.5 w-2/3 rounded-full bg-white/22" />
      </div>
      <p className="mt-4 text-xs text-white/65 sm:text-sm">{tile.record}</p>
    </m.div>
  );
}

const points = [
  "Real-time data in a single interface",
  "Hosted in the cloud or on your own servers",
  "Workflows customised to how you operate",
  "Data migration and staff training",
];

/** Scattered departments assemble into one platform while the dark panel opens to full width. */
export function ErpScene() {
  const section = useRef<HTMLElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const opening = useScrollProgress(section, ["start end", "start 0.25"]);
  const progress = useScrollProgress(visual, ["start 0.95", "end 0.8"]);
  const clipPath = useTransform(opening, [0, 1], ["inset(0% 5% 0% 5% round 32px)", "inset(0% 0% 0% 0% round 0px)"]);
  const base = useTransform(progress, [0.65, 1], [0, 1]);

  return (
    <m.section
      ref={section}
      data-reveal=""
      style={{ clipPath }}
      className="relative overflow-hidden bg-navy text-white"
    >
      <div className="shell grid items-center gap-x-16 gap-y-16 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-36">
        <div className="relative z-10">
          <h2 className="max-w-[14ch] text-section">Bring every department onto one platform.</h2>
          <p className="mt-6 max-w-[48ch] text-lede text-white/70">
            An ERP system replaces separate tools with shared, live information. We plan it, customise it, move your
            data across and stay to support it.
          </p>
          <ul className="mt-8 grid gap-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" /> {p}
              </li>
            ))}
          </ul>
          <Button asChild size="lg" variant="inverse" className="group mt-10">
            <Link href="/erp-solutions">
              Explore ERP solutions
              <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div
          ref={visual}
          role="img"
          aria-label="Illustration: records from six departments come together on one ERP platform"
          className="pointer-events-none relative py-6"
        >
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {tiles.map((t) => (
              <Tile key={t.name} tile={t} progress={progress} />
            ))}
          </div>
          <m.div
            data-reveal=""
            style={{ scaleX: base }}
            className="mt-2 h-3 origin-center rounded-full bg-teal sm:mt-3"
          />
          <m.p data-reveal="" style={{ opacity: base }} className="mt-4 text-center font-heading text-xl font-semibold">
            One platform
          </m.p>
        </div>
      </div>
    </m.section>
  );
}
