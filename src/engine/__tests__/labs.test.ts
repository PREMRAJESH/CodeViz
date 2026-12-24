import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { STRIVER_SHEET, STRIVER_STEPS } from "../striverSheet.ts";
import { THEORY_NOTES } from "../theoryNotes.ts";
import { getAllProblemTheory } from "../theorySolutions.ts";
import { ALL_ENGINES, resolveLessonById, STORY_LAB_IDS } from "../lessonResolver.ts";
import { getEnhancementById } from "../codeSnippets.ts";
import { splitSpeechChunks } from "../speech.ts";
import {
  EXACT_ENGINE_SYNC_IDS,
  getAllProblemCodeIds,
  getProblemSpecificCode,
} from "../problemCode/index.ts";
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
import {
  frogJumpOracle,
  traceFrogJump,
  houseRobberOracle,
  traceHouseRobber,
  rainWaterOracle,
  traceRainWater,
  rottingOrangesOracle,
  traceRottingOranges,
  stockOracle,
  traceStockBuySell,
  nQueensOracle,
  traceNQueens,
  asteroidOracle,
  traceAsteroids,
} from "../labs/storyLabs.ts";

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

test("ALL 38 engines have C++, Java, and Python code covering every emitted snapshot line", () => {
  assert.equal(ALL_ENGINES.length, 38, "Expected 10 bespoke + 21 pattern labs + 7 story labs = 38 engines");
  for (const engine of ALL_ENGINES) {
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
          `${engine.id} [${lang}] line ${mapped} (from ${snap.codeLine}) out of range 1..${lines.length}`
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

test("All 7 dual-animation story lab oracles match traces and emit story-dual snapshots", () => {
  const frogHeights = [10, 20, 30, 10, 40, 20];
  const frogTrace = traceFrogJump(frogHeights);
  assert.equal(frogTrace.finalResult, frogJumpOracle(frogHeights));
  assert.equal(frogTrace.snapshots[0].state.kind, "story-dual");

  const houses = [2, 7, 9, 3, 1, 8, 2];
  assert.equal(traceHouseRobber(houses).finalResult, houseRobberOracle(houses));
  assert.equal(traceHouseRobber([10, 2, 3, 12]).finalResult, 22);

  const rain = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
  assert.equal(traceRainWater(rain).finalResult, rainWaterOracle(rain));
  assert.equal(traceRainWater([4, 2, 0, 3, 2, 5]).finalResult, 9);

  const crate = [[2, 1, 1, 0], [1, 1, 0, 1], [0, 1, 1, 1]];
  assert.equal(traceRottingOranges(crate).finalResult, rottingOrangesOracle(crate));
  assert.equal(traceRottingOranges([[2, 1, 0], [0, 0, 0], [0, 0, 1]]).finalResult, -1);

  const prices = [7, 1, 5, 3, 6, 4, 8, 2];
  assert.equal(traceStockBuySell(prices).finalResult, stockOracle(prices));
  assert.equal(traceStockBuySell([9, 7, 6, 4, 2]).finalResult, 0);

  assert.equal(traceNQueens(4).finalResult, nQueensOracle(4));
  assert.equal(traceNQueens(5).finalResult, nQueensOracle(5));

  const ast = [5, 10, -5, 8, -12, 3];
  assert.deepEqual(traceAsteroids(ast).finalResult, asteroidOracle(ast));
  assert.deepEqual(traceAsteroids([8, -8, 4, -4]).finalResult, []);
});

test("Story problems and audited fixes map to their expected live engines", () => {
  const expected: Record<string, string> = {
    "a2z-s16-frog-jump": "frog-jump",
    "a2z-s16-frog-jump-with-k-distances": "frog-jump",
    "a2z-s16-house-robber-max-non-adjacent-sum": "house-robber",
    "a2z-s16-house-robber-ii-circular": "house-robber",
    "a2z-s9-trapping-rain-water": "trapping-rain-water",
    "a2z-s15-rotting-oranges": "rotting-oranges",
    "a2z-s3-stock-buy-and-sell": "stock-buy-sell",
    "a2z-s16-buy-sell-stock-ii": "stock-buy-sell",
    "a2z-s7-n-queens": "n-queens",
    "a2z-s9-asteroid-collision": "asteroid-collision",
    "a2z-s12-lru-page-replacement": "queue-fifo",
    "a2z-s15-operations-to-make-network-connected": "graph-dfs-topo",
    "a2z-s3-check-if-array-is-sorted-rotated": "sliding-window-sum",
    "a2z-s3-left-rotate-array-by-one-place": "sliding-window-sum",
    "a2z-s3-left-rotate-array-by-d-places": "sliding-window-sum",
    "a2z-s3-3-sum-problem": "two-sum-hashing",
    "a2z-s3-4-sum-problem": "two-sum-hashing",
    "a2z-s15-01-matrix-nearest-1-distance": "grid-bfs-islands",
  };
  for (const [problemId, engineId] of Object.entries(expected)) {
    const resolved = resolveLessonById(problemId);
    assert.ok(resolved, `Missing ${problemId}`);
    assert.equal(resolved.engineId, engineId, `${problemId} mapped to ${resolved.engineId}, expected ${engineId}`);
  }
  assert.equal(STORY_LAB_IDS.size, 7);
});

test("All 38 engines have balanced C++/Java syntax and valid runnable Python snippets", () => {
  const pySnippets: Record<string, string> = {};
  for (const engine of ALL_ENGINES) {
    const enh = getEnhancementById(engine.id)!;
    for (const lang of ["cpp", "java"] as const) {
      const stripped = enh.code.lines[lang]
        .map((l) =>
          l
            .replace(/\/\/.*$/, "")
            .replace(/"(?:\\.|[^"\\])*"/g, '""')
            .replace(/'(?:\\.|[^'\\])*'/g, "''")
        )
        .join("\n");
      const openB = (stripped.match(/\{/g) ?? []).length;
      const closeB = (stripped.match(/\}/g) ?? []).length;
      const openP = (stripped.match(/\(/g) ?? []).length;
      const closeP = (stripped.match(/\)/g) ?? []).length;
      assert.equal(openB, closeB, `${engine.id} [${lang}] unbalanced braces`);
      assert.equal(openP, closeP, `${engine.id} [${lang}] unbalanced parens`);
    }
    const pyCode = enh.code.lines.python.join("\n");
    assert.ok(!/while .+:.*else None/.test(pyCode), `${engine.id} [python] contains suspicious while..else None loop`);
    pySnippets[engine.id] = pyCode;
  }

  // Verify real Python compilation and core execution when python3 is available
  const pyCheck = spawnSync("python3", ["--version"], { encoding: "utf-8" });
  if (pyCheck.status === 0) {
    const run = spawnSync(
      "python3",
      [
        "-c",
        `
import collections, json, signal, sys
snippets = json.load(sys.stdin)
for eid, code in snippets.items():
    compile(code, eid, "exec")
def run_expr(eid, expr):
    ns = {"deque": collections.deque}
    exec(snippets[eid], ns)
    def alarm(s, f): raise TimeoutError(f"timeout in {eid}")
    signal.signal(signal.SIGALRM, alarm)
    signal.alarm(2)
    try:
        return eval(expr, ns)
    finally:
        signal.alarm(0)
assert run_expr("bubble-sort", "bubble_sort([5, 1, 4, 2, 8])") == [1, 2, 4, 5, 8]
assert run_expr("binary-search", "binary_search([1, 3, 5, 7, 9], 7)") == 3
assert run_expr("two-sum-hashing", "two_sum([2, 7, 11, 15], 9)") == [0, 1]
assert run_expr("valid-parentheses", "is_valid('({[]})')") is True
assert run_expr("kadane-max-subarray", "max_sub_array([-2,1,-3,4,-1,2,1,-5,4])") == 6
assert run_expr("sliding-window-sum", "max_window_sum([2, 1, 5, 1, 3, 2], 3)") == 9
assert run_expr("quick-sort", "quick_sort([10, 7, 8, 9, 1, 5], 0, 5)") == [1, 5, 7, 8, 9, 10]
assert run_expr("kmp-pattern-match", "build_lps('aabaaac')") == [0, 1, 0, 1, 2, 2, 0]
assert run_expr("sieve-eratosthenes", "[i for i in range(12) if sieve(11)[i]]") == [2, 3, 5, 7, 11]
assert run_expr("matrix-spiral", "spiral([[1,2,3],[4,5,6],[7,8,9]])") == [1, 2, 3, 6, 9, 8, 7, 4, 5]
assert run_expr("dp-grid-lcs", "lcs('abcde', 'ace')") == 3
assert run_expr("dp-coin-change", "coin_change([1, 3, 4], 6)") == 2
assert run_expr("frog-jump", "frog_jump([10, 20, 30, 10])") == 20
assert run_expr("house-robber", "rob([2, 7, 9, 3, 1])") == 12
assert run_expr("trapping-rain-water", "trap([0,1,0,2,1,0,1,3,2,1,2,1])") == 6
assert run_expr("stock-buy-sell", "max_profit([7, 1, 5, 3, 6, 4])") == 5
assert run_expr("asteroid-collision", "asteroid_collision([5, 10, -5])") == [5, 10]
assert run_expr("asteroid-collision", "asteroid_collision([8, -8])") == []
assert run_expr("asteroid-collision", "asteroid_collision([10, 2, -5])") == [10]
assert run_expr("asteroid-collision", "asteroid_collision([-2, -1, 1, 2])") == [-2, -1, 1, 2]
placed = []
nq_ns = {
    "conflict": lambda r, col: any(col == pc or abs(r - pr) == abs(col - pc) for pr, pc in placed),
    "place": lambda r, col: placed.append((r, col)),
    "remove": lambda r, col: placed.pop(),
}
exec(snippets["n-queens"], nq_ns)
assert nq_ns["solve_n_queens"](4) == 2
assert nq_ns["solve_n_queens"](5) == 10
`,
      ],
      { input: JSON.stringify(pySnippets), encoding: "utf-8" }
    );
    assert.equal(run.status, 0, `Python audit failed:\n${run.stderr || run.stdout}`);
  }
});

test("Snapshots remain strictly immutable across later mutations", () => {
  const trace = traceMergeSort([9, 3, 7, 1, 5]);
  const first = JSON.stringify(trace.snapshots[0].state);
  const last = JSON.stringify(trace.snapshots[trace.snapshots.length - 1].state);
  assert.notEqual(first, last);
});

test("ALL 419 problems expose authentic title-specific C++/Java/Python code with valid syntax", () => {
  const sheetIds = new Set(STRIVER_SHEET.map((p) => p.id));
  const rawIds = getAllProblemCodeIds();
  const rawIdSet = new Set(rawIds);

  assert.equal(rawIds.length, rawIdSet.size, "Duplicate IDs in problemCode");
  for (const id of rawIds) {
    assert.ok(sheetIds.has(id), `Unknown problemCode id not in STRIVER_SHEET: ${id}`);
    assert.ok(!EXACT_ENGINE_SYNC_IDS.has(id), `Overlap between EXACT_ENGINE_SYNC_IDS and problemCode: ${id}`);
  }
  for (const id of EXACT_ENGINE_SYNC_IDS) {
    assert.ok(sheetIds.has(id), `Unknown EXACT_ENGINE_SYNC_IDS id not in STRIVER_SHEET: ${id}`);
  }

  const pySnippets: Record<string, string> = {};
  const stripCommentsAndStrings = (code: string) => {
    let out = "";
    let i = 0;
    while (i < code.length) {
      const ch = code[i];
      const next = code[i + 1];
      if (ch === "/" && next === "/") {
        while (i < code.length && code[i] !== "\n") i++;
        continue;
      }
      if (ch === "/" && next === "*") {
        i += 2;
        while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) i++;
        i += 2;
        continue;
      }
      if (ch === '"') {
        i++;
        while (i < code.length) {
          if (code[i] === "\\") { i += 2; continue; }
          if (code[i] === '"') { i++; break; }
          i++;
        }
        out += '""';
        continue;
      }
      if (ch === "'") {
        i++;
        while (i < code.length) {
          if (code[i] === "\\") { i += 2; continue; }
          if (code[i] === "'") { i++; break; }
          i++;
        }
        out += "''";
        continue;
      }
      out += ch;
      i++;
    }
    return out;
  };

  for (const p of STRIVER_SHEET) {
    const resolved = resolveLessonById(p.id);
    assert.ok(resolved, `Failed to resolve ${p.id}`);
    if (EXACT_ENGINE_SYNC_IDS.has(p.id)) {
      assert.equal(resolved.hasExactEngineSync, true, `${p.id} should be marked exact sync`);
      continue;
    }
    assert.equal(resolved.hasExactEngineSync, false, `${p.id} should use title reference code`);
    const mc = resolved.problemCode ?? getProblemSpecificCode(p.id);
    assert.ok(mc, `Missing title-specific code for ${p.id} (${p.title})`);

    for (const lang of ["cpp", "java", "python"] as const) {
      assert.ok(mc.lines[lang].length >= 2, `${p.id} [${lang}] code unexpectedly short`);
    }
    for (const lang of ["cpp", "java"] as const) {
      const cleaned = stripCommentsAndStrings(mc.lines[lang].join("\n"));
      let braces = 0, parens = 0, brackets = 0;
      for (const ch of cleaned) {
        if (ch === "{") braces++;
        else if (ch === "}") braces--;
        else if (ch === "(") parens++;
        else if (ch === ")") parens--;
        else if (ch === "[") brackets++;
        else if (ch === "]") brackets--;
        assert.ok(braces >= 0 && parens >= 0 && brackets >= 0, `${p.id} [${lang}] negative nesting`);
      }
      assert.equal(braces, 0, `${p.id} [${lang}] unbalanced {}`);
      assert.equal(parens, 0, `${p.id} [${lang}] unbalanced ()`);
      assert.equal(brackets, 0, `${p.id} [${lang}] unbalanced []`);
    }
    pySnippets[p.id] = mc.lines.python.join("\n");
  }

  // Spot-check key title-to-code semantic invariants
  const sw = getProblemSpecificCode("a2z-s1-switch-statement")!;
  assert.match(sw.lines.cpp.join("\n"), /\bswitch\b[\s\S]*\bcase\b/);
  assert.match(sw.lines.java.join("\n"), /\bswitch\b[\s\S]*\bcase\b/);
  assert.match(sw.lines.python.join("\n"), /\bmatch\b[\s\S]*\bcase\b/);

  const ifElse = getProblemSpecificCode("a2z-s1-if-else-statements")!;
  assert.match(ifElse.lines.cpp.join("\n"), /\bif\b[\s\S]*\belse\b/);
  assert.match(ifElse.lines.python.join("\n"), /\bif\b[\s\S]*\belif\b[\s\S]*\belse\b/);

  const forLoop = getProblemSpecificCode("a2z-s1-for-loops")!;
  assert.match(forLoop.lines.cpp.join("\n"), /\bfor\s*\(/);
  assert.match(forLoop.lines.python.join("\n"), /\bfor\s+\w+\s+in\b/);

  const whileLoop = getProblemSpecificCode("a2z-s1-while-loops")!;
  assert.match(whileLoop.lines.cpp.join("\n"), /\bwhile\s*\(/);
  assert.match(whileLoop.lines.python.join("\n"), /\bwhile\b/);

  const selSort = getProblemSpecificCode("a2z-s2-selection-sort")!;
  assert.match(selSort.lines.cpp.join("\n"), /minIdx|min_idx/);

  const insSort = getProblemSpecificCode("a2z-s2-insertion-sort")!;
  assert.match(insSort.lines.cpp.join("\n"), /\bkey\b/);
  assert.match(insSort.lines.python.join("\n"), /\bkey\b/);

  const armstrong = getProblemSpecificCode("a2z-s1-armstrong-numbers")!;
  assert.match(armstrong.lines.cpp.join("\n"), /isArmstrong/);
  assert.match(armstrong.lines.python.join("\n"), /\*\*\s*digits/);

  // Compile all 388 Python snippets with real python3 when available
  const pyCheck = spawnSync("python3", ["--version"], { encoding: "utf-8" });
  if (pyCheck.status === 0) {
    const run = spawnSync(
      "python3",
      [
        "-c",
        `
import ast, json, sys
snippets = json.load(sys.stdin)
for pid, code in snippets.items():
    compile(code, pid, "exec")
    mod = ast.parse(code, filename=pid)
    for node in mod.body:
        assert not isinstance(node, ast.Return), f"top-level return in {pid}"
`,
      ],
      { input: JSON.stringify(pySnippets), encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 }
    );
    assert.equal(run.status, 0, `Python 388-snippet compile failed:\n${run.stderr || run.stdout}`);
  }
});

test("splitSpeechChunks normalizes symbols and chunks long narration safely for Chromium", () => {
  assert.deepEqual(splitSpeechChunks("   "), []);
  assert.deepEqual(splitSpeechChunks("Swap A ⇄ B · head → null"), ["Swap A swaps with B. head to null"]);

  const longText =
    "Compare index 0 holding value 42 against index 1 holding value 17. Because 42 is strictly greater than 17, they are out of ascending order and must be swapped immediately, then the pointer advances to the next adjacent pair to continue checking the unsorted prefix of the array until the largest value settles cleanly at the right boundary.";
  const chunks = splitSpeechChunks(longText, 140);
  assert.ok(chunks.length >= 2, "Expected long narration to split into multiple chunks");
  for (const chunk of chunks) {
    assert.ok(chunk.length > 0 && chunk.length <= 140, `Chunk out of bounds (len=${chunk.length}): ${chunk}`);
  }
  assert.equal(chunks.join(" "), longText, "Chunking must not drop or reorder any words");
});

test("THEORY_NOTES covers all 18 Striver A2Z steps and getAllProblemTheory covers all 419 problems with 3-way approaches", () => {
  assert.equal(THEORY_NOTES.length, 18);
  assert.equal(THEORY_NOTES.length, STRIVER_STEPS.length);
  for (let i = 0; i < STRIVER_STEPS.length; i++) {
    const step = STRIVER_STEPS[i];
    const note = THEORY_NOTES[i];
    assert.equal(note.step, step.step, `Step number mismatch at index ${i}`);
    assert.equal(note.slug, step.slug, `Slug mismatch for step ${step.step}`);
    assert.ok(note.summary.length > 20, `Empty summary for step ${step.step}`);
    assert.ok(note.coreConcepts.length >= 2, `Too few core concepts for step ${step.step}`);
    assert.ok(note.whenToUse.length >= 2, `Too few whenToUse bullets for step ${step.step}`);
    assert.ok(note.commonPatterns.length >= 2, `Too few commonPatterns rows for step ${step.step}`);
    assert.ok(note.pitfalls.length >= 2, `Too few pitfalls for step ${step.step}`);
    assert.ok(note.dryRunTip.length > 10, `Empty dryRunTip for step ${step.step}`);
  }

  const all = getAllProblemTheory();
  assert.equal(all.length, 419);

  const classicIds = new Set([
    "bubble-sort",
    "two-sum-hashing",
    "binary-search",
    "a2z-s3-maximum-subarray-sum-kadane-s",
    "dp-climbing-stairs",
  ]);
  const classicPy: Record<string, string> = {};

  for (const entry of all) {
    for (const tier of ["worst", "average", "best"] as const) {
      const a = entry.approaches[tier];
      assert.ok(a.title.length > 0, `Missing ${tier} title for ${entry.problem.id}`);
      assert.ok(a.summary.length > 10, `Missing ${tier} summary for ${entry.problem.id}`);
      assert.ok(a.tradeOff.length > 5, `Missing ${tier} tradeOff for ${entry.problem.id}`);
      assert.ok(a.time.best && a.time.average && a.time.worst, `Missing ${tier} time bounds for ${entry.problem.id}`);
      assert.ok(a.space.length > 0, `Missing ${tier} space for ${entry.problem.id}`);
      for (const lang of ["cpp", "java", "python"] as const) {
        assert.ok(a.code[lang].length >= 2, `Missing ${tier} ${lang} code for ${entry.problem.id}`);
      }
    }

    if (classicIds.has(entry.problem.id)) {
      assert.equal(entry.approaches.worst.isDedicatedCode, true);
      assert.equal(entry.approaches.average.isDedicatedCode, true);
      assert.equal(entry.approaches.best.isDedicatedCode, true);
      const wPy = entry.approaches.worst.code.python.join("\n");
      const aPy = entry.approaches.average.code.python.join("\n");
      const bPy = entry.approaches.best.code.python.join("\n");
      assert.notEqual(wPy, aPy, `Classic ${entry.problem.id} worst and average python should differ`);
      assert.notEqual(aPy, bPy, `Classic ${entry.problem.id} average and best python should differ`);
      classicPy[`${entry.problem.id}:worst`] = wPy;
      classicPy[`${entry.problem.id}:average`] = aPy;
      classicPy[`${entry.problem.id}:best`] = bPy;
    } else {
      assert.equal(entry.approaches.best.isDedicatedCode, true);
    }
  }

  const pyCheck = spawnSync("python3", ["--version"], { encoding: "utf-8" });
  if (pyCheck.status === 0) {
    const run = spawnSync(
      "python3",
      [
        "-c",
        `
import json, sys
snippets = json.load(sys.stdin)
for k, code in snippets.items():
    compile(code, k, "exec")
`,
      ],
      { input: JSON.stringify(classicPy), encoding: "utf-8" }
    );
    assert.equal(run.status, 0, `Classic 3-way Python compile failed:\n${run.stderr || run.stdout}`);
  }
});

