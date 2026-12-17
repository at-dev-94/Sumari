import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { InquireBand } from "@/components/InquireBand";
import { PageIntro } from "@/components/PageIntro";
import { galleryItems } from "@/lib/content";

export const metadata: Metadata = {
  title: "Event Gallery",
  description:
    "Editorial event inspiration for winter galas, corporate receptions, buffets, cocktail hours, and private celebrations. Not a portfolio of completed projects.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageIntro eyebrow="Event gallery" title="Atmosphere, gathered for reference.">
        Filter by the kind of evening you are imagining. Open any photograph
        to see it larger. Every image on this page is licensed stock, labeled
        as event inspiration. Completed-project photographs will be published
        only when they are verified work.
      </PageIntro>
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 md:px-10 lg:px-14">
        <Gallery items={galleryItems} />
      </div>
      <InquireBand />
    </>
  );
}
