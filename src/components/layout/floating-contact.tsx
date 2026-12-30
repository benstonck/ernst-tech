"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Mail, MessageSquareText, PencilLine, Phone, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const option = "flex min-h-12 items-center gap-3 rounded-lg px-3 text-base font-medium transition-colors hover:bg-mint";

/** Previous pages can stay in the document while hidden, so pick the form that is on screen. */
const visibleForm = () =>
  [...document.querySelectorAll<HTMLElement>("[data-contact-form]")].find((el) => el.offsetParent !== null);

/** Appears once the hero has scrolled away and steps aside when the enquiry form is in view. */
export function FloatingContact() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const form = visibleForm()?.getBoundingClientRect();
      const formInView = form ? form.top < innerHeight * 0.85 && form.bottom > 0 : false;
      const next = scrollY > 480 && !formInView && !(form && form.bottom <= 0);
      setShown(next);
      if (!next) panel.current?.hidePopover?.();
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [pathname]);

  function goToForm(event: React.MouseEvent) {
    const form = visibleForm();
    if (!form) return;
    event.preventDefault();
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
    // The form may still be loading, so keep trying for a moment.
    let tries = 0;
    const focusForm = () => {
      const input = form.querySelector<HTMLElement>("[data-first-field]");
      if (input) input.focus({ preventScroll: true });
      else if (tries++ < 20) setTimeout(focusForm, 150);
    };
    focusForm();
  }

  return (
    <div
      inert={!shown}
      className={cn(
        "fixed right-4 bottom-4 z-30 transition-[opacity,translate] duration-300 ease-out-soft sm:right-6 sm:bottom-6",
        shown ? "opacity-100" : "translate-y-6 opacity-0",
      )}
    >
      <button
        type="button"
        popoverTarget={id}
        className="flex h-14 items-center gap-2.5 rounded-xl bg-primary px-4.5 font-medium sm:px-5 text-white shadow-[0_12px_32px_-8px_rgb(8_25_43/0.45)] ring-1 ring-white/25 transition-colors hover:bg-navy"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <MessageSquareText className="size-5" aria-hidden="true" />}
        <span className="max-sm:sr-only">Contact</span>
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="group"
        aria-label="Contact options"
        onToggle={(e) => setOpen(e.newState === "open")}
        className="pop-up fixed inset-auto right-4 bottom-[5.125rem] m-0 w-72 flex-col rounded-xl bg-white p-2 text-navy shadow-md ring-1 ring-navy/10 sm:right-6 sm:bottom-[5.625rem]"
      >
        <Link
          href="/contact"
          onClick={(e) => {
            goToForm(e);
            panel.current?.hidePopover();
          }}
          className={option}
        >
          <PencilLine className="size-5 text-primary" aria-hidden="true" /> Send an enquiry
        </Link>
        <a href={`mailto:${site.email}`} className={option}>
          <Mail className="size-5 text-primary" aria-hidden="true" /> Email us
        </a>
        {site.phone && (
          <a href={site.phone.href} className={option}>
            <Phone className="size-5 text-primary" aria-hidden="true" /> Call {site.phone.display}
          </a>
        )}
      </div>
    </div>
  );
}
