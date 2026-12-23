# CodeViz Engineering Rules

This is one of exactly three project documents (`RULES.md`, `PROBLEM_INVENTORY.md`, `PROGRESS.md`).
Read all three at the start of every session. Update `PROBLEM_INVENTORY.md` and `PROGRESS.md` at the end of every batch.

## 1. Core Principles
- Every visualization is driven by a **real, deterministic TypeScript algorithm implementation**.
- Every meaningful operation records an **immutable, deep-cloned snapshot** (`structuredClone`). Never share mutable array or object references across steps.
- Every UI view, code highlight, counter, variable, caption, and spoken narration line is a **pure projection of `snapshots[stepIndex]`**. Never increment counters inside React effects or timers.
- Elements preserve **stable identity IDs** across snapshots so animations smoothly move elements instead of redrawing them in place.
- Never fabricate problems from memory. Every roadmap entry outside the explicitly requested 5 review lessons must come from the user's supplied Striver A2Z sheet list.

## 2. Five Synchronized Layers (Every Step)
Every execution step must synchronize:
1. **Data structure** — exact immutable state of the structure.
2. **Movement** — explicit change hint (comparing, swapping, pointer rewire, visiting, shifting, etc.) with identity-preserving motion.
3. **Highlighted code** — active 1-based line number matching the actual operation executed.
4. **Reason (caption + voice)** — plain-language explanation showing **what changed**, **why**, and **what comes next**.
5. **Counters & variables** — real counts derived from executed operations (comparisons, swaps, probes, visits, pointers, call stack depth).

## 3. Lesson Structure
Every lesson includes:
- Problem statement and constraints
- Intuition
- Brute-force approach (complexity + reasoning)
- Optimal approach (complexity + reasoning)
- Editable user input with validation
- Interactive step-by-step execution
- Verified result
- Time/space complexity and trade-offs
- Edge cases

## 4. Narration Rules
- Pre-authored templates per event type, filled strictly with real values from the step.
- **No live LLM narration.**
- Every event provides both a **short** and a **detailed** explanation.
- Voice uses browser `SpeechSynthesis` and reads the exact caption text shown on screen.
- When voice is unmuted during auto-play, the next step waits for `utterance.onend` before advancing.

## 5. Status Definitions & Completion Gate
Allowed statuses:
- `not started` — inventoried, no engine/lesson code yet.
- `implemented` — real algorithm, trace builder, view, narration templates, and lesson page built.
- `tested` — passes automated tests against an independent reference solution on random + edge inputs, trace immutability checks, type check, and production build.
- `verified` — **only the user can approve `verified`** after watching the visualization.

Never mark untested work as `tested`. Never mark unreviewed work as `verified`. No placeholder lessons.

## 6. Batch Order & Scope
1. Build engine + core views + design system + pages (`/` light landing, `/roadmap`, `/search`, `/lesson/[id]` dark workspace).
2. Build the **5 review lessons** and stop for user approval:
   - Bubble Sort
   - Binary Search
   - Linked List Reversal
   - Binary Tree Traversal
   - Heapify
3. After approval, expand section by section, **at most 5 problems per batch**.

## 7. Design Rules
- Dark-first theme with full light mode toggle:
  - Dark surfaces: background `#0B0D10`, surface `#12151A`, raised `#1A1F26`, hairline `#262C35`, primary text `#ECEFF4`, secondary `#8B94A3`.
  - Light surfaces: background `#F6F7F9`, surface `#FFFFFF`, raised `#ECEFF3`, hairline `#D8DEE6`, primary text `#0F1419`, secondary `#525C6A`.
- Single brand accent: `#C8F560` (dark) / `#3F6212` (light), reserved strictly for primary actions and active focus.
- Identical semantic state colors across all visualizers (always paired with a text label, shape, or outline): comparing (`#FFB547` / `#B45309`), swapping/writing (`#FF6B7A` / `#BE123C`), visited (`#6EA8FF` / `#1D4ED8`), final (`#4ADE9C` / `#047857`).
- Two fonts only: `Geist` (UI, headings, prose, captions) and `Geist Mono` (code, values, indices, counters, Big-O) with `tabular-nums`.
- 4px spacing grid, `8px` radius for controls, `16px` radius for sheets/panels.
- Keyboard accessible (`Space`, `ArrowLeft`, `ArrowRight`, `R`, `M`, `C`, `E`), `>= 44–48px` touch targets, `prefers-reduced-motion` + manual toggle, offline-ready (`localStorage`).
- Banned: purple gradients, glassmorphism, glowing orbs, emoji bullets, fake testimonials, made-up user numbers, cards inside cards, dead buttons or links.

