import { deepClone, parseIntegerList } from "../clone.ts";
import {
  binarySearchFound,
  binarySearchInit,
  binarySearchNotFound,
  binarySearchProbe,
  binarySearchShrink,
} from "../narration.ts";
import type {
  ArraySearchState,
  ElementItem,
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
} from "../types.ts";

export interface BinarySearchInput {
  array: string;
  target: string;
}

const CODE_LINES = [
  "function binarySearch(arr, target) {",
  "  let left = 0;",
  "  let right = arr.length - 1;",
  "  while (left <= right) {",
  "    const mid = left + Math.floor((right - left) / 2);",
  "    if (arr[mid] === target) {",
  "      return mid;",
  "    }",
  "    if (arr[mid] < target) {",
  "      left = mid + 1;",
  "    } else {",
  "      right = mid - 1;",
  "    }",
  "  }",
  "  return -1;",
  "}",
];

/** Independent linear-scan oracle for verifying Binary Search. */
export function binarySearchOracle(sortedArr: number[], target: number): number {
  return sortedArr.indexOf(target);
}

function isAscending(values: number[]): boolean {
  for (let i = 1; i < values.length; i++) {
    if (values[i] < values[i - 1]) return false;
  }
  return true;
}

export function traceBinarySearch(
  input: number[],
  target: number
): LessonTraceResult<ArraySearchState> {
  const items: ElementItem[] = input.map((value, idx) => ({
    id: `bs-${idx}`,
    value,
  }));
  const eliminated = new Set<number>();
  let left = 0;
  let right = items.length - 1;
  let probes = 0;
  const snapshots: Snapshot<ArraySearchState>[] = [];

  const record = (
    stage: Snapshot<ArraySearchState>["stage"],
    eventType: string,
    codeLine: number,
    mid: number | null,
    foundIndex: number | null,
    notFound: boolean,
    vars: Record<string, string | number | boolean | null>,
    narration: Snapshot<ArraySearchState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "array-search",
        items: deepClone(items),
        target,
        left,
        right,
        mid,
        eliminated: Array.from(eliminated).sort((a, b) => a - b),
        foundIndex,
        notFound,
      },
      counters: {
        probes,
        eliminated: eliminated.size,
        windowSize: Math.max(0, right - left + 1),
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
    null,
    null,
    false,
    { n: items.length, target, left, right, mid: null },
    binarySearchInit(input, target)
  );

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const midVal = items[mid].value;
    probes++;

    record(
      "execute",
      "PROBE_MID",
      5,
      mid,
      null,
      false,
      { target, left, right, mid, "arr[mid]": midVal },
      binarySearchProbe(left, right, mid, midVal, target)
    );

    if (midVal === target) {
      record(
        "result",
        "FOUND",
        7,
        mid,
        mid,
        false,
        { target, left, right, mid, "arr[mid]": midVal, result: mid },
        binarySearchFound(mid, midVal, probes),
        mid
      );
      return {
        snapshots,
        outputSummary: `Found at index ${mid}`,
        finalResult: mid,
      };
    }

    if (midVal < target) {
      const from = left;
      const to = mid;
      for (let k = from; k <= to; k++) eliminated.add(k);
      left = mid + 1;
      record(
        "execute",
        "DISCARD_LEFT",
        10,
        mid,
        null,
        false,
        { target, left, right, mid, discarded: `[${from}..${to}]` },
        binarySearchShrink("right", left, right, from, to)
      );
    } else {
      const from = mid;
      const to = right;
      for (let k = from; k <= to; k++) eliminated.add(k);
      right = mid - 1;
      record(
        "execute",
        "DISCARD_RIGHT",
        12,
        mid,
        null,
        false,
        { target, left, right, mid, discarded: `[${from}..${to}]` },
        binarySearchShrink("left", left, right, from, to)
      );
    }
  }

  record(
    "result",
    "NOT_FOUND",
    15,
    null,
    null,
    true,
    { target, left, right, mid: null, result: -1 },
    binarySearchNotFound(target, probes),
    -1
  );

  return {
    snapshots,
    outputSummary: `Not found (-1)`,
    finalResult: -1,
  };
}

