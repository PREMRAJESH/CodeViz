import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import TheoryExplorer from "@/components/theory/TheoryExplorer";
import { THEORY_NOTES } from "@/engine/theoryNotes";
import { STRIVER_SHEET } from "@/engine/striverSheet";

export const metadata = {
  title: "Theory Notes & 3-Way Solutions | CodeViz",
  description:
    "Study notes for all 18 Striver A2Z topics and Worst, Average, and Best case solutions with C++, Java, and Python code for all 419 problems.",
};

export default function TheoryPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <SiteHeader active="theory" />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-7">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-[11px] sm:text-xs text-accent tabular-nums">
              {THEORY_NOTES.length} topics · {STRIVER_SHEET.length} problems · 3-way approaches · C++ / Java / Python
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
              Theory Notes &amp; 3-Way Solutions
            </h1>
            <p className="text-sm text-ink-muted leading-relaxed">
              Structured notes covering core concepts, complexity bounds, patterns, and pitfalls for
              every Striver A2Z topic—paired with Worst Case (Brute Force), Average Case (Better),
              and Best Case (Optimal) solutions and runnable code.
            </p>
          </div>

          <Link
            href="/lesson/two-sum-hashing"
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-control border border-hairline bg-surface text-xs sm:text-sm font-medium text-ink hover:border-ink-muted transition-colors whitespace-nowrap"
          >
            <span>Open live workspace</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </header>

        <TheoryExplorer />
      </main>

      <footer className="border-t border-hairline bg-surface mt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <span>CodeViz · Deterministic execution traces and original explanations.</span>
          <div className="flex items-center gap-6">
            <Link href="/roadmap" className="py-1.5 hover:text-ink transition-colors">
              Sheet
            </Link>
            <Link href="/theory" className="py-1.5 text-ink hover:text-accent transition-colors">
              Theory
            </Link>
            <Link href="/search" className="py-1.5 hover:text-ink transition-colors">
              Search
            </Link>
            <Link href="/lesson/bubble-sort" className="py-1.5 hover:text-ink transition-colors">
              Workspace
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
