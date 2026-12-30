"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies the address for people whose email is not set up on this device. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="flex h-13 items-center gap-2.5 rounded-lg px-4 font-medium ring-1 ring-white/35 transition-colors hover:bg-white/10"
    >
      {state === "copied" ? (
        <Check className="size-5 text-teal" aria-hidden="true" />
      ) : (
        <Copy className="size-5" aria-hidden="true" />
      )}
      <span aria-live="polite">{{ idle: "Copy address", copied: "Copied", failed: "Could not copy" }[state]}</span>
    </button>
  );
}
