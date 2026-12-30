import { cn } from "@/lib/utils";

const claims = [
  { id: "CLM-2041", stage: "Resubmission", age: "42 days", state: "Rejected" },
  { id: "CLM-2067", stage: "Coding", age: "12 days", state: "Check code" },
  { id: "CLM-2093", stage: "Submission", age: "3 days", state: "Ready" },
  { id: "CLM-2098", stage: "Remittance", age: "2 days", state: "Matched" },
];
const dot: Record<string, string> = { Rejected: "bg-destructive", "Check code": "bg-amber" };

/** Illustrative work queue, oldest claims first. */
export function ErnixQueue() {
  return (
    <div
      role="img"
      aria-label="Illustration of the Ernix work queue with four sample claims sorted by age"
      className="overflow-hidden rounded-xl border bg-white text-sm text-navy shadow-[0_30px_60px_-34px_rgb(8_25_43/0.4)]"
    >
      <div className="flex items-center justify-between border-b px-4 py-3.5 sm:px-5">
        <span className="text-base font-semibold">Work queue</span>
        <span className="rounded-md bg-mint px-2.5 py-1 font-medium text-primary">Oldest first</span>
      </div>
      <div className="grid grid-cols-[1.1fr_1fr_1.1fr] gap-3 px-4 py-2.5 text-muted-foreground sm:grid-cols-[1.1fr_1.2fr_0.8fr_1.1fr] sm:px-5">
        <span>Claim</span>
        <span className="max-sm:hidden">Stage</span>
        <span>Age</span>
        <span>Status</span>
      </div>
      {claims.map((c, i) => (
        <div
          key={c.id}
          className={cn(
            "grid grid-cols-[1.1fr_1fr_1.1fr] items-center gap-3 border-t px-4 py-3.5 tabular-nums sm:grid-cols-[1.1fr_1.2fr_0.8fr_1.1fr] sm:px-5",
            i === 0 && "bg-mint/50",
          )}
        >
          <span className="font-medium">{c.id}</span>
          <span className="max-sm:hidden">{c.stage}</span>
          <span>{c.age}</span>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <i className={cn("size-2 shrink-0 rounded-full", dot[c.state] ?? "bg-teal")} /> {c.state}
          </span>
        </div>
      ))}
    </div>
  );
}
