import assert from "node:assert/strict";
import test from "node:test";
import { STRIVER_SHEET } from "../striverSheet.ts";
import { LAB_ENGINES, resolveLessonById, ALL_ENGINES } from "../lessonResolver.ts";
import { getEnhancementById } from "../codeSnippets.ts";
import {
  kadaneOracle,
  traceKadane,
  slidingWindowOracle,
  traceSlidingWindow,
  mergeSortOracle,
  traceMergeSort,
  quickSortOracle,
  traceQuickSort,
  frequencyMapOracle,
  tracePrefixFrequency,
  kmpLpsOracle,
  traceKmpLps,
} from "../labs/arrayLabs.ts";
import {
  sieveOracle,
  traceSieve,
  countSetBitsOracle,
  traceBitManipulation,
  gcdOracle,
  traceGcd,
  spiralOracle,
  traceMatrixSpiral,
  gridBfsOracle,
  traceGridBfs,
} from "../labs/mathBitsMatrixLabs.ts";
import {
  llMiddleOracle,
  traceLlFastSlow,
  nextGreaterOracle,
  traceMonotonicStack,
  traceQueueFifo,
  subsetsOracle,
  traceRecursionSubsets,
} from "../labs/linearRecLabs.ts";
import {
  bstSearchOracle,
  traceBstSearch,
  heapSortOracle,
  traceHeapSort,
  topoSortOracle,
  traceGraphDfsTopo,
  dijkstraOracle,
  traceDijkstra,
  lcsOracle,
  traceDpLcs,
  coinChangeOracle,
  traceDpCoinChange,
} from "../labs/treeGraphDpLabs.ts";

test("ALL 419 Striver A2Z problems resolve to a runnable visual workspace with valid default trace", () => {
  assert.equal(STRIVER_SHEET.length, 419);
  const distribution: Record<string, number> = {};
  for (const problem of STRIVER_SHEET) {
    const resolved = resolveLessonById(problem.id);
    assert.ok(resolved, `Missing resolved lesson for ${problem.id}`);
    distribution[resolved.engineId] = (distribution[resolved.engineId] ?? 0) + 1;
  }
  assert.ok(Object.keys(distribution).length >= 20, "Problems should spread across many distinct engines");
  // Verify every unique engine runs its default input cleanly
  for (const engine of ALL_ENGINES) {
    const res = engine.buildTraceFromRaw(engine.defaultRawInput);
    assert.equal(res.ok, true, `Engine ${engine.id} failed default trace`);
    assert.ok(res.trace.snapshots.length >= 2, `Engine ${engine.id} produced < 2 snapshots`);
  }
});

test("Every lab engine has C++, Java, and Python code covering every emitted snapshot line", () => {
  for (const engine of LAB_ENGINES) {
    const enh = getEnhancementById(engine.id);
    assert.ok(enh, `Missing multi-language code for ${engine.id}`);
    const res = engine.buildTraceFromRaw(engine.defaultRawInput);
    assert.equal(res.ok, true);
    for (const lang of ["cpp", "java", "python"] as const) {
      const lines = enh.code.lines[lang];
      assert.ok(lines.length > 0, `${engine.id} missing ${lang} lines`);
      for (const snap of res.trace.snapshots) {
        const mapped = enh.code.lineMap?.[lang]?.[snap.codeLine] ?? snap.codeLine;
        assert.ok(
          mapped >= 1 && mapped <= lines.length,
          `${engine.id} [${lang}] line ${mapped} out of range 1..${lines.length}`
        );
      }
    }
  }
});

