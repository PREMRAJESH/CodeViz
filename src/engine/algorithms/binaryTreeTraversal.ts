import { deepClone, parseLevelOrderTree } from "../clone.ts";
import {
  treeDone,
  treeEnterNode,
  treeInit,
  treeReturnNode,
  treeVisitNode,
} from "../narration.ts";
import type {
  BinaryTreeState,
  CallStackFrame,
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
  TreeNodeState,
} from "../types.ts";

export type TraversalOrder = "inorder" | "preorder" | "postorder";

export interface BinaryTreeInput {
  tree: string;
  order: TraversalOrder;
}

const CODE_LINES_BY_ORDER: Record<TraversalOrder, string[]> = {
  inorder: [
    "function inorder(node, out = []) {",
    "  if (node === null) return out;",
    "  inorder(node.left, out);",
    "  out.push(node.val);",
    "  inorder(node.right, out);",
    "  return out;",
    "}",
  ],
  preorder: [
    "function preorder(node, out = []) {",
    "  if (node === null) return out;",
    "  out.push(node.val);",
    "  preorder(node.left, out);",
    "  preorder(node.right, out);",
    "  return out;",
    "}",
  ],
  postorder: [
    "function postorder(node, out = []) {",
    "  if (node === null) return out;",
    "  postorder(node.left, out);",
    "  postorder(node.right, out);",
    "  out.push(node.val);",
    "  return out;",
    "}",
  ],
};

function buildTreeNodes(levelOrder: (number | null)[]): {
  rootId: string | null;
  nodes: TreeNodeState[];
} {
  if (levelOrder.length === 0 || levelOrder[0] === null) {
    return { rootId: null, nodes: [] };
  }

  const nodeMap = new Map<number, TreeNodeState>();
  const nodes: TreeNodeState[] = [];

  for (let i = 0; i < levelOrder.length; i++) {
    const val = levelOrder[i];
    if (val === null) continue;
    // Parent must exist if i > 0
    if (i > 0) {
      const parentIdx = Math.floor((i - 1) / 2);
      if (!nodeMap.has(parentIdx)) continue;
    }
    const id = `t-${i}`;
    const node: TreeNodeState = { id, value: val, leftId: null, rightId: null, x: 50, y: 12 };
    nodeMap.set(i, node);
    nodes.push(node);
  }

  for (const [idx, node] of nodeMap.entries()) {
    const left = nodeMap.get(2 * idx + 1);
    const right = nodeMap.get(2 * idx + 2);
    node.leftId = left ? left.id : null;
    node.rightId = right ? right.id : null;
  }

  const byId = new Map(nodes.map((n) => [n.id, n]));
  const rootId = nodeMap.get(0)?.id ?? null;

  // Assign clean non-overlapping coordinates using inorder rank for X and depth for Y.
  let rank = 0;
  let maxDepth = 0;
  const depths = new Map<string, number>();

  const layout = (id: string | null, depth: number) => {
    if (!id) return;
    const node = byId.get(id);
    if (!node) return;
    maxDepth = Math.max(maxDepth, depth);
    depths.set(id, depth);
    layout(node.leftId, depth + 1);
    node.x = rank++;
    layout(node.rightId, depth + 1);
  };
  layout(rootId, 0);

  const count = nodes.length;
  for (const node of nodes) {
    const d = depths.get(node.id) ?? 0;
    node.x = count <= 1 ? 50 : 10 + (node.x / (count - 1)) * 80;
    node.y = maxDepth === 0 ? 50 : 14 + (d / maxDepth) * 70;
  }

  return { rootId, nodes };
}

/** Independent iterative oracle for DFS tree traversal verification. */
export function treeTraversalOracle(
  levelOrder: (number | null)[],
  order: TraversalOrder
): number[] {
  const { rootId, nodes } = buildTreeNodes(levelOrder);
  if (!rootId) return [];
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const out: number[] = [];

  if (order === "preorder") {
    const stack: string[] = [rootId];
    while (stack.length > 0) {
      const id = stack.pop()!;
      const n = byId.get(id)!;
      out.push(n.value);
      if (n.rightId) stack.push(n.rightId);
      if (n.leftId) stack.push(n.leftId);
    }
    return out;
  }

  if (order === "inorder") {
    const stack: string[] = [];
    let curr: string | null = rootId;
    while (curr !== null || stack.length > 0) {
      while (curr !== null) {
        stack.push(curr);
        curr = byId.get(curr)!.leftId;
      }
      const id = stack.pop()!;
      const n = byId.get(id)!;
      out.push(n.value);
      curr = n.rightId;
    }
    return out;
  }

  // Iterative postorder using two stacks
  const s1: string[] = [rootId];
  const s2: string[] = [];
  while (s1.length > 0) {
    const id = s1.pop()!;
    const n = byId.get(id)!;
    s2.push(id);
    if (n.leftId) s1.push(n.leftId);
    if (n.rightId) s1.push(n.rightId);
  }
  while (s2.length > 0) {
    out.push(byId.get(s2.pop()!)!.value);
  }
  return out;
}

