"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "home" },
  { href: "/garden", label: "garden" },
  { href: "/projects", label: "projects" },
  { href: "/instagram", label: "instagram" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-border bg-bg">
      <nav
        aria-label="Primary"
        className="max-w-3xl mx-auto px-6 py-4 flex flex-wrap items-baseline justify-between gap-4"
      >
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight text-ink hover:underline underline-offset-4"
        >
          sonoverthinks
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive
                    ? "text-ink font-medium underline underline-offset-4 decoration-ink"
                    : "text-ink-muted hover:text-ink transition-colors"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
