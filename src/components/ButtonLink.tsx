import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  solid:
    "bg-forest text-ivory hover:bg-gold hover:text-forest",
  ghost:
    "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  light: "bg-ivory text-forest hover:bg-gold",
  lightGhost:
    "border border-ivory/50 text-ivory hover:bg-ivory hover:text-forest",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center px-6 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
