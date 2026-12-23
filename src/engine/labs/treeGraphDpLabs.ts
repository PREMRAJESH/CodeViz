import { deepClone, parseIntegerList } from "../clone.ts";
import type {
  BinaryTreeState,
  CallStackFrame,
  DpTableState,
  ElementItem,
  GraphEdgeState,
  GraphNodeState,
  GraphState,
  HeapState,
  LessonDefinition,
  LessonTraceResult,
  MatrixState,
  Snapshot,
  TreeNodeState,
} from "../types.ts";
import { clampInt, makeNarration } from "./helpers.ts";

// ---------------------------------------------------------------------------
// 16. BST Search (Ordered Binary Search Tree)
// ---------------------------------------------------------------------------
export function bstSearchOracle(values: number[], target: number): boolean {
  return values.includes(target);
}

export function traceBstSearch(rawValues: number[], target: number): LessonTraceResult<BinaryTreeState> {
  // Build balanced BST layout from unique sorted values
  const sorted = Array.from(new Set(rawValues)).sort((a, b) => a - b).slice(0, 15);
  const nodes: TreeNodeState[] = [];
  const nodeMap = new Map<string, TreeNodeState>();

  const build = (lo: number, hi: number, xMin: number, xMax: number, depth: number): string | null => {
    if (lo > hi) return null;
    const mid = Math.floor((lo + hi) / 2);
    const id = `bst-${mid}`;
    const node: TreeNodeState = {
      id,
      value: sorted[mid],
      leftId: null,
      rightId: null,
      x: (xMin + xMax) / 2,
      y: 16 + depth * 22,
    };
    nodes.push(node);
    nodeMap.set(id, node);
    const midX = (xMin + xMax) / 2;
    node.leftId = build(lo, mid - 1, xMin, midX, depth + 1);
    node.rightId = build(mid + 1, hi, midX, xMax, depth + 1);
    return id;
  };

  const rootId = build(0, sorted.length - 1, 8, 92, 0);
  const snapshots: Snapshot<BinaryTreeState>[] = [];
  const visitedIds: string[] = [];
  const callStack: CallStackFrame[] = [];
  const output: number[] = [];
  let comparisons = 0;

  const push = (
    stage: Snapshot<BinaryTreeState>["stage"],
    eventType: string,
    codeLine: number,
    activeId: string | null,
    narration: Snapshot<BinaryTreeState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "binary-tree",
        order: "inorder",
        rootId,
        nodes: deepClone(nodes),
        activeId,
        visitedIds: [...visitedIds],
        output: [...output],
        callStack: deepClone(callStack),
      },
      counters: { comparisons, depth: callStack.length },
      variables: { target, current: activeId ? nodeMap.get(activeId)?.value ?? null : null },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, rootId, makeNarration(`Built balanced BST with ${sorted.length} nodes; searching for ${target}.`, "BST invariant: left < node < right lets us halve the search tree every step.", "Inspect root node."));

  let currId = rootId;
  let found = false;
  let depth = 0;
  while (currId) {
    const node = nodeMap.get(currId)!;
    comparisons++;
    visitedIds.push(currId);
    output.push(node.value);
    callStack.push({ id: currId, label: `check(${node.value})`, nodeValue: node.value, phase: "visit", depth: depth++ });

    if (node.value === target) {
      found = true;
      push("result", "FOUND", 4, currId, makeNarration(`Found target ${target} at node ${node.value}!`, `Took ${comparisons} comparison${comparisons === 1 ? "" : "s"} down height O(log n).`, "Test searching for a missing key.", `Found ${target}!`), true);
      break;
    } else if (target < node.value) {
      push("execute", "GO_LEFT", 5, currId, makeNarration(`${target} < ${node.value}: discarding entire right subtree.`, "Every node in the right subtree is larger than target.", node.leftId ? "Move to left child." : "Left child is null — stop."));
      currId = node.leftId;
    } else {
      push("execute", "GO_RIGHT", 6, currId, makeNarration(`${target} > ${node.value}: discarding entire left subtree.`, "Every node in the left subtree is smaller than target.", node.rightId ? "Move to right child." : "Right child is null — stop."));
      currId = node.rightId;
    }
  }

  if (!found) {
    push("result", "NOT_FOUND", 8, null, makeNarration(`Target ${target} is not in the BST.`, "Reached a null link after following the ordered search path.", "Try an existing value.", `${target} not found.`), false);
  }

  return { snapshots, outputSummary: found ? `found ${target}` : `${target} not found`, finalResult: found };
}

