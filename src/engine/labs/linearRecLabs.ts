import { deepClone, parseIntegerList } from "../clone.ts";
import type {
  CallStackFrame,
  LessonDefinition,
  LessonTraceResult,
  LinkedListNodeState,
  LinkedListState,
  QueueState,
  RecursionNodeState,
  RecursionTreeState,
  Snapshot,
  StackItemState,
  StackState,
} from "../types.ts";
import { makeNarration } from "./helpers.ts";

// ---------------------------------------------------------------------------
// 12. Linked List Fast & Slow Pointers (Middle Node)
// ---------------------------------------------------------------------------
export function llMiddleOracle(values: number[]): number | null {
  if (values.length === 0) return null;
  return values[Math.floor(values.length / 2)];
}

export function traceLlFastSlow(values: number[]): LessonTraceResult<LinkedListState> {
  const nodes: LinkedListNodeState[] = values.map((v, i) => ({
    id: `fs-${i}`,
    value: v,
    nextId: i + 1 < values.length ? `fs-${i + 1}` : null,
    originalIndex: i,
  }));
  const snapshots: Snapshot<LinkedListState>[] = [];
  let slow = 0;
  let fast = 0;
  let steps = 0;

  const push = (
    stage: Snapshot<LinkedListState>["stage"],
    eventType: string,
    codeLine: number,
    found: boolean,
    narration: Snapshot<LinkedListState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "linked-list",
        nodes: deepClone(nodes),
        headId: nodes[0]?.id ?? null,
        prevId: nodes[slow]?.id ?? null,
        currId: nodes[fast]?.id ?? null,
        nextId: null,
        rewiredEdge: null,
        reversedIds: found && nodes[slow] ? [nodes[slow].id] : [],
      },
      counters: { jumps: steps, slowIdx: slow, fastIdx: fast },
      variables: {
        slow: nodes[slow]?.value ?? null,
        fast: nodes[fast]?.value ?? null,
      },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, false, makeNarration(`Initialized slow (prev badge) and fast (curr badge) at head ${values[0] ?? "null"}.`, "Moving fast 2× speed means slow lands exactly at the middle when fast finishes.", "Advance both pointers."));

  while (fast < values.length && fast + 1 < values.length) {
    slow += 1;
    fast += 2;
    steps++;
    push(
      "execute",
      "ADVANCE",
      4,
      false,
      makeNarration(
        `Moved slow to index ${slow} (${nodes[slow]?.value}) and fast to ${fast < values.length ? `index ${fast} (${nodes[fast].value})` : "null"}.`,
        "Fast advances two links for every one link slow moves.",
        fast < values.length && fast + 1 < values.length ? "Take another jump." : "Fast reached the end — read slow."
      )
    );
  }

  const ans = llMiddleOracle(values);
  push("result", "DONE", 6, true, makeNarration(`Middle node is ${ans} at index ${slow}.`, "Found in a single pass with O(1) extra memory.", "Same tortoise-and-hare pattern detects cycles in Floyd's algorithm.", `Done: middle = ${ans}.`), ans);

  return { snapshots, outputSummary: `middle = ${ans}`, finalResult: ans };
}

