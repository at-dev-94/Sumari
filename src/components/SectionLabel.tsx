export function SectionLabel({
  children,
  tone = "forest",
}: {
  children: string;
  tone?: "forest" | "ivory";
}) {
  const color = tone === "ivory" ? "text-ivory" : "text-forest";
  const line = tone === "ivory" ? "bg-gold" : "bg-gold";

  return (
    <p
      className={`flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] ${color}`}
    >
      <span className={`h-px w-8 ${line}`} aria-hidden="true" />
      {children}
    </p>
  );
}