test("Array, Sort, Window, Hashing, and KMP lab oracles match traces", () => {
  const arr = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  assert.equal(traceKadane(arr).finalResult, kadaneOracle(arr));
  assert.equal(traceKadane([-8, -3, -6, -2]).finalResult, -2);

  assert.equal(traceSlidingWindow([2, 5, 1, 8, 2, 9, 1], 3).finalResult, slidingWindowOracle([2, 5, 1, 8, 2, 9, 1], 3));
  assert.deepEqual(traceMergeSort([38, 27, 43, 3, 9, 82, 10]).finalResult, mergeSortOracle([38, 27, 43, 3, 9, 82, 10]));
  assert.deepEqual(traceQuickSort([10, 7, 8, 9, 1, 5, 5]).finalResult, quickSortOracle([10, 7, 8, 9, 1, 5, 5]));
  assert.deepEqual(tracePrefixFrequency([2, 3, 2, 5, 3, 2]).finalResult, frequencyMapOracle([2, 3, 2, 5, 3, 2]));
  assert.deepEqual(traceKmpLps("ababcab").finalResult, kmpLpsOracle("ababcab"));
});

test("Sieve, Bit, GCD, Spiral Matrix, and Grid BFS lab oracles match traces", () => {
  assert.deepEqual(traceSieve(30).finalResult, sieveOracle(30));
  assert.equal(traceBitManipulation(173).finalResult, countSetBitsOracle(173));
  assert.equal(traceBitManipulation(0).finalResult, 0);
  assert.equal(traceGcd(108, 42).finalResult, gcdOracle(108, 42));
  const mat = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  assert.deepEqual(traceMatrixSpiral(3).finalResult, spiralOracle(mat));
  const grid = [
    [1, 1, 0],
    [0, 1, 0],
    [1, 0, 1],
  ];
  assert.equal(traceGridBfs(grid).finalResult, gridBfsOracle(grid));
});

test("Linked List, Stack, Queue, and Recursion lab oracles match traces", () => {
  assert.equal(traceLlFastSlow([10, 20, 30, 40, 50, 60]).finalResult, llMiddleOracle([10, 20, 30, 40, 50, 60]));
  assert.equal(traceLlFastSlow([1, 2, 3, 4, 5]).finalResult, llMiddleOracle([1, 2, 3, 4, 5]));
  assert.deepEqual(traceMonotonicStack([2, 1, 2, 4, 3]).finalResult, nextGreaterOracle([2, 1, 2, 4, 3]));
  assert.deepEqual(traceQueueFifo([12, 24, 36]).finalResult, [12, 24, 36]);
  assert.deepEqual(traceRecursionSubsets([1, 2, 3]).finalResult, subsetsOracle([1, 2, 3]));
});

test("BST, Heap Sort, Graph Topo, Dijkstra, 2D LCS, and Coin Change lab oracles match traces", () => {
  assert.equal(traceBstSearch([4, 8, 12, 16, 20], 16).finalResult, bstSearchOracle([4, 8, 12, 16, 20], 16));
  assert.equal(traceBstSearch([4, 8, 12, 16, 20], 15).finalResult, false);
  assert.deepEqual(traceHeapSort([12, 4, 19, 7, 25, 2]).finalResult, heapSortOracle([12, 4, 19, 7, 25, 2]));

  const topo = traceGraphDfsTopo().finalResult as number[];
  const dagEdges: [number, number][] = [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [2, 5], [4, 5]];
  assert.equal(topo.length, topoSortOracle(6, dagEdges).length);
  for (const [u, v] of dagEdges) {
    assert.ok(topo.indexOf(u) < topo.indexOf(v), `Edge ${u}->${v} violated topological order`);
  }

  const wEdges: [number, number, number][] = [
    [0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5], [3, 4, 3], [2, 4, 10],
  ];
  assert.deepEqual(traceDijkstra(0).finalResult, dijkstraOracle(5, wEdges, 0));
  assert.equal(traceDpLcs("abcde", "aceb").finalResult, lcsOracle("abcde", "aceb"));
  assert.equal(traceDpCoinChange([1, 3, 4], 6).finalResult, coinChangeOracle([1, 3, 4], 6));
  assert.equal(traceDpCoinChange([2, 5], 3).finalResult, -1);
});

test("Snapshots remain strictly immutable across later mutations", () => {
  const trace = traceMergeSort([9, 3, 7, 1, 5]);
  const first = JSON.stringify(trace.snapshots[0].state);
  const last = JSON.stringify(trace.snapshots[trace.snapshots.length - 1].state);
  assert.notEqual(first, last);
});
