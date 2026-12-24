"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import { STRIVER_SHEET, STRIVER_STEPS } from "@/engine/striverSheet";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [stepFilter, setStepFilter] = useState<string>("all");
  const [visualFilter, setVisualFilter] = useState("all");
  const [onlyBuilt, setOnlyBuilt] = useState(false);

  const trimmed = query.trim().toLowerCase();

  const matches = useMemo(() => {
    return STRIVER_SHEET.filter((p) => {
      if (onlyBuilt && !p.lessonId) return false;
      if (stepFilter !== "all" && String(p.step) !== stepFilter) return false;
      if (visualFilter !== "all" && p.visualType !== visualFilter) return false;
      if (!trimmed) return true;
      return (
        p.title.toLowerCase().includes(trimmed) ||
        p.topic.toLowerCase().includes(trimmed) ||
        p.pattern.toLowerCase().includes(trimmed) ||
        p.stepTitle.toLowerCase().includes(trimmed) ||
        p.visualType.toLowerCase().includes(trimmed)
      );
    });
  }, [trimmed, stepFilter, visualFilter, onlyBuilt]);

  const visualTypes = useMemo(
    () => Array.from(new Set(STRIVER_SHEET.map((p) => p.visualType))).sort(),
    []
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <SiteHeader active="search" />

      <main className="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Search all {STRIVER_SHEET.length} sheet problems
          </h1>
          <p className="text-sm text-ink-muted">
            Filter by title, pattern, step, visual renderer, or interactive availability.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1fr_190px_170px] gap-3">
          <div className="relative sm:col-span-2 md:col-span-1 min-w-0">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, pattern, topic, or visual type..."
              aria-label="Search sheet problems"
              className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-control border border-hairline bg-surface text-base sm:text-sm text-ink placeholder:text-ink-muted"
            />
          </div>

          <select
            value={stepFilter}
            onChange={(e) => setStepFilter(e.target.value)}
            aria-label="Filter by step"
            className="w-full min-h-[44px] px-3 py-2 rounded-control border border-hairline bg-surface text-base sm:text-sm text-ink"
          >
            <option value="all">All 18 steps</option>
            {STRIVER_STEPS.map((s) => (
              <option key={s.step} value={String(s.step)}>
                {String(s.step).padStart(2, "0")}. {s.shortTitle}
              </option>
            ))}
          </select>

          <select
            value={visualFilter}
            onChange={(e) => setVisualFilter(e.target.value)}
            aria-label="Filter by visual type"
            className="w-full min-h-[44px] px-3 py-2 rounded-control border border-hairline bg-surface text-base sm:text-sm text-ink"
          >
            <option value="all">All renderers</option>
            {visualTypes.map((vt) => (
              <option key={vt} value={vt}>
                {vt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
          <button
            type="button"
            onClick={() => setOnlyBuilt((v) => !v)}
            aria-pressed={onlyBuilt}
            className={`min-h-[38px] px-3 py-1.5 rounded-control border text-xs font-medium transition-colors ${
              onlyBuilt
                ? "bg-accent border-accent text-accent-ink"
                : "bg-surface border-hairline text-ink-muted hover:text-ink"
            }`}
          >
            Interactive traces only
          </button>
          <span className="font-mono text-xs text-ink-muted tabular-nums">
            {matches.length} result{matches.length === 1 ? "" : "s"}
          </span>
        </div>

        {/* Results */}
        {matches.length === 0 ? (
          <div className="py-12 text-center text-sm text-ink-muted border border-dashed border-hairline rounded-sheet">
            No problems match your search.
          </div>
        ) : (
          <div className="divide-y divide-hairline">
            {matches.slice(0, 120).map((problem) => (
              <div
                key={problem.id}
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-ink break-words">
                    <Link
                      href={`/lesson/${problem.lessonId ?? problem.id}`}
                      className="hover:text-accent transition-colors"
                    >
                      {problem.title}
                    </Link>
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted mt-0.5 break-words">
                    Step {String(problem.step).padStart(2, "0")} · {problem.topic} ·{" "}
                    {problem.pattern} · {problem.difficulty} · {problem.visualType}
                    {!problem.lessonId && " · pattern lab"}
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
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
                    aria-label={`Reference for ${problem.title}`}
                    className="p-2 text-ink-muted hover:text-ink transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
            {matches.length > 120 && (
              <p className="py-4 text-xs text-ink-muted text-center">
                Showing the first 120 of {matches.length} results. Narrow your search to see more.
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
