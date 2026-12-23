import { deepClone, parseIntegerList } from "../clone.ts";
import type {
  ArraySortState,
  ElementItem,
  HashMapEntry,
  HashMapState,
  LessonDefinition,
  LessonTraceResult,
  MatrixState,
  Snapshot,
} from "../types.ts";
import { clampInt, makeNarration } from "./helpers.ts";

// ---------------------------------------------------------------------------
// 1. Kadane's Algorithm (Max Subarray Sum)
// ---------------------------------------------------------------------------
export function kadaneOracle(arr: number[]): number {
  if (arr.length === 0) return 0;
  let best = arr[0];
  let curr = arr[0];
  for (let i = 1; i < arr.length; i++) {
    curr = Math.max(arr[i], curr + arr[i]);
    best = Math.max(best, curr);
  }
  return best;
}

export function traceKadane(input: number[]): LessonTraceResult<ArraySortState> {
  const items: ElementItem[] = input.map((v, i) => ({ id: `k-${i}`, value: v }));
  const snapshots: Snapshot<ArraySortState>[] = [];
  let comparisons = 0;
  let resets = 0;
  let best = input[0] ?? 0;
  let curr = input[0] ?? 0;
  let bestL = 0;
  let bestR = 0;
  let start = 0;

  const push = (
    stage: Snapshot<ArraySortState>["stage"],
    eventType: string,
    codeLine: number,
    stateOverrides: Partial<ArraySortState>,
    vars: Record<string, string | number | boolean | null>,
    narration: Snapshot<ArraySortState>["narration"],
    result?: unknown
  ) => {
    const sortedRange: number[] = [];
    if (stateOverrides.sorted) {
      sortedRange.push(...stateOverrides.sorted);
    } else if (input.length > 0) {
      for (let idx = bestL; idx <= bestR; idx++) sortedRange.push(idx);
    }
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "array-sort",
        items: deepClone(items),
        comparing: stateOverrides.comparing ? [...stateOverrides.comparing] : [],
        swapping: stateOverrides.swapping ? [...stateOverrides.swapping] : [],
        sorted: sortedRange,
        passIndex: 0,
        pointers: deepClone(stateOverrides.pointers ?? { start, i: null }),
      },
      counters: { comparisons, resets, bestSum: best },
      variables: deepClone(vars),
      narration,
      result,
    });
  };

  push(
    "setup",
    "INIT",
    2,
    { pointers: { start: 0, i: 0 } },
    { currSum: curr, bestSum: best, start: 0, bestRange: "[0..0]" },
    makeNarration(
      `Initialized currSum and bestSum to ${curr} at index 0.`,
      "Kadane decides at each index whether to extend the running subarray or restart fresh.",
      input.length > 1 ? "Scan index 1 next." : "Single element is the final answer."
    )
  );

  for (let i = 1; i < input.length; i++) {
    comparisons++;
    const extend = curr + input[i];
    if (input[i] > extend) {
      resets++;
      curr = input[i];
      start = i;
      push(
        "execute",
        "RESTART",
        5,
        { swapping: [i], pointers: { start, i } },
        { i, value: input[i], currSum: curr, bestSum: best, start },
        makeNarration(
          `Restarted subarray at index ${i} with value ${input[i]}.`,
          `Starting fresh (${input[i]}) beats extending the previous sum (${extend}).`,
          "Check if the new running sum improves bestSum."
        )
      );
    } else {
      curr = extend;
      push(
        "execute",
        "EXTEND",
        4,
        { comparing: [i], pointers: { start, i } },
        { i, value: input[i], currSum: curr, bestSum: best, start },
        makeNarration(
          `Extended subarray to index ${i}; currSum is now ${curr}.`,
          `Adding ${input[i]} keeps a better running total than restarting.`,
          "Compare currSum with bestSum."
        )
      );
    }

    if (curr > best) {
      best = curr;
      bestL = start;
      bestR = i;
      push(
        "execute",
        "UPDATE_BEST",
        7,
        { pointers: { start, i } },
        { i, currSum: curr, bestSum: best, bestRange: `[${bestL}..${bestR}]` },
        makeNarration(
          `Updated bestSum to ${best} across indices [${bestL}..${bestR}].`,
          "Current subarray beats every earlier contiguous range.",
          i + 1 < input.length ? `Advance to index ${i + 1}.` : "Finish scan."
        )
      );
    }
  }

  push(
    "result",
    "DONE",
    10,
    { pointers: { L: bestL, R: bestR } },
    { bestSum: best, bestRange: `[${bestL}..${bestR}]` },
    makeNarration(
      `Maximum contiguous subarray sum is ${best} on [${bestL}..${bestR}].`,
      "Every index was evaluated once in linear time.",
      "Review complexity or test all-negative arrays.",
      `Done: max sum ${best} at [${bestL}..${bestR}].`
    ),
    best
  );

  return {
    snapshots,
    outputSummary: `maxSum = ${best} ([${bestL}..${bestR}])`,
    finalResult: best,
  };
}

