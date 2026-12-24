"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { CallStackFrame } from "@/engine/types";
import { useMotionTuning } from "./motionConfig";

interface CallStackViewProps {
  frames: CallStackFrame[];
}

export default function CallStackView({ frames }: CallStackViewProps) {
  const { snappy } = useMotionTuning();
  const reversed = [...frames].reverse();

  return (
    <div className="border-t border-hairline pt-3 xl:border-t-0 xl:border-l xl:pl-4 xl:pt-0">
      <div className="flex items-center justify-between mb-2">
        <span className="font-mono text-[11px] text-ink-muted">Call Stack</span>
        <span className="font-mono text-[11px] text-ink-muted tabular-nums">
          depth {frames.length}
        </span>
      </div>

      {reversed.length === 0 ? (
        <div className="font-mono text-xs text-ink-muted py-3 text-center border border-dashed border-hairline rounded-control">
          Stack empty
        </div>
      ) : (
        <div className="space-y-1.5">
          <AnimatePresence initial={false}>
            {reversed.map((frame, i) => {
              const isTop = i === 0;
              return (
                <motion.div
                  key={frame.id}
                  layout="position"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={snappy}
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-control border font-mono text-xs ${
                    isTop
                      ? "bg-raised border-state-comparing text-ink"
                      : "bg-surface border-hairline text-ink-muted"
                  }`}
                >
                  <span className="truncate">{frame.label}</span>
                  <span
                    className={`text-[10px] ml-2 shrink-0 ${
                      isTop ? "text-state-comparing font-semibold" : "text-ink-muted"
                    }`}
                  >
                    {frame.phase}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
