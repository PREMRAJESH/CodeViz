"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { bubbleSortLesson } from "@/engine/algorithms/bubbleSort";
import { binarySearchLesson } from "@/engine/algorithms/binarySearch";
import { linkedListReversalLesson } from "@/engine/algorithms/linkedListReversal";
import { dijkstraLesson, dpGridLcsLesson, heapSortLesson } from "@/engine/labs/treeGraphDpLabs";
import { resolveCodeView } from "@/engine/codeSnippets";
import type { AnyLessonDefinition } from "@/engine/lessons";
import VisualRenderer from "@/components/views/VisualRenderer";
import CodeBlock from "@/components/workspace/CodeBlock";
import { useTracePlayer } from "@/lib/useTracePlayer";
import type { CodeLanguage, NarrationDetail, PlaybackSpeed } from "@/lib/store";

const DEMO_ENGINES: { id: string; label: string; lesson: AnyLessonDefinition }[] = [
  { id: "bubble-sort", label: "Bubble Sort", lesson: bubbleSortLesson },
  { id: "binary-search", label: "Binary Search", lesson: binarySearchLesson },
  { id: "dijkstra-shortest-path", label: "Dijkstra", lesson: dijkstraLesson },
  { id: "dp-grid-lcs", label: "2D LCS DP", lesson: dpGridLcsLesson },
  { id: "linked-list-reversal", label: "Linked List", lesson: linkedListReversalLesson },
  { id: "heap-sort", label: "Heap Sort", lesson: heapSortLesson },
];

const HERO_SPEEDS: readonly PlaybackSpeed[] = [0.5, 1, 2, 4];
const LANGS: { id: CodeLanguage; label: string }[] = [
  { id: "cpp", label: "C++" },
  { id: "java", label: "Java" },
  { id: "python", label: "Python" },
];

