import type { Metadata } from "next";
import { InquiryForm } from "@/components/InquiryForm";
import { SectionLabel } from "@/components/SectionLabel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Plan a corporate event or private celebration with Mary Grag Events & Hospitality. Send the date, guest count, location, and budget.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid w-full max-w-[1440px] gap-14 px-6 py-16 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-14 lg:py-24">
      <header>
        <SectionLabel>Contact</SectionLabel>
        <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-forest sm:text-6xl">
          Let&apos;s Create Something Memorable.
        </h1>
        <p className="mt-6 max-w-md leading-relaxed text-ink">
          Tell us what you are hosting. A useful inquiry includes the date, the
          place, the guest count, and the services you think you need. We reply
          by email.
        </p>
        <dl className="mt-10 space-y-6 border-t border-beige pt-6">
          <div>
            <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-ink">Email</dt>
            <dd className="mt-2">
              <a
                className="break-all text-forest underline decoration-gold underline-offset-4"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-ink">
              What happens next
            </dt>
            <dd className="mt-2 max-w-sm leading-relaxed text-ink">
              We read the inquiry and reply with questions or a time to talk
              through the event. A proposal follows once the date, venue, guest
              count, and services are clear.
            </dd>
          </div>
        </dl>
      </header>
      <InquiryForm />
    </div>
  );
}
