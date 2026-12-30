import { cn } from "@/lib/utils";

/**
 * The curly brace from the ERNST logo: one point that opens to many things.
 * Built in stretchable pieces so it always matches the height (or width) of
 * whatever it groups. Colour comes from `currentColor`.
 */
export function Brace({ direction = "right", className }: { direction?: "right" | "down"; className?: string }) {
  const down = direction === "down";
  const line = down ? "-mx-px h-1.5 flex-1 self-start mt-[21px]" : "-my-px w-1.5 flex-1 self-start ml-[21px]";
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 6 } as const;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none flex text-teal", down ? "h-14 w-full" : "w-14 flex-col", className)}
    >
      {down ? (
        <>
          <svg width="33" height="56" viewBox="0 0 33 56" className="shrink-0">
            <path d="M8 48V40Q8 24 33 24" {...stroke} />
            <circle cx="8" cy="48" r="8" fill="currentColor" />
          </svg>
          <span className={cn(line, "bg-current")} />
          <svg width="60" height="56" viewBox="0 0 60 56" className="shrink-0">
            <path d="M0 24Q30 24 30 2Q30 24 60 24" {...stroke} />
          </svg>
          <span className={cn(line, "bg-current")} />
          <svg width="33" height="56" viewBox="0 0 33 56" className="shrink-0">
            <path d="M25 48V40Q25 24 0 24" {...stroke} />
            <circle cx="25" cy="48" r="8" fill="currentColor" />
          </svg>
        </>
      ) : (
        <>
          <svg width="56" height="33" viewBox="0 0 56 33" className="shrink-0">
            <path d="M48 8H40Q24 8 24 33" {...stroke} />
            <circle cx="48" cy="8" r="8" fill="currentColor" />
          </svg>
          <span className={cn(line, "bg-current")} />
          <svg width="56" height="60" viewBox="0 0 56 60" className="shrink-0">
            <path d="M24 0Q24 30 2 30Q24 30 24 60" {...stroke} />
          </svg>
          <span className={cn(line, "bg-current")} />
          <svg width="56" height="33" viewBox="0 0 56 33" className="shrink-0">
            <path d="M48 25H40Q24 25 24 0" {...stroke} />
            <circle cx="48" cy="25" r="8" fill="currentColor" />
          </svg>
        </>
      )}
    </div>
  );
}
