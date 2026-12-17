import Link from "next/link";
import { footerNav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-forest text-ivory">
      <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-6 py-16 md:px-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-14 lg:py-20">
        <div>
          <p className="font-serif text-4xl italic">Mary Grag</p>
          <p className="mt-2 text-[0.68rem] uppercase tracking-[0.22em] text-ivory/70">
            Events & Hospitality
          </p>
          <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-ivory/80">
            {site.tagline} Planning and hospitality for corporate gatherings
            and private celebrations.
          </p>
        </div>
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.2em] text-gold">Visit</p>
          <ul className="mt-5 space-y-2.5">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory/85 transition-colors hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[0.68rem] uppercase tracking-[0.2em] text-gold">Inquire</p>
          <a
            href={`mailto:${site.email}`}
            className="mt-5 block break-all text-ivory/90 underline decoration-gold/70 underline-offset-4 hover:text-ivory"
          >
            {site.email}
          </a>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/75">
            Event inquiries are answered by email. There is no storefront
            address published for this practice.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex border border-ivory/40 px-5 py-3 text-[0.68rem] uppercase tracking-[0.18em] transition-colors hover:bg-ivory hover:text-forest"
          >
            Plan Your Event
          </Link>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-6 py-5 text-xs text-ivory/60 md:flex-row md:justify-between md:px-10 lg:px-14">
          <p>© 2026 {site.name}</p>
          <p>Event photography on this site is labeled as inspiration unless noted.</p>
        </div>
      </div>
    </footer>
  );
}
