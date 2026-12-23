import { deepClone } from "../clone.ts";
import { dpStairsDone, dpStairsFill, dpStairsInit } from "../narration.ts";
import type {
  DpCellState,
  DpTableState,
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
} from "../types.ts";

export interface ClimbingStairsInput {
  n: string;
}

const CODE_LINES = [
  "function climbStairs(n) {",
  "  const dp = new Array(n + 1).fill(0);",
  "  dp[0] = 1;",
  "  if (n >= 1) dp[1] = 1;",
  "  for (let i = 2; i <= n; i++) {",
  "    dp[i] = dp[i - 1] + dp[i - 2];",
  "  }",
  "  return dp[n];",
  "}",
];

/** Independent O(1)-space Fibonacci oracle for Climbing Stairs. */
export function climbStairsOracle(n: number): number {
  if (n <= 1) return 1;
  let a = 1;
  let b = 1;
  for (let i = 2; i <= n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return b;
}

export function traceClimbingStairs(n: number): LessonTraceResult<DpTableState> {
  const cells: DpCellState[] = Array.from({ length: n + 1 }, (_, i) => ({
    index: i,
    label: `dp[${i}]`,
    value: i === 0 || i === 1 ? 1 : null,
    state: i === 0 || i === 1 ? "computed" : "empty",
  }));

  let additions = 0;
  const snapshots: Snapshot<DpTableState>[] = [];

  const record = (
    stage: Snapshot<DpTableState>["stage"],
    eventType: string,
    codeLine: number,
    activeIndex: number | null,
    dependencyIndices: number[],
    formula: string,
    vars: Record<string, string | number | boolean | null>,
    narration: Snapshot<DpTableState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "dp-table",
        title: `Tabulation Table (n = ${n})`,
        cells: deepClone(cells),
        activeIndex,
        dependencyIndices: [...dependencyIndices],
        formula,
      },
      counters: {
        additions,
        filled: cells.filter((c) => c.value !== null).length,
        totalStates: n + 1,
      },
      variables: deepClone(vars),
      narration,
      result,
    });
  };

  record(
    "setup",
    "INIT",
    3,
    n >= 1 ? 1 : 0,
    [],
    "dp[i] = dp[i-1] + dp[i-2]",
    { n, "dp[0]": 1, "dp[1]": n >= 1 ? 1 : "n/a" },
    dpStairsInit(n)
  );

  for (let i = 2; i <= n; i++) {
    const prev1 = Number(cells[i - 1].value);
    const prev2 = Number(cells[i - 2].value);
    const sum = prev1 + prev2;
    additions++;
    cells[i].value = sum;
    cells[i].state = "active";

    record(
      "execute",
      "FILL_STATE",
      6,
      i,
      [i - 1, i - 2],
      `dp[${i}] = ${prev1} + ${prev2} = ${sum}`,
      { i, "dp[i-1]": prev1, "dp[i-2]": prev2, "dp[i]": sum },
      dpStairsFill(i, prev1, prev2, sum)
    );

    cells[i].state = "computed";
  }

  const answer = Number(cells[n].value);
  record(
    "result",
    "COMPLETE",
    8,
    n,
    [],
    `Answer: dp[${n}] = ${answer}`,
    { n, answer },
    dpStairsDone(n, answer),
    answer
  );

  return { snapshots, outputSummary: `${answer} ways`, finalResult: answer };
}

export const climbingStairsLesson: LessonDefinition<ClimbingStairsInput, DpTableState> = {
  id: "dp-climbing-stairs",
  sectionSlug: "dp",
  sectionName: "DP",
  title: "Climbing Stairs (DP)",
  pattern: "1D Bottom-Up Tabulation",
  visualType: "dp-table",
  status: "tested",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Turn overlapping recursion into a linear DP table where each cell reads the previous two.",
  problemStatement:
    "You are climbing a staircase of n steps. Each time you can climb either 1 or 2 steps. Return the number of distinct ways to reach the top.",
  constraints: ["0 <= n <= 15 (keeps DP table readable on one screen)"],
  intuition:
    "To arrive at step i, your last move had to be a 1-step from i-1 or a 2-step from i-2. So ways(i) = ways(i-1) + ways(i-2).",
  bruteForce: {
    title: "Plain Recursion",
    summary: "Branch into f(n-1) + f(n-2) without caching, recomputing identical subproblems.",
    timeComplexity: "O(2^n)",
    spaceComplexity: "O(n) stack",
  },
  optimal: {
    title: "Bottom-Up DP Tabulation",
    summary: "Fill dp[0..n] iteratively from base cases so each state is computed once.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n) table (O(1) with two rolling variables)",
  },
  complexity: {
    bestTime: "O(n)",
    averageTime: "O(n)",
    worstTime: "O(n)",
    space: "O(n) shown (reducible to O(1))",
  },
  tradeOffs: [
    "Explicit table clearly reveals dependency arrows and base cases for learning.",
    "In production, keeping only prev1 and prev2 cuts space to O(1).",
  ],
  edgeCases: [
    "n = 0 returns 1 (the empty sequence of steps).",
    "n = 1 returns 1 (single 1-step).",
    "n = 2 returns 2 ({1+1} or {2}).",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    { key: "n", label: "Number of stairs (n)", placeholder: "7", helperText: "Integer from 0 to 15." },
  ],
  defaultRawInput: { n: "7" },
  presetInputs: [
    { label: "n = 7", raw: { n: "7" } },
    { label: "n = 4", raw: { n: "4" } },
    { label: "n = 10", raw: { n: "10" } },
    { label: "n = 1 (Base)", raw: { n: "1" } },
  ],
  buildTraceFromRaw(raw) {
    const token = raw.n.trim();
    if (!/^\d+$/.test(token)) return { ok: false, error: "Enter a non-negative integer between 0 and 15." };
    const n = Number(token);
    if (n > 15) return { ok: false, error: "Keep n <= 15 so every DP cell stays clear." };
    return { ok: true, trace: traceClimbingStairs(n) };
  },
};
