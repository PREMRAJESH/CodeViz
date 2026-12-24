"use client";

import { motion } from "framer-motion";
import type { ArraySearchState, ArraySortState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { SMOOTH_EASE, useMotionTuning } from "./motionConfig";

interface ArrayViewProps {
  state: ArraySortState | ArraySearchState;
  surface?: "dark" | "light";
  compact?: boolean;
}

export default function ArrayView({ state, compact = false }: ArrayViewProps) {
  const { spring, duration } = useMotionTuning();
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
        <div className="w-full overflow-x-auto pb-1">
          <div
            className={`relative flex items-end justify-center gap-1 sm:gap-3 px-1 sm:px-2 pt-6 min-w-fit mx-auto ${
              compact ? "h-40 sm:h-44" : "h-52 sm:h-72"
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
              const yArc = isSwapping ? (swapSlot === 0 ? -20 : -8) : isComparing ? -5 : 0;

              return (
                <motion.div
                  key={item.id}
                  layout="position"
                  animate={{ y: yArc, scale: isSwapping ? 1.05 : isComparing ? 1.02 : 1 }}
                  transition={spring}
                  style={{ willChange: "transform" }}
                  className="flex flex-col items-center justify-end h-full flex-1 max-w-[72px] min-w-[30px] sm:min-w-[34px]"
                >
                  <div className="h-5 flex items-center justify-center mb-1">
                    {statusText && (
                      <motion.span
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: Math.min(0.2, duration), ease: SMOOTH_EASE }}
                        className="font-mono text-[10px] font-semibold leading-none whitespace-nowrap"
                        style={{ color: barBg }}
                      >
                        <span className="sm:hidden">{statusSymbol}</span>
                        <span className="hidden sm:inline">
                          {statusSymbol} {statusText}
                        </span>
                      </motion.span>
                    )}
                  </div>

                  <div className="flex-1 w-full flex items-end">
                    <div
                      className="w-full rounded-t-[6px] border flex items-start justify-center pt-1.5"
                      style={{
                        height: `${barHeightPct(item.value)}%`,
                        backgroundColor: barBg,
                        borderColor: barBorder,
                        minHeight: `${Math.max(30, Math.round((Math.abs(item.value) / maxAbs) * 10))}px`,
                        boxShadow: isSwapping
                          ? "0 0 18px color-mix(in srgb, var(--cv-state-swapping) 42%, transparent)"
                          : isComparing
                            ? "0 0 14px color-mix(in srgb, var(--cv-state-comparing) 34%, transparent)"
                            : "none",
                        transition: `background-color ${Math.round(duration * 900)}ms cubic-bezier(0.22, 1, 0.36, 1), border-color ${Math.round(duration * 900)}ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow ${Math.round(duration * 900)}ms ease`,
                      }}
                    >
                      <span
                        className="font-mono text-[11px] sm:text-xs font-semibold leading-none select-none tabular-nums transition-colors duration-200"
                        style={{ color: barTextColor }}
                      >
                        {item.value}
                      </span>
                    </div>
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
        <div className="flex flex-wrap items-end justify-center gap-1.5 sm:gap-3 pt-6 pb-4 px-1 sm:px-2">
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
                animate={{
                  y: isFound ? -10 : isMid ? -6 : 0,
                  scale: isFound ? 1.08 : isMid ? 1.04 : 1,
                  opacity: isEliminated ? 0.36 : 1,
                }}
                transition={spring}
                style={{ willChange: "transform, opacity" }}
                className="relative flex flex-col items-center"
              >
                <div className="h-5 flex items-end justify-center gap-1 mb-1">
                  {topBadges.map((b) => (
                    <motion.span
                      key={b}
                      layoutId={`bs-ptr-${b}`}
                      transition={spring}
                      className="font-mono text-[10px] font-semibold text-accent"
                    >
                      {b}
                    </motion.span>
                  ))}
                </div>

                <div
                  className={`w-10 h-12 sm:w-14 sm:h-16 rounded-control border flex flex-col items-center justify-center font-mono tabular-nums transition-[background-color,border-color,color,box-shadow] duration-200 ${
                    isFound || isMid
                      ? ""
                      : isEliminated
                        ? "bg-canvas border-hairline text-ink-muted"
                        : "bg-raised border-hairline text-ink"
                  }`}
                  style={{
                    ...bgStyle,
                    boxShadow: isFound
                      ? "0 0 18px color-mix(in srgb, var(--cv-state-final) 40%, transparent)"
                      : isMid
                        ? "0 0 14px color-mix(in srgb, var(--cv-state-comparing) 35%, transparent)"
                        : undefined,
                  }}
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
