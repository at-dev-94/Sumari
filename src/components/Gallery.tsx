"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  galleryFilters,
  type GalleryFilter,
  type GalleryItem,
} from "@/lib/content";

const aspects = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
} as const;

export function Gallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const visible =
    filter === "All" ? items : items.filter((item) => item.category === filter);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setActive(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null ? current : (current + 1) % visible.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null
            ? current
            : (current - 1 + visible.length) % visible.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, visible.length]);

  const current = active === null ? null : visible[active];

  return (
    <div>
      <div
        className="flex flex-wrap gap-x-6 gap-y-3"
        role="group"
        aria-label="Filter event inspiration"
      >
        {galleryFilters.map((option) => {
          const selected = filter === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setFilter(option);
                setActive(null);
              }}
              className={`border-b pb-1 text-[0.7rem] uppercase tracking-[0.18em] transition-colors ${
                selected
                  ? "border-forest text-forest"
                  : "border-transparent text-ink hover:text-forest"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="mt-10 columns-1 gap-x-6 sm:columns-2 lg:columns-3">
        {visible.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            className="mb-8 block w-full break-inside-avoid text-left"
          >
            <span className={`relative block overflow-hidden bg-beige ${aspects[item.aspect]}`}>
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition duration-700 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </span>
            <span className="mt-3 block font-serif text-[1.65rem] leading-tight text-forest">
              {item.title}
            </span>
            <span className="mt-1 block text-[0.66rem] uppercase tracking-[0.16em] text-ink">
              {item.category} · Event inspiration
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {current ? (
          <div className="grid gap-0 md:grid-cols-[1.4fr_0.8fr]">
            <div className="relative min-h-[52vw] bg-black md:min-h-[70vh]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(min-width: 768px) 62vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-6 md:p-8">
              <div>
                <p className="text-[0.66rem] uppercase tracking-[0.2em] text-gold">
                  Event inspiration
                </p>
                <h2 id={titleId} className="mt-4 font-serif text-4xl leading-tight">
                  {current.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                  {current.alt}. This photograph is licensed stock, shown as a
                  reference for atmosphere. It is not a completed Mary Grag event.
                </p>
              </div>
              <div className="mt-8 flex items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30 hover:bg-ivory hover:text-forest"
                    onClick={() =>
                      setActive(
                        (index) =>
                          ((index ?? 0) - 1 + visible.length) % visible.length,
                      )
                    }
                    aria-label="Previous photograph"
                  >
                    <ChevronLeft strokeWidth={1.25} />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 items-center justify-center border border-ivory/30 hover:bg-ivory hover:text-forest"
                    onClick={() =>
                      setActive((index) => ((index ?? 0) + 1) % visible.length)
                    }
                    aria-label="Next photograph"
                  >
                    <ChevronRight strokeWidth={1.25} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em]"
                >
                  Close
                  <X strokeWidth={1.25} size={16} />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
