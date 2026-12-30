"use client";

import { useState } from "react";
import { MapPinned } from "lucide-react";
import { Button } from "@/components/ui/button";
import { mapEmbedUrl } from "@/data/site";

/** Google Maps loads only when asked for, which keeps the page fast and private until then. */
export function OfficeMap() {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <iframe
        src={mapEmbedUrl}
        title="Map showing Technohub 1, Block B, Dubai Silicon Oasis"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-full min-h-[26rem] w-full border-0 bg-mint lg:min-h-[34rem]"
      />
    );
  }
  return (
    <div className="relative grid min-h-[26rem] place-items-center overflow-hidden bg-teal-deep lg:min-h-[34rem]">
      <div aria-hidden="true" className="hexagon absolute h-[36rem] w-[32rem] bg-navy/12" />
      <div aria-hidden="true" className="hexagon absolute h-[25rem] w-[22rem] bg-navy/20" />
      <div className="relative flex flex-col items-center px-6 text-center text-white">
        <MapPinned className="size-16" strokeWidth={1.25} aria-hidden="true" />
        <p className="mt-4 font-heading text-3xl font-semibold tracking-tight">Dubai Silicon Oasis</p>
        <Button variant="inverse" size="lg" className="mt-6" onClick={() => setOpen(true)}>
          Show the map
        </Button>
        <p className="mt-4 text-sm">Loads Google Maps on this page.</p>
      </div>
    </div>
  );
}
