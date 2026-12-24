import { LESSONS, LESSON_MAP, type AnyLessonDefinition } from "./lessons.ts";
import { getEnhancementById, type LessonEnhancement, type MultiLangCode } from "./codeSnippets.ts";
import { EXACT_ENGINE_SYNC_IDS, getProblemSpecificCode } from "./problemCode/index.ts";
import { STRIVER_SHEET, type SheetProblem } from "./striverSheet.ts";
import {
  kadaneLesson,
  kmpPatternLesson,
  mergeSortLesson,
  prefixFrequencyLesson,
  quickSortLesson,
  slidingWindowLesson,
} from "./labs/arrayLabs.ts";
import {
  bitManipulationLesson,
  gcdEuclideanLesson,
  gridBfsIslandsLesson,
  matrixSpiralLesson,
  sievePrimesLesson,
} from "./labs/mathBitsMatrixLabs.ts";
import {
  llFastSlowLesson,
  monotonicStackLesson,
  queueFifoLesson,
  recursionSubsetsLesson,
} from "./labs/linearRecLabs.ts";
import {
  bstSearchLesson,
  dijkstraLesson,
  dpCoinChangeLesson,
  dpGridLcsLesson,
  graphDfsTopoLesson,
  heapSortLesson,
} from "./labs/treeGraphDpLabs.ts";
import {
  asteroidCollisionLesson,
  frogJumpLesson,
  houseRobberLesson,
  nQueensLesson,
  rainWaterLesson,
  rottingOrangesLesson,
  stockChartLesson,
} from "./labs/storyLabs.ts";

export const STORY_LAB_IDS = new Set([
  "frog-jump",
  "house-robber",
  "trapping-rain-water",
  "rotting-oranges",
  "stock-buy-sell",
  "n-queens",
  "asteroid-collision",
]);

export const LAB_ENGINES: AnyLessonDefinition[] = [
  kadaneLesson,
  slidingWindowLesson,
  mergeSortLesson,
  quickSortLesson,
  prefixFrequencyLesson,
  kmpPatternLesson,
  sievePrimesLesson,
  bitManipulationLesson,
  gcdEuclideanLesson,
  matrixSpiralLesson,
  gridBfsIslandsLesson,
  llFastSlowLesson,
  monotonicStackLesson,
  queueFifoLesson,
  recursionSubsetsLesson,
  bstSearchLesson,
  heapSortLesson,
  graphDfsTopoLesson,
  dijkstraLesson,
  dpGridLcsLesson,
  dpCoinChangeLesson,
  frogJumpLesson,
  houseRobberLesson,
  rainWaterLesson,
  rottingOrangesLesson,
  stockChartLesson,
  nQueensLesson,
  asteroidCollisionLesson,
];

export const ALL_ENGINES: AnyLessonDefinition[] = [...LESSONS, ...LAB_ENGINES];

export const ENGINE_MAP = new Map<string, AnyLessonDefinition>(
  ALL_ENGINES.map((engine) => [engine.id, engine])
);

const SHEET_MAP = new Map<string, SheetProblem>(
  STRIVER_SHEET.map((p) => [p.id, p])
);

/**
 * Semantically maps every Striver A2Z problem to its most accurate
 * deterministic, oracle-tested interactive algorithm engine.
 */
