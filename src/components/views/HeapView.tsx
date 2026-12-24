"use client";

import { motion } from "framer-motion";
import type { HeapState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { SVG_ORIGIN_STYLE, useMotionTuning } from "./motionConfig";

interface HeapViewProps {
  state: HeapState;
}

function computeHeapCoords(n: number): { x: number; y: number }[] {
  if (n === 0) return [];
  const levels = Math.floor(Math.log2(n)) + 1;
  const coords: { x: number; y: number }[] = [];

  for (let i = 0; i < n; i++) {
    const level = Math.floor(Math.log2(i + 1));
    const levelStart = Math.pow(2, level) - 1;
    const posInLevel = i - levelStart;
    const countInLevel = Math.pow(2, level);
    const x = ((posInLevel + 0.5) / countInLevel) * 90 + 5;
    const y = levels === 1 ? 48 : 16 + (level / (levels - 1)) * 66;
    coords.push({ x, y });
  }
  return coords;
}

export default function HeapView({ state }: HeapViewProps) {
  const { spring } = useMotionTuning();
  const {
    items,
    currentIndex,
    leftChildIndex,
    rightChildIndex,
    largestIndex,
    comparing,
    swapping,
    heapifiedIndices,
  } = state;

  if (items.length === 0) {
    return (
      <div className="flex justify-center py-14 font-mono text-sm text-ink-muted">
        <span className="px-4 py-2 border border-dashed border-hairline rounded-control">
          Empty heap [ ]
        </span>
      </div>
    );
  }

  const coords = computeHeapCoords(items.length);

  const nodeStyle = (idx: number) => {
    if (swapping.includes(idx)) {
      return {
        bg: "var(--cv-state-swapping)",
        stroke: "var(--cv-text)",
        text: "#0B0D10",
        label: "⇄ SWP",
      };
    }
    if (comparing.includes(idx)) {
      return {
        bg: "var(--cv-state-comparing)",
        stroke: "var(--cv-text)",
        text: "#0B0D10",
        label: "◆ CMP",
      };
    }
    if (largestIndex === idx && currentIndex !== null) {
      return {
        bg: "var(--cv-state-comparing)",
        stroke: "var(--cv-accent)",
        text: "#0B0D10",
        label: "MAX",
      };
    }
    if (currentIndex === idx) {
      return {
        bg: "var(--cv-raised)",
        stroke: "var(--cv-state-visited)",
        text: "var(--cv-text)",
        label: "● i",
      };
    }
    if (heapifiedIndices.includes(idx)) {
      return {
        bg: "var(--cv-state-final)",
        stroke: "var(--cv-state-final)",
        text: "#0B0D10",
        label: "✓ OK",
      };
    }
    return {
      bg: "var(--cv-raised)",
      stroke: "var(--cv-hairline)",
      text: "var(--cv-text)",
      label: null,
    };
  };

  return (
    <div className="w-full space-y-6">
      {/* Tree representation — joint motion.g so value & index travel with the circle */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted mb-1">
          <span>Complete Binary Tree</span>
          <span>left = 2i+1 · right = 2i+2</span>
        </div>
        <svg
          viewBox="0 0 100 100"
          className="mx-auto block w-full max-w-2xl h-auto max-h-[260px]"
          role="img"
          aria-label="Heap binary tree representation"
        >
          {items.map((_, i) => {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            const lines = [];
            if (left < items.length) {
              const swapEdge = swapping.includes(i) && swapping.includes(left);
              const hot = swapEdge || (currentIndex === i && leftChildIndex === left);
              lines.push(
                <line
                  key={`e-${i}-l`}
                  x1={coords[i].x}
                  y1={coords[i].y}
                  x2={coords[left].x}
                  y2={coords[left].y}
                  stroke={
                    swapEdge
                      ? "var(--cv-state-swapping)"
                      : hot
                        ? "var(--cv-state-comparing)"
                        : "var(--cv-hairline)"
                  }
                  strokeWidth={hot ? 0.95 : 0.65}
                  className="transition-colors duration-200"
                />
              );
            }
            if (right < items.length) {
              const swapEdge = swapping.includes(i) && swapping.includes(right);
              const hot = swapEdge || (currentIndex === i && rightChildIndex === right);
              lines.push(
                <line
                  key={`e-${i}-r`}
                  x1={coords[i].x}
                  y1={coords[i].y}
                  x2={coords[right].x}
                  y2={coords[right].y}
                  stroke={
                    swapEdge
                      ? "var(--cv-state-swapping)"
                      : hot
                        ? "var(--cv-state-comparing)"
                        : "var(--cv-hairline)"
                  }
                  strokeWidth={hot ? 0.95 : 0.65}
                  className="transition-colors duration-200"
                />
              );
            }
            return lines;
          })}

          {items.map((item, idx) => {
            const st = nodeStyle(idx);
            const active =
              swapping.includes(idx) || comparing.includes(idx) || currentIndex === idx;
            return (
              <motion.g
                key={`tree-node-${item.id}`}
                initial={false}
                animate={{
                  x: coords[idx].x,
                  y: coords[idx].y,
                  scale: active ? 1.12 : 1,
                }}
                transition={spring}
                style={SVG_ORIGIN_STYLE}
              >
                {active && (
                  <motion.circle
                    cx={0}
                    cy={0}
                    r={7.8}
                    fill="none"
                    stroke={st.bg}
                    strokeWidth={0.55}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 0.55, scale: 1 }}
                    transition={spring}
                    style={SVG_ORIGIN_STYLE}
                  />
                )}
                <circle
                  cx={0}
                  cy={0}
                  r={5.8}
                  fill={st.bg}
                  stroke={st.stroke}
                  strokeWidth={active ? 1.0 : 0.65}
                  style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                />
                <text
                  x={0}
                  y={1.4}
                  textAnchor="middle"
                  fill={st.text}
                  fontSize="3.8"
                  fontWeight="600"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {item.value}
                </text>
                <text
                  x={0}
                  y={9.4}
                  textAnchor="middle"
                  fill="var(--cv-text-muted)"
                  fontSize="2.7"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  [{idx}]
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Synced array representation with spring layout motion */}
      <div className="pt-4 border-t border-hairline">
        <div className="font-mono text-[11px] text-ink-muted mb-3 text-center">
          Synchronized Array Representation
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {items.map((item, idx) => {
            const st = nodeStyle(idx);
            const isSwapping = swapping.includes(idx);
            return (
              <motion.div
                key={`heap-arr-${item.id}`}
                layout="position"
                animate={{ y: isSwapping ? -8 : 0 }}
                transition={spring}
                className="flex flex-col items-center"
              >
                <div
                  className="min-w-[42px] sm:min-w-[50px] px-1.5 sm:px-2 py-1.5 sm:py-2 rounded-control border text-center font-mono tabular-nums transition-colors duration-200"
                  style={{
                    backgroundColor: st.bg,
                    borderColor: st.stroke,
                    color: st.text,
                  }}
                >
                  <div className="text-sm font-semibold leading-tight">{item.value}</div>
                  <div className="text-[10px] opacity-75">[{idx}]</div>
                </div>
                <span className="h-4 mt-0.5 font-mono text-[10px] text-ink-muted whitespace-nowrap">
                  {st.label ?? ""}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      <StateLegend roles={["comparing", "swapping", "visited", "final"]} />
    </div>
  );
}
