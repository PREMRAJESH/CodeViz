import { deepClone } from "../clone.ts";
import { trieInit, trieMarkEnd, trieSearchResult, trieStepChar } from "../narration.ts";
import type {
  LessonDefinition,
  LessonTraceResult,
  Snapshot,
  TrieNodeState,
  TrieState,
} from "../types.ts";

export interface TrieInput {
  words: string;
  query: string;
}

const CODE_LINES = [
  "class Trie {",
  "  insert(word) {",
  "    let node = this.root;",
  "    for (const ch of word) {",
  "      if (!node.children[ch]) node.children[ch] = new Node(ch);",
  "      node = node.children[ch];",
  "    }",
  "    node.isEnd = true;",
  "  }",
  "  search(word) {",
  "    let node = this.root;",
  "    for (const ch of word) {",
  "      if (!node.children[ch]) return false;",
  "      node = node.children[ch];",
  "    }",
  "    return node.isEnd;",
  "  }",
  "}",
];

interface InternalNode {
  id: string;
  char: string;
  parentId: string | null;
  children: Map<string, InternalNode>;
  isEnd: boolean;
}

function layoutTrie(
  root: InternalNode,
  activeId: string | null,
  createdId: string | null,
  foundIds: Set<string>
): TrieNodeState[] {
  const flat: TrieNodeState[] = [];
  let leafRank = 0;
  let maxDepth = 0;
  const xMap = new Map<string, number>();
  const depthMap = new Map<string, number>();

  const dfsLayout = (node: InternalNode, depth: number) => {
    depthMap.set(node.id, depth);
    maxDepth = Math.max(maxDepth, depth);
    const kids = Array.from(node.children.values()).sort((a, b) => a.char.localeCompare(b.char));
    if (kids.length === 0) {
      xMap.set(node.id, leafRank++);
      return;
    }
    for (const kid of kids) dfsLayout(kid, depth + 1);
    const firstX = xMap.get(kids[0].id)!;
    const lastX = xMap.get(kids[kids.length - 1].id)!;
    xMap.set(node.id, (firstX + lastX) / 2);
  };

  dfsLayout(root, 0);
  const span = Math.max(1, leafRank - 1);

  const collect = (node: InternalNode) => {
    const rawX = xMap.get(node.id) ?? 0;
    const d = depthMap.get(node.id) ?? 0;
    const x = leafRank <= 1 ? 50 : 8 + (rawX / span) * 84;
    const y = maxDepth === 0 ? 40 : 12 + (d / maxDepth) * 60;
    const state: TrieNodeState["state"] =
      node.id === createdId
        ? "created"
        : node.id === activeId
          ? "active"
          : foundIds.has(node.id)
            ? "found"
            : "default";

    flat.push({
      id: node.id,
      char: node.char,
      parentId: node.parentId,
      isEnd: node.isEnd,
      state,
      x,
      y,
    });
    for (const kid of Array.from(node.children.values()).sort((a, b) => a.char.localeCompare(b.char))) {
      collect(kid);
    }
  };
  collect(root);
  return flat;
}

/** Independent Set-based oracle for exact Trie word lookup. */
export function trieSearchOracle(words: string[], query: string): boolean {
  return new Set(words).has(query);
}

export function traceTrie(words: string[], query: string): LessonTraceResult<TrieState> {
  let seq = 0;
  const root: InternalNode = { id: "root", char: "", parentId: null, children: new Map(), isEnd: false };
  const insertedWords: string[] = [];
  let nodesCreated = 1;
  let comparisons = 0;
  const snapshots: Snapshot<TrieState>[] = [];

  const record = (
    stage: Snapshot<TrieState>["stage"],
    eventType: string,
    codeLine: number,
    op: TrieState["operation"],
    currentWord: string,
    charIdx: number | null,
    activeId: string | null,
    createdId: string | null,
    foundIds: Set<string>,
    resultText: string | null,
    narration: Snapshot<TrieState>["narration"],
    result?: unknown
  ) => {
    snapshots.push({
      stepIndex: snapshots.length,
      stage,
      eventType,
      codeLine,
      state: {
        kind: "trie",
        nodes: deepClone(layoutTrie(root, activeId, createdId, foundIds)),
        currentWord,
        currentCharIndex: charIdx,
        operation: op,
        resultText,
        insertedWords: [...insertedWords],
      },
      counters: { nodes: nodesCreated, wordsStored: insertedWords.length, transitions: comparisons },
      variables: { operation: op, word: currentWord || "—", query },
      narration,
      result,
    });
  };

  record("setup", "INIT", 1, "idle", "", null, "root", null, new Set(), null, trieInit(words, query));

  for (const word of words) {
    let curr = root;
    for (let i = 0; i < word.length; i++) {
      const ch = word[i];
      comparisons++;
      let created = false;
      if (!curr.children.has(ch)) {
        curr.children.set(ch, {
          id: `tn-${++seq}`,
          char: ch,
          parentId: curr.id,
          children: new Map(),
          isEnd: false,
        });
        nodesCreated++;
        created = true;
      }
      curr = curr.children.get(ch)!;
      record(
        "execute",
        created ? "CREATE_NODE" : "REUSE_NODE",
        5,
        "insert",
        word,
        i,
        curr.id,
        created ? curr.id : null,
        new Set(),
        null,
        trieStepChar("insert", word, ch, created)
      );
    }
    curr.isEnd = true;
    if (!insertedWords.includes(word)) insertedWords.push(word);
    record(
      "execute",
      "MARK_END",
      8,
      "insert",
      word,
      word.length - 1,
      curr.id,
      null,
      new Set([curr.id]),
      null,
      trieMarkEnd(word)
    );
  }

  // Exact search phase
  let curr: InternalNode = root;
  const matchedPath = new Set<string>(["root"]);
  for (let i = 0; i < query.length; i++) {
    const ch = query[i];
    comparisons++;
    const nextNode: InternalNode | undefined = curr.children.get(ch);
    if (!nextNode) {
      record(
        "result",
        "SEARCH_MISS",
        13,
        "search",
        query,
        i,
        curr.id,
        null,
        matchedPath,
        "NOT FOUND",
        trieSearchResult(query, false, `Missing edge '${ch}' at character ${i}, so "${query}" is not in the Trie.`),
        false
      );
      return { snapshots, outputSummary: `"${query}" → false`, finalResult: false };
    }
    curr = nextNode;
    matchedPath.add(curr.id);
    record(
      "execute",
      "SEARCH_STEP",
      14,
      "search",
      query,
      i,
      curr.id,
      null,
      matchedPath,
      null,
      trieStepChar("search", query, ch, false)
    );
  }

  const found = curr.isEnd;
  record(
    "result",
    found ? "SEARCH_FOUND" : "SEARCH_PREFIX_ONLY",
    16,
    "search",
    query,
    query.length - 1,
    curr.id,
    null,
    found ? matchedPath : new Set(),
    found ? "FOUND" : "PREFIX ONLY (FALSE)",
    trieSearchResult(
      query,
      found,
      found
        ? `Reached terminal node with isEnd = true for "${query}".`
        : `Path "${query}" exists only as a prefix; isEnd is false.`
    ),
    found
  );
  return { snapshots, outputSummary: `"${query}" → ${found}`, finalResult: found };
}

