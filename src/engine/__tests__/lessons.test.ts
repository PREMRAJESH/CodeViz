import assert from "node:assert/strict";
import { test } from "node:test";
import { bfsDistancesOracle, bfsGraphLesson, DEFAULT_ADJ, traceBfs } from "../algorithms/bfsGraph.ts";
import { binarySearchOracle, traceBinarySearch } from "../algorithms/binarySearch.ts";
import {
  getTreeCodeLines,
  traceBinaryTreeTraversal,
  treeTraversalOracle,
  type TraversalOrder,
} from "../algorithms/binaryTreeTraversal.ts";
import { bubbleSortOracle, traceBubbleSort } from "../algorithms/bubbleSort.ts";
import { climbStairsOracle, climbingStairsLesson, traceClimbingStairs } from "../algorithms/climbingStairs.ts";
import {
  buildMaxHeapOracle,
  isValidMaxHeap,
  traceHeapify,
} from "../algorithms/heapify.ts";
import {
  reverseListOracle,
  traceLinkedListReversal,
} from "../algorithms/linkedListReversal.ts";
import { traceTrie, trieLesson, trieSearchOracle } from "../algorithms/trieLesson.ts";
import { traceTwoSum, twoSumLesson, twoSumOracle } from "../algorithms/twoSum.ts";
import { traceValidParentheses, validParenthesesLesson, validParensOracle } from "../algorithms/validParentheses.ts";
import { LESSONS } from "../lessons.ts";
import type { Snapshot } from "../types.ts";

/** Deterministic PRNG (Mulberry32) so tests are reproducible. */
function makeRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomIntArray(rng: () => number, len: number, min = -50, max = 50): number[] {
  const out: number[] = [];
  for (let i = 0; i < len; i++) {
    out.push(Math.floor(rng() * (max - min + 1)) + min);
  }
  return out;
}

function assertCommonTraceInvariants(
  snapshots: Snapshot[],
  codeLineCount: number,
  label: string
) {
  assert.ok(snapshots.length >= 2, `${label}: trace must have at least init and result snapshots`);

  for (let i = 0; i < snapshots.length; i++) {
    const s = snapshots[i];
    assert.equal(s.stepIndex, i, `${label}: stepIndex must match index`);
    assert.ok(
      s.codeLine >= 1 && s.codeLine <= codeLineCount,
      `${label}: codeLine ${s.codeLine} out of range 1..${codeLineCount}`
    );
    assert.ok(s.narration.whatChanged.trim().length > 0, `${label}: empty whatChanged at step ${i}`);
    assert.ok(s.narration.why.trim().length > 0, `${label}: empty why at step ${i}`);
    assert.ok(s.narration.whatNext.trim().length > 0, `${label}: empty whatNext at step ${i}`);
    assert.ok(s.narration.short.trim().length > 0, `${label}: empty short narration at step ${i}`);
    assert.ok(s.narration.detailed.trim().length > 0, `${label}: empty detailed narration at step ${i}`);

    // Ensure counters are finite non-negative numbers.
    for (const [key, val] of Object.entries(s.counters)) {
      assert.ok(Number.isFinite(val) && val >= 0, `${label}: invalid counter ${key}=${val}`);
    }
  }
}

