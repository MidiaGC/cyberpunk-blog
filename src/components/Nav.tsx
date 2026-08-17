"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/types";

// Root-relative, not bare fragments — a bare "#posts" resolves to
// /blog/<slug>#posts on a post page and goes nowhere.
const NAV: NavItem[] = [
  { label: "HOME", href: "/#top" },
  { label: "DISPATCHES", href: "/#posts" },
  { label: "WHO", href: "/#about" },
  { label: "UPLINK", href: "/#footer" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 transition-colors duration-300"
      style={{
        background: scrolled
          ? "color-mix(in srgb, var(--color-bg) 85%, transparent)"
          : "transparent",
        borderBottom: scrolled
          ? "1px solid var(--color-border)"
          : "1px solid transparent",
        backdropFilter: scrolled ? "blur(8px)" : "none",
      }}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link
          href="/#top"
          className="glitch font-display text-lg font-bold tracking-widest text-[var(--color-accent)]"
          data-text="V//NET"
        >
          <span aria-hidden="true">[</span>V//NET<span aria-hidden="true">]</span>
        </Link>

        <ul className="flex items-center gap-1 sm:gap-2">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="glitch font-mono text-xs tracking-widest text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-accent)] px-2 py-1 sm:px-3"
                data-text={item.label}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
