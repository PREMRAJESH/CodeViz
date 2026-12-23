import { deepClone, parseIntegerList } from "../clone.ts";
import {
  bubbleSortCompare,
  bubbleSortDone,
  bubbleSortInit,
  bubbleSortPassEnd,
  bubbleSortPassStart,
  bubbleSortSwap,
} from "../narration.ts";
import type {
  ArraySortState,
  ElementItem,
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
} from "../types.ts";

export interface BubbleSortInput {
  array: string;
}

const CODE_LINES = [
  "function bubbleSort(arr) {",
  "  const n = arr.length;",
  "  for (let i = 0; i < n - 1; i++) {",
  "    let swapped = false;",
  "    for (let j = 0; j < n - i - 1; j++) {",
  "      if (arr[j] > arr[j + 1]) {",
  "        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];",
  "        swapped = true;",
  "      }",
  "    }",
  "    if (!swapped) break;",
  "  }",
  "  return arr;",
  "}",
];

/** Independent reference oracle for Bubble Sort verification. */
export function bubbleSortOracle(input: number[]): number[] {
  return [...input].sort((a, b) => a - b);
}

export function traceBubbleSort(input: number[]): LessonTraceResult<ArraySortState> {
  const items: ElementItem[] = input.map((value, idx) => ({
    id: `el-${idx}`,
    value,
  }));
  const n = items.length;
  const sortedSet = new Set<number>();
  let comparisons = 0;
  let swaps = 0;
  let passes = 0;

  const snapshots: Snapshot<ArraySortState>[] = [];

  const record = (
    stage: Snapshot<ArraySortState>["stage"],
    eventType: string,
    codeLine: number,
    overrides: Partial<ArraySortState>,
    vars: Record<string, string | number | boolean | null>,
    narration: Snapshot<ArraySortState>["narration"],
    result?: unknown
  ) => {
    const state: ArraySortState = {
      kind: "array-sort",
      items: deepClone(items),
      comparing: overrides.comparing ? [...overrides.comparing] : [],
      swapping: overrides.swapping ? [...overrides.swapping] : [],
      sorted: overrides.sorted ? [...overrides.sorted] : Array.from(sortedSet).sort((a, b) => a - b),
      passIndex: overrides.passIndex ?? passes,
      pointers: deepClone(overrides.pointers ?? { i: null, j: null }),
    };

    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state,
      counters: {
        comparisons,
        swaps,
        passes,
        sortedCount: state.sorted.length,
      },
      variables: deepClone(vars),
      narration,
      result,
    });
  };

  record(
    "setup",
    "INIT",
    2,
    { passIndex: 0, pointers: { i: null, j: null } },
    { n, i: null, j: null, swapped: false },
    bubbleSortInit(input)
  );

  if (n <= 1) {
    if (n === 1) sortedSet.add(0);
    const finalValues = items.map((x) => x.value);
    record(
      "result",
      "SORT_COMPLETE",
      13,
      { sorted: n === 1 ? [0] : [] },
      { n, i: null, j: null, swapped: false },
      bubbleSortDone(finalValues, comparisons, swaps),
      finalValues
    );
    return {
      snapshots,
      outputSummary: `[${finalValues.join(", ")}]`,
      finalResult: finalValues,
    };
  }

  for (let i = 0; i < n - 1; i++) {
    passes = i + 1;
    let swapped = false;
    const limit = n - i - 1;

    record(
      "execute",
      "PASS_START",
      3,
      { passIndex: i, pointers: { i, j: 0 } },
      { n, i, j: null, swapped: false, unsortedEnd: limit },
      bubbleSortPassStart(i, limit)
    );

    for (let j = 0; j < limit; j++) {
      const leftVal = items[j].value;
      const rightVal = items[j + 1].value;
      const willSwap = leftVal > rightVal;
      comparisons++;

      record(
        "execute",
        "COMPARE",
        6,
        { passIndex: i, comparing: [j, j + 1], pointers: { i, j } },
        { n, i, j, "arr[j]": leftVal, "arr[j+1]": rightVal, swapped },
        bubbleSortCompare(j, leftVal, rightVal, willSwap)
      );

      if (willSwap) {
        const tmp = items[j];
        items[j] = items[j + 1];
        items[j + 1] = tmp;
        swapped = true;
        swaps++;

        record(
          "execute",
          "SWAP",
          7,
          { passIndex: i, swapping: [j, j + 1], pointers: { i, j } },
          { n, i, j, "arr[j]": items[j].value, "arr[j+1]": items[j + 1].value, swapped: true },
          bubbleSortSwap(j, leftVal, rightVal)
        );
      }
    }

    if (!swapped) {
      for (let k = 0; k < n; k++) sortedSet.add(k);
      record(
        "execute",
        "EARLY_EXIT",
        11,
        { passIndex: i, pointers: { i, j: null } },
        { n, i, j: null, swapped: false },
        bubbleSortPassEnd(0, items[0].value, true)
      );
      break;
    }

    sortedSet.add(limit);
    record(
      "execute",
      "PASS_END",
      11,
      { passIndex: i, pointers: { i, j: null } },
      { n, i, j: null, swapped: true },
      bubbleSortPassEnd(limit, items[limit].value, false)
    );
  }

  for (let k = 0; k < n; k++) sortedSet.add(k);
  const finalValues = items.map((x) => x.value);

  record(
    "result",
    "SORT_COMPLETE",
    13,
    { passIndex: passes, pointers: { i: null, j: null } },
    { n, i: null, j: null, swapped: false },
    bubbleSortDone(finalValues, comparisons, swaps),
    finalValues
  );

  return {
    snapshots,
    outputSummary: `[${finalValues.join(", ")}]`,
    finalResult: finalValues,
  };
}