export const kadaneLesson: LessonDefinition<{ array: string }, ArraySortState> = {
  id: "kadane-max-subarray",
  sectionSlug: "arrays",
  sectionName: "Arrays",
  title: "Kadane's Algorithm (Max Subarray)",
  pattern: "Running Prefix / Kadane",
  visualType: "array",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n)",
  spaceSummary: "O(1)",
  tagline: "Find the largest contiguous sum in one linear scan.",
  problemStatement: "Given an integer array, find the contiguous non-empty subarray with the largest possible sum.",
  constraints: ["1 <= n <= 16", "-999 <= arr[i] <= 999"],
  intuition: "If the sum ending at i-1 drags down arr[i], drop it immediately and restart at i.",
  bruteForce: {
    title: "All Subarrays",
    summary: "Check every pair (l, r) and compute its sum.",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
  },
  optimal: {
    title: "Kadane's Linear Scan",
    summary: "Track currSum = max(arr[i], currSum + arr[i]) and update bestSum.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(1)" },
  tradeOffs: ["Handles all-negative inputs cleanly when initialized from arr[0]."],
  edgeCases: ["All negative numbers", "Single element", "Zeroes separating positive chunks"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function maxSubArray(arr) {",
    "  let curr = arr[0], best = arr[0];",
    "  for (let i = 1; i < arr.length; i++) {",
    "    if (curr + arr[i] >= arr[i]) curr += arr[i];",
    "    else curr = arr[i];",
    "    if (curr > best) {",
    "      best = curr;",
    "    }",
    "  }",
    "  return best;",
    "}",
  ],
  inputFields: [{ key: "array", label: "Array", placeholder: "-2, 1, -3, 4, -1, 2, 1, -5, 4", helperText: "1–16 integers." }],
  defaultRawInput: { array: "-2, 1, -3, 4, -1, 2, 1, -5, 4" },
  presetInputs: [
    { label: "Mixed", raw: { array: "-2, 1, -3, 4, -1, 2, 1, -5, 4" } },
    { label: "All negative", raw: { array: "-8, -3, -6, -2, -5" } },
    { label: "Single peak", raw: { array: "5, -9, 12, -2, 4" } },
  ],
  buildTraceFromRaw: (raw) => {
    const parsed = parseIntegerList(raw.array, { minLen: 1, maxLen: 16 });
    if (!parsed.ok) return parsed;
    return { ok: true, trace: traceKadane(parsed.values) };
  },
};

// ---------------------------------------------------------------------------
// 2. Sliding Window (Max Sum Subarray of Size K)
// ---------------------------------------------------------------------------
export function slidingWindowOracle(arr: number[], k: number): number {
  if (arr.length === 0 || k <= 0 || k > arr.length) return 0;
  let sum = 0;
  for (let i = 0; i < k; i++) sum += arr[i];
  let best = sum;
  for (let r = k; r < arr.length; r++) {
    sum += arr[r] - arr[r - k];
    best = Math.max(best, sum);
  }
  return best;
}

export function traceSlidingWindow(arr: number[], kRaw: number): LessonTraceResult<ArraySortState> {
  const k = Math.max(1, Math.min(kRaw, arr.length));
  const items: ElementItem[] = arr.map((v, i) => ({ id: `sw-${i}`, value: v }));
  const snapshots: Snapshot<ArraySortState>[] = [];
  let sum = 0;
  let best = -Infinity;
  let bestL = 0;
  let shifts = 0;

  const push = (
    stage: Snapshot<ArraySortState>["stage"],
    eventType: string,
    codeLine: number,
    l: number,
    r: number,
    comparing: number[],
    swapping: number[],
    sorted: number[],
    narration: Snapshot<ArraySortState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "array-sort",
        items: deepClone(items),
        comparing,
        swapping,
        sorted,
        passIndex: shifts,
        pointers: { L: l, R: r },
      },
      counters: { windowSize: k, shifts, bestSum: best === -Infinity ? 0 : best },
      variables: { L: l, R: r, windowSum: sum, bestSum: best === -Infinity ? 0 : best },
      narration,
      result,
    });
  };

  for (let i = 0; i < k; i++) {
    sum += arr[i];
    push(
      "setup",
      "BUILD",
      3,
      0,
      i,
      [i],
      [],
      Array.from({ length: i + 1 }, (_, x) => x),
      makeNarration(
        `Added arr[${i}] = ${arr[i]} into initial window; sum is ${sum}.`,
        `Build the first window of size k = ${k}.`,
        i + 1 < k ? `Add index ${i + 1} next.` : "Record initial bestSum and begin sliding."
      )
    );
  }
  best = sum;
  bestL = 0;

  for (let r = k; r < arr.length; r++) {
    const outIdx = r - k;
    sum += arr[r] - arr[outIdx];
    shifts++;
    const l = outIdx + 1;
    const isBest = sum > best;
    if (isBest) {
      best = sum;
      bestL = l;
    }
    push(
      "execute",
      "SLIDE",
      6,
      l,
      r,
      [r],
      [outIdx],
      Array.from({ length: k }, (_, x) => l + x),
      makeNarration(
        `Slid window to [${l}..${r}]: -arr[${outIdx}] (${arr[outIdx]}), +arr[${r}] (${arr[r]}) -> sum ${sum}.`,
        isBest ? `New maximum window sum found: ${best}.` : `Keeping previous bestSum ${best}.`,
        r + 1 < arr.length ? `Slide to index ${r + 1}.` : "Return bestSum."
      )
    );
  }

  push(
    "result",
    "DONE",
    9,
    bestL,
    bestL + k - 1,
    [],
    [],
    Array.from({ length: k }, (_, x) => bestL + x),
    makeNarration(
      `Best window of size ${k} is [${bestL}..${bestL + k - 1}] with sum ${best}.`,
      "Each element entered and left the window at most once.",
      "Try a different window size k.",
      `Done: max sum ${best} at [${bestL}..${bestL + k - 1}].`
    ),
    best
  );

  return {
    snapshots,
    outputSummary: `maxWindowSum = ${best} (k=${k})`,
    finalResult: best,
  };
}

