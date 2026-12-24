"use client";

import { motion } from "framer-motion";
import type { HashMapState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { useMotionTuning } from "./motionConfig";

export default function HashMapView({ state }: { state: HashMapState }) {
  const { spring } = useMotionTuning();
  const { items, activeIndex, foundPair, target, entries, lookupKey, lookupHit } = state;

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs tabular-nums text-ink-muted">
        {target !== null && (
          <span>
            Target <strong className="text-ink">{target}</strong>
          </span>
        )}
        {lookupKey !== null && (
          <span className={lookupHit ? "text-state-final font-semibold" : "text-ink"}>
            lookup({lookupKey}): {lookupHit ? "✓ HIT" : "MISS"}
          </span>
        )}
      </div>

      <div>
        <div className="font-mono text-[11px] text-ink-muted text-center mb-2">Input Array</div>
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {items.map((item, idx) => {
            const isFound = foundPair?.includes(idx) ?? false;
            const isActive = activeIndex === idx && !isFound;
            return (
              <motion.div
                key={item.id}
                animate={{ y: isFound ? -6 : isActive ? -4 : 0, scale: isFound ? 1.06 : 1 }}
                transition={spring}
                className="min-w-[44px] sm:min-w-[52px] px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-control border text-center font-mono tabular-nums transition-[background-color,border-color,color,box-shadow] duration-200"
                style={
                  isFound
                    ? {
                        backgroundColor: "var(--cv-state-final)",
                        borderColor: "var(--cv-state-final)",
                        color: "#0B0D10",
                      }
                    : isActive
                      ? {
                          backgroundColor: "var(--cv-state-comparing)",
                          borderColor: "var(--cv-text)",
                          color: "#0B0D10",
                        }
                      : {
                          backgroundColor: "var(--cv-raised)",
                          borderColor: "var(--cv-hairline)",
                          color: "var(--cv-text)",
                        }
                }
              >
                <div className="text-sm font-semibold leading-tight">{item.value}</div>
                <div className="text-[10px] opacity-75">[{idx}]</div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-hairline">
        <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted mb-3 tabular-nums">
          <span>Hash Map (value → index)</span>
          <span>{entries.length} entries</span>
        </div>

        {entries.length === 0 ? (
          <div className="text-center font-mono text-xs text-ink-muted py-6 rounded-control border border-dashed border-hairline">
            Map is empty {"{ }"}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {entries.map((entry) => {
              const border =
                entry.state === "hit"
                  ? "var(--cv-state-final)"
                  : entry.state === "inserted"
                    ? "var(--cv-state-swapping)"
                    : entry.state === "active"
                      ? "var(--cv-state-comparing)"
                      : "var(--cv-hairline)";
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, scale: 0.85, y: 6 }}
                  animate={{ opacity: 1, scale: entry.state === "hit" ? 1.04 : 1, y: 0 }}
                  transition={spring}
                  className="flex items-center justify-between px-3 py-2 rounded-control border bg-surface font-mono text-xs tabular-nums transition-[border-color,box-shadow] duration-200"
                  style={{ borderColor: border }}
                >
                  <span className="text-ink font-semibold">{entry.key}</span>
                  <span className="text-ink-muted">→</span>
                  <span
                    style={{
                      color: entry.state === "default" ? "var(--cv-text-muted)" : border,
                    }}
                  >
                    [{entry.value}]
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <StateLegend roles={["comparing", "swapping", "final"]} />
    </div>
  );
}