export const bubbleSortLesson: LessonDefinition<BubbleSortInput, ArraySortState> = {
  id: "bubble-sort",
  sectionSlug: "sorting",
  sectionName: "Sorting",
  title: "Bubble Sort",
  pattern: "Adjacent Swap Sorting",
  visualType: "array",
  status: "tested",
  difficulty: "Easy",
  timeSummary: "O(n²)",
  spaceSummary: "O(1)",
  tagline: "Compare neighbors, swap out-of-order pairs, and exit early when sorted.",
  problemStatement:
    "Given an array of integers, sort it in ascending order in place by repeatedly comparing adjacent elements and swapping them whenever the left element is greater than the right element.",
  constraints: [
    "0 <= arr.length <= 16 (visualization limit for clear step reading)",
    "-999 <= arr[i] <= 999",
    "Must mutate order stably (equal values retain original relative order)",
  ],
  intuition:
    "In each pass from left to right, the largest unsorted element keeps winning neighbor comparisons and 'bubbles' directly to the end of the unsorted prefix. Once a full pass finishes with zero swaps, every adjacent pair is ordered, so we stop early.",
  bruteForce: {
    title: "Naive Bubble Sort (No Early Exit)",
    summary: "Always executes n − 1 full passes even when the array is already sorted.",
    timeComplexity: "O(n²) always",
    spaceComplexity: "O(1)",
  },
  optimal: {
    title: "Bubble Sort with Early-Exit Flag",
    summary: "Tracks whether any swap occurred during a pass and stops immediately if none did.",
    timeComplexity: "O(n) best · O(n²) avg/worst",
    spaceComplexity: "O(1)",
  },
  complexity: {
    bestTime: "O(n) — already sorted input with early-exit flag",
    averageTime: "O(n²)",
    worstTime: "O(n²) — reverse-sorted input",
    space: "O(1) auxiliary",
    stable: "Yes (strict > comparison preserves equal order)",
    inPlace: "Yes",
  },
  tradeOffs: [
    "Simple to implement and trace, with zero extra memory overhead.",
    "Stable and adaptive (detects already-sorted input in one pass).",
    "Poor scaling beyond small inputs because it performs O(n²) swaps in the worst case — prefer Merge Sort, Quick Sort, or Timsort in production.",
  ],
  edgeCases: [
    "Empty array [] — zero comparisons, returns immediately.",
    "Single element [42] — already sorted.",
    "Already sorted [1, 2, 3, 4] — finishes in 1 pass with 0 swaps.",
    "Reverse sorted [9, 7, 5, 3, 1] — triggers maximum swaps: n(n-1)/2.",
    "Duplicates [5, 2, 5, 1] — strict > avoids swapping equal elements.",
    "Negative values [-4, 10, -12, 0] — works identically for signed integers.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    {
      key: "array",
      label: "Array elements",
      placeholder: "64, 34, 25, 12, 22, 11, 90",
      helperText: "Comma-separated integers (up to 14 values).",
    },
  ],
  defaultRawInput: { array: "64, 34, 25, 12, 22, 11, 90" },
  presetInputs: [
    { label: "Standard", raw: { array: "64, 34, 25, 12, 22, 11, 90" } },
    { label: "Already Sorted", raw: { array: "5, 12, 19, 24, 31" } },
    { label: "Reverse Sorted", raw: { array: "50, 40, 30, 20, 10" } },
    { label: "Duplicates", raw: { array: "7, 3, 7, 1, 3, 2" } },
  ],
  buildTraceFromRaw(raw) {
    const parsed = parseIntegerList(raw.array, { minLen: 0, maxLen: 14, allowEmpty: true });
    if (!parsed.ok) return parsed;
    return { ok: true, trace: traceBubbleSort(parsed.values) };
  },
};