test("Bubble Sort matches oracle on edge + 60 random inputs and keeps immutable snapshots", () => {
  const rng = makeRng(101);
  const edgeCases = [
    [],
    [42],
    [1, 2, 3, 4, 5],
    [5, 4, 3, 2, 1],
    [7, 3, 7, 1, 3, 2],
    [-10, 0, 5, -20, 5],
  ];

  for (const input of edgeCases) {
    const trace = traceBubbleSort(input);
    const expected = bubbleSortOracle(input);
    assert.deepEqual(trace.finalResult, expected);
    assertCommonTraceInvariants(trace.snapshots, LESSONS[0].codeLines.length, `bubble(${input})`);

    // Deterministic replay check
    const replay = traceBubbleSort(input);
    assert.deepEqual(replay.snapshots, trace.snapshots);

    // Monotonic comparisons & swaps
    for (let i = 1; i < trace.snapshots.length; i++) {
      assert.ok(
        trace.snapshots[i].counters.comparisons >= trace.snapshots[i - 1].counters.comparisons
      );
      assert.ok(trace.snapshots[i].counters.swaps >= trace.snapshots[i - 1].counters.swaps);
    }

    // Element identity preservation
    const initIds = trace.snapshots[0].state.items.map((x) => x.id).sort();
    for (const snap of trace.snapshots) {
      assert.deepEqual(snap.state.items.map((x) => x.id).sort(), initIds);
    }
  }

  // Immutability check: mutating snapshot 0 MUST NOT alter later snapshots
  const immut = traceBubbleSort([64, 34, 25, 12, 22, 11, 90]);
  const laterBefore = JSON.stringify(immut.snapshots[immut.snapshots.length - 1].state.items);
  immut.snapshots[0].state.items[0].value = -99999;
  const laterAfter = JSON.stringify(immut.snapshots[immut.snapshots.length - 1].state.items);
  assert.equal(laterBefore, laterAfter, "Bubble Sort snapshots must not share array references");

  for (let t = 0; t < 60; t++) {
    const arr = randomIntArray(rng, Math.floor(rng() * 13));
    const trace = traceBubbleSort(arr);
    assert.deepEqual(trace.finalResult, bubbleSortOracle(arr));
    assert.deepEqual(
      trace.snapshots[trace.snapshots.length - 1].state.sorted.length,
      arr.length
    );
  }
});

test("Binary Search matches oracle on edge + 60 random sorted inputs", () => {
  const rng = makeRng(202);
  const edgeCases: { arr: number[]; target: number }[] = [
    { arr: [], target: 5 },
    { arr: [7], target: 7 },
    { arr: [7], target: 8 },
    { arr: [10, 20, 30, 40, 50], target: 10 },
    { arr: [10, 20, 30, 40, 50], target: 50 },
    { arr: [10, 20, 30, 40, 50], target: 5 },
    { arr: [10, 20, 30, 40, 50], target: 55 },
    { arr: [-10, -5, 0, 5, 10], target: 0 },
  ];

  for (const { arr, target } of edgeCases) {
    const trace = traceBinarySearch(arr, target);
    const oracleIdx = binarySearchOracle(arr, target);
    assert.equal(trace.finalResult, oracleIdx);
    assertCommonTraceInvariants(
      trace.snapshots,
      LESSONS[1].codeLines.length,
      `bsearch(${arr},${target})`
    );
    assert.deepEqual(traceBinarySearch(arr, target).snapshots, trace.snapshots);
  }

  for (let t = 0; t < 60; t++) {
    // Use unique sorted integers so binary search index matches linear indexOf unambiguously.
    const unique = Array.from(new Set(randomIntArray(rng, Math.floor(rng() * 16), -60, 60))).sort(
      (a, b) => a - b
    );
    const target =
      unique.length > 0 && rng() > 0.35
        ? unique[Math.floor(rng() * unique.length)]
        : Math.floor(rng() * 140) - 70;
    const trace = traceBinarySearch(unique, target);
    assert.equal(trace.finalResult, binarySearchOracle(unique, target));
  }
});

