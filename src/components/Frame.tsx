import Image from "next/image";

export function Frame({
  src,
  alt,
  sizes,
  priority = false,
  ratio = "aspect-[4/5]",
  caption,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  ratio?: string;
  caption?: string;
}) {
  return (
    <figure>
      <div className={`relative overflow-hidden bg-beige ${ratio}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.18em] text-ink">
          <span className="h-px w-6 bg-gold" aria-hidden="true" />
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