export const bstSearchLesson: LessonDefinition<{ values: string; target: string }, BinaryTreeState> = {
  id: "bst-search",
  sectionSlug: "bst",
  sectionName: "BST",
  title: "BST Search & Ordered Pruning",
  pattern: "Binary Search Tree Descent",
  visualType: "binary-tree",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(h)",
  spaceSummary: "O(1) iter",
  tagline: "Discard half the remaining tree at every comparison using left < node < right.",
  problemStatement: "Search for a target integer inside a Binary Search Tree built from unique sorted values.",
  constraints: ["1 <= unique nodes <= 15"],
  intuition: "Comparing target with the current node uniquely decides whether to go left, go right, or stop.",
  bruteForce: { title: "Full Tree DFS", summary: "Visit every node ignoring order.", timeComplexity: "O(n)", spaceComplexity: "O(h)" },
  optimal: { title: "BST Descent", summary: "Follow one branch down to null or match.", timeComplexity: "O(h) (O(log n) balanced)", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(1)", averageTime: "O(log n)", worstTime: "O(n)", space: "O(1)" },
  tradeOffs: ["Unbalanced insertions degrade height h to O(n) unless balanced (AVL/RB)."],
  edgeCases: ["Target at root", "Missing target", "Single-node tree"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function searchBST(root, target) {",
    "  let curr = root;",
    "  while (curr) {",
    "    if (curr.val === target) return curr;",
    "    if (target < curr.val) curr = curr.left;",
    "    else curr = curr.right;",
    "  }",
    "  return null;",
    "}",
  ],
  inputFields: [
    { key: "values", label: "Node values", placeholder: "4, 8, 12, 16, 20, 24, 28", helperText: "1–15 integers (deduplicated & balanced)." },
    { key: "target", label: "Target", placeholder: "20", helperText: "Integer to search." },
  ],
  defaultRawInput: { values: "4, 8, 12, 16, 20, 24, 28", target: "20" },
  presetInputs: [
    { label: "Found (20)", raw: { values: "4, 8, 12, 16, 20, 24, 28", target: "20" } },
    { label: "Missing (15)", raw: { values: "4, 8, 12, 16, 20, 24, 28", target: "15" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.values, { minLen: 1, maxLen: 15 });
    if (!p.ok) return p;
    const t = clampInt(raw.target, -999, 999, "Target");
    if (!t.ok) return t;
    return { ok: true, trace: traceBstSearch(p.values, t.value) };
  },
};

// ---------------------------------------------------------------------------
// 17. Heap Sort (Build Max-Heap + Extract Max)
// ---------------------------------------------------------------------------
export function heapSortOracle(arr: number[]): number[] {
  return [...arr].sort((a, b) => a - b);
}

export function traceHeapSort(input: number[]): LessonTraceResult<HeapState> {
  const items: ElementItem[] = input.map((v, i) => ({ id: `hs-${i}`, value: v }));
  const n = items.length;
  const snapshots: Snapshot<HeapState>[] = [];
  const settled = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  const push = (
    stage: Snapshot<HeapState>["stage"],
    eventType: string,
    codeLine: number,
    heapSize: number,
    curr: number | null,
    swapping: number[],
    comparing: number[],
    narration: Snapshot<HeapState>["narration"],
    result?: unknown
  ) => {
    const l = curr !== null && 2 * curr + 1 < heapSize ? 2 * curr + 1 : null;
    const r = curr !== null && 2 * curr + 2 < heapSize ? 2 * curr + 2 : null;
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "heap",
        items: deepClone(items),
        heapSize,
        currentIndex: curr,
        leftChildIndex: l,
        rightChildIndex: r,
        largestIndex: curr,
        comparing,
        swapping,
        heapifiedIndices: Array.from(settled).sort((a, b) => a - b),
      },
      counters: { comparisons, swaps, heapSize },
      variables: { heapSize, curr, swaps },
      narration,
      result,
    });
  };

  const siftDown = (size: number, i: number) => {
    let cur = i;
    while (true) {
      const l = 2 * cur + 1;
      const r = 2 * cur + 2;
      let largest = cur;
      if (l < size) {
        comparisons++;
        if (items[l].value > items[largest].value) largest = l;
      }
      if (r < size) {
        comparisons++;
        if (items[r].value > items[largest].value) largest = r;
      }
      if (largest === cur) break;
      [items[cur], items[largest]] = [items[largest], items[cur]];
      swaps++;
      push("execute", "SIFT_SWAP", 6, size, largest, [cur, largest], [], makeNarration(`Swapped index ${cur} and ${largest} to restore max-heap.`, "Parent must remain >= both children.", "Continue sifting down."));
      cur = largest;
    }
  };

  push("setup", "INIT", 2, n, null, [], [], makeNarration(`Loaded [${input.join(", ")}] for Heap Sort.`, "First build a max-heap bottom-up, then repeatedly swap root max to the end.", "Heapify internal nodes."));

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) siftDown(n, i);
  push("execute", "HEAP_BUILT", 4, n, 0, [], [], makeNarration(`Max-heap built; root ${items[0]?.value ?? "—"} is maximum.`, "All parent >= child invariants now hold.", "Extract root to end of array."));

  for (let end = n - 1; end > 0; end--) {
    [items[0], items[end]] = [items[end], items[0]];
    swaps++;
    settled.add(end);
    push("execute", "EXTRACT_MAX", 7, end, 0, [0, end], [], makeNarration(`Moved max ${items[end].value} to final index ${end}.`, "Shrank active heap size and locked the sorted tail.", "Sift new root down."));
    siftDown(end, 0);
  }
  if (n > 0) settled.add(0);

  const out = items.map((x) => x.value);
  push("result", "DONE", 9, 0, null, [], [], makeNarration(`Heap Sort complete: [${out.join(", ")}].`, "Guaranteed O(n log n) time with O(1) extra space.", "Compare cache locality with Quick Sort.", `Sorted: [${out.join(", ")}].`), out);
  return { snapshots, outputSummary: `[${out.join(", ")}]`, finalResult: out };
}

