"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  Check,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { TraversalOrder } from "@/engine/algorithms/binaryTreeTraversal";
import { resolveCodeView } from "@/engine/codeSnippets";
import { resolveLessonById } from "@/engine/lessonResolver";
import { useAppStore, type CodeLanguage, type NarrationDetail } from "@/lib/store";
import { SPEED_OPTIONS, useTracePlayer } from "@/lib/useTracePlayer";
import VisualRenderer from "@/components/views/VisualRenderer";
import CodeBlock from "./CodeBlock";

interface LessonWorkspaceProps {
  lessonId: string;
}

type LessonTab = "execute" | "problem" | "analysis";
type MobilePane = "canvas" | "code" | "explain";

const LANG_OPTIONS: { id: CodeLanguage; label: string }[] = [
  { id: "cpp", label: "C++" },
  { id: "java", label: "Java" },
  { id: "python", label: "Python" },
];

export default function LessonWorkspace({ lessonId }: LessonWorkspaceProps) {
  const resolved = useMemo(() => resolveLessonById(lessonId), [lessonId]);
  const lesson = resolved?.lesson;
  const enhancement = resolved?.enhancement;
  const codeKey = resolved?.engineId ?? lessonId;
  const {
    settings,
    progress,
    updateSettings,
    recordLessonVisit,
    toggleCompleted,
    toggleRevisionDue,
  } = useAppStore();

  const [rawInput, setRawInput] = useState<Record<string, string>>(
    () => ({ ...(lesson?.defaultRawInput ?? {}) })
  );
  const [appliedInput, setAppliedInput] = useState<Record<string, string>>(
    () => ({ ...(lesson?.defaultRawInput ?? {}) })
  );
  const [inputError, setInputError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<LessonTab>("execute");
  const [language, setLanguage] = useState<CodeLanguage>(settings.defaultLanguage);
  const [narrationDetail, setNarrationDetail] = useState<NarrationDetail>(
    settings.narrationDetail
  );
  const [showCode, setShowCode] = useState(true);
  const [showExplain, setShowExplain] = useState(true);
  const [mobilePane, setMobilePane] = useState<MobilePane>("canvas");

  useEffect(() => {
    setLanguage(settings.defaultLanguage);
  }, [settings.defaultLanguage]);

  useEffect(() => {
    setNarrationDetail(settings.narrationDetail);
  }, [settings.narrationDetail]);

  const traceBuild = useMemo(() => {
    if (!lesson) return null;
    const res = lesson.buildTraceFromRaw(appliedInput);
    if (res.ok) return res.trace;
    const fallback = lesson.buildTraceFromRaw(lesson.defaultRawInput);
    return fallback.ok ? fallback.trace : null;
  }, [lesson, appliedInput]);

  const snapshots = traceBuild?.snapshots ?? [];
  const totalSteps = snapshots.length;

  const currentForCaption = snapshots[0];
  const [captionSnapshotIdx, setCaptionSnapshotIdx] = useState(0);
  const activeSnap = snapshots[Math.min(captionSnapshotIdx, Math.max(0, totalSteps - 1))] ?? currentForCaption;
  const captionText = activeSnap
    ? narrationDetail === "short"
      ? activeSnap.narration.short
      : activeSnap.narration.detailed
    : "";

  const player = useTracePlayer({
    totalSteps,
    captionText,
    active: activeTab === "execute",
    initialSpeed: settings.defaultSpeed,
    initialMuted: !settings.voiceEnabled,
    voiceURI: settings.voiceURI,
  });

  useEffect(() => {
    setCaptionSnapshotIdx(player.stepIndex);
  }, [player.stepIndex]);

  useEffect(() => {
    if (lesson) recordLessonVisit(lesson.id, player.stepIndex);
  }, [lesson, player.stepIndex, recordLessonVisit]);

  const current = snapshots[player.stepIndex];

  const codeView = useMemo(() => {
    if (!lesson || !current) return { lines: [], activeLine: 1 };
    return resolveCodeView(codeKey, language, current.codeLine, lesson.codeLines);
  }, [lesson, current, language, codeKey]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (e.code === "Space") {
        e.preventDefault();
        if (activeTab !== "execute") setActiveTab("execute");
        player.togglePlay();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        player.goToStep(player.stepIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        player.goToStep(player.stepIndex - 1);
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        player.goToStep(0);
      } else if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        player.toggleMute();
      } else if (e.key === "c" || e.key === "C") {
        e.preventDefault();
        setShowCode((prev) => !prev);
      } else if (e.key === "e" || e.key === "E") {
        e.preventDefault();
        setShowExplain((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTab, player]);

  const handleApplyInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lesson) return;
    const res = lesson.buildTraceFromRaw(rawInput);
    if (!res.ok) {
      setInputError(res.error);
      return;
    }
    setInputError(null);
    player.resetTo(0);
    setAppliedInput({ ...rawInput });
    setActiveTab("execute");
  };

  const applyPreset = (presetRaw: Record<string, string>) => {
    if (!lesson) return;
    const res = lesson.buildTraceFromRaw(presetRaw);
    if (!res.ok) return;
    setInputError(null);
    player.resetTo(0);
    setRawInput({ ...presetRaw });
    setAppliedInput({ ...presetRaw });
    setActiveTab("execute");
  };

  const switchTreeOrder = (order: TraversalOrder) => {
    const nextRaw = { ...rawInput, order };
    setRawInput(nextRaw);
    applyPreset(nextRaw);
  };

  if (!lesson || !current || !traceBuild) {
    return (
      <div className="min-h-screen bg-canvas text-ink flex flex-col items-center justify-center p-6 text-center">
        <p className="font-mono text-sm text-ink-muted mb-4">Lesson not found.</p>
        <Link
          href="/roadmap"
          className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-control bg-accent text-accent-ink font-semibold text-sm"
        >
          Back to Sheet
        </Link>
      </div>
    );
  }

  const isDone = progress.completedIds.includes(lesson.id);
  const isDue = progress.revisionDueIds.includes(lesson.id);

  const desktopGridCols =
    showCode && showExplain
      ? "lg:grid-cols-[310px_minmax(0,1fr)_320px]"
      : showCode && !showExplain
        ? "lg:grid-cols-[310px_minmax(0,1fr)]"
        : !showCode && showExplain
          ? "lg:grid-cols-[minmax(0,1fr)_320px]"
          : "lg:grid-cols-[minmax(0,1fr)]";

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-canvas text-ink">
      {/* Top Bar */}
      <header className="border-b border-hairline bg-surface px-4 py-3 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/roadmap"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-control border border-hairline text-ink-muted hover:text-ink hover:border-ink-muted transition-colors shrink-0"
              aria-label="Back to Striver A2Z sheet"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </Link>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2.5">
                <h1 className="text-base sm:text-lg font-semibold tracking-tight truncate">
                  {lesson.title}
                </h1>
                <span
                  className={`font-mono text-[11px] ${
                    resolved?.isBespoke ? "text-state-final" : "text-state-visited"
                  }`}
                >
                  {resolved?.isBespoke ? lesson.status : `pattern lab · ${resolved?.engineId}`}
                </span>
              </div>
              <p className="font-mono text-[11px] text-ink-muted truncate tabular-nums">
                {lesson.sectionName} · {lesson.pattern} · {lesson.timeSummary} / {lesson.spaceSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mark done / revision */}
            <button
              type="button"
              onClick={() => toggleCompleted(lesson.id)}
              aria-pressed={isDone}
              className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-control border text-xs font-medium transition-colors whitespace-nowrap ${
                isDone
                  ? "bg-state-final/15 border-state-final text-state-final"
                  : "border-hairline bg-canvas text-ink-muted hover:text-ink"
              }`}
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isDone ? "Done" : "Mark Done"}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleRevisionDue(lesson.id)}
              aria-pressed={isDue}
              className={`min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-control border text-xs font-medium transition-colors whitespace-nowrap ${
                isDue
                  ? "border-state-comparing text-state-comparing bg-raised"
                  : "border-hairline bg-canvas text-ink-muted hover:text-ink"
              }`}
              title="Flag for revision"
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isDue ? "Saved" : "Revise"}</span>
            </button>

            {/* Section tabs */}
            <div className="inline-flex rounded-control border border-hairline bg-canvas p-0.5">
              {(
                [
                  { id: "problem", label: "Problem" },
                  { id: "execute", label: "Execution" },
                  { id: "analysis", label: "Complexity" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (tab.id !== "execute") player.pause();
                    setActiveTab(tab.id);
                  }}
                  className={`min-h-[32px] px-2.5 py-1 rounded-[6px] text-xs font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-accent text-accent-ink font-semibold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === "execute" && (
              <div className="hidden lg:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowCode((s) => !s)}
                  className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-control border border-hairline bg-canvas text-xs text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
                  title="Toggle Code panel (C)"
                >
                  {showCode ? (
                    <PanelLeftClose className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <PanelLeftOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Code</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowExplain((s) => !s)}
                  className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1.5 rounded-control border border-hairline bg-canvas text-xs text-ink-muted hover:text-ink transition-colors whitespace-nowrap"
                  title="Toggle Explanation panel (E)"
                >
                  {showExplain ? (
                    <PanelRightClose className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <PanelRightOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Explain</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Editable Input Bar */}
        <form
          onSubmit={handleApplyInput}
          className="mt-3 pt-3 border-t border-hairline flex flex-wrap items-end gap-2.5"
        >
          {lesson.inputFields.map((field) => (
            <div key={field.key} className="flex flex-col gap-1 min-w-[180px] flex-1 max-w-sm">
              <label
                htmlFor={`input-${field.key}`}
                className="font-mono text-[11px] text-ink-muted"
              >
                {field.label}
              </label>
              <input
                id={`input-${field.key}`}
                type="text"
                value={rawInput[field.key] ?? ""}
                onChange={(e) =>
                  setRawInput((prev) => ({ ...prev, [field.key]: e.target.value }))
                }
                placeholder={field.placeholder}
                className="min-h-[38px] font-mono text-xs px-3 py-1.5 rounded-control border border-hairline bg-canvas text-ink focus:border-accent"
              />
            </div>
          ))}

          {lesson.id === "binary-tree-traversal" && (
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] text-ink-muted">Traversal Order</span>
              <div className="inline-flex rounded-control border border-hairline bg-canvas p-0.5">
                {(["inorder", "preorder", "postorder"] as const).map((ord) => (
                  <button
                    key={ord}
                    type="button"
                    onClick={() => switchTreeOrder(ord)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-[6px] text-xs font-mono capitalize transition-colors ${
                      (appliedInput.order || "inorder") === ord
                        ? "bg-accent text-accent-ink font-semibold"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {ord}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            className="min-h-[38px] px-4 py-1.5 rounded-control bg-accent text-accent-ink text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Apply Input
          </button>

          <div className="flex flex-wrap items-center gap-1.5 ml-auto">
            {lesson.presetInputs.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.raw)}
                className="min-h-[34px] px-2.5 py-1 rounded-control border border-hairline bg-canvas text-[11px] text-ink-muted hover:text-ink hover:border-ink-muted transition-colors whitespace-nowrap"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </form>
        {inputError && (
          <p className="mt-2 font-mono text-xs text-state-swapping" role="alert">
            {inputError}
          </p>
        )}
      </header>

      {/* Problem & Approach Ladder Tab */}
      {activeTab === "problem" && (
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-4xl space-y-8">
            <section className="space-y-3 border-b border-hairline pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold">{lesson.title}</h2>
                {enhancement?.sourceUrl && (
                  <a
                    href={enhancement.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                  >
                    <span>Official sheet reference</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
              <p className="text-sm text-ink/90 leading-relaxed max-w-3xl">
                {lesson.problemStatement}
              </p>
              <div className="pt-2">
                <h3 className="font-mono text-xs text-ink-muted mb-2">Constraints</h3>
                <ul className="space-y-1 text-sm text-ink-muted list-disc list-inside">
                  {lesson.constraints.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="space-y-2 border-b border-hairline pb-6">
              <h3 className="font-mono text-xs text-accent">Intuition</h3>
              <p className="text-sm text-ink/90 leading-relaxed max-w-3xl">{lesson.intuition}</p>
            </section>

            <section className="space-y-4">
              <h3 className="font-mono text-xs text-ink-muted">Approach Ladder</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border-t border-hairline pt-4 space-y-2">
                  <div className="font-mono text-[11px] text-ink-muted">1. Brute Force</div>
                  <h4 className="text-base font-semibold">{lesson.bruteForce.title}</h4>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {lesson.bruteForce.summary}
                  </p>
                  <div className="font-mono text-xs text-ink tabular-nums pt-1">
                    {lesson.bruteForce.timeComplexity} · {lesson.bruteForce.spaceComplexity}
                  </div>
                </div>

                {enhancement?.better && (
                  <div className="border-t border-state-comparing pt-4 space-y-2">
                    <div className="font-mono text-[11px] text-state-comparing">2. Better</div>
                    <h4 className="text-base font-semibold">{enhancement.better.title}</h4>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {enhancement.better.summary}
                    </p>
                    <div className="font-mono text-xs text-ink tabular-nums pt-1">
                      {enhancement.better.timeComplexity} · {enhancement.better.spaceComplexity}
                    </div>
                  </div>
                )}

                <div className="border-t border-state-final pt-4 space-y-2">
                  <div className="font-mono text-[11px] text-state-final">
                    {enhancement?.better ? "3. Optimal" : "2. Optimal"}
                  </div>
                  <h4 className="text-base font-semibold">{lesson.optimal.title}</h4>
                  <p className="text-sm text-ink-muted leading-relaxed">{lesson.optimal.summary}</p>
                  <div className="font-mono text-xs text-ink tabular-nums pt-1">
                    {lesson.optimal.timeComplexity} · {lesson.optimal.spaceComplexity}
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-2 border-t border-hairline pt-6">
              <h3 className="font-mono text-xs text-ink-muted">Edge Cases Tested</h3>
              <ul className="space-y-1 text-sm text-ink-muted list-disc list-inside">
                {lesson.edgeCases.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </section>

            <button
              type="button"
              onClick={() => setActiveTab("execute")}
              className="min-h-[44px] px-5 py-2.5 rounded-control bg-accent text-accent-ink text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Open Live Execution Canvas
            </button>
          </div>
        </main>
      )}

      {/* Complexity Tab */}
      {activeTab === "analysis" && (
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-4xl space-y-8">
            <section className="border-t border-state-final pt-4 space-y-2">
              <div className="font-mono text-xs text-state-final">Verified Output</div>
              <div className="font-mono text-lg font-semibold text-ink break-all tabular-nums">
                {traceBuild.outputSummary}
              </div>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-muted tabular-nums">
                {Object.entries(snapshots[totalSteps - 1].counters).map(([k, v]) => (
                  <span key={k}>
                    {k}: <strong className="text-ink">{v}</strong>
                  </span>
                ))}
                <span>
                  steps: <strong className="text-ink">{totalSteps}</strong>
                </span>
              </div>
            </section>

            <section className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-hairline pt-6 font-mono text-xs tabular-nums">
              <div>
                <div className="text-ink-muted mb-1">Best Time</div>
                <div className="text-sm text-ink font-semibold">{lesson.complexity.bestTime}</div>
              </div>
              <div>
                <div className="text-ink-muted mb-1">Average Time</div>
                <div className="text-sm text-ink font-semibold">
                  {lesson.complexity.averageTime}
                </div>
              </div>
              <div>
                <div className="text-ink-muted mb-1">Worst Time</div>
                <div className="text-sm text-ink font-semibold">{lesson.complexity.worstTime}</div>
              </div>
              <div>
                <div className="text-ink-muted mb-1">Space</div>
                <div className="text-sm text-ink font-semibold">{lesson.complexity.space}</div>
              </div>
              {lesson.complexity.stable && (
                <div>
                  <div className="text-ink-muted mb-1">Stability</div>
                  <div className="text-sm text-ink font-semibold">{lesson.complexity.stable}</div>
                </div>
              )}
              {lesson.complexity.inPlace && (
                <div>
                  <div className="text-ink-muted mb-1">In-Place</div>
                  <div className="text-sm text-ink font-semibold">{lesson.complexity.inPlace}</div>
                </div>
              )}
            </section>

            <section className="border-t border-hairline pt-6 space-y-3">
              <h3 className="font-mono text-xs text-accent">Trade-offs & When To Use</h3>
              <ul className="space-y-2 text-sm text-ink/90 list-disc list-inside leading-relaxed">
                {lesson.tradeOffs.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      )}

      {/* Execution Workspace */}
      {activeTab === "execute" && (
        <>
          <div className="lg:hidden flex border-b border-hairline bg-surface">
            {(
              [
                { id: "canvas", label: "Canvas" },
                { id: "code", label: "Code" },
                { id: "explain", label: "Explain & Vars" },
              ] as const
            ).map((pane) => (
              <button
                key={pane.id}
                type="button"
                onClick={() => setMobilePane(pane.id)}
                className={`flex-1 min-h-[44px] py-2.5 text-xs font-medium border-b-2 transition-colors ${
                  mobilePane === pane.id
                    ? "border-accent text-ink"
                    : "border-transparent text-ink-muted"
                }`}
              >
                {pane.label}
              </button>
            ))}
          </div>

          <main className={`flex-1 min-h-0 grid grid-cols-1 ${desktopGridCols} overflow-hidden`}>
            {/* Left Code Panel with C++ / Java / Python tabs */}
            <aside
              className={`border-r border-hairline bg-surface/60 flex-col min-h-0 overflow-hidden ${
                showCode ? "lg:flex" : "lg:hidden"
              } ${mobilePane === "code" ? "flex" : "hidden"}`}
              aria-label="Synchronized source code"
            >
              <div className="px-3 py-2 border-b border-hairline flex items-center justify-between gap-2">
                <div className="inline-flex rounded-control bg-canvas border border-hairline p-0.5">
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setLanguage(opt.id);
                        updateSettings({ defaultLanguage: opt.id });
                      }}
                      className={`px-2.5 py-1 rounded-[6px] font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                        language === opt.id
                          ? "bg-raised text-accent"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  L{codeView.activeLine}
                </span>
              </div>
              <div className="flex-1 overflow-auto p-3">
                <CodeBlock
                  lines={codeView.lines}
                  activeLine={codeView.activeLine}
                  language={language}
                />
              </div>
            </aside>

            {/* Center Dominant Visualization Stage */}
            <section
              className={`flex-col min-h-0 overflow-y-auto bg-canvas ${
                mobilePane === "canvas" ? "flex" : "hidden lg:flex"
              }`}
              aria-label="Algorithm visualization canvas"
            >
              <div className="flex-1 flex flex-col justify-center px-4 sm:px-8 py-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5 font-mono text-xs tabular-nums">
                  <div className="flex items-center gap-2">
                    <span className="text-accent font-semibold">{current.stage}</span>
                    <span className="text-ink-muted" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-ink font-medium">{current.eventType}</span>
                  </div>
                  <div className="text-ink-muted">
                    Step {player.stepIndex + 1} / {totalSteps}
                  </div>
                </div>

                <div className="rounded-sheet border border-hairline bg-surface p-4 sm:p-6">
                  <VisualRenderer state={current.state} />
                </div>

                {/* Live Caption synced directly with voice */}
                <div
                  className="mt-5 border-t border-hairline pt-4"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-mono text-[11px] text-ink-muted">
                      Caption ({narrationDetail})
                      {player.isSpeaking && (
                        <span className="ml-2 text-accent font-semibold">Speaking</span>
                      )}
                    </span>
                    <div className="flex items-center gap-3">
                      {player.speechAvailable && (
                        <button
                          type="button"
                          onClick={() => player.speakNow()}
                          className="font-mono text-[11px] text-accent hover:underline whitespace-nowrap"
                        >
                          Read step
                        </button>
                      )}
                      {!player.speechAvailable && (
                        <span className="font-mono text-[11px] text-ink-muted">
                          Speech unavailable — using timed advance
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm sm:text-[15px] text-ink leading-relaxed">{captionText}</p>
                </div>
              </div>
            </section>

            {/* Right Explanation, Counters & Variables Panel */}
            <aside
              className={`border-l border-hairline bg-surface/60 flex-col min-h-0 overflow-y-auto ${
                showExplain ? "lg:flex" : "lg:hidden"
              } ${mobilePane === "explain" ? "flex" : "hidden"}`}
              aria-label="Explanation, counters, and variables"
            >
              <div className="px-4 py-2.5 border-b border-hairline flex items-center justify-between">
                <span className="font-mono text-xs text-ink-muted">Explanation</span>
                <div className="inline-flex rounded-control border border-hairline bg-canvas p-0.5">
                  {(["short", "detailed"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setNarrationDetail(mode);
                        updateSettings({ narrationDetail: mode });
                      }}
                      className={`px-2 py-0.5 rounded-[6px] text-[11px] capitalize transition-colors ${
                        narrationDetail === mode
                          ? "bg-raised text-accent font-semibold"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 space-y-5">
                <div className="space-y-4 text-xs leading-relaxed">
                  <div>
                    <div className="font-mono text-[11px] text-accent mb-1">What Changed</div>
                    <p className="text-ink">{current.narration.whatChanged}</p>
                  </div>
                  <div className="border-t border-hairline pt-3">
                    <div className="font-mono text-[11px] text-state-final mb-1">Why</div>
                    <p className="text-ink/90">{current.narration.why}</p>
                  </div>
                  <div className="border-t border-hairline pt-3">
                    <div className="font-mono text-[11px] text-ink-muted mb-1">What Comes Next</div>
                    <p className="text-ink-muted">{current.narration.whatNext}</p>
                  </div>
                </div>

                {/* Counters */}
                <div className="pt-4 border-t border-hairline">
                  <div className="font-mono text-[11px] text-ink-muted mb-2.5">Counters</div>
                  <div className="grid grid-cols-2 gap-3 tabular-nums">
                    {Object.entries(current.counters).map(([key, value]) => (
                      <div key={key}>
                        <div className="font-mono text-[11px] text-ink-muted truncate">{key}</div>
                        <div className="font-mono text-lg font-semibold text-ink">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Variables */}
                <div className="pt-4 border-t border-hairline">
                  <div className="font-mono text-[11px] text-ink-muted mb-2">Variables</div>
                  <div className="divide-y divide-hairline font-mono text-xs tabular-nums">
                    {Object.entries(current.variables).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between gap-2 py-1.5">
                        <span className="text-ink-muted">{key}</span>
                        <span className="text-accent font-medium truncate">
                          {value === null ? "null" : String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </main>
        </>
      )}

      {/* Playback Control Bar */}
      <footer className="border-t border-hairline bg-surface px-4 py-3 shrink-0">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => player.goToStep(0)}
              className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-control border border-hairline bg-canvas text-ink hover:border-ink-muted transition-colors"
              aria-label="Reset (R)"
              title="Reset (R)"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => player.goToStep(player.stepIndex - 1)}
              disabled={player.stepIndex === 0}
              className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-control border border-hairline bg-canvas text-ink hover:border-ink-muted disabled:opacity-40 transition-colors"
              aria-label="Previous step (Left arrow)"
              title="Previous step (←)"
            >
              <SkipBack className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeTab !== "execute") setActiveTab("execute");
                player.togglePlay();
              }}
              className="min-h-[42px] inline-flex items-center gap-1.5 px-4 rounded-control bg-accent text-accent-ink text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              aria-label={player.isPlaying ? "Pause (Space)" : "Play (Space)"}
              title="Play / Pause (Space)"
            >
              {player.isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{player.isPlaying ? "Pause" : "Play"}</span>
            </button>
            <button
              type="button"
              onClick={() => player.goToStep(player.stepIndex + 1)}
              disabled={player.stepIndex >= totalSteps - 1}
              className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-control border border-hairline bg-canvas text-ink hover:border-ink-muted disabled:opacity-40 transition-colors"
              aria-label="Next step (Right arrow)"
              title="Next step (→)"
            >
              <SkipForward className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 min-w-[140px] flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={Math.max(0, totalSteps - 1)}
              value={player.stepIndex}
              onChange={(e) => player.goToStep(Number(e.target.value))}
              aria-label="Seek timeline step"
              className="cv-seek flex-1"
            />
            <span className="font-mono text-xs text-ink-muted shrink-0 tabular-nums">
              {player.stepIndex + 1}/{totalSteps}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Speed 0.5x to 4x */}
            <div className="inline-flex rounded-control border border-hairline bg-canvas p-0.5">
              {SPEED_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    player.setSpeed(opt);
                    updateSettings({ defaultSpeed: opt });
                  }}
                  className={`min-h-[32px] px-2 py-1 rounded-[6px] font-mono text-[11px] tabular-nums transition-colors ${
                    player.speed === opt
                      ? "bg-raised text-accent font-semibold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {opt}x
                </button>
              ))}
            </div>

            {player.voices.length > 0 && (
              <select
                value={settings.voiceURI}
                onChange={(e) => updateSettings({ voiceURI: e.target.value })}
                aria-label="Narration voice"
                className="hidden md:block min-h-[38px] max-w-[150px] px-2 rounded-control border border-hairline bg-canvas text-[11px] text-ink truncate"
              >
                <option value="">System voice</option>
                {player.voices.map((v, idx) => (
                  <option key={`${v.voiceURI}-${idx}`} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => {
                const nextVoiceOn = player.muted;
                player.toggleMute();
                updateSettings({ voiceEnabled: nextVoiceOn });
              }}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 rounded-control border text-xs transition-colors whitespace-nowrap ${
                player.muted
                  ? "border-hairline bg-canvas text-ink-muted hover:text-ink"
                  : "border-accent bg-raised text-accent"
              }`}
              aria-label={player.muted ? "Unmute voice (M)" : "Mute voice (M)"}
              title="Toggle voice narration (M)"
            >
              {player.muted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{player.muted ? "Muted" : "Voice On"}</span>
            </button>
          </div>
        </div>
        {player.voiceNotice && (
          <p className="mt-1.5 font-mono text-[11px] text-state-comparing text-center" role="status">
            {player.voiceNotice}
          </p>
        )}
      </footer>
    </div>
  );
}
