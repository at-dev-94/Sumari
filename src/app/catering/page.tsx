import type { Metadata } from "next";
import { Frame } from "@/components/Frame";
import { InquireBand } from "@/components/InquireBand";
import { PageIntro } from "@/components/PageIntro";
import { cateringChapters } from "@/lib/content";

export const metadata: Metadata = {
  title: "Catering & Hospitality",
  description:
    "Buffet dining, passed appetizers, salads, mains, vegetarian and vegan menus, pork-free options, desserts, bar service, and serving staff coordination.",
  alternates: { canonical: "/catering" },
};

export default function CateringPage() {
  return (
    <>
      <PageIntro eyebrow="Catering & hospitality" title="Food that suits the room and the guests.">
        Menus are written for the event: dietary requirements, cultural
        preferences, the style of service, and the budget. The photographs
        here show the kind of dining we coordinate. They are inspiration, not
        a fixed menu.
      </PageIntro>

      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        {cateringChapters.map((chapter, index) => {
          const reversed = index % 2 === 1;
          return (
            <article
              key={chapter.title}
              className="grid items-center gap-8 border-t border-beige py-14 lg:grid-cols-12 lg:gap-16 lg:py-20"
            >
              <div className={reversed ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-6"}>
                <Frame
                  src={chapter.image}
                  alt={chapter.alt}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  ratio={index % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}
                  caption="Event inspiration"
                />
              </div>
              <div className={reversed ? "lg:col-span-5 lg:col-start-1 lg:row-start-1" : "lg:col-span-5 lg:col-start-8"}>
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-ink">
                  0{index + 1}
                </p>
                <h2 className="mt-3 font-serif text-4xl text-forest md:text-5xl">
                  {chapter.title}
                </h2>
                <p className="mt-5 text-[1.05rem] leading-relaxed text-ink">{chapter.text}</p>
              </div>
            </article>
          );
        })}
      </div>

      <section className="bg-beige/70">
        <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-6 py-16 md:px-10 lg:grid-cols-[1fr_1fr] lg:px-14 lg:py-24">
          <h2 className="font-serif text-4xl leading-tight text-forest md:text-5xl">
            Customized around how your guests eat.
          </h2>
          <div className="max-w-xl space-y-4 leading-relaxed text-ink">
            <p>
              Tell us about vegetarian and vegan counts, pork-free requirements,
              allergies, and dishes that matter to the group for cultural or
              family reasons. Those notes shape the menu before it is proposed.
            </p>
            <p>
              Service style changes the kitchen plan. A standing reception, a
              seated dinner, and a long buffet are staffed differently. Budget
              decides portion, presentation, and how many stations make sense.
            </p>
            <p>
              Beverage service and bartenders are coordinated with the meal, so
              the bar and the buffet are not planned as strangers to each other.
            </p>
          </div>
        </div>
      </section>

      <InquireBand />
    </>
  );
}
