"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { StoryDualState, StoryScenePayload } from "@/engine/types";
import { SMOOTH_EASE, SVG_ORIGIN_STYLE, useMotionTuning } from "./motionConfig";

function FrogJumpScene({ scene }: { scene: Extract<StoryScenePayload, { type: "frog-jump" }> }) {
  const { duration } = useMotionTuning();
  const { heights, frogIndex, fromIndex, bestCost } = scene;
  const maxH = Math.max(10, ...heights);
  const count = heights.length;
  const padX = 8;
  const usableW = 100 - padX * 2;
  const stepX = count > 1 ? usableW / (count - 1) : 0;
  const stoneX = (i: number) => padX + (count > 1 ? i * stepX : usableW / 2);
  const stoneTopY = (i: number) => 78 - Math.round((heights[i] / maxH) * 42);

  const fx = stoneX(frogIndex);
  const fy = stoneTopY(frogIndex) - 5;

  const hasJump = fromIndex !== null && fromIndex !== frogIndex;
  const startX = hasJump ? stoneX(fromIndex) : fx;
  const startY = hasJump ? stoneTopY(fromIndex) - 5 : fy;
  const apexY = Math.min(startY, fy) - 18;
  const arcPath = hasJump
    ? `M ${startX} ${startY} Q ${(startX + fx) / 2} ${Math.min(stoneTopY(fromIndex), stoneTopY(frogIndex)) - 22} ${fx} ${fy}`
    : null;
  const hopDur = Math.max(0.28, Math.min(0.62, duration * 1.8));

  return (
    <svg viewBox="0 0 100 90" className="w-full max-w-2xl mx-auto h-auto max-h-[210px]" role="img" aria-label="Frog jumping across stones">
      {/* Water / pond baseline */}
      <rect x="0" y="79" width="100" height="11" fill="var(--cv-raised)" opacity="0.6" />
      <line x1="0" y1="79" x2="100" y2="79" stroke="var(--cv-hairline)" strokeWidth="0.4" />

      {/* Parabolic jump arc drawn smoothly */}
      {arcPath && (
        <motion.path
          key={`${fromIndex}-${frogIndex}`}
          d={arcPath}
          fill="none"
          stroke="var(--cv-accent)"
          strokeWidth="0.9"
          strokeDasharray="2 1.5"
          initial={{ strokeDashoffset: 16, opacity: 0.25 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: hopDur, ease: SMOOTH_EASE }}
        />
      )}

      {/* Stone pillars */}
      {heights.map((h, i) => {
        const x = stoneX(i);
        const top = stoneTopY(i);
        const isCurrent = i === frogIndex;
        const isFrom = i === fromIndex;
        return (
          <g key={`st-${i}`}>
            <rect
              x={x - 4.4}
              y={top}
              width="8.8"
              height={80 - top}
              rx="1.2"
              fill={isCurrent ? "var(--cv-raised)" : "var(--cv-surface)"}
              stroke={isCurrent ? "var(--cv-accent)" : isFrom ? "var(--cv-state-comparing)" : "var(--cv-hairline)"}
              strokeWidth={isCurrent ? 0.85 : 0.45}
              style={{ transition: "fill 220ms ease, stroke 220ms ease, stroke-width 220ms ease" }}
            />
            <text x={x} y={top + 4.5} textAnchor="middle" fill="var(--cv-text)" fontSize="2.7" fontFamily="var(--font-geist-mono)" fontWeight="600">
              {h}
            </text>
            <text x={x} y="85.5" textAnchor="middle" fill="var(--cv-muted)" fontSize="2.3" fontFamily="var(--font-geist-mono)">
              [{i}]
            </text>
          </g>
        );
      })}

      {/* Animated Frog character hopping along parabolic arc with squash & stretch */}
      <motion.g
        key={`frog-${fromIndex ?? "init"}-${frogIndex}`}
        initial={hasJump ? { x: startX, y: startY, scaleX: 1.18, scaleY: 0.82 } : { x: fx, y: fy, scaleX: 1, scaleY: 1 }}
        animate={
          hasJump
            ? {
                x: [startX, (startX + fx) / 2, fx],
                y: [startY, apexY, fy],
                scaleX: [1.18, 0.86, 1.12, 1],
                scaleY: [0.82, 1.18, 0.88, 1],
              }
            : { x: fx, y: fy, scaleX: 1, scaleY: 1 }
        }
        transition={
          hasJump
            ? { duration: hopDur, ease: SMOOTH_EASE, times: [0, 0.48, 1] }
            : { duration: 0.25 }
        }
        style={SVG_ORIGIN_STYLE}
      >
        <ellipse cx="0" cy="0" rx="3.4" ry="2.6" fill="var(--cv-state-final)" stroke="#0B0D10" strokeWidth="0.4" />
        {/* Eyes */}
        <circle cx="-1.3" cy="-2" r="1.05" fill="var(--cv-state-final)" stroke="#0B0D10" strokeWidth="0.35" />
        <circle cx="1.3" cy="-2" r="1.05" fill="var(--cv-state-final)" stroke="#0B0D10" strokeWidth="0.35" />
        <circle cx="-1.1" cy="-2" r="0.42" fill="#0B0D10" />
        <circle cx="1.5" cy="-2" r="0.42" fill="#0B0D10" />
        {/* Smile */}
        <path d="M -1.2 0.7 Q 0 1.6 1.2 0.7" fill="none" stroke="#0B0D10" strokeWidth="0.35" strokeLinecap="round" />
      </motion.g>

      <text x="4" y="8" fill="var(--cv-muted)" fontSize="2.8" fontFamily="var(--font-geist-mono)">
        stone {frogIndex} · min energy = {bestCost ?? 0}
      </text>
    </svg>
  );
}

