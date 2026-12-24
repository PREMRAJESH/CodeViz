export type LessonStatus = "not started" | "implemented" | "tested" | "verified";

export type VisualType =
  | "array"
  | "matrix"
  | "hash-map"
  | "linked-list"
  | "stack"
  | "queue"
  | "recursion-tree"
  | "call-stack"
  | "binary-tree"
  | "heap"
  | "graph"
  | "dp-table"
  | "trie"
  | "bits";

export type LessonStage = "problem" | "setup" | "execute" | "result" | "analysis";

export interface SectionMeta {
  order: number;
  slug: string;
  name: string;
  description: string;
  primaryVisual: VisualType;
}

export const REQUIRED_SECTIONS: readonly SectionMeta[] = [
  { order: 1, slug: "basics", name: "Basics", description: "Language fundamentals, loops, patterns, and complexity intuition.", primaryVisual: "array" },
  { order: 2, slug: "sorting", name: "Sorting", description: "Comparison and non-comparison sorting with live element movement.", primaryVisual: "array" },
  { order: 3, slug: "arrays", name: "Arrays", description: "Traversal, rotation, prefix sums, intervals, and subarray patterns.", primaryVisual: "array" },
  { order: 4, slug: "hashing", name: "Hashing", description: "Frequency maps, buckets, collisions, and O(1) lookups.", primaryVisual: "hash-map" },
  { order: 5, slug: "binary-search", name: "Binary Search", description: "1D, 2D, rotated arrays, and binary search on the answer space.", primaryVisual: "array" },
  { order: 6, slug: "strings", name: "Strings", description: "Character scanning, palindromes, anagrams, and parsing.", primaryVisual: "array" },
  { order: 7, slug: "recursion", name: "Recursion", description: "Call stacks, recursion trees, subsets, and backtracking.", primaryVisual: "recursion-tree" },
  { order: 8, slug: "linked-list", name: "Linked List", description: "Pointer manipulation, reversal, cycle detection, and merging.", primaryVisual: "linked-list" },
  { order: 9, slug: "bit-manipulation", name: "Bit Manipulation", description: "Binary masks, shifts, XOR tricks, and bit counting.", primaryVisual: "bits" },
  { order: 10, slug: "greedy", name: "Greedy", description: "Local optimal choices, scheduling, and interval covering.", primaryVisual: "array" },
  { order: 11, slug: "sliding-window-two-pointer", name: "Sliding Window/Two Pointer", description: "Fixed and variable windows with synchronized pointers.", primaryVisual: "array" },
  { order: 12, slug: "stack-queue", name: "Stack/Queue", description: "LIFO/FIFO structures, monotonic stacks, and deques.", primaryVisual: "stack" },
  { order: 13, slug: "binary-trees", name: "Binary Trees", description: "Traversals, depth, diameter, views, and lowest common ancestor.", primaryVisual: "binary-tree" },
  { order: 14, slug: "bst", name: "BST", description: "Ordered binary trees: search, insert, delete, and validation.", primaryVisual: "binary-tree" },
  { order: 15, slug: "heaps", name: "Heaps", description: "Synced tree and array representations, heapify, and priority queues.", primaryVisual: "heap" },
  { order: 16, slug: "graphs", name: "Graphs", description: "BFS, DFS, topological sort, shortest paths, and MST.", primaryVisual: "graph" },
  { order: 17, slug: "dp", name: "DP", description: "Overlapping subproblems, memoization, and bottom-up tabulation.", primaryVisual: "dp-table" },
  { order: 18, slug: "tries", name: "Tries", description: "Prefix trees, word insertion, search, and bitwise tries.", primaryVisual: "trie" },
  { order: 19, slug: "advanced-strings", name: "Advanced Strings", description: "Pattern matching with KMP, Z-algorithm, and rolling hashes.", primaryVisual: "array" },
  { order: 20, slug: "maths", name: "Maths", description: "GCD, modular arithmetic, divisors, and fast exponentiation.", primaryVisual: "bits" },
  { order: 21, slug: "sieve", name: "Sieve", description: "Prime generation and smallest-prime-factor preprocessing.", primaryVisual: "array" },
] as const;

export interface ElementItem {
  id: string;
  value: number;
}

