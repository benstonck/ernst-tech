"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Laptop, Smartphone, Tablet } from "lucide-react";
import { cn } from "@/lib/utils";

const presets = [
  { label: "Phone", width: 340, icon: Smartphone },
  { label: "Tablet", width: 700, icon: Tablet },
  { label: "Laptop", width: 1080, icon: Laptop },
];

const line = "h-2.5 rounded-full bg-navy/15";

/** A small sample site laid out with container queries, so it adapts to the frame, not the screen. */
function SampleSite() {
  return (
    <div className="@container flex h-full flex-col overflow-hidden bg-white">
      <div className="flex items-center justify-between border-b px-5 py-4 @2xl:px-9">
        <div className="hexagon h-8 w-7 bg-teal" />
        <div className="hidden items-center gap-7 @2xl:flex">
          {[56, 72, 48].map((w) => (
            <div key={w} className={line} style={{ width: w }} />
          ))}
          <div className="h-9 w-24 rounded-md bg-primary" />
        </div>
        <div className="grid gap-1.5 @2xl:hidden">
          <div className="h-0.5 w-6 bg-navy" />
          <div className="h-0.5 w-6 bg-navy" />
        </div>
      </div>
      <div className="grid items-center gap-7 bg-mint px-5 py-8 @xl:grid-cols-2 @2xl:px-9 @4xl:py-12">
        <div>
          <p className="font-heading text-3xl leading-tight font-semibold tracking-tight @4xl:text-5xl">
            Your page, on every screen
          </p>
          <div className={cn(line, "mt-5")} />
          <div className={cn(line, "mt-2.5 w-3/4")} />
          <div className="mt-6 h-11 w-full rounded-md bg-primary @xl:w-40" />
        </div>
        <div className="grid h-36 place-items-center rounded-xl bg-teal-deep @xl:h-52">
          <div className="hexagon h-24 w-[5.4rem] bg-white/85 @xl:h-32 @xl:w-28" />
        </div>
      </div>
      <div className="grid gap-5 px-5 py-7 @xl:grid-cols-3 @2xl:px-9">
        {["bg-navy", "bg-teal", "bg-amber"].map((c) => (
          <div key={c} className="flex items-center gap-4 @xl:block">
            <div className={cn("size-16 shrink-0 rounded-lg @xl:h-24 @xl:w-full", c)} />
            <div className="flex-1 @xl:mt-4">
              <div className="h-3 w-2/3 rounded-full bg-navy/70" />
              <div className={cn(line, "mt-2.5")} />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-1 gap-10 bg-navy px-5 py-9 @2xl:px-9">
        {[40, 64, 52].map((w) => (
          <div key={w} className="flex-1">
            <div className="h-3 rounded-full bg-teal" style={{ width: `${w}%` }} />
            <div className="mt-4 h-2.5 rounded-full bg-white/20" />
            <div className="mt-2.5 h-2.5 w-3/4 rounded-full bg-white/20" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResponsiveDemo() {
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1080, h: 512 });
  const [width, setWidth] = useState(1080);
  const [glide, setGlide] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Wide layouts are shown zoomed out when the visitor's own screen is narrower.
  const scale = Math.min(1, size.w / width);
  const nearest = presets.reduce((a, b) => (Math.abs(b.width - width) < Math.abs(a.width - width) ? b : a));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex gap-1 rounded-lg bg-white p-1 ring-1 ring-border">
          {presets.map(({ label, width: w, icon: Icon }) => (
            <button
              key={label}
              type="button"
              aria-pressed={nearest.label === label}
              onClick={() => {
                setGlide(true);
                setWidth(w);
              }}
              className="flex h-11 items-center gap-2 rounded-md px-2.5 font-medium sm:px-3.5 transition-colors hover:bg-mist aria-pressed:bg-navy aria-pressed:text-white"
            >
              <Icon className="size-4.5 max-[22rem]:hidden" aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <div className="flex min-w-60 flex-1 items-center gap-4 sm:max-w-sm">
          <label htmlFor={id} className="shrink-0 text-muted-foreground">
            Drag to resize
          </label>
          <input
            id={id}
            type="range"
            min={320}
            max={1080}
            step={10}
            value={width}
            aria-valuetext={`${width} pixels wide`}
            onChange={(e) => {
              setGlide(false);
              setWidth(Number(e.target.value));
            }}
            className="h-11 w-full cursor-ew-resize accent-primary"
          />
        </div>
      </div>
      <div ref={stage} className="mt-5 flex h-96 justify-center overflow-hidden sm:h-[32rem]">
        <div
          role="img"
          aria-label={`Illustration of a sample website adapting to a ${nearest.label.toLowerCase()} screen`}
          className={cn(
            "shrink-0 origin-top overflow-hidden rounded-t-2xl border-x-[6px] border-t-[6px] border-navy",
            glide && "transition-[width,height,scale] duration-500 ease-out-soft",
          )}
          style={{ width, height: size.h / scale, scale, marginInline: `${Math.min(0, (size.w - width) / 2)}px` }}
        >
          <SampleSite />
        </div>
      </div>
    </div>
  );
}
