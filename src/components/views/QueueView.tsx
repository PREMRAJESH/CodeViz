"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { QueueState } from "@/engine/types";
import { useMotionTuning } from "./motionConfig";

export default function QueueView({ state }: { state: QueueState }) {
  const { snappy } = useMotionTuning();
  const { items, activeIndex, label = "FIFO Queue (front → back)" } = state;

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted tabular-nums">
        <span>{label}</span>
        <span>size {items.length}</span>
      </div>
      <div className="min-h-[68px] rounded-control border border-hairline bg-canvas px-3 py-3 flex flex-wrap items-center gap-2">
        {items.length === 0 ? (
          <span className="font-mono text-xs text-ink-muted mx-auto">Queue empty</span>
        ) : (
          <AnimatePresence initial={false}>
            {items.map((item, idx) => {
              const isFront = idx === 0;
              const isActive = activeIndex === idx;
              return (
                <motion.div
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, x: 16, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -16, scale: 0.9 }}
                  transition={snappy}
                  className={`px-3 py-1.5 rounded-control border font-mono text-xs font-semibold flex flex-col items-center min-w-[46px] ${
                    isActive || isFront
                      ? "bg-raised border-state-visited text-ink"
                      : "bg-surface border-hairline text-ink-muted"
                  }`}
                >
                  <span>{item.value}</span>
                  {isFront && <span className="text-[9px] text-state-visited">front</span>}
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
