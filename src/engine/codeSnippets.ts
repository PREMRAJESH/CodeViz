import type { CodeLanguage } from "@/lib/store.tsx";
import type { ApproachInfo } from "./types.ts";

export interface MultiLangCode {
  lines: Record<CodeLanguage, string[]>;
  /** Optional line mapping from engine snapshot `codeLine` (1-based) to each language's 1-based line number. Identity when omitted. */
  lineMap?: Partial<Record<CodeLanguage, Record<number, number>>>;
}

export interface LessonEnhancement {
  code: MultiLangCode;
  better?: ApproachInfo;
  sourceUrl: string;
}

const SHEET_URL =
  "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/";

export const LESSON_ENHANCEMENTS: Record<string, LessonEnhancement> = {
  "bubble-sort": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Bubble Sort with Early Exit",
      summary:
        "Track a swapped boolean per outer pass; if a pass performs zero swaps the array is already sorted, cutting best-case work from quadratic to linear.",
      timeComplexity: "O(n) best / O(n²) worst",
      spaceComplexity: "O(1)",
    },
    code: {
      lines: {
        cpp: [
          "void bubbleSort(vector<int>& arr) {",
          "  int n = arr.size();",
          "  for (int i = 0; i < n - 1; i++) {",
          "    bool swapped = false;",
          "    for (int j = 0; j < n - i - 1; j++) {",
          "      if (arr[j] > arr[j + 1]) {",
          "        swap(arr[j], arr[j + 1]);",
          "        swapped = true;",
          "      }",
          "    }",
          "    if (!swapped) break;",
          "  }",
          "  return;",
          "}",
        ],
        java: [
          "void bubbleSort(int[] arr) {",
          "  int n = arr.length;",
          "  for (int i = 0; i < n - 1; i++) {",
          "    boolean swapped = false;",
          "    for (int j = 0; j < n - i - 1; j++) {",
          "      if (arr[j] > arr[j + 1]) {",
          "        int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;",
          "        swapped = true;",
          "      }",
          "    }",
          "    if (!swapped) break;",
          "  }",
          "  return;",
          "}",
        ],
        python: [
          "def bubble_sort(arr):",
          "    n = len(arr)",
          "    for i in range(n - 1):",
          "        swapped = False",
          "        for j in range(n - i - 1):",
          "            if arr[j] > arr[j + 1]:",
          "                arr[j], arr[j + 1] = arr[j + 1], arr[j]",
          "                swapped = True",
          "        if not swapped:",
          "            break",
          "    return arr",
        ],
      },
      lineMap: {
        python: { 12: 10, 13: 11, 14: 11 },
      },
    },
  },
  "binary-search": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Overflow-Safe Iterative Binary Search",
      summary:
        "Compute mid = left + (right - left) / 2 to avoid integer overflow while halving the search window in O(1) auxiliary space.",
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
    },
    code: {
      lines: {
        cpp: [
          "int binarySearch(vector<int>& arr, int target) {",
          "  int left = 0, right = (int)arr.size() - 1;",
          "  while (left <= right) {",
          "    int mid = left + (right - left) / 2;",
          "    if (arr[mid] == target) {",
          "      return mid;",
          "    }",
          "    if (arr[mid] < target) {",
          "      left = mid + 1;",
          "    } else {",
          "      right = mid - 1;",
          "    }",
          "  }",
          "  return -1;",
          "}",
        ],
        java: [
          "int binarySearch(int[] arr, int target) {",
          "  int left = 0, right = arr.length - 1;",
          "  while (left <= right) {",
          "    int mid = left + (right - left) / 2;",
          "    if (arr[mid] == target) {",
          "      return mid;",
          "    }",
          "    if (arr[mid] < target) {",
          "      left = mid + 1;",
          "    } else {",
          "      right = mid - 1;",
          "    }",
          "  }",
          "  return -1;",
          "}",
        ],
        python: [
          "def binary_search(arr, target):",
          "    left, right = 0, len(arr) - 1",
          "    while left <= right:",
          "        mid = left + (right - left) // 2",
          "        if arr[mid] == target:",
          "            return mid",
          "        if arr[mid] < target:",
          "            left = mid + 1",
          "        else:",
          "            right = mid - 1",
          "    return -1",
        ],
      },
      lineMap: {
        python: { 8: 7, 9: 8, 10: 9, 11: 10, 12: 10, 13: 11, 14: 11 },
      },
    },
  },
  "linked-list-reversal": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Recursive Pointer Reversal",
      summary:
        "Reverse the tail recursively and point head.next.next back to head. Clean to read, though recursion consumes O(n) call-stack space.",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    code: {
      lines: {
        cpp: [
          "ListNode* reverseList(ListNode* head) {",
          "  ListNode* prev = nullptr;",
          "  ListNode* curr = head;",
          "  while (curr != nullptr) {",
          "    ListNode* next = curr->next;",
          "    curr->next = prev;",
          "    prev = curr;",
          "    curr = next;",
          "  }",
          "  return prev;",
          "}",
        ],
        java: [
          "ListNode reverseList(ListNode head) {",
          "  ListNode prev = null;",
          "  ListNode curr = head;",
          "  while (curr != null) {",
          "    ListNode next = curr.next;",
          "    curr.next = prev;",
          "    prev = curr;",
          "    curr = next;",
          "  }",
          "  return prev;",
          "}",
        ],
        python: [
          "def reverse_list(head):",
          "    prev = None",
          "    curr = head",
          "    while curr is not None:",
          "        nxt = curr.next",
          "        curr.next = prev",
          "        prev = curr",
          "        curr = nxt",
          "    return prev",
        ],
      },
      lineMap: {
        python: { 10: 9, 11: 9 },
      },
    },
  },
  "binary-tree-traversal": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Iterative Stack Traversal",
      summary:
        "Use an explicit stack instead of language recursion to avoid call-stack overflow on deeply skewed trees while keeping O(n) time.",
      timeComplexity: "O(n)",
      spaceComplexity: "O(h)",
    },
    code: {
      lines: {
        cpp: [
          "void dfs(TreeNode* node, vector<int>& out) {",
          "  if (!node) return;",
          "  // Visit order follows selected mode",
          "  dfs(node->left, out);",
          "  out.push_back(node->val);",
          "  dfs(node->right, out);",
          "  return;",
          "}",
        ],
        java: [
          "void dfs(TreeNode node, List<Integer> out) {",
          "  if (node == null) return;",
          "  // Visit order follows selected mode",
          "  dfs(node.left, out);",
          "  out.add(node.val);",
          "  dfs(node.right, out);",
          "  return;",
          "}",
        ],
        python: [
          "def dfs(node, out):",
          "    if node is None: return",
          "    # Visit order follows selected mode",
          "    dfs(node.left, out)",
          "    out.append(node.val)",
          "    dfs(node.right, out)",
          "    return out",
        ],
      },
    },
  },
  heapify: {
    sourceUrl: SHEET_URL,
    better: {
      title: "Bottom-Up Floyd Build-Heap",
      summary:
        "Sifting down only internal nodes from floor(n/2)-1 down to 0 builds the entire max-heap in O(n) linear time instead of O(n log n) insertions.",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1) iterative",
    },
    code: {
      lines: {
        cpp: [
          "void heapify(vector<int>& arr, int n, int i) {",
          "  int largest = i;",
          "  int left = 2 * i + 1, right = 2 * i + 2;",
          "  if (left < n && arr[left] > arr[largest])",
          "    largest = left;",
          "  if (right < n && arr[right] > arr[largest])",
          "    largest = right;",
          "  if (largest != i) {",
          "    swap(arr[i], arr[largest]);",
          "    heapify(arr, n, largest);",
          "  }",
          "}",
          "void buildHeap(vector<int>& arr) {",
          "  int n = arr.size();",
          "  for (int i = n / 2 - 1; i >= 0; i--)",
          "    heapify(arr, n, i);",
          "}",
        ],
        java: [
          "void heapify(int[] arr, int n, int i) {",
          "  int largest = i;",
          "  int left = 2 * i + 1, right = 2 * i + 2;",
          "  if (left < n && arr[left] > arr[largest])",
          "    largest = left;",
          "  if (right < n && arr[right] > arr[largest])",
          "    largest = right;",
          "  if (largest != i) {",
          "    int t = arr[i]; arr[i] = arr[largest]; arr[largest] = t;",
          "    heapify(arr, n, largest);",
          "  }",
          "}",
          "void buildHeap(int[] arr) {",
          "  int n = arr.length;",
          "  for (int i = n / 2 - 1; i >= 0; i--)",
          "    heapify(arr, n, i);",
          "}",
        ],
        python: [
          "def heapify(arr, n, i):",
          "    largest = i",
          "    left, right = 2 * i + 1, 2 * i + 2",
          "    if left < n and arr[left] > arr[largest]:",
          "        largest = left",
          "    if right < n and arr[right] > arr[largest]:",
          "        largest = right",
          "    if largest != i:",
          "        arr[i], arr[largest] = arr[largest], arr[i]",
          "        heapify(arr, n, largest)",
          "def build_heap(arr):",
          "    n = len(arr)",
          "    for i in range(n // 2 - 1, -1, -1):",
          "        heapify(arr, n, i)",
        ],
      },
      lineMap: {
        python: { 12: 10, 13: 11, 14: 12, 15: 13, 16: 14, 17: 14 },
      },
    },
  },
  "two-sum-hashing": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Sort + Two Pointers (Existence Check)",
      summary:
        "Sorting takes O(n log n) time and finds a pair using two converging pointers in O(1) extra space when original indices are not required.",
      timeComplexity: "O(n log n)",
      spaceComplexity: "O(1) / O(n)",
    },
    code: {
      lines: {
        cpp: [
          "vector<int> twoSum(vector<int>& nums, int target) {",
          "  unordered_map<int, int> seen;",
          "  for (int i = 0; i < (int)nums.size(); i++) {",
          "    int need = target - nums[i];",
          "    if (seen.count(need)) {",
          "      return {seen[need], i};",
          "    }",
          "    seen[nums[i]] = i;",
          "  }",
          "  return {};",
          "}",
        ],
        java: [
          "int[] twoSum(int[] nums, int target) {",
          "  Map<Integer, Integer> seen = new HashMap<>();",
          "  for (int i = 0; i < nums.length; i++) {",
          "    int need = target - nums[i];",
          "    if (seen.containsKey(need)) {",
          "      return new int[]{seen.get(need), i};",
          "    }",
          "    seen.put(nums[i], i);",
          "  }",
          "  return new int[]{};",
          "}",
        ],
        python: [
          "def two_sum(nums, target):",
          "    seen = {}",
          "    for i, val in enumerate(nums):",
          "        need = target - val",
          "        if need in seen:",
          "            return [seen[need], i]",
          "        seen[val] = i",
          "    return []",
        ],
      },
      lineMap: {
        python: { 8: 7, 9: 8, 10: 8, 11: 8 },
      },
    },
  },
  "valid-parentheses": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Expected-Closer Stack",
      summary:
        "Push the matching closing bracket when seeing an opener so mismatch checking reduces to a single equality comparison.",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    code: {
      lines: {
        cpp: [
          "bool isValid(string s) {",
          "  stack<char> st;",
          "  for (char ch : s) {",
          "    if (ch=='(' || ch=='[' || ch=='{') {",
          "      st.push(ch);",
          "    } else {",
          "      if (st.empty() || !matches(st.top(), ch))",
          "        return false;",
          "      st.pop();",
          "    }",
          "  }",
          "  return st.empty();",
          "}",
        ],
        java: [
          "boolean isValid(String s) {",
          "  Deque<Character> st = new ArrayDeque<>();",
          "  for (char ch : s.toCharArray()) {",
          "    if (ch=='(' || ch=='[' || ch=='{') {",
          "      st.push(ch);",
          "    } else {",
          "      if (st.isEmpty() || !matches(st.peek(), ch))",
          "        return false;",
          "      st.pop();",
          "    }",
          "  }",
          "  return st.isEmpty();",
          "}",
        ],
        python: [
          "def is_valid(s):",
          "    st = []",
          "    pairs = {')': '(', ']': '[', '}': '{'}",
          "    for ch in s:",
          "        if ch in '([{':",
          "            st.append(ch)",
          "        else:",
          "            if not st or st[-1] != pairs.get(ch):",
          "                return False",
          "            st.pop()",
          "    return len(st) == 0",
        ],
      },
      lineMap: {
        python: { 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 10, 11: 11, 12: 11 },
      },
    },
  },
  "bfs-graph": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Level-by-Level BFS Frontier",
      summary:
        "Snapshot the queue size at the start of each outer loop iteration to group vertices cleanly by exact hop distance from the source.",
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
    },
    code: {
      lines: {
        cpp: [
          "vector<int> bfs(vector<vector<int>>& adj, int start) {",
          "  queue<int> q;",
          "  vector<bool> vis(adj.size(), false);",
          "  vector<int> order;",
          "  q.push(start); vis[start] = true;",
          "  while (!q.empty()) {",
          "    int u = q.front(); q.pop();",
          "    order.push_back(u);",
          "    for (int v : adj[u]) {",
          "      if (!vis[v]) {",
          "        vis[v] = true;",
          "        q.push(v);",
          "      }",
          "    }",
          "  }",
          "  return order;",
          "}",
        ],
        java: [
          "List<Integer> bfs(List<List<Integer>> adj, int start) {",
          "  Queue<Integer> q = new ArrayDeque<>();",
          "  boolean[] vis = new boolean[adj.size()];",
          "  List<Integer> order = new ArrayList<>();",
          "  q.add(start); vis[start] = true;",
          "  while (!q.isEmpty()) {",
          "    int u = q.poll();",
          "    order.add(u);",
          "    for (int v : adj.get(u)) {",
          "      if (!vis[v]) {",
          "        vis[v] = true;",
          "        q.add(v);",
          "      }",
          "    }",
          "  }",
          "  return order;",
          "}",
        ],
        python: [
          "def bfs(adj, start):",
          "    q = deque([start])",
          "    vis = {start}",
          "    order = []",
          "    while q:",
          "        u = q.popleft()",
          "        order.append(u)",
          "        for v in adj[u]:",
          "            if v not in vis:",
          "                vis.add(v)",
          "                q.append(v)",
          "    return order",
        ],
      },
      lineMap: {
        python: { 6: 5, 7: 6, 8: 7, 9: 8, 10: 9, 11: 10, 12: 11, 13: 11, 14: 11, 15: 12, 16: 12 },
      },
    },
  },
  "dp-climbing-stairs": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Top-Down Memoized Recursion",
      summary:
        "Cache each subproblem result in dp[n] during recursion to drop exponential O(2^n) branching to linear O(n) time.",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
    },
    code: {
      lines: {
        cpp: [
          "int climbStairs(int n) {",
          "  if (n <= 1) return 1;",
          "  vector<int> dp(n + 1, 0);",
          "  dp[0] = 1;",
          "  dp[1] = 1;",
          "  for (int i = 2; i <= n; i++) {",
          "    dp[i] = dp[i - 1] + dp[i - 2];",
          "  }",
          "  return dp[n];",
          "}",
        ],
        java: [
          "int climbStairs(int n) {",
          "  if (n <= 1) return 1;",
          "  int[] dp = new int[n + 1];",
          "  dp[0] = 1;",
          "  dp[1] = 1;",
          "  for (int i = 2; i <= n; i++) {",
          "    dp[i] = dp[i - 1] + dp[i - 2];",
          "  }",
          "  return dp[n];",
          "}",
        ],
        python: [
          "def climb_stairs(n):",
          "    if n <= 1: return 1",
          "    dp = [0] * (n + 1)",
          "    dp[0] = 1",
          "    dp[1] = 1",
          "    for i in range(2, n + 1):",
          "        dp[i] = dp[i - 1] + dp[i - 2]",
          "    return dp[n]",
        ],
      },
      lineMap: {
        python: { 9: 8, 10: 8 },
      },
    },
  },
  "trie-insert-search": {
    sourceUrl: SHEET_URL,
    better: {
      title: "Fixed 26-Slot Child Array",
      summary:
        "For lowercase English alphabets, a fixed array[26] avoids hash overhead and improves CPU cache locality compared with a hash map per node.",
      timeComplexity: "O(L) per word",
      spaceComplexity: "O(total chars * 26)",
    },
    code: {
      lines: {
        cpp: [
          "void insert(TrieNode* root, string word) {",
          "  TrieNode* curr = root;",
          "  for (char ch : word) {",
          "    if (!curr->next[ch]) curr->next[ch] = new TrieNode();",
          "    curr = curr->next[ch];",
          "  }",
          "  curr->isEnd = true;",
          "}",
          "bool search(TrieNode* root, string word) {",
          "  TrieNode* curr = root;",
          "  for (char ch : word) {",
          "    if (!curr->next[ch]) return false;",
          "    curr = curr->next[ch];",
          "  }",
          "  return curr->isEnd;",
          "}",
        ],
        java: [
          "void insert(TrieNode root, String word) {",
          "  TrieNode curr = root;",
          "  for (char ch : word.toCharArray()) {",
          "    curr.next.putIfAbsent(ch, new TrieNode());",
          "    curr = curr.next.get(ch);",
          "  }",
          "  curr.isEnd = true;",
          "}",
          "boolean search(TrieNode root, String word) {",
          "  TrieNode curr = root;",
          "  for (char ch : word.toCharArray()) {",
          "    if (!curr.next.containsKey(ch)) return false;",
          "    curr = curr.next.get(ch);",
          "  }",
          "  return curr.isEnd;",
          "}",
        ],
        python: [
          "def insert(root, word):",
          "    curr = root",
          "    for ch in word:",
          "        curr = curr.children.setdefault(ch, TrieNode())",
          "    curr.is_end = True",
          "def search(root, word):",
          "    curr = root",
          "    for ch in word:",
          "        if ch not in curr.children: return False",
          "        curr = curr.children[ch]",
          "    return curr.is_end",
        ],
      },
      lineMap: {
        python: {
          5: 4, 6: 4, 7: 5, 8: 5, 9: 6, 10: 7, 11: 8, 12: 9, 13: 10, 14: 11, 15: 11, 16: 11,
        },
      },
    },
  },
};

import { LAB_ENHANCEMENTS } from "./labs/labCodeSnippets.ts";

export function getEnhancementById(lessonId: string): LessonEnhancement | undefined {
  return LESSON_ENHANCEMENTS[lessonId] ?? LAB_ENHANCEMENTS[lessonId];
}

export function resolveCodeView(
  lessonId: string,
  language: CodeLanguage,
  engineCodeLine: number,
  fallbackLines: string[]
): { lines: string[]; activeLine: number } {
  const entry = getEnhancementById(lessonId)?.code;
  if (!entry) {
    return {
      lines: fallbackLines,
      activeLine: Math.max(1, Math.min(fallbackLines.length, engineCodeLine)),
    };
  }
  const lines = entry.lines[language];
  const mapped = entry.lineMap?.[language]?.[engineCodeLine] ?? engineCodeLine;
  return {
    lines,
    activeLine: Math.max(1, Math.min(lines.length, mapped)),
  };
}
