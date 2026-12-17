import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page is not part of the Mary Grag Events & Hospitality site.",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col px-6 py-28 md:px-10">
      <p className="text-[0.68rem] uppercase tracking-[0.22em] text-ink">404</p>
      <h1 className="mt-4 font-serif text-6xl text-forest">This page is not here.</h1>
      <p className="mt-5 max-w-md leading-relaxed text-ink">
        The address may have changed. The planning pages are still available.
      </p>
      <div className="mt-8">
        <ButtonLink href="/">Return home</ButtonLink>
      </div>
    </div>
  );
}
