"use client";

import { motion } from "framer-motion";
import type { RecursionTreeState } from "@/engine/types";
import CallStackView from "./CallStackView";
import { StateLegend } from "@/components/ui/StateLegend";
import { SVG_ORIGIN_STYLE, useMotionTuning } from "./motionConfig";

export default function RecursionTreeView({ state }: { state: RecursionTreeState }) {
  const { spring, duration } = useMotionTuning();
  const { nodes, activeId, callStack } = state;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_200px] gap-4 items-start w-full">
        <svg
          viewBox="0 0 100 100"
          className="w-full max-w-xl mx-auto h-auto max-h-[280px]"
          role="img"
          aria-label="Recursion call tree"
        >
          {nodes.map((node) => {
            if (!node.parentId) return null;
            const parent = byId.get(node.parentId);
            if (!parent) return null;
            return (
              <motion.line
                key={`re-${node.id}`}
                x1={parent.x}
                y1={parent.y}
                x2={node.x}
                y2={node.y}
                stroke={activeId === node.id ? "var(--cv-state-comparing)" : "var(--cv-hairline)"}
                strokeWidth={activeId === node.id ? 0.95 : 0.6}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration }}
                style={{ transition: "stroke 220ms ease, stroke-width 220ms ease" }}
              />
            );
          })}
          {nodes.map((node) => {
            const fill =
              node.state === "active"
                ? "var(--cv-state-comparing)"
                : node.state === "cached"
                  ? "var(--cv-state-final)"
                  : node.state === "computed"
                    ? "var(--cv-state-visited)"
                    : "var(--cv-raised)";
            const textColor = node.state === "pending" ? "var(--cv-text)" : "#0B0D10";

            return (
              <motion.g
                key={node.id}
                initial={{ opacity: 0, scale: 0.4, x: node.x, y: node.y }}
                animate={{
                  opacity: 1,
                  scale: node.state === "active" ? 1.15 : 1,
                  x: node.x,
                  y: node.y,
                }}
                transition={spring}
                style={SVG_ORIGIN_STYLE}
              >
                {node.state === "active" && (
                  <motion.circle
                    cx={0}
                    cy={0}
                    r={7.8}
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
                  r={5.8}
                  fill={fill}
                  stroke={node.state === "active" ? "var(--cv-text)" : "var(--cv-hairline)"}
                  strokeWidth={0.7}
                  style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                />
                <text
                  x={0}
                  y={1.2}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize="2.8"
                  fontWeight="600"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {node.label}
                </text>
              </motion.g>
            );
          })}
        </svg>
        <CallStackView frames={callStack} />
      </div>

      <StateLegend roles={["comparing", "visited", "final"]} />
    </div>
  );
}
