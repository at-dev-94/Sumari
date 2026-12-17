import type { ReactNode } from "react";
import { SectionLabel } from "./SectionLabel";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="mx-auto w-full max-w-[1440px] px-6 pb-12 pt-16 md:px-10 md:pt-24 lg:px-14">
      <SectionLabel>{eyebrow}</SectionLabel>
      <h1 className="mt-5 max-w-4xl font-serif text-[3.1rem] leading-[1.02] text-forest sm:text-6xl lg:text-7xl">
        {title}
      </h1>
      <div className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink">
        {children}
      </div>
    </header>
  );
}
