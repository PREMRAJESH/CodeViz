"use client";

import { motion } from "framer-motion";
import type { GraphState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { SVG_ORIGIN_STYLE, useMotionTuning } from "./motionConfig";

export default function GraphView({ state }: { state: GraphState }) {
  const { spring } = useMotionTuning();
  const { nodes, edges, queue, order, activeNodeId } = state;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_210px] gap-4 items-start">
        <svg
          viewBox="0 0 100 72"
          className="w-full max-w-xl mx-auto h-auto max-h-[290px]"
          role="img"
          aria-label="Graph traversal visualization"
        >
          {edges.map((edge, idx) => {
            const from = byId.get(edge.from);
            const to = byId.get(edge.to);
            if (!from || !to) return null;
            const stroke = edge.active
              ? "var(--cv-state-comparing)"
              : edge.traversed
                ? "var(--cv-state-final)"
                : "var(--cv-hairline)";
            return (
              <line
                key={`${edge.from}-${edge.to}-${idx}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={stroke}
                strokeWidth={edge.active ? 1.15 : edge.traversed ? 0.85 : 0.6}
                className="transition-colors duration-200"
              />
            );
          })}

          {nodes.map((node) => {
            const isActive = activeNodeId === node.id || node.state === "active";
            const fill = isActive
              ? "var(--cv-state-comparing)"
              : node.state === "visited"
                ? "var(--cv-state-final)"
                : node.state === "queued"
                  ? "var(--cv-state-visited)"
                  : "var(--cv-raised)";
            const stroke = isActive ? "var(--cv-text)" : fill === "var(--cv-raised)" ? "var(--cv-hairline)" : fill;
            const textColor =
              isActive || node.state === "visited" || node.state === "queued"
                ? "#0B0D10"
                : "var(--cv-text)";

            return (
              <motion.g
                key={node.id}
                initial={false}
                animate={{ x: node.x, y: node.y, scale: isActive ? 1.16 : 1 }}
                transition={spring}
                style={SVG_ORIGIN_STYLE}
              >
                {isActive && (
                  <motion.circle
                    cx={0}
                    cy={0}
                    r={7.5}
                    fill="none"
                    stroke="var(--cv-state-comparing)"
                    strokeWidth={0.55}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 0.6, scale: 1 }}
                    transition={spring}
                    style={SVG_ORIGIN_STYLE}
                  />
                )}
                <circle
                  cx={0}
                  cy={0}
                  r={5.5}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isActive ? 1.0 : 0.7}
                  style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                />
                <text
                  x={0}
                  y={1.5}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize="4.0"
                  fontWeight="600"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {node.label}
                </text>
                {node.distance !== undefined && node.distance !== null && (
                  <text
                    x={0}
                    y={9.2}
                    textAnchor="middle"
                    fill="var(--cv-text-muted)"
                    fontSize="2.7"
                    fontFamily="var(--font-geist-mono), monospace"
                  >
                    d={node.distance}
                  </text>
                )}
              </motion.g>
            );
          })}
        </svg>

        <div className="space-y-4">
          <div className="border-t border-hairline pt-3">
            <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted mb-2 tabular-nums">
              <span>FIFO Queue</span>
              <span>{queue.length}</span>
            </div>
            {queue.length === 0 ? (
              <div className="font-mono text-xs text-ink-muted">empty</div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {queue.map((id, idx) => (
                  <motion.span
                    key={`${id}-${idx}`}
                    layout="position"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={spring}
                    className={`font-mono text-xs px-2.5 py-1 rounded-control border tabular-nums ${
                      idx === 0
                        ? "bg-raised border-state-visited text-ink font-semibold"
                        : "bg-surface border-hairline text-ink-muted"
                    }`}
                  >
                    {id}
                  </motion.span>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-hairline pt-3">
            <div className="font-mono text-[11px] text-ink-muted mb-2">Visit Order</div>
            {order.length === 0 ? (
              <div className="font-mono text-xs text-ink-muted">none yet</div>
            ) : (
              <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                {order.map((id, idx) => (
                  <motion.span
                    key={`${id}-${idx}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={spring}
                    className="px-2.5 py-1 rounded-control bg-raised border border-state-final text-ink tabular-nums"
                  >
                    {id}
                  </motion.span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <StateLegend roles={["comparing", "visited", "final"]} />
    </div>
  );
}
