import { parseIntegerList } from "../clone.ts";
import type {
  BitsState,
  DpTableState,
  LessonDefinition,
  LessonTraceResult,
  MatrixState,
  Snapshot,
} from "../types.ts";
import { clampInt, makeNarration } from "./helpers.ts";

// ---------------------------------------------------------------------------
// 7. Sieve of Eratosthenes
// ---------------------------------------------------------------------------
export function sieveOracle(n: number): number[] {
  const isPrime = new Array(n + 1).fill(true);
  if (n >= 0) isPrime[0] = false;
  if (n >= 1) isPrime[1] = false;
  for (let p = 2; p * p <= n; p++) {
    if (isPrime[p]) {
      for (let m = p * p; m <= n; m += p) isPrime[m] = false;
    }
  }
  const out: number[] = [];
  for (let i = 2; i <= n; i++) if (isPrime[i]) out.push(i);
  return out;
}

export function traceSieve(n: number): LessonTraceResult<MatrixState> {
  const cols = 6;
  const rows = Math.max(1, Math.ceil(n / cols));
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = false;
  if (n >= 1) isPrime[1] = false;
  const snapshots: Snapshot<MatrixState>[] = [];
  let crossed = 0;

  const coord = (val: number): [number, number] => [Math.floor((val - 1) / cols), (val - 1) % cols];
  const makeGrid = (active: number | null, crossedNow: number[]): MatrixState => {
    const values: (number | string)[][] = Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) => {
        const v = r * cols + c + 1;
        if (v > n) return "";
        if (v === 1) return "×1";
        return isPrime[v] ? v : `×${v}`;
      })
    );
    const visitedCells: [number, number][] = [];
    for (let v = 2; v <= n; v++) {
      if (isPrime[v]) visitedCells.push(coord(v));
    }
    return {
      kind: "matrix",
      rows,
      cols,
      values,
      activeCell: active ? coord(active) : null,
      visitedCells,
      highlightCells: crossedNow.map(coord),
      label: `Sieve 1..${n} (× = crossed composite)`,
    };
  };

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: makeGrid(null, []),
    counters: { n, crossed: 0 },
    variables: { p: 2, limit: Math.floor(Math.sqrt(n)) },
    narration: makeNarration(`Initialized table 1..${n}; marked 1 as not prime.`, "Sieve eliminates multiples starting from p².", "Check p = 2."),
  });

  for (let p = 2; p * p <= n; p++) {
    if (!isPrime[p]) continue;
    const hit: number[] = [];
    for (let m = p * p; m <= n; m += p) {
      if (isPrime[m]) {
        isPrime[m] = false;
        crossed++;
        hit.push(m);
      }
    }
    snapshots.push({
      stepIndex: snapshots.length,
      stage: "execute",
      eventType: "CROSS_MULTIPLES",
      codeLine: 5,
      state: makeGrid(p, hit),
      counters: { n, crossed },
      variables: { p, multiplesCrossed: hit.length },
      narration: makeNarration(
        `Prime p = ${p}: crossed out [${hit.join(", ") || "none"}].`,
        `Smaller multiples of ${p} were already marked by primes < ${p}.`,
        "Advance to the next unmarked prime."
      ),
    });
  }

  const primes = sieveOracle(n);
  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 8,
    state: makeGrid(null, []),
    counters: { primesFound: primes.length, crossed },
    variables: { count: primes.length },
    narration: makeNarration(`Found ${primes.length} primes up to ${n}: [${primes.join(", ")}].`, "Total marking work sums to O(n log log n).", "Try a larger upper bound N.", `Done: ${primes.length} primes up to ${n}.`),
    result: primes,
  });

  return { snapshots, outputSummary: `${primes.length} primes up to ${n}`, finalResult: primes };
}

