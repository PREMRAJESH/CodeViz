import { bfsGraphLesson } from "./algorithms/bfsGraph.ts";
import { binarySearchLesson } from "./algorithms/binarySearch.ts";
import { binaryTreeTraversalLesson } from "./algorithms/binaryTreeTraversal.ts";
import { bubbleSortLesson } from "./algorithms/bubbleSort.ts";
import { climbingStairsLesson } from "./algorithms/climbingStairs.ts";
import { heapifyLesson } from "./algorithms/heapify.ts";
import { linkedListReversalLesson } from "./algorithms/linkedListReversal.ts";
import { trieLesson } from "./algorithms/trieLesson.ts";
import { twoSumLesson } from "./algorithms/twoSum.ts";
import { validParenthesesLesson } from "./algorithms/validParentheses.ts";
import type { LessonDefinition, LessonMeta, VisualState } from "./types.ts";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyLessonDefinition = LessonDefinition<any, VisualState>;

export const LESSONS: AnyLessonDefinition[] = [
  bubbleSortLesson,
  binarySearchLesson,
  linkedListReversalLesson,
  binaryTreeTraversalLesson,
  heapifyLesson,
  twoSumLesson,
  validParenthesesLesson,
  bfsGraphLesson,
  climbingStairsLesson,
  trieLesson,
];

export const LESSON_MAP = new Map<string, AnyLessonDefinition>(
  LESSONS.map((lesson) => [lesson.id, lesson])
);

export const LESSON_META_LIST: LessonMeta[] = LESSONS.map((l) => ({
  id: l.id,
  sectionSlug: l.sectionSlug,
  sectionName: l.sectionName,
  title: l.title,
  pattern: l.pattern,
  visualType: l.visualType,
  status: l.status,
  difficulty: l.difficulty,
  timeSummary: l.timeSummary,
  spaceSummary: l.spaceSummary,
  tagline: l.tagline,
}));

export function getLessonById(id: string): AnyLessonDefinition | undefined {
  return LESSON_MAP.get(id);
}
