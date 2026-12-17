import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Frame } from "@/components/Frame";
import { Gallery } from "@/components/Gallery";
import { InquireBand } from "@/components/InquireBand";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { ServiceRows } from "@/components/ServiceRows";
import { commitments, galleryItems, processSteps } from "@/lib/content";
import { photo, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Mary Grag Events & Hospitality · Event Planning",
  },
  description:
    "From corporate gatherings to private celebrations, Mary Grag Events & Hospitality plans the room, the menu, and the day itself.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = galleryItems.filter((item) => item.featured);

  return (
    <>
      <section className="grid lg:min-h-[calc(100svh-7.25rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="order-2 flex flex-col justify-between bg-forest px-6 py-12 text-ivory md:px-10 lg:order-1 lg:px-14 lg:py-16">
          <SectionLabel tone="ivory">{site.name}</SectionLabel>
          <div className="mt-12 lg:mt-0">
            <h1 className="max-w-xl font-serif text-[3.3rem] leading-[1.02] sm:text-6xl xl:text-[4.6rem]">
              Exceptional Events. Effortlessly Executed.
            </h1>
            <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-ivory/85">
              From sophisticated corporate gatherings to unforgettable private
              celebrations, we bring thoughtful planning, creative design, and
              seamless coordination together to create meaningful experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="light">
                Plan Your Event
              </ButtonLink>
              <ButtonLink href="/services" variant="lightGhost">
                Explore Our Services
              </ButtonLink>
            </div>
          </div>
          <p className="mt-12 font-serif text-2xl italic text-ivory/80">{site.tagline}</p>
        </div>
        <div className="relative order-1 min-h-[58vh] lg:order-2 lg:min-h-full">
          <Image
            src={photo("1519167758481-83f550bb49b3")}
            alt="A banquet hall with round tables, white linens, and chandelier lighting"
            fill
            priority
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-[62%_center]"
          />
          <p className="absolute bottom-5 left-5 bg-ivory px-3 py-2 text-[0.64rem] uppercase tracking-[0.18em] text-forest">
            Event inspiration
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] items-end gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28 lg:px-14">
        <Reveal className="lg:col-span-6">
          <SectionLabel>Introduction</SectionLabel>
          <h2 className="mt-5 font-serif text-5xl leading-[1.04] text-forest sm:text-6xl">
            Your Vision. Every Detail.
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
          <p className="text-[1.05rem] leading-relaxed text-ink">
            Mary Grag Events & Hospitality is a personal planning practice for
            companies and private hosts. We design the gathering, keep the
            communication direct, and coordinate the hospitality so the day
            holds together.
          </p>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink">
            The work covers the room, the menu, the bar, the music, and the
            timing. You stay close to the decisions. We stay with the details.
          </p>
          <Link
            href="/about"
            className="group mt-7 inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.18em] text-forest"
          >
            About the practice
            <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-14" />
          </Link>
        </Reveal>
      </section>

      <section className="bg-beige/70">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 lg:px-14 lg:py-24">
          <div className="max-w-2xl">
            <SectionLabel>Services</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[1.04] text-forest sm:text-6xl">
              What we hold for you.
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-ink">
              Choose full planning or the parts of the evening you want
              coordinated. Each service below opens into a fuller description.
            </p>
          </div>
          <div className="mt-6">
            <ServiceRows />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <SectionLabel>Featured event inspiration</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[1.04] text-forest sm:text-6xl">
              Rooms, tables, and evenings.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink">
            These photographs are licensed stock, gathered to show atmosphere.
            They are not a portfolio of completed Mary Grag events.
          </p>
        </div>
        <div className="mt-12">
          <Gallery items={featured} />
        </div>
        <div className="mt-4">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.18em] text-forest"
          >
            View the full gallery
            <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-14" />
          </Link>
        </div>
      </section>

      <section className="bg-forest text-ivory">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 lg:px-14 lg:py-28">
          <SectionLabel tone="ivory">Planning process</SectionLabel>
          <h2 className="mt-5 max-w-2xl font-serif text-5xl leading-[1.04] sm:text-6xl">
            Attention, from the first call to the last chair.
          </h2>
          <p className="mt-5 max-w-xl text-ivory/80 leading-relaxed">
            You work with the practice directly. The same conversation that
            starts the plan is the one that carries it through event day.
          </p>
          <ol className="mt-14 grid gap-10 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.number} className="border-t border-gold/70 pt-6">
                <p className="font-serif text-4xl text-gold">{step.number}</p>
                <h3 className="mt-4 font-serif text-3xl leading-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28 lg:px-14">
        <div className="lg:col-span-4">
          <SectionLabel>Why choose us</SectionLabel>
          <h2 className="mt-5 font-serif text-5xl leading-[1.04] text-forest">
            A steady hand on the evening.
          </h2>
        </div>
        <dl className="lg:col-span-7 lg:col-start-6">
          {commitments.map((item) => (
            <div key={item.title} className="border-t border-beige py-6">
              <dt className="font-serif text-2xl text-forest">{item.title}</dt>
              <dd className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-ink">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-t border-beige">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 py-20 md:px-10 lg:grid-cols-[1fr_22rem] lg:px-14 lg:py-24">
          <Reveal>
            <SectionLabel>The practice</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[1.04] text-forest">
              You will know who is planning with you.
            </h2>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-ink">
              Mary Grag leads the planning. The portrait here is hers. Proposals,
              menus, and event-day coordination come from a direct conversation,
              not a rotating desk.
            </p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="ghost">
                Read about Mary
              </ButtonLink>
            </div>
          </Reveal>
          <figure className="justify-self-start lg:justify-self-end">
            <div className="relative w-[min(100%,20rem)]">
              <div
                className="absolute -bottom-3 -right-3 h-full w-full border border-gold"
                aria-hidden="true"
              />
              <Image
                src="/portrait/mary-grag.png"
                alt="Portrait of Mary Grag"
                width={336}
                height={336}
                className="relative w-full"
              />
            </div>
            <figcaption className="mt-5 text-[0.68rem] uppercase tracking-[0.18em] text-ink">
              Mary Grag
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto hidden w-full max-w-[1440px] px-6 pb-8 md:block md:px-10 lg:px-14">
        <Frame
          src={photo("1740120424442-ccd013ec9581")}
          alt="A long table set with white roses and candles"
          sizes="100vw"
          ratio="aspect-[2/1]"
          caption="Event inspiration · table styling"
        />
      </section>

      <InquireBand />
    </>
  );
}
