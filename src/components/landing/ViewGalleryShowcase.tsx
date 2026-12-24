"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  bstSearchLesson,
  dijkstraLesson,
  dpGridLcsLesson,
  heapSortLesson,
} from "@/engine/labs/treeGraphDpLabs";
import { recursionSubsetsLesson } from "@/engine/labs/linearRecLabs";
import type { LessonTraceResult, VisualState } from "@/engine/types";
import VisualRenderer from "@/components/views/VisualRenderer";

interface ShowcaseCard {
  id: string;
  title: string;
  kicker: string;
  span: string;
  stateIndex: number;
  build: () =>
    | { ok: true; trace: LessonTraceResult<VisualState> }
    | { ok: false; error: string };
}

const SHOWCASE_ITEMS: ShowcaseCard[] = [
  {
    id: "dijkstra-shortest-path",
    title: "Weighted Graphs & Shortest Paths",
    kicker: "Graphs · Dijkstra",
    span: "lg:col-span-7",
    stateIndex: 6,
    build: () => dijkstraLesson.buildTraceFromRaw(dijkstraLesson.defaultRawInput),
  },
  {
    id: "heap-sort",
    title: "Synced Tree & Array Heaps",
    kicker: "Heaps · Heap Sort",
    span: "lg:col-span-5",
    stateIndex: 5,
    build: () => heapSortLesson.buildTraceFromRaw(heapSortLesson.defaultRawInput),
  },
  {
    id: "dp-grid-lcs",
    title: "2D Dynamic Programming Grids",
    kicker: "DP · LCS Matrix",
    span: "lg:col-span-5",
    stateIndex: 12,
    build: () => dpGridLcsLesson.buildTraceFromRaw(dpGridLcsLesson.defaultRawInput),
  },
  {
    id: "recursion-subsets",
    title: "Live Recursion Trees & Call Stacks",
    kicker: "Recursion · Backtracking",
    span: "lg:col-span-7",
    stateIndex: 8,
    build: () => recursionSubsetsLesson.buildTraceFromRaw(recursionSubsetsLesson.defaultRawInput),
  },
  {
    id: "bst-search",
    title: "Ordered Binary Search Trees",
    kicker: "BST · Pruning Search",
    span: "lg:col-span-12",
    stateIndex: 2,
    build: () => bstSearchLesson.buildTraceFromRaw(bstSearchLesson.defaultRawInput),
  },
];

/**
 * Renders live product snapshots from real deterministic engines inside an
 * asymmetric bento grid — zero mock screenshots or stock illustrations.
 */
export default function ViewGalleryShowcase() {
  const cards = useMemo(
    () =>
      SHOWCASE_ITEMS.map((item) => {
        const res = item.build();
        const snaps = res.ok ? res.trace.snapshots : [];
        const pick = snaps[Math.min(item.stateIndex, Math.max(0, snaps.length - 1))];
        return { ...item, state: pick?.state ?? null };
      }),
    []
  );

  return (
    <div
      data-reveal-group
      className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
    >
      {cards.map((card) => (
        <Link
          key={card.id}
          href={`/lesson/${card.id}`}
          data-reveal-item
          className={`group ${card.span} rounded-sheet border border-hairline bg-surface p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 transition-colors hover:border-ink-muted min-w-0`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="font-mono text-[11px] text-ink-muted">{card.kicker}</div>
              <h3 className="text-base sm:text-lg font-semibold text-ink group-hover:text-accent transition-colors">
                {card.title}
              </h3>
            </div>
            <ArrowRight
              className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
              aria-hidden="true"
            />
          </div>

          <div className="flex-1 rounded-control border border-hairline bg-canvas p-2.5 sm:p-4 flex items-center justify-center overflow-x-auto min-h-[175px] sm:min-h-[200px]">
            {card.state && <VisualRenderer state={card.state} surface="dark" compact />}
          </div>
        </Link>
      ))}
    </div>
  );
}
