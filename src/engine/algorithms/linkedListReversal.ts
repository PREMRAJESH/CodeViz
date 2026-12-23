import { deepClone, parseIntegerList } from "../clone.ts";
import {
  listAdvance,
  listDone,
  listFlipPointer,
  listInit,
  listSaveNext,
} from "../narration.ts";
import type {
  LessonDefinition,
  LessonTraceResult,
  LinkedListNodeState,
  LinkedListState,
  Snapshot,
} from "../types.ts";

export interface LinkedListInput {
  list: string;
}

const CODE_LINES = [
  "function reverseList(head) {",
  "  let prev = null;",
  "  let curr = head;",
  "  while (curr !== null) {",
  "    const next = curr.next;",
  "    curr.next = prev;",
  "    prev = curr;",
  "    curr = next;",
  "  }",
  "  return prev;",
  "}",
];

/** Independent oracle for verifying linked list reversal. */
export function reverseListOracle(values: number[]): number[] {
  return [...values].reverse();
}

export function traceLinkedListReversal(
  input: number[]
): LessonTraceResult<LinkedListState> {
  const nodes: LinkedListNodeState[] = input.map((value, idx) => ({
    id: `node-${idx}`,
    value,
    nextId: idx < input.length - 1 ? `node-${idx + 1}` : null,
    originalIndex: idx,
  }));

  const findById = (id: string | null) =>
    id === null ? null : nodes.find((n) => n.id === id) ?? null;

  let headId: string | null = nodes[0]?.id ?? null;
  let prevId: string | null = null;
  let currId: string | null = headId;
  let nextId: string | null = null;
  let flipped = 0;
  let stepsVisited = 0;
  const reversedIds = new Set<string>();

  const snapshots: Snapshot<LinkedListState>[] = [];

  const record = (
    stage: Snapshot<LinkedListState>["stage"],
    eventType: string,
    codeLine: number,
    rewiredEdge: { fromId: string; toId: string | null } | null,
    narration: Snapshot<LinkedListState>["narration"],
    result?: unknown
  ) => {
    const prevNode = findById(prevId);
    const currNode = findById(currId);
    const nextNode = findById(nextId);

    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "linked-list",
        nodes: deepClone(nodes),
        headId,
        prevId,
        currId,
        nextId,
        rewiredEdge: rewiredEdge ? { ...rewiredEdge } : null,
        reversedIds: Array.from(reversedIds),
      },
      counters: {
        pointersFlipped: flipped,
        nodesVisited: stepsVisited,
        remaining: Math.max(0, nodes.length - reversedIds.size),
      },
      variables: {
        prev: prevNode ? prevNode.value : "null",
        curr: currNode ? currNode.value : "null",
        next: nextNode ? nextNode.value : "null",
      },
      narration,
      result,
    });
  };

  record("setup", "INIT", 3, null, listInit(input));

  while (currId !== null) {
    const currNode: LinkedListNodeState | null = findById(currId);
    if (!currNode) break;
    const prevNode: LinkedListNodeState | null = findById(prevId);
    stepsVisited++;

    // Step 1: Save next
    nextId = currNode.nextId;
    const nextNode = findById(nextId);
    record(
      "execute",
      "SAVE_NEXT",
      5,
      null,
      listSaveNext(currNode.value, nextNode ? nextNode.value : null)
    );

    // Step 2: Reverse pointer
    currNode.nextId = prevId;
    reversedIds.add(currNode.id);
    flipped++;
    record(
      "execute",
      "FLIP_POINTER",
      6,
      { fromId: currNode.id, toId: prevId },
      listFlipPointer(currNode.value, prevNode ? prevNode.value : null)
    );

    // Step 3: Advance pointers
    prevId = currId;
    currId = nextId;
    const newPrevNode = findById(prevId)!;
    const newCurrNode = findById(currId);
    record(
      "execute",
      "ADVANCE",
      8,
      null,
      listAdvance(newPrevNode.value, newCurrNode ? newCurrNode.value : null)
    );
  }

  headId = prevId;

  // Traverse the ACTUAL mutated links from headId to produce result (no cheating).
  const resultValues: number[] = [];
  const seen = new Set<string>();
  let cursor = headId;
  while (cursor !== null) {
    if (seen.has(cursor)) {
      throw new Error("Cycle detected in reversed linked list");
    }
    seen.add(cursor);
    const node = findById(cursor);
    if (!node) break;
    resultValues.push(node.value);
    cursor = node.nextId;
  }

  record(
    "result",
    "REVERSE_COMPLETE",
    10,
    null,
    listDone(resultValues),
    resultValues
  );

  return {
    snapshots,
    outputSummary: resultValues.length ? `${resultValues.join(" -> ")} -> null` : "null",
    finalResult: resultValues,
  };
}

