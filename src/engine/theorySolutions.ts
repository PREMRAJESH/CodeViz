import type { CodeLanguage } from "@/lib/store.tsx";
import { getEnhancementById } from "./codeSnippets.ts";
import { ENGINE_MAP, resolveLessonById } from "./lessonResolver.ts";
import { EXACT_ENGINE_SYNC_IDS, getProblemSpecificCode } from "./problemCode/index.ts";
import { STRIVER_SHEET, type SheetProblem } from "./striverSheet.ts";

export type SolutionTierKey = "worst" | "average" | "best";

export interface ComplexityCases {
  best: string;
  average: string;
  worst: string;
}

export interface SolutionApproach {
  tier: SolutionTierKey;
  label: string;
  title: string;
  summary: string;
  time: ComplexityCases;
  space: string;
  tradeOff: string;
  code: Record<CodeLanguage, string[]>;
  isDedicatedCode: boolean;
}

export interface ProblemTheoryEntry {
  problem: SheetProblem;
  number: number;
  engineId: string;
  isExactSync: boolean;
  approaches: Record<SolutionTierKey, SolutionApproach>;
}

interface RawCode {
  cpp: string;
  java: string;
  python: string;
}

const toLines = (raw: RawCode): Record<CodeLanguage, string[]> => ({
  cpp: raw.cpp.split("\n"),
  java: raw.java.split("\n"),
  python: raw.python.split("\n"),
});

/**
 * Hand-crafted Worst / Average / Best code overrides for flagship classics
 * so learners can compare genuinely different code across all three approaches.
 */
const CLASSIC_TRIPLE_CODE: Record<
  string,
  Partial<
    Record<
      SolutionTierKey,
      {
        title: string;
        summary: string;
        time: ComplexityCases;
        space: string;
        tradeOff: string;
        raw: RawCode;
      }
    >
  >
