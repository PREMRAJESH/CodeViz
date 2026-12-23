import { deepClone, parseIntegerList } from "../clone.ts";
import {
  heapCompareChild,
  heapDone,
  heapifyStart,
  heapInit,
  heapNodeSettled,
  heapSwap,
} from "../narration.ts";
import type {
  ElementItem,
  HeapState,
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
} from "../types.ts";

export interface HeapifyInput {
  array: string;
}

const CODE_LINES = [
  "function buildMaxHeap(arr) {",
  "  const n = arr.length;",
  "  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {",
  "    heapify(arr, n, i);",
  "  }",
  "  return arr;",
  "}",
  "function heapify(arr, heapSize, i) {",
  "  let largest = i;",
  "  const left = 2 * i + 1, right = 2 * i + 2;",
  "  if (left < heapSize && arr[left] > arr[largest]) largest = left;",
  "  if (right < heapSize && arr[right] > arr[largest]) largest = right;",
  "  if (largest !== i) {",
  "    [arr[i], arr[largest]] = [arr[largest], arr[i]];",
  "    heapify(arr, heapSize, largest);",
  "  }",
  "}",
];

/** Independent validator: checks max-heap property across the entire array. */
export function isValidMaxHeap(arr: number[]): boolean {
  const n = arr.length;
  for (let i = 0; i < Math.floor(n / 2); i++) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < n && arr[i] < arr[left]) return false;
    if (right < n && arr[i] < arr[right]) return false;
  }
  return true;
}

/** Independent oracle for verifying Max-Heap build. */
export function buildMaxHeapOracle(input: number[]): number[] {
  const arr = [...input];
  const n = arr.length;
  const sift = (i: number) => {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      sift(largest);
    }
  };
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) sift(i);
  return arr;
}

export function traceHeapify(input: number[]): LessonTraceResult<HeapState> {
  const items: ElementItem[] = input.map((value, idx) => ({
    id: `hp-${idx}`,
    value,
  }));
  const n = items.length;
  const heapified = new Set<number>();
  for (let i = Math.floor(n / 2); i < n; i++) {
    heapified.add(i); // Leaves trivially satisfy max-heap property
  }

  let comparisons = 0;
  let swaps = 0;
  const snapshots: Snapshot<HeapState>[] = [];

  const record = (
    stage: Snapshot<HeapState>["stage"],
    eventType: string,
    codeLine: number,
    opts: {
      currentIndex?: number | null;
      leftChildIndex?: number | null;
      rightChildIndex?: number | null;
      largestIndex?: number | null;
      comparing?: number[];
      swapping?: number[];
    },
    vars: Record<string, string | number | boolean | null>,
    narration: Snapshot<HeapState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "heap",
        items: deepClone(items),
        heapSize: n,
        currentIndex: opts.currentIndex ?? null,
        leftChildIndex: opts.leftChildIndex ?? null,
        rightChildIndex: opts.rightChildIndex ?? null,
        largestIndex: opts.largestIndex ?? null,
        comparing: opts.comparing ? [...opts.comparing] : [],
        swapping: opts.swapping ? [...opts.swapping] : [],
        heapifiedIndices: Array.from(heapified).sort((a, b) => a - b),
      },
      counters: {
        comparisons,
        swaps,
        heapSize: n,
        heapifiedCount: heapified.size,
      },
      variables: deepClone(vars),
      narration,
      result,
    });
  };

  const lastNonLeaf = Math.floor(n / 2) - 1;
  record(
    "setup",
    "INIT",
    2,
    { currentIndex: lastNonLeaf >= 0 ? lastNonLeaf : null },
    { n, heapSize: n, i: lastNonLeaf >= 0 ? lastNonLeaf : null, largest: null },
    heapInit(input, lastNonLeaf)
  );

  const siftDown = (i: number) => {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    const hasLeft = left < n;
    const hasRight = right < n;

    record(
      "execute",
      "HEAPIFY_START",
      8,
      {
        currentIndex: i,
        leftChildIndex: hasLeft ? left : null,
        rightChildIndex: hasRight ? right : null,
        largestIndex: largest,
      },
      {
        heapSize: n,
        i,
        largest,
        left: hasLeft ? left : "—",
        right: hasRight ? right : "—",
      },
      heapifyStart(i, items[i].value, hasLeft ? left : null, hasRight ? right : null)
    );

    if (hasLeft) {
      const childVal = items[left].value;
      const curLargestVal = items[largest].value;
      const wins = childVal > curLargestVal;
      comparisons++;
      const prevLargest = largest;
      if (wins) largest = left;

      record(
        "execute",
        "COMPARE_LEFT",
        11,
        {
          currentIndex: i,
          leftChildIndex: left,
          rightChildIndex: hasRight ? right : null,
          largestIndex: largest,
          comparing: [prevLargest, left],
        },
        { i, left, right: hasRight ? right : "—", largest, "arr[left]": childVal },
        heapCompareChild("left", left, childVal, prevLargest, curLargestVal, wins)
      );
    }

    if (hasRight) {
      const childVal = items[right].value;
      const curLargestVal = items[largest].value;
      const wins = childVal > curLargestVal;
      comparisons++;
      const prevLargest = largest;
      if (wins) largest = right;

      record(
        "execute",
        "COMPARE_RIGHT",
        12,
        {
          currentIndex: i,
          leftChildIndex: hasLeft ? left : null,
          rightChildIndex: right,
          largestIndex: largest,
          comparing: [prevLargest, right],
        },
        { i, left: hasLeft ? left : "—", right, largest, "arr[right]": childVal },
        heapCompareChild("right", right, childVal, prevLargest, curLargestVal, wins)
      );
    }

    if (largest !== i) {
      const parentVal = items[i].value;
      const childVal = items[largest].value;
      const tmp = items[i];
      items[i] = items[largest];
      items[largest] = tmp;
      swaps++;

      record(
        "execute",
        "SWAP_NODES",
        14,
        {
          currentIndex: i,
          leftChildIndex: hasLeft ? left : null,
          rightChildIndex: hasRight ? right : null,
          largestIndex: largest,
          swapping: [i, largest],
        },
        { i, largest, swappedParent: parentVal, swappedChild: childVal },
        heapSwap(i, parentVal, largest, childVal)
      );

      siftDown(largest);
    } else {
      heapified.add(i);
      record(
        "execute",
        "NODE_SETTLED",
        16,
        { currentIndex: i, largestIndex: i },
        { i, largest, "arr[i]": items[i].value },
        heapNodeSettled(i, items[i].value)
      );
    }
  };

  for (let i = lastNonLeaf; i >= 0; i--) {
    siftDown(i);
    heapified.add(i);
  }

  const finalValues = items.map((x) => x.value);
  record(
    "result",
    "HEAP_COMPLETE",
    6,
    { currentIndex: 0 },
    { n, root: finalValues[0] ?? "empty", comparisons, swaps },
    heapDone(finalValues, comparisons, swaps),
    finalValues
  );

  return {
    snapshots,
    outputSummary: `[${finalValues.join(", ")}]`,
    finalResult: finalValues,
  };
}