export const linkedListReversalLesson: LessonDefinition<LinkedListInput, LinkedListState> = {
  id: "linked-list-reversal",
  sectionSlug: "linked-list",
  sectionName: "Linked List",
  title: "Linked List Reversal",
  pattern: "Iterative Three-Pointer",
  visualType: "linked-list",
  status: "tested",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(1)",
  tagline: "Flip every next pointer in place using prev, curr, and next.",
  problemStatement:
    "Given the head of a singly linked list, reverse the list by reassigning each node's next pointer so the original tail becomes the new head, and return the new head.",
  constraints: [
    "0 <= nodes <= 9 (visualization limit so arrows stay clear)",
    "-999 <= node.val <= 999",
    "Must reverse links in place without creating duplicate nodes",
  ],
  intuition:
    "A singly linked list only lets you walk forward. If you overwrite curr.next immediately, you lose access to the rest of the list. Saving next = curr.next first lets you safely point curr backward to prev, then slide both pointers forward.",
  bruteForce: {
    title: "Stack / Array Rebuilding",
    summary: "Push all node values into a stack or array, then write them back in reverse order.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
  },
  optimal: {
    title: "Iterative Three-Pointer Reversal",
    summary: "Flip pointers in a single pass with three references (prev, curr, next) and zero extra node allocation.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  complexity: {
    bestTime: "O(n)",
    averageTime: "O(n)",
    worstTime: "O(n)",
    space: "O(1) auxiliary (vs O(n) for recursive reversal call stack)",
    inPlace: "Yes",
  },
  tradeOffs: [
    "Iterative reversal uses constant memory, making it safe for very long lists that would overflow recursion stacks.",
    "Careful ordering is mandatory: save next before rewriting curr.next.",
    "Preserves original node object identities (important when external references point to specific nodes).",
  ],
  edgeCases: [
    "Empty list (null) — returns null immediately.",
    "Single node [1] — points to null and returns itself.",
    "Two nodes [1, 2] — verifies head/tail swap with zero orphaned links.",
    "Duplicate values [4, 4, 2, 4] — verifies pointer identity rather than value matching.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    {
      key: "list",
      label: "Node values",
      placeholder: "10, 20, 30, 40, 50",
      helperText: "Comma-separated integers from head to tail (up to 9 nodes).",
    },
  ],
  defaultRawInput: { list: "10, 20, 30, 40, 50" },
  presetInputs: [
    { label: "5 Nodes", raw: { list: "10, 20, 30, 40, 50" } },
    { label: "2 Nodes", raw: { list: "1, 2" } },
    { label: "Single Node", raw: { list: "99" } },
    { label: "Empty List", raw: { list: "" } },
  ],
  buildTraceFromRaw(raw) {
    const parsed = parseIntegerList(raw.list, { minLen: 0, maxLen: 9, allowEmpty: true });
    if (!parsed.ok) return parsed;
    return { ok: true, trace: traceLinkedListReversal(parsed.values) };
  },
};