> = {
  "bubble-sort": {
    worst: {
      title: "Naive Double Loop (No Early Exit)",
      summary:
        "Runs all n-1 passes unconditionally comparing every adjacent pair, even when the array is already sorted.",
      time: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
      space: "O(1)",
      tradeOff: "Simplest loop, but wastes comparisons on already-sorted input.",
      raw: {
        cpp: `void bubbleSortNaive(vector<int>& arr) {\n  int n = arr.size();\n  for (int i = 0; i < n - 1; i++) {\n    for (int j = 0; j < n - 1; j++) {\n      if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);\n    }\n  }\n}`,
        java: `void bubbleSortNaive(int[] arr) {\n  int n = arr.length;\n  for (int i = 0; i < n - 1; i++) {\n    for (int j = 0; j < n - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;\n      }\n    }\n  }\n}`,
        python: `def bubble_sort_naive(arr):\n    n = len(arr)\n    for i in range(n - 1):\n        for j in range(n - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr`,
      },
    },
    average: {
      title: "Shrinking Unsorted Prefix",
      summary:
        "Skips the last i already-settled elements on each pass, cutting total comparisons roughly in half.",
      time: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
      space: "O(1)",
      tradeOff: "Cuts constant factor ~2x, still quadratic on sorted arrays.",
      raw: {
        cpp: `void bubbleSortShrink(vector<int>& arr) {\n  int n = arr.size();\n  for (int i = 0; i < n - 1; i++) {\n    for (int j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);\n    }\n  }\n}`,
        java: `void bubbleSortShrink(int[] arr) {\n  int n = arr.length;\n  for (int i = 0; i < n - 1; i++) {\n    for (int j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;\n      }\n    }\n  }\n}`,
        python: `def bubble_sort_shrink(arr):\n    n = len(arr)\n    for i in range(n - 1):\n        for j in range(n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr`,
      },
    },
    best: {
      title: "Early-Exit Adaptive Bubble Sort",
      summary:
        "Tracks a `swapped` flag per pass and terminates immediately when a full pass performs zero swaps.",
      time: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
      space: "O(1)",
      tradeOff: "Achieves linear O(n) best case on sorted data while staying in-place and stable.",
      raw: {
        cpp: `void bubbleSort(vector<int>& arr) {\n  int n = arr.size();\n  for (int i = 0; i < n - 1; i++) {\n    bool swapped = false;\n    for (int j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        swap(arr[j], arr[j + 1]);\n        swapped = true;\n      }\n    }\n    if (!swapped) break;\n  }\n}`,
        java: `void bubbleSort(int[] arr) {\n  int n = arr.length;\n  for (int i = 0; i < n - 1; i++) {\n    boolean swapped = false;\n    for (int j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;\n        swapped = true;\n      }\n    }\n    if (!swapped) break;\n  }\n}`,
        python: `def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n - 1):\n        swapped = False\n        for j in range(n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n                swapped = True\n        if not swapped:\n            break\n    return arr`,
      },
    },
  },
  "two-sum-hashing": {
    worst: {
      title: "Brute Force Nested Pairs",
      summary: "Tests every distinct pair (i, j) with i < j until nums[i] + nums[j] == target.",
      time: { best: "O(1)", average: "O(n²)", worst: "O(n²)" },
      space: "O(1)",
      tradeOff: "Zero extra memory, but times out quickly for n > 10⁴.",
      raw: {
        cpp: `vector<int> twoSumBrute(vector<int>& nums, int target) {\n  int n = nums.size();\n  for (int i = 0; i < n; i++) {\n    for (int j = i + 1; j < n; j++) {\n      if (nums[i] + nums[j] == target) return {i, j};\n    }\n  }\n  return {-1, -1};\n}`,
        java: `int[] twoSumBrute(int[] nums, int target) {\n  for (int i = 0; i < nums.length; i++) {\n    for (int j = i + 1; j < nums.length; j++) {\n      if (nums[i] + nums[j] == target) return new int[]{i, j};\n    }\n  }\n  return new int[]{-1, -1};\n}`,
        python: `def two_sum_brute(nums, target):\n    n = len(nums)\n    for i in range(n):\n        for j in range(i + 1, n):\n            if nums[i] + nums[j] == target:\n                return [i, j]\n    return [-1, -1]`,
      },
    },
    average: {
      title: "Sort + Two Pointers",
      summary:
        "Pairs each value with its original index, sorts by value, then squeezes left/right pointers inward.",
      time: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
      space: "O(n)",
      tradeOff: "Avoids hash collisions cleanly; ideal when only boolean existence or values are needed in O(1) extra space.",
      raw: {
        cpp: `vector<int> twoSumSorted(vector<int>& nums, int target) {\n  vector<pair<int, int>> arr;\n  for (int i = 0; i < (int)nums.size(); i++) arr.push_back({nums[i], i});\n  sort(arr.begin(), arr.end());\n  int l = 0, r = (int)arr.size() - 1;\n  while (l < r) {\n    int sum = arr[l].first + arr[r].first;\n    if (sum == target) return {arr[l].second, arr[r].second};\n    if (sum < target) l++; else r--;\n  }\n  return {-1, -1};\n}`,
        java: `int[] twoSumSorted(int[] nums, int target) {\n  int[][] arr = new int[nums.length][2];\n  for (int i = 0; i < nums.length; i++) { arr[i][0] = nums[i]; arr[i][1] = i; }\n  Arrays.sort(arr, (a, b) -> Integer.compare(a[0], b[0]));\n  int l = 0, r = arr.length - 1;\n  while (l < r) {\n    int sum = arr[l][0] + arr[r][0];\n    if (sum == target) return new int[]{arr[l][1], arr[r][1]};\n    if (sum < target) l++; else r--;\n  }\n  return new int[]{-1, -1};\n}`,
        python: `def two_sum_sorted(nums, target):\n    arr = sorted((v, i) for i, v in enumerate(nums))\n    l, r = 0, len(arr) - 1\n    while l < r:\n        s = arr[l][0] + arr[r][0]\n        if s == target:\n            return [arr[l][1], arr[r][1]]\n        if s < target:\n            l += 1\n        else:\n            r -= 1\n    return [-1, -1]`,
      },
    },
    best: {
      title: "One-Pass Hash Map",
      summary:
        "Stores seen values → indices as you scan. At each element, look up `target - nums[i]` in O(1) average time.",
      time: { best: "O(1)", average: "O(n)", worst: "O(n²)* hash collision" },
      space: "O(n)",
      tradeOff: "Fastest single-pass solution in practice; trades O(n) hash map memory.",
      raw: {
        cpp: `vector<int> twoSum(vector<int>& nums, int target) {\n  unordered_map<int, int> seen;\n  for (int i = 0; i < (int)nums.size(); i++) {\n    int need = target - nums[i];\n    if (seen.count(need)) return {seen[need], i};\n    seen[nums[i]] = i;\n  }\n  return {-1, -1};\n}`,
        java: `int[] twoSum(int[] nums, int target) {\n  Map<Integer, Integer> seen = new HashMap<>();\n  for (int i = 0; i < nums.length; i++) {\n    int need = target - nums[i];\n    if (seen.containsKey(need)) return new int[]{seen.get(need), i};\n    seen.put(nums[i], i);\n  }\n  return new int[]{-1, -1};\n}`,
        python: `def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i\n    return [-1, -1]`,
      },
    },
  },
  "binary-search": {
    worst: {
      title: "Linear Scan",
      summary: "Ignores sorted order and checks every element sequentially from index 0 to n - 1.",
      time: { best: "O(1)", average: "O(n)", worst: "O(n)" },
      space: "O(1)",
      tradeOff: "Works on unsorted input, but throws away the huge sorted advantage.",
      raw: {
        cpp: `int linearSearch(vector<int>& arr, int target) {\n  for (int i = 0; i < (int)arr.size(); i++) {\n    if (arr[i] == target) return i;\n  }\n  return -1;\n}`,
        java: `int linearSearch(int[] arr, int target) {\n  for (int i = 0; i < arr.length; i++) {\n    if (arr[i] == target) return i;\n  }\n  return -1;\n}`,
        python: `def linear_search(arr, target):\n    for i, x in enumerate(arr):\n        if x == target:\n            return i\n    return -1`,
      },
    },
    average: {
      title: "Recursive Binary Search",
      summary: "Halves the range recursively using overflow-safe midpoint `lo + (hi - lo) / 2`.",
      time: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
      space: "O(log n)",
      tradeOff: "Reads cleanly, but uses O(log n) call stack frames.",
      raw: {
        cpp: `int bsRec(vector<int>& arr, int lo, int hi, int target) {\n  if (lo > hi) return -1;\n  int mid = lo + (hi - lo) / 2;\n  if (arr[mid] == target) return mid;\n  if (arr[mid] < target) return bsRec(arr, mid + 1, hi, target);\n  return bsRec(arr, lo, mid - 1, target);\n}`,
        java: `int bsRec(int[] arr, int lo, int hi, int target) {\n  if (lo > hi) return -1;\n  int mid = lo + (hi - lo) / 2;\n  if (arr[mid] == target) return mid;\n  if (arr[mid] < target) return bsRec(arr, mid + 1, hi, target);\n  return bsRec(arr, lo, mid - 1, target);\n}`,
        python: `def bs_rec(arr, lo, hi, target):\n    if lo > hi:\n        return -1\n    mid = lo + (hi - lo) // 2\n    if arr[mid] == target:\n        return mid\n    if arr[mid] < target:\n        return bs_rec(arr, mid + 1, hi, target)\n    return bs_rec(arr, lo, mid - 1, target)`,
      },
    },
    best: {
      title: "Iterative Overflow-Safe Binary Search",
      summary: "Maintains `[lo, hi]` in a loop with zero recursion overhead and guaranteed O(1) extra space.",
      time: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
      space: "O(1)",
      tradeOff: "Gold standard for sorted lookup—instant midpoint hit is O(1), worst case O(log n).",
      raw: {
        cpp: `int binarySearch(vector<int>& arr, int target) {\n  int lo = 0, hi = (int)arr.size() - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}`,
        java: `int binarySearch(int[] arr, int target) {\n  int lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}`,
        python: `def binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = lo + (hi - lo) // 2\n        if arr[mid] == target:\n            return mid\n        if arr[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1`,
      },
    },
  },
  "a2z-s3-maximum-subarray-sum-kadane-s": {
    worst: {
      title: "Triple Loop Subarray Sums",
      summary: "Enumerates every subarray (i..j) and recomputes its sum from scratch with a third loop k.",
      time: { best: "O(n³)", average: "O(n³)", worst: "O(n³)" },
      space: "O(1)",
      tradeOff: "Direct definition of the problem, painfully slow beyond n = 300.",
      raw: {
        cpp: `int maxSubCubic(vector<int>& nums) {\n  int best = nums[0], n = nums.size();\n  for (int i = 0; i < n; i++) {\n    for (int j = i; j < n; j++) {\n      int sum = 0;\n      for (int k = i; k <= j; k++) sum += nums[k];\n      best = max(best, sum);\n    }\n  }\n  return best;\n}`,
        java: `int maxSubCubic(int[] nums) {\n  int best = nums[0], n = nums.length;\n  for (int i = 0; i < n; i++) {\n    for (int j = i; j < n; j++) {\n      int sum = 0;\n      for (int k = i; k <= j; k++) sum += nums[k];\n      best = Math.max(best, sum);\n    }\n  }\n  return best;\n}`,
        python: `def max_sub_cubic(nums):\n    best, n = nums[0], len(nums)\n    for i in range(n):\n        for j in range(i, n):\n            best = max(best, sum(nums[i:j + 1]))\n    return best`,
      },
    },
    average: {
      title: "Running Sum Double Loop",
      summary: "Extends sum incrementally as j moves right, removing the inner k loop.",
      time: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
      space: "O(1)",
      tradeOff: "Easy upgrade from cubic, still too slow for n = 10⁵.",
      raw: {
        cpp: `int maxSubQuad(vector<int>& nums) {\n  int best = nums[0], n = nums.size();\n  for (int i = 0; i < n; i++) {\n    int sum = 0;\n    for (int j = i; j < n; j++) {\n      sum += nums[j];\n      best = max(best, sum);\n    }\n  }\n  return best;\n}`,
        java: `int maxSubQuad(int[] nums) {\n  int best = nums[0], n = nums.length;\n  for (int i = 0; i < n; i++) {\n    int sum = 0;\n    for (int j = i; j < n; j++) {\n      sum += nums[j];\n      best = Math.max(best, sum);\n    }\n  }\n  return best;\n}`,
        python: `def max_sub_quad(nums):\n    best, n = nums[0], len(nums)\n    for i in range(n):\n        s = 0\n        for j in range(i, n):\n            s += nums[j]\n            best = max(best, s)\n    return best`,
      },
    },
    best: {
      title: "Kadane's Algorithm",
      summary: "At every element choose max(nums[i], cur + nums[i])—drop negative prefixes immediately.",
      time: { best: "O(n)", average: "O(n)", worst: "O(n)" },
      space: "O(1)",
      tradeOff: "Optimal single pass; handles all-negative arrays accurately.",
      raw: {
        cpp: `int maxSubArray(vector<int>& arr) {\n  int cur = arr[0], best = arr[0];\n  for (int i = 1; i < (int)arr.size(); i++) {\n    cur = max(arr[i], cur + arr[i]);\n    best = max(best, cur);\n  }\n  return best;\n}`,
        java: `int maxSubArray(int[] arr) {\n  int cur = arr[0], best = arr[0];\n  for (int i = 1; i < arr.length; i++) {\n    cur = Math.max(arr[i], cur + arr[i]);\n    best = Math.max(best, cur);\n  }\n  return best;\n}`,
        python: `def max_sub_array(arr):\n    cur = best = arr[0]\n    for x in arr[1:]:\n        cur = max(x, cur + x)\n        best = max(best, cur)\n    return best`,
      },
    },
  },
  "dp-climbing-stairs": {
    worst: {
      title: "Pure Recursion",
      summary: "Explores both 1-step and 2-step branches repeatedly without caching overlapping states.",
      time: { best: "O(1)", average: "O(2^n)", worst: "O(2^n)" },
      space: "O(n)",
      tradeOff: "Exponential blow-up past n ≈ 35; great only for deriving the recurrence.",
      raw: {
        cpp: `int climbRec(int n) {\n  if (n <= 1) return 1;\n  return climbRec(n - 1) + climbRec(n - 2);\n}`,
        java: `int climbRec(int n) {\n  if (n <= 1) return 1;\n  return climbRec(n - 1) + climbRec(n - 2);\n}`,
        python: `def climb_rec(n):\n    if n <= 1:\n        return 1\n    return climb_rec(n - 1) + climb_rec(n - 2)`,
      },
    },
    average: {
      title: "Memoization / Tabulation Table",
      summary: "Stores each subproblem answer once in `dp[0..n]`, eliminating all duplicate calls.",
      time: { best: "O(1)", average: "O(n)", worst: "O(n)" },
      space: "O(n)",
      tradeOff: "Linear time and easy to debug, uses O(n) table memory.",
      raw: {
        cpp: `int climbTab(int n) {\n  if (n <= 1) return 1;\n  vector<int> dp(n + 1, 1);\n  for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];\n  return dp[n];\n}`,
        java: `int climbTab(int n) {\n  if (n <= 1) return 1;\n  int[] dp = new int[n + 1];\n  dp[0] = dp[1] = 1;\n  for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];\n  return dp[n];\n}`,
        python: `def climb_tab(n):\n    if n <= 1:\n        return 1\n    dp = [1] * (n + 1)\n    for i in range(2, n + 1):\n        dp[i] = dp[i - 1] + dp[i - 2]\n    return dp[n]`,
      },
    },
    best: {
      title: "Space-Optimized Rolling DP",
      summary: "Keeps only the last two states (`prev2`, `prev1`) because each step depends only on i-1 and i-2.",
      time: { best: "O(1)", average: "O(n)", worst: "O(n)" },
      space: "O(1)",
      tradeOff: "Optimal time and constant space.",
      raw: {
        cpp: `int climbStairs(int n) {\n  if (n <= 1) return 1;\n  int prev2 = 1, prev1 = 1;\n  for (int i = 2; i <= n; i++) {\n    int cur = prev1 + prev2;\n    prev2 = prev1;\n    prev1 = cur;\n  }\n  return prev1;\n}`,
        java: `int climbStairs(int n) {\n  if (n <= 1) return 1;\n  int prev2 = 1, prev1 = 1;\n  for (int i = 2; i <= n; i++) {\n    int cur = prev1 + prev2;\n    prev2 = prev1;\n    prev1 = cur;\n  }\n  return prev1;\n}`,
        python: `def climb_stairs(n):\n    if n <= 1:\n        return 1\n    prev2, prev1 = 1, 1\n    for _ in range(2, n + 1):\n        prev2, prev1 = prev1, prev1 + prev2\n    return prev1`,
      },
    },
  },
};

