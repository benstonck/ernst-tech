"use client";

import { useState } from "react";
import { CalendarClock, FileCheck2, Reply, ScanText, Send, WalletCards } from "lucide-react";
import { AppWindow } from "@/components/products/frame";
import { cn } from "@/lib/utils";

type Tone = "good" | "wait" | "bad";
type Row = [first: string, second: string, third: string, status: string, tone: Tone];

const dots: Record<Tone, string> = { good: "bg-teal", wait: "bg-amber", bad: "bg-destructive" };

const modules: {
  name: string;
  icon: typeof Send;
  text: string;
  columns: [string, string, string];
  rows: Row[];
}[] = [
  {
    name: "Prior authorisation",
    icon: FileCheck2,
    text: "Raise and track e-authorisation requests and resubmissions.",
    columns: ["Request", "Service", "Raised"],
    rows: [
      ["AUTH-310", "Scan", "Today", "Waiting", "wait"],
      ["AUTH-307", "Procedure", "Yesterday", "Approved", "good"],
      ["AUTH-302", "Consultation", "2 days ago", "Resubmit", "bad"],
      ["AUTH-298", "Lab test", "3 days ago", "Approved", "good"],
    ],
  },
  {
    name: "Medical coding",
    icon: ScanText,
    text: "Built-in validation checks the coding before a claim leaves your facility.",
    columns: ["Claim", "Line", "Service"],
    rows: [
      ["CLM-2067", "1", "Consultation", "Valid", "good"],
      ["CLM-2067", "2", "Lab test", "Code missing", "bad"],
      ["CLM-2071", "1", "Procedure", "Valid", "good"],
      ["CLM-2074", "1", "Scan", "In review", "wait"],
    ],
  },
  {
    name: "Claim submission",
    icon: Send,
    text: "Create claim files, validate them and manage every batch.",
    columns: ["Batch", "Claims", "Created"],
    rows: [
      ["Batch 118", "24", "Today", "Validating", "wait"],
      ["Batch 117", "31", "Yesterday", "Submitted", "good"],
      ["Batch 116", "18", "2 days ago", "Submitted", "good"],
      ["Batch 115", "27", "3 days ago", "Submitted", "good"],
    ],
  },
  {
    name: "Remittance advice",
    icon: WalletCards,
    text: "Import remittances and reconcile payments with claims and invoices.",
    columns: ["Remittance", "Claim", "Paid"],
    rows: [
      ["REM-552", "CLM-2098", "AED 1,240", "Matched", "good"],
      ["REM-551", "CLM-2095", "AED 380", "Matched", "good"],
      ["REM-549", "CLM-2088", "AED 615", "Part paid", "wait"],
      ["REM-547", "CLM-2080", "AED 920", "Matched", "good"],
    ],
  },
  {
    name: "Denials",
    icon: Reply,
    text: "Review denial codes, find the issue and resubmit one claim or many.",
    columns: ["Claim", "Reason", "Code"],
    rows: [
      ["CLM-2041", "Approval missing", "D-01", "To correct", "bad"],
      ["CLM-2046", "Coding mismatch", "D-02", "Corrected", "wait"],
      ["CLM-2052", "Duplicate claim", "D-04", "To correct", "bad"],
      ["CLM-2039", "Approval missing", "D-01", "Resubmitted", "good"],
    ],
  },
  {
    name: "Ageing and queues",
    icon: CalendarClock,
    text: "Assign claims to your team and start with the oldest.",
    columns: ["Claim", "Assigned to", "Age"],
    rows: [
      ["CLM-2041", "Biller 1", "42 days", "Overdue", "bad"],
      ["CLM-2052", "Biller 2", "35 days", "Overdue", "bad"],
      ["CLM-2067", "Coder 1", "12 days", "In work", "wait"],
      ["CLM-2093", "Biller 1", "3 days", "On track", "good"],
    ],
  },
];

const grid = "grid grid-cols-[1fr_1.15fr_1.1fr] items-center gap-3 px-5 sm:grid-cols-[1fr_1.2fr_1fr_1fr] sm:px-8";

/** The whole product in one window: pick a part of the revenue cycle to see its screen. */
export function Workspace() {
  const [open, setOpen] = useState(0);
  const screen = modules[open];
  return (
    <AppWindow name="Ernix">
      <div className="grid grid-cols-1 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <div
          role="group"
          aria-label="Parts of Ernix"
          className="grid grid-cols-2 gap-1 border-b bg-mist p-2.5 sm:grid-cols-3 lg:grid-cols-1 lg:content-start lg:border-r lg:border-b-0 lg:p-4"
        >
          {modules.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === open}
              onClick={() => setOpen(i)}
              className="flex min-h-12 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left leading-tight font-medium transition-colors hover:bg-mint aria-pressed:bg-primary aria-pressed:text-white max-sm:text-sm lg:px-3.5"
            >
              <Icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" /> {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="min-h-[25rem] sm:min-h-96">
          <div key={open} className="rise-in">
            <div className="px-5 pt-6 pb-5 sm:px-8 sm:pt-8">
              <h2 className="text-2xl tracking-tight">{screen.name}</h2>
              <p className="mt-1.5 text-muted-foreground">{screen.text}</p>
            </div>
            <div className="text-sm tabular-nums sm:text-base">
              <div className={cn(grid, "border-y bg-mist/70 py-2.5 text-sm text-muted-foreground")}>
                <span>{screen.columns[0]}</span>
                <span>{screen.columns[1]}</span>
                <span className="max-sm:hidden">{screen.columns[2]}</span>
                <span>Status</span>
              </div>
              {screen.rows.map(([a, b, c, status, tone]) => (
                <div key={a + b} className={cn(grid, "min-h-14 border-b py-2 last:border-b-0")}>
                  <span className="font-medium">{a}</span>
                  <span>{b}</span>
                  <span className="max-sm:hidden">{c}</span>
                  <span className="flex items-center gap-2">
                    <i aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", dots[tone])} /> {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}