export const slidingWindowLesson: LessonDefinition<{ array: string; k: string }, ArraySortState> = {
  id: "sliding-window-sum",
  sectionSlug: "sliding-window-two-pointer",
  sectionName: "Sliding Window/Two Pointer",
  title: "Sliding Window (Fixed Size K)",
  pattern: "Two-Pointer Window",
  visualType: "array",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n)",
  spaceSummary: "O(1)",
  tagline: "Reuse overlapping window work with synchronized L and R pointers.",
  problemStatement: "Given an integer array and window size k, find the maximum sum of any contiguous subarray of length k.",
  constraints: ["1 <= k <= n <= 16"],
  intuition: "When sliding right by one cell, only two elements change: subtract the outgoing left element and add the incoming right element.",
  bruteForce: { title: "Re-sum Every Window", summary: "Loop k items at each start index.", timeComplexity: "O(n·k)", spaceComplexity: "O(1)" },
  optimal: { title: "Sliding Window", summary: "Update the running sum in O(1) per shift.", timeComplexity: "O(n)", spaceComplexity: "O(1)" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(1)" },
  tradeOffs: ["Variable-size windows require a shrink loop instead of a fixed offset."],
  edgeCases: ["k = 1", "k = n", "Negative values inside the window"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function maxWindowSum(arr, k) {",
    "  let sum = 0;",
    "  for (let i = 0; i < k; i++) sum += arr[i];",
    "  let best = sum;",
    "  for (let r = k; r < arr.length; r++) {",
    "    sum += arr[r] - arr[r - k];",
    "    if (sum > best) best = sum;",
    "  }",
    "  return best;",
    "}",
  ],
  inputFields: [
    { key: "array", label: "Array", placeholder: "2, 5, 1, 8, 2, 9, 1", helperText: "1–16 integers." },
    { key: "k", label: "Window k", placeholder: "3", helperText: "1 <= k <= array length." },
  ],
  defaultRawInput: { array: "2, 5, 1, 8, 2, 9, 1", k: "3" },
  presetInputs: [
    { label: "k = 3", raw: { array: "2, 5, 1, 8, 2, 9, 1", k: "3" } },
    { label: "k = 2", raw: { array: "4, -1, 7, 3, -5, 8", k: "2" } },
  ],
  buildTraceFromRaw: (raw) => {
    const arr = parseIntegerList(raw.array, { minLen: 1, maxLen: 16 });
    if (!arr.ok) return arr;
    const k = clampInt(raw.k, 1, arr.values.length, "Window k");
    if (!k.ok) return k;
    return { ok: true, trace: traceSlidingWindow(arr.values, k.value) };
  },
};

// ---------------------------------------------------------------------------
// 3. Merge Sort (Divide & Conquer)
// ---------------------------------------------------------------------------
export function mergeSortOracle(arr: number[]): number[] {
  return [...arr].sort((a, b) => a - b);
}

export function traceMergeSort(input: number[]): LessonTraceResult<ArraySortState> {
  const items: ElementItem[] = input.map((v, i) => ({ id: `ms-${i}`, value: v }));
  const snapshots: Snapshot<ArraySortState>[] = [];
  let comparisons = 0;
  let writes = 0;

  const push = (
    stage: Snapshot<ArraySortState>["stage"],
    eventType: string,
    codeLine: number,
    comparing: number[],
    swapping: number[],
    sorted: number[],
    pointers: Record<string, number | null>,
    narration: Snapshot<ArraySortState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "array-sort",
        items: deepClone(items),
        comparing,
        swapping,
        sorted,
        passIndex: writes,
        pointers,
      },
      counters: { comparisons, writes, n: items.length },
      variables: deepClone({ ...pointers, comparisons, writes }),
      narration,
      result,
    });
  };

  push(
    "setup",
    "INIT",
    1,
    [],
    [],
    [],
    { L: 0, R: Math.max(0, items.length - 1) },
    makeNarration(
      `Loaded [${input.join(", ")}] for Merge Sort.`,
      "Divide the array recursively into halves, then merge sorted halves.",
      items.length <= 1 ? "Already sorted." : "Split the first half."
    )
  );

  const sort = (l: number, r: number) => {
    if (l >= r) return;
    const mid = Math.floor((l + r) / 2);
    sort(l, mid);
    sort(mid + 1, r);

    const leftCopy = items.slice(l, mid + 1).map((x) => ({ ...x }));
    const rightCopy = items.slice(mid + 1, r + 1).map((x) => ({ ...x }));
    let i = 0;
    let j = 0;
    let k = l;

    while (i < leftCopy.length && j < rightCopy.length) {
      comparisons++;
      push(
        "execute",
        "COMPARE",
        6,
        [l + i, mid + 1 + j],
        [],
        [],
        { L: l, mid, R: r },
        makeNarration(
          `Comparing left ${leftCopy[i].value} and right ${rightCopy[j].value} while merging [${l}..${r}].`,
          "Pick the smaller front item to preserve sorted order.",
          "Write the smaller element into index k."
        )
      );
      if (leftCopy[i].value <= rightCopy[j].value) {
        items[k] = leftCopy[i++];
      } else {
        items[k] = rightCopy[j++];
      }
      writes++;
      push(
        "execute",
        "MERGE_WRITE",
        7,
        [],
        [k],
        [],
        { L: l, k, R: r },
        makeNarration(
          `Placed ${items[k].value} at index ${k}.`,
          "Merging two sorted subranges keeps stability for equal values.",
          "Continue merging remaining elements."
        )
      );
      k++;
    }

    while (i < leftCopy.length) {
      items[k] = leftCopy[i++];
      writes++;
      push(
        "execute",
        "COPY_LEFT",
        8,
        [],
        [k],
        [],
        { L: l, k, R: r },
        makeNarration(`Copied remaining left item ${items[k].value} to index ${k}.`, "Right half is exhausted.", "Finish merge.")
      );
      k++;
    }
    while (j < rightCopy.length) {
      items[k] = rightCopy[j++];
      writes++;
      push(
        "execute",
        "COPY_RIGHT",
        9,
        [],
        [k],
        [],
        { L: l, k, R: r },
        makeNarration(`Copied remaining right item ${items[k].value} to index ${k}.`, "Left half is exhausted.", "Finish merge.")
      );
      k++;
    }
  };

  sort(0, items.length - 1);
  const finalValues = items.map((x) => x.value);
  push(
    "result",
    "DONE",
    11,
    [],
    [],
    items.map((_, idx) => idx),
    { L: null, R: null },
    makeNarration(
      `Sorted array: [${finalValues.join(", ")}].`,
      "Divide-and-conquer merges guarantee O(n log n) worst-case time.",
      "Compare with Quick Sort's in-place partitioning.",
      `Sorted: [${finalValues.join(", ")}].`
    ),
    finalValues
  );

  return {
    snapshots,
    outputSummary: `[${finalValues.join(", ")}]`,
    finalResult: finalValues,
  };
}

