"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  Lightbulb,
  Search,
} from "lucide-react";
import CodeBlock from "@/components/workspace/CodeBlock";
import { THEORY_NOTES, THEORY_NOTES_BY_STEP } from "@/engine/theoryNotes";
import {
  getAllProblemTheory,
  type ProblemTheoryEntry,
  type SolutionTierKey,
} from "@/engine/theorySolutions";
import type { SheetDifficulty } from "@/engine/striverSheet";
import type { CodeLanguage } from "@/lib/store";

const PAGE_SIZE = 35;

const TIER_ORDER: readonly SolutionTierKey[] = ["worst", "average", "best"];

const TIER_STYLE: Record<
  SolutionTierKey,
  {
    short: string;
    heading: string;
    accentText: string;
    activeBorder: string;
    activeBg: string;
    dotBg: string;
  }
> = {
  worst: {
    short: "Worst Case",
    heading: "Brute Force",
    accentText: "text-state-swapping",
    activeBorder: "border-state-swapping/70",
    activeBg: "bg-state-swapping/10",
    dotBg: "bg-state-swapping",
  },
  average: {
    short: "Average Case",
    heading: "Better",
    accentText: "text-state-comparing",
    activeBorder: "border-state-comparing/70",
    activeBg: "bg-state-comparing/10",
    dotBg: "bg-state-comparing",
  },
  best: {
    short: "Best Case",
    heading: "Optimal",
    accentText: "text-state-final",
    activeBorder: "border-state-final/70",
    activeBg: "bg-state-final/10",
    dotBg: "bg-state-final",
  },
};

const DIFF_COLOR: Record<SheetDifficulty, string> = {
  Easy: "text-state-final",
  Medium: "text-state-comparing",
  Hard: "text-state-swapping",
};

const LANG_OPTIONS: { id: CodeLanguage; label: string }[] = [
  { id: "cpp", label: "C++" },
  { id: "java", label: "Java" },
  { id: "python", label: "Python" },
];

const SLUG_TO_STEP = new Map(THEORY_NOTES.map((n) => [n.slug, n.step]));

