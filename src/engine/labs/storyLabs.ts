import { deepClone, parseIntegerList } from "../clone.ts";
import type {
  DpTableState,
  LessonDefinition,
  LessonTraceResult,
  MatrixState,
  Snapshot,
  StackState,
  StoryDualState,
} from "../types.ts";
import { clampInt, makeNarration } from "./helpers.ts";

// ---------------------------------------------------------------------------
// 1. Frog Jump (Animated Frog on Stones + Synced Min-Energy DP Array)
// ---------------------------------------------------------------------------
export function frogJumpOracle(heights: number[]): number {
  const n = heights.length;
  if (n <= 1) return 0;
  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i < n; i++) {
    dp[i] = dp[i - 1] + Math.abs(heights[i] - heights[i - 1]);
    if (i > 1) {
      dp[i] = Math.min(dp[i], dp[i - 2] + Math.abs(heights[i] - heights[i - 2]));
    }
  }
  return dp[n - 1];
}

export function traceFrogJump(heights: number[]): LessonTraceResult<StoryDualState> {
  const n = heights.length;
  const dp: (number | null)[] = new Array(n).fill(null);
  dp[0] = 0;
  const snapshots: Snapshot<StoryDualState>[] = [];
  let jumpsEvaluated = 0;

  const makeCompanion = (active: number | null, deps: number[]): DpTableState => ({
    kind: "dp-table",
    title: "Minimum Energy DP Table (dp[i])",
    cells: dp.map((v, idx) => ({
      index: idx,
      label: `stone ${idx}`,
      value: v === null ? "—" : v,
      state: active === idx ? "active" : deps.includes(idx) ? "dependency" : v !== null ? "computed" : "empty",
    })),
    activeIndex: active,
    dependencyIndices: deps,
    formula: "dp[i] = min(dp[i-1]+|h[i]-h[i-1]|, dp[i-2]+|h[i]-h[i-2]|)",
  });

  const push = (
    stage: Snapshot<StoryDualState>["stage"],
    eventType: string,
    codeLine: number,
    frogIndex: number,
    fromIndex: number | null,
    deps: number[],
    narration: Snapshot<StoryDualState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "story-dual",
        sceneTitle: "Frog Leaping Across Stones",
        scene: {
          type: "frog-jump",
          heights: [...heights],
          frogIndex,
          fromIndex,
          dp: [...dp],
          bestCost: dp[frogIndex],
        },
        companion: makeCompanion(frogIndex, deps),
      },
      counters: { jumpsChecked: jumpsEvaluated, stone: frogIndex, minEnergy: dp[frogIndex] ?? 0 },
      variables: { i: frogIndex, height: heights[frogIndex], energy: dp[frogIndex] ?? 0 },
      narration,
      result,
    });
  };

  push(
    "setup",
    "INIT",
    2,
    0,
    null,
    [],
    makeNarration(
      `Frog starts on stone 0 (height ${heights[0]}) with 0 energy used.`,
      "From any stone, the frog may jump 1 or 2 stones forward, paying |h[to] - h[from]| energy.",
      n > 1 ? "Compute cheapest jump to stone 1." : "Already at final stone."
    )
  );

  for (let i = 1; i < n; i++) {
    const oneStep = (dp[i - 1] ?? 0) + Math.abs(heights[i] - heights[i - 1]);
    jumpsEvaluated++;
    let chosenFrom = i - 1;
    let best = oneStep;
    const deps = [i - 1];
    if (i > 1) {
      const twoStep = (dp[i - 2] ?? 0) + Math.abs(heights[i] - heights[i - 2]);
      jumpsEvaluated++;
      deps.push(i - 2);
      if (twoStep < best) {
        best = twoStep;
        chosenFrom = i - 2;
      }
    }
    dp[i] = best;
    push(
      "execute",
      "JUMP",
      chosenFrom === i - 2 ? 6 : 4,
      i,
      chosenFrom,
      deps,
      makeNarration(
        `Frog leaped from stone ${chosenFrom} to stone ${i} (total energy ${best}).`,
        chosenFrom === i - 2
          ? `A 2-stone hop from height ${heights[chosenFrom]} to ${heights[i]} saved energy compared to stepping from stone ${i - 1}.`
          : `Stepping from stone ${i - 1} (height ${heights[i - 1]}) to ${heights[i]} gave the lowest energy.`,
        i + 1 < n ? `Evaluate stone ${i + 1}.` : "Read final answer at last stone."
      )
    );
  }

  const ans = dp[n - 1] ?? 0;
  push(
    "result",
    "DONE",
    8,
    n - 1,
    null,
    [],
    makeNarration(
      `Minimum energy for frog to reach stone ${n - 1} is ${ans}.`,
      "Bottom-up DP guarantees every optimal sub-path is reused in O(n) time.",
      "Edit stone heights to test big jumps.",
      `Done: min energy = ${ans}.`
    ),
    ans
  );

  return { snapshots, outputSummary: `minEnergy = ${ans}`, finalResult: ans };
}

