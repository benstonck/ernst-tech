import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Built on <details>, so it needs no JavaScript and works with find-in-page.
 * Items that share a `name` close each other. The height animation is in globals.css.
 */
export function AccordionItem({
  name,
  title,
  className,
  titleClassName,
  children,
}: {
  name: string;
  title: string;
  className?: string;
  titleClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <details name={name} className={cn("accordion group/item border-b", className)}>
      <summary
        className={cn(
          "flex cursor-pointer list-none items-center justify-between gap-4 font-heading font-semibold tracking-tight transition-colors hover:text-primary [&::-webkit-details-marker]:hidden",
          titleClassName,
        )}
      >
        <h3>{title}</h3>
        <ChevronDown
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open/item:rotate-180"
        />
      </summary>
      {children}
    </details>
  );
}
