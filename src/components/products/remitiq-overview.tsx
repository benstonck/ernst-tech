const flow = [
  { label: "Received", share: 68, color: "#00a79f" },
  { label: "Pending", share: 21, color: "#5b86e5" },
  { label: "Rejected", share: 11, color: "#d18a1f" },
];
const ageing = [
  { label: "0 to 30 days", share: 54 },
  { label: "31 to 60 days", share: 27 },
  { label: "61 to 90 days", share: 12 },
  { label: "Over 90 days", share: 7 },
];

/** Illustrative money flow and ageing. Sample shares that each add up to 100%. */
export function RemitIqOverview() {
  return (
    <div
      role="img"
      aria-label="Illustration of RemitIQ with sample data: 68% of claimed value received, 21% pending and 11% rejected, above a breakdown of outstanding balances by age"
      className="rounded-xl border border-white/15 bg-navy p-5 text-sm text-white sm:p-7"
    >
      <p className="text-base font-semibold">Where claimed value stands</p>
      <div className="mt-5 flex h-6 gap-0.5">
        {flow.map((f) => (
          <span
            key={f.label}
            className="first:rounded-l-sm last:rounded-r-sm"
            style={{ width: `${f.share}%`, background: f.color }}
          />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {flow.map((f) => (
          <div key={f.label}>
            <span className="flex items-center gap-2 text-white/70">
              <i className="size-2.5 shrink-0 rounded-sm" style={{ background: f.color }} /> {f.label}
            </span>
            <span className="mt-1 block font-heading text-2xl font-semibold sm:text-3xl">{f.share}%</span>
          </div>
        ))}
      </div>
      <p className="mt-7 border-t border-white/15 pt-5 text-base font-semibold">Outstanding by age</p>
      <div className="mt-4 grid gap-2.5">
        {ageing.map((a) => (
          <div key={a.label} className="grid grid-cols-[6.5rem_1fr] items-center gap-3">
            <span className="text-white/70">{a.label}</span>
            <span className="flex items-center gap-2.5 tabular-nums">
              <i className="h-3 rounded-r-sm bg-teal" style={{ width: `${a.share * 1.4}%` }} /> {a.share}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
