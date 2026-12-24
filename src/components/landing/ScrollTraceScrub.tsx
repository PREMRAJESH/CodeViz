"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { bubbleSortLesson } from "@/engine/algorithms/bubbleSort";
import { resolveCodeView } from "@/engine/codeSnippets";
import VisualRenderer from "@/components/views/VisualRenderer";
import CodeBlock from "@/components/workspace/CodeBlock";
import { useAppStore } from "@/lib/store";

gsap.registerPlugin(ScrollTrigger);

const LAYERS = [
  {
    index: "01",
    title: "Real Execution",
    detail: "Algorithms execute deterministically in TypeScript and clone an isolated snapshot at every meaningful action.",
  },
  {
    index: "02",
    title: "Identity Motion",
    detail: "Every bar, pointer, and node retains its unique ID so values travel cleanly across swaps instead of flashing.",
  },
  {
    index: "03",
    title: "Line-Synced Code",
    detail: "C++, Java, and Python implementations highlight the exact 1-based line executed at each snapshot.",
  },
  {
    index: "04",
    title: "Voice & Captions",
    detail: "Pre-authored short and detailed templates narrate real runtime values in sync with playback.",
  },
  {
    index: "05",
    title: "Live Counters",
    detail: "Comparisons, swaps, passes, and pointer positions are derived strictly from the snapshot itself.",
  },
];

/**
 * Scroll-driven algorithm playback: scrolling down scrubs frame-by-frame
 * through real immutable Bubble Sort snapshots via GSAP ScrollTrigger.
 */
export default function ScrollTraceScrub() {
  const sectionRef = useRef<HTMLElement>(null);
  const { settings } = useAppStore();
  const [stepIdx, setStepIdx] = useState(0);

  const trace = useMemo(() => {
    const res = bubbleSortLesson.buildTraceFromRaw({ array: "52, 18, 44, 12, 36, 9" });
    return res.ok ? res.trace : null;
  }, []);

  const snapshots = trace?.snapshots ?? [];
  const total = snapshots.length;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || total <= 1) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || settings.reducedMotion) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 18%",
      end: "bottom 82%",
      scrub: 0.25,
      onUpdate: (self) => {
        const next = Math.min(total - 1, Math.max(0, Math.round(self.progress * (total - 1))));
        setStepIdx(next);
      },
    });

    return () => {
      trigger.kill();
    };
  }, [total, settings.reducedMotion]);

  const current = snapshots[Math.min(stepIdx, Math.max(0, total - 1))];
  const activeLayer =
    total > 1 ? Math.min(LAYERS.length - 1, Math.floor((stepIdx / total) * LAYERS.length)) : 0;

  const codeView = useMemo(() => {
    if (!current) return { lines: bubbleSortLesson.codeLines, activeLine: 1 };
    return resolveCodeView("bubble-sort", "cpp", current.codeLine, bubbleSortLesson.codeLines);
  }, [current]);

  return (
    <section
      ref={sectionRef}
      className="border-b border-hairline bg-surface/50"
      aria-label="Scroll-driven five-layer execution showcase"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left column: 5 synchronized layer story */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs text-accent">Scroll to execute</p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-balance">
                Five synchronized layers on every single step.
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Keep scrolling to scrub straight through a real Bubble Sort trace. Structure,
                motion, code line, narration, and counters stay locked to the exact same snapshot.
              </p>
            </div>

            <div className="divide-y divide-hairline border-t border-b border-hairline">
              {LAYERS.map((layer, idx) => {
                const isActive = idx === activeLayer;
                return (
                  <div
                    key={layer.index}
                    className={`py-4 transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-50"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isActive ? "text-accent font-semibold" : "text-ink-muted"
                        }`}
                      >
                        {layer.index}
                      </span>
                      <h3 className="text-sm font-semibold text-ink">{layer.title}</h3>
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed mt-1.5 pl-7">
                      {layer.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: sticky scrubbed live product frame */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 min-w-0">
            <div className="rounded-sheet border border-hairline bg-canvas p-3.5 sm:p-6 space-y-4 sm:space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted tabular-nums">
                <span>Bubble Sort · live scroll scrub</span>
                <span className="text-accent">
                  Frame {stepIdx + 1} / {Math.max(1, total)}
                </span>
              </div>

              <div className="rounded-control border border-hairline bg-surface p-2.5 sm:p-4 min-h-[180px] sm:min-h-[210px] flex items-center justify-center overflow-x-auto">
                {current && <VisualRenderer state={current.state} surface="dark" compact />}
              </div>

              {current && (
                <div className="space-y-3">
                  <p className="text-sm text-ink leading-relaxed">{current.narration.short}</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] text-ink-muted tabular-nums border-t border-hairline pt-3">
                    {Object.entries(current.counters).map(([k, v]) => (
                      <span key={k}>
                        {k}: <strong className="text-ink">{v}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="max-h-[190px] overflow-auto rounded-control border border-hairline">
                <CodeBlock
                  lines={codeView.lines}
                  activeLine={codeView.activeLine}
                  language="cpp"
                />
              </div>

              {/* Manual seek fallback for keyboard/touch users */}
              <input
                type="range"
                min={0}
                max={Math.max(0, total - 1)}
                value={stepIdx}
                onChange={(e) => setStepIdx(Number(e.target.value))}
                aria-label="Scrub scroll showcase frame"
                className="cv-seek w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