export const sievePrimesLesson: LessonDefinition<{ n: string }, MatrixState> = {
  id: "sieve-eratosthenes",
  sectionSlug: "sieve",
  sectionName: "Sieve",
  title: "Sieve of Eratosthenes (Primes)",
  pattern: "Prime Sieve Elimination",
  visualType: "matrix",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n log log n)",
  spaceSummary: "O(n)",
  tagline: "Cross out multiples starting from p² to list every prime up to N.",
  problemStatement: "Generate all prime numbers in [2..N] efficiently using the Sieve of Eratosthenes.",
  constraints: ["2 <= N <= 36"],
  intuition: "Any composite <= N has a prime factor <= sqrt(N), so crossing multiples from p² catches everything.",
  bruteForce: { title: "Trial Division Per Number", summary: "Test primality independently for each i.", timeComplexity: "O(n√n)", spaceComplexity: "O(1)" },
  optimal: { title: "Sieve of Eratosthenes", summary: "Mark multiples of each unmarked prime from p².", timeComplexity: "O(n log log n)", spaceComplexity: "O(n)" },
  complexity: { bestTime: "O(n log log n)", averageTime: "O(n log log n)", worstTime: "O(n log log n)", space: "O(n)" },
  tradeOffs: ["Uses O(n) boolean flags; segmented sieve reduces memory for huge N."],
  edgeCases: ["N = 2", "Prime N", "Composite perfect square N"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function sieve(n) {",
    "  const prime = Array(n + 1).fill(true);",
    "  for (let p = 2; p * p <= n; p++) {",
    "    if (prime[p]) {",
    "      for (let m = p * p; m <= n; m += p)",
    "        prime[m] = false;",
    "    }",
    "  } return prime;",
    "}",
  ],
  inputFields: [{ key: "n", label: "Upper bound N", placeholder: "30", helperText: "2 <= N <= 36." }],
  defaultRawInput: { n: "30" },
  presetInputs: [
    { label: "N = 30", raw: { n: "30" } },
    { label: "N = 18", raw: { n: "18" } },
  ],
  buildTraceFromRaw: (raw) => {
    const n = clampInt(raw.n, 2, 36, "N");
    if (!n.ok) return n;
    return { ok: true, trace: traceSieve(n.value) };
  },
};

// ---------------------------------------------------------------------------
// 8. Bit Manipulation (Inspect & Count Set Bits)
// ---------------------------------------------------------------------------
export function countSetBitsOracle(n: number): number {
  let x = Math.abs(Math.floor(n));
  let c = 0;
  while (x > 0) {
    x &= x - 1;
    c++;
  }
  return c;
}

export function traceBitManipulation(num: number): LessonTraceResult<BitsState> {
  const safe = Math.max(0, Math.min(255, Math.floor(num)));
  const bits = safe.toString(2).padStart(8, "0").split("").map(Number);
  const snapshots: Snapshot<BitsState>[] = [];
  let setCount = 0;

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: { kind: "bits", value: safe, bits: [...bits], activeBitIndex: null, maskBits: Array(8).fill(0), label: `8-bit representation of ${safe}` },
    counters: { setBits: 0, bitPos: 7 },
    variables: { n: safe, count: 0 },
    narration: makeNarration(`Converted ${safe} to binary ${bits.join("")}.`, "Inspect each bit position from MSB (2⁷) to LSB (2⁰) using a single-bit mask.", "Check bit 7."),
  });

  for (let idx = 0; idx < 8; idx++) {
    const bitPos = 7 - idx;
    const mask = Array(8).fill(0);
    mask[idx] = 1;
    const isOne = bits[idx] === 1;
    if (isOne) setCount++;
    snapshots.push({
      stepIndex: snapshots.length,
      stage: "execute",
      eventType: isOne ? "BIT_SET" : "BIT_ZERO",
      codeLine: isOne ? 5 : 4,
      state: { kind: "bits", value: safe, bits: [...bits], activeBitIndex: idx, maskBits: mask, label: `Testing mask (1 << ${bitPos}) against ${safe}` },
      counters: { setBits: setCount, bitPos },
      variables: { bitPos, bit: bits[idx], count: setCount },
      narration: makeNarration(
        isOne ? `Bit 2^${bitPos} is 1 — incremented count to ${setCount}.` : `Bit 2^${bitPos} is 0 — count stays ${setCount}.`,
        "AND-ing with (1 << pos) isolates one binary digit in O(1).",
        idx < 7 ? `Move mask to bit ${bitPos - 1}.` : "Return final set-bit count."
      ),
    });
  }

  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 7,
    state: { kind: "bits", value: safe, bits: [...bits], activeBitIndex: null, label: `${safe} has ${setCount} set bit${setCount === 1 ? "" : "s"}` },
    counters: { setBits: setCount },
    variables: { n: safe, setBits: setCount },
    narration: makeNarration(`Number ${safe} (${bits.join("")}) has ${setCount} set bits.`, "Brian Kernighan's n & (n - 1) skips zero bits directly.", "Try powers of two or 255.", `Done: ${setCount} set bits.`),
    result: setCount,
  });

  return { snapshots, outputSummary: `popcount(${safe}) = ${setCount}`, finalResult: setCount };
}