export const llFastSlowLesson: LessonDefinition<{ list: string }, LinkedListState> = {
  id: "ll-fast-slow",
  sectionSlug: "linked-list",
  sectionName: "Linked List",
  title: "Fast & Slow Pointers (Tortoise & Hare)",
  pattern: "Two-Speed Linked List Pointers",
  visualType: "linked-list",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(1)",
  tagline: "Find the middle node or detect cycles in one pass with zero extra memory.",
  problemStatement: "Given a singly linked list, find its middle node using fast and slow pointers.",
  constraints: ["1 <= n <= 10"],
  intuition: "If fast walks twice as quickly as slow, slow is halfway down the list the instant fast reaches null.",
  bruteForce: { title: "Two-Pass Length Count", summary: "Count nodes, then walk n/2 steps.", timeComplexity: "O(n) two passes", spaceComplexity: "O(1)" },
  optimal: { title: "Tortoise & Hare", summary: "Advance slow by 1 and fast by 2 together.", timeComplexity: "O(n) one pass", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(1)" },
  tradeOffs: ["Returns second middle on even lengths; stop at fast.next.next for first middle."],
  edgeCases: ["Single node", "Even length list", "Odd length list"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function findMiddle(head) {",
    "  let slow = head, fast = head;",
    "  while (fast && fast.next) {",
    "    slow = slow.next; fast = fast.next.next;",
    "  }",
    "  return slow;",
    "}",
  ],
  inputFields: [{ key: "list", label: "List nodes", placeholder: "10, 20, 30, 40, 50, 60", helperText: "1–10 integers." }],
  defaultRawInput: { list: "10, 20, 30, 40, 50, 60" },
  presetInputs: [
    { label: "Even (6)", raw: { list: "10, 20, 30, 40, 50, 60" } },
    { label: "Odd (5)", raw: { list: "5, 9, 13, 17, 21" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.list, { minLen: 1, maxLen: 10 });
    if (!p.ok) return p;
    return { ok: true, trace: traceLlFastSlow(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 13. Monotonic Stack (Next Greater Element)
// ---------------------------------------------------------------------------
export function nextGreaterOracle(nums: number[]): number[] {
  const res = new Array(nums.length).fill(-1);
  const st: number[] = [];
  for (let i = nums.length - 1; i >= 0; i--) {
    while (st.length && st[st.length - 1] <= nums[i]) st.pop();
    if (st.length) res[i] = st[st.length - 1];
    st.push(nums[i]);
  }
  return res;
}

export function traceMonotonicStack(nums: number[]): LessonTraceResult<StackState> {
  const res = new Array(nums.length).fill(-1);
  const st: StackItemState[] = [];
  const snapshots: Snapshot<StackState>[] = [];
  let pops = 0;

  const tokens = nums.map(String);
  const push = (
    stage: Snapshot<StackState>["stage"],
    eventType: string,
    codeLine: number,
    activeIdx: number | null,
    statusLabel: string,
    narration: Snapshot<StackState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "stack",
        inputTokens: [...tokens],
        activeTokenIndex: activeIdx,
        matchedIndices: res.map((v, idx) => (v !== -1 ? idx : -1)).filter((x) => x >= 0),
        mismatchIndex: null,
        stack: deepClone(st),
        statusLabel,
      },
      counters: { pops, stackSize: st.length },
      variables: { active: activeIdx !== null ? nums[activeIdx] : "—", result: `[${res.join(",")}]` },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, null, "Monotonic decreasing stack (right → left)", makeNarration(`Loaded [${nums.join(", ")}].`, "Maintain strictly decreasing values on the stack from bottom to top.", "Start from the rightmost element."));

  for (let i = nums.length - 1; i >= 0; i--) {
    while (st.length && Number(st[st.length - 1].value) <= nums[i]) {
      const removed = st.pop()!;
      pops++;
      push("execute", "POP", 4, i, `Popped ${removed.value} <= ${nums[i]}`, makeNarration(`Popped ${removed.value} because it is <= ${nums[i]}.`, "It can never be the next greater element for anything left of i.", "Check new stack top."));
    }
    res[i] = st.length ? Number(st[st.length - 1].value) : -1;
    st.push({ id: `ms-${i}`, value: String(nums[i]), state: "pushing" });
    push("execute", "PUSH", 6, i, `NGE[${i}] = ${res[i]}`, makeNarration(`Recorded NGE(${nums[i]}) = ${res[i]} and pushed ${nums[i]}.`, "The stack top is the closest strictly greater value to the right.", "Move left."));
    st[st.length - 1].state = "default";
  }

  push("result", "DONE", 8, null, `Result: [${res.join(", ")}]`, makeNarration(`Next greater elements: [${res.join(", ")}].`, "Each element is pushed once and popped at most once (amortized O(n)).", "Compare with nested O(n²) loops.", `Done: [${res.join(", ")}].`), res);
  return { snapshots, outputSummary: `[${res.join(", ")}]`, finalResult: res };
}

export const monotonicStackLesson: LessonDefinition<{ array: string }, StackState> = {
  id: "monotonic-stack",
  sectionSlug: "stack-queue",
  sectionName: "Stack/Queue",
  title: "Monotonic Stack (Next Greater Element)",
  pattern: "Monotonic Decreasing Stack",
  visualType: "stack",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Resolve next greater/smaller queries in amortized linear time.",
  problemStatement: "For each element in an array, find the first strictly greater element to its right (or -1).",
  constraints: ["1 <= n <= 12"],
  intuition: "Discard smaller candidates shadowed by the current value so the stack stays strictly decreasing.",
  bruteForce: { title: "Rightward Scan", summary: "Search right for each index i.", timeComplexity: "O(n²)", spaceComplexity: "O(1)" },
  optimal: { title: "Monotonic Stack", summary: "Pop <= current, peek answer, push current.", timeComplexity: "O(n)", spaceComplexity: "O(n)" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(n)" },
  tradeOffs: ["Uses O(n) stack space; each item enters and leaves at most once."],
  edgeCases: ["Strictly decreasing array (all -1)", "Strictly increasing array", "Duplicates"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function nextGreater(nums) {",
    "  const st = [], res = Array(nums.length).fill(-1);",
    "  for (let i = nums.length - 1; i >= 0; i--) {",
    "    while (st.length && st.at(-1) <= nums[i]) st.pop();",
    "    if (st.length) res[i] = st.at(-1);",
    "    st.push(nums[i]);",
    "  }",
    "  return res;",
    "}",
  ],
  inputFields: [{ key: "array", label: "Array", placeholder: "2, 1, 2, 4, 3", helperText: "1–12 integers." }],
  defaultRawInput: { array: "2, 1, 2, 4, 3" },
  presetInputs: [
    { label: "Standard", raw: { array: "2, 1, 2, 4, 3" } },
    { label: "Decreasing", raw: { array: "9, 7, 5, 3, 1" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.array, { minLen: 1, maxLen: 12 });
    if (!p.ok) return p;
    return { ok: true, trace: traceMonotonicStack(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 14. FIFO Queue / Deque Simulation
// ---------------------------------------------------------------------------
export function traceQueueFifo(values: number[]): LessonTraceResult<QueueState> {
  const queue: StackItemState[] = [];
  const snapshots: Snapshot<QueueState>[] = [];
  let ops = 0;

  const push = (
    stage: Snapshot<QueueState>["stage"],
    eventType: string,
    codeLine: number,
    activeIndex: number | null,
    label: string,
    narration: Snapshot<QueueState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: { kind: "queue", items: deepClone(queue), activeIndex, label },
      counters: { operations: ops, size: queue.length },
      variables: { front: queue[0]?.value ?? "empty", size: queue.length },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, null, "Empty FIFO queue (front → back)", makeNarration("Initialized empty FIFO queue.", "First element enqueued is always the first element dequeued.", "Enqueue items in order."));

  for (let i = 0; i < values.length; i++) {
    queue.push({ id: `q-${i}`, value: String(values[i]), state: "pushing" });
    ops++;
    push("execute", "ENQUEUE", 4, queue.length - 1, `Enqueued ${values[i]} at back`, makeNarration(`Enqueued ${values[i]} at the back of the queue.`, "FIFO preserves arrival order.", i + 1 < values.length ? "Enqueue next value." : "Begin dequeuing from front."));
  }

  const out: number[] = [];
  while (queue.length > 0) {
    const front = queue.shift()!;
    ops++;
    out.push(Number(front.value));
    push("execute", "DEQUEUE", 6, 0, `Dequeued ${front.value} from front`, makeNarration(`Dequeued ${front.value} from the front.`, "FIFO always serves the oldest waiting item.", queue.length > 0 ? "Dequeue next item." : "Queue is now empty."));
  }

  push("result", "DONE", 8, null, `Served order: [${out.join(", ")}]`, makeNarration(`Processed all items in FIFO order: [${out.join(", ")}].`, "Both enqueue and dequeue run in O(1) with a linked list or ring buffer.", "Use queues for BFS, schedulers, and sliding deques.", `Done: [${out.join(", ")}].`), out);
  return { snapshots, outputSummary: `[${out.join(", ")}]`, finalResult: out };
}

export const queueFifoLesson: LessonDefinition<{ items: string }, QueueState> = {
  id: "queue-fifo",
  sectionSlug: "stack-queue",
  sectionName: "Stack/Queue",
  title: "FIFO Queue & Sliding Deque Ops",
  pattern: "FIFO Enqueue / Dequeue",
  visualType: "queue",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(1) / op",
  spaceSummary: "O(n)",
  tagline: "Watch arrival-order processing drive BFS, caches, and monotonic deques.",
  problemStatement: "Simulate enqueueing a sequence of values into a FIFO queue and draining them from the front.",
  constraints: ["1 <= n <= 10"],
  intuition: "Enqueue pushes to the tail; dequeue removes from the head, maintaining strict arrival order.",
  bruteForce: { title: "Array Shift", summary: "shift() copies remaining elements.", timeComplexity: "O(n) dequeue", spaceComplexity: "O(n)" },
  optimal: { title: "Circular Buffer / Linked Queue", summary: "Move head/tail pointers in O(1).", timeComplexity: "O(1) per op", spaceComplexity: "O(n)" },
  complexity: { bestTime: "O(1)", averageTime: "O(1)", worstTime: "O(1)", space: "O(n)" },
  tradeOffs: ["Ring buffer avoids pointer allocation overhead when max capacity is known."],
  edgeCases: ["Empty queue dequeue guard", "Single element", "Wrap-around in fixed ring buffer"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function processQueue(items) {",
    "  const q = [], out = [];",
    "  for (const x of items) {",
    "    q.push(x);",
    "  }",
    "  while (q.length) out.push(q.shift());",
    "  return out;",
    "}",
  ],
  inputFields: [{ key: "items", label: "Items", placeholder: "12, 24, 36, 48, 60", helperText: "1–10 integers." }],
  defaultRawInput: { items: "12, 24, 36, 48, 60" },
  presetInputs: [{ label: "5 items", raw: { items: "12, 24, 36, 48, 60" } }, { label: "3 items", raw: { items: "7, 14, 21" } }],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.items, { minLen: 1, maxLen: 10 });
    if (!p.ok) return p;
    return { ok: true, trace: traceQueueFifo(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 15. Recursion Tree (Subsets / Backtracking)
// ---------------------------------------------------------------------------
export function subsetsOracle(nums: number[]): number[][] {
  const res: number[][] = [];
  const dfs = (i: number, path: number[]) => {
    if (i === nums.length) {
      res.push([...path]);
      return;
    }
    dfs(i + 1, path);
    path.push(nums[i]);
    dfs(i + 1, path);
    path.pop();
  };
  dfs(0, []);
  return res;
}

export function traceRecursionSubsets(nums: number[]): LessonTraceResult<RecursionTreeState> {
  const safe = nums.slice(0, 3);
  const nodes: RecursionNodeState[] = [];
  const callStack: CallStackFrame[] = [];
  const snapshots: Snapshot<RecursionTreeState>[] = [];
  const leaves: number[][] = [];

  const push = (
    stage: Snapshot<RecursionTreeState>["stage"],
    eventType: string,
    codeLine: number,
    activeId: string | null,
    narration: Snapshot<RecursionTreeState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "recursion-tree",
        nodes: deepClone(nodes),
        activeId,
        callStack: deepClone(callStack),
      },
      counters: { calls: nodes.length, subsets: leaves.length, depth: callStack.length },
      variables: { path: callStack[callStack.length - 1]?.label ?? "[]", totalSubsets: leaves.length },
      narration,
      result,
    });
  };

  let seq = 0;
  const dfs = (idx: number, path: number[], parentId: string | null, xMin: number, xMax: number, depth: number) => {
    const id = `rt-${seq++}`;
    const x = (xMin + xMax) / 2;
    const y = 14 + depth * 23;
    const label = `[${path.join(",")}]`;
    const node: RecursionNodeState = { id, label, parentId, state: "active", x, y };
    nodes.push(node);
    callStack.push({ id, label: `f(${idx}, ${label})`, nodeValue: idx < safe.length ? safe[idx] : null, phase: "enter", depth });

    if (idx === safe.length) {
      leaves.push([...path]);
      node.state = "cached";
      push("execute", "LEAF", 3, id, makeNarration(`Base case reached: emitted subset ${label}.`, "All elements have been decided (pick or skip).", "Backtrack to parent call."));
      callStack.pop();
      return;
    }

    push("execute", "ENTER", 4, id, makeNarration(`Entered f(i=${idx}, ${label}).`, `Branch on whether to skip or include ${safe[idx]}.`, `First explore skipping ${safe[idx]}.`));

    const mid = (xMin + xMax) / 2;
    dfs(idx + 1, path, id, xMin, mid, depth + 1);
    node.state = "active";
    path.push(safe[idx]);
    dfs(idx + 1, path, id, mid, xMax, depth + 1);
    path.pop();
    node.state = "computed";
    push("execute", "RETURN", 7, id, makeNarration(`Finished both branches for ${label} at index ${idx}.`, "Backtracked cleanly by popping the picked value.", "Return to caller."));
    callStack.pop();
  };

  dfs(0, [], null, 6, 94, 0);
  push("result", "DONE", 9, null, makeNarration(`Generated all ${leaves.length} subsets (2^${safe.length}).`, "Each level doubles the number of leaf states.", "Inspect the recursion call tree.", `Done: ${leaves.length} subsets.`), leaves);
  return { snapshots, outputSummary: `${leaves.length} subsets`, finalResult: leaves };
}

export const recursionSubsetsLesson: LessonDefinition<{ array: string }, RecursionTreeState> = {
  id: "recursion-subsets",
  sectionSlug: "recursion",
  sectionName: "Recursion",
  title: "Recursion Tree & Backtracking (Subsets)",
  pattern: "Pick / Skip Backtracking",
  visualType: "recursion-tree",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(2^n)",
  spaceSummary: "O(n) stack",
  tagline: "Watch the call stack branch into skip/pick decisions and backtrack cleanly.",
  problemStatement: "Generate the power set (all subsets) of up to 3 distinct integers using recursive backtracking.",
  constraints: ["1 <= n <= 3 so all 2^n leaves stay legible"],
  intuition: "Every element creates a binary choice: exclude it or include it. Undo the choice on return.",
  bruteForce: { title: "Bitmask Enumeration", summary: "Iterate masks 0..2^n-1.", timeComplexity: "O(n·2^n)", spaceComplexity: "O(1) aux" },
  optimal: { title: "Recursive Backtracking", summary: "Explore pick/skip tree with shared path buffer.", timeComplexity: "O(n·2^n)", spaceComplexity: "O(n) stack" },
  complexity: { bestTime: "O(2^n)", averageTime: "O(n·2^n)", worstTime: "O(n·2^n)", space: "O(n)" },
  tradeOffs: ["Pruning invalid branches makes backtracking vastly faster than blind bitmasks on N-Queens / Sudoku."],
  edgeCases: ["Empty array -> [[]]", "Single element -> [[], [x]]"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function subsets(nums) {",
    "  function dfs(i, path) {",
    "    if (i === nums.length) return res.push([...path]);",
    "    dfs(i + 1, path);",
    "    path.push(nums[i]);",
    "    dfs(i + 1, path);",
    "    path.pop();",
    "  } dfs(0, []);",
    "  return res;",
    "}",
  ],
  inputFields: [{ key: "array", label: "Elements (1–3)", placeholder: "1, 2, 3", helperText: "Up to 3 integers for clean tree layout." }],
  defaultRawInput: { array: "1, 2, 3" },
  presetInputs: [{ label: "3 items", raw: { array: "1, 2, 3" } }, { label: "2 items", raw: { array: "5, 9" } }],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.array, { minLen: 1, maxLen: 3 });
    if (!p.ok) return p;
    return { ok: true, trace: traceRecursionSubsets(p.values) };
  },
};
