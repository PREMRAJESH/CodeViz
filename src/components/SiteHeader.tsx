import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SiteHeaderProps {
  active?: "home" | "roadmap" | "search" | "progress" | "settings";
}

const NAV_ITEMS: { id: SiteHeaderProps["active"]; href: string; label: string }[] = [
  { id: "roadmap", href: "/roadmap", label: "Sheet" },
  { id: "search", href: "/search", label: "Search" },
];

export default function SiteHeader({ active = "home" }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          CodeViz
        </Link>

        <nav className="flex items-center gap-6" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-2 transition-colors ${
                  isActive
                    ? "text-ink underline decoration-accent decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/lesson/bubble-sort"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-control bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <span>Open Workspace</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
