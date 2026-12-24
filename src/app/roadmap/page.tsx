"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import {
  STRIVER_SHEET,
  STRIVER_STEPS,
  getSheetStats,
  type SheetDifficulty,
} from "@/engine/striverSheet";
import { useAppStore } from "@/lib/store";

type StatusFilter = "all" | "built" | "not-started" | "done";
type DifficultyFilter = "all" | SheetDifficulty;

export default function RoadmapPage() {
  const { progress, toggleCompleted } = useAppStore();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>("all");
  const [activeStep, setActiveStep] = useState<number | "all">("all");

  const stats = useMemo(() => getSheetStats(), []);
  const completedSet = useMemo(() => new Set(progress.completedIds), [progress.completedIds]);

  const filteredSteps = useMemo(() => {
    return STRIVER_STEPS.filter((s) => activeStep === "all" || s.step === activeStep)
      .map((stepMeta) => {
        const items = STRIVER_SHEET.filter((p) => {
          if (p.step !== stepMeta.step) return false;
          if (difficultyFilter !== "all" && p.difficulty !== difficultyFilter) return false;
          if (statusFilter === "built" && !p.lessonId) return false;
          if (statusFilter === "not-started" && p.lessonId) return false;
          if (statusFilter === "done" && !completedSet.has(p.id)) return false;
          return true;
        });
        return { stepMeta, items };
      })
      .filter((entry) => entry.items.length > 0);
  }, [activeStep, difficultyFilter, statusFilter, completedSet]);

  const visibleCount = filteredSteps.reduce((acc, s) => acc + s.items.length, 0);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader active="roadmap" />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-10">
        {/* Header & live counts */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-hairline pb-8">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Striver&apos;s A2Z DSA Sheet
            </h1>
            <p className="text-sm text-ink-muted leading-relaxed">
              Every one of the {stats.total} problems across {STRIVER_STEPS.length} steps now opens
              a live, narrated, animated workspace. {stats.tested} are bespoke oracle-tested
              lessons; {stats.notStarted} run on matched interactive pattern engines.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 font-mono text-xs tabular-nums">
            <div>
              <div className="text-ink-muted">Visualized</div>
              <div className="text-xl font-semibold text-ink">{stats.total}</div>
            </div>
            <div>
              <div className="text-ink-muted">Bespoke Tested</div>
              <div className="text-xl font-semibold text-state-final">{stats.tested}</div>
            </div>
            <div>
              <div className="text-ink-muted">Marked Done</div>
              <div className="text-xl font-semibold text-accent">{progress.completedIds.length}</div>
            </div>
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4 border-b border-hairline pb-6">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2">
            <div className="flex flex-wrap p-1 rounded-control bg-surface border border-hairline max-w-full">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "built", label: "Bespoke (10)" },
                  { id: "not-started", label: "Pattern Labs (409)" },
                  { id: "done", label: "Done" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatusFilter(opt.id)}
                  className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap transition-colors ${
                    statusFilter === opt.id
                      ? "bg-accent text-accent-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap p-1 rounded-control bg-surface border border-hairline max-w-full">
              {(["all", "Easy", "Medium", "Hard"] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-[6px] text-xs font-medium whitespace-nowrap transition-colors ${
                    difficultyFilter === diff
                      ? "bg-raised text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {diff === "all" ? "Any Difficulty" : diff}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <select
              value={activeStep === "all" ? "all" : String(activeStep)}
              onChange={(e) =>
                setActiveStep(e.target.value === "all" ? "all" : Number(e.target.value))
              }
              aria-label="Filter by step"
              className="flex-1 sm:flex-none min-w-0 min-h-[42px] px-3 py-2 rounded-control border border-hairline bg-surface text-xs text-ink"
            >
              <option value="all">All 18 steps</option>
              {STRIVER_STEPS.map((s) => (
                <option key={s.step} value={s.step}>
                  {String(s.step).padStart(2, "0")}. {s.shortTitle}
                </option>
              ))}
            </select>
            <span className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap shrink-0">
              {visibleCount} shown
            </span>
          </div>
        </div>

        {/* Step sections */}
        {filteredSteps.length === 0 ? (
          <div className="py-12 text-center text-sm text-ink-muted border border-dashed border-hairline rounded-sheet">
            No problems match your current filters.
          </div>
        ) : (
          <div className="space-y-10">
            {filteredSteps.map(({ stepMeta, items }) => {
              const stepTotal = STRIVER_SHEET.filter((p) => p.step === stepMeta.step).length;
              const stepBuilt = STRIVER_SHEET.filter(
                (p) => p.step === stepMeta.step && p.lessonId !== null
              ).length;
              const stepDone = STRIVER_SHEET.filter(
                (p) => p.step === stepMeta.step && completedSet.has(p.id)
              ).length;

              return (
                <section
                  key={stepMeta.slug}
                  id={stepMeta.slug}
                  className="scroll-mt-24 space-y-3"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3 pb-2 border-b border-hairline">
                    <div>
                      <h2 className="text-xl font-semibold text-ink">
                        <span className="font-mono text-sm text-accent mr-2 tabular-nums">
                          {String(stepMeta.step).padStart(2, "0")}.
                        </span>
                        {stepMeta.title.replace(/^Step \d+:\s*/, "")}
                      </h2>
                      <p className="text-xs text-ink-muted mt-0.5">{stepMeta.description}</p>
                    </div>
                    <div className="font-mono text-xs text-ink-muted tabular-nums whitespace-nowrap">
                      {stepBuilt} interactive · {stepDone}/{stepTotal} done
                    </div>
                  </div>

                  <div className="divide-y divide-hairline">
                    {items.map((problem) => {
                      const isDone = completedSet.has(problem.id);
                      const diffColor =
                        problem.difficulty === "Easy"
                          ? "text-state-final"
                          : problem.difficulty === "Medium"
                            ? "text-state-comparing"
                            : "text-state-swapping";

                      return (
                        <div
                          key={problem.id}
                          className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 py-3"
                        >
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <button
                              type="button"
                              onClick={() => toggleCompleted(problem.id)}
                              aria-label={
                                isDone
                                  ? `Mark ${problem.title} as not done`
                                  : `Mark ${problem.title} as done`
                              }
                              aria-pressed={isDone}
                              className={`mt-0.5 w-8 h-8 sm:w-6 sm:h-6 rounded-[6px] border flex items-center justify-center shrink-0 transition-colors ${
                                isDone
                                  ? "bg-accent border-accent text-accent-ink"
                                  : "border-hairline bg-surface hover:border-ink-muted"
                              }`}
                            >
                              {isDone && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                            </button>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-x-2">
                                <Link
                                  href={`/lesson/${problem.lessonId ?? problem.id}`}
                                  className="text-sm font-medium text-ink hover:text-accent transition-colors break-words"
                                >
                                  {problem.title}
                                </Link>
                              </div>
                              <div className="font-mono text-[11px] text-ink-muted mt-0.5 break-words">
                                {problem.topic} · {problem.pattern} ·{" "}
                                <span className={diffColor}>{problem.difficulty}</span> ·{" "}
                                {problem.visualType}
                                {!problem.lessonId && " · pattern lab"}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 pl-11 sm:pl-0">
                            <Link
                              href={`/lesson/${problem.lessonId ?? problem.id}`}
                              className={`inline-flex items-center gap-1 py-1 font-mono text-xs hover:underline whitespace-nowrap ${
                                problem.lessonId ? "text-accent" : "text-state-visited"
                              }`}
                            >
                              <span>{problem.lessonId ? "Open trace" : "Visualize"}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                            <a
                              href={problem.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Reference sheet for ${problem.title}`}
                              className="p-2 text-ink-muted hover:text-ink transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
