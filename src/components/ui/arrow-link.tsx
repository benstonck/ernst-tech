import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Large button link with the arrow that moves on hover. */
export function ArrowLink({
  href,
  children,
  variant,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "inverse" | "outline";
}) {
  return (
    <Button asChild size="lg" variant={variant} className="group">
      <Link href={href}>
        {children}
        <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </Button>
  );
}