export const bitManipulationLesson: LessonDefinition<{ value: string }, BitsState> = {
  id: "bit-manipulation",
  sectionSlug: "bit-manipulation",
  sectionName: "Bit Manipulation",
  title: "Bit Masks & Set Bit Counting",
  pattern: "8-Bit Mask Inspection",
  visualType: "bits",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(log n)",
  spaceSummary: "O(1)",
  tagline: "Inspect binary digits directly with shifts and single-bit masks.",
  problemStatement: "Inspect an integer in binary and count how many bits are equal to 1.",
  constraints: ["0 <= n <= 255"],
  intuition: "Each bit position represents a power of 2; checking (n & (1 << k)) reads bit k in O(1).",
  bruteForce: { title: "Check All Bit Positions", summary: "Shift and mask every bit.", timeComplexity: "O(w)", spaceComplexity: "O(1)" },
  optimal: { title: "Kernighan Trick", summary: "Repeatedly clear lowest set bit via n &= (n - 1).", timeComplexity: "O(set bits)", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(1)", averageTime: "O(log n)", worstTime: "O(w)", space: "O(1)" },
  tradeOffs: ["Hardware popcount instruction runs in 1 CPU cycle."],
  edgeCases: ["n = 0", "Power of 2 (1 set bit)", "n = 255 (all 8 set)"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function countBits(n) {",
    "  let count = 0;",
    "  for (let b = 7; b >= 0; b--) {",
    "    if ((n & (1 << b)) !== 0)",
    "      count++;",
    "  }",
    "  return count;",
    "}",
  ],
  inputFields: [{ key: "value", label: "Integer (0–255)", placeholder: "173", helperText: "Shows exact 8-bit binary form." }],
  defaultRawInput: { value: "173" },
  presetInputs: [
    { label: "173", raw: { value: "173" } },
    { label: "64 (2⁶)", raw: { value: "64" } },
    { label: "255", raw: { value: "255" } },
  ],
  buildTraceFromRaw: (raw) => {
    const v = clampInt(raw.value, 0, 255, "Integer");
    if (!v.ok) return v;
    return { ok: true, trace: traceBitManipulation(v.value) };
  },
};

// ---------------------------------------------------------------------------
// 9. Euclidean GCD
// ---------------------------------------------------------------------------
export function gcdOracle(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

export function traceGcd(aRaw: number, bRaw: number): LessonTraceResult<DpTableState> {
  let a = Math.abs(aRaw);
  let b = Math.abs(bRaw);
  const snapshots: Snapshot<DpTableState>[] = [];
  const pairs: { a: number; b: number }[] = [{ a, b }];

  const makeTable = (activeIdx: number | null): DpTableState => ({
    kind: "dp-table",
    title: "Euclidean Remainder Chain (gcd(a, b) = gcd(b, a % b))",
    cells: pairs.map((p, idx) => ({
      index: idx,
      label: `step ${idx}`,
      value: `${p.a},${p.b}`,
      state: activeIdx === idx ? "active" : idx === pairs.length - 1 && p.b === 0 ? "computed" : "dependency",
    })),
    activeIndex: activeIdx,
    dependencyIndices: activeIdx !== null && activeIdx > 0 ? [activeIdx - 1] : [],
    formula: "gcd(a, b) -> gcd(b, a % b) until b == 0",
  });

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: makeTable(0),
    counters: { steps: 0 },
    variables: { a, b },
    narration: makeNarration(`Starting Euclidean GCD for (${a}, ${b}).`, "Any common divisor of a and b also divides a % b.", "Compute remainder a % b."),
  });

  let step = 0;
  while (b !== 0) {
    const rem = a % b;
    a = b;
    b = rem;
    step++;
    pairs.push({ a, b });
    snapshots.push({
      stepIndex: snapshots.length,
      stage: "execute",
      eventType: "MOD",
      codeLine: 4,
      state: makeTable(step),
      counters: { steps: step },
      variables: { a, b, rem },
      narration: makeNarration(`Reduced to (${a}, ${b}) using modulo.`, "Modulo shrinks the larger operand rapidly.", b === 0 ? "b reached 0; read answer a." : "Repeat modulo reduction."),
    });
  }

  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 6,
    state: makeTable(pairs.length - 1),
    counters: { steps: step, gcd: a },
    variables: { gcd: a },
    narration: makeNarration(`GCD is ${a}.`, "Euclid's algorithm terminates in O(log min(a, b)) steps.", "Use LCM(a, b) = (a / gcd) * b when needed.", `Done: GCD = ${a}.`),
    result: a,
  });

  return { snapshots, outputSummary: `gcd(${aRaw}, ${bRaw}) = ${a}`, finalResult: a };
}