export const heapifyLesson: LessonDefinition<HeapifyInput, HeapState> = {
  id: "heapify",
  sectionSlug: "heaps",
  sectionName: "Heaps",
  title: "Heapify (Max-Heap)",
  pattern: "Sift-Down / Build Heap",
  visualType: "heap",
  status: "tested",
  difficulty: "Medium",
  timeSummary: "O(n)",
  spaceSummary: "O(log n)",
  tagline: "Watch tree and array stay synced while sifting every parent down into a valid max-heap.",
  problemStatement:
    "Given an unsorted array representing a complete binary tree, convert it in place into a max-heap where every parent index i satisfies arr[i] >= arr[2i+1] and arr[i] >= arr[2i+2].",
  constraints: [
    "0 <= arr.length <= 15 (keeps tree layout readable without horizontal overflow)",
    "-999 <= arr[i] <= 999",
    "Uses 0-based indexing: left = 2i+1, right = 2i+2, parent = floor((i-1)/2)",
  ],
  intuition:
    "Leaf nodes already satisfy the heap rule because they have no children. By walking backward from the last internal node (floor(n/2) − 1) to index 0 and sifting each node down, both subtrees below it are already valid max-heaps — guaranteeing tight O(n) total work.",
  bruteForce: {
    title: "Repeated Heap Insert (Top-Down)",
    summary: "Insert elements one by one from index 0 and sift each up to the root.",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(1)",
  },
  optimal: {
    title: "Floyd's Bottom-Up Build Heap (Sift-Down)",
    summary: "Skip all leaves and sift down from floor(n/2) − 1 down to 0.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(log n) recursive · O(1) iterative",
  },
  complexity: {
    bestTime: "O(n) — already satisfies max-heap",
    averageTime: "O(n)",
    worstTime: "O(n) — reverse-ordered values still sum to < 2n swaps",
    space: "O(log n) recursion depth (O(1) if written iteratively)",
    inPlace: "Yes",
  },
  tradeOffs: [
    "Bottom-up heapify beats repeated insertion asymptotically (O(n) vs O(n log n)) because most nodes sit near the bottom with tiny heights.",
    "A heap gives O(1) max lookup and O(log n) extraction without fully sorting the array.",
    "Not a stable transformation — equal values can trade relative positions during swaps.",
  ],
  edgeCases: [
    "Empty array [] or single element [5] — already a valid max-heap.",
    "Two elements [3, 9] — single swap places 9 at root.",
    "Already valid max-heap [90, 64, 50, 12, 22] — zero swaps performed.",
    "All duplicates [7, 7, 7, 7] — strict > avoids unnecessary swaps.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    {
      key: "array",
      label: "Array elements",
      placeholder: "4, 10, 3, 5, 1, 8, 12",
      helperText: "Comma-separated integers mapped to a complete binary tree (up to 15).",
    },
  ],
  defaultRawInput: { array: "4, 10, 3, 5, 1, 8, 12" },
  presetInputs: [
    { label: "Standard", raw: { array: "4, 10, 3, 5, 1, 8, 12" } },
    { label: "Ascending (Worst)", raw: { array: "1, 2, 3, 4, 5, 6, 7" } },
    { label: "Already Max-Heap", raw: { array: "90, 64, 50, 12, 22, 11, 25" } },
    { label: "Duplicates", raw: { array: "5, 5, 9, 5, 2, 9, 1" } },
  ],
  buildTraceFromRaw(raw) {
    const parsed = parseIntegerList(raw.array, { minLen: 0, maxLen: 15, allowEmpty: true });
    if (!parsed.ok) return parsed;
    return { ok: true, trace: traceHeapify(parsed.values) };
  },
};