export const mergeSortLesson: LessonDefinition<{ array: string }, ArraySortState> = {
  id: "merge-sort",
  sectionSlug: "sorting",
  sectionName: "Sorting",
  title: "Merge Sort (Divide & Conquer)",
  pattern: "Divide & Conquer Merge",
  visualType: "array",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n log n)",
  spaceSummary: "O(n)",
  tagline: "Stable O(n log n) sort via recursive splitting and ordered merging.",
  problemStatement: "Sort an array of integers in non-decreasing order using divide-and-conquer merge sort.",
  constraints: ["0 <= n <= 12"],
  intuition: "Two already-sorted halves can be merged in one linear pass by always taking the smaller head element.",
  bruteForce: { title: "Insertion / Bubble Sort", summary: "Adjacent swaps or shifts.", timeComplexity: "O(n²)", spaceComplexity: "O(1)" },
  optimal: { title: "Merge Sort", summary: "Split log n levels deep, merge O(n) per level.", timeComplexity: "O(n log n)", spaceComplexity: "O(n)" },
  complexity: { bestTime: "O(n log n)", averageTime: "O(n log n)", worstTime: "O(n log n)", space: "O(n)", stable: "Yes", inPlace: "No" },
  tradeOffs: ["Uses O(n) auxiliary buffer, unlike Quick Sort or Heap Sort."],
  edgeCases: ["Empty array", "Already sorted", "Duplicate values"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function mergeSort(arr, l, r) {",
    "  if (l >= r) return;",
    "  const mid = (l + r) >> 1;",
    "  mergeSort(arr, l, mid);",
    "  mergeSort(arr, mid + 1, r);",
    "  // compare left[i] and right[j]",
    "  arr[k++] = takeSmaller();",
    "  copyRemainingLeft();",
    "  copyRemainingRight();",
    "}",
    "return arr;",
  ],
  inputFields: [{ key: "array", label: "Array", placeholder: "38, 27, 43, 3, 9, 82, 10", helperText: "Up to 12 integers." }],
  defaultRawInput: { array: "38, 27, 43, 3, 9, 82, 10" },
  presetInputs: [
    { label: "Unsorted", raw: { array: "38, 27, 43, 3, 9, 82, 10" } },
    { label: "Reversed", raw: { array: "9, 7, 5, 3, 1" } },
  ],
  buildTraceFromRaw: (raw) => {
    const parsed = parseIntegerList(raw.array, { minLen: 0, maxLen: 12, allowEmpty: true });
    if (!parsed.ok) return parsed;
    return { ok: true, trace: traceMergeSort(parsed.values) };
  },
};

