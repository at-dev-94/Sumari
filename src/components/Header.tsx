"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sticky top-0 z-50">
      <div className="h-px bg-gold" />
      <header className="border-b border-beige bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-6 md:px-10 lg:px-14">
          <Link href="/" className="shrink-0" aria-label="Mary Grag Events & Hospitality, home">
            <span className="block font-serif text-[1.65rem] italic leading-none text-forest">
              Mary Grag
            </span>
            <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.26em] text-ink">
              Events & Hospitality
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="whitespace-nowrap bg-forest px-3 py-3 text-[0.58rem] font-medium uppercase tracking-[0.12em] text-ivory transition-colors hover:bg-gold hover:text-forest sm:px-5 sm:text-[0.68rem] sm:tracking-[0.18em]"
            >
              Plan Your Event
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center text-forest xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              {open ? <X strokeWidth={1.25} /> : <Menu strokeWidth={1.25} />}
            </button>
          </div>
        </div>
        <nav
          className="mx-auto hidden w-full max-w-[1440px] items-center justify-center gap-x-8 border-t border-beige px-6 py-3 xl:flex"
          aria-label="Primary"
        >
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.68rem] uppercase tracking-[0.18em] transition-colors ${
                  active ? "text-forest" : "text-ink hover:text-forest"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4.1rem)] overflow-y-auto border-b border-beige bg-ivory px-6 py-8 xl:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-col">
              {nav.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname === item.href;
                return (
                  <li key={item.href} className="border-t border-beige">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="block py-4 font-serif text-4xl text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