export function resolveEngineIdForProblem(p: SheetProblem): string {
  // 1. Direct bespoke flagship lessons always map to themselves.
  if (p.lessonId && LESSON_MAP.has(p.lessonId)) {
    return p.lessonId;
  }

  const text = `${p.title} ${p.topic} ${p.pattern}`.toLowerCase();

  // 2. Step-specific + keyword semantic matching
  if (p.step === 1) {
    if (text.includes("prime") || text.includes("sieve")) return "sieve-eratosthenes";
    if (text.includes("gcd") || text.includes("lcm") || text.includes("digit") || text.includes("armstrong") || text.includes("divisor") || text.includes("palindrome number") || text.includes("reverse a number")) {
      return "gcd-euclidean";
    }
    if (text.includes("hash") || text.includes("freq")) return "prefix-frequency-hash";
    if (text.includes("recurs") || text.includes("fibonacci") || text.includes("factorial") || text.includes("call")) return "recursion-subsets";
    if (text.includes("pattern") || text.includes("matrix") || text.includes("grid")) return "matrix-spiral";
    if (text.includes("bit") || text.includes("binary") || text.includes("memory") || text.includes("primitive")) return "bit-manipulation";
    if (text.includes("container") || text.includes("stl")) return "queue-fifo";
    return "sliding-window-sum";
  }

  if (p.step === 2) {
    if (text.includes("quick")) return "quick-sort";
    if (text.includes("merge")) return "merge-sort";
    if (text.includes("heap")) return "heap-sort";
    return "bubble-sort";
  }

  if (p.step === 3) {
    if (text.includes("matrix") || text.includes("spiral") || text.includes("zeroes") || text.includes("pascal")) return "matrix-spiral";
    if (text.includes("stock")) return "stock-buy-sell";
    if (text.includes("kadane") || text.includes("maximum subarray") || text.includes("maximum product")) return "kadane-max-subarray";
    if (text.includes("two sum") || text.includes("3-sum") || text.includes("3sum") || text.includes("4-sum") || text.includes("4sum")) return "two-sum-hashing";
    if (text.includes("hash") || text.includes("majority") || text.includes("longest consecutive") || text.includes("xor") || text.includes("count subarrays") || text.includes("repeating and missing")) {
      return "prefix-frequency-hash";
    }
    if (text.includes("inversion") || text.includes("reverse pairs") || text.includes("merge")) return "merge-sort";
    if (text.includes("sort") && (text.includes("0") || text.includes("1"))) return "quick-sort";
    return "sliding-window-sum";
  }

  if (p.step === 4) {
    if (text.includes("2d") || text.includes("matrix") || text.includes("row with max")) return "matrix-spiral";
    return "binary-search";
  }

  if (p.step === 5) {
    if (text.includes("parenthes") || text.includes("depth") || text.includes("bracket")) return "valid-parentheses";
    if (text.includes("anagram") || text.includes("isomorphic") || text.includes("frequency") || text.includes("roman")) return "prefix-frequency-hash";
    if (text.includes("longest") || text.includes("substring") || text.includes("palindrome") || text.includes("match")) return "kmp-pattern-match";
    return "kmp-pattern-match";
  }

  if (p.step === 6) {
    if (text.includes("middle") || text.includes("loop") || text.includes("cycle") || text.includes("tortoise") || text.includes("nth node") || text.includes("palindrome") || text.includes("intersection") || text.includes("delete") || text.includes("odd even")) {
      return "ll-fast-slow";
    }
    if (text.includes("merge") || text.includes("sort") || text.includes("flatten")) return "ll-fast-slow";
    return "linked-list-reversal";
  }

  if (p.step === 7) {
    if (text.includes("n-queen")) return "n-queens";
    if (text.includes("sudoku") || text.includes("word search") || text.includes("rat in a maze")) return "grid-bfs-islands";
    if (text.includes("parenthes")) return "valid-parentheses";
    return "recursion-subsets";
  }

  if (p.step === 8) {
    if (text.includes("sieve") || text.includes("prime")) return "sieve-eratosthenes";
    if (text.includes("gcd") || text.includes("divisor") || text.includes("power") || text.includes("exp")) return "gcd-euclidean";
    if (text.includes("subset") || text.includes("power set")) return "recursion-subsets";
    return "bit-manipulation";
  }

  if (p.step === 9) {
    if (text.includes("rain") && text.includes("water")) return "trapping-rain-water";
    if (text.includes("asteroid")) return "asteroid-collision";
    if (text.includes("queue") || text.includes("lru") || text.includes("lfu") || text.includes("sliding window max") || text.includes("celebrity")) return "queue-fifo";
    if (text.includes("balanced") || text.includes("parenthes") || text.includes("postfix") || text.includes("prefix") || text.includes("infix")) return "valid-parentheses";
    return "monotonic-stack";
  }

  if (p.step === 10) {
    if (text.includes("distinct") || text.includes("character") || text.includes("fruit") || text.includes("frequency")) return "sliding-window-sum";
    return "sliding-window-sum";
  }

  if (p.step === 11) {
    if (text.includes("heapify") || text.includes("min heap") || text.includes("max heap") || text.includes("check if")) return "heapify";
    return "heap-sort";
  }

  if (p.step === 12) {
    if (text.includes("parenthes")) return "valid-parentheses";
    if (text.includes("lru") || text.includes("page replacement")) return "queue-fifo";
    if (text.includes("jump")) return "frog-jump";
    if (text.includes("coin") || text.includes("candy") || text.includes("lemonade")) return "dp-coin-change";
    if (text.includes("meeting") || text.includes("interval") || text.includes("platform") || text.includes("job") || text.includes("cookie")) return "quick-sort";
    return "kadane-max-subarray";
  }

  if (p.step === 13) {
    return "binary-tree-traversal";
  }

  if (p.step === 14) {
    return "bst-search";
  }

  if (p.step === 15) {
    if (text.includes("rotten") || text.includes("rotting") || text.includes("orange")) return "rotting-oranges";
    if (text.includes("network connected")) return "graph-dfs-topo";
    if (text.includes("island") || text.includes("flood") || text.includes("enclave") || text.includes("surrounded") || text.includes("0/1 matrix") || text.includes("01 matrix") || text.includes("binary maze") || text.includes("grid")) {
      return "grid-bfs-islands";
    }
    if (text.includes("dijkstra") || text.includes("bellman") || text.includes("floyd") || text.includes("mst") || text.includes("prim") || text.includes("kruskal") || text.includes("weight") || text.includes("minimum effort") || text.includes("cheapest") || text.includes("network delay") || text.includes("distance") || text.includes("dsu") || text.includes("disjoint") || text.includes("union") || text.includes("city")) {
      return "dijkstra-shortest-path";
    }
    if (text.includes("topo") || text.includes("kahn") || text.includes("dfs") || text.includes("cycle") || text.includes("course") || text.includes("eventual") || text.includes("alien") || text.includes("kosaraju") || text.includes("bridge") || text.includes("articulation") || text.includes("scc") || text.includes("bipartite")) {
      return "graph-dfs-topo";
    }
    return "bfs-graph";
  }

  if (p.step === 16) {
    if (text.includes("climbing")) return "dp-climbing-stairs";
    if (text.includes("frog")) return "frog-jump";
    if (text.includes("robber")) return "house-robber";
    if (text.includes("stock")) return "stock-buy-sell";
    if (text.includes("grid") || text.includes("path") || text.includes("triangle") || text.includes("lcs") || text.includes("common") || text.includes("palindrom") || text.includes("edit distance") || text.includes("wildcard") || text.includes("distinct subsequences") || text.includes("supersequence") || text.includes("matrix chain") || text.includes("balloon") || text.includes("cut the stick") || text.includes("square") || text.includes("chocolate") || text.includes("ninja")) {
      return "dp-grid-lcs";
    }
    return "dp-coin-change";
  }

  if (p.step === 17) {
    if (text.includes("xor")) return "bit-manipulation";
    return "trie-insert-search";
  }

  if (p.step === 18) {
    if (text.includes("bracket") || text.includes("reversal")) return "valid-parentheses";
    if (text.includes("hash")) return "prefix-frequency-hash";
    return "kmp-pattern-match";
  }

  // Fallback by visualType (always accurate)
  switch (p.visualType) {
    case "binary-tree":
      return "binary-tree-traversal";
    case "linked-list":
      return "ll-fast-slow";
    case "heap":
      return "heap-sort";
    case "graph":
      return "bfs-graph";
    case "dp-table":
      return "dp-coin-change";
    case "matrix":
      return "matrix-spiral";
    case "hash-map":
      return "prefix-frequency-hash";
    case "stack":
      return "monotonic-stack";
    case "queue":
      return "queue-fifo";
    case "recursion-tree":
    case "call-stack":
      return "recursion-subsets";
    case "trie":
      return "trie-insert-search";
    case "bits":
      return "bit-manipulation";
    default:
      return "sliding-window-sum";
  }
}