export const heapSortLesson: LessonDefinition<{ array: string }, HeapState> = {
  id: "heap-sort",
  sectionSlug: "heaps",
  sectionName: "Heaps",
  title: "Heap Sort & Priority Extraction",
  pattern: "Build Heap + Extract Max",
  visualType: "heap",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n log n)",
  spaceSummary: "O(1)",
  tagline: "Watch the synced tree and array build a max-heap and lock sorted maxima right-to-left.",
  problemStatement: "Sort an integer array in place by building a max-heap and repeatedly extracting the root.",
  constraints: ["1 <= n <= 11"],
  intuition: "The root of a max-heap always holds the largest unsorted value; swapping it to the back sorts from right to left.",
  bruteForce: { title: "Repeated Linear Max", summary: "Scan unsorted prefix for max.", timeComplexity: "O(n²)", spaceComplexity: "O(1)" },
  optimal: { title: "Heap Sort", summary: "O(n) build + n × O(log n) extracts.", timeComplexity: "O(n log n)", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(n log n)", averageTime: "O(n log n)", worstTime: "O(n log n)", space: "O(1)", stable: "No", inPlace: "Yes" },
  tradeOffs: ["Worst-case O(n log n) with O(1) space, though slower constant factors than Quick Sort."],
  edgeCases: ["Already sorted", "Reverse sorted", "Single element"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function heapSort(arr) {",
    "  const n = arr.length;",
    "  for (let i = (n>>1)-1; i >= 0; i--) siftDown(n, i);",
    "  // max-heap ready",
    "  for (let end = n - 1; end > 0; end--) {",
    "    swap(arr, 0, end);",
    "    siftDown(end, 0);",
    "  }",
    "  return arr;",
    "}",
  ],
  inputFields: [{ key: "array", label: "Array", placeholder: "12, 4, 19, 7, 25, 2, 15", helperText: "1–11 integers." }],
  defaultRawInput: { array: "12, 4, 19, 7, 25, 2, 15" },
  presetInputs: [{ label: "Standard", raw: { array: "12, 4, 19, 7, 25, 2, 15" } }, { label: "Ascending", raw: { array: "1, 2, 3, 4, 5, 6" } }],
  buildTraceFromRaw: (raw) => {
    const p = parseIntegerList(raw.array, { minLen: 1, maxLen: 11 });
    if (!p.ok) return p;
    return { ok: true, trace: traceHeapSort(p.values) };
  },
};

// ---------------------------------------------------------------------------
// 18. Graph DFS & Topological Sort (DAG)
// ---------------------------------------------------------------------------
export function topoSortOracle(numNodes: number, edges: [number, number][]): number[] {
  const adj: number[][] = Array.from({ length: numNodes }, () => []);
  const indeg = new Array(numNodes).fill(0);
  for (const [u, v] of edges) {
    adj[u].push(v);
    indeg[v]++;
  }
  const q: number[] = [];
  for (let i = 0; i < numNodes; i++) if (indeg[i] === 0) q.push(i);
  const order: number[] = [];
  while (q.length) {
    const u = q.shift()!;
    order.push(u);
    for (const v of adj[u]) {
      if (--indeg[v] === 0) q.push(v);
    }
  }
  return order;
}

export function traceGraphDfsTopo(): LessonTraceResult<GraphState> {
  const labels = ["0", "1", "2", "3", "4", "5"];
  const coords = [
    { x: 16, y: 30 },
    { x: 16, y: 72 },
    { x: 46, y: 26 },
    { x: 46, y: 74 },
    { x: 78, y: 34 },
    { x: 78, y: 70 },
  ];
  const rawEdges: [number, number][] = [
    [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [2, 5], [4, 5],
  ];
  const adj: number[][] = Array.from({ length: 6 }, () => []);
  for (const [u, v] of rawEdges) adj[u].push(v);

  const visited = new Set<number>();
  const finish: string[] = [];
  const traversed = new Set<string>();
  const snapshots: Snapshot<GraphState>[] = [];

  const makeState = (active: number | null, activeEdge: string | null): GraphState => ({
    kind: "graph",
    directed: true,
    nodes: labels.map((label, i): GraphNodeState => ({
      id: label,
      label,
      x: coords[i].x,
      y: coords[i].y,
      state: active === i ? "active" : visited.has(i) ? "visited" : "unvisited",
    })),
    edges: rawEdges.map(([u, v]): GraphEdgeState => {
      const k = `${u}-${v}`;
      return { from: String(u), to: String(v), active: activeEdge === k, traversed: traversed.has(k) };
    }),
    queue: [],
    order: [...finish].reverse(),
    activeNodeId: active !== null ? String(active) : null,
  });

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: makeState(null, null),
    counters: { visited: 0, edges: rawEdges.length },
    variables: { topoOrder: "[]" },
    narration: makeNarration("Loaded directed acyclic graph (DAG) with 6 nodes.", "DFS records nodes in post-order; reversing post-order gives a valid topological order.", "Start DFS at node 0."),
  });

  const dfs = (u: number) => {
    visited.add(u);
    snapshots.push({
      stepIndex: snapshots.length,
      stage: "execute",
      eventType: "VISIT",
      codeLine: 4,
      state: makeState(u, null),
      counters: { visited: visited.size, finished: finish.length },
      variables: { node: u, topoSoFar: `[${[...finish].reverse().join(",")}]` },
      narration: makeNarration(`Visiting node ${u}.`, "Explore all outgoing dependencies before placing node u.", "Check outgoing edges."),
    });
    for (const v of adj[u]) {
      const k = `${u}-${v}`;
      if (!visited.has(v)) {
        traversed.add(k);
        snapshots.push({
          stepIndex: snapshots.length,
          stage: "execute",
          eventType: "EDGE",
          codeLine: 5,
          state: makeState(u, k),
          counters: { visited: visited.size, finished: finish.length },
          variables: { from: u, to: v },
          narration: makeNarration(`Traversing directed edge ${u} → ${v}.`, `${v} has not been visited yet.`, `Recurse into ${v}.`),
        });
        dfs(v);
      }
    }
    finish.push(String(u));
    snapshots.push({
      stepIndex: snapshots.length,
      stage: "execute",
      eventType: "FINISH",
      codeLine: 7,
      state: makeState(u, null),
      counters: { visited: visited.size, finished: finish.length },
      variables: { pushed: u, topoOrder: `[${[...finish].reverse().join(",")}]` },
      narration: makeNarration(`Finished node ${u}; pushed to topological stack.`, "All descendants of u are already placed after it.", "Backtrack."),
    });
  };

  for (let i = 0; i < 6; i++) if (!visited.has(i)) dfs(i);
  const topo = [...finish].reverse().map(Number);

  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 9,
    state: makeState(null, null),
    counters: { visited: visited.size, finished: finish.length },
    variables: { topoOrder: `[${topo.join(", ")}]` },
    narration: makeNarration(`Topological ordering: [${topo.join(" → ")}].`, "For every edge u → v, u appears before v.", "Same DFS post-order powers Kosaraju SCC.", `Done: ${topo.join(" → ")}.`),
    result: topo,
  });

  return { snapshots, outputSummary: `topo = [${topo.join(", ")}]`, finalResult: topo };
}

