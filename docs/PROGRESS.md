# CodeViz Progress

Last updated: Full 419-problem code & mapping audit completed + 7 dual-animation Story Labs added (38 oracle-tested engines total).

## Overall Counts
- **Inventoried (`src/engine/striverSheet.ts`):** 419 (across all 18 official Striver A2Z steps)
- **Visualized live via `/lesson/[id]`:** 419 / 419
  - **Bespoke Flagship Lessons (`tested`):** 10
  - **Dual-Animation Story Labs (`implemented`, synced Story View + Formal Structure View):** 7 engines
  - **Pattern-Lab Workspaces (`implemented`, backed by 21 oracle-tested engines):** remaining problems
- **Verified (user watched & approved):** 0

## Completed
- **38 Real Deterministic Engines (`src/engine/algorithms/*` + `src/engine/labs/*`):**
  - 10 bespoke lessons: Bubble Sort, Binary Search, Linked List Reversal, Binary Tree Traversal, Heapify, Two Sum, Valid Parentheses, Graph BFS, Climbing Stairs DP, Trie Insert & Search.
  - 21 pattern-lab engines: Kadane Max Subarray, Sliding Window, Merge Sort, Quick Sort, Prefix/Frequency Hash Map, KMP LPS Table, Sieve of Eratosthenes, Bit Manipulation, Euclidean GCD, Spiral Matrix, Grid BFS Islands, Linked List Fast & Slow Pointers, Monotonic Stack (NGE), FIFO Queue, Recursion Subsets Tree, BST Search, Heap Sort, Graph DFS/Topological Sort, Dijkstra Shortest Path, 2D LCS DP Grid, Coin Change 1D DP.
  - 7 dual-animation Story Labs: Frog Jump (stones + DP), House Robber (houses + DP), Trapping Rain Water (basin + column DP), Rotting Oranges (crate + state matrix), Stock Buy & Sell (price curve + profit table), N-Queens (chessboard + matrix), Asteroid Collision (space lane + survivor stack).
- **419-Problem Audit Fixes:**
  - Fixed `trie-insert-search` Python `lineMap` out-of-bounds (`16 → 11`).
  - Remapped story problems (`frog-jump`, `house-robber`, `trapping-rain-water`, `rotting-oranges`, `stock-buy-sell`, `n-queens`, `asteroid-collision`, `jump-game`), `LRU Page Replacement` (`queue-fifo`), and `Operations to Make Network Connected` (`graph-dfs-topo`).
- **Universal Resolver (`src/engine/lessonResolver.ts`):** Semantically maps every single one of the 419 Striver A2Z problems to its best-matching oracle-tested engine with honest `pattern lab · <engineId>` labeling and C++/Java/Python line-synced code.
- **Roadmap, Search & Workspace Routes:** Every row across `/roadmap` and `/search` links directly to its live `/lesson/[id]` visualization with zero dead ends.

## Next Steps
- Gradually replace high-priority pattern-lab mappings with bespoke problem-specific lessons in batches (with individual oracle tests), starting from the user's preferred step.
- User review to promote watched lessons to `verified`.