export function traceBinaryTreeTraversal(
  levelOrder: (number | null)[],
  order: TraversalOrder
): LessonTraceResult<BinaryTreeState> {
  const { rootId, nodes } = buildTreeNodes(levelOrder);
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const visitedIds = new Set<string>();
  const output: number[] = [];
  const callStack: CallStackFrame[] = [];
  let maxDepth = 0;
  let calls = 0;
  const snapshots: Snapshot<BinaryTreeState>[] = [];

  const record = (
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
        order,
        rootId,
        nodes: deepClone(nodes),
        activeId,
        visitedIds: Array.from(visitedIds),
        output: [...output],
        callStack: deepClone(callStack),
      },
      counters: {
        visited: visitedIds.size,
        calls,
        stackDepth: callStack.length,
        maxDepth,
      },
      variables: {
        order,
        activeNode: activeId ? byId.get(activeId)?.value ?? null : "null",
        output: `[${output.join(", ")}]`,
      },
      narration,
      result,
    });
  };

  record("setup", "INIT", 1, null, treeInit(order, nodes.length));

  const dfs = (id: string | null, depth: number) => {
    if (!id) return;
    const node = byId.get(id);
    if (!node) return;

    calls++;
    maxDepth = Math.max(maxDepth, depth);
    const frame: CallStackFrame = {
      id: `frame-${id}`,
      label: `${order}(${node.value})`,
      nodeValue: node.value,
      phase: "enter",
      depth,
    };
    callStack.push(frame);
    record("execute", "ENTER_NODE", 1, id, treeEnterNode(node.value, order, depth));

    const visit = () => {
      frame.phase = "visit";
      visitedIds.add(id);
      output.push(node.value);
      const visitLine = order === "preorder" ? 3 : order === "inorder" ? 4 : 5;
      record("execute", "VISIT_NODE", visitLine, id, treeVisitNode(node.value, output, order));
    };

    if (order === "preorder") {
      visit();
      dfs(node.leftId, depth + 1);
      dfs(node.rightId, depth + 1);
    } else if (order === "inorder") {
      dfs(node.leftId, depth + 1);
      visit();
      dfs(node.rightId, depth + 1);
    } else {
      dfs(node.leftId, depth + 1);
      dfs(node.rightId, depth + 1);
      visit();
    }

    frame.phase = "return";
    callStack.pop();
    record("execute", "RETURN_NODE", 6, id, treeReturnNode(node.value));
  };

  dfs(rootId, 1);

  record("result", "TRAVERSAL_COMPLETE", 6, null, treeDone(order, output), [...output]);

  return {
    snapshots,
    outputSummary: `[${output.join(", ")}]`,
    finalResult: [...output],
  };
}

export const binaryTreeTraversalLesson: LessonDefinition<BinaryTreeInput, BinaryTreeState> = {
  id: "binary-tree-traversal",
  sectionSlug: "binary-trees",
  sectionName: "Binary Trees",
  title: "Binary Tree Traversal",
  pattern: "Recursive DFS (In / Pre / Post)",
  visualType: "binary-tree",
  status: "tested",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(h)",
  tagline: "Watch the call stack unwind across Inorder, Preorder, and Postorder DFS.",
  problemStatement:
    "Given the root of a binary tree, visit every node exactly once using depth-first search (Inorder: Left-Root-Right, Preorder: Root-Left-Right, or Postorder: Left-Right-Root) and return the visited values.",
  constraints: [
    "Level-order input supports integers and 'null' placeholders (up to 15 entries)",
    "Root cannot be null when list is non-empty",
  ],
  intuition:
    "All three DFS orders follow the exact same tree walk — the only difference is *when* you record the current node relative to recursing into its left and right subtrees: before both (Preorder), between them (Inorder), or after both (Postorder).",
  bruteForce: {
    title: "Recursive DFS",
    summary: "Directly mirrors the mathematical definition of a binary tree using the call stack.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h) stack height",
  },
  optimal: {
    title: "Morris Traversal (or Iterative Stack)",
    summary: "An explicit stack avoids deep recursion overflow; Morris threading achieves O(1) extra space by temporarily linking predecessors.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(h) iterative · O(1) Morris",
  },
  complexity: {
    bestTime: "O(n) — every node must be visited",
    averageTime: "O(n)",
    worstTime: "O(n)",
    space: "O(h) where h is tree height (O(log n) balanced, O(n) skewed)",
  },
  tradeOffs: [
    "Inorder produces sorted output on a Binary Search Tree.",
    "Preorder preserves root-first structure, making it ideal for serializing/cloning trees.",
    "Postorder processes children before parents, ideal for deletion, subtree heights, and expression evaluation.",
  ],
  edgeCases: [
    "Empty tree — returns [].",
    "Single root node [10] — all three orders return [10].",
    "Left-skewed or right-skewed tree — call stack grows to O(n).",
    "Sparse tree with null gaps — missing children are skipped safely.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES_BY_ORDER.inorder,
  inputFields: [
    {
      key: "tree",
      label: "Level-order tree",
      placeholder: "4, 2, 6, 1, 3, 5, 7",
      helperText: "Use commas and 'null' for missing nodes (up to 15 entries).",
    },
  ],
  defaultRawInput: { tree: "4, 2, 6, 1, 3, 5, 7", order: "inorder" },
  presetInputs: [
    { label: "Balanced (Inorder)", raw: { tree: "4, 2, 6, 1, 3, 5, 7", order: "inorder" } },
    { label: "Balanced (Preorder)", raw: { tree: "4, 2, 6, 1, 3, 5, 7", order: "preorder" } },
    { label: "Balanced (Postorder)", raw: { tree: "4, 2, 6, 1, 3, 5, 7", order: "postorder" } },
    { label: "Sparse Tree", raw: { tree: "1, 2, 3, null, 5, 6, null", order: "inorder" } },
  ],
  buildTraceFromRaw(raw) {
    const parsed = parseLevelOrderTree(raw.tree, 15);
    if (!parsed.ok) return parsed;
    const order: TraversalOrder =
      raw.order === "preorder" || raw.order === "postorder" ? raw.order : "inorder";
    return { ok: true, trace: traceBinaryTreeTraversal(parsed.values, order) };
  },
};

export function getTreeCodeLines(order: TraversalOrder): string[] {
  return CODE_LINES_BY_ORDER[order];
}