export const graphDfsTopoLesson: LessonDefinition<{ start: string }, GraphState> = {
  id: "graph-dfs-topo",
  sectionSlug: "graphs",
  sectionName: "Graphs",
  title: "Graph DFS & Topological Sort (DAG)",
  pattern: "DFS Post-Order Finish Stack",
  visualType: "graph",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(V + E)",
  spaceSummary: "O(V)",
  tagline: "Order directed dependencies cleanly by reversing DFS finish times.",
  problemStatement: "Compute a valid topological ordering of a directed acyclic graph using DFS.",
  constraints: ["6 vertices, 7 directed edges (DAG)"],
  intuition: "A node only finishes after every node reachable from it has finished — so reversing finish order puts every prerequisite first.",
  bruteForce: { title: "Repeated Zero-Indegree Scan", summary: "Search all vertices for indegree 0 each round.", timeComplexity: "O(V²)", spaceComplexity: "O(V)" },
  optimal: { title: "DFS Finish Order / Kahn BFS", summary: "Linear single pass over vertices and edges.", timeComplexity: "O(V + E)", spaceComplexity: "O(V)" },
  complexity: { bestTime: "O(V + E)", averageTime: "O(V + E)", worstTime: "O(V + E)", space: "O(V)" },
  tradeOffs: ["Kahn's BFS also detects cycles cleanly when output size < V."],
  edgeCases: ["Disconnected DAG components", "Diamond dependencies", "Cycles have no topo order"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function topoSort(adj) {",
    "  const vis = new Set(), post = [];",
    "  function dfs(u) {",
    "    vis.add(u);",
    "    for (const v of adj[u]) if (!vis.has(v)) dfs(v);",
    "    // all dependents resolved",
    "    post.push(u);",
    "  }",
    "  return post.reverse();",
    "}",
  ],
  inputFields: [{ key: "start", label: "Start label", placeholder: "0", helperText: "Fixed 6-node DAG for clean topological layout." }],
  defaultRawInput: { start: "0" },
  presetInputs: [{ label: "Default DAG", raw: { start: "0" } }],
  buildTraceFromRaw: () => ({ ok: true, trace: traceGraphDfsTopo() }),
};

// ---------------------------------------------------------------------------
// 19. Dijkstra Shortest Path (Weighted Graph)
// ---------------------------------------------------------------------------
export function dijkstraOracle(n: number, edges: [number, number, number][], src: number): number[] {
  const adj: [number, number][][] = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  const used = new Array(n).fill(false);
  for (let i = 0; i < n; i++) {
    let u = -1;
    for (let j = 0; j < n; j++) if (!used[j] && (u === -1 || dist[j] < dist[u])) u = j;
    if (u === -1 || dist[u] === Infinity) break;
    used[u] = true;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  return dist;
}

export function traceDijkstra(srcRaw = 0): LessonTraceResult<GraphState> {
  const src = Math.max(0, Math.min(4, srcRaw));
  const coords = [
    { x: 14, y: 50 },
    { x: 38, y: 20 },
    { x: 38, y: 80 },
    { x: 68, y: 28 },
    { x: 84, y: 66 },
  ];
  const edges: [number, number, number][] = [
    [0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5], [3, 4, 3], [2, 4, 10],
  ];
  const adj: [number, number][][] = Array.from({ length: 5 }, () => []);
  for (const [u, v, w] of edges) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const dist = new Array(5).fill(Infinity);
  dist[src] = 0;
  const settled = new Set<number>();
  const relaxed = new Set<string>();
  const snapshots: Snapshot<GraphState>[] = [];

  const makeState = (active: number | null, activeEdge: string | null): GraphState => ({
    kind: "graph",
    nodes: coords.map((c, i) => ({
      id: String(i),
      label: String(i),
      x: c.x,
      y: c.y,
      distance: dist[i] === Infinity ? null : dist[i],
      state: active === i ? "active" : settled.has(i) ? "visited" : dist[i] < Infinity ? "queued" : "unvisited",
    })),
    edges: edges.map(([u, v, w]) => {
      const k = `${u}-${v}`;
      const rk = `${v}-${u}`;
      return { from: String(u), to: String(v), weight: w, active: activeEdge === k || activeEdge === rk, traversed: relaxed.has(k) || relaxed.has(rk) };
    }),
    queue: [0, 1, 2, 3, 4].filter((i) => !settled.has(i) && dist[i] < Infinity).sort((a, b) => dist[a] - dist[b]).map(String),
    order: Array.from(settled).map(String),
    activeNodeId: active !== null ? String(active) : null,
  });

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: makeState(src, null),
    counters: { settled: 0, relaxations: 0 },
    variables: { src, dist: `[${dist.map((d) => (d === Infinity ? "∞" : d)).join(",")}]` },
    narration: makeNarration(`Initialized Dijkstra from source ${src} with dist[${src}] = 0.`, "Always settle the unvisited vertex with the smallest tentative distance.", "Pick minimum distance vertex."),
  });

  let relaxCount = 0;
  for (let step = 0; step < 5; step++) {
    let u = -1;
    for (let j = 0; j < 5; j++) if (!settled.has(j) && (u === -1 || dist[j] < dist[u])) u = j;
    if (u === -1 || dist[u] === Infinity) break;
    settled.add(u);
    snapshots.push({
      stepIndex: snapshots.length,
      stage: "execute",
      eventType: "SETTLE",
      codeLine: 4,
      state: makeState(u, null),
      counters: { settled: settled.size, relaxations: relaxCount },
      variables: { u, distU: dist[u] },
      narration: makeNarration(`Settled vertex ${u} at shortest distance ${dist[u]}.`, "With non-negative weights, no future path can beat dist[u].", "Relax outgoing edges."),
    });
    for (const [v, w] of adj[u]) {
      const k = `${u}-${v}`;
      if (dist[u] + w < dist[v]) {
        const old = dist[v];
        dist[v] = dist[u] + w;
        relaxed.add(k);
        relaxCount++;
        snapshots.push({
          stepIndex: snapshots.length,
          stage: "execute",
          eventType: "RELAX",
          codeLine: 6,
          state: makeState(u, k),
          counters: { settled: settled.size, relaxations: relaxCount },
          variables: { u, v, w, newDist: dist[v] },
          narration: makeNarration(`Relaxed ${u}—${v} (w=${w}): dist[${v}] improved from ${old === Infinity ? "∞" : old} to ${dist[v]}.`, "Path through u is strictly shorter.", "Check remaining neighbors."),
        });
      }
    }
  }

  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 9,
    state: makeState(null, null),
    counters: { settled: settled.size, relaxations: relaxCount },
    variables: { dist: `[${dist.join(", ")}]` },
    narration: makeNarration(`Shortest distances from ${src}: [${dist.join(", ")}].`, "Greedy priority-queue selection guarantees optimality for non-negative weights.", "Use Bellman-Ford if negative edges exist.", `Done: [${dist.join(", ")}].`),
    result: dist,
  });

  return { snapshots, outputSummary: `dist = [${dist.join(", ")}]`, finalResult: dist };
}