function HouseRobberScene({ scene }: { scene: Extract<StoryScenePayload, { type: "house-robber" }> }) {
  const { story } = useMotionTuning();
  const { values, activeIndex, robbed, skipped } = scene;
  return (
    <div className="flex flex-wrap items-end justify-center gap-2 sm:gap-3 py-2 sm:py-3">
      {values.map((val, i) => {
        const isActive = activeIndex === i;
        const isRobbed = robbed.includes(i);
        const isSkipped = skipped.includes(i);
        const stroke = isActive
          ? "var(--cv-state-comparing)"
          : isRobbed
            ? "var(--cv-state-final)"
            : "var(--cv-hairline)";
        return (
          <motion.div
            key={`h-${i}`}
            animate={{ y: isActive ? -7 : isRobbed ? -2 : 0, scale: isActive ? 1.07 : 1, opacity: isSkipped ? 0.58 : 1 }}
            transition={story}
            className="flex flex-col items-center gap-1"
          >
            <svg viewBox="0 0 40 42" className="w-10 h-10 sm:w-14 sm:h-14" aria-label={`House ${i} value ${val}`}>
              <polygon
                points="20,4 3,18 37,18"
                fill={isRobbed ? "var(--cv-state-final)" : isActive ? "var(--cv-state-comparing)" : "var(--cv-raised)"}
                stroke={stroke}
                strokeWidth="1.5"
              />
              <rect
                x="7"
                y="18"
                width="26"
                height="20"
                rx="2"
                fill="var(--cv-surface)"
                stroke={stroke}
                strokeWidth="1.5"
              />
              <text
                x="20"
                y="31"
                textAnchor="middle"
                fill="var(--cv-text)"
                fontSize="9"
                fontFamily="var(--font-geist-mono)"
                fontWeight="700"
              >
                ${val}
              </text>
            </svg>
            <span
              className="font-mono text-[10px]"
              style={{
                color: isActive
                  ? "var(--cv-state-comparing)"
                  : isRobbed
                    ? "var(--cv-state-final)"
                    : "var(--cv-muted)",
              }}
            >
              {isRobbed ? `H${i} ✓` : isSkipped ? `H${i} ×` : `H${i}`}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

function RainWaterScene({ scene }: { scene: Extract<StoryScenePayload, { type: "rain-water" }> }) {
  const { story } = useMotionTuning();
  const { heights, water, left, right, totalWater } = scene;
  const maxH = Math.max(4, ...heights.map((h, i) => h + water[i]));

  return (
    <div className="space-y-2 w-full">
      <div className="flex items-end justify-center gap-0.5 sm:gap-1 h-[130px] sm:h-[150px] px-1 sm:px-2">
        {heights.map((h, i) => {
          const w = water[i] ?? 0;
          const wallPct = (h / maxH) * 100;
          const waterPct = (w / maxH) * 100;
          const isPtr = i === left || i === right;
          return (
            <div key={`rw-${i}`} className="flex flex-col items-center justify-end h-full flex-1 max-w-[38px]">
              <div className="relative w-full flex-1 flex flex-col justify-end">
                {w > 0 && (
                  <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 0.88 }}
                    transition={story}
                    className="w-full rounded-t-[3px] origin-bottom"
                    style={{
                      height: `${waterPct}%`,
                      background: "linear-gradient(180deg, color-mix(in srgb, var(--cv-state-visited) 90%, #fff), var(--cv-state-visited))",
                    }}
                    title={`+${w} water`}
                  />
                )}
                <div
                  className="w-full border transition-colors duration-200"
                  style={{
                    height: `${Math.max(h === 0 ? 3 : 0, wallPct)}%`,
                    backgroundColor: "var(--cv-raised)",
                    borderColor: isPtr ? "var(--cv-accent)" : "var(--cv-hairline)",
                  }}
                />
              </div>
              <span
                className="font-mono text-[9px] mt-1"
                style={{ color: isPtr ? "var(--cv-accent)" : "var(--cv-muted)" }}
              >
                {i === left ? "L" : i === right ? "R" : h}
              </span>
            </div>
          );
        })}
      </div>
      <div className="font-mono text-[11px] text-center text-ink-muted tabular-nums">
        Trapped water: <strong className="text-state-visited">{totalWater} units</strong>
      </div>
    </div>
  );
}

function RottingOrangesScene({ scene }: { scene: Extract<StoryScenePayload, { type: "rotting-oranges" }> }) {
  const { story } = useMotionTuning();
  const { grid, newlyRotten, minute, freshCount } = scene;
  const isNew = (r: number, c: number) => newlyRotten.some(([rr, cc]) => rr === r && cc === c);

  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <div className="w-full overflow-x-auto flex justify-center">
        <div
          className="inline-grid gap-1.5 sm:gap-2 p-2.5 sm:p-3 rounded-control border border-hairline bg-surface"
          style={{ gridTemplateColumns: `repeat(${grid[0]?.length ?? 1}, minmax(34px, 46px))` }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const fresh = cell === 1;
              const rotten = cell === 2;
              const justRotted = isNew(r, c);
              return (
                <div
                  key={`or-${r}-${c}`}
                  className="aspect-square min-w-[34px] rounded-[8px] border border-hairline bg-canvas flex items-center justify-center"
                >
                {(fresh || rotten) && (
                  <motion.div
                    initial={false}
                    animate={{
                      scale: justRotted ? [1, 1.24, 1.06] : 1,
                      backgroundColor: rotten ? "var(--cv-state-swapping)" : "var(--cv-state-comparing)",
                    }}
                    transition={story}
                    className="w-7 h-7 rounded-full border flex items-center justify-center font-mono text-[10px] font-bold"
                    style={{
                      borderColor: "#0B0D10",
                      color: "#0B0D10",
                      boxShadow: justRotted
                        ? "0 0 14px color-mix(in srgb, var(--cv-state-swapping) 55%, transparent)"
                        : "none",
                    }}
                    title={rotten ? "Rotten" : "Fresh"}
                  >
                    {rotten ? "×" : "●"}
                  </motion.div>
                )}
              </div>
            );
          })
        )}
        </div>
      </div>
      <div className="font-mono text-[11px] text-ink-muted tabular-nums">
        minute {minute} · fresh remaining: <strong className="text-ink">{freshCount}</strong>
      </div>
    </div>
  );
}