// ---------------------------------------------------------------------------
// 4. Quick Sort (Lomuto Partition)
// ---------------------------------------------------------------------------
export function quickSortOracle(arr: number[]): number[] {
  return [...arr].sort((a, b) => a - b);
}

export function traceQuickSort(input: number[]): LessonTraceResult<ArraySortState> {
  const items: ElementItem[] = input.map((v, i) => ({ id: `qs-${i}`, value: v }));
  const snapshots: Snapshot<ArraySortState>[] = [];
  const fixed = new Set<number>();
  let comparisons = 0;
  let swaps = 0;

  const push = (
    stage: Snapshot<ArraySortState>["stage"],
    eventType: string,
    codeLine: number,
    comparing: number[],
    swapping: number[],
    pointers: Record<string, number | null>,
    narration: Snapshot<ArraySortState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "array-sort",
        items: deepClone(items),
        comparing,
        swapping,
        sorted: Array.from(fixed).sort((a, b) => a - b),
        passIndex: swaps,
        pointers,
      },
      counters: { comparisons, swaps, placed: fixed.size },
      variables: deepClone({ ...pointers, comparisons, swaps }),
      narration,
      result,
    });
  };

  push(
    "setup",
    "INIT",
    1,
    [],
    [],
    { lo: 0, hi: Math.max(0, items.length - 1) },
    makeNarration(`Loaded [${input.join(", ")}] for Quick Sort.`, "Each partition places one pivot into its final sorted index.", "Start partitioning.")
  );

  const qsort = (lo: number, hi: number) => {
    if (lo > hi) return;
    if (lo === hi) {
      fixed.add(lo);
      return;
    }
    const pivot = items[hi].value;
    let i = lo;
    for (let j = lo; j < hi; j++) {
      comparisons++;
      push(
        "execute",
        "COMPARE",
        5,
        [j, hi],
        [],
        { lo, i, j, pivot: hi },
        makeNarration(
          `Comparing arr[${j}] (${items[j].value}) against pivot ${pivot}.`,
          "Elements <= pivot move to the left partition.",
          items[j].value <= pivot ? `Swap index ${i} and ${j}.` : "Keep element on the right."
        )
      );
      if (items[j].value <= pivot) {
        if (i !== j) {
          [items[i], items[j]] = [items[j], items[i]];
          swaps++;
          push(
            "execute",
            "SWAP",
            6,
            [],
            [i, j],
            { lo, i, j, pivot: hi },
            makeNarration(`Swapped index ${i} and ${j}.`, "Grew the <= pivot zone.", "Advance j.")
          );
        }
        i++;
      }
    }
    [items[i], items[hi]] = [items[hi], items[i]];
    swaps++;
    fixed.add(i);
    push(
      "execute",
      "PIVOT_PLACE",
      8,
      [],
      [i, hi],
      { pivot: i },
      makeNarration(`Pivot ${pivot} locked at final index ${i}.`, "Everything left is <= pivot; everything right is > pivot.", "Recurse on left and right partitions.")
    );
    qsort(lo, i - 1);
    qsort(i + 1, hi);
  };

  qsort(0, items.length - 1);
  const out = items.map((x) => x.value);
  push(
    "result",
    "DONE",
    11,
    [],
    [],
    { lo: null, hi: null },
    makeNarration(`Quick Sort finished: [${out.join(", ")}].`, "All pivots are settled in place.", "Compare stability with Merge Sort.", `Sorted: [${out.join(", ")}].`),
    out
  );

  return { snapshots, outputSummary: `[${out.join(", ")}]`, finalResult: out };
}

