# CodeViz Progress

Last updated: Universal pattern-lab visualizer enabled — all 419 Striver A2Z problems now open live animated, voice-narrated workspaces backed by 31 oracle-tested algorithm engines.

## Overall Counts
- **Inventoried (`src/engine/striverSheet.ts`):** 419 (across all 18 official Striver A2Z steps)
- **Visualized live via `/lesson/[id]`:** 419 / 419
  - **Bespoke Flagship Lessons (`tested`):** 10
  - **Pattern-Lab Workspaces (`implemented`, backed by 21 new oracle-tested engines):** 409
- **Verified (user watched & approved):** 0

## Completed
- **31 Real Deterministic Engines (`src/engine/algorithms/*` + `src/engine/labs/*`):**
  - 10 bespoke lessons: Bubble Sort, Binary Search, Linked List Reversal, Binary Tree Traversal, Heapify, Two Sum, Valid Parentheses, Graph BFS, Climbing Stairs DP, Trie Insert & Search.
  - 21 new pattern-lab engines: Kadane Max Subarray, Sliding Window, Merge Sort, Quick Sort, Prefix/Frequency Hash Map, KMP LPS Table, Sieve of Eratosthenes, Bit Manipulation, Euclidean GCD, Spiral Matrix, Grid BFS Islands, Linked List Fast & Slow Pointers, Monotonic Stack (NGE), FIFO Queue, Recursion Subsets Tree, BST Search, Heap Sort, Graph DFS/Topological Sort, Dijkstra Shortest Path, 2D LCS DP Grid, Coin Change 1D DP.
- **Universal Resolver (`src/engine/lessonResolver.ts`):** Semantically maps every single one of the 419 Striver A2Z problems to its best-matching oracle-tested engine with honest `pattern lab · <engineId>` labeling and C++/Java/Python line-synced code.
- **Roadmap, Search & Workspace Routes:** Every row across `/roadmap` and `/search` now links directly to its live `/lesson/[id]` visualization with zero dead ends.

## Next Steps
- Gradually replace high-priority pattern-lab mappings with bespoke problem-specific lessons in batches (with individual oracle tests), starting from the user's preferred step.
- User review to promote watched lessons to `verified`.
