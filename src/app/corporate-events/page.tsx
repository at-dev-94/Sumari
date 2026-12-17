import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { InquireBand } from "@/components/InquireBand";
import { PageIntro } from "@/components/PageIntro";
import { SectionLabel } from "@/components/SectionLabel";
import { corporateOccasions } from "@/lib/content";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Corporate Events",
  description:
    "Corporate holiday parties, galas, executive dinners, launches, and conferences planned for groups of 50 to 150 guests and larger, subject to vendor availability.",
  alternates: { canonical: "/corporate-events" },
};

const scopes = [
  {
    title: "Gathering",
    range: "About 50–80 guests",
    text: "A focused reception or dinner: buffet or seated service, a bar plan, and someone managing the day.",
  },
  {
    title: "Celebration",
    range: "About 80–150 guests",
    text: "Holiday parties and appreciation events with decor direction, buffet stations, bar coordination, and optional DJ and photography.",
  },
  {
    title: "Gala & large format",
    range: "Above 150 guests",
    text: "Galas, launches, and conferences. Scale depends on the venue and on vendor availability, which we confirm before a proposal.",
  },
];

const included = [
  "Buffet catering scaled to the guest count",
  "Vegetarian and vegan menu options",
  "Pork-free menu options",
  "Professional bar coordination",
  "DJ entertainment",
  "Photography planning",
  "Decorations and table styling",
  "Setup and cleanup",
];

export default function CorporateEventsPage() {
  return (
    <>
      <PageIntro eyebrow="Corporate events" title="The company gathering, properly hosted.">
        Holiday parties, executive dinners, launches, and conferences planned
        as one evening: food, room, bar, and timing. Proposals are written for
        your guest count, venue, budget, and the services you actually need.
      </PageIntro>

      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <Frame
          src={photo("1676734627786-a3662ff6a243")}
          alt="Round banquet tables set with white linen, flowers, and plated salads"
          sizes="(min-width: 1024px) 90vw, 100vw"
          ratio="aspect-[16/8] md:aspect-[21/8]"
          caption="Event inspiration · banquet setting"
        />
      </div>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 lg:px-14">
        <SectionLabel>Occasions</SectionLabel>
        <h2 className="mt-5 max-w-xl font-serif text-5xl text-forest">
          What companies ask us to plan.
        </h2>
        <dl className="mt-12 divide-y divide-beige border-y border-beige">
          {corporateOccasions.map(([title, text]) => (
            <div key={title} className="grid gap-2 py-5 md:grid-cols-[16rem_1fr] md:gap-10">
              <dt className="font-serif text-2xl text-forest">{title}</dt>
              <dd className="text-ink md:pt-1">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-beige/60">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-6">
            <Frame
              src={photo("1515169067868-5387ec356754")}
              alt="Colleagues talking with drinks at a business reception"
              sizes="(min-width: 1024px) 45vw, 100vw"
              ratio="aspect-[4/5]"
              caption="Event inspiration · networking reception"
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionLabel>Scale</SectionLabel>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-forest md:text-5xl">
              Groups of 50 to 150, and larger when the room allows.
            </h2>
            <p className="mt-5 leading-relaxed text-ink">
              Holiday parties and receptions in this range are a natural fit.
              Larger events are welcome. Guest count, venue capacity, and vendor
              availability decide what is realistic, and we say so before you
              are asked to commit.
            </p>
            <p className="mt-4 leading-relaxed text-ink">
              Nothing on this page is a fixed package price. A written proposal
              follows the consultation and is built from the services you select.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 lg:px-14">
        <h2 className="font-serif text-5xl text-forest">Planning scopes</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {scopes.map((scope) => (
            <article key={scope.title} className="border-t border-forest pt-6">
              <h3 className="font-serif text-3xl text-forest">{scope.title}</h3>
              <p className="mt-2 text-[0.68rem] uppercase tracking-[0.16em] text-ink">
                {scope.range}
              </p>
              <p className="mt-4 leading-relaxed text-ink">{scope.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-beige">
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 py-20 md:px-10 lg:grid-cols-2 lg:px-14">
          <div>
            <SectionLabel>Often included</SectionLabel>
            <h2 className="mt-5 font-serif text-4xl text-forest">
              Food, bar, music, and the room.
            </h2>
            <ul className="mt-8 divide-y divide-beige border-y border-beige">
              {included.map((item) => (
                <li key={item} className="py-3 text-charcoal">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-ink">
              Menus can be adjusted for vegetarian, vegan, and pork-free
              preferences, and for other dietary needs you share during planning.
            </p>
          </div>
          <Frame
            src={photo("1540575467063-178a50c2df87")}
            alt="A conference audience seated in a large hall"
            sizes="(min-width: 1024px) 45vw, 100vw"
            ratio="aspect-[4/5]"
            caption="Event inspiration · business gathering"
          />
        </div>
      </section>

      <InquireBand />
    </>
  );
}