function defaultTierMeta(p: SheetProblem): {
  worst: { title: string; summary: string; time: ComplexityCases; space: string; tradeOff: string };
  average: { title: string; summary: string; time: ComplexityCases; space: string; tradeOff: string };
  best: { title: string; summary: string; time: ComplexityCases; space: string; tradeOff: string };
} {
  const t = `${p.title} ${p.pattern} ${p.topic}`.toLowerCase();

  if (p.step === 1) {
    return {
      worst: {
        title: "Direct Simulation / Full Scan",
        summary: `Implements "${p.title}" literally with nested checks or repeated recomputation to verify correctness on small inputs.`,
        time: { best: "O(1)", average: "O(n) – O(n²)", worst: "O(n²)" },
        space: "O(1) – O(n)",
        tradeOff: "Easy to trace by hand, may repeat work on large inputs.",
      },
      average: {
        title: "Structured Single-Pass / Helper Map",
        summary: `Breaks "${p.title}" into clean helper logic with early exits or auxiliary counting to avoid redundant iterations.`,
        time: { best: "O(1)", average: "O(n)", worst: "O(n)" },
        space: "O(1) – O(n)",
        tradeOff: "Balanced readability and performance for typical constraints.",
      },
      best: {
        title: `Optimal ${p.pattern}`,
        summary: `Uses idiomatic control flow, sqrt(n) pruning, Euclidean reduction, or hash lookups to solve "${p.title}" cleanly.`,
        time: t.includes("gcd") || t.includes("digit") || t.includes("reverse") || t.includes("armstrong") || t.includes("palindrome number")
          ? { best: "O(1)", average: "O(log n)", worst: "O(log n)" }
          : t.includes("prime") || t.includes("divisor")
            ? { best: "O(1)", average: "O(√n)", worst: "O(√n)" }
            : t.includes("switch") || t.includes("if else") || t.includes("data type")
              ? { best: "O(1)", average: "O(1)", worst: "O(1)" }
              : { best: "O(1)", average: "O(n)", worst: "O(n)" },
        space: t.includes("hash") || t.includes("freq") ? "O(n)" : "O(1)",
        tradeOff: "Cleanest idiomatic implementation matching all edge cases.",
      },
    };
  }

  if (p.step === 2) {
    const isQuick = t.includes("quick");
    const isMerge = t.includes("merge");
    const isSel = t.includes("selection");
    return {
      worst: {
        title: "Unoptimized Nested Comparison Sort",
        summary: `Compares all pairs repeatedly without early exit or divide-and-conquer splitting for "${p.title}".`,
        time: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
        space: "O(1)",
        tradeOff: "Simple to implement, impractical past a few thousand items.",
      },
      average: {
        title: isQuick ? "Lomuto / Fixed-Pivot Quick Sort" : "Shrinking-Range / Recursive Pass",
        summary: `Reduces redundant comparisons using the core ${p.pattern} step while maintaining clean bounds.`,
        time: isQuick || isMerge
          ? { best: "O(n log n)", average: "O(n log n)", worst: isQuick ? "O(n²)" : "O(n log n)" }
          : { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
        space: isMerge ? "O(n)" : isQuick ? "O(log n)" : "O(1)",
        tradeOff: isQuick ? "Fast on random data; sorted input risks O(n²) without good pivot choice." : "Lower constant overhead than naive nested loops.",
      },
      best: {
        title: `Optimal ${p.title}`,
        summary: isSel
          ? "Selects minimum per pass to minimize total swaps to at most n-1."
          : isMerge
            ? "Splits evenly and merges in linear time for guaranteed O(n log n) across every input."
            : isQuick
              ? "In-place Hoare/random-pivot partitioning for fast cache-friendly O(n log n) average sorting."
              : "Adaptive early-exit/shift logic achieving O(n) on already-sorted arrays.",
        time: isQuick
          ? { best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" }
          : isMerge
            ? { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" }
            : isSel
              ? { best: "O(n²)", average: "O(n²)", worst: "O(n²)" }
              : { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
        space: isMerge ? "O(n)" : isQuick ? "O(log n)" : "O(1)",
        tradeOff: isMerge ? "Guaranteed worst case + stable, costs O(n) buffer." : "Best-in-class behavior for this sorting strategy.",
      },
    };
  }

  if (p.step === 4) {
    const isAns = t.includes("answer") || t.includes("banana") || t.includes("cow") || t.includes("book") || t.includes("bouquet") || t.includes("ship") || t.includes("split array") || t.includes("painter") || t.includes("gas");
    return {
      worst: {
        title: "Brute Force Linear Scan",
        summary: `Checks every candidate index or answer value sequentially from low to high until "${p.title}" is satisfied.`,
        time: isAns ? { best: "O(n)", average: "O(n·R)", worst: "O(n·R)" } : { best: "O(1)", average: "O(n)", worst: "O(n)" },
        space: "O(1)",
        tradeOff: "Ignores monotonicity; slow when search range R or n is huge.",
      },
      average: {
        title: "Recursive / Jump Search Refinement",
        summary: `Halves the monotonic space recursively or eliminates rows/columns in steps to narrow the answer.`,
        time: isAns ? { best: "O(n)", average: "O(n log R)", worst: "O(n log R)" } : { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
        space: "O(log n)",
        tradeOff: "Fast logarithmic pruning with O(log n) recursion stack.",
      },
      best: {
        title: `Iterative Binary Search (${p.pattern})`,
        summary: `Maintains exact monotonic bounds [lo, hi] with overflow-safe midpoint and O(1) extra space.`,
        time: isAns ? { best: "O(n)", average: "O(n log R)", worst: "O(n log R)" } : { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
        space: "O(1)",
        tradeOff: "Optimal logarithmic time and zero extra stack memory.",
      },
    };
  }

  if (p.step === 16) {
    return {
      worst: {
        title: "Pure Recursion (Brute Force)",
        summary: `Explores every decision branch of "${p.title}" directly from the recurrence without caching repeated states.`,
        time: { best: "O(1)", average: "O(2^n)", worst: "O(2^n)" },
        space: "O(n) stack",
        tradeOff: "Clear recurrence, exponential recomputation on overlapping subproblems.",
      },
      average: {
        title: "Top-Down Memoization / 2D Tabulation",
        summary: `Caches each unique DP state once so every subproblem of "${p.title}" is solved at most one time.`,
        time: { best: "O(n)", average: "O(n·m) / O(n·W)", worst: "O(n·m) / O(n·W)" },
        space: "O(n·m) / O(n·W)",
        tradeOff: "Polynomial time and easy to trace; stores full DP table.",
      },
      best: {
        title: "Space-Optimized Bottom-Up DP",
        summary: `Compresses the DP table to only the previous row or rolling variables required for the "${p.title}" transition.`,
        time: t.includes("matrix chain") || t.includes("balloon") || t.includes("stick")
          ? { best: "O(n³)", average: "O(n³)", worst: "O(n³)" }
          : t.includes("frog") || t.includes("robber") || t.includes("climbing") || t.includes("stock")
            ? { best: "O(n)", average: "O(n)", worst: "O(n)" }
            : { best: "O(n)", average: "O(n·m) / O(n·W)", worst: "O(n·m) / O(n·W)" },
        space: t.includes("frog") || t.includes("robber") || t.includes("climbing") || t.includes("stock")
          ? "O(1)"
          : "O(min(m,n)) / O(W)",
        tradeOff: "Optimal asymptotic time and minimal memory footprint.",
      },
    };
  }

  if (p.step === 15) {
    const isWeighted = t.includes("dijkstra") || t.includes("cheapest") || t.includes("effort") || t.includes("delay") || t.includes("prim") || t.includes("kruskal") || t.includes("mst") || t.includes("bellman") || t.includes("floyd");
    return {
      worst: {
        title: "Exhaustive Path / Matrix Exploration",
        summary: `Explores candidate paths or checks all pairs/edges repeatedly without priority ordering or pruning.`,
        time: isWeighted ? { best: "O(V²)", average: "O(V·E)", worst: "O(V³)" } : { best: "O(V+E)", average: "O(V²)", worst: "O(V·E)" },
        space: "O(V²)",
        tradeOff: "High time/memory cost on sparse real-world graphs.",
      },
      average: {
        title: "Adjacency Traversal with Visited Set",
        summary: `Converts input into an adjacency list and traverses reachable components systematically.`,
        time: isWeighted ? { best: "O(V+E)", average: "O(V²)", worst: "O(V·E)" } : { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
        space: "O(V+E)",
        tradeOff: "Handles disconnected components cleanly with linear memory.",
      },
      best: {
        title: `Optimal ${p.pattern}`,
        summary: isWeighted
          ? `Uses a min-heap priority queue, DSU path compression, or relaxation order to solve "${p.title}" efficiently.`
          : `Uses queue-based BFS / DFS / Kahn's topological order marking nodes visited on enqueue.`,
        time: isWeighted ? { best: "O(V+E)", average: "O((V+E) log V)", worst: "O((V+E) log V)" } : { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
        space: "O(V+E)",
        tradeOff: "Industry-standard optimal graph bound for sparse graphs.",
      },
    };
  }

  // Generic accurate 3-tier ladder by step family
  const stepBounds: Record<number, { w: ComplexityCases; a: ComplexityCases; b: ComplexityCases; ws: string; as: string; bs: string }> = {
    3: { w: { best: "O(n)", average: "O(n²)", worst: "O(n²)" }, a: { best: "O(n)", average: "O(n log n)", worst: "O(n log n)" }, b: { best: "O(n)", average: "O(n)", worst: "O(n)" }, ws: "O(1)", as: "O(n)", bs: "O(1) – O(n)" },
    5: { w: { best: "O(n)", average: "O(n²)", worst: "O(n²)" }, a: { best: "O(n)", average: "O(n log n)", worst: "O(n²)" }, b: { best: "O(n)", average: "O(n)", worst: "O(n)" }, ws: "O(1)", as: "O(n)", bs: "O(1) – O(n)" },
    6: { w: { best: "O(n)", average: "O(n)", worst: "O(n)" }, a: { best: "O(n)", average: "O(n)", worst: "O(n)" }, b: { best: "O(1)", average: "O(n)", worst: "O(n)" }, ws: "O(n)", as: "O(n)", bs: "O(1)" },
    7: { w: { best: "O(2^n)", average: "O(n·2^n)", worst: "O(n!)" }, a: { best: "Pruned", average: "O(2^n)", worst: "O(n·2^n)" }, b: { best: "Pruned", average: "O(k^d)", worst: "O(2^n)" }, ws: "O(n·2^n)", as: "O(n)", bs: "O(n) stack" },
    8: { w: { best: "O(1)", average: "O(n)", worst: "O(n)" }, a: { best: "O(1)", average: "O(log n)", worst: "O(n)" }, b: { best: "O(1)", average: "O(log n)", worst: "O(log n)" }, ws: "O(n)", as: "O(1)", bs: "O(1)" },
    9: { w: { best: "O(n)", average: "O(n²)", worst: "O(n²)" }, a: { best: "O(n)", average: "O(n)", worst: "O(n)" }, b: { best: "O(1) amort", average: "O(n)", worst: "O(n)" }, ws: "O(1)", as: "O(n)", bs: "O(n)" },
    10: { w: { best: "O(n)", average: "O(n²)", worst: "O(n²)" }, a: { best: "O(n)", average: "O(n)", worst: "O(n)" }, b: { best: "O(n)", average: "O(n)", worst: "O(n)" }, ws: "O(1)", as: "O(n)", bs: "O(1) – O(k)" },
    11: { w: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" }, a: { best: "O(n)", average: "O(n log n)", worst: "O(n log n)" }, b: { best: "O(n)", average: "O(n log k)", worst: "O(n log k)" }, ws: "O(n)", as: "O(n)", bs: "O(k)" },
    12: { w: { best: "O(n)", average: "O(2^n)", worst: "O(2^n)" }, a: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" }, b: { best: "O(n)", average: "O(n log n)", worst: "O(n log n)" }, ws: "O(n)", as: "O(n)", bs: "O(1) – O(n)" },
    13: { w: { best: "O(n)", average: "O(n²)", worst: "O(n²)" }, a: { best: "O(n)", average: "O(n)", worst: "O(n)" }, b: { best: "O(n)", average: "O(n)", worst: "O(n)" }, ws: "O(n)", as: "O(h)", bs: "O(1) – O(h)" },
    14: { w: { best: "O(n)", average: "O(n)", worst: "O(n)" }, a: { best: "O(1)", average: "O(log n)", worst: "O(n)" }, b: { best: "O(1)", average: "O(log n)", worst: "O(n)" }, ws: "O(n)", as: "O(h)", bs: "O(1)" },
    17: { w: { best: "O(L)", average: "O(N·L)", worst: "O(N·L)" }, a: { best: "O(L)", average: "O(L)", worst: "O(N·L)" }, b: { best: "O(L)", average: "O(L)", worst: "O(L)" }, ws: "O(1)", as: "O(N·L)", bs: "O(total chars)" },
    18: { w: { best: "O(m)", average: "O(n·m)", worst: "O(n·m)" }, a: { best: "O(n)", average: "O(n + m)", worst: "O(n·m)*" }, b: { best: "O(n)", average: "O(n + m)", worst: "O(n + m)" }, ws: "O(1)", as: "O(1)", bs: "O(m)" },
  };
  const sb = stepBounds[p.step] ?? stepBounds[3];
  return {
    worst: {
      title: "Brute Force / Exhaustive Check",
      summary: `Solves "${p.title}" directly by enumerating candidate pairs, paths, or substrings without reusing prior work.`,
      time: sb.w,
      space: sb.ws,
      tradeOff: "Easy baseline to confirm edge cases; hits TLE on large constraints.",
    },
    average: {
      title: "Better / Intermediate Optimization",
      summary: `Eliminates the innermost bottleneck using sorting, prefix tables, extra hash storage, or memoization.`,
      time: sb.a,
      space: sb.as,
      tradeOff: "Good balance of clarity and speed, often uses extra auxiliary memory.",
    },
    best: {
      title: `Optimal ${p.pattern}`,
      summary: `Applies the core invariant of ${p.pattern} to solve "${p.title}" in the best asymptotic time and space.`,
      time: sb.b,
      space: sb.bs,
      tradeOff: "Interview-ready optimal solution balancing time and memory cleanly.",
    },
  };
}

let cachedAll: ProblemTheoryEntry[] | null = null;

export function getAllProblemTheory(): ProblemTheoryEntry[] {
  if (cachedAll) return cachedAll;

  cachedAll = STRIVER_SHEET.map((problem, idx) => {
    const resolved = resolveLessonById(problem.id);
    const engineId = resolved?.engineId ?? problem.lessonId ?? "sliding-window-sum";
    const isExactSync = EXACT_ENGINE_SYNC_IDS.has(problem.id);
    const baseEngine = ENGINE_MAP.get(engineId);
    const enhancement = getEnhancementById(engineId);

    const exactCodeObj = isExactSync
      ? enhancement?.code.lines
      : (getProblemSpecificCode(problem.id)?.lines ?? enhancement?.code.lines);

    const optimalCode: Record<CodeLanguage, string[]> = exactCodeObj ?? {
      cpp: baseEngine?.codeLines ?? ["// Implementation"],
      java: baseEngine?.codeLines ?? ["// Implementation"],
      python: baseEngine?.codeLines ?? ["# Implementation"],
    };

    const meta = defaultTierMeta(problem);
    const classic = CLASSIC_TRIPLE_CODE[problem.id];

    // Pull exact engine brute/better/optimal copy when the problem IS exact 1:1 synced
    const engineBrute = isExactSync ? baseEngine?.bruteForce : undefined;
    const engineBetter = isExactSync ? enhancement?.better : undefined;
    const engineOptimal = isExactSync ? baseEngine?.optimal : undefined;

    const worstApproach: SolutionApproach = classic?.worst
      ? {
          tier: "worst",
          label: "Worst Case · Brute Force",
          title: classic.worst.title,
          summary: classic.worst.summary,
          time: classic.worst.time,
          space: classic.worst.space,
          tradeOff: classic.worst.tradeOff,
          code: toLines(classic.worst.raw),
          isDedicatedCode: true,
        }
      : {
          tier: "worst",
          label: "Worst Case · Brute Force",
          title: engineBrute?.title ?? meta.worst.title,
          summary: engineBrute?.summary ?? meta.worst.summary,
          time: engineBrute
            ? { best: engineBrute.timeComplexity, average: engineBrute.timeComplexity, worst: engineBrute.timeComplexity }
            : meta.worst.time,
          space: engineBrute?.spaceComplexity ?? meta.worst.space,
          tradeOff: meta.worst.tradeOff,
          code: optimalCode,
          isDedicatedCode: false,
        };

    const averageApproach: SolutionApproach = classic?.average
      ? {
          tier: "average",
          label: "Average Case · Better",
          title: classic.average.title,
          summary: classic.average.summary,
          time: classic.average.time,
          space: classic.average.space,
          tradeOff: classic.average.tradeOff,
          code: toLines(classic.average.raw),
          isDedicatedCode: true,
        }
      : {
          tier: "average",
          label: "Average Case · Better",
          title: engineBetter?.title ?? meta.average.title,
          summary: engineBetter?.summary ?? meta.average.summary,
          time: engineBetter
            ? { best: engineBetter.timeComplexity, average: engineBetter.timeComplexity, worst: engineBetter.timeComplexity }
            : meta.average.time,
          space: engineBetter?.spaceComplexity ?? meta.average.space,
          tradeOff: meta.average.tradeOff,
          code: optimalCode,
          isDedicatedCode: false,
        };

    const bestApproach: SolutionApproach = classic?.best
      ? {
          tier: "best",
          label: "Best Case · Optimal",
          title: classic.best.title,
          summary: classic.best.summary,
          time: classic.best.time,
          space: classic.best.space,
          tradeOff: classic.best.tradeOff,
          code: toLines(classic.best.raw),
          isDedicatedCode: true,
        }
      : {
          tier: "best",
          label: "Best Case · Optimal",
          title: engineOptimal?.title ?? meta.best.title,
          summary: engineOptimal?.summary ?? meta.best.summary,
          time: engineOptimal && isExactSync && baseEngine
            ? {
                best: baseEngine.complexity.bestTime,
                average: baseEngine.complexity.averageTime,
                worst: baseEngine.complexity.worstTime,
              }
            : meta.best.time,
          space: engineOptimal?.spaceComplexity ?? meta.best.space,
          tradeOff: meta.best.tradeOff,
          code: optimalCode,
          isDedicatedCode: true,
        };

    return {
      problem,
      number: idx + 1,
      engineId,
      isExactSync,
      approaches: {
        worst: worstApproach,
        average: averageApproach,
        best: bestApproach,
      },
    };
  });

  return cachedAll;
}

export function getTheoryByStep(step: number): ProblemTheoryEntry[] {
  return getAllProblemTheory().filter((entry) => entry.problem.step === step);
}