export const dijkstraLesson: LessonDefinition<{ source: string }, GraphState> = {
  id: "dijkstra-shortest-path",
  sectionSlug: "graphs",
  sectionName: "Graphs",
  title: "Dijkstra's Shortest Path",
  pattern: "Weighted Greedy Relaxation",
  visualType: "graph",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O((V+E) log V)",
  spaceSummary: "O(V)",
  tagline: "Relax weighted edges greedily from closest settled vertex outward.",
  problemStatement: "Find shortest distances from a source vertex to every vertex in a non-negative weighted graph.",
  constraints: ["Source vertex 0..4"],
  intuition: "When all edge weights are >= 0, the closest unsettled vertex already has its final shortest distance.",
  bruteForce: { title: "Bellman-Ford", summary: "Relax all edges V-1 times.", timeComplexity: "O(V·E)", spaceComplexity: "O(V)" },
  optimal: { title: "Dijkstra + Min-Heap", summary: "Settle minimum tentative distance once.", timeComplexity: "O((V+E) log V)", spaceComplexity: "O(V)" },
  complexity: { bestTime: "O((V+E) log V)", averageTime: "O((V+E) log V)", worstTime: "O((V+E) log V)", space: "O(V)" },
  tradeOffs: ["Fails with negative edge weights — switch to Bellman-Ford in that case."],
  edgeCases: ["Unreachable nodes remain ∞", "Multi-hop path beating direct heavy edge"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function dijkstra(adj, src) {",
    "  const dist = Array(n).fill(Infinity); dist[src] = 0;",
    "  while (pq.length) {",
    "    const [d, u] = pq.popMin();",
    "    for (const [v, w] of adj[u]) {",
    "      if (d + w < dist[v]) dist[v] = d + w;",
    "    }",
    "  }",
    "  return dist;",
    "}",
  ],
  inputFields: [{ key: "source", label: "Source vertex (0–4)", placeholder: "0", helperText: "Choose starting node." }],
  defaultRawInput: { source: "0" },
  presetInputs: [{ label: "From 0", raw: { source: "0" } }, { label: "From 4", raw: { source: "4" } }],
  buildTraceFromRaw: (raw) => {
    const s = clampInt(raw.source, 0, 4, "Source vertex");
    if (!s.ok) return s;
    return { ok: true, trace: traceDijkstra(s.value) };
  },
};

// ---------------------------------------------------------------------------
// 20. 2D LCS Dynamic Programming Matrix
// ---------------------------------------------------------------------------
export function lcsOracle(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}

export function traceDpLcs(a: string, b: string): LessonTraceResult<MatrixState> {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  const snapshots: Snapshot<MatrixState>[] = [];
  const filled: [number, number][] = [];

  const renderGrid = (active: [number, number] | null, deps: [number, number][]): MatrixState => ({
    kind: "matrix",
    rows: m + 1,
    cols: n + 1,
    values: Array.from({ length: m + 1 }, (_, r) =>
      Array.from({ length: n + 1 }, (_, c) => {
        if (r === 0 && c === 0) return "ε";
        if (r === 0) return b[c - 1];
        if (c === 0) return a[r - 1];
        return dp[r][c];
      })
    ),
    activeCell: active,
    visitedCells: filled.map(([r, c]) => [r, c]),
    highlightCells: deps,
    label: `LCS("${a}", "${b}") — diagonal +1 on match, else max(up, left)`,
  });

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: renderGrid(null, []),
    counters: { cellsFilled: 0, lcs: 0 },
    variables: { a, b },
    narration: makeNarration(`Initialized (${m + 1}×${n + 1}) DP table for "${a}" vs "${b}".`, "Base row and column hold empty-prefix length 0.", "Fill row 1."),
  });

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const match = a[i - 1] === b[j - 1];
      if (match) {
        dp[i][j] = 1 + dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
      filled.push([i, j]);
      snapshots.push({
        stepIndex: snapshots.length,
        stage: "execute",
        eventType: match ? "MATCH" : "MAX",
        codeLine: match ? 5 : 6,
        state: renderGrid([i, j], match ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1]]),
        counters: { cellsFilled: filled.length, lcs: dp[i][j] },
        variables: { i, j, chars: `${a[i - 1]}/${b[j - 1]}`, val: dp[i][j] },
        narration: makeNarration(
          match ? `Match '${a[i - 1]}': dp[${i}][${j}] = 1 + dp[${i - 1}][${j - 1}] = ${dp[i][j]}.` : `Mismatch '${a[i - 1]}' vs '${b[j - 1]}': max(up ${dp[i - 1][j]}, left ${dp[i][j - 1]}) = ${dp[i][j]}.`,
          match ? "Extend the diagonal subsequence by 1." : "Carry forward the best subsequence skipping one character.",
          "Advance to the next cell."
        ),
      });
    }
  }

  const ans = dp[m][n];
  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 8,
    state: renderGrid([m, n], []),
    counters: { cellsFilled: filled.length, lcs: ans },
    variables: { lcs: ans },
    narration: makeNarration(`LCS length of "${a}" and "${b}" is ${ans}.`, "2D tabulation avoids exponential recomputation.", "Same grid pattern solves Edit Distance & Knapsack.", `Done: LCS = ${ans}.`),
    result: ans,
  });

  return { snapshots, outputSummary: `LCS = ${ans}`, finalResult: ans };
}

