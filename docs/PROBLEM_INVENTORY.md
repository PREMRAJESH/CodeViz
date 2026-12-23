# CodeViz Problem Inventory

This inventory maps the **18 official steps** of Striver's A2Z DSA Sheet from `src/engine/striverSheet.ts` (verified via official sheet topic structure). All summaries, patterns, and code written in CodeViz are **100% original**; each row links to the official curriculum reference.

Allowed statuses: `not started` | `implemented` | `tested` | `verified`

## Summary Counts (Exact, Derived from `src/engine/striverSheet.ts`)
- **Total inventoried:** **419** unique entries across **18 steps** (Note: Step 1 groups the 22 classic star/number pattern exercises under one row; no problem statements or solutions are copied.)
- **Not started:** **409**
- **Implemented & Tested:** **10** (all pass `npm test`, `tsc --noEmit`, and `next build`)
- **Verified (user watched & approved):** **0**

| Step | Title | Slug | Inventoried | Built / Tested | Verified | Not Started |
|---|---|---|---|---|---|---|
| 01 | Basics | `basics` | 30 | 0 | 0 | 30 |
| 02 | Sorting | `sorting` | 7 | 1 | 0 | 6 |
| 03 | Arrays | `arrays` | 40 | 1 | 0 | 39 |
| 04 | Binary Search | `binary-search` | 30 | 1 | 0 | 29 |
| 05 | Strings | `strings` | 14 | 0 | 0 | 14 |
| 06 | Linked List | `linked-list` | 30 | 1 | 0 | 29 |
| 07 | Recursion | `recursion` | 24 | 0 | 0 | 24 |
| 08 | Bit Manipulation | `bit-manipulation` | 18 | 0 | 0 | 18 |
| 09 | Stack & Queue | `stack-queue` | 28 | 1 | 0 | 27 |
| 10 | Sliding Window | `sliding-window-two-pointer` | 12 | 0 | 0 | 12 |
| 11 | Heaps | `heaps` | 17 | 1 | 0 | 16 |
| 12 | Greedy | `greedy` | 16 | 0 | 0 | 16 |
| 13 | Binary Trees | `binary-trees` | 32 | 1 | 0 | 31 |
| 14 | BST | `bst` | 16 | 0 | 0 | 16 |
| 15 | Graphs | `graphs` | 41 | 1 | 0 | 40 |
| 16 | DP | `dp` | 50 | 1 | 0 | 49 |
| 17 | Tries | `tries` | 7 | 1 | 0 | 6 |
| 18 | Advanced Strings | `advanced-strings` | 7 | 0 | 0 | 7 |
| — | **Total** | — | **419** | **10** | **0** | **409** |

## Currently Built & Tested Lessons (10 Tested · 0 Verified)

| ID | Step | Title | Route | Pattern | Visual Type | Status |
|---|---|---|---|---|---|---|
| `bubble-sort` | 02 · Sorting | Bubble Sort | `/lesson/bubble-sort` | Adjacent Swap Sorting | `array` | `tested` |
| `two-sum-hashing` | 03 · Arrays | Two Sum (Hash Map) | `/lesson/two-sum-hashing` | Complement Lookup Hashing | `hash-map` | `tested` |
| `binary-search` | 04 · Binary Search | Binary Search | `/lesson/binary-search` | Divide & Conquer Search | `array` | `tested` |
| `linked-list-reversal` | 06 · Linked List | Linked List Reversal | `/lesson/linked-list-reversal` | Iterative Three-Pointer | `linked-list` | `tested` |
| `valid-parentheses` | 09 · Stack & Queue | Valid Parentheses | `/lesson/valid-parentheses` | LIFO Stack Matching | `stack` | `tested` |
| `heapify` | 11 · Heaps | Heapify (Max-Heap) | `/lesson/heapify` | Sift-Down / Build Heap | `heap` | `tested` |
| `binary-tree-traversal` | 13 · Binary Trees | Binary Tree Traversal | `/lesson/binary-tree-traversal` | Recursive DFS (In / Pre / Post) | `binary-tree` | `tested` |
| `bfs-graph` | 15 · Graphs | Breadth-First Search (BFS) | `/lesson/bfs-graph` | FIFO Frontier Traversal | `graph` | `tested` |
| `dp-climbing-stairs` | 16 · DP | Climbing Stairs (DP) | `/lesson/dp-climbing-stairs` | 1D Bottom-Up Tabulation | `dp-table` | `tested` |
| `trie-insert-search` | 17 · Tries | Trie Insert & Search | `/lesson/trie-insert-search` | Prefix Tree | `trie` | `tested` |

*All 409 remaining sheet rows live in `src/engine/striverSheet.ts` with `status: "not started"` and `lessonId: null`. Status moves to `verified` only after you review and approve the lesson.*