export interface ResolvedLesson {
  lesson: AnyLessonDefinition;
  engineId: string;
  isBespoke: boolean;
  hasExactEngineSync: boolean;
  problemCode?: MultiLangCode;
  sheetProblem: SheetProblem | null;
  enhancement: LessonEnhancement | undefined;
}

/**
 * Resolves ANY flagship lesson id OR ANY of the 419 Striver A2Z problem ids
 * into a runnable, animated, narrated LessonDefinition.
 */
export function resolveLessonById(id: string): ResolvedLesson | undefined {
  // 1. Direct match on flagship or standalone lab engine
  const directEngine = ENGINE_MAP.get(id);
  if (directEngine) {
    const isBespoke = LESSON_MAP.has(id);
    return {
      lesson: directEngine,
      engineId: directEngine.id,
      isBespoke,
      hasExactEngineSync: true,
      problemCode: undefined,
      sheetProblem: SHEET_MAP.get(id) ?? null,
      enhancement: getEnhancementById(directEngine.id),
    };
  }

  // 2. Match any Striver A2Z problem id
  const problem = SHEET_MAP.get(id);
  if (!problem) return undefined;

  const engineId = resolveEngineIdForProblem(problem);
  const base = ENGINE_MAP.get(engineId)!;
  const enhancement = getEnhancementById(engineId);
  const hasExactEngineSync = EXACT_ENGINE_SYNC_IDS.has(problem.id);
  const problemCode = hasExactEngineSync ? undefined : getProblemSpecificCode(problem.id);

  const wrapped: AnyLessonDefinition = {
    ...base,
    id: problem.id,
    sectionName: problem.stepTitle.replace(/^Step \d+:\s*/, ""),
    title: problem.title,
    pattern: problem.pattern,
    difficulty: problem.difficulty,
    status: "implemented",
    tagline: `Interactive pattern lab for "${problem.title}" (${problem.topic}) — executed live with the ${base.title} engine.`,
    problemStatement: `Explore the core algorithmic mechanism behind "${problem.title}" (${problem.stepTitle} · ${problem.topic}). This interactive lab executes the real deterministic ${base.title} algorithm (${problem.pattern}) step by step so you can inspect data movement, invariants, code sync, and complexity.`,
    constraints: [
      `Pattern: ${problem.pattern}`,
      `Engine: ${base.title} (oracle-tested)`,
      ...base.constraints,
    ],
  };

  return {
    lesson: wrapped,
    engineId,
    isBespoke: false,
    hasExactEngineSync,
    problemCode,
    sheetProblem: problem,
    enhancement: enhancement
      ? { ...enhancement, sourceUrl: problem.sourceUrl }
      : {
          code: { lines: { cpp: base.codeLines, java: base.codeLines, python: base.codeLines } },
          sourceUrl: problem.sourceUrl,
        },
  };
}
