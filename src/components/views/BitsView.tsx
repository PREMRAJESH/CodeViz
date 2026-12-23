"use client";

import { motion } from "framer-motion";
import type { BitsState } from "@/engine/types";

const SPRING = { type: "spring", stiffness: 360, damping: 28 } as const;

export default function BitsView({ state }: { state: BitsState }) {
  const { value, bits, activeBitIndex, maskBits, label } = state;

  return (
    <div className="w-full space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted tabular-nums">
        <span>{label}</span>
        <span>
          decimal = <strong className="text-accent">{value}</strong>
        </span>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {bits.map((bit, idx) => {
          const isActive = activeBitIndex === idx;
          const bitPos = bits.length - 1 - idx;
          return (
            <motion.div
              key={idx}
              animate={{ y: isActive ? -6 : 0, scale: isActive ? 1.08 : 1 }}
              transition={SPRING}
              className="flex flex-col items-center font-mono tabular-nums"
            >
              <div
                className="w-10 h-12 rounded-control border flex items-center justify-center text-base font-semibold transition-colors duration-200"
                style={{
                  backgroundColor: isActive
                    ? "var(--cv-state-comparing)"
                    : bit === 1
                      ? "var(--cv-raised)"
                      : "var(--cv-surface)",
                  borderColor: isActive
                    ? "var(--cv-text)"
                    : bit === 1
                      ? "var(--cv-state-final)"
                      : "var(--cv-hairline)",
                  color: isActive ? "#0B0D10" : "var(--cv-text)",
                }}
              >
                {bit}
              </div>
              <span className="text-[9px] text-ink-muted mt-1">2^{bitPos}</span>
              {maskBits && (
                <span className="text-[10px] text-accent font-semibold">{maskBits[idx]}</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