function StockChartScene({ scene }: { scene: Extract<StoryScenePayload, { type: "stock-chart" }> }) {
  const { story, duration } = useMotionTuning();
  const { prices, day, bestBuyDay, bestSellDay, maxProfit } = scene;
  const maxP = Math.max(10, ...prices);
  const minP = Math.min(0, ...prices);
  const span = Math.max(1, maxP - minP);
  const px = (i: number) => 8 + (prices.length > 1 ? (i / (prices.length - 1)) * 84 : 42);
  const py = (p: number) => 70 - ((p - minP) / span) * 52;
  const pathD = prices.map((p, i) => `${i === 0 ? "M" : "L"} ${px(i)} ${py(p)}`).join(" ");

  return (
    <svg viewBox="0 0 100 84" className="w-full max-w-2xl mx-auto h-auto max-h-[195px]" role="img" aria-label="Stock price chart">
      <line x1="6" y1="72" x2="94" y2="72" stroke="var(--cv-hairline)" strokeWidth="0.4" />
      <path d={pathD} fill="none" stroke="var(--cv-state-visited)" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
      {maxProfit > 0 && (
        <motion.line
          key={`${bestBuyDay}-${bestSellDay}`}
          x1={px(bestBuyDay)}
          y1={py(prices[bestBuyDay])}
          x2={px(bestSellDay)}
          y2={py(prices[bestSellDay])}
          stroke="var(--cv-state-final)"
          strokeWidth="0.95"
          strokeDasharray="1.8 1.2"
          initial={{ strokeDashoffset: 12, opacity: 0.3 }}
          animate={{ strokeDashoffset: 0, opacity: 1 }}
          transition={{ duration: Math.max(0.24, duration * 1.2), ease: SMOOTH_EASE }}
        />
      )}
      {prices.map((p, i) => {
        const isDay = i === day;
        const isBuy = i === bestBuyDay && maxProfit > 0;
        const isSell = i === bestSellDay && maxProfit > 0;
        return (
          <g key={`sc-${i}`}>
            {isDay && (
              <motion.circle
                cx={px(i)}
                cy={py(p)}
                r={3.8}
                fill="none"
                stroke="var(--cv-state-comparing)"
                strokeWidth={0.45}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 0.65, scale: 1 }}
                transition={story}
                style={SVG_ORIGIN_STYLE}
              />
            )}
            <motion.circle
              cx={px(i)}
              cy={py(p)}
              animate={{ r: isDay ? 2.5 : isBuy || isSell ? 2.1 : 1.4 }}
              transition={story}
              fill={
                isBuy
                  ? "var(--cv-accent)"
                  : isSell
                    ? "var(--cv-state-final)"
                    : isDay
                      ? "var(--cv-state-comparing)"
                      : "var(--cv-text)"
              }
            />
            <text x={px(i)} y={py(p) - 3.6} textAnchor="middle" fill="var(--cv-text)" fontSize="2.7" fontFamily="var(--font-geist-mono)">
              ${p}
            </text>
            <text x={px(i)} y="78" textAnchor="middle" fill="var(--cv-muted)" fontSize="2.4" fontFamily="var(--font-geist-mono)">
              d{i}
            </text>
          </g>
        );
      })}
      <text x="8" y="8" fill="var(--cv-muted)" fontSize="2.8" fontFamily="var(--font-geist-mono)">
        best profit = ${maxProfit} (buy d{bestBuyDay} → sell d{bestSellDay})
      </text>
    </svg>
  );
}

