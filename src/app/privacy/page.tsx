import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Mary Grag Events & Hospitality uses the details you send through an event inquiry.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Privacy" title="What we do with an inquiry.">
        This policy describes the information collected through this website
        and how it is used to respond to event inquiries.
      </PageIntro>
      <article className="mx-auto w-full max-w-3xl space-y-8 px-6 pb-24 text-[1.02rem] leading-relaxed text-ink md:px-10">
        <section>
          <h2 className="font-serif text-3xl text-forest">Information you send</h2>
          <p className="mt-3">
            The event inquiry form asks for your name, company, email, phone
            number, event type, date, location, guest count, budget, requested
            services, and any details you choose to add. Company name and extra
            details are optional.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-forest">How it is used</h2>
          <p className="mt-3">
            Those details are used to reply to you, prepare a proposal, and
            coordinate the event if you choose to proceed. They are not sold.
            They are not used for unrelated marketing lists.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-forest">Where it is stored</h2>
          <p className="mt-3">
            When this site is hosted on Netlify, form submissions are processed
            by Netlify Forms and can be emailed to {site.email}. Netlify may
            also keep ordinary hosting logs, such as browser type and the page
            requested, to operate and protect the site.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-forest">How long it is kept</h2>
          <p className="mt-3">
            Inquiry records are kept long enough to plan the event and for
            ordinary business follow-up. You may ask for your inquiry to be
            deleted by emailing {site.email}.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-forest">Contact</h2>
          <p className="mt-3">
            Privacy questions can be sent to{" "}
            <a className="text-forest underline decoration-gold underline-offset-4" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </p>
        </section>
      </article>
    </>
  );
}
