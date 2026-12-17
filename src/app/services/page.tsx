import type { Metadata } from "next";
import { InquireBand } from "@/components/InquireBand";
import { PageIntro } from "@/components/PageIntro";
import { ServiceRows } from "@/components/ServiceRows";
import { processSteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Corporate events, full-service planning, catering, design, bar and entertainment, photography, and event-day management from Mary Grag Events & Hospitality.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="The parts of an event, held together.">
        Hire the full plan or the pieces you need. Corporate gatherings, private
        celebrations, catering, design, bar, entertainment, photography, and
        event-day management can be combined around your guest count, venue, and
        budget.
      </PageIntro>

      <div className="mx-auto w-full max-w-[1440px] px-6 pb-8 md:px-10 lg:px-14">
        <ServiceRows expanded />
      </div>

      <section className="border-t border-beige">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-20 md:px-10 lg:px-14">
          <h2 className="max-w-2xl font-serif text-5xl leading-[1.05] text-forest">
            Four steps, the same attention throughout.
          </h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-2">
            {processSteps.map((step) => (
              <li key={step.number} className="border-t border-beige pt-5">
                <p className="text-[0.68rem] uppercase tracking-[0.2em] text-ink">
                  {step.number}
                </p>
                <h3 className="mt-3 font-serif text-3xl text-forest">{step.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-ink">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <InquireBand />
    </>
  );
}