export const gcdEuclideanLesson: LessonDefinition<{ a: string; b: string }, DpTableState> = {
  id: "gcd-euclidean",
  sectionSlug: "maths",
  sectionName: "Maths",
  title: "Euclidean GCD & Modular Reduction",
  pattern: "Modulo Reduction",
  visualType: "dp-table",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(log min(a,b))",
  spaceSummary: "O(1)",
  tagline: "Shrink pairs exponentially with (a, b) -> (b, a % b).",
  problemStatement: "Compute the greatest common divisor (GCD) of two non-negative integers.",
  constraints: ["0 <= a, b <= 999"],
  intuition: "Divisors shared by a and b remain unchanged when replacing a with a % b.",
  bruteForce: { title: "Check All Divisors", summary: "Loop d from min(a,b) down to 1.", timeComplexity: "O(min(a,b))", spaceComplexity: "O(1)" },
  optimal: { title: "Euclidean Algorithm", summary: "Repeatedly apply modulo until remainder is 0.", timeComplexity: "O(log min(a,b))", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(1)", averageTime: "O(log min(a,b))", worstTime: "O(log min(a,b))", space: "O(1)" },
  tradeOffs: ["Iterative loop avoids recursion stack overhead."],
  edgeCases: ["One input is 0", "Coprime inputs (GCD = 1)", "Equal inputs"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function gcd(a, b) {",
    "  while (b !== 0) {",
    "    const rem = a % b;",
    "    a = b; b = rem;",
    "  }",
    "  return a;",
    "}",
  ],
  inputFields: [
    { key: "a", label: "a", placeholder: "108", helperText: "0–999." },
    { key: "b", label: "b", placeholder: "42", helperText: "0–999." },
  ],
  defaultRawInput: { a: "108", b: "42" },
  presetInputs: [
    { label: "108 & 42", raw: { a: "108", b: "42" } },
    { label: "89 & 55", raw: { a: "89", b: "55" } },
  ],
  buildTraceFromRaw: (raw) => {
    const a = clampInt(raw.a, 0, 999, "a");
    if (!a.ok) return a;
    const b = clampInt(raw.b, 0, 999, "b");
    if (!b.ok) return b;
    return { ok: true, trace: traceGcd(a.value, b.value) };
  },
};

// ---------------------------------------------------------------------------
// 10. Spiral Matrix Traversal
// ---------------------------------------------------------------------------
export function spiralOracle(mat: number[][]): number[] {
  const out: number[] = [];
  if (mat.length === 0) return out;
  let top = 0, bottom = mat.length - 1, left = 0, right = mat[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) out.push(mat[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) out.push(mat[r][right]);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) out.push(mat[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) out.push(mat[r][left]);
      left++;
    }
  }
  return out;
}

export function traceMatrixSpiral(size: number): LessonTraceResult<MatrixState> {
  const mat = Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => r * size + c + 1));
  const snapshots: Snapshot<MatrixState>[] = [];
  const visited: [number, number][] = [];
  const order: number[] = [];

  const push = (
    stage: Snapshot<MatrixState>["stage"],
    eventType: string,
    codeLine: number,
    active: [number, number] | null,
    narration: Snapshot<MatrixState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "matrix",
        rows: size,
        cols: size,
        values: mat.map((r) => [...r]),
        activeCell: active,
        visitedCells: visited.map(([r, c]) => [r, c]),
        highlightCells: [],
        label: `Spiral Order: [${order.join(", ")}]`,
      },
      counters: { visited: visited.length, total: size * size },
      variables: { active: active ? `(${active[0]},${active[1]})` : "done", visited: visited.length },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, null, makeNarration(`Initialized ${size}×${size} matrix.`, "Shrink four boundaries (top, bottom, left, right) after each wall.", "Walk top row left-to-right."));

  let top = 0, bottom = size - 1, left = 0, right = size - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) {
      order.push(mat[top][c]);
      visited.push([top, c]);
      push("execute", "RIGHT", 4, [top, c], makeNarration(`Visited (${top},${c}) = ${mat[top][c]} moving right.`, "Traversing top boundary.", "Continue along boundary."));
    }
    top++;
    for (let r = top; r <= bottom; r++) {
      order.push(mat[r][right]);
      visited.push([r, right]);
      push("execute", "DOWN", 5, [r, right], makeNarration(`Visited (${r},${right}) = ${mat[r][right]} moving down.`, "Traversing right boundary.", "Continue downward."));
    }
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) {
        order.push(mat[bottom][c]);
        visited.push([bottom, c]);
        push("execute", "LEFT", 7, [bottom, c], makeNarration(`Visited (${bottom},${c}) = ${mat[bottom][c]} moving left.`, "Traversing bottom boundary.", "Continue leftward."));
      }
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) {
        order.push(mat[r][left]);
        visited.push([r, left]);
        push("execute", "UP", 9, [r, left], makeNarration(`Visited (${r},${left}) = ${mat[r][left]} moving up.`, "Traversing left boundary.", "Shrink inward."));
      }
      left++;
    }
  }

  push("result", "DONE", 11, null, makeNarration(`Spiral traversal complete: [${order.join(", ")}].`, "Every cell visited once in O(r·c).", "Try a 4×4 matrix.", `Done: ${order.length} cells visited.`), order);
  return { snapshots, outputSummary: `[${order.join(", ")}]`, finalResult: order };
}

