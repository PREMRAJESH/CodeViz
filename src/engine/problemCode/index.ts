import type { MultiLangCode } from "../codeSnippets.ts";
import { PROBLEM_CODE_PART1 } from "./part1.ts";
import { PROBLEM_CODE_PART2 } from "./part2.ts";
import { PROBLEM_CODE_PART3 } from "./part3.ts";
import { PROBLEM_CODE_PART4 } from "./part4.ts";
import { EXACT_ENGINE_SYNC_IDS, type RawLangSnippets } from "./types.ts";

export { EXACT_ENGINE_SYNC_IDS };

const RAW_PROBLEM_CODE: Record<string, RawLangSnippets> = {
  ...PROBLEM_CODE_PART1,
  ...PROBLEM_CODE_PART2,
  ...PROBLEM_CODE_PART3,
  ...PROBLEM_CODE_PART4,
};

export function getProblemSpecificCode(problemId: string): MultiLangCode | undefined {
  const entry = RAW_PROBLEM_CODE[problemId];
  if (!entry) return undefined;
  return {
    lines: {
      cpp: entry.cpp.split("\n"),
      java: entry.java.split("\n"),
      python: entry.python.split("\n"),
    },
  };
}

export function getAllProblemCodeIds(): string[] {
  return Object.keys(RAW_PROBLEM_CODE);
}
