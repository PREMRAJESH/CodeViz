import type { CodeLanguage } from "@/lib/store.tsx";

export type RawLangSnippets = Record<CodeLanguage, string>;

export const EXACT_ENGINE_SYNC_IDS = new Set<string>([
  // 10 flagship bespoke lessons
  "bubble-sort",
  "binary-search",
  "linked-list-reversal",
  "binary-tree-traversal",
  "heapify",
  "two-sum-hashing",
  "valid-parentheses",
  "bfs-graph",
  "dp-climbing-stairs",
  "trie-insert-search",
  // 21 exact-title matching lab / story problems
  "a2z-s1-gcd-or-hcf-euclidean",
  "a2z-s1-counting-frequencies-of-array-elements",
  "a2z-s2-merge-sort",
  "a2z-s2-quick-sort",
  "a2z-s3-maximum-subarray-sum-kadane-s",
  "a2z-s3-stock-buy-and-sell",
  "a2z-s3-spiral-matrix-traversal",
  "a2z-s6-middle-of-a-linked-list",
  "a2z-s7-n-queens",
  "a2z-s8-sieve-of-eratosthenes",
  "a2z-s9-next-greater-element-i",
  "a2z-s9-trapping-rain-water",
  "a2z-s9-asteroid-collision",
  "a2z-s15-rotting-oranges",
  "a2z-s15-number-of-islands",
  "a2z-s15-dijkstra-s-algorithm",
  "a2z-s16-frog-jump",
  "a2z-s16-house-robber-max-non-adjacent-sum",
  "a2z-s16-coin-change-min-coins",
  "a2z-s16-longest-common-subsequence-lcs",
  "a2z-s18-kmp-algorithm-lps-array",
]);