export const trieLesson: LessonDefinition<TrieInput, TrieState> = {
  id: "trie-insert-search",
  sectionSlug: "tries",
  sectionName: "Tries",
  title: "Trie Insert & Search",
  pattern: "Prefix Tree",
  visualType: "trie",
  status: "tested",
  difficulty: "Medium",
  timeSummary: "O(L)",
  spaceSummary: "O(Σ chars)",
  tagline: "Share common prefixes across words so exact search takes O(word length).",
  problemStatement:
    "Insert a list of lowercase words into a Trie (prefix tree), then perform an exact search for a query word — distinguishing complete words from mere prefixes.",
  constraints: ["Up to 6 lowercase words, max length 6 each", "Letters a–z only"],
  intuition:
    "Instead of storing every word separately, a Trie merges shared prefixes along a single path from the root. An isEnd marker flags where valid words terminate.",
  bruteForce: {
    title: "Linear List Scan",
    summary: "Compare query against every word stored in an array.",
    timeComplexity: "O(N × L)",
    spaceComplexity: "O(total chars)",
  },
  optimal: {
    title: "Prefix Tree (Trie)",
    summary: "Walk one edge per character from the root and check node.isEnd.",
    timeComplexity: "O(L) per insert/search",
    spaceComplexity: "O(total unique prefix nodes)",
  },
  complexity: {
    bestTime: "O(1) — first character missing",
    averageTime: "O(L)",
    worstTime: "O(L) where L is word length",
    space: "O(total characters across unique prefixes)",
  },
  tradeOffs: [
    "Lookup depends only on word length L, not how many words are stored.",
    "Supports prefix autocomplete queries naturally, unlike hash sets.",
    "Uses more pointer overhead than a flat hash table when prefixes rarely overlap.",
  ],
  edgeCases: [
    "Query is a prefix of an inserted word (e.g., 'app' when only 'apple' was inserted) -> returns false.",
    "Duplicate inserted words reuse existing path without duplicating nodes.",
    "Missing character fails immediately without traversing deeper.",
  ],
  codeLanguageLabel: "JavaScript (reference trace)",
  codeLines: CODE_LINES,
  inputFields: [
    { key: "words", label: "Words to insert", placeholder: "cat, car, cap, dog", helperText: "Comma-separated lowercase words." },
    { key: "query", label: "Search query", placeholder: "car", helperText: "Exact word to look up." },
  ],
  defaultRawInput: { words: "cat, car, cap, dog", query: "car" },
  presetInputs: [
    { label: "Found (car)", raw: { words: "cat, car, cap, dog", query: "car" } },
    { label: "Prefix Only (ca)", raw: { words: "cat, car, cap", query: "ca" } },
    { label: "Missing (bat)", raw: { words: "cat, car, dog", query: "bat" } },
  ],
  buildTraceFromRaw(raw) {
    const words = raw.words
      .split(",")
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean);
    if (words.length > 6) return { ok: false, error: "Keep to at most 6 words so the tree stays legible." };
    for (const w of words) {
      if (!/^[a-z]{1,6}$/.test(w)) return { ok: false, error: `"${w}" must be 1–6 lowercase letters (a–z).` };
    }
    const query = raw.query.trim().toLowerCase();
    if (!/^[a-z]{1,6}$/.test(query)) return { ok: false, error: "Query must be 1–6 lowercase letters (a–z)." };
    return { ok: true, trace: traceTrie(words, query) };
  },
};