export const quickSortLesson: LessonDefinition<{ array: string }, ArraySortState> = {
  id: "quick-sort",
  sectionSlug: "sorting",
  sectionName: "Sorting",
  title: "Quick Sort (In-Place Partition)",
  pattern: "Lomuto Partition D&C",
  visualType: "array",
  status: "implemented",
  difficulty: "Medium",
  timeSummary: "O(n log n) avg",
  spaceSummary: "O(log n)",
  tagline: "Partition around a pivot to sort in place with tight cache locality.",
  problemStatement: "Sort an array of integers in non-decreasing order by partitioning around a pivot.",
  constraints: ["0 <= n <= 12"],
  intuition: "After partitioning, the pivot sits in its exact final index; recurse independently on each side.",
  bruteForce: { title: "Selection Sort", summary: "Scan full suffix for min each step.", timeComplexity: "O(n²)", spaceComplexity: "O(1)" },
  optimal: { title: "Quick Sort", summary: "Average O(n log n) partition recursion.", timeComplexity: "O(n log n) avg / O(n²) worst", spaceComplexity: "O(log n)" },
  complexity: { bestTime: "O(n log n)", averageTime: "O(n log n)", worstTime: "O(n²)", space: "O(log n)", stable: "No", inPlace: "Yes" },
  tradeOffs: ["Fastest in practice on random arrays, but worst-case O(n²) on sorted input with naive pivot."],
  edgeCases: ["Already sorted", "All equal elements", "Empty array"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function quickSort(arr, lo, hi) {",
    "  if (lo >= hi) return;",
    "  const pivot = arr[hi]; let i = lo;",
    "  for (let j = lo; j < hi; j++) {",
    "    if (arr[j] <= pivot) {",
    "      [arr[i], arr[j]] = [arr[j], arr[i]];",
    "      i++;",
    "    }",
    "  }",
    "  [arr[i], arr[hi]] = [arr[hi], arr[i]];",
    "  return arr;",
    "}",
  ],
  inputFields: [{ key: "array", label: "Array", placeholder: "10, 7, 8, 9, 1, 5", helperText: "Up to 12 integers." }],
  defaultRawInput: { array: "10, 7, 8, 9, 1, 5" },
  presetInputs: [
    { label: "Standard", raw: { array: "10, 7, 8, 9, 1, 5" } },
    { label: "Duplicates", raw: { array: "4, 2, 4, 1, 2, 3" } },
  ],
  buildTraceFromRaw: (raw) => {
    const parsed = parseIntegerList(raw.array, { minLen: 0, maxLen: 12, allowEmpty: true });
    if (!parsed.ok) return parsed;
    return { ok: true, trace: traceQuickSort(parsed.values) };
  },
};

// ---------------------------------------------------------------------------
// 5. Prefix / Frequency Hashing
// ---------------------------------------------------------------------------
export function frequencyMapOracle(arr: number[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const v of arr) map[String(v)] = (map[String(v)] ?? 0) + 1;
  return map;
}

export function tracePrefixFrequency(input: number[]): LessonTraceResult<HashMapState> {
  const items: ElementItem[] = input.map((v, i) => ({ id: `hf-${i}`, value: v }));
  const counts = new Map<number, number>();
  const snapshots: Snapshot<HashMapState>[] = [];
  let maxKey = input[0] ?? 0;
  let maxFreq = 0;

  const toEntries = (activeKey: number | null, state: HashMapEntry["state"]): HashMapEntry[] =>
    Array.from(counts.entries()).map(([k, v]) => ({
      id: `hk-${k}`,
      key: String(k),
      value: String(v),
      state: activeKey === k ? state : "default",
    }));

  const push = (
    stage: Snapshot<HashMapState>["stage"],
    eventType: string,
    codeLine: number,
    activeIndex: number | null,
    activeKey: number | null,
    entryState: HashMapEntry["state"],
    lookupHit: boolean | null,
    narration: Snapshot<HashMapState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "hash-map",
        items: deepClone(items),
        activeIndex,
        foundPair: null,
        target: null,
        entries: toEntries(activeKey, entryState),
        lookupKey: activeKey === null ? null : String(activeKey),
        lookupHit,
      },
      counters: { uniqueKeys: counts.size, maxFreq },
      variables: { activeKey: activeKey ?? "—", maxKey: input.length ? maxKey : "—", maxFreq },
      narration,
      result,
    });
  };

  push("setup", "INIT", 2, null, null, "default", null, makeNarration("Initialized empty hash frequency map.", "Hash maps give O(1) average lookup and update per element.", "Scan index 0."));

  for (let i = 0; i < input.length; i++) {
    const val = input[i];
    const seen = counts.has(val);
    const next = (counts.get(val) ?? 0) + 1;
    counts.set(val, next);
    if (next > maxFreq) {
      maxFreq = next;
      maxKey = val;
    }
    push(
      "execute",
      seen ? "INCREMENT" : "INSERT",
      4,
      i,
      val,
      seen ? "hit" : "inserted",
      seen,
      makeNarration(
        seen ? `Incremented count[${val}] to ${next}.` : `Inserted key ${val} with count 1.`,
        seen ? "Key already existed in map (O(1) hash hit)." : "First time seeing this value.",
        i + 1 < input.length ? `Scan index ${i + 1}.` : "Report highest-frequency element."
      )
    );
  }

  const freqObj = frequencyMapOracle(input);
  push(
    "result",
    "DONE",
    7,
    null,
    input.length ? maxKey : null,
    "hit",
    true,
    makeNarration(
      input.length ? `Most frequent element is ${maxKey} (count ${maxFreq}).` : "Empty input has no keys.",
      "Single linear pass counted all occurrences.",
      "Compare against O(n²) nested counting loops.",
      input.length ? `Top key: ${maxKey} (${maxFreq}×).` : "Empty map."
    ),
    freqObj
  );

  return { snapshots, outputSummary: input.length ? `top=${maxKey} (${maxFreq}×)` : "{}", finalResult: freqObj };
}

