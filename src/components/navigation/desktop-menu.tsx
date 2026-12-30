"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Brace } from "@/components/brand/brace";
import { products, solutions, type NavGroup } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** Underline that grows from the left on hover and stays on the current page. */
const item =
  "relative flex h-11 items-center rounded-md px-3 text-[0.9375rem] font-medium text-navy after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-teal after:transition-transform after:duration-200 hover:after:scale-x-100 aria-expanded:after:scale-x-100";
const current = "after:scale-x-100";

const groups = [solutions, products];

function Panel({ group, pathname, onChoose }: { group: NavGroup; pathname: string; onChoose: () => void }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-20px_rgb(8_25_43/0.28)] ring-1 ring-navy/10">
      <div className="menu-content grid w-[42rem] grid-cols-[13rem_3.5rem_1fr] items-stretch py-6 pr-5 pl-7">
        <div className="flex flex-col justify-center pr-4">
          <p className="font-heading text-2xl font-semibold tracking-tight">{group.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{group.summary}</p>
          <Link
            href={group.overview.href}
            onClick={onChoose}
            aria-current={pathname === group.overview.href ? "page" : undefined}
            className="group/all mt-3 flex min-h-9 w-fit items-center gap-2 text-sm font-medium text-primary"
          >
            {group.overview.label}
            <ArrowRight className="size-4 transition-transform group-hover/all:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <Brace className="py-1" />
        <ul className="grid gap-1 pl-2">
          {group.links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={onChoose}
                aria-current={pathname === l.href ? "page" : undefined}
                className="flex flex-col gap-0.5 rounded-md px-4 py-3 transition-colors hover:bg-mist aria-[current=page]:bg-mint"
              >
                <span className="text-base font-medium">{l.label}</span>
                <span className="text-sm text-muted-foreground">{l.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Main navigation from 1024px. Panels open on hover, click, Enter or the down
 * arrow, and close on Escape, on leaving, or on a click elsewhere.
 */
export function DesktopMenu({ pathname }: { pathname: string }) {
  const id = useId();
  const nav = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hoverOpenedAt = useRef(0);
  /** `slide` is set when one panel replaces another, so the content slides instead of fading. */
  const [{ open, slide }, setMenu] = useState<{ open: number | null; slide?: "next" | "previous" }>({ open: null });

  const show = (next: number | null) => {
    clearTimeout(timer.current);
    setMenu((now) => {
      if (now.open === next) return now;
      const replaces = now.open !== null && next !== null;
      return { open: next, slide: replaces ? (next > now.open! ? "next" : "previous") : undefined };
    });
  };
  const close = () => show(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (open === null) return;
    const outside = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setMenu({ open: null });
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function onKeyDown(e: React.KeyboardEvent) {
    const items = [...nav.current!.querySelectorAll<HTMLElement>("[data-top]")];
    const at = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Escape" && open !== null) {
      items.find((el) => el.getAttribute("aria-expanded") === "true")?.focus();
      close();
    } else if (at >= 0 && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
      e.preventDefault();
      items[at + (e.key === "ArrowRight" ? 1 : -1)]?.focus();
    }
  }

  const plain = (label: string, href: string) => (
    <li>
      <Link
        href={href}
        data-top=""
        aria-current={pathname === href ? "page" : undefined}
        className={cn(item, pathname === href && current)}
      >
        {label}
      </Link>
    </li>
  );

  const group = (g: NavGroup, i: number) => {
    const here = pathname === g.overview.href || g.links.some((l) => l.href === pathname);
    const panel = `${id}-${i}`;
    return (
      <li
        key={g.label}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          clearTimeout(timer.current);
          if (open === i) return;
          timer.current = setTimeout(() => {
            hoverOpenedAt.current = Date.now();
            show(i);
          }, 80);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          clearTimeout(timer.current);
          timer.current = setTimeout(close, 180);
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && open === i) close();
        }}
      >
        <button
          type="button"
          data-top=""
          aria-expanded={open === i}
          aria-controls={panel}
          onClick={() => {
            // A click that follows straight after opening on hover should not shut it again.
            if (open === i && Date.now() - hoverOpenedAt.current < 500) return;
            show(open === i ? null : i);
          }}
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown") return;
            e.preventDefault();
            show(i);
            requestAnimationFrame(() => document.getElementById(panel)?.querySelector("a")?.focus());
          }}
          className={cn(item, "group/trigger", here && current)}
        >
          {g.label}
          <ChevronDown
            aria-hidden="true"
            className="ml-1.5 size-3 transition-transform duration-300 group-aria-expanded/trigger:rotate-180"
          />
        </button>
        <div
          id={panel}
          data-open={open === i ? "" : undefined}
          className="menu-panel absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3"
        >
          <Panel group={g} pathname={pathname} onChoose={close} />
        </div>
      </li>
    );
  };

  return (
    <nav ref={nav} aria-label="Main" data-slide={slide} onKeyDown={onKeyDown} className="relative max-lg:hidden">
      <ul className="flex items-center">
        {plain("Home", "/")}
        {plain("About", "/about")}
        {groups.map(group)}
        {plain("Digital Marketing", "/digital-marketing")}
      </ul>
    </nav>
  );
}
