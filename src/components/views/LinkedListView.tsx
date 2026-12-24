"use client";

import { motion } from "framer-motion";
import type { LinkedListState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { SMOOTH_EASE, useMotionTuning } from "./motionConfig";

interface LinkedListViewProps {
  state: LinkedListState;
}

export default function LinkedListView({ state }: LinkedListViewProps) {
  const { spring, duration } = useMotionTuning();
  const { nodes, headId, prevId, currId, nextId, rewiredEdge, reversedIds } = state;

  if (nodes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 font-mono text-sm text-ink-muted">
        <div className="px-4 py-2 rounded-control border border-dashed border-hairline">
          head → null (empty list)
        </div>
      </div>
    );
  }

  const ordered = [...nodes].sort((a, b) => a.originalIndex - b.originalIndex);
  const slotWidth = 108;
  const nodeWidth = 68;
  const nodeHeight = 46;
  const leftPad = 48;
  const centerY = 98;
  const svgWidth = Math.max(420, leftPad * 2 + ordered.length * slotWidth);
  const svgHeight = 192;

  const xOfIndex = (idx: number) => leftPad + idx * slotWidth + nodeWidth / 2;
  const posById = new Map(ordered.map((n) => [n.id, xOfIndex(n.originalIndex)]));

  const pointers: { key: string; label: string; id: string | null; color: string; row: number }[] = [
    { key: "prev", label: "prev", id: prevId, color: "var(--cv-state-final)", row: 0 },
    { key: "curr", label: "curr", id: currId, color: "var(--cv-state-comparing)", row: 1 },
    { key: "next", label: "next", id: nextId, color: "var(--cv-state-visited)", row: 2 },
  ];

  return (
    <div className="w-full space-y-5">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 font-mono text-xs tabular-nums text-ink-muted">
        <span>
          head{" "}
          <strong className="text-ink">
            {headId ? nodes.find((n) => n.id === headId)?.value ?? "null" : "null"}
          </strong>
        </span>
        <span>
          prev{" "}
          <strong className="text-state-final">
            {prevId ? nodes.find((n) => n.id === prevId)?.value ?? "null" : "null"}
          </strong>
        </span>
        <span>
          curr{" "}
          <strong className="text-state-comparing">
            {currId ? nodes.find((n) => n.id === currId)?.value ?? "null" : "null"}
          </strong>
        </span>
        <span>
          next{" "}
          <strong className="text-state-visited">
            {nextId ? nodes.find((n) => n.id === nextId)?.value ?? "null" : "null"}
          </strong>
        </span>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="mx-auto block w-full max-w-4xl h-auto min-w-[300px]"
          role="img"
          aria-label="Linked list nodes and next pointers"
        >
          <defs>
            <marker
              id="ll-arrow-default"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--cv-text-muted)" />
            </marker>
            <marker
              id="ll-arrow-final"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--cv-state-final)" />
            </marker>
            <marker
              id="ll-arrow-swap"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--cv-state-swapping)" />
            </marker>
          </defs>

          {/* Animated pointer edges */}
          {ordered.map((node) => {
            const fromX = posById.get(node.id)!;
            const isRewired = rewiredEdge?.fromId === node.id;
            const isReversed = reversedIds.includes(node.id);
            const stroke = isRewired
              ? "var(--cv-state-swapping)"
              : isReversed
                ? "var(--cv-state-final)"
                : "var(--cv-text-muted)";
            const marker = isRewired
              ? "url(#ll-arrow-swap)"
              : isReversed
                ? "url(#ll-arrow-final)"
                : "url(#ll-arrow-default)";

            if (node.nextId === null) {
              return (
                <g key={`edge-${node.id}`}>
                  <motion.line
                    x1={fromX}
                    y1={centerY + nodeHeight / 2}
                    x2={fromX}
                    y2={centerY + nodeHeight / 2 + 26}
                    stroke={stroke}
                    strokeWidth={isRewired ? 2.5 : 1.75}
                    markerEnd={marker}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration, ease: SMOOTH_EASE }}
                  />
                  <text
                    x={fromX}
                    y={centerY + nodeHeight / 2 + 42}
                    textAnchor="middle"
                    fill="var(--cv-text-muted)"
                    fontSize="11"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    null
                  </text>
                </g>
              );
            }

            const toX = posById.get(node.nextId)!;
            const goingLeft = toX < fromX;
            const x1 = goingLeft ? fromX - nodeWidth / 2 : fromX + nodeWidth / 2;
            const x2 = goingLeft ? toX + nodeWidth / 2 + 4 : toX - nodeWidth / 2 - 4;
            const yOffset = goingLeft ? -8 : 0;

            return (
              <motion.path
                key={`edge-${node.id}-${node.nextId}`}
                d={`M ${x1} ${centerY + yOffset} L ${x2} ${centerY + yOffset}`}
                stroke={stroke}
                strokeWidth={isRewired ? 2.75 : 2}
                fill="none"
                markerEnd={marker}
                pathLength={1}
                strokeDasharray={1}
                initial={{ strokeDashoffset: 0.85, opacity: 0.2 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: Math.max(0.2, duration * 1.15), ease: SMOOTH_EASE }}
              />
            );
          })}

          {/* Sliding pointer badges traveling smoothly across nodes */}
          {pointers.map((ptr) => {
            if (!ptr.id || !posById.has(ptr.id)) return null;
            const targetX = posById.get(ptr.id)!;
            const targetY = centerY - 38 - ptr.row * 18;
            return (
              <motion.g
                key={ptr.key}
                initial={false}
                animate={{ x: targetX, y: targetY, opacity: 1 }}
                transition={spring}
              >
                <rect x={-21} y={-10} width={42} height={15} rx={4} fill={ptr.color} />
                <text
                  x={0}
                  y={1.5}
                  textAnchor="middle"
                  fill="#0B0D10"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {ptr.label}
                </text>
              </motion.g>
            );
          })}

          {/* Nodes with persistent identity */}
          {ordered.map((node) => {
            const cx = posById.get(node.id)!;
            const isCurr = currId === node.id;
            const isPrev = prevId === node.id;
            const isReversed = reversedIds.includes(node.id);
            const borderColor = isCurr
              ? "var(--cv-state-comparing)"
              : isPrev || isReversed
                ? "var(--cv-state-final)"
                : "var(--cv-hairline)";

            return (
              <motion.g
                key={node.id}
                animate={{ y: isCurr ? -4 : 0 }}
                transition={spring}
              >
                <rect
                  x={cx - nodeWidth / 2}
                  y={centerY - nodeHeight / 2}
                  width={nodeWidth}
                  height={nodeHeight}
                  rx={8}
                  fill="var(--cv-raised)"
                  stroke={borderColor}
                  strokeWidth={isCurr || isPrev ? 2.25 : 1.5}
                  className="transition-colors duration-200"
                />
                <text
                  x={cx}
                  y={centerY + 4.5}
                  textAnchor="middle"
                  fill="var(--cv-text)"
                  fontSize="15"
                  fontWeight="600"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {node.value}
                </text>
                {headId === node.id && (
                  <text
                    x={cx}
                    y={centerY + nodeHeight / 2 + 15}
                    textAnchor="middle"
                    fill="var(--cv-accent)"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    HEAD
                  </text>
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>

      <StateLegend roles={["comparing", "swapping", "visited", "final"]} />
    </div>
  );
}
