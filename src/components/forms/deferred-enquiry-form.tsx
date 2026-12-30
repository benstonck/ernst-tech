"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import type { Interest } from "@/lib/enquiry";

const EnquiryForm = lazy(() => import("./enquiry-form").then((m) => ({ default: m.EnquiryForm })));

/** Fetches the form and its validation code shortly before the visitor reaches it. */
export function DeferredEnquiryForm({ interest, demo }: { interest?: Interest; demo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || near) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: "1200px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [near]);

  return (
    <div ref={ref} data-contact-form="" className="min-h-[45.5rem] sm:min-h-[34.75rem]">
      <noscript>
        <p>This form needs JavaScript. You can reach us at {site.email} instead.</p>
      </noscript>
      <Suspense>{near && <EnquiryForm interest={interest} demo={demo} />}</Suspense>
    </div>
  );
}