export const matrixSpiralLesson: LessonDefinition<{ size: string }, MatrixState> = {
  id: "matrix-spiral",
  sectionSlug: "arrays",
  sectionName: "Arrays",
  title: "Spiral Matrix Traversal",
  pattern: "Four-Boundary Matrix Walk",
  visualType: "matrix",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(r·c)",
  spaceSummary: "O(1) aux",
  tagline: "Peel outer matrix layers clockwise using four shrinking boundaries.",
  problemStatement: "Return all elements of an N×N matrix in clockwise spiral order.",
  constraints: ["1 <= N <= 5"],
  intuition: "Walk right, down, left, up along the current rectangle and pull each boundary inward after finishing it.",
  bruteForce: { title: "Visited Boolean Matrix", summary: "Turn right when hitting wall or visited cell.", timeComplexity: "O(r·c)", spaceComplexity: "O(r·c)" },
  optimal: { title: "Four Boundaries", summary: "Track top, bottom, left, right indices.", timeComplexity: "O(r·c)", spaceComplexity: "O(1) aux" },
  complexity: { bestTime: "O(r·c)", averageTime: "O(r·c)", worstTime: "O(r·c)", space: "O(1) aux" },
  tradeOffs: ["Guard bottom/left sweeps for rectangular matrices to avoid double-visiting."],
  edgeCases: ["1×1 matrix", "Single row", "Single column"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function spiral(mat) {",
    "  let t=0, b=R-1, l=0, r=C-1;",
    "  while (t <= b && l <= r) {",
    "    for (let c=l; c<=r; c++) out.push(mat[t][c]); t++;",
    "    for (let i=t; i<=b; i++) out.push(mat[i][r]); r--;",
    "    if (t <= b) {",
    "      for (let c=r; c>=l; c--) out.push(mat[b][c]); b--; }",
    "    if (l <= r) {",
    "      for (let i=b; i>=t; i--) out.push(mat[i][l]); l++; }",
    "  }",
    "  return out;",
    "}",
  ],
  inputFields: [{ key: "size", label: "Matrix size N", placeholder: "4", helperText: "1 <= N <= 5." }],
  defaultRawInput: { size: "4" },
  presetInputs: [{ label: "3×3", raw: { size: "3" } }, { label: "4×4", raw: { size: "4" } }],
  buildTraceFromRaw: (raw) => {
    const n = clampInt(raw.size, 1, 5, "Matrix size");
    if (!n.ok) return n;
    return { ok: true, trace: traceMatrixSpiral(n.value) };
  },
};

// ---------------------------------------------------------------------------
// 11. Grid BFS / Flood Fill & Islands
// ---------------------------------------------------------------------------
export function gridBfsOracle(grid: number[][]): number {
  const R = grid.length, C = grid[0]?.length ?? 0;
  const seen = Array.from({ length: R }, () => Array(C).fill(false));
  let islands = 0;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === 1 && !seen[r][c]) {
        islands++;
        const q: [number, number][] = [[r, c]];
        seen[r][c] = true;
        while (q.length) {
          const [cr, cc] = q.shift()!;
          for (const [dr, dc] of dirs) {
            const nr = cr + dr, nc = cc + dc;
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1 && !seen[nr][nc]) {
              seen[nr][nc] = true;
              q.push([nr, nc]);
            }
          }
        }
      }
    }
  }
  return islands;
}

