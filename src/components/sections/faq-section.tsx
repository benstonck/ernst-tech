import { Reveal } from "@/components/motion/reveal";
import { AccordionItem } from "@/components/ui/accordion";

export function FaqSection({ title, items }: { title: string; items: [question: string, answer: string][] }) {
  return (
    <section className="shell grid gap-x-16 gap-y-10 py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:py-32">
      <Reveal>
        <h2 className="max-w-[12ch] text-section">{title}</h2>
      </Reveal>
      <div className="border-t">
        {items.map(([q, a]) => (
          <AccordionItem key={q} name="faq" title={q} titleClassName="py-5 text-lg sm:text-xl">
            <p className="max-w-[62ch] pb-6 leading-relaxed text-muted-foreground">{a}</p>
          </AccordionItem>
        ))}
      </div>
    </section>
  );
}
