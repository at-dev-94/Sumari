import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { InquireBand } from "@/components/InquireBand";
import { PageIntro } from "@/components/PageIntro";
import { SectionLabel } from "@/components/SectionLabel";
import { privateOccasions } from "@/lib/content";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Private Celebrations",
  description:
    "Birthdays, anniversaries, family holidays, and private dinners planned with the same care as a corporate event, scaled to your table.",
  alternates: { canonical: "/private-celebrations" },
};

export default function PrivateCelebrationsPage() {
  return (
    <>
      <PageIntro eyebrow="Private celebrations" title="A table set for the people who matter.">
        Birthdays, anniversaries, family holidays, and dinners at home or in a
        reserved room. The planning is personal, and the hospitality is as
        careful as it would be for a company event.
      </PageIntro>

      <section className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 pb-8 md:px-10 lg:grid-cols-12 lg:px-14">
        <div className="lg:col-span-5 lg:order-2">
          <SectionLabel>At home or away</SectionLabel>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-forest">
            The room can be yours, or one we help you use well.
          </h2>
          <p className="mt-5 leading-relaxed text-ink">
            Some celebrations belong in a house. Others need a private dining
            room or a small hall. We plan service, menu, and styling for the
            place you have, including setup and cleanup so the host is not the
            one clearing plates.
          </p>
          <p className="mt-4 leading-relaxed text-ink">
            Guest counts vary. Tell us who is coming, what they eat, and the
            feeling you want — seated and long, or a toast and a grazing table.
          </p>
        </div>
        <div className="lg:col-span-6 lg:order-1">
          <Frame
            src={photo("1536392706976-e486e2ba97af")}
            alt="A candlelit dinner table set with flowers and glassware"
            sizes="(min-width: 1024px) 48vw, 100vw"
            ratio="aspect-[4/5]"
            caption="Event inspiration · evening celebration"
          />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-16 md:px-10 lg:px-14">
        <dl className="divide-y divide-beige border-y border-beige">
          {privateOccasions.map(([title, text]) => (
            <div key={title} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr] md:gap-10">
              <dt className="font-serif text-2xl text-forest">{title}</dt>
              <dd className="max-w-xl text-ink md:pt-1">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-forest text-ivory">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-20 md:px-10 lg:grid-cols-3 lg:px-14">
          {[
            ["Menu", "Family dishes, a formal dinner, or a mix. Vegetarian, vegan, and pork-free plates are planned in from the start."],
            ["The room", "Flowers, candlelight, and a winter or holiday palette when the date calls for it. Styling stays in proportion to the space."],
            ["The day", "Staffing, a bar if you want one, music, photography, and a timeline that lets you sit at your own table."],
          ].map(([title, text]) => (
            <article key={title}>
              <h2 className="border-t border-gold pt-5 font-serif text-3xl">{title}</h2>
              <p className="mt-4 leading-relaxed text-ivory/80">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] gap-6 px-6 py-16 md:grid-cols-2 md:px-10 lg:px-14">
        <Frame
          src={photo("1578985545062-69928b1d9587")}
          alt="A chocolate celebration cake on a stand"
          sizes="(min-width: 768px) 45vw, 100vw"
          ratio="aspect-[4/5]"
          caption="Event inspiration · celebration cake"
        />
        <Frame
          src={photo("1740120424442-ccd013ec9581")}
          alt="White roses and candles along a set dining table"
          sizes="(min-width: 768px) 45vw, 100vw"
          ratio="aspect-[4/5]"
          caption="Event inspiration · floral centerpiece"
        />
      </section>

      <InquireBand />
    </>
  );
}