test("Linked List Reversal matches oracle on edge + 60 random lists and preserves node IDs", () => {
  const rng = makeRng(303);
  const edgeCases = [[], [99], [1, 2], [10, 20, 30, 40, 50], [4, 4, 2, 4], [-3, 0, 7]];

  for (const input of edgeCases) {
    const trace = traceLinkedListReversal(input);
    assert.deepEqual(trace.finalResult, reverseListOracle(input));
    assertCommonTraceInvariants(trace.snapshots, LESSONS[2].codeLines.length, `ll(${input})`);
    assert.deepEqual(traceLinkedListReversal(input).snapshots, trace.snapshots);

    const initIds = trace.snapshots[0].state.nodes.map((n) => n.id).sort();
    for (const snap of trace.snapshots) {
      assert.deepEqual(snap.state.nodes.map((n) => n.id).sort(), initIds);
    }
  }

  // Immutability check
  const immut = traceLinkedListReversal([1, 2, 3, 4]);
  const lastBefore = JSON.stringify(immut.snapshots[immut.snapshots.length - 1].state.nodes);
  immut.snapshots[0].state.nodes[0].nextId = "BROKEN";
  assert.equal(
    JSON.stringify(immut.snapshots[immut.snapshots.length - 1].state.nodes),
    lastBefore,
    "Linked list snapshots must be deep-cloned"
  );

  for (let t = 0; t < 60; t++) {
    const list = randomIntArray(rng, Math.floor(rng() * 10));
    const trace = traceLinkedListReversal(list);
    assert.deepEqual(trace.finalResult, reverseListOracle(list));
  }
});

test("Binary Tree Traversal matches iterative oracle across inorder/preorder/postorder", () => {
  const rng = makeRng(404);
  const orders: TraversalOrder[] = ["inorder", "preorder", "postorder"];
  const edgeTrees: (number | null)[][] = [
    [],
    [10],
    [4, 2, 6, 1, 3, 5, 7],
    [1, 2, 3, null, 5, 6, null],
    [1, 2, null, 3, null, null, null],
  ];

  for (const order of orders) {
    const lineCount = getTreeCodeLines(order).length;
    for (const tree of edgeTrees) {
      const trace = traceBinaryTreeTraversal(tree, order);
      const expected = treeTraversalOracle(tree, order);
      assert.deepEqual(trace.finalResult, expected);
      assertCommonTraceInvariants(trace.snapshots, lineCount, `tree(${order},${tree})`);
      assert.deepEqual(traceBinaryTreeTraversal(tree, order).snapshots, trace.snapshots);
    }

    for (let t = 0; t < 20; t++) {
      const len = 1 + Math.floor(rng() * 14);
      const tree: (number | null)[] = [];
      for (let i = 0; i < len; i++) {
        if (i === 0 || rng() > 0.25) {
          tree.push(Math.floor(rng() * 199) - 99);
        } else {
          tree.push(null);
        }
      }
      const trace = traceBinaryTreeTraversal(tree, order);
      assert.deepEqual(trace.finalResult, treeTraversalOracle(tree, order));
    }
  }
});

test("Heapify satisfies max-heap property, matches oracle, and preserves element identity", () => {
  const rng = makeRng(505);
  const edgeCases = [
    [],
    [5],
    [3, 9],
    [4, 10, 3, 5, 1, 8, 12],
    [1, 2, 3, 4, 5, 6, 7],
    [90, 64, 50, 12, 22, 11, 25],
    [5, 5, 9, 5, 2, 9, 1],
    [-10, -2, -30, -1, 0],
  ];

  for (const input of edgeCases) {
    const trace = traceHeapify(input);
    const result = trace.finalResult as number[];
    assert.ok(isValidMaxHeap(result), `Result ${result} is not a valid max-heap`);
    assert.deepEqual(result, buildMaxHeapOracle(input));
    assertCommonTraceInvariants(trace.snapshots, LESSONS[4].codeLines.length, `heap(${input})`);
    assert.deepEqual(traceHeapify(input).snapshots, trace.snapshots);

    const initIds = trace.snapshots[0].state.items.map((x) => x.id).sort();
    for (const snap of trace.snapshots) {
      assert.deepEqual(snap.state.items.map((x) => x.id).sort(), initIds);
    }
  }

  for (let t = 0; t < 60; t++) {
    const arr = randomIntArray(rng, Math.floor(rng() * 15));
    const trace = traceHeapify(arr);
    const result = trace.finalResult as number[];
    assert.ok(isValidMaxHeap(result), `Random heap failed: ${arr} -> ${result}`);
    assert.deepEqual(result, buildMaxHeapOracle(arr));
  }
});

