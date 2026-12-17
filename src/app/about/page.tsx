import type { Metadata } from "next";
import Image from "next/image";
import { Frame } from "@/components/Frame";
import { InquireBand } from "@/components/InquireBand";
import { PageIntro } from "@/components/PageIntro";
import { SectionLabel } from "@/components/SectionLabel";
import { photo, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Mary Grag and the approach behind Mary Grag Events & Hospitality: personal planning, clear communication, and careful hospitality.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Personal service",
    text: "The person you meet at the start of planning is the person accountable for the event. Questions do not disappear into a queue.",
  },
  {
    title: "Hospitality first",
    text: "A beautiful room still has to feed people well, seat them comfortably, and leave the host free to be present.",
  },
  {
    title: "Creativity with restraint",
    text: "Decor, menu, and music are chosen for the occasion. The room should feel considered, not decorated for its own sake.",
  },
  {
    title: "Satisfaction you can see",
    text: "You review the direction before vendors are confirmed. Changes to guest count, menu, or timing are talked through in plain language.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="Planning with a name, not a desk.">
        Mary Grag Events & Hospitality is a personal practice for corporate
        hosts and private clients who want the evening looked after, from the
        first conversation to cleanup.
      </PageIntro>

      <section className="mx-auto grid w-full max-w-[1440px] items-start gap-14 px-6 pb-20 md:px-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-14 lg:pb-28">
        <div className="max-w-2xl">
          <p className="text-[1.15rem] leading-relaxed text-charcoal">
            Mary Grag plans gatherings around the people who will actually be in
            the room. The work is hospitality in the plain sense: a welcome that
            feels prepared, food served with care, and a timeline that does not
            make the host manage the staff.
          </p>
          <p className="mt-5 leading-relaxed text-ink">
            She stays with the planning. Menus can be shaped around dietary
            needs and cultural preferences. Budgets are discussed openly, and
            the proposal follows what you asked for — guest count, venue, and
            the services you want — rather than a package invented in advance.
          </p>
          <p className="mt-5 leading-relaxed text-ink">
            This page does not list awards, years in business, or client logos.
            The practice is the work in front of you: thoughtful planning,
            reliable communication, and coordination you can follow.
          </p>
          <p className="mt-8 font-serif text-3xl italic text-forest">{site.tagline}</p>
        </div>
        <figure>
          <div className="relative w-full max-w-[22rem]">
            <div className="absolute -bottom-4 -left-4 h-full w-full bg-beige" aria-hidden="true" />
            <Image
              src="/portrait/mary-grag.png"
              alt="Professional portrait of Mary Grag, wearing a black blazer and white shirt"
              width={336}
              height={336}
              priority
              className="relative w-full"
            />
          </div>
          <figcaption className="mt-6 max-w-[22rem] text-[0.68rem] uppercase tracking-[0.18em] text-ink">
            Mary Grag
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-beige bg-beige/50">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 lg:px-14">
          <SectionLabel>How the work feels</SectionLabel>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {principles.map((item) => (
              <article key={item.title} className="border-t border-forest/15 pt-5">
                <h2 className="font-serif text-3xl text-forest">{item.title}</h2>
                <p className="mt-3 max-w-md leading-relaxed text-ink">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:px-14 lg:py-28">
        <div className="lg:col-span-5">
          <SectionLabel>A note on photographs</SectionLabel>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-forest">
            The portrait is Mary. The rooms are inspiration.
          </h2>
          <p className="mt-5 leading-relaxed text-ink">
            Venue and table photographs across this site are licensed stock,
            chosen to show the kind of atmosphere we plan toward. They are
            labeled event inspiration. A gallery of verified, completed events
            will be added only when those photographs exist.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Frame
            src={photo("1550966871-3ed3cdb5ed0c")}
            alt="A dining room with tables set in white linen"
            sizes="(min-width: 1024px) 40vw, 100vw"
            ratio="aspect-[4/3]"
            caption="Event inspiration · a prepared dining room"
          />
        </div>
      </section>

      <InquireBand />
    </>
  );
}
