import { deepClone } from "../clone.ts";
import { bfsDequeue, bfsDone, bfsEnqueue, bfsInit } from "../narration.ts";
import type {
  GraphEdgeState,
  GraphNodeState,
  GraphState,
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
} from "../types.ts";

export interface BfsInput {
  start: string;
}

const CODE_LINES = [
  "function bfs(adj, start) {",
  "  const visited = new Set([start]);",
  "  const queue = [start];",
  "  const order = [];",
  "  while (queue.length > 0) {",
  "    const node = queue.shift();",
  "    order.push(node);",
  "    for (const neighbor of adj[node]) {",
  "      if (!visited.has(neighbor)) {",
  "        visited.add(neighbor);",
  "        queue.push(neighbor);",
  "      }",
  "    }",
  "  }",
  "  return order;",
  "}",
];

const GRAPH_NODES: { id: string; x: number; y: number }[] = [
  { id: "A", x: 18, y: 36 },
  { id: "B", x: 38, y: 14 },
  { id: "C", x: 38, y: 58 },
  { id: "D", x: 64, y: 14 },
  { id: "E", x: 64, y: 38 },
  { id: "F", x: 64, y: 60 },
  { id: "G", x: 84, y: 38 },
];

const GRAPH_EDGES: [string, string][] = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["B", "E"],
  ["C", "E"],
  ["C", "F"],
  ["D", "G"],
  ["E", "G"],
  ["F", "G"],
];

export const DEFAULT_ADJ: Record<string, string[]> = (() => {
  const map: Record<string, string[]> = {};
  for (const n of GRAPH_NODES) map[n.id] = [];
  for (const [u, v] of GRAPH_EDGES) {
    map[u].push(v);
    map[v].push(u);
  }
  for (const key of Object.keys(map)) map[key].sort();
  return map;
})();

/** Independent oracle returning BFS hop distances from start. */
export function bfsDistancesOracle(start: string, adj: Record<string, string[]> = DEFAULT_ADJ): Record<string, number> {
  const dist: Record<string, number> = { [start]: 0 };
  const q: string[] = [start];
  while (q.length > 0) {
    const u = q.shift()!;
    for (const v of adj[u] ?? []) {
      if (dist[v] === undefined) {
        dist[v] = dist[u] + 1;
        q.push(v);
      }
    }
  }
  return dist;
}

export function traceBfs(start: string): LessonTraceResult<GraphState> {
  const nodes: GraphNodeState[] = GRAPH_NODES.map((n) => ({
    id: n.id,
    label: n.id,
    x: n.x,
    y: n.y,
    state: "unvisited",
    distance: null,
  }));
  const edges: GraphEdgeState[] = GRAPH_EDGES.map(([from, to]) => ({
    from,
    to,
    active: false,
    traversed: false,
  }));

  const byId = new Map(nodes.map((n) => [n.id, n]));
  const visited = new Set<string>([start]);
  const queue: string[] = [start];
  const order: string[] = [];
  let edgesChecked = 0;

  byId.get(start)!.state = "queued";
  byId.get(start)!.distance = 0;

  const snapshots: Snapshot<GraphState>[] = [];

  const record = (
    stage: Snapshot<GraphState>["stage"],
    eventType: string,
    codeLine: number,
    activeNodeId: string | null,
    vars: Record<string, string | number | boolean | null>,
    narration: Snapshot<GraphState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "graph",
        nodes: deepClone(nodes),
        edges: deepClone(edges),
        queue: [...queue],
        order: [...order],
        activeNodeId,
      },
      counters: { visited: order.length, queued: queue.length, edgesChecked },
      variables: deepClone(vars),
      narration,
      result,
    });
  };

  record(
    "setup",
    "INIT",
    3,
    start,
    { start, queue: `[${queue.join(", ")}]`, order: "[]" },
    bfsInit(start, nodes.length)
  );

  while (queue.length > 0) {
    const u = queue.shift()!;
    const uNode = byId.get(u)!;
    uNode.state = "active";
    order.push(u);

    for (const e of edges) e.active = false;
    record(
      "execute",
      "DEQUEUE",
      6,
      u,
      { node: u, distance: uNode.distance ?? 0, queue: `[${queue.join(", ")}]` },
      bfsDequeue(u, uNode.distance ?? 0, order)
    );

    for (const v of DEFAULT_ADJ[u]) {
      edgesChecked++;
      const edge = edges.find(
        (e) => (e.from === u && e.to === v) || (e.from === v && e.to === u)
      );
      if (!visited.has(v)) {
        visited.add(v);
        const vNode = byId.get(v)!;
        vNode.state = "queued";
        vNode.distance = (uNode.distance ?? 0) + 1;
        queue.push(v);
        if (edge) {
          edge.active = true;
          edge.traversed = true;
        }
        record(
          "execute",
          "ENQUEUE_NEIGHBOR",
          11,
          u,
          { node: u, neighbor: v, newDistance: vNode.distance, queue: `[${queue.join(", ")}]` },
          bfsEnqueue(u, v, vNode.distance, queue)
        );
        if (edge) edge.active = false;
      }
    }

    uNode.state = "visited";
  }

  record(
    "result",
    "BFS_COMPLETE",
    15,
    null,
    { order: order.join(" -> "), visitedCount: order.length },
    bfsDone(order),
    { order: [...order], distances: Object.fromEntries(nodes.map((n) => [n.id, n.distance])) }
  );

  return {
    snapshots,
    outputSummary: order.join(" → "),
    finalResult: { order: [...order], distances: Object.fromEntries(nodes.map((n) => [n.id, n.distance])) },
  };
}

