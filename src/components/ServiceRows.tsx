import Link from "next/link";
import { services } from "@/lib/content";
import { Frame } from "./Frame";
import { Reveal } from "./Reveal";

export function ServiceRows({ expanded = false }: { expanded?: boolean }) {
  return (
    <div>
      {services.map((service, index) => {
        const reversed = index % 2 === 1;
        return (
          <article
            key={service.id}
            id={service.id}
            className="scroll-mt-28 border-t border-forest/15 py-14 lg:py-20"
          >
            <div
              className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-16 ${
                reversed ? "" : ""
              }`}
            >
              <Reveal
                className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
              >
                <Frame
                  src={service.image}
                  alt={service.alt}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  ratio={index % 2 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}
                  caption="Event inspiration"
                />
              </Reveal>
              <Reveal
                delay={0.08}
                className={`lg:col-span-5 ${reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}
              >
                <p className="font-serif text-4xl text-ink">{service.number}</p>
                <h3 className="mt-3 font-serif text-4xl leading-[1.08] text-forest md:text-[2.7rem]">
                  {service.title}
                </h3>
                <p className="mt-5 text-[1.02rem] leading-relaxed text-ink">
                  {service.summary}
                </p>
                {expanded ? (
                  <>
                    <p className="mt-4 text-[1.02rem] leading-relaxed text-ink">
                      {service.detail}
                    </p>
                    <ul className="mt-6 space-y-2 border-t border-beige pt-5 text-sm leading-relaxed text-charcoal">
                      {service.includes.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-px w-4 shrink-0 bg-gold" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
                {!expanded || !service.href.startsWith("/services") ? (
                  <Link
                    href={service.href}
                    className="group mt-7 inline-flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.18em] text-forest"
                  >
                    Learn more
                    <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-14" />
                  </Link>
                ) : null}
              </Reveal>
            </div>
          </article>
        );
      })}
    </div>
  );
}