test("Two Sum matches brute-force oracle on edge + 50 random inputs and keeps immutable snapshots", () => {
  const rng = makeRng(606);
  const edgeCases: { nums: number[]; target: number }[] = [
    { nums: [], target: 5 },
    { nums: [3], target: 6 },
    { nums: [3, 3], target: 6 },
    { nums: [3, 11, 2, 15, 7], target: 9 },
    { nums: [-4, 5, 1, 8, 4], target: 0 },
    { nums: [1, 4, 6, 9], target: 20 },
  ];

  for (const { nums, target } of edgeCases) {
    const trace = traceTwoSum(nums, target);
    const oracle = twoSumOracle(nums, target);
    assert.deepEqual(trace.finalResult, oracle);
    assertCommonTraceInvariants(trace.snapshots, twoSumLesson.codeLines.length, `twoSum(${nums},${target})`);
  }

  for (let t = 0; t < 50; t++) {
    const nums = randomIntArray(rng, Math.floor(rng() * 14), -20, 20);
    const target = Math.floor(rng() * 41) - 20;
    const trace = traceTwoSum(nums, target);
    assert.deepEqual(trace.finalResult, twoSumOracle(nums, target));
  }
});

test("Valid Parentheses matches iterative reduction oracle on edge + 40 random strings", () => {
  const rng = makeRng(707);
  const edges = ["", "()", "({[]})[]", "([)]", "(([]", ")", "]{}", "(((())))", "[]{}()"];
  for (const s of edges) {
    const trace = traceValidParentheses(s);
    assert.equal(trace.finalResult, validParensOracle(s));
    assertCommonTraceInvariants(trace.snapshots, validParenthesesLesson.codeLines.length, `paren(${s})`);
  }

  const chars = "()[]{}";
  for (let t = 0; t < 40; t++) {
    const len = Math.floor(rng() * 12);
    let s = "";
    for (let i = 0; i < len; i++) s += chars[Math.floor(rng() * chars.length)];
    const trace = traceValidParentheses(s);
    assert.equal(trace.finalResult, validParensOracle(s));
  }
});

test("Graph BFS matches independent distance oracle from every vertex", () => {
  for (const start of Object.keys(DEFAULT_ADJ)) {
    const trace = traceBfs(start);
    const result = trace.finalResult as { order: string[]; distances: Record<string, number> };
    const oracleDist = bfsDistancesOracle(start, DEFAULT_ADJ);
    assert.deepEqual(result.distances, oracleDist);
    assert.equal(result.order[0], start);
    assert.equal(result.order.length, Object.keys(DEFAULT_ADJ).length);
    assertCommonTraceInvariants(trace.snapshots, bfsGraphLesson.codeLines.length, `bfs(${start})`);
  }
});

test("Climbing Stairs DP matches O(1) Fibonacci oracle for n = 0..15", () => {
  for (let n = 0; n <= 15; n++) {
    const trace = traceClimbingStairs(n);
    assert.equal(trace.finalResult, climbStairsOracle(n));
    assertCommonTraceInvariants(trace.snapshots, climbingStairsLesson.codeLines.length, `dp(${n})`);
  }
});

test("Trie Insert & Search matches Set oracle on shared prefixes, missing words, and duplicates", () => {
  const cases: { words: string[]; query: string }[] = [
    { words: ["cat", "car", "cap", "dog"], query: "car" },
    { words: ["cat", "car", "cap"], query: "ca" },
    { words: ["cat", "car", "dog"], query: "bat" },
    { words: ["app", "app", "apple"], query: "app" },
    { words: ["apple"], query: "app" },
    { words: [], query: "a" },
  ];
  for (const { words, query } of cases) {
    const trace = traceTrie(words, query);
    assert.equal(trace.finalResult, trieSearchOracle(words, query));
    assertCommonTraceInvariants(trace.snapshots, trieLesson.codeLines.length, `trie(${words},${query})`);
  }
});