function ProblemTheoryCard({
  entry,
  language,
  expanded,
  onToggle,
}: {
  entry: ProblemTheoryEntry;
  language: CodeLanguage;
  expanded: boolean;
  onToggle: () => void;
}) {
  const [tier, setTier] = useState<SolutionTierKey>("best");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const approach = entry.approaches[tier];
  const style = TIER_STYLE[tier];
  const hasAllDedicated = TIER_ORDER.every((k) => entry.approaches[k].isDedicatedCode);
  const codeText = approach.code[language].join("\n");
  const copyId = `${entry.problem.id}-${tier}-${language}`;
  const isCopied = copiedKey === copyId;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopiedKey(copyId);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === copyId ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail silently without alert()
    }
  };

  return (
    <article
      className={`rounded-sheet border transition-colors ${
        expanded ? "border-ink-muted/50 bg-surface" : "border-hairline bg-surface/60 hover:border-ink-muted/40"
      }`}
    >
      {/* Header trigger */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 flex items-start sm:items-center justify-between gap-3"
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <span className="font-mono text-[11px] text-ink-muted tabular-nums shrink-0">
              #{String(entry.number).padStart(3, "0")}
            </span>
            <h3 className="text-sm sm:text-[15px] font-semibold text-ink break-words">
              {entry.problem.title}
            </h3>
            {hasAllDedicated && (
              <span className="font-mono text-[10px] text-accent uppercase tracking-wide shrink-0">
                3x code
              </span>
            )}
          </div>
          <div className="font-mono text-[11px] text-ink-muted flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span>Step {String(entry.problem.step).padStart(2, "0")}</span>
            <span>·</span>
            <span>{entry.problem.pattern}</span>
            <span>·</span>
            <span className={DIFF_COLOR[entry.problem.difficulty]}>{entry.problem.difficulty}</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-state-final">
              Optimal: {entry.approaches.best.time.average}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline font-mono text-[11px] text-ink-muted tabular-nums">
            {entry.approaches.worst.time.worst} → {entry.approaches.best.time.average}
          </span>
          <span className="p-1 text-ink-muted">
            {expanded ? (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            )}
          </span>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-hairline px-4 sm:px-5 py-5 space-y-5">
          {/* Quick meta & Live Visualizer link */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-ink-muted">
              Topic: <span className="text-ink font-medium">{entry.problem.topic}</span> · Visual:{" "}
              <span className="font-mono text-ink">{entry.problem.visualType}</span>
            </div>
            <Link
              href={`/lesson/${entry.problem.lessonId ?? entry.problem.id}`}
              className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-control bg-accent text-accent-ink text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <span>Visualize Live</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* 3-Way Complexity Comparison Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5" role="tablist" aria-label={`Solution tiers for ${entry.problem.title}`}>
            {TIER_ORDER.map((key) => {
              const item = entry.approaches[key];
              const st = TIER_STYLE[key];
              const isSelected = tier === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setTier(key)}
                  className={`text-left p-3.5 rounded-control border transition-colors ${
                    isSelected
                      ? `${st.activeBorder} ${st.activeBg}`
                      : "border-hairline bg-canvas/60 hover:border-ink-muted/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold ${st.accentText}`}>
                      <span className={`w-2 h-2 rounded-full ${st.dotBg}`} aria-hidden="true" />
                      {st.short}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">{st.heading}</span>
                  </div>
                  <div className="text-xs font-semibold text-ink mt-1.5 line-clamp-1">
                    {item.title}
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[10px] tabular-nums">
                    <div className="text-ink-muted">
                      Best <span className="text-ink">{item.time.best}</span>
                    </div>
                    <div className="text-ink-muted">
                      Avg <span className="text-ink">{item.time.average}</span>
                    </div>
                    <div className="text-ink-muted">
                      Worst <span className="text-ink">{item.time.worst}</span>
                    </div>
                    <div className="text-ink-muted">
                      Space <span className="text-ink">{item.space}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Tier Approach Detail + Code */}
          <div className="rounded-control border border-hairline bg-canvas overflow-hidden">
            <div className="p-4 border-b border-hairline space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="space-y-0.5">
                  <div className={`font-mono text-[11px] font-semibold ${style.accentText}`}>
                    {approach.label}
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold text-ink">{approach.title}</h4>
                </div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-ink-muted tabular-nums">
                  <span>
                    Time (B/A/W):{" "}
                    <span className="text-ink">
                      {approach.time.best} / {approach.time.average} / {approach.time.worst}
                    </span>
                  </span>
                  <span>
                    Space: <span className="text-ink">{approach.space}</span>
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                {approach.summary}
              </p>
              <p className="text-xs text-ink-muted">
                <span className="font-medium text-ink">Trade-off:</span> {approach.tradeOff}
              </p>
            </div>

            {/* Code toolbar */}
            <div className="px-3 sm:px-4 py-2.5 border-b border-hairline bg-surface flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[11px] text-ink-muted">
                {approach.isDedicatedCode ? (
                  <span className="text-state-final">
                    Dedicated {language === "cpp" ? "C++" : language === "java" ? "Java" : "Python"} code for this tier
                  </span>
                ) : (
                  <span className="text-state-comparing">
                    Reference optimal code shown · apply the {style.heading.toLowerCase()} approach summary above
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 py-1 rounded-[6px] border border-hairline bg-canvas text-[11px] font-mono text-ink hover:border-ink-muted transition-colors whitespace-nowrap"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3 h-3 text-state-final" aria-hidden="true" />
                    <span className="text-state-final">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" aria-hidden="true" />
                    <span>Copy {language === "cpp" ? "C++" : language === "java" ? "Java" : "Python"}</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-2.5 sm:p-3 overflow-x-auto">
              <CodeBlock lines={approach.code[language]} activeLine={null} language={language} />
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export default function TheoryExplorer() {
  const allEntries = useMemo(() => getAllProblemTheory(), []);

  const stepCounts = useMemo(() => {
    const map = new Map<number, number>();
    for (const e of allEntries) {
      map.set(e.problem.step, (map.get(e.problem.step) ?? 0) + 1);
    }
    return map;
  }, [allEntries]);

  const [selectedStep, setSelectedStep] = useState<number | "all">(1);
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<"all" | SheetDifficulty>("all");
  const [language, setLanguage] = useState<CodeLanguage>("cpp");
  const [notesOpen, setNotesOpen] = useState(true);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(["a2z-s1-switch-statement"])
  );

  // Sync URL hash (e.g. /theory#arrays, /theory#dp) without synchronous setState in effect
  useEffect(() => {
    const applyHash = () => {
      const slug = window.location.hash.replace(/^#/, "").trim();
      if (!slug) return;
      if (slug === "all") {
        setSelectedStep("all");
        setVisibleCount(PAGE_SIZE);
        return;
      }
      const stepNum = SLUG_TO_STEP.get(slug);
      if (stepNum !== undefined) {
        setSelectedStep(stepNum);
        setNotesOpen(true);
        setVisibleCount(PAGE_SIZE);
        const firstClassic = allEntries.find(
          (e) =>
            e.problem.step === stepNum &&
            TIER_ORDER.every((k) => e.approaches[k].isDedicatedCode)
        );
        const firstInStep = firstClassic ?? allEntries.find((e) => e.problem.step === stepNum);
        if (firstInStep) {
          setExpandedIds(new Set([firstInStep.problem.id]));
        }
      }
    };

    const timer = window.setTimeout(applyHash, 0);
    window.addEventListener("hashchange", applyHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", applyHash);
    };
  }, [allEntries]);

  const selectStep = (next: number | "all") => {
    setSelectedStep(next);
    setVisibleCount(PAGE_SIZE);
    if (next === "all") {
      window.history.replaceState(null, "", "#all");
      return;
    }
    const note = THEORY_NOTES_BY_STEP.get(next);
    if (note) {
      window.history.replaceState(null, "", `#${note.slug}`);
    }
    setNotesOpen(true);
    const firstClassic = allEntries.find(
      (e) =>
        e.problem.step === next &&
        TIER_ORDER.every((k) => e.approaches[k].isDedicatedCode)
    );
    const first = firstClassic ?? allEntries.find((e) => e.problem.step === next);
    if (first) {
      setExpandedIds(new Set([first.problem.id]));
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const activeNote = selectedStep === "all" ? null : (THEORY_NOTES_BY_STEP.get(selectedStep) ?? null);
  const trimmed = query.trim().toLowerCase();

  const filteredEntries = useMemo(() => {
    return allEntries.filter((entry) => {
      const p = entry.problem;
      if (selectedStep !== "all" && p.step !== selectedStep) return false;
      if (difficulty !== "all" && p.difficulty !== difficulty) return false;
      if (!trimmed) return true;
      return (
        p.title.toLowerCase().includes(trimmed) ||
        p.pattern.toLowerCase().includes(trimmed) ||
        p.topic.toLowerCase().includes(trimmed) ||
        p.stepTitle.toLowerCase().includes(trimmed) ||
        entry.approaches.best.title.toLowerCase().includes(trimmed)
      );
    });
  }, [allEntries, selectedStep, difficulty, trimmed]);

  const visibleEntries = filteredEntries.slice(0, visibleCount);
  const remaining = Math.max(0, filteredEntries.length - visibleEntries.length);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
      {/* Desktop Sticky Topic Sidebar */}
      <aside
        aria-label="Topic navigation"
        className="hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 space-y-1"
      >
        <div className="px-3 pb-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          Curriculum ({THEORY_NOTES.length} topics)
        </div>
        <button
          type="button"
          onClick={() => selectStep("all")}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-control text-xs font-medium transition-colors border-l-2 ${
            selectedStep === "all"
              ? "border-accent bg-surface text-ink"
              : "border-transparent text-ink-muted hover:text-ink hover:bg-surface/60"
          }`}
        >
          <span>All Topics</span>
          <span className="font-mono text-[11px] tabular-nums">{allEntries.length}</span>
        </button>

        {THEORY_NOTES.map((note) => {
          const isActive = selectedStep === note.step;
          return (
            <button
              key={note.slug}
              type="button"
              onClick={() => selectStep(note.step)}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-control text-xs transition-colors border-l-2 text-left ${
                isActive
                  ? "border-accent bg-surface text-ink font-semibold"
                  : "border-transparent text-ink-muted hover:text-ink hover:bg-surface/60"
              }`}
            >
              <span className="truncate">
                <span className="font-mono text-[11px] mr-1.5 opacity-75">
                  {String(note.step).padStart(2, "0")}
                </span>
                {note.shortTitle}
              </span>
              <span className="font-mono text-[11px] tabular-nums shrink-0 opacity-75">
                {stepCounts.get(note.step) ?? 0}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Main Content Area */}
      <div className="min-w-0 space-y-6">
        {/* Mobile Topic Picker */}
        <div className="lg:hidden space-y-2.5">
          <select
            value={selectedStep === "all" ? "all" : String(selectedStep)}
            onChange={(e) => selectStep(e.target.value === "all" ? "all" : Number(e.target.value))}
            aria-label="Choose a DSA topic"
            className="w-full min-h-[44px] px-3 py-2 rounded-control border border-hairline bg-surface text-base sm:text-xs text-ink"
          >
            <option value="all">All 18 Topics ({allEntries.length} problems)</option>
            {THEORY_NOTES.map((note) => (
              <option key={note.slug} value={String(note.step)}>
                {String(note.step).padStart(2, "0")}. {note.shortTitle} ({stepCounts.get(note.step) ?? 0})
              </option>
            ))}
          </select>

          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            <button
              type="button"
              onClick={() => selectStep("all")}
              className={`shrink-0 min-h-[34px] px-3 py-1 rounded-control border text-xs font-medium whitespace-nowrap transition-colors ${
                selectedStep === "all"
                  ? "bg-accent border-accent text-accent-ink"
                  : "bg-surface border-hairline text-ink-muted"
              }`}
            >
              All ({allEntries.length})
            </button>
            {THEORY_NOTES.map((note) => {
              const isActive = selectedStep === note.step;
              return (
                <button
                  key={note.slug}
                  type="button"
                  onClick={() => selectStep(note.step)}
                  className={`shrink-0 min-h-[34px] px-3 py-1 rounded-control border text-xs whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-accent border-accent text-accent-ink font-semibold"
                      : "bg-surface border-hairline text-ink-muted"
                  }`}
                >
                  {String(note.step).padStart(2, "0")}. {note.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Controls Bar: Search, Difficulty, Global Language */}
        <div className="flex flex-col md:flex-row md:items-center gap-3 pb-4 border-b border-hairline">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Filter problems, patterns, or approaches..."
              aria-label="Filter problems, patterns, or approaches"
              className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-control border border-hairline bg-surface text-base sm:text-xs text-ink placeholder:text-ink-muted"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as "all" | SheetDifficulty);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by difficulty"
              className="min-h-[42px] px-3 py-2 rounded-control border border-hairline bg-surface text-base sm:text-xs text-ink"
            >
              <option value="all">All difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>

            <div
              className="inline-flex p-1 rounded-control border border-hairline bg-surface"
              role="group"
              aria-label="Code language"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = language === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLanguage(opt.id)}
                    className={`min-h-[34px] px-3 py-1 rounded-[6px] font-mono text-xs transition-colors ${
                      active
                        ? "bg-accent text-accent-ink font-semibold"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Topic Theory Notes */}
        {activeNote && (
          <section className="rounded-sheet border border-hairline bg-surface overflow-hidden">
            <button
              type="button"
              onClick={() => setNotesOpen((v) => !v)}
              aria-expanded={notesOpen}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-raised/40 transition-colors"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Topic Study Notes · {stepCounts.get(activeNote.step) ?? 0} problems</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-semibold tracking-tight text-ink">
                  {activeNote.title}
                </h2>
              </div>
              <span className="p-1.5 text-ink-muted shrink-0">
                {notesOpen ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>

            {notesOpen && (
              <div className="border-t border-hairline p-5 space-y-6">
                <p className="text-sm text-ink-muted leading-relaxed max-w-3xl">
                  {activeNote.summary}
                </p>

                {/* Typical Complexity Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-control border border-hairline bg-canvas font-mono text-xs tabular-nums">
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase tracking-wide">Best Case</div>
                    <div className="text-state-final font-semibold mt-0.5">
                      {activeNote.typicalComplexity.best}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase tracking-wide">Average Case</div>
                    <div className="text-state-comparing font-semibold mt-0.5">
                      {activeNote.typicalComplexity.average}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase tracking-wide">Worst Case</div>
                    <div className="text-state-swapping font-semibold mt-0.5">
                      {activeNote.typicalComplexity.worst}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-ink-muted uppercase tracking-wide">Space</div>
                    <div className="text-ink font-semibold mt-0.5">
                      {activeNote.typicalComplexity.space}
                    </div>
                  </div>
                </div>

                {/* Core Concepts 2-col grid */}
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Core Concepts
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeNote.coreConcepts.map((c) => (
                      <div
                        key={c.title}
                        className="p-3.5 rounded-control border border-hairline bg-canvas/70 space-y-1"
                      >
                        <div className="text-sm font-semibold text-ink">{c.title}</div>
                        <p className="text-xs text-ink-muted leading-relaxed">{c.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Patterns Table */}
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Common Patterns &amp; Complexity Bounds
                  </h3>
                  <div className="overflow-x-auto rounded-control border border-hairline">
                    <table className="w-full min-w-[600px] text-left text-xs">
                      <thead className="bg-canvas border-b border-hairline font-mono text-[11px] text-ink-muted">
                        <tr>
                          <th className="py-2.5 px-3 font-medium">Pattern</th>
                          <th className="py-2.5 px-3 font-medium text-state-final">Best</th>
                          <th className="py-2.5 px-3 font-medium text-state-comparing">Average</th>
                          <th className="py-2.5 px-3 font-medium text-state-swapping">Worst</th>
                          <th className="py-2.5 px-3 font-medium">Space</th>
                          <th className="py-2.5 px-3 font-medium">Use Case</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-hairline bg-surface">
                        {activeNote.commonPatterns.map((row) => (
                          <tr key={row.name}>
                            <td className="py-2.5 px-3 font-medium text-ink">{row.name}</td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-state-final">
                              {row.bestTime}
                            </td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-state-comparing">
                              {row.avgTime}
                            </td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-state-swapping">
                              {row.worstTime}
                            </td>
                            <td className="py-2.5 px-3 font-mono tabular-nums text-ink-muted">
                              {row.space}
                            </td>
                            <td className="py-2.5 px-3 text-ink-muted">{row.useCase}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* When to Use & Pitfalls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-control border border-hairline bg-canvas/70 space-y-2">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-state-visited">
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>When to Use</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed">
                      {activeNote.whenToUse.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-state-visited shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-control border border-hairline bg-canvas/70 space-y-2">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-state-swapping">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pitfalls &amp; Edge Cases</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed">
                      {activeNote.pitfalls.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-state-swapping shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Dry-Run Tip */}
                <div className="p-3.5 rounded-control border border-accent/30 bg-accent/5 flex items-start gap-2.5 text-xs text-ink">
                  <Lightbulb className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <span className="font-semibold text-accent">Dry-run tip:</span>{" "}
                    {activeNote.dryRunTip}
                  </p>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Problem Solutions Heading & Flagship Note */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="space-y-0.5">
            <h2 className="text-base font-semibold text-ink">
              {activeNote ? `${activeNote.shortTitle} Problems` : "All 419 Problems"}{" "}
              <span className="font-mono text-xs text-ink-muted font-normal tabular-nums">
                ({filteredEntries.length})
              </span>
            </h2>
            <p className="text-xs text-ink-muted">
              Click any problem to compare Worst Case (Brute), Average Case (Better), and Best Case (Optimal).
            </p>
          </div>
          {!activeNote && (
            <span className="font-mono text-[11px] text-ink-muted">
              Flagship 3× dedicated code marked <span className="text-accent">3x code</span>
            </span>
          )}
        </div>

        {/* Problems List */}
        {visibleEntries.length === 0 ? (
          <div className="py-12 text-center text-sm text-ink-muted border border-dashed border-hairline rounded-sheet">
            No problems match your current filters.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleEntries.map((entry) => (
              <ProblemTheoryCard
                key={entry.problem.id}
                entry={entry}
                language={language}
                expanded={expandedIds.has(entry.problem.id)}
                onToggle={() => toggleExpand(entry.problem.id)}
              />
            ))}

            {remaining > 0 && (
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                  className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-control border border-hairline bg-surface text-xs font-medium text-ink hover:border-ink-muted transition-colors"
                >
                  Show more ({remaining} remaining)
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