export const binarySearchLesson: LessonDefinition<BinarySearchInput, ArraySearchState> = {
  id: "binary-search",
  sectionSlug: "binary-search",
  sectionName: "Binary Search",
  title: "Binary Search",
  pattern: "Divide & Conquer Search",
  visualType: "array",
  status: "tested",
  difficulty: "Easy",
  timeSummary: "O(log n)",
  spaceSummary: "O(1)",
  tagline: "Cut the sorted search window in half on every comparison.",
  problemStatement:
    "Given an ascending sorted array of integers and a target value, return the index of target if it exists, or -1 if it does not appear in the array.",
  constraints: [
    "Array must be sorted in non-decreasing order",
    "0 <= arr.length <= 16 (visualization limit)",
    "-999 <= arr[i], target <= 999",
  ],
  intuition:
    "Inspecting the middle element tells us immediately whether the target equals it, lies strictly to the left, or lies strictly to the right. Every single comparison discards half of the remaining candidates.",
  bruteForce: {
    title: "Linear Search",
    summary: "Scan every element from index 0 until the target matches or the array ends.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
  },
  optimal: {
    title: "Iterative Binary Search",
    summary: "Maintain [left, right] bounds and shrink by half using overflow-safe midpoint calculation.",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
  },
  complexity: {
    bestTime: "O(1) — target is at the initial midpoint",
    averageTime: "O(log n)",
    worstTime: "O(log n)",
    space: "O(1) iterative (vs O(log n) recursive stack)",
  },
  tradeOffs: [
    "Orders of magnitude faster than linear search for large sorted datasets.",
    "Requires sorted input — if you only search once on unsorted data, O(n) linear scan beats sorting + searching.",
    "Iterative form avoids call-stack overhead and overflow by computing left + floor((right - left) / 2).",
  ],
  edgeCases: [
    "Empty array [] — returns -1 immediately.",
    "Single element — checks index 0 once.",
    "Target at first index (left boundary) or last index (right boundary).",
    "Target smaller than min or larger than max — terminates in floor(log2 n) + 1 probes.",
    "Pointers collide (left === right === mid) — handled cleanly without label overlap.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    {
      key: "array",
      label: "Sorted array",
      placeholder: "4, 11, 16, 25, 34, 48, 64, 79, 90",
      helperText: "Ascending comma-separated integers (up to 16).",
    },
    {
      key: "target",
      label: "Target value",
      placeholder: "48",
      helperText: "Single integer to search for.",
    },
  ],
  defaultRawInput: { array: "4, 11, 16, 25, 34, 48, 64, 79, 90", target: "48" },
  presetInputs: [
    { label: "Found (Right Half)", raw: { array: "4, 11, 16, 25, 34, 48, 64, 79, 90", target: "48" } },
    { label: "Not Found", raw: { array: "4, 11, 16, 25, 34, 48, 64, 79, 90", target: "50" } },
    { label: "First Element", raw: { array: "10, 20, 30, 40, 50, 60", target: "10" } },
    { label: "Single Element", raw: { array: "7", target: "7" } },
  ],
  buildTraceFromRaw(raw) {
    const parsedArr = parseIntegerList(raw.array, { minLen: 0, maxLen: 16, allowEmpty: true });
    if (!parsedArr.ok) return parsedArr;
    if (!isAscending(parsedArr.values)) {
      return {
        ok: false,
        error: "Binary Search requires a sorted (non-decreasing) array. Sort the numbers and try again.",
      };
    }
    const targetToken = raw.target.trim();
    if (!/^-?\d+$/.test(targetToken)) {
      return { ok: false, error: "Target must be a single valid integer." };
    }
    const target = Number(targetToken);
    if (target < -999 || target > 999) {
      return { ok: false, error: "Target must be between -999 and 999." };
    }
    return { ok: true, trace: traceBinarySearch(parsedArr.values, target) };
  },
};
