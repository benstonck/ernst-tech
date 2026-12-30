"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { DesktopMenu } from "@/components/navigation/desktop-menu";
import { MobileMenu } from "@/components/navigation/mobile-menu";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 border-b bg-white/97 backdrop-blur-md"
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Logo />
        <DesktopMenu pathname={pathname} />
        <div className="flex items-center gap-2">
          <Button asChild className="max-sm:hidden">
            <Link href="/contact">Contact us</Link>
          </Button>
          <MobileMenu pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
