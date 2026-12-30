import { Reveal } from "@/components/motion/reveal";

const stages = [
  {
    title: "Prior authorisation",
    text: "Requests raised and tracked",
    place: "lg:col-start-1 lg:row-start-1 lg:text-right",
  },
  { title: "Medical coding", text: "Checked by built-in validation", place: "lg:col-start-3 lg:row-start-1" },
  { title: "Claim submission", text: "Files created and batches managed", place: "lg:col-start-3 lg:row-start-2" },
  { title: "Remittance", text: "Payments matched to claims", place: "lg:col-start-3 lg:row-start-3" },
  {
    title: "Denials",
    text: "Reviewed, corrected and resubmitted",
    place: "lg:col-start-1 lg:row-start-3 lg:text-right",
  },
  { title: "Ageing", text: "Oldest claims assigned first", place: "lg:col-start-1 lg:row-start-2 lg:text-right" },
];
const corners = [
  [120, 26],
  [320, 26],
  [424, 200],
  [320, 374],
  [120, 374],
  [16, 200],
];

/** Six stages, six sides: the claim cycle drawn as the hexagon from the logo. */
export function ClaimCycle() {
  return (
    <ol className="grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1fr)_27rem_minmax(0,1fr)] lg:grid-rows-3 lg:gap-y-0">
      <li
        aria-hidden="true"
        className="mx-auto w-full max-w-72 max-lg:mb-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:max-w-none"
      >
        <Reveal from="draw">
          <svg viewBox="0 0 440 400" className="w-full overflow-visible">
            <polygon points={corners.join(" ")} className="fill-navy-soft stroke-white/20" strokeWidth="4" />
            <path
              pathLength="1"
              className="draw-line"
              d={`M${corners.map((c) => c.join(" ")).join("L")}Z`}
              fill="none"
              stroke="#00a79f"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            {corners.map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="21" className="fill-white" />
                <text x={x} y={y + 7} textAnchor="middle" className="fill-navy font-heading text-xl font-semibold">
                  {i + 1}
                </text>
              </g>
            ))}
            <text
              x="220"
              y="194"
              textAnchor="middle"
              className="fill-white font-heading text-3xl font-semibold tracking-tight"
            >
              One claim,
            </text>
            <text
              x="220"
              y="230"
              textAnchor="middle"
              className="fill-white font-heading text-3xl font-semibold tracking-tight"
            >
              always in view
            </text>
          </svg>
        </Reveal>
      </li>
      {stages.map((s, i) => (
        <li key={s.title} className={`self-center max-lg:flex max-lg:gap-4 lg:nth-[n]:py-6 ${s.place}`}>
          <span className="font-heading text-2xl font-semibold text-teal lg:hidden">{i + 1}</span>
          <div>
            <h3 className="text-2xl tracking-tight">{s.title}</h3>
            <p className="mt-1 text-white/70">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