function NQueensScene({ scene }: { scene: Extract<StoryScenePayload, { type: "n-queens" }> }) {
  const { story } = useMotionTuning();
  const { size, queens, tryRow, tryCol, conflict, solutions } = scene;
  return (
    <div className="flex flex-col items-center gap-2.5 py-2">
      <div className="w-full overflow-x-auto flex justify-center">
        <div
          className="inline-grid border border-hairline rounded-[6px] overflow-hidden"
          style={{ gridTemplateColumns: `repeat(${size}, minmax(34px, 44px))` }}
        >
          {Array.from({ length: size }, (_, r) =>
            Array.from({ length: size }, (_, c) => {
              const darkSq = (r + c) % 2 === 1;
              const hasQ = queens[r] === c;
              const isTry = tryRow === r && tryCol === c;
              return (
                <div
                  key={`nq-${r}-${c}`}
                  className="aspect-square min-w-[34px] flex items-center justify-center relative transition-colors duration-200"
                style={{
                  backgroundColor: isTry && conflict
                    ? "var(--cv-state-swapping)"
                    : darkSq
                      ? "var(--cv-raised)"
                      : "var(--cv-surface)",
                }}
              >
                <AnimatePresence>
                  {hasQ && (
                    <motion.span
                      key={`q-${r}-${c}`}
                      initial={{ scale: 0.35, opacity: 0, rotate: -12 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.35, opacity: 0 }}
                      transition={story}
                      className="font-mono text-base font-bold"
                      style={{ color: "var(--cv-accent)" }}
                    >
                      ♛
                    </motion.span>
                  )}
                </AnimatePresence>
                {!hasQ && isTry && (
                  <span className="font-mono text-xs font-bold" style={{ color: conflict ? "#0B0D10" : "var(--cv-state-comparing)" }}>
                    {conflict ? "×" : "?"}
                  </span>
                )}
              </div>
            );
          })
        )}
        </div>
      </div>
      <div className="font-mono text-[11px] text-ink-muted tabular-nums">
        valid solutions found: <strong className="text-state-final">{solutions}</strong>
      </div>
    </div>
  );
}

