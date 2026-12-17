import { ButtonLink } from "./ButtonLink";
import { SectionLabel } from "./SectionLabel";

export function InquireBand() {
  return (
    <section className="bg-forest text-ivory">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-6 py-20 md:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-14 lg:py-28">
        <div>
          <SectionLabel tone="ivory">Begin</SectionLabel>
          <h2 className="mt-5 max-w-xl font-serif text-5xl leading-[1.02] sm:text-6xl">
            Let&apos;s Create Something Memorable.
          </h2>
        </div>
        <div>
          <p className="max-w-md text-[1.02rem] leading-relaxed text-ivory/85">
            Share the date, the guest count, and the kind of gathering you have
            in mind. We reply by email and build the plan from that
            conversation.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="light">
              Plan Your Event
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
