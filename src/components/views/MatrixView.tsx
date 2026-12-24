"use client";

import { motion } from "framer-motion";
import type { MatrixState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { useMotionTuning } from "./motionConfig";

export default function MatrixView({ state }: { state: MatrixState }) {
  const { spring } = useMotionTuning();
  const { values, activeCell, visitedCells, highlightCells, label } = state;

  const isPairIn = (list: [number, number][], r: number, c: number) =>
    list.some(([rr, cc]) => rr === r && cc === c);

  return (
    <div className="w-full space-y-4">
      {label && <div className="font-mono text-xs text-ink-muted text-center">{label}</div>}
      <div className="overflow-x-auto pb-2">
        <div
          className="inline-grid gap-1 sm:gap-1.5 mx-auto"
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${Math.max(1, state.cols)}, minmax(34px, 60px))`,
            justifyContent: "center",
          }}
        >
          {values.map((row, r) =>
            row.map((val, c) => {
              const active = activeCell?.[0] === r && activeCell?.[1] === c;
              const visited = isPairIn(visitedCells, r, c);
              const hi = isPairIn(highlightCells, r, c);

              const style = active
                ? {
                    backgroundColor: "var(--cv-state-comparing)",
                    borderColor: "var(--cv-text)",
                    color: "#0B0D10",
                  }
                : hi
                  ? {
                      backgroundColor: "var(--cv-raised)",
                      borderColor: "var(--cv-state-visited)",
                      color: "var(--cv-text)",
                    }
                  : visited
                    ? {
                        backgroundColor: "var(--cv-raised)",
                        borderColor: "var(--cv-state-final)",
                        color: "var(--cv-text)",
                      }
                    : {
                        backgroundColor: "var(--cv-surface)",
                        borderColor: "var(--cv-hairline)",
                        color: "var(--cv-text)",
                      };

              return (
                <motion.div
                  key={`${r}-${c}`}
                  animate={{ scale: active ? 1.08 : 1 }}
                  transition={spring}
                  className="h-10 sm:h-12 rounded-control border flex flex-col items-center justify-center font-mono tabular-nums transition-[background-color,border-color,color,box-shadow] duration-200"
                  style={{
                    ...style,
                    boxShadow: active
                      ? "0 0 14px color-mix(in srgb, var(--cv-state-comparing) 38%, transparent)"
                      : undefined,
                  }}
                >
                  <span className="text-sm font-semibold leading-none">{val}</span>
                  <span className="text-[9px] opacity-70 mt-0.5">
                    {r},{c}
                  </span>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
      <StateLegend roles={["comparing", "visited", "final"]} />
    </div>
  );
}