export const frogJumpLesson: LessonDefinition<{ heights: string }, StoryDualState> = {
  id: "frog-jump",
  sectionSlug: "dp",
  sectionName: "DP",
  title: "Frog Jump (Min Energy)",
  pattern: "Dual Story + 1D Min-Cost DP",
  visualType: "dp-table",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Watch the frog leap 1 or 2 stones across heights while the synced DP array records min energy.",
  problemStatement: "A frog starts at stone 0 and wants to reach stone n-1. It can jump 1 or 2 stones forward, paying |h[i] - h[j]| energy. Minimize total energy.",
  constraints: ["2 <= n <= 10", "0 <= height <= 99"],
  intuition: "To land cheaply on stone i, pick the cheaper incoming hop from stone i-1 or stone i-2.",
  bruteForce: { title: "Recursive Branching", summary: "Try both 1-step and 2-step jumps at every stone.", timeComplexity: "O(2^n)", spaceComplexity: "O(n)" },
  optimal: { title: "1D Bottom-Up DP", summary: "Compute dp[i] once from dp[i-1] and dp[i-2].", timeComplexity: "O(n)", spaceComplexity: "O(1) optimized" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(n)" },
  tradeOffs: ["Only the previous two values are needed if you drop the dp[] array for O(1) space."],
  edgeCases: ["Two stones only", "Flat equal heights (0 cost)", "Large cliff spike skipped by 2-jump"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function frogJump(h) {",
    "  const dp = Array(h.length).fill(0);",
    "  for (let i = 1; i < h.length; i++) {",
    "    let one = dp[i-1] + Math.abs(h[i] - h[i-1]);",
    "    let two = i > 1",
    "      ? dp[i-2] + Math.abs(h[i] - h[i-2]) : Infinity;",
    "    dp[i] = Math.min(one, two);",
    "  } return dp[h.length - 1];",
    "}",
  ],
  inputFields: [{ key: "heights", label: "Stone heights", placeholder: "10, 20, 30, 10, 40, 20", helperText: "2–10 non-negative integers." }],
  defaultRawInput: { heights: "10, 20, 30, 10, 40, 20" },
  presetInputs: [
    { label: "Skip spike", raw: { heights: "10, 90, 15, 20, 85, 18" } },
    { label: "Classic", raw: { heights: "30, 10, 60, 10, 60, 50" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.heights, { minLen: 2, maxLen: 10 });
    if (!p.ok) return p;
    if (p.values.some((v) => v < 0)) return { ok: false, error: "Stone heights must be >= 0." };
    return { ok: true, trace: traceFrogJump(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 2. House Robber (Animated Street of Houses + Synced Take/Skip DP Array)
// ---------------------------------------------------------------------------
export function houseRobberOracle(nums: number[]): number {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) {
    const cur = Math.max(prev1, prev2 + x);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}

export function traceHouseRobber(nums: number[]): LessonTraceResult<StoryDualState> {
  const n = nums.length;
  const dp: (number | null)[] = new Array(n).fill(null);
  const decisions: boolean[] = new Array(n).fill(false); // true = rob
  const snapshots: Snapshot<StoryDualState>[] = [];

  const getChosenSet = (upto: number) => {
    const robbed: number[] = [];
    const skipped: number[] = [];
    for (let k = 0; k <= upto; k++) {
      if (decisions[k]) robbed.push(k);
      else skipped.push(k);
    }
    return { robbed, skipped };
  };

  const push = (
    stage: Snapshot<StoryDualState>["stage"],
    eventType: string,
    codeLine: number,
    active: number | null,
    deps: number[],
    robbed: number[],
    skipped: number[],
    narration: Snapshot<StoryDualState>["narration"],
    result?: unknown
  ) => {
    const companion: DpTableState = {
      kind: "dp-table",
      title: "Max Loot DP Table (take vs. skip)",
      cells: dp.map((v, idx) => ({
        index: idx,
        label: `H${idx}`,
        value: v === null ? "—" : `$${v}`,
        state: active === idx ? "active" : deps.includes(idx) ? "dependency" : v !== null ? "computed" : "empty",
      })),
      activeIndex: active,
      dependencyIndices: deps,
      formula: "dp[i] = max(skip: dp[i-1], rob: nums[i] + dp[i-2])",
    };
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "story-dual",
        sceneTitle: "Adjacent Houses & Alarm Constraint",
        scene: {
          type: "house-robber",
          values: [...nums],
          activeIndex: active,
          robbed,
          skipped,
          dp: [...dp],
        },
        companion,
      },
      counters: { house: active ?? n - 1, maxLoot: active !== null ? dp[active] ?? 0 : dp[n - 1] ?? 0 },
      variables: { lootHere: active !== null ? nums[active] : 0, best: dp[active ?? n - 1] ?? 0 },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, null, [], [], [], makeNarration(`Street loaded with ${n} houses.`, "Adjacent houses share an alarm — you can never rob two neighbors in a row.", "Evaluate house 0."));

  for (let i = 0; i < n; i++) {
    const skip = i > 0 ? dp[i - 1] ?? 0 : 0;
    const take = nums[i] + (i > 1 ? dp[i - 2] ?? 0 : 0);
    const shouldTake = take >= skip;
    decisions[i] = shouldTake;
    dp[i] = Math.max(skip, take);
    const { robbed, skipped } = getChosenSet(i);
    const deps = i === 0 ? [] : i === 1 ? [0] : [i - 1, i - 2];
    push(
      "execute",
      shouldTake ? "ROB" : "SKIP",
      shouldTake ? 5 : 4,
      i,
      deps,
      robbed,
      skipped,
      makeNarration(
        shouldTake
          ? `Robbed house ${i} ($${nums[i]}): best total jumps to $${dp[i]}.`
          : `Skipped house ${i} ($${nums[i]}): keeping neighbor's total $${dp[i]}.`,
        `Comparing rob ($${take}) vs skip ($${skip}).`,
        i + 1 < n ? `Check house ${i + 1}.` : "Finish street scan."
      )
    );
  }

  // Backtrack exact optimal robbed indices for final scene clarity
  const finalRobbed: number[] = [];
  const finalSkipped: number[] = [];
  let idx = n - 1;
  const mark = new Array(n).fill(false);
  while (idx >= 0) {
    const skip = idx > 0 ? dp[idx - 1] ?? 0 : 0;
    const take = nums[idx] + (idx > 1 ? dp[idx - 2] ?? 0 : 0);
    if (take >= skip) {
      mark[idx] = true;
      idx -= 2;
    } else {
      idx -= 1;
    }
  }
  for (let k = 0; k < n; k++) {
    if (mark[k]) finalRobbed.push(k);
    else finalSkipped.push(k);
  }

  const ans = dp[n - 1] ?? 0;
  push("result", "DONE", 7, null, [], finalRobbed, finalSkipped, makeNarration(`Maximum non-adjacent loot is $${ans}.`, "Highlighted green houses show an optimal alarm-safe route.", "Try a higher middle house.", `Done: max loot = $${ans}.`), ans);
  return { snapshots, outputSummary: `maxLoot = $${ans}`, finalResult: ans };
}

export const houseRobberLesson: LessonDefinition<{ houses: string }, StoryDualState> = {
  id: "house-robber",
  sectionSlug: "dp",
  sectionName: "DP",
  title: "House Robber (Max Non-Adjacent)",
  pattern: "Dual Street Scene + Take/Skip DP",
  visualType: "dp-table",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Watch each house switch between looted and skipped as the synced DP table maximizes cash.",
  problemStatement: "Given cash stored in a row of houses, find the maximum sum you can take without picking two adjacent houses.",
  constraints: ["1 <= n <= 10", "0 <= value <= 999"],
  intuition: "At house i, either skip it (keep dp[i-1]) or rob it (add nums[i] to dp[i-2]).",
  bruteForce: { title: "Pick/Skip Recursion", summary: "Explore all non-adjacent subsets.", timeComplexity: "O(2^n)", spaceComplexity: "O(n)" },
  optimal: { title: "Take / Skip DP", summary: "Compute max prefix loot at every house.", timeComplexity: "O(n)", spaceComplexity: "O(1) optimized" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(n)" },
  tradeOffs: ["Circular House Robber II simply runs this twice: excluding index 0 or index n-1."],
  edgeCases: ["Single house", "Alternating peaks", "Two giant non-adjacent ends"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function rob(nums) {",
    "  const dp = Array(nums.length).fill(0);",
    "  for (let i = 0; i < nums.length; i++) {",
    "    const skip = i > 0 ? dp[i - 1] : 0;",
    "    const take = nums[i] + (i > 1 ? dp[i - 2] : 0);",
    "    dp[i] = Math.max(skip, take);",
    "  } return dp[nums.length - 1];",
    "}",
  ],
  inputFields: [{ key: "houses", label: "House values", placeholder: "2, 7, 9, 3, 1, 8, 2", helperText: "1–10 non-negative integers." }],
  defaultRawInput: { houses: "2, 7, 9, 3, 1, 8, 2" },
  presetInputs: [
    { label: "Street", raw: { houses: "2, 7, 9, 3, 1, 8, 2" } },
    { label: "Ends win", raw: { houses: "10, 2, 3, 12" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.houses, { minLen: 1, maxLen: 10 });
    if (!p.ok) return p;
    if (p.values.some((v) => v < 0)) return { ok: false, error: "Values must be >= 0." };
    return { ok: true, trace: traceHouseRobber(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 3. Trapping Rain Water (Animated Water Between Walls + Synced Two-Pointer DP)
// ---------------------------------------------------------------------------
export function rainWaterOracle(heights: number[]): number {
  let l = 0, r = heights.length - 1, lMax = 0, rMax = 0, total = 0;
  while (l < r) {
    if (heights[l] <= heights[r]) {
      lMax = Math.max(lMax, heights[l]);
      total += lMax - heights[l];
      l++;
    } else {
      rMax = Math.max(rMax, heights[r]);
      total += rMax - heights[r];
      r--;
    }
  }
  return total;
}

export function traceRainWater(heights: number[]): LessonTraceResult<StoryDualState> {
  const n = heights.length;
  const water = new Array(n).fill(0);
  const snapshots: Snapshot<StoryDualState>[] = [];
  let l = 0, r = n - 1, lMax = 0, rMax = 0, total = 0;

  const push = (
    stage: Snapshot<StoryDualState>["stage"],
    eventType: string,
    codeLine: number,
    activeIdx: number | null,
    narration: Snapshot<StoryDualState>["narration"],
    result?: unknown
  ) => {
    const companion: DpTableState = {
      kind: "dp-table",
      title: "Water Trapped Per Column (water[i])",
      cells: water.map((w, i) => ({
        index: i,
        label: `col ${i}`,
        value: w,
        state: activeIdx === i ? "active" : i === l || i === r ? "dependency" : w > 0 ? "computed" : "empty",
      })),
      activeIndex: activeIdx,
      dependencyIndices: [l, r],
      formula: "shorter side bounds water level: max(0, sideMax - height)",
    };
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "story-dual",
        sceneTitle: "Elevation Map & Rising Trapped Water",
        scene: {
          type: "rain-water",
          heights: [...heights],
          water: [...water],
          left: l,
          right: r,
          leftMax: lMax,
          rightMax: rMax,
          totalWater: total,
        },
        companion,
      },
      counters: { totalWater: total, leftMax: lMax, rightMax: rMax },
      variables: { L: l, R: r, trapped: total },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, null, makeNarration("Initialized left and right pointers at both ends.", "Water above any bar is capped by the shorter of leftMax and rightMax.", "Compare height[L] and height[R]."));

  while (l < r) {
    if (heights[l] <= heights[r]) {
      const idx = l;
      lMax = Math.max(lMax, heights[l]);
      const add = Math.max(0, lMax - heights[l]);
      water[l] = add;
      total += add;
      push("execute", "LEFT_FILL", 5, idx, makeNarration(`At L=${idx} (wall ${heights[idx]}), leftMax=${lMax} traps ${add} water unit${add === 1 ? "" : "s"}.`, "Right wall is taller, so leftMax safely determines water height.", "Move L right."));
      l++;
    } else {
      const idx = r;
      rMax = Math.max(rMax, heights[r]);
      const add = Math.max(0, rMax - heights[r]);
      water[r] = add;
      total += add;
      push("execute", "RIGHT_FILL", 7, idx, makeNarration(`At R=${idx} (wall ${heights[idx]}), rightMax=${rMax} traps ${add} water unit${add === 1 ? "" : "s"}.`, "Left wall is taller, so rightMax safely determines water height.", "Move R left."));
      r--;
    }
  }

  push("result", "DONE", 9, null, makeNarration(`Total trapped rainwater: ${total} units.`, "Two pointers achieved O(n) time and O(1) extra space.", "Edit bar heights to form deeper basins.", `Done: ${total} units trapped.`), total);
  return { snapshots, outputSummary: `trapped = ${total}`, finalResult: total };
}

export const rainWaterLesson: LessonDefinition<{ heights: string }, StoryDualState> = {
  id: "trapping-rain-water",
  sectionSlug: "stack-queue",
  sectionName: "Stack/Queue",
  title: "Trapping Rain Water",
  pattern: "Dual Basin Scene + Two-Pointer Bounds",
  visualType: "stack",
  status: "implemented",
  difficulty: "Hard",
  timeSummary: "O(n)",
  spaceSummary: "O(1)",
  tagline: "Watch blue water fill real elevation basins as two pointers lock in exact trapped depth.",
  problemStatement: "Given non-negative bar heights, compute how many units of rainwater get trapped between the bars after rain.",
  constraints: ["3 <= n <= 12", "0 <= height <= 20"],
  intuition: "The shorter boundary limits water height; process that side and move its pointer inward.",
  bruteForce: { title: "Prefix/Suffix Arrays", summary: "Precompute leftMax[] and rightMax[] arrays.", timeComplexity: "O(n)", spaceComplexity: "O(n)" },
  optimal: { title: "Two Pointers", summary: "Track running leftMax and rightMax in place.", timeComplexity: "O(n)", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(1)" },
  tradeOffs: ["Monotonic stack solves the same problem horizontally layer-by-layer."],
  edgeCases: ["Monotonic heights (0 trapped)", "Twin tall outer walls", "Zero-height valleys"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function trap(h) {",
    "  let l = 0, r = h.length - 1, lMax = 0, rMax = 0, water = 0;",
    "  while (l < r) {",
    "    if (h[l] <= h[r]) {",
    "      lMax = Math.max(lMax, h[l]); water += lMax - h[l]; l++;",
    "    } else {",
    "      rMax = Math.max(rMax, h[r]); water += rMax - h[r]; r--;",
    "    }",
    "  } return water;",
    "}",
  ],
  inputFields: [{ key: "heights", label: "Bar heights", placeholder: "0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1", helperText: "3–12 heights (0–20)." }],
  defaultRawInput: { heights: "0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1" },
  presetInputs: [
    { label: "Classic (6)", raw: { heights: "0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1" } },
    { label: "Deep basin", raw: { heights: "4, 2, 0, 3, 2, 5" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.heights, { minLen: 3, maxLen: 12 });
    if (!p.ok) return p;
    if (p.values.some((v) => v < 0 || v > 20)) return { ok: false, error: "Keep heights between 0 and 20." };
    return { ok: true, trace: traceRainWater(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 4. Rotting Oranges (Animated Fruit Crate + Synced Matrix Grid)
// ---------------------------------------------------------------------------
export function rottingOrangesOracle(gridIn: number[][]): number {
  const g = gridIn.map((r) => [...r]);
  const R = g.length, C = g[0].length;
  const q: [number, number][] = [];
  let fresh = 0;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    if (g[r][c] === 2) q.push([r, c]);
    if (g[r][c] === 1) fresh++;
  }
  let mins = 0;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  while (q.length && fresh > 0) {
    const len = q.length;
    for (let i = 0; i < len; i++) {
      const [r, c] = q.shift()!;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] === 1) {
          g[nr][nc] = 2;
          fresh--;
          q.push([nr, nc]);
        }
      }
    }
    mins++;
  }
  return fresh === 0 ? mins : -1;
}

export function traceRottingOranges(gridIn?: number[][]): LessonTraceResult<StoryDualState> {
  const g = (gridIn ?? [[2,1,1,0],[1,1,0,1],[0,1,1,1]]).map((r) => [...r]);
  const R = g.length, C = g[0].length;
  const q: [number, number][] = [];
  let fresh = 0;
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    if (g[r][c] === 2) q.push([r, c]);
    if (g[r][c] === 1) fresh++;
  }
  const snapshots: Snapshot<StoryDualState>[] = [];
  let minute = 0;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];

  const push = (
    stage: Snapshot<StoryDualState>["stage"],
    eventType: string,
    codeLine: number,
    newly: [number, number][],
    narration: Snapshot<StoryDualState>["narration"],
    result?: unknown
  ) => {
    const companion: MatrixState = {
      kind: "matrix",
      rows: R,
      cols: C,
      values: g.map((row) => row.map((v) => (v === 2 ? "R" : v === 1 ? "F" : "·"))),
      activeCell: newly[0] ?? null,
      visitedCells: [],
      highlightCells: newly,
      label: "State Matrix (R = rotten, F = fresh, · = empty)",
    };
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "story-dual",
        sceneTitle: `Orange Crate — Minute ${minute}`,
        scene: {
          type: "rotting-oranges",
          grid: deepClone(g),
          minute,
          freshCount: fresh,
          newlyRotten: newly,
        },
        companion,
      },
      counters: { minute, freshLeft: fresh, queueSize: q.length },
      variables: { minute, fresh, queue: q.length },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, [], makeNarration(`Crate loaded: ${fresh} fresh oranges, ${q.length} initially rotten.`, "Multi-source BFS spreads rot outward one wave (1 minute) at a time.", "Advance to minute 1."));

  while (q.length && fresh > 0) {
    const size = q.length;
    const newly: [number, number][] = [];
    for (let i = 0; i < size; i++) {
      const [r, c] = q.shift()!;
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < R && nc >= 0 && nc < C && g[nr][nc] === 1) {
          g[nr][nc] = 2;
          fresh--;
          newly.push([nr, nc]);
          q.push([nr, nc]);
        }
      }
    }
    minute++;
    push("execute", "WAVE", 6, newly, makeNarration(`Minute ${minute}: ${newly.length} adjacent orange${newly.length === 1 ? "" : "s"} turned rotten.`, "All newly rotten oranges enter the queue together for the next wave.", fresh > 0 ? "Proceed to next minute." : "All reachable oranges are rotten."));
  }

  const ans = fresh === 0 ? minute : -1;
  push("result", "DONE", 9, [], makeNarration(ans === -1 ? `${fresh} isolated orange(s) stayed fresh — return -1.` : `All oranges rotted in ${ans} minute${ans === 1 ? "" : "s"}.`, "Multi-source BFS guarantees shortest spread time.", "Test an isolated corner orange.", ans === -1 ? "Impossible (-1)." : `Done in ${ans} min.`), ans);
  return { snapshots, outputSummary: ans === -1 ? "impossible (-1)" : `${ans} min`, finalResult: ans };
}

export const rottingOrangesLesson: LessonDefinition<{ grid: string }, StoryDualState> = {
  id: "rotting-oranges",
  sectionSlug: "graphs",
  sectionName: "Graphs",
  title: "Rotting Oranges (Multi-Source BFS)",
  pattern: "Dual Fruit Crate + Level-Order BFS",
  visualType: "matrix",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(R·C)",
  spaceSummary: "O(R·C)",
  tagline: "Watch rot spread wave-by-wave across a real orange crate alongside its state matrix.",
  problemStatement: "Every minute, any fresh orange (1) adjacent 4-directionally to a rotten orange (2) becomes rotten. Return the minimum minutes until none remain fresh, or -1.",
  constraints: ["Up to 4×5 grid with 0, 1, 2"],
  intuition: "Enqueue all initially rotten oranges at minute 0 so every wave advances time uniformly.",
  bruteForce: { title: "Repeat Grid Scan", summary: "Simulate minute by minute copying the grid.", timeComplexity: "O((R·C)²)", spaceComplexity: "O(R·C)" },
  optimal: { title: "Multi-Source BFS", summary: "Process queue level by level.", timeComplexity: "O(R·C)", spaceComplexity: "O(R·C)" },
  complexity: { bestTime: "O(R·C)", averageTime: "O(R·C)", worstTime: "O(R·C)", space: "O(R·C)" },
  tradeOffs: ["Single BFS wave handles any number of starting rotten oranges simultaneously."],
  edgeCases: ["Zero fresh oranges (0 min)", "Isolated fresh orange (-1)", "No rotten seed (-1)"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function orangesRotting(grid) {",
    "  enqueueAllRotten(); let mins = 0;",
    "  while (queue.length && fresh > 0) {",
    "    for (let i = queue.length; i > 0; i--) {",
    "      const [r, c] = queue.shift();",
    "      rot4Neighbors(r, c);",
    "    } mins++;",
    "  }",
    "  return fresh === 0 ? mins : -1;",
    "}",
  ],
  inputFields: [{ key: "grid", label: "Crate rows (0/1/2)", placeholder: "2,1,1,0; 1,1,0,1; 0,1,1,1", helperText: "0 empty, 1 fresh, 2 rotten." }],
  defaultRawInput: { grid: "2,1,1,0; 1,1,0,1; 0,1,1,1" },
  presetInputs: [
    { label: "All rot", raw: { grid: "2,1,1,0; 1,1,0,1; 0,1,1,1" } },
    { label: "Isolated (-1)", raw: { grid: "2,1,0; 0,0,0; 0,0,1" } },
  ],
  buildTraceFromRaw: (raw) => {
    const rows = raw.grid.split(";").map((s) => s.trim()).filter(Boolean);
    if (!rows.length || rows.length > 4) return { ok: false, error: "Provide 1–4 rows separated by semicolons." };
    const mat: number[][] = [];
    let w = -1;
    for (const r of rows) {
      const p = parseIntegerList(r, { minLen: 1, maxLen: 5 });
      if (!p.ok) return p;
      if (p.values.some((v) => v < 0 || v > 2)) return { ok: false, error: "Use only 0, 1, or 2." };
      if (w === -1) w = p.values.length;
      else if (p.values.length !== w) return { ok: false, error: "All rows must match length." };
      mat.push(p.values);
    }
    return { ok: true, trace: traceRottingOranges(mat) };
  },
};

// ---------------------------------------------------------------------------
// 5. Stock Buy & Sell (Animated Price Chart + Synced Profit Table)
// ---------------------------------------------------------------------------
export function stockOracle(prices: number[]): number {
  let minP = Infinity, best = 0;
  for (const p of prices) {
    minP = Math.min(minP, p);
    best = Math.max(best, p - minP);
  }
  return best;
}

export function traceStockBuySell(prices: number[]): LessonTraceResult<StoryDualState> {
  const snapshots: Snapshot<StoryDualState>[] = [];
  const profitArr: (number | null)[] = new Array(prices.length).fill(null);
  let minP = prices[0] ?? 0, buyDay = 0, bestBuy = 0, bestSell = 0, bestProfit = 0;

  const push = (
    stage: Snapshot<StoryDualState>["stage"],
    eventType: string,
    codeLine: number,
    day: number,
    narration: Snapshot<StoryDualState>["narration"],
    result?: unknown
  ) => {
    const companion: DpTableState = {
      kind: "dp-table",
      title: "Potential Profit If Selling on Day i",
      cells: profitArr.map((v, i) => ({
        index: i,
        label: `d${i}`,
        value: v === null ? "—" : `$${v}`,
        state: i === day ? "active" : i === bestSell && bestProfit > 0 ? "computed" : v !== null ? "dependency" : "empty",
      })),
      activeIndex: day,
      dependencyIndices: [bestBuy],
      formula: "profit = price[day] - minPriceSoFar",
    };
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "story-dual",
        sceneTitle: "Price Curve & Best Buy/Sell Window",
        scene: {
          type: "stock-chart",
          prices: [...prices],
          day,
          buyDay,
          bestBuyDay: bestBuy,
          bestSellDay: bestSell,
          maxProfit: bestProfit,
        },
        companion,
      },
      counters: { minPrice: minP, maxProfit: bestProfit, day },
      variables: { price: prices[day], buyDay, bestProfit },
      narration,
      result,
    });
  };

  profitArr[0] = 0;
  push("setup", "INIT", 2, 0, makeNarration(`Day 0 price is $${prices[0]}.`, "Track the cheapest buying day seen so far and compare today's sale profit.", "Scan day 1."));

  for (let d = 1; d < prices.length; d++) {
    if (prices[d] < minP) {
      minP = prices[d];
      buyDay = d;
    }
    const gain = prices[d] - minP;
    profitArr[d] = gain;
    if (gain > bestProfit) {
      bestProfit = gain;
      bestBuy = buyDay;
      bestSell = d;
    }
    push("execute", gain === bestProfit && gain > 0 ? "NEW_BEST" : "SCAN", gain === bestProfit && gain > 0 ? 5 : 4, d, makeNarration(`Day ${d} ($${prices[d]}): selling vs cheapest buy $${minP} (day ${buyDay}) gives $${gain}.`, gain === bestProfit && gain > 0 ? `Updated max profit to $${bestProfit}!` : `Keeping best profit $${bestProfit}.`, d + 1 < prices.length ? `Advance to day ${d + 1}.` : "Return best profit."));
  }

  push("result", "DONE", 7, prices.length - 1, makeNarration(`Best trade: buy day ${bestBuy} ($${prices[bestBuy]}), sell day ${bestSell} ($${prices[bestSell]}) -> profit $${bestProfit}.`, "Single O(n) pass finds optimal buy-before-sell pair.", "Try a strictly falling chart.", `Done: max profit = $${bestProfit}.`), bestProfit);
  return { snapshots, outputSummary: `maxProfit = $${bestProfit}`, finalResult: bestProfit };
}

export const stockChartLesson: LessonDefinition<{ prices: string }, StoryDualState> = {
  id: "stock-buy-sell",
  sectionSlug: "arrays",
  sectionName: "Arrays",
  title: "Stock Buy & Sell (Price Curve)",
  pattern: "Dual Price Chart + Running Min Scan",
  visualType: "array",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(1)",
  tagline: "Watch the moving day cursor lock onto the lowest valley and tallest future peak.",
  problemStatement: "Given daily stock prices, choose one day to buy and a later day to sell to maximize profit.",
  constraints: ["2 <= days <= 10"],
  intuition: "Every day d asks: if I sell today, the best buy day before me is the running minimum.",
  bruteForce: { title: "All Buy/Sell Pairs", summary: "Compare every pair i < j.", timeComplexity: "O(n²)", spaceComplexity: "O(1)" },
  optimal: { title: "Single Pass Min-Price", summary: "Update minPrice and maxProfit together.", timeComplexity: "O(n)", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(1)" },
  tradeOffs: ["Multi-transaction variants (II/III/IV/Cooldown/Fee) extend this to hold/flat DP states."],
  edgeCases: ["Monotonically falling prices (profit = 0)", "Peak before valley"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function maxProfit(prices) {",
    "  let minP = Infinity, best = 0;",
    "  for (const p of prices) {",
    "    minP = Math.min(minP, p);",
    "    best = Math.max(best, p - minP);",
    "  }",
    "  return best;",
    "}",
  ],
  inputFields: [{ key: "prices", label: "Daily prices", placeholder: "7, 1, 5, 3, 6, 4, 8, 2", helperText: "2–10 non-negative integers." }],
  defaultRawInput: { prices: "7, 1, 5, 3, 6, 4, 8, 2" },
  presetInputs: [
    { label: "Buy 1, Sell 8", raw: { prices: "7, 1, 5, 3, 6, 4, 8, 2" } },
    { label: "Falling (0)", raw: { prices: "9, 7, 6, 4, 2" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.prices, { minLen: 2, maxLen: 10 });
    if (!p.ok) return p;
    if (p.values.some((v) => v < 0)) return { ok: false, error: "Prices must be >= 0." };
    return { ok: true, trace: traceStockBuySell(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 6. N-Queens (Animated Chessboard + Synced Placement Matrix)
// ---------------------------------------------------------------------------
export function nQueensOracle(n: number): number {
  let count = 0;
  const cols = new Set<number>(), d1 = new Set<number>(), d2 = new Set<number>();
  const dfs = (r: number) => {
    if (r === n) { count++; return; }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
      cols.add(c); d1.add(r - c); d2.add(r + c);
      dfs(r + 1);
      cols.delete(c); d1.delete(r - c); d2.delete(r + c);
    }
  };
  dfs(0);
  return count;
}

export function traceNQueens(nRaw = 4): LessonTraceResult<StoryDualState> {
  const n = Math.max(4, Math.min(5, nRaw));
  const queens = new Array(n).fill(-1);
  const cols = new Set<number>(), d1 = new Set<number>(), d2 = new Set<number>();
  const snapshots: Snapshot<StoryDualState>[] = [];
  let solutions = 0;
  let captured = false;
  let firstBoard: number[] = [];

  const push = (
    stage: Snapshot<StoryDualState>["stage"],
    eventType: string,
    codeLine: number,
    tryRow: number | null,
    tryCol: number | null,
    conflict: boolean,
    narration: Snapshot<StoryDualState>["narration"],
    result?: unknown
  ) => {
    if (snapshots.length > 65 && stage !== "result") return; // Keep step count snappy & readable
    const companion: MatrixState = {
      kind: "matrix",
      rows: n,
      cols: n,
      values: Array.from({ length: n }, (_, r) =>
        Array.from({ length: n }, (_, c) => (queens[r] === c ? "Q" : tryRow === r && tryCol === c ? "?" : "·"))
      ),
      activeCell: tryRow !== null && tryCol !== null ? [tryRow, tryCol] : null,
      visitedCells: queens.map((c, r) => (c >= 0 ? ([r, c] as [number, number]) : null)).filter((x): x is [number, number] => x !== null),
      highlightCells: conflict && tryRow !== null && tryCol !== null ? [[tryRow, tryCol]] : [],
      label: "Board State Matrix (Q = placed)",
    };
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "story-dual",
        sceneTitle: `${n}-Queens Chessboard & Backtracking`,
        scene: {
          type: "n-queens",
          size: n,
          queens: [...queens],
          tryRow,
          tryCol,
          conflict,
          solutions,
        },
        companion,
      },
      counters: { solutions, row: tryRow ?? 0 },
      variables: { n, solutions, conflict },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, 0, 0, false, makeNarration(`Initialized empty ${n}×${n} chessboard.`, "Place one queen per row with no shared column or diagonal.", "Start at row 0."));

  const dfs = (r: number) => {
    if (r === n) {
      solutions++;
      if (!captured) {
        captured = true;
        firstBoard = [...queens];
      }
      push("execute", "SOLUTION", 3, null, null, false, makeNarration(`Found valid solution #${solutions}!`, "All queens sit safely with zero shared rows, columns, or diagonals.", "Backtrack to search for more solutions."));
      return;
    }
    for (let c = 0; c < n; c++) {
      const bad = cols.has(c) || d1.has(r - c) || d2.has(r + c);
      if (bad) {
        push("execute", "CONFLICT", 5, r, c, true, makeNarration(`Conflict at (${r},${c}) — queen attacked along column or diagonal.`, "Pruning unsafe square immediately avoids dead-end recursion.", "Try next column."));
        continue;
      }
      queens[r] = c; cols.add(c); d1.add(r - c); d2.add(r + c);
      push("execute", "PLACE", 6, r, c, false, makeNarration(`Placed queen at (${r},${c}).`, "Column and both diagonals are safe.", `Recurse to row ${r + 1}.`));
      dfs(r + 1);
      queens[r] = -1; cols.delete(c); d1.delete(r - c); d2.delete(r + c);
    }
  };

  dfs(0);
  if (firstBoard.length) {
    for (let i = 0; i < n; i++) queens[i] = firstBoard[i];
  }
  push("result", "DONE", 8, null, null, false, makeNarration(`Search complete: ${solutions} total valid placement${solutions === 1 ? "" : "s"} for ${n}-Queens.`, "Backtracking with hash sets checks attack safety in O(1).", "Try n = 5 to see 10 solutions.", `Done: ${solutions} solutions.`), solutions);
  return { snapshots, outputSummary: `${solutions} solutions`, finalResult: solutions };
}

export const nQueensLesson: LessonDefinition<{ size: string }, StoryDualState> = {
  id: "n-queens",
  sectionSlug: "recursion",
  sectionName: "Recursion",
  title: "N-Queens (Chessboard Backtracking)",
  pattern: "Dual Chessboard + Backtracking Matrix",
  visualType: "matrix",
  status: "implemented",
  difficulty: "Hard",
  timeSummary: "O(n!)",
  spaceSummary: "O(n)",
  tagline: "Watch queens test squares, hit diagonal attacks, and backtrack across a real chessboard.",
  problemStatement: "Count all ways to place N queens on an N×N chessboard so no two queens attack each other.",
  constraints: ["N = 4 or 5"],
  intuition: "Track occupied columns and diagonals (r-c, r+c) in sets for O(1) conflict pruning.",
  bruteForce: { title: "All N^N Boards", summary: "Validate full board at end.", timeComplexity: "O(n^n)", spaceComplexity: "O(n²)" },
  optimal: { title: "Row Backtracking + Sets", summary: "Prune attacked squares immediately.", timeComplexity: "O(n!)", spaceComplexity: "O(n)" },
  complexity: { bestTime: "O(n!)", averageTime: "O(n!)", worstTime: "O(n!)", space: "O(n)" },
  tradeOffs: ["Bitmasks make safety checks even faster than hash sets for larger N."],
  edgeCases: ["N = 4 (2 solutions)", "N = 5 (10 solutions)"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function solveNQueens(n) {",
    "  function dfs(r) {",
    "    if (r === n) return count++;",
    "    for (let c = 0; c < n; c++) {",
    "      if (conflict(r, c)) continue;",
    "      place(r, c); dfs(r + 1); remove(r, c);",
    "    }",
    "  } dfs(0); return count;",
    "}",
  ],
  inputFields: [{ key: "size", label: "Board size N (4–5)", placeholder: "4", helperText: "4 or 5." }],
  defaultRawInput: { size: "4" },
  presetInputs: [{ label: "4×4 (2)", raw: { size: "4" } }, { label: "5×5 (10)", raw: { size: "5" } }],
  buildTraceFromRaw: (raw) => {
    const n = clampInt(raw.size, 4, 5, "Board size");
    if (!n.ok) return n;
    return { ok: true, trace: traceNQueens(n.value) };
  },
};

// ---------------------------------------------------------------------------
// 7. Asteroid Collision (Animated Space Lane + Synced Survivor Stack)
// ---------------------------------------------------------------------------
export function asteroidOracle(asteroids: number[]): number[] {
  const st: number[] = [];
  for (const a of asteroids) {
    let alive = true;
    while (alive && st.length && st[st.length - 1] > 0 && a < 0) {
      const top = st[st.length - 1];
      if (top < -a) st.pop();
      else if (top === -a) { st.pop(); alive = false; }
      else alive = false;
    }
    if (alive) st.push(a);
  }
  return st;
}

export function traceAsteroids(asteroids: number[]): LessonTraceResult<StoryDualState> {
  const st: number[] = [];
  const snapshots: Snapshot<StoryDualState>[] = [];
  let explosions = 0;

  const push = (
    stage: Snapshot<StoryDualState>["stage"],
    eventType: string,
    codeLine: number,
    activeIndex: number | null,
    collided: number | null,
    label: string,
    narration: Snapshot<StoryDualState>["narration"],
    result?: unknown
  ) => {
    const companion: StackState = {
      kind: "stack",
      inputTokens: asteroids.map((a) => (a > 0 ? `+${a}` : String(a))),
      activeTokenIndex: activeIndex,
      matchedIndices: [],
      mismatchIndex: collided !== null ? activeIndex : null,
      stack: st.map((v, i) => ({ id: `as-${i}-${v}`, value: v > 0 ? `+${v}` : String(v), state: i === st.length - 1 ? "pushing" : "default" })),
      statusLabel: label,
    };
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "story-dual",
        sceneTitle: "Asteroid Belt & Direction Collisions",
        scene: {
          type: "asteroids",
          incoming: [...asteroids],
          activeIndex,
          survivors: [...st],
          collidedValue: collided,
        },
        companion,
      },
      counters: { survivors: st.length, explosions },
      variables: { active: activeIndex !== null ? asteroids[activeIndex] : "—", stackTop: st[st.length - 1] ?? "none" },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, null, null, "Positive moves → · Negative moves ←", makeNarration(`Loaded ${asteroids.length} asteroids.`, "Collisions only happen when a right-moving (+) asteroid meets a left-moving (-) one.", "Launch first asteroid."));

  for (let i = 0; i < asteroids.length; i++) {
    const a = asteroids[i];
    let alive = true;
    while (alive && st.length && st[st.length - 1] > 0 && a < 0) {
      const top = st[st.length - 1];
      explosions++;
      if (top < -a) {
        st.pop();
        push("execute", "DESTROY_TOP", 5, i, top, `${top} shattered by ${a}`, makeNarration(`Collision! Left-moving ${a} destroyed smaller +${top}.`, `|${a}| > ${top}, so ${a} keeps flying left.`, "Check next asteroid on stack."));
      } else if (top === -a) {
        st.pop();
        alive = false;
        push("execute", "MUTUAL", 6, i, top, `Both +${top} and ${a} exploded`, makeNarration(`Equal-size collision! Both +${top} and ${a} shattered.`, "Identical magnitudes annihilate each other.", "Advance to next asteroid."));
      } else {
        alive = false;
        push("execute", "DESTROY_INCOMING", 7, i, a, `${a} shattered against +${top}`, makeNarration(`Collision! Incoming ${a} shattered against larger +${top}.`, `|${a}| < ${top}, so +${top} survives.`, "Advance to next asteroid."));
      }
    }
    if (alive) {
      st.push(a);
      push("execute", "SURVIVE", 8, i, null, `Survived: ${a > 0 ? `+${a}` : a}`, makeNarration(`Asteroid ${a > 0 ? `+${a} →` : `${a} ←`} added to survivors.`, "No opposing asteroid ahead could destroy it.", i + 1 < asteroids.length ? "Inspect next asteroid." : "Finish simulation."));
    }
  }

  push("result", "DONE", 9, null, null, `Survivors: [${st.join(", ")}]`, makeNarration(`Surviving asteroids: [${st.join(", ") || "none"}].`, "Each asteroid enters and leaves the stack at most once (O(n)).", "Try equal opposing pairs like 8, -8.", `Done: ${st.length} survivors.`), st);
  return { snapshots, outputSummary: `[${st.join(", ")}]`, finalResult: st };
}

export const asteroidCollisionLesson: LessonDefinition<{ asteroids: string }, StoryDualState> = {
  id: "asteroid-collision",
  sectionSlug: "stack-queue",
  sectionName: "Stack/Queue",
  title: "Asteroid Collision (Stack Simulation)",
  pattern: "Dual Space Lane + Collision Stack",
  visualType: "stack",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Watch opposing asteroids collide mid-flight while the synced survivor stack resolves chain reactions.",
  problemStatement: "Positive values move right, negative move left at equal speed. When two collide, the smaller explodes (or both if equal). Return surviving asteroids.",
  constraints: ["1 <= n <= 10", "Non-zero integers"],
  intuition: "Only a stack top > 0 followed by an incoming < 0 causes a collision.",
  bruteForce: { title: "Repeated Array Passes", summary: "Remove adjacent collisions until stable.", timeComplexity: "O(n²)", spaceComplexity: "O(1)" },
  optimal: { title: "Stack Simulation", summary: "Resolve chain collisions in one pass.", timeComplexity: "O(n)", spaceComplexity: "O(n)" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(n)" },
  tradeOffs: ["Handles multi-asteroid chain explosions in amortized O(n)."],
  edgeCases: ["All moving left/right", "Mutual annihilation [8, -8]", "Giant incoming asteroid clearing the stack"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function asteroidCollision(arr) {",
    "  const st = [];",
    "  for (const a of arr) {",
    "    let alive = true;",
    "    while (alive && st.length && st.at(-1) > 0 && a < 0) {",
    "      if (st.at(-1) < -a) st.pop();",
    "      else if (st.at(-1) === -a) { st.pop(); alive = false; }",
    "      else alive = false;",
    "    } if (alive) st.push(a);",
    "  } return st;",
    "}",
  ],
  inputFields: [{ key: "asteroids", label: "Asteroids (non-zero)", placeholder: "5, 10, -5, 8, -12, 3", helperText: "1–10 non-zero integers." }],
  defaultRawInput: { asteroids: "5, 10, -5, 8, -12, 3" },
  presetInputs: [
    { label: "Chain crash", raw: { asteroids: "5, 10, -5, 8, -12, 3" } },
    { label: "Mutual wipe", raw: { asteroids: "8, -8, 4, -4" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.asteroids, { minLen: 1, maxLen: 10 });
    if (!p.ok) return p;
    if (p.values.some((v) => v === 0)) return { ok: false, error: "Asteroid sizes must be non-zero (+ right, - left)." };
    return { ok: true, trace: traceAsteroids(p.values) };
  },
};
