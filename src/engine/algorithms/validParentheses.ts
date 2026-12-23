import { deepClone } from "../clone.ts";
import {
  parenDone,
  parenInit,
  parenMatch,
  parenMismatch,
  parenPush,
} from "../narration.ts";
import type {
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
  StackItemState,
  StackState,
} from "../types.ts";

export interface ValidParensInput {
  brackets: string;
}

const CODE_LINES = [
  "function isValid(s) {",
  "  const stack = [];",
  "  const pairs = { ')': '(', ']': '[', '}': '{' };",
  "  for (let i = 0; i < s.length; i++) {",
  "    const ch = s[i];",
  "    if (ch === '(' || ch === '[' || ch === '{') {",
  "      stack.push(ch);",
  "    } else {",
  "      if (stack.pop() !== pairs[ch]) return false;",
  "    }",
  "  }",
  "  return stack.length === 0;",
  "}",
];

const OPENERS = new Set(["(", "[", "{"]);
const PAIR_OF: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
const CLOSE_OF: Record<string, string> = { "(": ")", "[": "]", "{": "}" };

/** Independent iterative reduction oracle for verifying balanced brackets. */
export function validParensOracle(s: string): boolean {
  let prev = s;
  while (true) {
    const next = prev.replaceAll("()", "").replaceAll("[]", "").replaceAll("{}", "");
    if (next === prev) return next.length === 0;
    prev = next;
  }
}

export function traceValidParentheses(input: string): LessonTraceResult<StackState> {
  const tokens = input.split("");
  const stack: StackItemState[] = [];
  const openIndexStack: number[] = [];
  const matchedIndices = new Set<number>();
  let pushes = 0;
  let pops = 0;
  const snapshots: Snapshot<StackState>[] = [];

  const record = (
    stage: Snapshot<StackState>["stage"],
    eventType: string,
    codeLine: number,
    activeTokenIndex: number | null,
    mismatchIndex: number | null,
    statusLabel: string,
    vars: Record<string, string | number | boolean | null>,
    narration: Snapshot<StackState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "stack",
        inputTokens: [...tokens],
        activeTokenIndex,
        matchedIndices: Array.from(matchedIndices).sort((a, b) => a - b),
        mismatchIndex,
        stack: deepClone(stack),
        statusLabel,
      },
      counters: { pushes, pops, stackSize: stack.length, matched: matchedIndices.size },
      variables: deepClone(vars),
      narration,
      result,
    });
  };

  record(
    "setup",
    "INIT",
    2,
    null,
    null,
    "SCANNING",
    { length: input.length, i: null, ch: null, stackSize: 0 },
    parenInit(input)
  );

  for (let i = 0; i < tokens.length; i++) {
    const ch = tokens[i];
    if (OPENERS.has(ch)) {
      stack.push({ id: `st-${i}`, value: ch, state: "pushing" });
      openIndexStack.push(i);
      pushes++;
      record(
        "execute",
        "PUSH_OPENER",
        7,
        i,
        null,
        "SCANNING",
        { i, ch, top: ch, stackSize: stack.length },
        parenPush(i, ch, stack.length)
      );
      stack[stack.length - 1].state = "default";
    } else {
      const top = stack[stack.length - 1];
      const expectedOpener = PAIR_OF[ch];
      if (!top || top.value !== expectedOpener) {
        const expectedCloser = top ? CLOSE_OF[top.value] : null;
        record(
          "result",
          "MISMATCH",
          9,
          i,
          i,
          "INVALID",
          { i, ch, top: top?.value ?? "empty", valid: false },
          parenMismatch(i, ch, expectedCloser),
          false
        );
        return { snapshots, outputSummary: "false (invalid)", finalResult: false };
      }

      const matchedOpenIdx = openIndexStack.pop()!;
      const popped = stack.pop()!;
      pops++;
      matchedIndices.add(matchedOpenIdx);
      matchedIndices.add(i);

      record(
        "execute",
        "MATCH_POP",
        9,
        i,
        null,
        "SCANNING",
        { i, ch, popped: popped.value, stackSize: stack.length },
        parenMatch(i, popped.value, ch, stack.length)
      );
    }
  }

  const valid = stack.length === 0;
  record(
    "result",
    "COMPLETE",
    12,
    null,
    null,
    valid ? "VALID" : "INVALID",
    { remainingUnclosed: stack.length, valid },
    parenDone(valid, stack.length),
    valid
  );

  return {
    snapshots,
    outputSummary: valid ? "true (valid)" : "false (unclosed brackets)",
    finalResult: valid,
  };
}

export const validParenthesesLesson: LessonDefinition<ValidParensInput, StackState> = {
  id: "valid-parentheses",
  sectionSlug: "stack-queue",
  sectionName: "Stack/Queue",
  title: "Valid Parentheses",
  pattern: "LIFO Stack Matching",
  visualType: "stack",
  status: "tested",
  difficulty: "Easy",
  timeSummary: "O(n)",
  spaceSummary: "O(n)",
  tagline: "Push openers and match each closer against the most recent unclosed bracket.",
  problemStatement:
    "Given a string containing only '(', ')', '{', '}', '[', and ']', determine whether every opening bracket is closed by the same type in proper nested order.",
  constraints: ["0 <= s.length <= 20", "Only characters ( ) [ ] { } allowed"],
  intuition:
    "Nested brackets always close from the inside out: the last bracket opened must be the first bracket closed. A stack enforces this LIFO ordering directly.",
  bruteForce: {
    title: "Repeated String Reduction",
    summary: "Repeatedly remove adjacent '()', '[]', and '{}' until nothing changes.",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(n)",
  },
  optimal: {
    title: "Single-Pass Stack",
    summary: "Push openers, pop and verify matching closers in O(1) each.",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
  },
  complexity: {
    bestTime: "O(1) — starts with a closing bracket",
    averageTime: "O(n)",
    worstTime: "O(n)",
    space: "O(n) worst case when all characters are openers",
  },
  tradeOffs: [
    "Optimal single pass with predictable memory proportional to nesting depth.",
    "Early exit on first mismatch avoids scanning the rest of an invalid string.",
  ],
  edgeCases: [
    "Empty string '' is valid.",
    "Leading closer ')' fails immediately on empty stack.",
    "Interleaved mismatch '([)]' fails despite equal counts.",
    "Unclosed openers '(((' fail at end when stack is non-empty.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    { key: "brackets", label: "Bracket string", placeholder: "({[]})", helperText: "Use only ( ) [ ] { } (max 20 chars)." },
  ],
  defaultRawInput: { brackets: "({[]})[]" },
  presetInputs: [
    { label: "Valid Nested", raw: { brackets: "({[]})[]" } },
    { label: "Crossed Invalid", raw: { brackets: "([)]" } },
    { label: "Unclosed", raw: { brackets: "(([]" } },
    { label: "Empty", raw: { brackets: "" } },
  ],
  buildTraceFromRaw(raw) {
    const s = raw.brackets.trim();
    if (s.length > 20) return { ok: false, error: "Keep the bracket string to at most 20 characters." };
    if (!/^[()[\]{}]*$/.test(s)) {
      return { ok: false, error: "Use only bracket characters: ( ) [ ] { }." };
    }
    return { ok: true, trace: traceValidParentheses(s) };
  },
};