export const bfsGraphLesson: LessonDefinition<BfsInput, GraphState> = {
  id: "bfs-graph",
  sectionSlug: "graphs",
  sectionName: "Graphs",
  title: "Breadth-First Search (BFS)",
  pattern: "FIFO Frontier Traversal",
  visualType: "graph",
  status: "tested",
  difficulty: "Medium",
  timeSummary: "O(V + E)",
  spaceSummary: "O(V)",
  tagline: "Explore a graph strictly layer by layer using a FIFO queue to discover shortest-hop distances.",
  problemStatement:
    "Given an undirected unweighted graph and a starting vertex (A–G), visit every reachable vertex in breadth-first order and record its shortest-hop distance from the start.",
  constraints: ["Start vertex must be one of A, B, C, D, E, F, G", "Neighbors are visited in alphabetical order"],
  intuition:
    "A FIFO queue ensures every vertex at distance d is expanded before any vertex at distance d + 1. Marking vertices discovered at enqueue time prevents duplicate queue entries and infinite cycles.",
  bruteForce: {
    title: "Iterative Deepening DFS",
    summary: "Run depth-limited DFS repeatedly with limit 0, 1, 2, ... to visit layer by layer.",
    timeComplexity: "O(V × (V + E)) worst case",
    spaceComplexity: "O(V)",
  },
  optimal: {
    title: "Queue-Based BFS",
    summary: "Mark visited on discovery and enqueue neighbors once.",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
  },
  complexity: {
    bestTime: "O(V + E)",
    averageTime: "O(V + E)",
    worstTime: "O(V + E)",
    space: "O(V) for visited set and queue",
  },
  tradeOffs: [
    "Guarantees shortest paths in unweighted graphs.",
    "Can use more peak memory than DFS on very wide graphs.",
  ],
  edgeCases: [
    "Starting from a central hub (E) finishes in fewer layers than starting from an endpoint (A).",
    "Cycles are safely handled by marking visited at enqueue time rather than dequeue time.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    { key: "start", label: "Start vertex", placeholder: "A", helperText: "Choose A, B, C, D, E, F, or G." },
  ],
  defaultRawInput: { start: "A" },
  presetInputs: [
    { label: "From A", raw: { start: "A" } },
    { label: "From E (Hub)", raw: { start: "E" } },
    { label: "From G", raw: { start: "G" } },
  ],
  buildTraceFromRaw(raw) {
    const start = raw.start.trim().toUpperCase();
    if (!DEFAULT_ADJ[start]) {
      return { ok: false, error: "Choose a valid vertex: A, B, C, D, E, F, or G." };
    }
    return { ok: true, trace: traceBfs(start) };
  },
};