export const dpGridLcsLesson: LessonDefinition<{ a: string; b: string }, MatrixState> = {
  id: "dp-grid-lcs",
  sectionSlug: "dp",
  sectionName: "DP",
  title: "2D Dynamic Programming (LCS Grid)",
  pattern: "2D String / Grid Tabulation",
  visualType: "matrix",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(m·n)",
  spaceSummary: "O(m·n)",
  tagline: "Fill 2D subproblem grids from base edges using diagonal and neighbor transitions.",
  problemStatement: "Compute the length of the Longest Common Subsequence (LCS) between two short strings.",
  constraints: ["1 <= len(a), len(b) <= 5"],
  intuition: "Matching characters extend the diagonal (i-1, j-1); mismatches inherit the better of skipping either character.",
  bruteForce: { title: "Recursive Subsequences", summary: "Branch on both strings.", timeComplexity: "O(2^(m+n))", spaceComplexity: "O(m+n)" },
  optimal: { title: "2D DP Tabulation", summary: "Store every prefix pair once.", timeComplexity: "O(m·n)", spaceComplexity: "O(m·n) or O(min(m,n))" },
  complexity: { bestTime: "O(m·n)", averageTime: "O(m·n)", worstTime: "O(m·n)", space: "O(m·n)" },
  tradeOffs: ["Space-optimize to 2 rows if you only need length, not backtracked string."],
  edgeCases: ["Identical strings", "Zero overlap", "Single character"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function lcs(a, b) {",
    "  const dp = grid(m+1, n+1, 0);",
    "  for (let i = 1; i <= m; i++)",
    "    for (let j = 1; j <= n; j++) {",
    "      if (a[i-1] === b[j-1]) dp[i][j] = 1 + dp[i-1][j-1];",
    "      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);",
    "    }",
    "  return dp[m][n];",
    "}",
  ],
  inputFields: [
    { key: "a", label: "String A", placeholder: "abcde", helperText: "1–5 chars." },
    { key: "b", label: "String B", placeholder: "aceb", helperText: "1–5 chars." },
  ],
  defaultRawInput: { a: "abcde", b: "aceb" },
  presetInputs: [{ label: "abcde / aceb", raw: { a: "abcde", b: "aceb" } }, { label: "acd / ced", raw: { a: "acd", b: "ced" } }],
  buildTraceFromRaw: (raw) => {
    const a = raw.a.trim(), b = raw.b.trim();
    if (!a || !b || a.length > 5 || b.length > 5) return { ok: false, error: "Keep both strings between 1 and 5 characters." };
    return { ok: true, trace: traceDpLcs(a, b) };
  },
};

// ---------------------------------------------------------------------------
// 21. 1D Unbounded DP (Coin Change — Min Coins)
// ---------------------------------------------------------------------------
export function coinChangeOracle(coins: number[], amount: number): number {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c > 0 && a - c >= 0) dp[a] = Math.min(dp[a], 1 + dp[a - c]);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

export function traceDpCoinChange(coins: number[], amount: number): LessonTraceResult<DpTableState> {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  const snapshots: Snapshot<DpTableState>[] = [];

  const makeTable = (active: number | null, deps: number[]): DpTableState => ({
    kind: "dp-table",
    title: `Min Coins using [${coins.join(", ")}] up to amount ${amount}`,
    cells: dp.map((v, idx) => ({
      index: idx,
      label: `amt ${idx}`,
      value: v === Infinity ? "∞" : v,
      state: active === idx ? "active" : deps.includes(idx) ? "dependency" : v < Infinity ? "computed" : "empty",
    })),
    activeIndex: active,
    dependencyIndices: deps,
    formula: "dp[a] = min(dp[a], 1 + dp[a - coin])",
  });

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: makeTable(0, []),
    counters: { amount, coins: coins.length },
    variables: { amt: 0, dp0: 0 },
    narration: makeNarration(`Initialized DP table for amounts 0..${amount} with dp[0] = 0.`, "Zero coins are needed to make sum 0.", "Solve amount 1."),
  });

  for (let a = 1; a <= amount; a++) {
    const deps: number[] = [];
    let best = Infinity;
    for (const c of coins) {
      if (c > 0 && a - c >= 0 && dp[a - c] < Infinity) {
        deps.push(a - c);
        best = Math.min(best, 1 + dp[a - c]);
      }
    }
    dp[a] = best;
    snapshots.push({
      stepIndex: snapshots.length,
      stage: "execute",
      eventType: "TRANSITION",
      codeLine: 5,
      state: makeTable(a, deps),
      counters: { amount, solved: a },
      variables: { amt: a, best: best === Infinity ? "∞" : best },
      narration: makeNarration(
        `dp[${a}] = ${best === Infinity ? "∞ (unreachable)" : `${best} coin${best === 1 ? "" : "s"}`}.`,
        deps.length ? `Checked previous states [${deps.map((d) => `dp[${d}]`).join(", ")}].` : "No coin fits into this amount.",
        a < amount ? `Compute dp[${a + 1}].` : "Read dp[amount]."
      ),
    });
  }

  const ans = dp[amount] === Infinity ? -1 : dp[amount];
  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 8,
    state: makeTable(amount, []),
    counters: { answer: ans },
    variables: { answer: ans },
    narration: makeNarration(ans === -1 ? `Amount ${amount} cannot be formed.` : `Minimum coins for ${amount} is ${ans}.`, "Bottom-up DP avoids greedy traps (like [1,3,4] making 6).", "Try non-canonical coin sets.", `Done: ${ans === -1 ? "impossible" : `${ans} coins`}.`),
    result: ans,
  });

  return { snapshots, outputSummary: `minCoins = ${ans}`, finalResult: ans };
}

