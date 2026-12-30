import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import photo from "../../../public/images/consultation.jpg";

const reasons = [
  ["Built around your goals", "We start with what your business needs and tailor the solution to it."],
  ["Room to grow", "Systems are designed to scale, so they still fit when your company is larger."],
  [
    "One partner for all of it",
    "ERP, web development, IT consulting and digital marketing come from the same company.",
  ],
  ["Support that continues", "We stay involved after launch to keep your systems running smoothly."],
];

export function Why() {
  return (
    <section className="shell grid items-center gap-x-20 gap-y-12 py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-36">
      <Reveal from="left">
        <Image
          src={photo}
          alt="Two people in conversation across an office desk, one taking notes"
          placeholder="blur"
          sizes="(min-width: 1024px) 32rem, 92vw"
          className="aspect-4/3 w-full rounded-2xl object-cover object-[50%_30%] lg:aspect-4/5"
        />
      </Reveal>
      <div>
        <Reveal>
          <h2 className="max-w-[16ch] text-section">A technology partner that starts by listening.</h2>
        </Reveal>
        <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:mt-14">
          {reasons.map(([title, text], i) => (
            <Reveal key={title} delay={(i % 2) * 0.1}>
              <dt className="font-heading text-xl font-semibold tracking-tight">{title}</dt>
              <dd className="mt-2 text-muted-foreground">{text}</dd>
            </Reveal>
          ))}
        </dl>
        <Reveal className="mt-10">
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center font-medium text-primary underline decoration-2 underline-offset-6 hover:decoration-teal"
          >
            Read about ERNST Technologies
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
