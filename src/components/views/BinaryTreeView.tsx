"use client";

import { motion } from "framer-motion";
import type { BinaryTreeState } from "@/engine/types";
import CallStackView from "./CallStackView";
import { StateLegend } from "@/components/ui/StateLegend";
import { SVG_ORIGIN_STYLE, useMotionTuning } from "./motionConfig";

interface BinaryTreeViewProps {
  state: BinaryTreeState;
}

export default function BinaryTreeView({ state }: BinaryTreeViewProps) {
  const { spring } = useMotionTuning();
  const { order, nodes, activeId, visitedIds, output, callStack } = state;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="w-full space-y-5">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_200px] gap-4 items-start">
        <div className="w-full overflow-x-auto">
          {nodes.length === 0 ? (
            <div className="flex justify-center py-12 font-mono text-sm text-ink-muted">
              <span className="px-4 py-2 border border-dashed border-hairline rounded-control">
                Empty tree — output [ ]
              </span>
            </div>
          ) : (
            <svg
              viewBox="0 0 100 100"
              className="mx-auto block w-full max-w-xl h-auto max-h-[300px]"
              role="img"
              aria-label={`Binary tree ${order} traversal`}
            >
              {nodes.map((node) => {
                const edges: { childId: string; key: string }[] = [];
                if (node.leftId) edges.push({ childId: node.leftId, key: `${node.id}-l` });
                if (node.rightId) edges.push({ childId: node.rightId, key: `${node.id}-r` });
                return edges.map(({ childId, key }) => {
                  const child = byId.get(childId);
                  if (!child) return null;
                  const edgeActive = activeId === childId || activeId === node.id;
                  const edgeVisited = visitedIds.includes(childId);
                  return (
                    <line
                      key={key}
                      x1={node.x}
                      y1={node.y}
                      x2={child.x}
                      y2={child.y}
                      stroke={
                        edgeActive
                          ? "var(--cv-state-comparing)"
                          : edgeVisited
                            ? "var(--cv-state-final)"
                            : "var(--cv-hairline)"
                      }
                      strokeWidth={edgeActive ? 0.95 : 0.65}
                      className="transition-colors duration-200"
                    />
                  );
                });
              })}

              {nodes.map((node) => {
                const isActive = activeId === node.id;
                const isVisited = visitedIds.includes(node.id);
                const fill = isActive
                  ? "var(--cv-state-comparing)"
                  : isVisited
                    ? "var(--cv-state-final)"
                    : "var(--cv-raised)";
                const stroke = isActive
                  ? "var(--cv-text)"
                  : isVisited
                    ? "var(--cv-state-final)"
                    : "var(--cv-hairline)";
                const textColor = isActive || isVisited ? "#0B0D10" : "var(--cv-text)";

                return (
                  <motion.g
                    key={node.id}
                    initial={false}
                    animate={{ x: node.x, y: node.y, scale: isActive ? 1.15 : 1 }}
                    transition={spring}
                    style={SVG_ORIGIN_STYLE}
                  >
                    {isActive && (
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
                      stroke={stroke}
                      strokeWidth={isActive ? 1.0 : 0.7}
                      style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
                    />
                    <text
                      x={0}
                      y={1.4}
                      textAnchor="middle"
                      fill={textColor}
                      fontSize="4.1"
                      fontWeight="600"
                      fontFamily="var(--font-geist-mono), monospace"
                    >
                      {node.value}
                    </text>
                  </motion.g>
                );
              })}
            </svg>
          )}
        </div>

        <CallStackView frames={callStack} />
      </div>

      <div className="border-t border-hairline pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="font-mono text-[11px] text-ink-muted capitalize">
            {order} output
          </span>
          <span className="font-mono text-[11px] text-ink-muted tabular-nums">
            {output.length} / {nodes.length} visited
          </span>
        </div>
        {output.length === 0 ? (
          <div className="font-mono text-xs text-ink-muted">No nodes recorded yet</div>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {output.map((val, idx) => (
              <motion.span
                key={`${idx}-${val}`}
                initial={{ opacity: 0, scale: 0.75, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={spring}
                className="font-mono text-xs font-semibold px-2.5 py-1 rounded-control bg-raised border border-state-final text-ink tabular-nums"
              >
                {val}
              </motion.span>
            ))}
          </div>
        )}
      </div>

      <StateLegend roles={["comparing", "final"]} />
    </div>
  );
}
