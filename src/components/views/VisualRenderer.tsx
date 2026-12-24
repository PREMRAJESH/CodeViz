"use client";

import type { VisualState } from "@/engine/types";
import ArrayView from "./ArrayView";
import BinaryTreeView from "./BinaryTreeView";
import BitsView from "./BitsView";
import DpTableView from "./DpTableView";
import GraphView from "./GraphView";
import HashMapView from "./HashMapView";
import HeapView from "./HeapView";
import LinkedListView from "./LinkedListView";
import MatrixView from "./MatrixView";
import QueueView from "./QueueView";
import RecursionTreeView from "./RecursionTreeView";
import StackView from "./StackView";
import StoryDualView from "./StoryDualView";
import TrieView from "./TrieView";

interface VisualRendererProps {
  state: VisualState;
  surface?: "dark" | "light";
  compact?: boolean;
}

export default function VisualRenderer({
  state,
  surface = "dark",
  compact = false,
}: VisualRendererProps) {
  switch (state.kind) {
    case "array-sort":
    case "array-search":
      return <ArrayView state={state} surface={surface} compact={compact} />;
    case "linked-list":
      return <LinkedListView state={state} />;
    case "binary-tree":
      return <BinaryTreeView state={state} />;
    case "heap":
      return <HeapView state={state} />;
    case "matrix":
      return <MatrixView state={state} />;
    case "hash-map":
      return <HashMapView state={state} />;
    case "stack":
      return <StackView state={state} />;
    case "queue":
      return <QueueView state={state} />;
    case "recursion-tree":
      return <RecursionTreeView state={state} />;
    case "graph":
      return <GraphView state={state} />;
    case "dp-table":
      return <DpTableView state={state} />;
    case "trie":
      return <TrieView state={state} />;
    case "bits":
      return <BitsView state={state} />;
    case "story-dual":
      return (
        <StoryDualView
          state={state}
          renderCompanion={(companion) => (
            <VisualRenderer state={companion} surface={surface} compact={compact} />
          )}
        />
      );
  }
}
