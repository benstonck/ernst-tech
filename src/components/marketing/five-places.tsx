"use client";

import { useId, useState } from "react";
import { ArrowDown, Heart, ImageIcon, MessageCircle, Search, Send } from "lucide-react";
import { cn } from "@/lib/utils";

function Place({
  service,
  href,
  className,
  children,
}: {
  service: string;
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <li className={cn("flex min-w-0 flex-col rounded-2xl p-5 sm:p-7", className)}>
      <div className="flex flex-1 flex-col justify-center">{children}</div>
      <a href={href} className="group mt-5 flex min-h-11 items-center justify-between gap-4 font-medium sm:mt-6">
        <span className="font-heading text-xl font-semibold tracking-tight">{service}</span>
        <ArrowDown className="size-5 shrink-0 transition-transform group-hover:translate-y-1" aria-hidden="true" />
      </a>
    </li>
  );
}

const sheet = "min-w-0 rounded-xl bg-white p-4 text-navy break-words sm:p-5";

/** The visitor types a company name and sees it in all five places at once. The name never leaves the page. */
export function FivePlaces() {
  const id = useId();
  const [typed, setTyped] = useState("");
  const name = typed.trim() || "Your Company";
  const initial = name[0].toUpperCase();

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-2">
        <label htmlFor={id} className="text-lede font-medium">
          Try it with your company name
        </label>
        <input
          id={id}
          value={typed}
          maxLength={28}
          autoComplete="off"
          spellCheck={false}
          placeholder="Your Company"
          onChange={(e) => setTyped(e.target.value)}
          className="h-14 w-full min-w-0 border-b-2 border-navy bg-transparent font-heading text-3xl font-semibold tracking-tight outline-none placeholder:text-navy/60 focus-visible:border-primary focus-visible:ring-0 sm:w-96 sm:text-4xl"
        />
      </div>
      <ul className="mt-9 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Place service="Search engine optimisation" href="#seo" className="bg-mist ring-1 ring-border lg:col-span-7">
          <div className="flex h-12 items-center gap-3 rounded-full bg-white px-5 text-muted-foreground ring-1 ring-border">
            <Search className="size-5 shrink-0" aria-hidden="true" /> what your customers search for
          </div>
          <p className="mt-5 text-sm text-muted-foreground">your website › home</p>
          <p className="mt-1 font-heading text-2xl font-semibold tracking-tight break-words text-primary">
            {name}: what we do and how to reach us
          </p>
          <p className="mt-1.5 text-muted-foreground">
            The page that answers the question, found because it is written and built to be found.
          </p>
        </Place>

        <Place
          service="Social media marketing"
          href="#social-media"
          className="bg-navy text-white lg:col-span-5 lg:row-span-2"
        >
          <div className={sheet}>
            <p className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="hexagon grid h-11 w-10 shrink-0 place-items-center bg-teal font-heading text-lg font-semibold"
              >
                {initial}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold break-words">{name}</span>
                <span className="block text-sm text-muted-foreground">Just now</span>
              </span>
            </p>
            <div className="mt-4 grid h-36 place-items-center rounded-lg bg-mint lg:h-52" aria-hidden="true">
              <ImageIcon className="size-12 text-primary" strokeWidth={1.25} />
            </div>
            <p className="mt-4">A look behind the scenes at {name}.</p>
            <p className="mt-3 flex gap-4 text-muted-foreground" aria-hidden="true">
              <Heart className="size-5" /> <MessageCircle className="size-5" /> <Send className="size-5" />
            </p>
          </div>
        </Place>

        <Place service="Online advertising" href="#advertising" className="bg-amber/30 lg:col-span-7">
          <div className={cn(sheet, "flex flex-wrap items-center justify-between gap-4")}>
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">Sponsored</p>
              <p className="mt-1 font-heading text-2xl font-semibold tracking-tight break-words">See what {name} can do</p>
              <p className="mt-1 text-muted-foreground">Shown to the people you choose to reach.</p>
            </div>
            <span className="rounded-lg bg-navy px-5 py-2.5 font-medium text-white">Learn more</span>
          </div>
        </Place>

        <Place service="Email marketing" href="#email" className="bg-teal-deep text-white lg:col-span-5">
          <div className={sheet}>
            <p className="border-b pb-3">
              <span className="text-muted-foreground">From</span> <span className="font-medium">{name}</span>
            </p>
            <p className="mt-3 font-heading text-xl font-semibold tracking-tight">This month at {name}</p>
            <p className="mt-1 text-muted-foreground">Hello, here is what is new and why it matters to you.</p>
          </div>
        </Place>

        <Place service="Content marketing" href="#content" className="bg-mint lg:col-span-7">
          <div className="grid items-center gap-5 sm:grid-cols-[1fr_9rem]">
            <div className="min-w-0">
              <p className="text-navy/75">Article by {name}</p>
              <p className="mt-2 font-heading text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] leading-tight font-semibold tracking-tight">
                Five questions to ask before you choose a supplier
              </p>
            </div>
            <div className="hexagon hidden h-40 w-36 bg-teal sm:block" aria-hidden="true" />
          </div>
        </Place>
      </ul>
      <p className="mt-5 text-muted-foreground">
        These are illustrations. The name you type stays on this page and is not sent anywhere.
      </p>
    </div>
  );
}