export const prefixFrequencyLesson: LessonDefinition<{ array: string }, HashMapState> = {
  id: "prefix-frequency-hash",
  sectionSlug: "hashing",
  sectionName: "Hashing",
  title: "Hash Map Frequency & Prefix Counting",
  pattern: "Hash Map Counting",
  visualType: "hash-map",
  status: "implemented",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Count occurrences, prefixes, and duplicates in O(1) average per item.",
  problemStatement: "Build a hash frequency table for an integer array and identify the most frequent element.",
  constraints: ["0 <= n <= 16"],
  intuition: "Trading O(n) map memory eliminates repeated linear scans over seen elements.",
  bruteForce: { title: "Nested Scans", summary: "Count matches for each index.", timeComplexity: "O(n²)", spaceComplexity: "O(1)" },
  optimal: { title: "Hash Table Pass", summary: "Increment map[x] in one pass.", timeComplexity: "O(n)", spaceComplexity: "O(n)" },
  complexity: { bestTime: "O(n)", averageTime: "O(n)", worstTime: "O(n)", space: "O(n)" },
  tradeOffs: ["Worst-case hash collision degrades to O(n) without randomization, rare in practice."],
  edgeCases: ["Empty array", "All identical values", "All unique values"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function maxFrequency(arr) {",
    "  const freq = new Map();",
    "  for (const x of arr) {",
    "    freq.set(x, (freq.get(x) ?? 0) + 1);",
    "  }",
    "  // track key with maximum count",
    "  return freq;",
    "}",
  ],
  inputFields: [{ key: "array", label: "Array", placeholder: "2, 3, 2, 5, 3, 2, 7", helperText: "Up to 16 integers." }],
  defaultRawInput: { array: "2, 3, 2, 5, 3, 2, 7" },
  presetInputs: [
    { label: "Repeated", raw: { array: "2, 3, 2, 5, 3, 2, 7" } },
    { label: "All unique", raw: { array: "1, 4, 7, 9, 2" } },
  ],
  buildTraceFromRaw: (raw) => {
    const parsed = parseIntegerList(raw.array, { minLen: 0, maxLen: 16, allowEmpty: true });
    if (!parsed.ok) return parsed;
    return { ok: true, trace: tracePrefixFrequency(parsed.values) };
  },
};

// ---------------------------------------------------------------------------
// 6. KMP LPS Array & Pattern Matching
// ---------------------------------------------------------------------------
export function kmpLpsOracle(pattern: string): number[] {
  const lps = new Array(pattern.length).fill(0);
  let len = 0;
  for (let i = 1; i < pattern.length; ) {
    if (pattern[i] === pattern[len]) {
      lps[i++] = ++len;
    } else if (len > 0) {
      len = lps[len - 1];
    } else {
      lps[i++] = 0;
    }
  }
  return lps;
}

export function traceKmpLps(pattern: string): LessonTraceResult<MatrixState> {
  const n = pattern.length;
  const lps = new Array(n).fill(0);
  const snapshots: Snapshot<MatrixState>[] = [];
  let matches = 0;
  let fallbacks = 0;

  const makeMatrix = (activeCol: number | null, matchedCols: number[], fallbackCol: number | null): MatrixState => ({
    kind: "matrix",
    rows: 2,
    cols: Math.max(1, n),
    values: [
      pattern.split(""),
      lps.map((v) => v),
    ],
    activeCell: activeCol !== null ? [1, activeCol] : null,
    visitedCells: matchedCols.map((c) => [1, c] as [number, number]),
    highlightCells: fallbackCol !== null ? [[0, fallbackCol]] : [],
    label: `Pattern "${pattern}" (top row) vs. LPS prefix-suffix lengths (bottom row)`,
  });

  snapshots.push({
    stepIndex: 0,
    stage: "setup",
    eventType: "INIT",
    codeLine: 2,
    state: makeMatrix(0, [0], null),
    counters: { matches: 0, fallbacks: 0 },
    variables: { i: 1, len: 0, patternLen: n },
    narration: makeNarration(`Initialized LPS array of length ${n} with lps[0] = 0.`, "LPS[i] stores the longest proper prefix of pattern[0..i] that is also a suffix.", "Start scanning at i = 1."),
  });

  let len = 0;
  let i = 1;
  while (i < n) {
    if (pattern[i] === pattern[len]) {
      len++;
      lps[i] = len;
      matches++;
      snapshots.push({
        stepIndex: snapshots.length,
        stage: "execute",
        eventType: "MATCH",
        codeLine: 5,
        state: makeMatrix(i, Array.from({ length: i + 1 }, (_, x) => x), len - 1),
        counters: { matches, fallbacks },
        variables: { i, len, char: pattern[i] },
        narration: makeNarration(`Matched pattern[${i}]='${pattern[i]}' with prefix index ${len - 1}; set lps[${i}] = ${len}.`, "Prefix-suffix length grows by 1.", "Advance both i and len."),
      });
      i++;
    } else if (len > 0) {
      fallbacks++;
      const prevLen = len;
      len = lps[len - 1];
      snapshots.push({
        stepIndex: snapshots.length,
        stage: "execute",
        eventType: "FALLBACK",
        codeLine: 7,
        state: makeMatrix(i, Array.from({ length: i }, (_, x) => x), len),
        counters: { matches, fallbacks },
        variables: { i, len, prevLen },
        narration: makeNarration(`Mismatch at i=${i}; fell back len from ${prevLen} to lps[${prevLen - 1}] = ${len}.`, "Reuse already-matched prefix info instead of restarting from 0.", "Re-check pattern[i] against new len."),
      });
    } else {
      lps[i] = 0;
      snapshots.push({
        stepIndex: snapshots.length,
        stage: "execute",
        eventType: "ZERO",
        codeLine: 9,
        state: makeMatrix(i, Array.from({ length: i + 1 }, (_, x) => x), null),
        counters: { matches, fallbacks },
        variables: { i, len: 0 },
        narration: makeNarration(`No prefix matches ending at i=${i}; set lps[${i}] = 0.`, "len is already 0 so no fallback remains.", "Advance i."),
      });
      i++;
    }
  }

  snapshots.push({
    stepIndex: snapshots.length,
    stage: "result",
    eventType: "DONE",
    codeLine: 11,
    state: makeMatrix(null, Array.from({ length: n }, (_, x) => x), null),
    counters: { matches, fallbacks },
    variables: { lps: `[${lps.join(",")}]` },
    narration: makeNarration(`LPS table complete: [${lps.join(", ")}].`, "KMP computes the table in O(m) amortized time.", "Use LPS to skip redundant text comparisons.", `Done: LPS = [${lps.join(", ")}].`),
    result: lps,
  });

  return { snapshots, outputSummary: `LPS = [${lps.join(", ")}]`, finalResult: lps };
}

export const kmpPatternLesson: LessonDefinition<{ pattern: string }, MatrixState> = {
  id: "kmp-pattern-match",
  sectionSlug: "advanced-strings",
  sectionName: "Advanced Strings",
  title: "KMP LPS Table (String Matching)",
  pattern: "Prefix-Suffix Automaton",
  visualType: "matrix",
  status: "implemented",
  difficulty: "Hard",
  timeSummary: "O(n + m)",
  spaceSummary: "O(m)",
  tagline: "Never move the text pointer backward by precomputing longest prefix-suffix overlaps.",
  problemStatement: "Build the KMP Longest Proper Prefix-Suffix (LPS) table for a pattern string.",
  constraints: ["1 <= pattern.length <= 12"],
  intuition: "On mismatch at len, fall back to lps[len - 1] so previously matched characters stay reused.",
  bruteForce: { title: "Naive Matching", summary: "Restart comparison at every text offset.", timeComplexity: "O(n·m)", spaceComplexity: "O(1)" },
  optimal: { title: "KMP LPS Table", summary: "Linear amortized prefix fallback.", timeComplexity: "O(n + m)", spaceComplexity: "O(m)" },
  complexity: { bestTime: "O(m)", averageTime: "O(m)", worstTime: "O(m)", space: "O(m)" },
  tradeOffs: ["Slightly trickier fallback logic than Rabin-Karp, but zero hash collision risk."],
  edgeCases: ["All same characters", "No repeating prefix", "Single character"],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: [
    "function buildLPS(pat) {",
    "  const lps = Array(pat.length).fill(0);",
    "  let len = 0, i = 1;",
    "  while (i < pat.length) {",
    "    if (pat[i] === pat[len]) lps[i++] = ++len;",
    "    else if (len > 0) {",
    "      len = lps[len - 1];",
    "    } else {",
    "      lps[i++] = 0;",
    "    }",
    "  } return lps;",
    "}",
  ],
  inputFields: [{ key: "pattern", label: "Pattern string", placeholder: "ababcab", helperText: "1–12 characters." }],
  defaultRawInput: { pattern: "ababcab" },
  presetInputs: [
    { label: "Repeating", raw: { pattern: "ababcab" } },
    { label: "Dense overlap", raw: { pattern: "aaabaaa" } },
  ],
  buildTraceFromRaw: (raw) => {
    const p = raw.pattern.trim();
    if (p.length < 1 || p.length > 12) {
      return { ok: false, error: "Pattern must be between 1 and 12 characters." };
    }
    return { ok: true, trace: traceKmpLps(p) };
  },
};
