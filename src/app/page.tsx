import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import LandingScrollShell from "@/components/landing/LandingScrollShell";
import ProductHeroShowcase from "@/components/landing/ProductHeroShowcase";
import ScrollTraceScrub from "@/components/landing/ScrollTraceScrub";
import ViewGalleryShowcase from "@/components/landing/ViewGalleryShowcase";
import { StateLegend } from "@/components/ui/StateLegend";
import { STRIVER_STEPS, getSheetStats, getStepProblems } from "@/engine/striverSheet";

export default function HomePage() {
  const stats = getSheetStats();
  const maxStepCount = Math.max(
    ...STRIVER_STEPS.map((s) => getStepProblems(s.step).length),
    1
  );

  return (
    <LandingScrollShell>
      <SiteHeader active="home" />

      <main>
        {/* Chapter 1: Product-Led Hero with live multi-engine workbench */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-12 sm:pt-16 sm:pb-20 space-y-8 sm:space-y-10">
            <div className="max-w-3xl space-y-4 sm:space-y-5">
              <p
                data-hero-reveal
                className="font-mono text-[11px] sm:text-xs text-accent tabular-nums"
              >
                {stats.total} Striver A2Z problems visualized · 38 deterministic engines · 7 dual story labs
              </p>
              <h1
                data-hero-reveal
                className="text-3xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight leading-[1.06] text-balance"
              >
                Watch every algorithm think, step by step.
              </h1>
              <p
                data-hero-reveal
                className="text-sm sm:text-lg text-ink-muted leading-relaxed max-w-2xl"
              >
                CodeViz executes real algorithms into immutable snapshots—synchronizing data
                structure movement, C++, Java, and Python code lines, spoken narration, and live
                counters on every frame.
              </p>
              <div data-hero-reveal className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
                <Link
                  href="/lesson/bubble-sort"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-control bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <span>Open live workspace</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/roadmap"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-control border border-hairline bg-surface text-sm font-medium text-ink hover:border-ink-muted transition-colors whitespace-nowrap"
                >
                  <span>Browse all {stats.total} problems</span>
                </Link>
                <Link
                  href="/theory"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-control border border-hairline bg-surface text-sm font-medium text-ink hover:border-ink-muted transition-colors whitespace-nowrap"
                >
                  <span>Read theory &amp; notes</span>
                </Link>
              </div>
            </div>

            <div data-hero-reveal className="space-y-4">
              <ProductHeroShowcase />
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <StateLegend />
                <span className="font-mono text-[11px] text-ink-muted">
                  Switch algorithms, scrub frames, or switch C++ / Java / Python right here.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 2: Honest coverage strip */}
        <section className="border-b border-hairline bg-surface">
          <div
            data-reveal-group
            className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div data-reveal-item>
              <div className="font-mono text-3xl sm:text-4xl font-semibold text-ink tabular-nums">
                {stats.total}
              </div>
              <div className="text-xs text-ink-muted mt-1.5">
                A2Z problems opening live workspaces
              </div>
            </div>
            <div data-reveal-item>
              <div className="font-mono text-3xl sm:text-4xl font-semibold text-state-final tabular-nums">
                38
              </div>
              <div className="text-xs text-ink-muted mt-1.5">
                Oracle-tested algorithm engines
              </div>
            </div>
            <div data-reveal-item>
              <div className="font-mono text-3xl sm:text-4xl font-semibold text-ink tabular-nums">
                7
              </div>
              <div className="text-xs text-ink-muted mt-1.5">
                Dual-animation story labs
              </div>
            </div>
            <div data-reveal-item>
              <div className="font-mono text-3xl sm:text-4xl font-semibold text-ink tabular-nums">
                3
              </div>
              <div className="text-xs text-ink-muted mt-1.5">
                Line-synced languages (C++, Java, Python)
              </div>
            </div>
          </div>
        </section>

        {/* Chapter 3: GSAP ScrollTrigger scrubbable Bubble Sort five-layer story */}
        <ScrollTraceScrub />

        {/* Chapter 4: Real live visualizers bento showcase */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-24 space-y-8 sm:space-y-10">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl space-y-2">
                <p className="font-mono text-xs text-accent">Live renderers</p>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-balance">
                  Built for trees, graphs, heaps, matrices, and recursion.
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Every preview below is rendered directly from a live engine snapshot—click any
                  structure to open its full interactive workspace.
                </p>
              </div>
              <Link
                href="/search"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline whitespace-nowrap"
              >
                <span>Search all {stats.total} entries</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <ViewGalleryShowcase />
          </div>
        </section>

        {/* Chapter 5: Complete 18-step Striver A2Z index with scroll-animated density bars */}
        <section className="border-b border-hairline bg-surface/50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-24 space-y-8 sm:space-y-10">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs text-accent">Complete curriculum</p>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-balance">
                  All 18 Striver A2Z steps, ready to run.
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {stats.tested} problems run bespoke oracle-tested lessons; the remaining{" "}
                  {stats.notStarted} launch matched pattern-lab engines labeled transparently inside
                  the workspace.
                </p>
              </div>
              <Link
                href="/roadmap"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline whitespace-nowrap"
              >
                <span>Open full sheet</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
              {STRIVER_STEPS.map((step) => {
                const rows = getStepProblems(step.step);
                const bespoke = rows.filter((r) => r.lessonId !== null).length;
                const widthPct = Math.max(8, Math.round((rows.length / maxStepCount) * 100));
                return (
                  <Link
                    key={step.slug}
                    href={`/roadmap#${step.slug}`}
                    className="group py-4 border-t border-hairline hover:border-ink-muted transition-colors space-y-2"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-ink group-hover:text-accent transition-colors truncate">
                        {String(step.step).padStart(2, "0")}. {step.shortTitle}
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
                        {rows.length} live
                      </span>
                    </div>
                    <div className="h-[3px] w-full bg-raised rounded-full overflow-hidden">
                      <div
                        data-bar-fill
                        className={`h-full rounded-full ${
                          bespoke > 0 ? "bg-accent" : "bg-state-visited"
                        }`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <div className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {step.primaryVisual} ·{" "}
                      {bespoke > 0 ? `${bespoke} bespoke tested` : "pattern labs"}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Chapter 5b: Theory & 3-Way Solutions showcase */}
        <section className="border-b border-hairline">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-24 space-y-8 sm:space-y-10">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="font-mono text-xs text-accent">Theory &amp; 3-way solutions</p>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-balance">
                  Study every topic, then compare Worst, Average, and Best.
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Clean notes for all {STRIVER_STEPS.length} steps—patterns, edge cases, and
                  complexity tables—paired with three-tier approaches and C++, Java, and Python code
                  for all {stats.total} problems.
                </p>
              </div>
              <Link
                href="/theory"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline whitespace-nowrap"
              >
                <span>Open theory notes</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div data-reveal-group className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                data-reveal-item
                className="p-5 rounded-sheet border border-state-swapping/40 bg-surface space-y-3"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-state-swapping font-semibold">
                    <span className="w-2 h-2 rounded-full bg-state-swapping" aria-hidden="true" />
                    Worst Case · Brute Force
                  </span>
                  <span className="text-ink-muted">Two Sum</span>
                </div>
                <div className="text-base font-semibold text-ink">Nested Pairs</div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Tests every distinct pair (i, j) directly. Zero extra memory, ideal as a sanity
                  check before optimizing.
                </p>
                <div className="pt-2 border-t border-hairline font-mono text-[11px] text-ink-muted flex justify-between tabular-nums">
                  <span>Time: <span className="text-state-swapping">O(n²)</span></span>
                  <span>Space: <span className="text-ink">O(1)</span></span>
                </div>
              </div>

              <div
                data-reveal-item
                className="p-5 rounded-sheet border border-state-comparing/40 bg-surface space-y-3"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-state-comparing font-semibold">
                    <span className="w-2 h-2 rounded-full bg-state-comparing" aria-hidden="true" />
                    Average Case · Better
                  </span>
                  <span className="text-ink-muted">Two Sum</span>
                </div>
                <div className="text-base font-semibold text-ink">Sort + Two Pointers</div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Sorts value-index pairs and narrows left/right pointers inward. Predictable
                  without hash collisions.
                </p>
                <div className="pt-2 border-t border-hairline font-mono text-[11px] text-ink-muted flex justify-between tabular-nums">
                  <span>Time: <span className="text-state-comparing">O(n log n)</span></span>
                  <span>Space: <span className="text-ink">O(n)</span></span>
                </div>
              </div>

              <div
                data-reveal-item
                className="p-5 rounded-sheet border border-state-final/40 bg-surface space-y-3"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-state-final font-semibold">
                    <span className="w-2 h-2 rounded-full bg-state-final" aria-hidden="true" />
                    Best Case · Optimal
                  </span>
                  <span className="text-ink-muted">Two Sum</span>
                </div>
                <div className="text-base font-semibold text-ink">One-Pass Hash Map</div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  Looks up target − nums[i] as you scan once. Instant O(1) hit on early match, O(n)
                  average overall.
                </p>
                <div className="pt-2 border-t border-hairline font-mono text-[11px] text-ink-muted flex justify-between tabular-nums">
                  <span>Time: <span className="text-state-final">O(1) / O(n)</span></span>
                  <span>Space: <span className="text-ink">O(n)</span></span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="text-ink-muted">Jump straight to:</span>
              <Link href="/theory#arrays" className="text-ink hover:text-accent underline decoration-hairline underline-offset-4 transition-colors">
                Arrays
              </Link>
              <Link href="/theory#binary-search" className="text-ink hover:text-accent underline decoration-hairline underline-offset-4 transition-colors">
                Binary Search
              </Link>
              <Link href="/theory#graphs" className="text-ink hover:text-accent underline decoration-hairline underline-offset-4 transition-colors">
                Graphs
              </Link>
              <Link href="/theory#dp" className="text-ink hover:text-accent underline decoration-hairline underline-offset-4 transition-colors">
                Dynamic Programming
              </Link>
            </div>
          </div>
        </section>

        {/* Chapter 6: Closing conversion section */}
        <section>
          <div
            data-reveal
            className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="max-w-2xl space-y-3">
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.08] text-balance">
                Stop memorizing dry code. Watch it execute.
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Every control works offline with local progress tracking, keyboard shortcuts, and
                full light or dark contrast.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 w-full sm:w-auto shrink-0">
              <Link
                href="/lesson/bubble-sort"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-control bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>Start visualizing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/roadmap"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-control border border-hairline bg-surface text-sm font-medium text-ink hover:border-ink-muted transition-colors whitespace-nowrap"
              >
                <span>Open A2Z sheet</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-hairline bg-surface">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] flex flex-wrap items-center justify-between gap-4 text-xs text-ink-muted">
          <span>CodeViz · Deterministic execution traces and original explanations.</span>
          <div className="flex items-center gap-6">
            <Link href="/roadmap" className="py-1.5 hover:text-ink transition-colors">
              Sheet
            </Link>
            <Link href="/theory" className="py-1.5 hover:text-ink transition-colors">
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
    </LandingScrollShell>
  );
}
