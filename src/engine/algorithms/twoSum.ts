import { deepClone, parseIntegerList } from "../clone.ts";
import { twoSumCheck, twoSumDone, twoSumInit, twoSumInsert } from "../narration.ts";
import type {
  ElementItem,
  HashMapEntry,
  HashMapState,
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
} from "../types.ts";

export interface TwoSumInput {
  array: string;
  target: string;
}

const CODE_LINES = [
  "function twoSum(nums, target) {",
  "  const seen = new Map();",
  "  for (let i = 0; i < nums.length; i++) {",
  "    const complement = target - nums[i];",
  "    if (seen.has(complement)) {",
  "      return [seen.get(complement), i];",
  "    }",
  "    seen.set(nums[i], i);",
  "  }",
  "  return [-1, -1];",
  "}",
];

/** Independent O(n^2) brute-force oracle for Two Sum verification. */
export function twoSumOracle(nums: number[], target: number): [number, number] | null {
  for (let j = 0; j < nums.length; j++) {
    for (let i = 0; i < j; i++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return null;
}

export function traceTwoSum(nums: number[], target: number): LessonTraceResult<HashMapState> {
  const items: ElementItem[] = nums.map((value, idx) => ({ id: `ts-${idx}`, value }));
  const seen = new Map<number, number>();
  const entries: HashMapEntry[] = [];
  let lookups = 0;
  let inserts = 0;
  const snapshots: Snapshot<HashMapState>[] = [];

  const record = (
    stage: Snapshot<HashMapState>["stage"],
    eventType: string,
    codeLine: number,
    activeIndex: number | null,
    foundPair: [number, number] | null,
    lookupKey: string | null,
    lookupHit: boolean | null,
    vars: Record<string, string | number | boolean | null>,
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
        foundPair: foundPair ? [...foundPair] as [number, number] : null,
        target,
        entries: deepClone(entries),
        lookupKey,
        lookupHit,
      },
      counters: { lookups, inserts, mapSize: entries.length },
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
    null,
    null,
    { n: nums.length, target, i: null, complement: null },
    twoSumInit(nums, target)
  );

  for (let i = 0; i < nums.length; i++) {
    const val = nums[i];
    const complement = target - val;
    lookups++;

    for (const e of entries) e.state = "default";
    const hitIdx = seen.has(complement) ? seen.get(complement)! : null;
    if (hitIdx !== null) {
      const hitEntry = entries.find((e) => e.key === String(complement));
      if (hitEntry) hitEntry.state = "hit";
    }

    record(
      "execute",
      "CHECK_COMPLEMENT",
      5,
      i,
      hitIdx !== null ? [hitIdx, i] : null,
      String(complement),
      hitIdx !== null,
      { i, "nums[i]": val, target, complement },
      twoSumCheck(i, val, complement, hitIdx)
    );

    if (hitIdx !== null) {
      const pair: [number, number] = [hitIdx, i];
      record(
        "result",
        "FOUND_PAIR",
        6,
        i,
        pair,
        String(complement),
        true,
        { i, result: `[${pair[0]}, ${pair[1]}]` },
        twoSumDone(pair, target, lookups),
        pair
      );
      return { snapshots, outputSummary: `[${pair[0]}, ${pair[1]}]`, finalResult: pair };
    }

    if (!seen.has(val)) {
      seen.set(val, i);
      entries.push({ id: `hm-${val}-${i}`, key: String(val), value: String(i), state: "inserted" });
      inserts++;
    } else {
      seen.set(val, i);
      const existing = entries.find((e) => e.key === String(val));
      if (existing) {
        existing.value = String(i);
        existing.state = "inserted";
      }
      inserts++;
    }

    record(
      "execute",
      "INSERT_ENTRY",
      8,
      i,
      null,
      null,
      null,
      { i, "nums[i]": val, mapSize: entries.length },
      twoSumInsert(i, val)
    );
  }

  for (const e of entries) e.state = "default";
  record(
    "result",
    "NO_PAIR",
    10,
    null,
    null,
    null,
    null,
    { target, result: "[-1, -1]" },
    twoSumDone(null, target, lookups),
    null
  );
  return { snapshots, outputSummary: "[-1, -1] (no match)", finalResult: null };
}

export const twoSumLesson: LessonDefinition<TwoSumInput, HashMapState> = {
  id: "two-sum-hashing",
  sectionSlug: "hashing",
  sectionName: "Hashing",
  title: "Two Sum (Hash Map)",
  pattern: "Complement Lookup Hashing",
  visualType: "hash-map",
  status: "tested",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Replace O(n²) pair scanning with O(1) average complement lookups in a hash map.",
  problemStatement:
    "Given an array of integers and a target sum, return indices [i, j] of two distinct elements whose values add up to target, or [-1, -1] if no such pair exists.",
  constraints: ["0 <= nums.length <= 14", "-999 <= nums[i], target <= 999"],
  intuition:
    "While visiting nums[i], you already know the exact partner value you need: complement = target - nums[i]. Storing previously seen values in a hash map lets you test whether that partner appeared in O(1) average time.",
  bruteForce: {
    title: "Nested Loop Pair Check",
    summary: "Compare every pair (i, j) with i < j until nums[i] + nums[j] equals target.",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
  },
  optimal: {
    title: "One-Pass Hash Map",
    summary: "Check complement in map before inserting current element to prevent self-pairing.",
    timeComplexity: "O(n) average",
    spaceComplexity: "O(n)",
  },
  complexity: {
    bestTime: "O(1) — first two elements sum to target",
    averageTime: "O(n)",
    worstTime: "O(n) average (hash collisions degrade worst-case if poorly hashed)",
    space: "O(n) for the hash map",
  },
  tradeOffs: [
    "Trades O(n) extra memory for a dramatic drop from quadratic to linear runtime.",
    "Always look up BEFORE inserting so an element cannot match itself (e.g., target = 6 with single 3).",
  ],
  edgeCases: [
    "Duplicate values that form the target (e.g., [3, 3] with target 6).",
    "Negative numbers (e.g., [-3, 4, 3, 90] with target 0).",
    "No matching pair — cleanly returns [-1, -1].",
    "Empty or single-element array.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    { key: "array", label: "Array", placeholder: "2, 7, 11, 15", helperText: "Comma-separated integers." },
    { key: "target", label: "Target sum", placeholder: "9", helperText: "Integer target." },
  ],
  defaultRawInput: { array: "3, 11, 2, 15, 7", target: "9" },
  presetInputs: [
    { label: "Standard", raw: { array: "3, 11, 2, 15, 7", target: "9" } },
    { label: "Duplicates", raw: { array: "3, 2, 3", target: "6" } },
    { label: "Negatives", raw: { array: "-4, 5, 1, 8, 4", target: "0" } },
    { label: "No Match", raw: { array: "1, 4, 6, 9", target: "20" } },
  ],
  buildTraceFromRaw(raw) {
    const arr = parseIntegerList(raw.array, { minLen: 0, maxLen: 14, allowEmpty: true });
    if (!arr.ok) return arr;
    const t = raw.target.trim();
    if (!/^-?\d+$/.test(t)) return { ok: false, error: "Target must be an integer." };
    const target = Number(t);
    if (target < -999 || target > 999) return { ok: false, error: "Target must be between -999 and 999." };
    return { ok: true, trace: traceTwoSum(arr.values, target) };
  },
};
