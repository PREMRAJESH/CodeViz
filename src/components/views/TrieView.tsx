"use client";

import { motion } from "framer-motion";
import type { TrieState } from "@/engine/types";
import { StateLegend } from "@/components/ui/StateLegend";
import { SVG_ORIGIN_STYLE, useMotionTuning } from "./motionConfig";

export default function TrieView({ state }: { state: TrieState }) {
  const { spring, duration } = useMotionTuning();
  const { nodes, currentWord, operation, resultText, insertedWords } = state;
  const byId = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="w-full space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-muted">
        <div className="flex items-center gap-3">
          <span className="text-accent uppercase font-semibold">{operation}</span>
          {currentWord && (
            <span className="text-ink">
              word: <strong>&quot;{currentWord}&quot;</strong>
            </span>
          )}
        </div>
        {resultText && (
          <motion.span
            key={resultText}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className={`font-semibold ${
              resultText.includes("FOUND") ? "text-state-final" : "text-state-swapping"
            }`}
          >
            {resultText}
          </motion.span>
        )}
      </div>

      <svg
        viewBox="0 0 100 84"
        className="w-full max-w-2xl mx-auto h-auto max-h-[290px]"
        role="img"
        aria-label="Trie prefix tree"
      >
        {nodes.map((node) => {
          if (!node.parentId) return null;
          const parent = byId.get(node.parentId);
          if (!parent) return null;
          const stroke =
            node.state === "created"
              ? "var(--cv-state-swapping)"
              : node.state === "active"
                ? "var(--cv-state-comparing)"
                : node.state === "found"
                  ? "var(--cv-state-final)"
                  : "var(--cv-hairline)";
          return (
            <motion.line
              key={`te-${node.id}`}
              x1={parent.x}
              y1={parent.y}
              x2={node.x}
              y2={node.y}
              stroke={stroke}
              strokeWidth={node.state === "default" ? 0.55 : 0.95}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration }}
              style={{ transition: "stroke 220ms ease, stroke-width 220ms ease" }}
            />
          );
        })}

        {nodes.map((node) => {
          const isCreated = node.state === "created";
          const isActive = node.state === "active";
          const isFound = node.state === "found";
          const fill = isCreated
            ? "var(--cv-state-swapping)"
            : isActive
              ? "var(--cv-state-comparing)"
              : isFound
                ? "var(--cv-state-final)"
                : "var(--cv-raised)";
          const stroke =
            isCreated || isActive
              ? "var(--cv-text)"
              : isFound || node.isEnd
                ? "var(--cv-state-final)"
                : "var(--cv-hairline)";
          const textColor = isCreated || isActive || isFound ? "#0B0D10" : "var(--cv-text)";

          return (
            <motion.g
              key={node.id}
              initial={{ opacity: 0, scale: 0.3, x: node.x, y: node.y }}
              animate={{
                opacity: 1,
                scale: isActive || isCreated ? 1.18 : 1,
                x: node.x,
                y: node.y,
              }}
              transition={spring}
              style={SVG_ORIGIN_STYLE}
            >
              {(isActive || isCreated) && (
                <motion.circle
                  cx={0}
                  cy={0}
                  r={6.4}
                  fill="none"
                  stroke={fill}
                  strokeWidth={0.5}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 0.55, scale: 1 }}
                  transition={spring}
                  style={SVG_ORIGIN_STYLE}
                />
              )}
              <circle
                cx={0}
                cy={0}
                r={4.6}
                fill={fill}
                stroke={stroke}
                strokeWidth={node.isEnd ? 1 : 0.65}
                style={{ transition: "fill 220ms ease, stroke 220ms ease" }}
              />
              <text
                x={0}
                y={1.3}
                textAnchor="middle"
                fill={textColor}
                fontSize="3.4"
                fontWeight="600"
                fontFamily="var(--font-geist-mono), monospace"
              >
                {node.char === "" ? "•" : node.char}
              </text>
              {node.isEnd && (
                <text
                  x={0}
                  y={7.6}
                  textAnchor="middle"
                  fill="var(--cv-state-final)"
                  fontSize="2.3"
                  fontWeight="600"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  END
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>

      <div className="border-t border-hairline pt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
        <span className="text-ink-muted">Stored words:</span>
        {insertedWords.length === 0 ? (
          <span className="text-ink-muted">none yet</span>
        ) : (
          insertedWords.map((w) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring}
              className="px-2.5 py-0.5 rounded-control bg-raised border border-state-final text-ink"
            >
              {w}
            </motion.span>
          ))
        )}
      </div>

      <StateLegend roles={["comparing", "swapping", "final"]} />
    </div>
  );
}
