"use client";

import { motion } from "framer-motion";
import type { BitsState } from "@/engine/types";
import { useMotionTuning } from "./motionConfig";

export default function BitsView({ state }: { state: BitsState }) {
  const { snappy } = useMotionTuning();
  const { value, bits, activeBitIndex, maskBits, label } = state;

  return (
    <div className="w-full space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted tabular-nums">
        <span>{label}</span>
        <span>
          decimal = <strong className="text-accent">{value}</strong>
        </span>
      </div>

      <div className="flex flex-wrap justify-center gap-1 sm:gap-1.5">
        {bits.map((bit, idx) => {
          const isActive = activeBitIndex === idx;
          const bitPos = bits.length - 1 - idx;
          return (
            <motion.div
              key={idx}
              animate={{ y: isActive ? -6 : 0, scale: isActive ? 1.08 : 1 }}
              transition={snappy}
              className="flex flex-col items-center font-mono tabular-nums"
            >
              <div
                className="w-8 h-10 sm:w-10 sm:h-12 rounded-control border flex items-center justify-center text-sm sm:text-base font-semibold transition-[background-color,border-color,color,box-shadow] duration-200"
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
                  boxShadow: isActive
                    ? "0 0 14px color-mix(in srgb, var(--cv-state-comparing) 40%, transparent)"
                    : undefined,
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
