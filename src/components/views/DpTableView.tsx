"use client";

import { motion } from "framer-motion";
import type { DpTableState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { useMotionTuning } from "./motionConfig";

export default function DpTableView({ state }: { state: DpTableState }) {
  const { spring } = useMotionTuning();
  const { title, cells, activeIndex, dependencyIndices, formula } = state;

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-ink-muted">{title}</span>
        <span className="font-mono text-[11px] sm:text-xs text-accent tabular-nums break-words">{formula}</span>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
        {cells.map((cell) => {
          const isActive = activeIndex === cell.index;
          const isDep = dependencyIndices.includes(cell.index);
          const style = isActive
            ? {
                backgroundColor: "var(--cv-state-swapping)",
                borderColor: "var(--cv-text)",
                color: "#0B0D10",
              }
            : isDep
              ? {
                  backgroundColor: "var(--cv-raised)",
                  borderColor: "var(--cv-state-comparing)",
                  color: "var(--cv-text)",
                }
              : cell.state === "computed"
                ? {
                    backgroundColor: "var(--cv-raised)",
                    borderColor: "var(--cv-state-final)",
                    color: "var(--cv-text)",
                  }
                : {
                    backgroundColor: "var(--cv-surface)",
                    borderColor: "var(--cv-hairline)",
                    color: "var(--cv-text-muted)",
                  };

          return (
            <motion.div
              key={cell.index}
              animate={{ y: isActive ? -6 : isDep ? -3 : 0, scale: isActive ? 1.06 : 1 }}
              transition={spring}
              className="min-w-[52px] sm:min-w-[62px] px-2 sm:px-2.5 py-2 sm:py-2.5 rounded-control border text-center font-mono tabular-nums transition-[background-color,border-color,color,box-shadow] duration-200"
              style={{
                ...style,
                boxShadow: isActive
                  ? "0 0 16px color-mix(in srgb, var(--cv-state-swapping) 38%, transparent)"
                  : undefined,
              }}
            >
              <div className="text-[10px] opacity-80">{cell.label}</div>
              <div className="text-base font-semibold mt-0.5">
                {cell.value === null ? "—" : cell.value}
              </div>
              <div className="text-[9px] font-semibold mt-0.5 opacity-85">
                {isActive ? "⇄ SET" : isDep ? "◆ READ" : cell.state === "computed" ? "✓ OK" : ""}
              </div>
            </motion.div>
          );
        })}
      </div>

      <StateLegend roles={["comparing", "swapping", "final"]} />
    </div>
  );
}
