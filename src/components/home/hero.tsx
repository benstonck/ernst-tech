import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroModules } from "@/components/home/hero-modules";
import { Button } from "@/components/ui/button";

const headline = "Software that fits how your business runs.".split(" ");

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="hexagon absolute top-1/2 right-0 -z-10 h-[62rem] w-[54rem] translate-x-[42%] -translate-y-1/2 bg-linear-to-b from-mint to-mist max-lg:top-auto max-lg:bottom-0 max-lg:translate-y-[18%] xl:translate-x-[28%]"
      />
      <div className="shell grid content-center items-center gap-x-6 gap-y-7 pt-12 pb-20 lg:min-h-[min(46rem,calc(100dvh-6.75rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,33rem)] lg:py-14">
        <div>
          <h1 className="max-w-[12ch] text-display">
            {headline.map((word, i) => (
              <span key={word}>
                <span className="rise-in inline-block" style={{ "--delay": `${i * 45}ms` } as React.CSSProperties}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[46ch] text-lede text-muted-foreground">
            ERNST Technologies designs, builds and supports ERP systems, web applications and healthcare software from
            Dubai.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="group">
              <Link href="/contact">
                Discuss your project
                <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products">See our products</Link>
            </Button>
          </div>
        </div>
        <div>
          <HeroModules />
          <p className="mt-3 text-sm text-muted-foreground lg:pl-19">Interface drawings are illustrative.</p>
        </div>
      </div>
    </section>
  );
}