function AsteroidsScene({ scene }: { scene: Extract<StoryScenePayload, { type: "asteroids" }> }) {
  const { story } = useMotionTuning();
  const { survivors, collidedValue } = scene;
  return (
    <div className="space-y-3 py-3">
      <div className="min-h-[74px] rounded-control border border-hairline bg-surface px-4 py-3 flex flex-wrap items-center justify-center gap-3">
        {survivors.length === 0 ? (
          <span className="font-mono text-xs text-ink-muted">No asteroids remaining in lane</span>
        ) : (
          <AnimatePresence mode="popLayout">
            {survivors.map((a, i) => {
              const sz = Math.min(52, Math.max(30, 24 + Math.abs(a) * 2));
              const right = a > 0;
              return (
                <motion.div
                  key={`ast-${i}-${a}`}
                  layout="position"
                  initial={{ opacity: 0, x: right ? -18 : 18, scale: 0.65 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.35 }}
                  transition={story}
                  style={{
                    width: sz,
                    height: sz,
                    borderColor: right ? "var(--cv-state-final)" : "var(--cv-state-swapping)",
                    backgroundColor: "var(--cv-canvas)",
                  }}
                  className="rounded-full border-2 flex flex-col items-center justify-center font-mono text-[11px] font-semibold text-ink"
                >
                  <span>{Math.abs(a)}</span>
                  <span className="text-[9px]" style={{ color: right ? "var(--cv-state-final)" : "var(--cv-state-swapping)" }}>
                    {right ? "→" : "←"}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
      {collidedValue !== null && (
        <motion.div
          key={`hit-${collidedValue}-${survivors.length}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-[11px] text-state-swapping text-center"
        >
          Impact! Asteroid {collidedValue > 0 ? `+${collidedValue}` : collidedValue} shattered.
        </motion.div>
      )}
    </div>
  );
}

export default function StoryDualView({
  state,
  renderCompanion,
}: {
  state: StoryDualState;
  renderCompanion: (companion: StoryDualState["companion"]) => React.ReactNode;
}) {
  const { sceneTitle, scene, companion } = state;

  return (
    <div className="w-full space-y-5">
      {/* Animation 1: Real-World Story Visual */}
      <div className="rounded-control border border-hairline bg-canvas p-3 sm:p-4 space-y-2 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] text-ink-muted">
          <span>Story View · {sceneTitle}</span>
          <span className="text-accent shrink-0">Animation 1 of 2</span>
        </div>
        {scene.type === "frog-jump" && <FrogJumpScene scene={scene} />}
        {scene.type === "house-robber" && <HouseRobberScene scene={scene} />}
        {scene.type === "rain-water" && <RainWaterScene scene={scene} />}
        {scene.type === "rotting-oranges" && <RottingOrangesScene scene={scene} />}
        {scene.type === "stock-chart" && <StockChartScene scene={scene} />}
        {scene.type === "n-queens" && <NQueensScene scene={scene} />}
        {scene.type === "asteroids" && <AsteroidsScene scene={scene} />}
      </div>

      {/* Animation 2: Formal Data Structure View (synced from same snapshot) */}
      <div className="rounded-control border border-hairline bg-canvas p-3 sm:p-4 space-y-2 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] text-ink-muted">
          <span>Algorithm Structure View</span>
          <span className="text-state-visited shrink-0">Animation 2 of 2</span>
        </div>
        {renderCompanion(companion)}
      </div>
    </div>
  );
}