export interface ArraySortState {
  kind: "array-sort";
  items: ElementItem[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  passIndex: number;
  pointers: Record<string, number | null>;
}

export interface ArraySearchState {
  kind: "array-search";
  items: ElementItem[];
  target: number;
  left: number;
  right: number;
  mid: number | null;
  eliminated: number[];
  foundIndex: number | null;
  notFound: boolean;
}

export interface LinkedListNodeState {
  id: string;
  value: number;
  nextId: string | null;
  originalIndex: number;
}

export interface LinkedListState {
  kind: "linked-list";
  nodes: LinkedListNodeState[];
  headId: string | null;
  prevId: string | null;
  currId: string | null;
  nextId: string | null;
  rewiredEdge: { fromId: string; toId: string | null } | null;
  reversedIds: string[];
}

export interface TreeNodeState {
  id: string;
  value: number;
  leftId: string | null;
  rightId: string | null;
  x: number;
  y: number;
}

export interface CallStackFrame {
  id: string;
  label: string;
  nodeValue: number | null;
  phase: "enter" | "visit" | "return";
  depth: number;
}

export interface BinaryTreeState {
  kind: "binary-tree";
  order: "inorder" | "preorder" | "postorder";
  rootId: string | null;
  nodes: TreeNodeState[];
  activeId: string | null;
  visitedIds: string[];
  output: number[];
  callStack: CallStackFrame[];
}

export interface HeapState {
  kind: "heap";
  items: ElementItem[];
  heapSize: number;
  currentIndex: number | null;
  leftChildIndex: number | null;
  rightChildIndex: number | null;
  largestIndex: number | null;
  comparing: number[];
  swapping: number[];
  heapifiedIndices: number[];
}

export interface MatrixState {
  kind: "matrix";
  rows: number;
  cols: number;
  values: (number | string)[][];
  activeCell: [number, number] | null;
  visitedCells: [number, number][];
  highlightCells: [number, number][];
  label?: string;
}

export interface HashMapEntry {
  id: string;
  key: string;
  value: string;
  state: "default" | "active" | "hit" | "inserted";
}

export interface HashMapState {
  kind: "hash-map";
  items: ElementItem[];
  activeIndex: number | null;
  foundPair: [number, number] | null;
  target: number | null;
  entries: HashMapEntry[];
  lookupKey: string | null;
  lookupHit: boolean | null;
}

export interface StackItemState {
  id: string;
  value: string;
  state: "default" | "pushing" | "popping" | "matched";
}

export interface StackState {
  kind: "stack";
  inputTokens: string[];
  activeTokenIndex: number | null;
  matchedIndices: number[];
  mismatchIndex: number | null;
  stack: StackItemState[];
  statusLabel: string;
}

export interface QueueState {
  kind: "queue";
  items: StackItemState[];
  activeIndex: number | null;
  label?: string;
}

export interface RecursionNodeState {
  id: string;
  label: string;
  parentId: string | null;
  returnValue?: string | null;
  state: "active" | "computed" | "cached" | "pending";
  x: number;
  y: number;
}

export interface RecursionTreeState {
  kind: "recursion-tree";
  nodes: RecursionNodeState[];
  activeId: string | null;
  callStack: CallStackFrame[];
}

export interface GraphNodeState {
  id: string;
  label: string;
  x: number;
  y: number;
  state: "unvisited" | "queued" | "active" | "visited";
  distance?: number | null;
}

export interface GraphEdgeState {
  from: string;
  to: string;
  weight?: number;
  active?: boolean;
  traversed?: boolean;
}

export interface GraphState {
  kind: "graph";
  nodes: GraphNodeState[];
  edges: GraphEdgeState[];
  queue: string[];
  order: string[];
  activeNodeId: string | null;
  directed?: boolean;
}

export interface DpCellState {
  index: number;
  label: string;
  value: number | string | null;
  state: "empty" | "active" | "dependency" | "computed";
}

export interface DpTableState {
  kind: "dp-table";
  title: string;
  cells: DpCellState[];
  activeIndex: number | null;
  dependencyIndices: number[];
  formula: string;
}

export interface TrieNodeState {
  id: string;
  char: string;
  parentId: string | null;
  isEnd: boolean;
  state: "default" | "active" | "found" | "created";
  x: number;
  y: number;
}

export interface TrieState {
  kind: "trie";
  nodes: TrieNodeState[];
  currentWord: string;
  currentCharIndex: number | null;
  operation: "insert" | "search" | "prefix" | "idle";
  resultText: string | null;
  insertedWords: string[];
}

export interface BitsState {
  kind: "bits";
  value: number;
  bits: number[];
  activeBitIndex: number | null;
  maskBits?: number[];
  label: string;
}

export type StoryScenePayload =
  | {
      type: "frog-jump";
      heights: number[];
      frogIndex: number;
      fromIndex: number | null;
      dp: (number | null)[];
      bestCost: number | null;
    }
  | {
      type: "house-robber";
      values: number[];
      activeIndex: number | null;
      robbed: number[];
      skipped: number[];
      dp: (number | null)[];
    }
  | {
      type: "rain-water";
      heights: number[];
      water: number[];
      left: number;
      right: number;
      leftMax: number;
      rightMax: number;
      totalWater: number;
    }
  | {
      type: "rotting-oranges";
      grid: number[][]; // 0 empty, 1 fresh, 2 rotten
      minute: number;
      freshCount: number;
      newlyRotten: [number, number][];
    }
  | {
      type: "stock-chart";
      prices: number[];
      day: number;
      buyDay: number;
      bestBuyDay: number;
      bestSellDay: number;
      maxProfit: number;
    }
  | {
      type: "n-queens";
      size: number;
      queens: number[]; // row -> col (-1 if empty)
      tryRow: number | null;
      tryCol: number | null;
      conflict: boolean;
      solutions: number;
    }
  | {
      type: "asteroids";
      incoming: number[];
      activeIndex: number | null;
      survivors: number[];
      collidedValue: number | null;
    };

export interface StoryDualState {
  kind: "story-dual";
  sceneTitle: string;
  scene: StoryScenePayload;
  companion: Exclude<VisualState, StoryDualState>;
}

export type VisualState =
  | ArraySortState
  | ArraySearchState
  | LinkedListState
  | BinaryTreeState
  | HeapState
  | MatrixState
  | HashMapState
  | StackState
  | QueueState
  | RecursionTreeState
  | GraphState
  | DpTableState
  | TrieState
  | BitsState
  | StoryDualState;

export interface StepNarration {
  whatChanged: string;
  why: string;
  whatNext: string;
  short: string;
  detailed: string;
}

export interface Snapshot<S extends VisualState = VisualState> {
  stepIndex: number;
  stage: LessonStage;
  eventType: string;
  codeLine: number; // 1-based line number matching codeLines
  state: S;
  counters: Record<string, number>;
  variables: Record<string, string | number | boolean | null>;
  narration: StepNarration;
  result?: unknown;
}

export interface ApproachInfo {
  title: string;
  summary: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface ComplexityInfo {
  bestTime: string;
  averageTime: string;
  worstTime: string;
  space: string;
  stable?: string;
  inPlace?: string;
}

export interface LessonInputField {
  key: string;
  label: string;
  placeholder: string;
  helperText: string;
}

export interface LessonTraceResult<S extends VisualState = VisualState> {
  snapshots: Snapshot<S>[];
  outputSummary: string;
  finalResult: unknown;
}

export interface LessonMeta {
  id: string;
  sectionSlug: string;
  sectionName: string;
  title: string;
  pattern: string;
  visualType: VisualType;
  status: LessonStatus;
  difficulty: "Easy" | "Medium" | "Hard";
  timeSummary: string;
  spaceSummary: string;
  tagline: string;
}

export interface LessonDefinition<
  TInput = Record<string, string>,
  S extends VisualState = VisualState
> extends LessonMeta {
  problemStatement: string;
  constraints: string[];
  intuition: string;
  bruteForce: ApproachInfo;
  optimal: ApproachInfo;
  complexity: ComplexityInfo;
  tradeOffs: string[];
  edgeCases: string[];
  codeLanguageLabel: string;
  codeLines: string[];
  inputFields: LessonInputField[];
  defaultRawInput: TInput;
  presetInputs: { label: string; raw: TInput }[];
  buildTraceFromRaw: (raw: TInput) =>
    | { ok: true; trace: LessonTraceResult<S> }
    | { ok: false; error: string };
}
