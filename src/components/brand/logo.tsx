import Image from "next/image";
import Link from "next/link";
import dark from "../../../public/logos/ernst-logo.png";
import light from "../../../public/logos/ernst-logo-white.png";
import { cn } from "@/lib/utils";

export function Logo({
  tone = "dark",
  className,
  onClick,
}: {
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link href="/" onClick={onClick} className="shrink-0 rounded-sm" aria-label="ERNST Technologies, home">
      <Image
        src={tone === "dark" ? dark : light}
        alt=""
        loading="eager"
        sizes="160px"
        className={cn("h-11 w-auto", className)}
      />
    </Link>
  );
}
