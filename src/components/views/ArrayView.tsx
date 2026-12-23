"use client";

import { motion } from "framer-motion";
import type { ArraySearchState, ArraySortState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";

interface ArrayViewProps {
  state: ArraySortState | ArraySearchState;
  surface?: "dark" | "light";
  compact?: boolean;
}

const SPRING = { type: "spring", stiffness: 360, damping: 28 } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function ArrayView({ state, compact = false }: ArrayViewProps) {
  if (state.kind === "array-sort") {
    const { items, comparing, swapping, sorted, pointers } = state;

    if (items.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 font-mono text-sm text-ink-muted">
          <span className="border border-dashed border-hairline rounded-control px-4 py-2">
            Empty array [ ]
          </span>
        </div>
      );
    }

    const values = items.map((i) => i.value);
    const maxAbs = Math.max(...values.map((v) => Math.abs(v)), 1);
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const span = maxVal - minVal;

    const barHeightPct = (value: number) => {
      if (span === 0) return 58;
      return 24 + ((value - minVal) / span) * 70;
    };

    return (
      <div className="w-full space-y-5">
        <div
          className={`relative flex items-end justify-center gap-2 sm:gap-3 px-2 pt-6 ${
            compact ? "h-44" : "h-60 sm:h-72"
          }`}
        >
          {items.map((item, idx) => {
            const isSwapping = swapping.includes(idx);
            const swapSlot = swapping.indexOf(idx);
            const isComparing = comparing.includes(idx);
            const isSorted = sorted.includes(idx);

            const barBg = isSwapping
              ? "var(--cv-state-swapping)"
              : isComparing
                ? "var(--cv-state-comparing)"
                : isSorted
                  ? "var(--cv-state-final)"
                  : "var(--cv-raised)";

            const barBorder = isSwapping || isComparing || isSorted ? barBg : "var(--cv-hairline)";
            const barTextColor =
              isSwapping || isComparing || isSorted ? "#0B0D10" : "var(--cv-text)";

            const statusSymbol = isSwapping ? "⇄" : isComparing ? "◆" : isSorted ? "✓" : null;
            const statusText = isSwapping ? "SWP" : isComparing ? "CMP" : isSorted ? "OK" : null;

            const showPointerJ = pointers.j === idx;
            const showPointerJ1 = pointers.j !== null && pointers.j + 1 === idx;

            // Curved arc separation: left swapped item arcs up, right dips slightly for unmistakable crossing.
            const yArc = isSwapping ? (swapSlot === 0 ? -24 : -10) : isComparing ? -6 : 0;

            return (
              <motion.div
                key={item.id}
                layout
                animate={{ y: yArc, scale: isSwapping ? 1.04 : 1 }}
                transition={SPRING}
                className="flex flex-col items-center justify-end h-full flex-1 max-w-[72px] min-w-[26px]"
              >
                <div className="h-5 flex items-center justify-center mb-1">
                  {statusText && (
                    <motion.span
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className="font-mono text-[10px] font-semibold leading-none whitespace-nowrap"
                      style={{ color: barBg }}
                    >
                      {statusSymbol} {statusText}
                    </motion.span>
                  )}
                </div>

                <div className="flex-1 w-full flex items-end">
                  <motion.div
                    layout
                    transition={SPRING}
                    className="w-full rounded-t-[6px] border flex items-start justify-center pt-1.5 transition-colors duration-200"
                    style={{
                      height: `${barHeightPct(item.value)}%`,
                      backgroundColor: barBg,
                      borderColor: barBorder,
                      minHeight: `${Math.max(30, Math.round((Math.abs(item.value) / maxAbs) * 10))}px`,
                    }}
                  >
                    <span
                      className="font-mono text-[11px] sm:text-xs font-semibold leading-none select-none tabular-nums"
                      style={{ color: barTextColor }}
                    >
                      {item.value}
                    </span>
                  </motion.div>
                </div>

                <div className="mt-2 font-mono text-[11px] flex flex-col items-center text-ink-muted tabular-nums">
                  <span>{idx}</span>
                  {showPointerJ && (
                    <span className="text-[10px] font-semibold text-state-comparing">j</span>
                  )}
                  {showPointerJ1 && !showPointerJ && (
                    <span className="text-[10px] font-semibold text-state-comparing">j+1</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <StateLegend roles={["comparing", "swapping", "final"]} />
      </div>
    );
  }

  // Binary Search View
  const { items, target, left, right, mid, eliminated, foundIndex, notFound } = state;

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs sm:text-sm tabular-nums text-ink-muted">
        <span>
          Target <strong className="text-ink">{target}</strong>
        </span>
        <span>
          Window{" "}
          <strong className="text-ink">
            {left <= right && items.length > 0 ? `[${left}, ${right}]` : "empty"}
          </strong>
        </span>
        {mid !== null && (
          <span>
            mid <strong className="text-state-comparing">{mid}</strong>
          </span>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex justify-center py-10 font-mono text-sm text-ink-muted">
          <span className="border border-dashed border-hairline rounded-control px-4 py-2">
            Empty array [ ] — returns -1
          </span>
        </div>
      ) : (
        <div className="flex flex-wrap items-end justify-center gap-2 sm:gap-3 pt-6 pb-4 px-2">
          {items.map((item, idx) => {
            const isFound = foundIndex === idx;
            const isMid = mid === idx && !isFound;
            const isEliminated = eliminated.includes(idx) && !isFound;
            const inRange = idx >= left && idx <= right && !isEliminated;

            const topBadges: string[] = [];
            if (left === idx && left <= right) topBadges.push("L");
            if (right === idx && left <= right) topBadges.push("R");

            const bgStyle = isFound
              ? {
                  backgroundColor: "var(--cv-state-final)",
                  borderColor: "var(--cv-state-final)",
                  color: "#0B0D10",
                }
              : isMid
                ? {
                    backgroundColor: "var(--cv-state-comparing)",
                    borderColor: "var(--cv-state-comparing)",
                    color: "#0B0D10",
                  }
                : inRange
                  ? { borderColor: "var(--cv-state-comparing)" }
                  : undefined;

            return (
              <motion.div
                key={item.id}
                layout
                animate={{
                  y: isFound ? -10 : isMid ? -6 : 0,
                  scale: isFound ? 1.08 : isMid ? 1.04 : 1,
                  opacity: isEliminated ? 0.36 : 1,
                }}
                transition={SPRING}
                className="relative flex flex-col items-center"
              >
                <div className="h-5 flex items-end justify-center gap-1 mb-1">
                  {topBadges.map((b) => (
                    <motion.span
                      key={b}
                      layoutId={`bs-ptr-${b}`}
                      transition={SPRING}
                      className="font-mono text-[10px] font-semibold text-accent"
                    >
                      {b}
                    </motion.span>
                  ))}
                </div>

                <div
                  className={`w-12 h-14 sm:w-14 sm:h-16 rounded-control border flex flex-col items-center justify-center font-mono tabular-nums transition-colors duration-200 ${
                    isFound || isMid
                      ? ""
                      : isEliminated
                        ? "bg-canvas border-hairline text-ink-muted"
                        : "bg-raised border-hairline text-ink"
                  }`}
                  style={bgStyle}
                >
                  <span
                    className={`text-sm sm:text-base font-semibold ${
                      isEliminated ? "line-through" : ""
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className="text-[10px] opacity-75">[{idx}]</span>
                </div>

                <div className="h-5 mt-1 flex items-center justify-center">
                  {isFound && (
                    <span className="font-mono text-[10px] font-semibold text-state-final">
                      ✓ FOUND
                    </span>
                  )}
                  {isMid && !isFound && (
                    <span className="font-mono text-[10px] font-semibold text-state-comparing">
                      ◆ MID
                    </span>
                  )}
                  {isEliminated && !isMid && (
                    <span className="font-mono text-[10px] text-ink-muted">OUT</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {notFound && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-sm text-center font-mono text-xs px-4 py-2 rounded-control border border-state-swapping text-state-swapping"
        >
          Target {target} not found — returned -1
        </motion.div>
      )}

      <StateLegend roles={["comparing", "final"]} />
    </div>
  );
}