export const dpCoinChangeLesson: LessonDefinition<{ coins: string; amount: string }, DpTableState> = {
  id: "dp-coin-change",
  sectionSlug: "dp",
  sectionName: "DP",
  title: "Coin Change & Unbounded DP Table",
  pattern: "1D Bottom-Up Optimization",
  visualType: "dp-table",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(amount · k)",
  spaceSummary: "O(amount)",
  tagline: "Solve subset and unbounded optimization when greedy fails.",
  problemStatement: "Given coin denominations and a target amount, compute the minimum coins required (or -1 if impossible).",
  constraints: ["1 <= amount <= 12", "1 <= coin <= 20"],
  intuition: "dp[a] asks: if my last coin is c, I just need 1 + dp[a - c] coins.",
  bruteForce: { title: "Try All Coin Sequences", summary: "Recursive branching per coin.", timeComplexity: "O(k^amount)", spaceComplexity: "O(amount)" },
  optimal: { title: "Bottom-Up 1D DP", summary: "Build answers from 0 up to amount.", timeComplexity: "O(amount · k)", spaceComplexity: "O(amount)" },
  complexity: { bestTime: "O(amount·k)", averageTime: "O(amount·k)", worstTime: "O(amount·k)", space: "O(amount)" },
  tradeOffs: ["Unlike greedy coin picking, DP is guaranteed optimal for arbitrary denominations."],
  edgeCases: ["Non-greedy set [1, 3, 4] for 6", "Unreachable amount -> -1"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function coinChange(coins, amount) {",
    "  const dp = Array(amount + 1).fill(Infinity); dp[0] = 0;",
    "  for (let a = 1; a <= amount; a++) {",
    "    for (const c of coins) {",
    "      if (a >= c) dp[a] = Math.min(dp[a], 1 + dp[a - c]);",
    "    }",
    "  }",
    "  return dp[amount] === Infinity ? -1 : dp[amount];",
    "}",
  ],
  inputFields: [
    { key: "coins", label: "Coins", placeholder: "1, 3, 4", helperText: "1–6 positive coins." },
    { key: "amount", label: "Amount", placeholder: "6", helperText: "1–12." },
  ],
  defaultRawInput: { coins: "1, 3, 4", amount: "6" },
  presetInputs: [{ label: "Greedy trap", raw: { coins: "1, 3, 4", amount: "6" } }, { label: "Impossible", raw: { coins: "2, 5", amount: "3" } }],
  buildTraceFromRaw: (raw) => {
    const c = parseIntegerList(raw.coins, { minLen: 1, maxLen: 6 });
    if (!c.ok) return c;
    if (c.values.some((v) => v <= 0)) return { ok: false, error: "All coin values must be positive." };
    const a = clampInt(raw.amount, 1, 12, "Amount");
    if (!a.ok) return a;
    return { ok: true, trace: traceDpCoinChange(c.values, a.value) };
  },
};
