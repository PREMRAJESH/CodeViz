"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { StackState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { useMotionTuning } from "./motionConfig";

export default function StackView({ state }: { state: StackState }) {
  const { snappy } = useMotionTuning();
  const { inputTokens, activeTokenIndex, matchedIndices, mismatchIndex, stack, statusLabel } = state;
  const topFirst = [...stack].reverse();

  return (
    <div className="w-full space-y-6">
      <div>
        <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted mb-2">
          <span>Input Tape</span>
          <span
            className={`font-semibold ${
              statusLabel === "VALID"
                ? "text-state-final"
                : statusLabel === "INVALID"
                  ? "text-state-swapping"
                  : "text-state-comparing"
            }`}
          >
            {statusLabel}
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {inputTokens.length === 0 ? (
            <span className="font-mono text-xs text-ink-muted px-4 py-2 border border-dashed border-hairline rounded-control">
              Empty string &quot;&quot;
            </span>
          ) : (
            inputTokens.map((tok, idx) => {
              const isActive = activeTokenIndex === idx;
              const isMismatch = mismatchIndex === idx;
              const isMatched = matchedIndices.includes(idx);

              const style = isMismatch
                ? {
                    backgroundColor: "var(--cv-state-swapping)",
                    borderColor: "var(--cv-text)",
                    color: "#0B0D10",
                  }
                : isActive
                  ? {
                      backgroundColor: "var(--cv-state-comparing)",
                      borderColor: "var(--cv-text)",
                      color: "#0B0D10",
                    }
                  : isMatched
                    ? {
                        backgroundColor: "var(--cv-raised)",
                        borderColor: "var(--cv-state-final)",
                        color: "var(--cv-text)",
                      }
                    : {
                        backgroundColor: "var(--cv-raised)",
                        borderColor: "var(--cv-hairline)",
                        color: "var(--cv-text)",
                      };

              return (
                <motion.div
                  key={`tok-${idx}`}
                  animate={{ y: isActive || isMismatch ? -6 : 0, scale: isActive ? 1.08 : 1 }}
                  transition={snappy}
                  className="w-9 h-11 sm:w-11 sm:h-12 rounded-control border flex flex-col items-center justify-center font-mono tabular-nums transition-colors duration-200"
                  style={style}
                >
                  <span className="text-base font-semibold leading-none">{tok}</span>
                  <span className="text-[9px] opacity-75 mt-0.5">{idx}</span>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      <div className="mx-auto max-w-xs">
        <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted mb-2 tabular-nums">
          <span>LIFO Stack (top first)</span>
          <span>size {stack.length}</span>
        </div>

        <div className="min-h-[168px] rounded-control border-x border-b border-hairline bg-canvas p-3 flex flex-col justify-end gap-1.5">
          {topFirst.length === 0 ? (
            <div className="text-center font-mono text-xs text-ink-muted py-10">Stack empty</div>
          ) : (
            <AnimatePresence initial={false}>
              {topFirst.map((item, idx) => {
                const isTop = idx === 0;
                return (
                  <motion.div
                    key={item.id}
                    layout="position"
                    initial={{ opacity: 0, y: -18, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -18, scale: 0.9 }}
                    transition={snappy}
                    className={`px-4 py-2 rounded-control border font-mono text-sm font-semibold flex items-center justify-between ${
                      isTop
                        ? "bg-raised border-state-visited text-ink"
                        : "bg-surface border-hairline text-ink-muted"
                    }`}
                  >
                    <span>{item.value}</span>
                    <span className="text-[10px] tracking-wider text-ink-muted">
                      {isTop ? "● TOP" : "STACK"}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </div>

      <StateLegend roles={["comparing", "swapping", "visited", "final"]} />
    </div>
  );
}
