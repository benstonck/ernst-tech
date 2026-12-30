import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found | ERNST Technologies" };

export default function NotFound() {
  return (
    <section className="shell py-28 lg:py-40">
      <h1 className="max-w-[16ch] text-title">This page does not exist.</h1>
      <p className="mt-5 max-w-[48ch] text-lede text-muted-foreground">
        The address may have changed when we rebuilt the site. Try the solutions or products pages, or go back to the
        start.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/">Go to the homepage</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/products">See our products</Link>
        </Button>
      </div>
    </section>
  );
}