export function traceGridBfs(rowsRaw?: number[][]): LessonTraceResult<MatrixState> {
  const grid = rowsRaw ?? [
    [1, 1, 0, 0, 1],
    [1, 0, 0, 1, 1],
    [0, 0, 1, 0, 0],
    [0, 1, 1, 0, 1],
  ];
  const R = grid.length;
  const C = grid[0].length;
  const seen = Array.from({ length: R }, () => Array(C).fill(false));
  const visited: [number, number][] = [];
  const snapshots: Snapshot<MatrixState>[] = [];
  let islands = 0;
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];

  const makeState = (active: [number, number] | null, frontier: [number, number][]): MatrixState => ({
    kind: "matrix",
    rows: R,
    cols: C,
    values: grid.map((row, r) => row.map((v, c) => (v === 1 ? (seen[r][c] ? `L${islands}` : "1") : "·"))),
    activeCell: active,
    visitedCells: visited.map(([r, c]) => [r, c]),
    highlightCells: frontier.map(([r, c]) => [r, c]),
    label: `Grid BFS: ${islands} island${islands === 1 ? "" : "s"} discovered`,
  });

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: makeState(null, []),
    counters: { islands: 0, landVisited: 0 },
    variables: { rows: R, cols: C, islands: 0 },
    narration: makeNarration(`Loaded ${R}×${C} binary grid (1 = land, · = water).`, "Scan each cell; unvisited land launches a 4-directional BFS flood fill.", "Scan row 0."),
  });

  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      if (grid[r][c] === 1 && !seen[r][c]) {
        islands++;
        const q: [number, number][] = [[r, c]];
        seen[r][c] = true;
        visited.push([r, c]);
        snapshots.push({
          stepIndex: snapshots.length,
          stage: "execute",
          eventType: "NEW_ISLAND",
          codeLine: 5,
          state: makeState([r, c], q),
          counters: { islands, landVisited: visited.length },
          variables: { r, c, islands, queueSize: q.length },
          narration: makeNarration(`Found island #${islands} starting at (${r},${c}).`, "Enqueued seed cell to flood-fill all connected land.", "Expand 4-way neighbors."),
        });

        while (q.length) {
          const [cr, cc] = q.shift()!;
          for (const [dr, dc] of dirs) {
            const nr = cr + dr, nc = cc + dc;
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1 && !seen[nr][nc]) {
              seen[nr][nc] = true;
              visited.push([nr, nc]);
              q.push([nr, nc]);
              snapshots.push({
                stepIndex: snapshots.length,
                stage: "execute",
                eventType: "FLOOD",
                codeLine: 7,
                state: makeState([nr, nc], q),
                counters: { islands, landVisited: visited.length },
                variables: { r: nr, c: nc, islands, queueSize: q.length },
                narration: makeNarration(`Flood-filled land cell (${nr},${nc}) into island #${islands}.`, "4-directional neighbor is unvisited land.", "Continue until queue empties."),
              });
            }
          }
        }
      }
    }
  }

  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 10,
    state: makeState(null, []),
    counters: { islands, landVisited: visited.length },
    variables: { islands },
    narration: makeNarration(`Found ${islands} connected islands.`, "Every cell entered the queue at most once.", "Try modifying row inputs.", `Done: ${islands} islands.`),
    result: islands,
  });

  return { snapshots, outputSummary: `islands = ${islands}`, finalResult: islands };
}