export default function ProductHeroShowcase() {
  const [activeId, setActiveId] = useState(DEMO_ENGINES[0].id);
  const [language, setLanguage] = useState<CodeLanguage>("cpp");
  const [detail, setDetail] = useState<NarrationDetail>("short");
  const [captionIdx, setCaptionIdx] = useState(0);

  const selected = DEMO_ENGINES.find((e) => e.id === activeId) ?? DEMO_ENGINES[0];
  const lesson = selected.lesson;

  const trace = useMemo(() => {
    const res = lesson.buildTraceFromRaw(lesson.defaultRawInput);
    return res.ok ? res.trace : null;
  }, [lesson]);

  const snapshots = trace?.snapshots ?? [];
  const total = snapshots.length;
  const activeSnap = snapshots[Math.min(captionIdx, Math.max(0, total - 1))];
  const captionText = activeSnap
    ? detail === "short"
      ? activeSnap.narration.short
      : activeSnap.narration.detailed
    : "";

  const player = useTracePlayer({
    totalSteps: total,
    captionText,
    active: true,
    initialSpeed: 1,
    initialMuted: true,
    onStepChange: setCaptionIdx,
  });

  const current = snapshots[player.stepIndex];
  const codeView = useMemo(() => {
    if (!current) return { lines: lesson.codeLines, activeLine: 1 };
    return resolveCodeView(selected.id, language, current.codeLine, lesson.codeLines);
  }, [selected.id, language, current, lesson.codeLines]);

  const handleSelectEngine = (id: string) => {
    setActiveId(id);
    setCaptionIdx(0);
    player.resetTo(0);
  };

  return (
    <div className="rounded-sheet border border-hairline bg-surface overflow-hidden">
      {/* Top workbench bar: algorithm switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-hairline bg-canvas">
        <div
          className="flex items-center gap-1 overflow-x-auto pb-0.5 max-w-full"
          role="tablist"
          aria-label="Live algorithm preview selector"
        >
          {DEMO_ENGINES.map((engine) => (
            <button
              key={engine.id}
              type="button"
              role="tab"
              aria-selected={engine.id === activeId}
              onClick={() => handleSelectEngine(engine.id)}
              className={`min-h-[34px] px-3 py-1 rounded-[6px] text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                engine.id === activeId
                  ? "bg-accent text-accent-ink font-semibold"
                  : "text-ink-muted hover:text-ink hover:bg-raised"
              }`}
            >
              {engine.label}
            </button>
          ))}
        </div>

        <Link
          href={`/lesson/${selected.id}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline whitespace-nowrap shrink-0"
        >
          <span>Full workspace</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Main split workbench: live canvas + synced multi-language code */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
        {/* Live Canvas */}
        <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-hairline">
          <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-ink-muted tabular-nums">
            <span>
              {lesson.sectionName} · {lesson.timeSummary} / {lesson.spaceSummary}
            </span>
            <span>
              Step {player.stepIndex + 1} / {Math.max(1, total)}
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center rounded-control border border-hairline bg-canvas p-4 min-h-[240px] overflow-x-auto">
            {current && <VisualRenderer state={current.state} surface="dark" compact />}
          </div>

          {/* Caption + live counters */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p
                className="text-sm text-ink leading-relaxed flex-1 min-w-[200px]"
                aria-live="polite"
              >
                {captionText}
              </p>
              <div className="inline-flex rounded-control border border-hairline bg-canvas p-0.5 shrink-0">
                {(["short", "detailed"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setDetail(m)}
                    className={`px-2 py-1 rounded-[5px] font-mono text-[10px] transition-colors ${
                      detail === m ? "bg-raised text-accent font-semibold" : "text-ink-muted"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {current && (
              <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-ink-muted tabular-nums">
                {Object.entries(current.counters)
                  .slice(0, 4)
                  .map(([k, v]) => (
                    <span key={k}>
                      {k}: <strong className="text-ink">{v}</strong>
                    </span>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Synced Code Panel */}
        <div className="lg:col-span-5 flex flex-col bg-canvas/50 min-h-0">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-hairline">
            <div className="inline-flex rounded-control border border-hairline bg-canvas p-0.5">
              {LANGS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLanguage(l.id)}
                  className={`px-2.5 py-1 rounded-[5px] font-mono text-[10px] transition-colors ${
                    language === l.id
                      ? "bg-raised text-accent font-semibold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-[10px] text-ink-muted tabular-nums">
              Line {codeView.activeLine}
            </span>
          </div>

          <div className="flex-1 overflow-auto p-3 max-h-[340px]">
            <CodeBlock lines={codeView.lines} activeLine={codeView.activeLine} language={language} />
          </div>
        </div>
      </div>

      {/* Transport bar */}
      <div className="px-4 sm:px-5 py-3 border-t border-hairline bg-canvas space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => player.resetTo(0)}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-control border border-hairline text-ink-muted hover:text-ink hover:border-ink-muted transition-colors"
            aria-label="Restart preview"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => player.goToStep(player.stepIndex - 1)}
            disabled={player.stepIndex === 0}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-control border border-hairline text-ink hover:border-ink-muted disabled:opacity-40 transition-colors"
            aria-label="Previous step"
          >
            <SkipBack className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={player.togglePlay}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-control bg-accent text-accent-ink text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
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
            disabled={player.stepIndex >= total - 1}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-control border border-hairline text-ink hover:border-ink-muted disabled:opacity-40 transition-colors"
            aria-label="Next step"
          >
            <SkipForward className="w-4 h-4" aria-hidden="true" />
          </button>

          <input
            type="range"
            min={0}
            max={Math.max(0, total - 1)}
            value={player.stepIndex}
            onChange={(e) => player.goToStep(Number(e.target.value))}
            aria-label="Seek preview step"
            className="cv-seek flex-1 min-w-[90px] mx-1"
          />

          <div className="inline-flex rounded-control border border-hairline bg-surface p-0.5">
            {HERO_SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => player.setSpeed(s)}
                className={`px-2 py-1 rounded-[5px] font-mono text-[10px] tabular-nums transition-colors ${
                  player.speed === s ? "bg-raised text-accent font-semibold" : "text-ink-muted"
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={player.toggleMute}
            className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 rounded-control border text-xs transition-colors whitespace-nowrap ${
              player.muted
                ? "border-hairline text-ink-muted hover:text-ink"
                : "border-accent text-accent bg-raised"
            }`}
            aria-label={player.muted ? "Enable voice narration" : "Mute voice narration"}
          >
            {player.muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{player.muted ? "Voice" : "Voice On"}</span>
          </button>
        </div>

        {player.voiceNotice && (
          <p className="font-mono text-[11px] text-state-comparing text-center" role="status">
            {player.voiceNotice}
          </p>
        )}
      </div>
    </div>
  );
}
