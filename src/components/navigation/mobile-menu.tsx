"use client";

import Link from "next/link";
import { useId, useRef } from "react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { AccordionItem } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { products, solutions } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const row = "flex min-h-14 items-center border-b font-heading text-xl font-semibold tracking-tight";

/** A modal <dialog>: the browser traps focus, closes on Escape and returns focus to the button. */
export function MobileMenu({ pathname }: { pathname: string }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  const plain = (label: string, href: string) => (
    <Link
      href={href}
      onClick={close}
      aria-current={pathname === href ? "page" : undefined}
      className={cn(row, pathname === href && "text-primary")}
    >
      {label}
    </Link>
  );

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="-mr-2 lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={(e) => {
          // Safari does not focus a tapped button, and focus returns here when the menu closes.
          e.currentTarget.focus();
          dialog.current?.showModal();
        }}
      >
        <Menu className="size-6" aria-hidden="true" />
      </Button>
      <dialog
        ref={dialog}
        id={id}
        aria-label="Menu"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none flex-col bg-white text-navy shadow-lg open:flex sm:max-w-md"
      >
        <div className="flex h-18 shrink-0 items-center justify-between border-b px-5">
          <Logo onClick={close} />
          <Button variant="ghost" size="icon" className="-mr-2" aria-label="Close menu" onClick={close}>
            <X className="size-6" aria-hidden="true" />
          </Button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-6">
          {plain("Home", "/")}
          {plain("About", "/about")}
          {[solutions, products].map((g) => (
            <AccordionItem key={g.label} name="mobile-menu" title={g.label} titleClassName="min-h-14 text-xl">
              <div className="pb-4">
                <ul className="border-l-2 border-teal pl-4">
                  {[...g.links, { ...g.overview, description: "" }].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        onClick={close}
                        aria-current={pathname === l.href ? "page" : undefined}
                        className="flex min-h-12 flex-col justify-center py-1.5 aria-[current=page]:text-primary"
                      >
                        <span className="font-medium">{l.label}</span>
                        {l.description && <span className="text-sm text-muted-foreground">{l.description}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </AccordionItem>
          ))}
          {plain("Digital Marketing", "/digital-marketing")}
        </nav>

        <div className="grid shrink-0 gap-2 border-t bg-mist p-5">
          <Button asChild size="lg">
            <Link href="/contact" onClick={close}>
              Contact us
            </Link>
          </Button>
          <div className="flex gap-2 *:flex-1">
            {site.phone && (
              <Button asChild size="lg" variant="outline">
                <a href={site.phone.href}>
                  <Phone aria-hidden="true" /> Call now
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" /> Email us
              </a>
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