export const gridBfsIslandsLesson: LessonDefinition<{ grid: string }, MatrixState> = {
  id: "grid-bfs-islands",
  sectionSlug: "graphs",
  sectionName: "Graphs",
  title: "Grid BFS / Flood Fill (Islands)",
  pattern: "4-Directional Grid BFS",
  visualType: "matrix",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(R·C)",
  spaceSummary: "O(R·C)",
  tagline: "Discover connected components on a 2D grid with level-order BFS.",
  problemStatement: "Count connected islands of 1s (4-directionally adjacent) in a binary grid.",
  constraints: ["Up to 5×5 grid of 0s and 1s separated by ;"],
  intuition: "Treat every land cell as a graph node connected to its up, down, left, and right neighbors.",
  bruteForce: { title: "Unmarked DFS", summary: "Re-explores components redundantly.", timeComplexity: "Exponential", spaceComplexity: "O(R·C)" },
  optimal: { title: "BFS / DFS Flood Fill", summary: "Mark visited immediately upon enqueue.", timeComplexity: "O(R·C)", spaceComplexity: "O(R·C)" },
  complexity: { bestTime: "O(R·C)", averageTime: "O(R·C)", worstTime: "O(R·C)", space: "O(R·C)" },
  tradeOffs: ["Iterative BFS prevents recursion stack overflow on huge grids."],
  edgeCases: ["All water (0)", "Single giant island", "Diagonal 1s are separate"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function numIslands(grid) {",
    "  let count = 0;",
    "  for (r=0..R-1) for (c=0..C-1) {",
    "    if (grid[r][c] === 1 && !seen[r][c]) {",
    "      count++; queue.push([r, c]); seen[r][c] = true;",
    "      while (queue.length) {",
    "        expand4Neighbors(queue.shift());",
    "      }",
    "    }",
    "  } return count;",
    "}",
  ],
  inputFields: [{ key: "grid", label: "Rows (semicolon-separated)", placeholder: "1,1,0,0; 1,0,0,1; 0,0,1,1", helperText: "0/1 cells separated by commas; rows by semicolons." }],
  defaultRawInput: { grid: "1,1,0,0,1; 1,0,0,1,1; 0,0,1,0,0; 0,1,1,0,1" },
  presetInputs: [
    { label: "4 islands", raw: { grid: "1,1,0,0,1; 1,0,0,1,1; 0,0,1,0,0; 0,1,1,0,1" } },
    { label: "Diagonal", raw: { grid: "1,0,1; 0,1,0; 1,0,1" } },
  ],
  buildTraceFromRaw: (raw) => {
    const rows = raw.grid.split(";").map((s) => s.trim()).filter(Boolean);
    if (rows.length === 0 || rows.length > 5) return { ok: false, error: "Provide 1 to 5 rows separated by semicolons." };
    const mat: number[][] = [];
    let width = -1;
    for (const r of rows) {
      const p = parseIntegerList(r, { minLen: 1, maxLen: 5 });
      if (!p.ok) return p;
      if (p.values.some((v) => v !== 0 && v !== 1)) return { ok: false, error: "Use only 0 (water) and 1 (land)." };
      if (width === -1) width = p.values.length;
      else if (p.values.length !== width) return { ok: false, error: "All rows must have the same length." };
      mat.push(p.values);
    }
    return { ok: true, trace: traceGridBfs(mat) };
  },
};
