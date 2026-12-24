import type { RawLangSnippets } from "./types.ts";

// Steps 5-9 exact title-specific C++, Java, and Python implementations
export const PROBLEM_CODE_PART2: Record<string, RawLangSnippets> = {
  // ---- STEP 5: Strings ----
  "a2z-s5-remove-outermost-parentheses": {
    cpp: `string removeOuterParentheses(string s) {
  string out; int depth = 0;
  for (char c : s) {
    if (c == '(') { if (depth++ > 0) out += c; }
    else { if (--depth > 0) out += c; }
  }
  return out;
}`,
    java: `String removeOuterParentheses(String s) {
  StringBuilder out = new StringBuilder(); int depth = 0;
  for (char c : s.toCharArray()) {
    if (c == '(') { if (depth++ > 0) out.append(c); }
    else { if (--depth > 0) out.append(c); }
  }
  return out.toString();
}`,
    python: `def remove_outer_parentheses(s):
    out, depth = [], 0
    for c in s:
        if c == '(':
            if depth > 0: out.append(c)
            depth += 1
        else:
            depth -= 1
            if depth > 0: out.append(c)
    return "".join(out)`,
  },
  "a2z-s5-reverse-words-in-a-string": {
    cpp: `string reverseWords(string s) {
  istringstream iss(s);
  vector<string> words; string w;
  while (iss >> w) words.push_back(w);
  string out;
  for (int i = words.size() - 1; i >= 0; i--) {
    out += words[i] + (i > 0 ? " " : "");
  }
  return out;
}`,
    java: `String reverseWords(String s) {
  String[] words = s.trim().split("\\\\s+");
  StringBuilder out = new StringBuilder();
  for (int i = words.length - 1; i >= 0; i--) {
    out.append(words[i]);
    if (i > 0) out.append(' ');
  }
  return out.toString();
}`,
    python: `def reverse_words(s):
    return " ".join(s.split()[::-1])`,
  },
  "a2z-s5-largest-odd-number-in-string": {
    cpp: `string largestOddNumber(string num) {
  for (int i = num.size() - 1; i >= 0; i--) {
    if ((num[i] - '0') % 2 == 1) return num.substr(0, i + 1);
  }
  return "";
}`,
    java: `String largestOddNumber(String num) {
  for (int i = num.length() - 1; i >= 0; i--) {
    if ((num.charAt(i) - '0') % 2 == 1) return num.substring(0, i + 1);
  }
  return "";
}`,
    python: `def largest_odd_number(num):
    for i in range(len(num) - 1, -1, -1):
        if int(num[i]) % 2 == 1:
            return num[:i + 1]
    return ""`,
  },
  "a2z-s5-longest-common-prefix": {
    cpp: `string longestCommonPrefix(vector<string>& strs) {
  if (strs.empty()) return "";
  for (int i = 0; i < (int)strs[0].size(); i++) {
    for (int j = 1; j < (int)strs.size(); j++) {
      if (i >= (int)strs[j].size() || strs[j][i] != strs[0][i])
        return strs[0].substr(0, i);
    }
  }
  return strs[0];
}`,
    java: `String longestCommonPrefix(String[] strs) {
  if (strs.length == 0) return "";
  for (int i = 0; i < strs[0].length(); i++) {
    for (int j = 1; j < strs.length; j++) {
      if (i >= strs[j].length() || strs[j].charAt(i) != strs[0].charAt(i))
        return strs[0].substring(0, i);
    }
  }
  return strs[0];
}`,
    python: `def longest_common_prefix(strs):
    if not strs: return ""
    for i, ch in enumerate(strs[0]):
        for s in strs[1:]:
            if i >= len(s) or s[i] != ch:
                return strs[0][:i]
    return strs[0]`,
  },
  "a2z-s5-isomorphic-strings": {
    cpp: `bool isIsomorphic(string s, string t) {
  unordered_map<char, char> st, ts;
  for (int i = 0; i < (int)s.size(); i++) {
    if ((st.count(s[i]) && st[s[i]] != t[i]) || (ts.count(t[i]) && ts[t[i]] != s[i]))
      return false;
    st[s[i]] = t[i]; ts[t[i]] = s[i];
  }
  return true;
}`,
    java: `boolean isIsomorphic(String s, String t) {
  Map<Character, Character> st = new HashMap<>(), ts = new HashMap<>();
  for (int i = 0; i < s.length(); i++) {
    char a = s.charAt(i), b = t.charAt(i);
    if ((st.containsKey(a) && st.get(a) != b) || (ts.containsKey(b) && ts.get(b) != a))
      return false;
    st.put(a, b); ts.put(b, a);
  }
  return true;
}`,
    python: `def is_isomorphic(s, t):
    st, ts = {}, {}
    for a, b in zip(s, t):
        if (a in st and st[a] != b) or (b in ts and ts[b] != a):
            return False
        st[a], ts[b] = b, a
    return True`,
  },
  "a2z-s5-rotate-string-check": {
    cpp: `bool rotateString(string s, string goal) {
  return s.size() == goal.size() && (s + s).find(goal) != string::npos;
}`,
    java: `boolean rotateString(String s, String goal) {
  return s.length() == goal.length() && (s + s).contains(goal);
}`,
    python: `def rotate_string(s, goal):
    return len(s) == len(goal) and goal in (s + s)`,
  },
  "a2z-s5-check-if-two-strings-are-anagrams": {
    cpp: `bool isAnagram(string s, string t) {
  if (s.size() != t.size()) return false;
  int cnt[26] = {0};
  for (int i = 0; i < (int)s.size(); i++) {
    cnt[s[i] - 'a']++;
    cnt[t[i] - 'a']--;
  }
  for (int x : cnt) if (x != 0) return false;
  return true;
}`,
    java: `boolean isAnagram(String s, String t) {
  if (s.length() != t.length()) return false;
  int[] cnt = new int[26];
  for (int i = 0; i < s.length(); i++) {
    cnt[s.charAt(i) - 'a']++;
    cnt[t.charAt(i) - 'a']--;
  }
  for (int x : cnt) if (x != 0) return false;
  return true;
}`,
    python: `def is_anagram(s, t):
    if len(s) != len(t): return False
    cnt = [0] * 26
    for a, b in zip(s, t):
        cnt[ord(a) - 97] += 1
        cnt[ord(b) - 97] -= 1
    return all(x == 0 for x in cnt)`,
  },
  "a2z-s5-sort-characters-by-frequency": {
    cpp: `string frequencySort(string s) {
  unordered_map<char, int> freq;
  for (char c : s) freq[c]++;
  vector<pair<int, char>> items;
  for (auto& [c, f] : freq) items.push_back({f, c});
  sort(items.rbegin(), items.rend());
  string out;
  for (auto& [f, c] : items) out.append(f, c);
  return out;
}`,
    java: `String frequencySort(String s) {
  Map<Character, Integer> freq = new HashMap<>();
  for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
  List<Character> chars = new ArrayList<>(freq.keySet());
  chars.sort((a, b) -> freq.get(b) - freq.get(a));
  StringBuilder out = new StringBuilder();
  for (char c : chars) out.append(String.valueOf(c).repeat(freq.get(c)));
  return out.toString();
}`,
    python: `def frequency_sort(s):
    freq = {}
    for c in s: freq[c] = freq.get(c, 0) + 1
    return "".join(c * f for c, f in sorted(freq.items(), key=lambda p: -p[1]))`,
  },
  "a2z-s5-maximum-nesting-depth-of-parentheses": {
    cpp: `int maxDepth(string s) {
  int cur = 0, best = 0;
  for (char c : s) {
    if (c == '(') best = max(best, ++cur);
    else if (c == ')') cur--;
  }
  return best;
}`,
    java: `int maxDepth(String s) {
  int cur = 0, best = 0;
  for (char c : s.toCharArray()) {
    if (c == '(') best = Math.max(best, ++cur);
    else if (c == ')') cur--;
  }
  return best;
}`,
    python: `def max_depth(s):
    cur = best = 0
    for c in s:
        if c == '(': cur += 1; best = max(best, cur)
        elif c == ')': cur -= 1
    return best`,
  },
  "a2z-s5-roman-to-integer": {
    cpp: `int romanToInt(string s) {
  unordered_map<char, int> val = {
    {'I',1}, {'V',5}, {'X',10}, {'L',50}, {'C',100}, {'D',500}, {'M',1000}
  };
  int total = 0;
  for (int i = 0; i < (int)s.size(); i++) {
    if (i + 1 < (int)s.size() && val[s[i]] < val[s[i + 1]]) total -= val[s[i]];
    else total += val[s[i]];
  }
  return total;
}`,
    java: `int romanToInt(String s) {
  Map<Character, Integer> val = Map.of('I',1,'V',5,'X',10,'L',50,'C',100,'D',500,'M',1000);
  int total = 0;
  for (int i = 0; i < s.length(); i++) {
    int cur = val.get(s.charAt(i));
    if (i + 1 < s.length() && cur < val.get(s.charAt(i + 1))) total -= cur;
    else total += cur;
  }
  return total;
}`,
    python: `def roman_to_int(s):
    val = {'I':1, 'V':5, 'X':10, 'L':50, 'C':100, 'D':500, 'M':1000}
    total = 0
    for i, c in enumerate(s):
        if i + 1 < len(s) and val[c] < val[s[i + 1]]: total -= val[c]
        else: total += val[c]
    return total`,
  },
  "a2z-s5-implement-atoi-string-to-integer": {
    cpp: `int myAtoi(string s) {
  int i = 0, n = s.size(), sign = 1;
  while (i < n && s[i] == ' ') i++;
  if (i < n && (s[i] == '-' || s[i] == '+')) sign = (s[i++] == '-') ? -1 : 1;
  long long res = 0;
  while (i < n && isdigit(s[i])) {
    res = res * 10 + (s[i++] - '0');
    if (sign * res >= INT_MAX) return INT_MAX;
    if (sign * res <= INT_MIN) return INT_MIN;
  }
  return (int)(sign * res);
}`,
    java: `int myAtoi(String s) {
  int i = 0, n = s.length(), sign = 1;
  while (i < n && s.charAt(i) == ' ') i++;
  if (i < n && (s.charAt(i) == '-' || s.charAt(i) == '+')) sign = s.charAt(i++) == '-' ? -1 : 1;
  long res = 0;
  while (i < n && Character.isDigit(s.charAt(i))) {
    res = res * 10 + (s.charAt(i++) - '0');
    if (sign * res >= Integer.MAX_VALUE) return Integer.MAX_VALUE;
    if (sign * res <= Integer.MIN_VALUE) return Integer.MIN_VALUE;
  }
  return (int) (sign * res);
}`,
    python: `def my_atoi(s):
    s = s.lstrip()
    if not s: return 0
    sign, i = 1, 0
    if s[0] in "+-": sign = -1 if s[0] == "-" else 1; i = 1
    res = 0
    while i < len(s) and s[i].isdigit():
        res = res * 10 + int(s[i]); i += 1
    return max(-2**31, min(2**31 - 1, sign * res))`,
  },
  "a2z-s5-count-substrings-with-k-distinct-chars": {
    cpp: `long long atMostK(const string& s, int k) {
  if (k < 0) return 0;
  int cnt[26] = {0}, l = 0, distinct = 0;
  long long res = 0;
  for (int r = 0; r < (int)s.size(); r++) {
    if (cnt[s[r] - 'a']++ == 0) distinct++;
    while (distinct > k) { if (--cnt[s[l++] - 'a'] == 0) distinct--; }
    res += r - l + 1;
  }
  return res;
}
long long substrCountExactK(const string& s, int k) {
  return atMostK(s, k) - atMostK(s, k - 1);
}`,
    java: `long atMostK(String s, int k) {
  if (k < 0) return 0;
  int[] cnt = new int[26]; int l = 0, distinct = 0; long res = 0;
  for (int r = 0; r < s.length(); r++) {
    if (cnt[s.charAt(r) - 'a']++ == 0) distinct++;
    while (distinct > k) { if (--cnt[s.charAt(l++) - 'a'] == 0) distinct--; }
    res += r - l + 1;
  }
  return res;
}
long substrCountExactK(String s, int k) {
  return atMostK(s, k) - atMostK(s, k - 1);
}`,
    python: `def substr_count_exact_k(s, k):
    def at_most(limit):
        if limit < 0: return 0
        cnt, l, res = {}, 0, 0
        for r, ch in enumerate(s):
            cnt[ch] = cnt.get(ch, 0) + 1
            while len(cnt) > limit:
                cnt[s[l]] -= 1
                if cnt[s[l]] == 0: del cnt[s[l]]
                l += 1
            res += r - l + 1
        return res
    return at_most(k) - at_most(k - 1)`,
  },
  "a2z-s5-longest-palindromic-substring": {
    cpp: `string longestPalindrome(string s) {
  int start = 0, bestLen = 1, n = s.size();
  auto expand = [&](int l, int r) {
    while (l >= 0 && r < n && s[l] == s[r]) { l--; r++; }
    if (r - l - 1 > bestLen) { start = l + 1; bestLen = r - l - 1; }
  };
  for (int i = 0; i < n; i++) { expand(i, i); expand(i, i + 1); }
  return s.substr(start, bestLen);
}`,
    java: `String longestPalindrome(String s) {
  int start = 0, bestLen = 1, n = s.length();
  for (int i = 0; i < n; i++) {
    for (int odd = 0; odd <= 1; odd++) {
      int l = i, r = i + odd;
      while (l >= 0 && r < n && s.charAt(l) == s.charAt(r)) { l--; r++; }
      if (r - l - 1 > bestLen) { start = l + 1; bestLen = r - l - 1; }
    }
  }
  return s.substring(start, start + bestLen);
}`,
    python: `def longest_palindrome(s):
    start = best_len = 0
    for i in range(len(s)):
        for l, r in ((i, i), (i, i + 1)):
            while l >= 0 and r < len(s) and s[l] == s[r]: l -= 1; r += 1
            if r - l - 1 > best_len: start, best_len = l + 1, r - l - 1
    return s[start:start + best_len]`,
  },
  "a2z-s5-sum-of-beauty-of-all-substrings": {
    cpp: `int beautySum(string s) {
  int total = 0, n = s.size();
  for (int i = 0; i < n; i++) {
    int cnt[26] = {0};
    for (int j = i; j < n; j++) {
      cnt[s[j] - 'a']++;
      int mn = INT_MAX, mx = 0;
      for (int c : cnt) if (c > 0) { mn = min(mn, c); mx = max(mx, c); }
      total += mx - mn;
    }
  }
  return total;
}`,
    java: `int beautySum(String s) {
  int total = 0, n = s.length();
  for (int i = 0; i < n; i++) {
    int[] cnt = new int[26];
    for (int j = i; j < n; j++) {
      cnt[s.charAt(j) - 'a']++;
      int mn = Integer.MAX_VALUE, mx = 0;
      for (int c : cnt) if (c > 0) { mn = Math.min(mn, c); mx = Math.max(mx, c); }
      total += mx - mn;
    }
  }
  return total;
}`,
    python: `def beauty_sum(s):
    total = 0
    for i in range(len(s)):
        cnt = {}
        for j in range(i, len(s)):
            cnt[s[j]] = cnt.get(s[j], 0) + 1
            total += max(cnt.values()) - min(cnt.values())
    return total`,
  },

  // ---- STEP 6: Linked List ----
  "a2z-s6-introduction-to-singly-linked-list": {
    cpp: `struct Node { int val; Node* next; Node(int v): val(v), next(nullptr) {} };
Node* buildList(vector<int>& arr) {
  Node dummy(0); Node* tail = &dummy;
  for (int x : arr) { tail->next = new Node(x); tail = tail->next; }
  return dummy.next;
}`,
    java: `class Node { int val; Node next; Node(int v) { val = v; } }
Node buildList(int[] arr) {
  Node dummy = new Node(0), tail = dummy;
  for (int x : arr) { tail.next = new Node(x); tail = tail.next; }
  return dummy.next;
}`,
    python: `class Node:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt
def build_list(arr):
    dummy = tail = Node(0)
    for x in arr:
        tail.next = Node(x); tail = tail.next
    return dummy.next`,
  },
  "a2z-s6-insert-a-node-in-linked-list": {
    cpp: `ListNode* insertAtHead(ListNode* head, int val) {
  ListNode* node = new ListNode(val);
  node->next = head;
  return node;
}`,
    java: `ListNode insertAtHead(ListNode head, int val) {
  ListNode node = new ListNode(val);
  node.next = head;
  return node;
}`,
    python: `def insert_at_head(head, val):
    node = ListNode(val)
    node.next = head
    return node`,
  },
  "a2z-s6-delete-a-node-in-linked-list": {
    cpp: `void deleteNode(ListNode* node) {
  node->val = node->next->val;
  ListNode* temp = node->next;
  node->next = temp->next;
  delete temp;
}`,
    java: `void deleteNode(ListNode node) {
  node.val = node.next.val;
  node.next = node.next.next;
}`,
    python: `def delete_node(node):
    node.val = node.next.val
    node.next = node.next.next`,
  },
  "a2z-s6-length-of-a-linked-list": {
    cpp: `int listLength(ListNode* head) {
  int count = 0;
  for (ListNode* cur = head; cur; cur = cur->next) count++;
  return count;
}`,
    java: `int listLength(ListNode head) {
  int count = 0;
  for (ListNode cur = head; cur != null; cur = cur.next) count++;
  return count;
}`,
    python: `def list_length(head):
    count, cur = 0, head
    while cur:
        count += 1; cur = cur.next
    return count`,
  },
  "a2z-s6-search-an-element-in-linked-list": {
    cpp: `bool searchList(ListNode* head, int target) {
  for (ListNode* cur = head; cur; cur = cur->next) {
    if (cur->val == target) return true;
  }
  return false;
}`,
    java: `boolean searchList(ListNode head, int target) {
  for (ListNode cur = head; cur != null; cur = cur.next) {
    if (cur.val == target) return true;
  }
  return false;
}`,
    python: `def search_list(head, target):
    cur = head
    while cur:
        if cur.val == target: return True
        cur = cur.next
    return False`,
  },
  "a2z-s6-introduction-to-doubly-linked-list": {
    cpp: `struct DNode { int val; DNode *prev, *next; DNode(int v): val(v), prev(nullptr), next(nullptr) {} };
DNode* buildDLL(vector<int>& arr) {
  if (arr.empty()) return nullptr;
  DNode* head = new DNode(arr[0]); DNode* tail = head;
  for (int i = 1; i < (int)arr.size(); i++) {
    DNode* n = new DNode(arr[i]); tail->next = n; n->prev = tail; tail = n;
  }
  return head;
}`,
    java: `class DNode { int val; DNode prev, next; DNode(int v) { val = v; } }
DNode buildDLL(int[] arr) {
  if (arr.length == 0) return null;
  DNode head = new DNode(arr[0]), tail = head;
  for (int i = 1; i < arr.length; i++) {
    DNode n = new DNode(arr[i]); tail.next = n; n.prev = tail; tail = n;
  }
  return head;
}`,
    python: `class DNode:
    def __init__(self, val):
        self.val, self.prev, self.next = val, None, None
def build_dll(arr):
    if not arr: return None
    head = tail = DNode(arr[0])
    for x in arr[1:]:
        n = DNode(x); tail.next = n; n.prev = tail; tail = n
    return head`,
  },
  "a2z-s6-insert-a-node-in-dll": {
    cpp: `DNode* insertAfter(DNode* node, int val) {
  DNode* n = new DNode(val);
  n->next = node->next; n->prev = node;
  if (node->next) node->next->prev = n;
  node->next = n;
  return n;
}`,
    java: `DNode insertAfter(DNode node, int val) {
  DNode n = new DNode(val);
  n.next = node.next; n.prev = node;
  if (node.next != null) node.next.prev = n;
  node.next = n;
  return n;
}`,
    python: `def insert_after(node, val):
    n = DNode(val)
    n.next, n.prev = node.next, node
    if node.next: node.next.prev = n
    node.next = n
    return n`,
  },
  "a2z-s6-delete-a-node-in-dll": {
    cpp: `DNode* deleteDNode(DNode* head, DNode* target) {
  if (!target) return head;
  if (target->prev) target->prev->next = target->next;
  else head = target->next;
  if (target->next) target->next->prev = target->prev;
  delete target;
  return head;
}`,
    java: `DNode deleteDNode(DNode head, DNode target) {
  if (target == null) return head;
  if (target.prev != null) target.prev.next = target.next;
  else head = target.next;
  if (target.next != null) target.next.prev = target.prev;
  return head;
}`,
    python: `def delete_dnode(head, target):
    if not target: return head
    if target.prev: target.prev.next = target.next
    else: head = target.next
    if target.next: target.next.prev = target.prev
    return head`,
  },
  "a2z-s6-reverse-a-doubly-linked-list": {
    cpp: `DNode* reverseDLL(DNode* head) {
  DNode* cur = head; DNode* newHead = nullptr;
  while (cur) {
    swap(cur->prev, cur->next);
    newHead = cur;
    cur = cur->prev;
  }
  return newHead;
}`,
    java: `DNode reverseDLL(DNode head) {
  DNode cur = head, newHead = null;
  while (cur != null) {
    DNode t = cur.prev; cur.prev = cur.next; cur.next = t;
    newHead = cur;
    cur = cur.prev;
  }
  return newHead;
}`,
    python: `def reverse_dll(head):
    cur, new_head = head, None
    while cur:
        cur.prev, cur.next = cur.next, cur.prev
        new_head, cur = cur, cur.prev
    return new_head`,
  },
  "a2z-s6-detect-a-cycle-in-linked-list": {
    cpp: `bool hasCycle(ListNode* head) {
  ListNode *slow = head, *fast = head;
  while (fast && fast->next) {
    slow = slow->next; fast = fast->next->next;
    if (slow == fast) return true;
  }
  return false;
}`,
    java: `boolean hasCycle(ListNode head) {
  ListNode slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next; fast = fast.next.next;
    if (slow == fast) return true;
  }
  return false;
}`,
    python: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast: return True
    return False`,
  },
  "a2z-s6-starting-point-of-cycle-in-ll": {
    cpp: `ListNode* detectCycleStart(ListNode* head) {
  ListNode *slow = head, *fast = head;
  while (fast && fast->next) {
    slow = slow->next; fast = fast->next->next;
    if (slow == fast) {
      slow = head;
      while (slow != fast) { slow = slow->next; fast = fast->next; }
      return slow;
    }
  }
  return nullptr;
}`,
    java: `ListNode detectCycleStart(ListNode head) {
  ListNode slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next; fast = fast.next.next;
    if (slow == fast) {
      slow = head;
      while (slow != fast) { slow = slow.next; fast = fast.next; }
      return slow;
    }
  }
  return null;
}`,
    python: `def detect_cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            slow = head
            while slow is not fast: slow, fast = slow.next, fast.next
            return slow
    return None`,
  },
  "a2z-s6-length-of-loop-in-linked-list": {
    cpp: `int loopLength(ListNode* head) {
  ListNode *slow = head, *fast = head;
  while (fast && fast->next) {
    slow = slow->next; fast = fast->next->next;
    if (slow == fast) {
      int len = 1;
      for (ListNode* cur = slow->next; cur != slow; cur = cur->next) len++;
      return len;
    }
  }
  return 0;
}`,
    java: `int loopLength(ListNode head) {
  ListNode slow = head, fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next; fast = fast.next.next;
    if (slow == fast) {
      int len = 1;
      for (ListNode cur = slow.next; cur != slow; cur = cur.next) len++;
      return len;
    }
  }
  return 0;
}`,
    python: `def loop_length(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            length, cur = 1, slow.next
            while cur is not slow: length += 1; cur = cur.next
            return length
    return 0`,
  },
  "a2z-s6-check-if-linked-list-is-palindrome": {
    cpp: `bool isPalindromeLL(ListNode* head) {
  ListNode *slow = head, *fast = head;
  while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
  ListNode* prev = nullptr;
  while (slow) { ListNode* n = slow->next; slow->next = prev; prev = slow; slow = n; }
  for (ListNode *l = head, *r = prev; r; l = l->next, r = r->next)
    if (l->val != r->val) return false;
  return true;
}`,
    java: `boolean isPalindromeLL(ListNode head) {
  ListNode slow = head, fast = head;
  while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
  ListNode prev = null;
  while (slow != null) { ListNode n = slow.next; slow.next = prev; prev = slow; slow = n; }
  for (ListNode l = head, r = prev; r != null; l = l.next, r = r.next)
    if (l.val != r.val) return false;
  return true;
}`,
    python: `def is_palindrome_ll(head):
    slow = fast = head
    while fast and fast.next: slow, fast = slow.next, fast.next.next
    prev = None
    while slow: nxt = slow.next; slow.next = prev; prev, slow = slow, nxt
    l, r = head, prev
    while r:
        if l.val != r.val: return False
        l, r = l.next, r.next
    return True`,
  },
  "a2z-s6-segregate-odd-and-even-nodes": {
    cpp: `ListNode* oddEvenList(ListNode* head) {
  if (!head || !head->next) return head;
  ListNode *odd = head, *even = head->next, *evenHead = even;
  while (even && even->next) {
    odd->next = even->next; odd = odd->next;
    even->next = odd->next; even = even->next;
  }
  odd->next = evenHead;
  return head;
}`,
    java: `ListNode oddEvenList(ListNode head) {
  if (head == null || head.next == null) return head;
  ListNode odd = head, even = head.next, evenHead = even;
  while (even != null && even.next != null) {
    odd.next = even.next; odd = odd.next;
    even.next = odd.next; even = even.next;
  }
  odd.next = evenHead;
  return head;
}`,
    python: `def odd_even_list(head):
    if not head or not head.next: return head
    odd, even = head, head.next
    even_head = even
    while even and even.next:
        odd.next = even.next; odd = odd.next
        even.next = odd.next; even = even.next
    odd.next = even_head
    return head`,
  },
  "a2z-s6-remove-nth-node-from-end": {
    cpp: `ListNode* removeNthFromEnd(ListNode* head, int n) {
  ListNode dummy(0, head);
  ListNode *slow = &dummy, *fast = &dummy;
  for (int i = 0; i < n; i++) fast = fast->next;
  while (fast->next) { slow = slow->next; fast = fast->next; }
  slow->next = slow->next->next;
  return dummy.next;
}`,
    java: `ListNode removeNthFromEnd(ListNode head, int n) {
  ListNode dummy = new ListNode(0, head);
  ListNode slow = dummy, fast = dummy;
  for (int i = 0; i < n; i++) fast = fast.next;
  while (fast.next != null) { slow = slow.next; fast = fast.next; }
  slow.next = slow.next.next;
  return dummy.next;
}`,
    python: `def remove_nth_from_end(head, n):
    dummy = slow = fast = ListNode(0, head)
    for _ in range(n): fast = fast.next
    while fast.next: slow, fast = slow.next, fast.next
    slow.next = slow.next.next
    return dummy.next`,
  },
  "a2z-s6-delete-the-middle-node-of-ll": {
    cpp: `ListNode* deleteMiddle(ListNode* head) {
  if (!head || !head->next) return nullptr;
  ListNode *slow = head, *fast = head->next->next;
  while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
  slow->next = slow->next->next;
  return head;
}`,
    java: `ListNode deleteMiddle(ListNode head) {
  if (head == null || head.next == null) return null;
  ListNode slow = head, fast = head.next.next;
  while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
  slow.next = slow.next.next;
  return head;
}`,
    python: `def delete_middle(head):
    if not head or not head.next: return None
    slow, fast = head, head.next.next
    while fast and fast.next: slow, fast = slow.next, fast.next.next
    slow.next = slow.next.next
    return head`,
  },
  "a2z-s6-sort-ll-of-0s-1s-and-2s": {
    cpp: `ListNode* sort012(ListNode* head) {
  ListNode z(0), o(0), t(0);
  ListNode *zt = &z, *ot = &o, *tt = &t;
  for (ListNode* c = head; c; c = c->next) {
    if (c->val == 0) { zt->next = c; zt = c; }
    else if (c->val == 1) { ot->next = c; ot = c; }
    else { tt->next = c; tt = c; }
  }
  zt->next = o.next ? o.next : t.next;
  ot->next = t.next; tt->next = nullptr;
  return z.next;
}`,
    java: `ListNode sort012(ListNode head) {
  ListNode z = new ListNode(0), o = new ListNode(0), t = new ListNode(0);
  ListNode zt = z, ot = o, tt = t;
  for (ListNode c = head; c != null; c = c.next) {
    if (c.val == 0) { zt.next = c; zt = c; }
    else if (c.val == 1) { ot.next = c; ot = c; }
    else { tt.next = c; tt = c; }
  }
  zt.next = o.next != null ? o.next : t.next;
  ot.next = t.next; tt.next = null;
  return z.next;
}`,
    python: `def sort_012(head):
    z = zt = ListNode(0); o = ot = ListNode(0); t = tt = ListNode(0)
    c = head
    while c:
        if c.val == 0: zt.next = c; zt = c
        elif c.val == 1: ot.next = c; ot = c
        else: tt.next = c; tt = c
        c = c.next
    zt.next = o.next if o.next else t.next
    ot.next = t.next; tt.next = None
    return z.next`,
  },
  "a2z-s6-intersection-point-of-y-linked-list": {
    cpp: `ListNode* getIntersectionNode(ListNode* a, ListNode* b) {
  ListNode *p = a, *q = b;
  while (p != q) {
    p = p ? p->next : b;
    q = q ? q->next : a;
  }
  return p;
}`,
    java: `ListNode getIntersectionNode(ListNode a, ListNode b) {
  ListNode p = a, q = b;
  while (p != q) {
    p = p != null ? p.next : b;
    q = q != null ? q.next : a;
  }
  return p;
}`,
    python: `def get_intersection_node(a, b):
    p, q = a, b
    while p is not q:
        p = p.next if p else b
        q = q.next if q else a
    return p`,
  },
  "a2z-s6-add-1-to-number-represented-as-ll": {
    cpp: `int addOneHelper(ListNode* node) {
  if (!node) return 1;
  int sum = node->val + addOneHelper(node->next);
  node->val = sum % 10;
  return sum / 10;
}
ListNode* addOne(ListNode* head) {
  return addOneHelper(head) ? new ListNode(1, head) : head;
}`,
    java: `int addOneHelper(ListNode node) {
  if (node == null) return 1;
  int sum = node.val + addOneHelper(node.next);
  node.val = sum % 10;
  return sum / 10;
}
ListNode addOne(ListNode head) {
  return addOneHelper(head) == 1 ? new ListNode(1, head) : head;
}`,
    python: `def add_one(head):
    def helper(node):
        if not node: return 1
        s = node.val + helper(node.next)
        node.val = s % 10
        return s // 10
    return ListNode(1, head) if helper(head) else head`,
  },
  "a2z-s6-add-two-numbers-in-linked-list": {
    cpp: `ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
  ListNode dummy(0); ListNode* tail = &dummy; int carry = 0;
  while (l1 || l2 || carry) {
    int sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0);
    tail->next = new ListNode(sum % 10); tail = tail->next;
    carry = sum / 10;
    if (l1) l1 = l1->next; if (l2) l2 = l2->next;
  }
  return dummy.next;
}`,
    java: `ListNode addTwoNumbers(ListNode l1, ListNode l2) {
  ListNode dummy = new ListNode(0), tail = dummy; int carry = 0;
  while (l1 != null || l2 != null || carry > 0) {
    int sum = carry + (l1 != null ? l1.val : 0) + (l2 != null ? l2.val : 0);
    tail.next = new ListNode(sum % 10); tail = tail.next;
    carry = sum / 10;
    if (l1 != null) l1 = l1.next; if (l2 != null) l2 = l2.next;
  }
  return dummy.next;
}`,
    python: `def add_two_numbers(l1, l2):
    dummy = tail = ListNode(0); carry = 0
    while l1 or l2 or carry:
        s = carry + (l1.val if l1 else 0) + (l2.val if l2 else 0)
        tail.next = ListNode(s % 10); tail = tail.next
        carry = s // 10
        l1 = l1.next if l1 else None; l2 = l2.next if l2 else None
    return dummy.next`,
  },
  "a2z-s6-sort-linked-list-merge-sort": {
    cpp: `ListNode* sortList(ListNode* head) {
  if (!head || !head->next) return head;
  ListNode *slow = head, *fast = head->next;
  while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
  ListNode* right = sortList(slow->next); slow->next = nullptr;
  ListNode* left = sortList(head);
  return mergeTwoLists(left, right);
}`,
    java: `ListNode sortList(ListNode head) {
  if (head == null || head.next == null) return head;
  ListNode slow = head, fast = head.next;
  while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }
  ListNode right = sortList(slow.next); slow.next = null;
  ListNode left = sortList(head);
  return mergeTwoLists(left, right);
}`,
    python: `def sort_list(head):
    if not head or not head.next: return head
    slow, fast = head, head.next
    while fast and fast.next: slow, fast = slow.next, fast.next.next
    right, slow.next = sort_list(slow.next), None
    left = sort_list(head)
    return merge_two_lists(left, right)`,
  },
  "a2z-s6-delete-all-occurrences-of-key-in-dll": {
    cpp: `DNode* deleteAllKey(DNode* head, int key) {
  DNode* cur = head;
  while (cur) {
    DNode* next = cur->next;
    if (cur->val == key) {
      if (cur->prev) cur->prev->next = next; else head = next;
      if (next) next->prev = cur->prev;
      delete cur;
    }
    cur = next;
  }
  return head;
}`,
    java: `DNode deleteAllKey(DNode head, int key) {
  DNode cur = head;
  while (cur != null) {
    DNode next = cur.next;
    if (cur.val == key) {
      if (cur.prev != null) cur.prev.next = next; else head = next;
      if (next != null) next.prev = cur.prev;
    }
    cur = next;
  }
  return head;
}`,
    python: `def delete_all_key(head, key):
    cur = head
    while cur:
        nxt = cur.next
        if cur.val == key:
            if cur.prev: cur.prev.next = nxt
            else: head = nxt
            if nxt: nxt.prev = cur.prev
        cur = nxt
    return head`,
  },
  "a2z-s6-find-pairs-with-given-sum-in-dll": {
    cpp: `vector<pair<int, int>> findPairsSumDLL(DNode* head, int target) {
  vector<pair<int, int>> res;
  if (!head) return res;
  DNode *l = head, *r = head;
  while (r->next) r = r->next;
  while (l != r && r->next != l) {
    int sum = l->val + r->val;
    if (sum == target) { res.push_back({l->val, r->val}); l = l->next; r = r->prev; }
    else if (sum < target) l = l->next;
    else r = r->prev;
  }
  return res;
}`,
    java: `List<int[]> findPairsSumDLL(DNode head, int target) {
  List<int[]> res = new ArrayList<>();
  if (head == null) return res;
  DNode l = head, r = head;
  while (r.next != null) r = r.next;
  while (l != r && r.next != l) {
    int sum = l.val + r.val;
    if (sum == target) { res.add(new int[]{l.val, r.val}); l = l.next; r = r.prev; }
    else if (sum < target) l = l.next;
    else r = r.prev;
  }
  return res;
}`,
    python: `def find_pairs_sum_dll(head, target):
    res = []
    if not head: return res
    l = r = head
    while r.next: r = r.next
    while l is not r and r.next is not l:
        s = l.val + r.val
        if s == target: res.append((l.val, r.val)); l, r = l.next, r.prev
        elif s < target: l = l.next
        else: r = r.prev
    return res`,
  },
  "a2z-s6-remove-duplicates-from-sorted-dll": {
    cpp: `DNode* removeDuplicatesDLL(DNode* head) {
  DNode* cur = head;
  while (cur && cur->next) {
    if (cur->val == cur->next->val) {
      DNode* dup = cur->next;
      cur->next = dup->next;
      if (dup->next) dup->next->prev = cur;
      delete dup;
    } else cur = cur->next;
  }
  return head;
}`,
    java: `DNode removeDuplicatesDLL(DNode head) {
  DNode cur = head;
  while (cur != null && cur.next != null) {
    if (cur.val == cur.next.val) {
      DNode dup = cur.next;
      cur.next = dup.next;
      if (dup.next != null) dup.next.prev = cur;
    } else cur = cur.next;
  }
  return head;
}`,
    python: `def remove_duplicates_dll(head):
    cur = head
    while cur and cur.next:
        if cur.val == cur.next.val:
            dup = cur.next; cur.next = dup.next
            if dup.next: dup.next.prev = cur
        else: cur = cur.next
    return head`,
  },
  "a2z-s6-reverse-nodes-in-k-group": {
    cpp: `ListNode* reverseKGroup(ListNode* head, int k) {
  ListNode* cur = head;
  for (int i = 0; i < k; i++) { if (!cur) return head; cur = cur->next; }
  ListNode *prev = nullptr, *node = head;
  for (int i = 0; i < k; i++) {
    ListNode* nxt = node->next; node->next = prev; prev = node; node = nxt;
  }
  head->next = reverseKGroup(node, k);
  return prev;
}`,
    java: `ListNode reverseKGroup(ListNode head, int k) {
  ListNode cur = head;
  for (int i = 0; i < k; i++) { if (cur == null) return head; cur = cur.next; }
  ListNode prev = null, node = head;
  for (int i = 0; i < k; i++) {
    ListNode nxt = node.next; node.next = prev; prev = node; node = nxt;
  }
  head.next = reverseKGroup(node, k);
  return prev;
}`,
    python: `def reverse_k_group(head, k):
    cur = head
    for _ in range(k):
        if not cur: return head
        cur = cur.next
    prev, node = None, head
    for _ in range(k):
        nxt = node.next; node.next = prev; prev, node = node, nxt
    head.next = reverse_k_group(node, k)
    return prev`,
  },
  "a2z-s6-rotate-a-linked-list": {
    cpp: `ListNode* rotateRight(ListNode* head, int k) {
  if (!head || !head->next || k == 0) return head;
  int len = 1; ListNode* tail = head;
  while (tail->next) { tail = tail->next; len++; }
  k %= len; if (k == 0) return head;
  tail->next = head;
  for (int i = 0; i < len - k; i++) tail = tail->next;
  ListNode* newHead = tail->next; tail->next = nullptr;
  return newHead;
}`,
    java: `ListNode rotateRight(ListNode head, int k) {
  if (head == null || head.next == null || k == 0) return head;
  int len = 1; ListNode tail = head;
  while (tail.next != null) { tail = tail.next; len++; }
  k %= len; if (k == 0) return head;
  tail.next = head;
  for (int i = 0; i < len - k; i++) tail = tail.next;
  ListNode newHead = tail.next; tail.next = null;
  return newHead;
}`,
    python: `def rotate_right(head, k):
    if not head or not head.next or k == 0: return head
    length, tail = 1, head
    while tail.next: tail = tail.next; length += 1
    k %= length
    if k == 0: return head
    tail.next = head
    for _ in range(length - k): tail = tail.next
    new_head, tail.next = tail.next, None
    return new_head`,
  },
  "a2z-s6-flatten-a-multi-level-linked-list": {
    cpp: `Node* flatten(Node* root) {
  if (!root || !root->next) return root;
  root->next = flatten(root->next);
  return mergeByBottom(root, root->next);
}`,
    java: `Node flatten(Node root) {
  if (root == null || root.next == null) return root;
  root.next = flatten(root.next);
  return mergeByBottom(root, root.next);
}`,
    python: `def flatten(root):
    if not root or not root.next: return root
    root.next = flatten(root.next)
    return merge_by_bottom(root, root.next)`,
  },
  "a2z-s6-clone-list-with-random-pointer": {
    cpp: `Node* copyRandomList(Node* head) {
  unordered_map<Node*, Node*> mp;
  for (Node* c = head; c; c = c->next) mp[c] = new Node(c->val);
  for (Node* c = head; c; c = c->next) {
    mp[c]->next = mp[c->next];
    mp[c]->random = mp[c->random];
  }
  return mp[head];
}`,
    java: `Node copyRandomList(Node head) {
  Map<Node, Node> mp = new HashMap<>();
  for (Node c = head; c != null; c = c.next) mp.put(c, new Node(c.val));
  for (Node c = head; c != null; c = c.next) {
    mp.get(c).next = mp.get(c.next);
    mp.get(c).random = mp.get(c.random);
  }
  return mp.get(head);
}`,
    python: `def copy_random_list(head):
    if not head: return None
    mp, c = {}, head
    while c: mp[c] = Node(c.val); c = c.next
    c = head
    while c:
        mp[c].next = mp.get(c.next)
        mp[c].random = mp.get(c.random)
        c = c.next
    return mp[head]`,
  },

  // ---- STEP 7: Recursion & Backtracking ----
  "a2z-s7-recursive-atoi-implementation": {
    cpp: `int parseDigitsRec(const string& s, int i, long long acc, int sign) {
  if (i >= (int)s.size() || !isdigit(s[i])) return (int)(sign * acc);
  acc = acc * 10 + (s[i] - '0');
  if (sign * acc >= INT_MAX) return INT_MAX;
  if (sign * acc <= INT_MIN) return INT_MIN;
  return parseDigitsRec(s, i + 1, acc, sign);
}`,
    java: `int parseDigitsRec(String s, int i, long acc, int sign) {
  if (i >= s.length() || !Character.isDigit(s.charAt(i))) return (int) (sign * acc);
  acc = acc * 10 + (s.charAt(i) - '0');
  if (sign * acc >= Integer.MAX_VALUE) return Integer.MAX_VALUE;
  if (sign * acc <= Integer.MIN_VALUE) return Integer.MIN_VALUE;
  return parseDigitsRec(s, i + 1, acc, sign);
}`,
    python: `def parse_digits_rec(s, i=0, acc=0, sign=1):
    if i >= len(s) or not s[i].isdigit():
        return max(-2**31, min(2**31 - 1, sign * acc))
    return parse_digits_rec(s, i + 1, acc * 10 + int(s[i]), sign)`,
  },
  "a2z-s7-pow-x-n": {
    cpp: `double myPow(double x, long long n) {
  if (n == 0) return 1.0;
  if (n < 0) return 1.0 / myPow(x, -n);
  double half = myPow(x, n / 2);
  return (n % 2 == 0) ? half * half : half * half * x;
}`,
    java: `double myPow(double x, long n) {
  if (n == 0) return 1.0;
  if (n < 0) return 1.0 / myPow(x, -n);
  double half = myPow(x, n / 2);
  return (n % 2 == 0) ? half * half : half * half * x;
}`,
    python: `def my_pow(x, n):
    if n == 0: return 1.0
    if n < 0: return 1.0 / my_pow(x, -n)
    half = my_pow(x, n // 2)
    return half * half if n % 2 == 0 else half * half * x`,
  },
  "a2z-s7-count-good-numbers": {
    cpp: `long long modPow(long long base, long long exp, long long mod) {
  long long res = 1;
  while (exp > 0) {
    if (exp & 1) res = (res * base) % mod;
    base = (base * base) % mod; exp >>= 1;
  }
  return res;
}
int countGoodNumbers(long long n) {
  const long long MOD = 1e9 + 7;
  long long evenPos = (n + 1) / 2, oddPos = n / 2;
  return (modPow(5, evenPos, MOD) * modPow(4, oddPos, MOD)) % MOD;
}`,
    java: `long modPow(long base, long exp, long mod) {
  long res = 1;
  while (exp > 0) {
    if ((exp & 1) == 1) res = (res * base) % mod;
    base = (base * base) % mod; exp >>= 1;
  }
  return res;
}
int countGoodNumbers(long n) {
  long MOD = 1_000_000_007L;
  return (int) ((modPow(5, (n + 1) / 2, MOD) * modPow(4, n / 2, MOD)) % MOD);
}`,
    python: `def count_good_numbers(n):
    MOD = 10**9 + 7
    return (pow(5, (n + 1) // 2, MOD) * pow(4, n // 2, MOD)) % MOD`,
  },
  "a2z-s7-sort-a-stack-using-recursion": {
    cpp: `void insertSorted(stack<int>& st, int val) {
  if (st.empty() || st.top() <= val) { st.push(val); return; }
  int top = st.top(); st.pop();
  insertSorted(st, val);
  st.push(top);
}
void sortStack(stack<int>& st) {
  if (st.empty()) return;
  int top = st.top(); st.pop();
  sortStack(st);
  insertSorted(st, top);
}`,
    java: `void insertSorted(Deque<Integer> st, int val) {
  if (st.isEmpty() || st.peek() <= val) { st.push(val); return; }
  int top = st.pop();
  insertSorted(st, val);
  st.push(top);
}
void sortStack(Deque<Integer> st) {
  if (st.isEmpty()) return;
  int top = st.pop();
  sortStack(st);
  insertSorted(st, top);
}`,
    python: `def sort_stack(st):
    def insert_sorted(val):
        if not st or st[-1] <= val: st.append(val); return
        top = st.pop(); insert_sorted(val); st.append(top)
    if not st: return st
    top = st.pop(); sort_stack(st); insert_sorted(top)
    return st`,
  },
  "a2z-s7-reverse-a-stack-using-recursion": {
    cpp: `void insertBottom(stack<int>& st, int val) {
  if (st.empty()) { st.push(val); return; }
  int top = st.top(); st.pop();
  insertBottom(st, val);
  st.push(top);
}
void reverseStack(stack<int>& st) {
  if (st.empty()) return;
  int top = st.top(); st.pop();
  reverseStack(st);
  insertBottom(st, top);
}`,
    java: `void insertBottom(Deque<Integer> st, int val) {
  if (st.isEmpty()) { st.push(val); return; }
  int top = st.pop();
  insertBottom(st, val);
  st.push(top);
}
void reverseStack(Deque<Integer> st) {
  if (st.isEmpty()) return;
  int top = st.pop();
  reverseStack(st);
  insertBottom(st, top);
}`,
    python: `def reverse_stack(st):
    def insert_bottom(val):
        if not st: st.append(val); return
        top = st.pop(); insert_bottom(val); st.append(top)
    if not st: return st
    top = st.pop(); reverse_stack(st); insert_bottom(top)
    return st`,
  },
  "a2z-s7-generate-all-binary-strings": {
    cpp: `void genBinary(int n, string cur, vector<string>& out) {
  if ((int)cur.size() == n) { out.push_back(cur); return; }
  genBinary(n, cur + "0", out);
  if (cur.empty() || cur.back() != '1') genBinary(n, cur + "1", out);
}`,
    java: `void genBinary(int n, String cur, List<String> out) {
  if (cur.length() == n) { out.add(cur); return; }
  genBinary(n, cur + "0", out);
  if (cur.isEmpty() || cur.charAt(cur.length() - 1) != '1') genBinary(n, cur + "1", out);
}`,
    python: `def generate_binary_strings(n):
    out = []
    def dfs(cur):
        if len(cur) == n: out.append(cur); return
        dfs(cur + "0")
        if not cur or cur[-1] != "1": dfs(cur + "1")
    dfs("")
    return out`,
  },
  "a2z-s7-generate-parentheses": {
    cpp: `void genParen(int open, int close, int n, string cur, vector<string>& out) {
  if ((int)cur.size() == 2 * n) { out.push_back(cur); return; }
  if (open < n) genParen(open + 1, close, n, cur + '(', out);
  if (close < open) genParen(open, close + 1, n, cur + ')', out);
}`,
    java: `void genParen(int open, int close, int n, String cur, List<String> out) {
  if (cur.length() == 2 * n) { out.add(cur); return; }
  if (open < n) genParen(open + 1, close, n, cur + '(', out);
  if (close < open) genParen(open, close + 1, n, cur + ')', out);
}`,
    python: `def generate_parentheses(n):
    out = []
    def dfs(op, cl, cur):
        if len(cur) == 2 * n: out.append(cur); return
        if op < n: dfs(op + 1, cl, cur + "(")
        if cl < op: dfs(op, cl + 1, cur + ")")
    dfs(0, 0, "")
    return out`,
  },
  "a2z-s7-power-set-all-subsequences": {
    cpp: `void powerSet(int i, vector<int>& nums, vector<int>& path, vector<vector<int>>& out) {
  if (i == (int)nums.size()) { out.push_back(path); return; }
  powerSet(i + 1, nums, path, out);
  path.push_back(nums[i]);
  powerSet(i + 1, nums, path, out);
  path.pop_back();
}`,
    java: `void powerSet(int i, int[] nums, List<Integer> path, List<List<Integer>> out) {
  if (i == nums.length) { out.add(new ArrayList<>(path)); return; }
  powerSet(i + 1, nums, path, out);
  path.add(nums[i]);
  powerSet(i + 1, nums, path, out);
  path.remove(path.size() - 1);
}`,
    python: `def power_set(nums):
    out = []
    def dfs(i, path):
        if i == len(nums): out.append(path[:]); return
        dfs(i + 1, path)
        path.append(nums[i]); dfs(i + 1, path); path.pop()
    dfs(0, [])
    return out`,
  },
  "a2z-s7-count-subsequences-with-sum-k": {
    cpp: `int countSubseqSum(int i, int sum, int k, vector<int>& arr) {
  if (i == (int)arr.size()) return sum == k ? 1 : 0;
  return countSubseqSum(i + 1, sum + arr[i], k, arr) +
         countSubseqSum(i + 1, sum, k, arr);
}`,
    java: `int countSubseqSum(int i, int sum, int k, int[] arr) {
  if (i == arr.length) return sum == k ? 1 : 0;
  return countSubseqSum(i + 1, sum + arr[i], k, arr) +
         countSubseqSum(i + 1, sum, k, arr);
}`,
    python: `def count_subseq_sum(arr, k):
    def dfs(i, total):
        if i == len(arr): return 1 if total == k else 0
        return dfs(i + 1, total + arr[i]) + dfs(i + 1, total)
    return dfs(0, 0)`,
  },
  "a2z-s7-exists-subsequence-with-sum-k": {
    cpp: `bool existsSubseqSum(int i, int sum, int k, vector<int>& arr) {
  if (sum == k) return true;
  if (i == (int)arr.size()) return false;
  return existsSubseqSum(i + 1, sum + arr[i], k, arr) ||
         existsSubseqSum(i + 1, sum, k, arr);
}`,
    java: `boolean existsSubseqSum(int i, int sum, int k, int[] arr) {
  if (sum == k) return true;
  if (i == arr.length) return false;
  return existsSubseqSum(i + 1, sum + arr[i], k, arr) ||
         existsSubseqSum(i + 1, sum, k, arr);
}`,
    python: `def exists_subseq_sum(arr, k):
    def dfs(i, total):
        if total == k: return True
        if i == len(arr): return False
        return dfs(i + 1, total + arr[i]) or dfs(i + 1, total)
    return dfs(0, 0)`,
  },
  "a2z-s7-combination-sum": {
    cpp: `void combSum(int i, int rem, vector<int>& c, vector<int>& path, vector<vector<int>>& out) {
  if (rem == 0) { out.push_back(path); return; }
  if (i == (int)c.size() || rem < 0) return;
  path.push_back(c[i]); combSum(i, rem - c[i], c, path, out); path.pop_back();
  combSum(i + 1, rem, c, path, out);
}`,
    java: `void combSum(int i, int rem, int[] c, List<Integer> path, List<List<Integer>> out) {
  if (rem == 0) { out.add(new ArrayList<>(path)); return; }
  if (i == c.length || rem < 0) return;
  path.add(c[i]); combSum(i, rem - c[i], c, path, out); path.remove(path.size() - 1);
  combSum(i + 1, rem, c, path, out);
}`,
    python: `def combination_sum(cands, target):
    out = []
    def dfs(i, rem, path):
        if rem == 0: out.append(path[:]); return
        if i == len(cands) or rem < 0: return
        path.append(cands[i]); dfs(i, rem - cands[i], path); path.pop()
        dfs(i + 1, rem, path)
    dfs(0, target, [])
    return out`,
  },
  "a2z-s7-combination-sum-ii": {
    cpp: `void combSumII(int start, int rem, vector<int>& c, vector<int>& path, vector<vector<int>>& out) {
  if (rem == 0) { out.push_back(path); return; }
  for (int i = start; i < (int)c.size() && c[i] <= rem; i++) {
    if (i > start && c[i] == c[i - 1]) continue;
    path.push_back(c[i]); combSumII(i + 1, rem - c[i], c, path, out); path.pop_back();
  }
}`,
    java: `void combSumII(int start, int rem, int[] c, List<Integer> path, List<List<Integer>> out) {
  if (rem == 0) { out.add(new ArrayList<>(path)); return; }
  for (int i = start; i < c.length && c[i] <= rem; i++) {
    if (i > start && c[i] == c[i - 1]) continue;
    path.add(c[i]); combSumII(i + 1, rem - c[i], c, path, out); path.remove(path.size() - 1);
  }
}`,
    python: `def combination_sum_ii(cands, target):
    cands.sort(); out = []
    def dfs(start, rem, path):
        if rem == 0: out.append(path[:]); return
        for i in range(start, len(cands)):
            if cands[i] > rem: break
            if i > start and cands[i] == cands[i - 1]: continue
            path.append(cands[i]); dfs(i + 1, rem - cands[i], path); path.pop()
    dfs(0, target, [])
    return out`,
  },
  "a2z-s7-subset-sum-i": {
    cpp: `void subsetSums(int i, int sum, vector<int>& arr, vector<int>& out) {
  if (i == (int)arr.size()) { out.push_back(sum); return; }
  subsetSums(i + 1, sum + arr[i], arr, out);
  subsetSums(i + 1, sum, arr, out);
}`,
    java: `void subsetSums(int i, int sum, int[] arr, List<Integer> out) {
  if (i == arr.length) { out.add(sum); return; }
  subsetSums(i + 1, sum + arr[i], arr, out);
  subsetSums(i + 1, sum, arr, out);
}`,
    python: `def subset_sums(arr):
    out = []
    def dfs(i, total):
        if i == len(arr): out.append(total); return
        dfs(i + 1, total + arr[i]); dfs(i + 1, total)
    dfs(0, 0)
    return sorted(out)`,
  },
  "a2z-s7-subset-sum-ii": {
    cpp: `void subsetsWithDup(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& out) {
  out.push_back(path);
  for (int i = start; i < (int)nums.size(); i++) {
    if (i > start && nums[i] == nums[i - 1]) continue;
    path.push_back(nums[i]); subsetsWithDup(i + 1, nums, path, out); path.pop_back();
  }
}`,
    java: `void subsetsWithDup(int start, int[] nums, List<Integer> path, List<List<Integer>> out) {
  out.add(new ArrayList<>(path));
  for (int i = start; i < nums.length; i++) {
    if (i > start && nums[i] == nums[i - 1]) continue;
    path.add(nums[i]); subsetsWithDup(i + 1, nums, path, out); path.remove(path.size() - 1);
  }
}`,
    python: `def subsets_with_dup(nums):
    nums.sort(); out = []
    def dfs(start, path):
        out.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]: continue
            path.append(nums[i]); dfs(i + 1, path); path.pop()
    dfs(0, [])
    return out`,
  },
  "a2z-s7-combination-sum-iii": {
    cpp: `void combSumIII(int start, int k, int rem, vector<int>& path, vector<vector<int>>& out) {
  if ((int)path.size() == k && rem == 0) { out.push_back(path); return; }
  for (int d = start; d <= 9 && d <= rem; d++) {
    path.push_back(d); combSumIII(d + 1, k, rem - d, path, out); path.pop_back();
  }
}`,
    java: `void combSumIII(int start, int k, int rem, List<Integer> path, List<List<Integer>> out) {
  if (path.size() == k && rem == 0) { out.add(new ArrayList<>(path)); return; }
  for (int d = start; d <= 9 && d <= rem; d++) {
    path.add(d); combSumIII(d + 1, k, rem - d, path, out); path.remove(path.size() - 1);
  }
}`,
    python: `def combination_sum_iii(k, n):
    out = []
    def dfs(start, rem, path):
        if len(path) == k and rem == 0: out.append(path[:]); return
        for d in range(start, min(9, rem) + 1):
            path.append(d); dfs(d + 1, rem - d, path); path.pop()
    dfs(1, n, [])
    return out`,
  },
  "a2z-s7-letter-combinations-of-a-phone-number": {
    cpp: `vector<string> letterCombinations(string digits) {
  if (digits.empty()) return {};
  vector<string> mp = {"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
  vector<string> res = {""};
  for (char d : digits) {
    vector<string> next;
    for (auto& s : res) for (char c : mp[d - '0']) next.push_back(s + c);
    res.swap(next);
  }
  return res;
}`,
    java: `List<String> letterCombinations(String digits) {
  if (digits.isEmpty()) return List.of();
  String[] mp = {"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
  List<String> res = new ArrayList<>(List.of(""));
  for (char d : digits.toCharArray()) {
    List<String> next = new ArrayList<>();
    for (String s : res) for (char c : mp[d - '0'].toCharArray()) next.add(s + c);
    res = next;
  }
  return res;
}`,
    python: `def letter_combinations(digits):
    if not digits: return []
    mp = {"2":"abc","3":"def","4":"ghi","5":"jkl","6":"mno","7":"pqrs","8":"tuv","9":"wxyz"}
    res = [""]
    for d in digits:
        res = [s + c for s in res for c in mp[d]]
    return res`,
  },
  "a2z-s7-palindrome-partitioning": {
    cpp: `void partitionPal(int i, const string& s, vector<string>& path, vector<vector<string>>& out) {
  if (i == (int)s.size()) { out.push_back(path); return; }
  for (int j = i; j < (int)s.size(); j++) {
    if (isPal(s, i, j)) {
      path.push_back(s.substr(i, j - i + 1));
      partitionPal(j + 1, s, path, out);
      path.pop_back();
    }
  }
}`,
    java: `void partitionPal(int i, String s, List<String> path, List<List<String>> out) {
  if (i == s.length()) { out.add(new ArrayList<>(path)); return; }
  for (int j = i; j < s.length(); j++) {
    if (isPal(s, i, j)) {
      path.add(s.substring(i, j + 1));
      partitionPal(j + 1, s, path, out);
      path.remove(path.size() - 1);
    }
  }
}`,
    python: `def palindrome_partition(s):
    out = []
    def dfs(i, path):
        if i == len(s): out.append(path[:]); return
        for j in range(i, len(s)):
            sub = s[i:j + 1]
            if sub == sub[::-1]:
                path.append(sub); dfs(j + 1, path); path.pop()
    dfs(0, [])
    return out`,
  },
  "a2z-s7-word-search": {
    cpp: `bool dfsWord(vector<vector<char>>& b, int r, int c, const string& w, int k) {
  if (k == (int)w.size()) return true;
  if (r < 0 || c < 0 || r >= (int)b.size() || c >= (int)b[0].size() || b[r][c] != w[k]) return false;
  char saved = b[r][c]; b[r][c] = '#';
  bool ok = dfsWord(b, r+1, c, w, k+1) || dfsWord(b, r-1, c, w, k+1) ||
            dfsWord(b, r, c+1, w, k+1) || dfsWord(b, r, c-1, w, k+1);
  b[r][c] = saved;
  return ok;
}`,
    java: `boolean dfsWord(char[][] b, int r, int c, String w, int k) {
  if (k == w.length()) return true;
  if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(k)) return false;
  char saved = b[r][c]; b[r][c] = '#';
  boolean ok = dfsWord(b, r+1, c, w, k+1) || dfsWord(b, r-1, c, w, k+1) ||
               dfsWord(b, r, c+1, w, k+1) || dfsWord(b, r, c-1, w, k+1);
  b[r][c] = saved;
  return ok;
}`,
    python: `def word_search(board, word):
    R, C = len(board), len(board[0])
    def dfs(r, c, k):
        if k == len(word): return True
        if r < 0 or c < 0 or r >= R or c >= C or board[r][c] != word[k]: return False
        saved, board[r][c] = board[r][c], "#"
        ok = dfs(r+1, c, k+1) or dfs(r-1, c, k+1) or dfs(r, c+1, k+1) or dfs(r, c-1, k+1)
        board[r][c] = saved
        return ok
    return any(dfs(r, c, 0) for r in range(R) for c in range(C))`,
  },
  "a2z-s7-rat-in-a-maze": {
    cpp: `void ratMaze(vector<vector<int>>& m, int r, int c, string path, vector<string>& out) {
  int n = m.size();
  if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] == 0) return;
  if (r == n - 1 && c == n - 1) { out.push_back(path); return; }
  m[r][c] = 0;
  ratMaze(m, r+1, c, path+'D', out); ratMaze(m, r, c-1, path+'L', out);
  ratMaze(m, r, c+1, path+'R', out); ratMaze(m, r-1, c, path+'U', out);
  m[r][c] = 1;
}`,
    java: `void ratMaze(int[][] m, int r, int c, String path, List<String> out) {
  int n = m.length;
  if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] == 0) return;
  if (r == n - 1 && c == n - 1) { out.add(path); return; }
  m[r][c] = 0;
  ratMaze(m, r+1, c, path+"D", out); ratMaze(m, r, c-1, path+"L", out);
  ratMaze(m, r, c+1, path+"R", out); ratMaze(m, r-1, c, path+"U", out);
  m[r][c] = 1;
}`,
    python: `def rat_in_a_maze(m):
    n, out = len(m), []
    def dfs(r, c, path):
        if r < 0 or c < 0 or r >= n or c >= n or m[r][c] == 0: return
        if r == n - 1 and c == n - 1: out.append(path); return
        m[r][c] = 0
        for dr, dc, ch in ((1,0,"D"),(0,-1,"L"),(0,1,"R"),(-1,0,"U")): dfs(r+dr, c+dc, path+ch)
        m[r][c] = 1
    dfs(0, 0, "")
    return out`,
  },
  "a2z-s7-word-break": {
    cpp: `bool wordBreak(string s, vector<string>& dict) {
  unordered_set<string> words(dict.begin(), dict.end());
  int n = s.size();
  vector<bool> dp(n + 1, false); dp[0] = true;
  for (int i = 1; i <= n; i++)
    for (int j = 0; j < i; j++)
      if (dp[j] && words.count(s.substr(j, i - j))) { dp[i] = true; break; }
  return dp[n];
}`,
    java: `boolean wordBreak(String s, List<String> dict) {
  Set<String> words = new HashSet<>(dict);
  int n = s.length();
  boolean[] dp = new boolean[n + 1]; dp[0] = true;
  for (int i = 1; i <= n; i++)
    for (int j = 0; j < i; j++)
      if (dp[j] && words.contains(s.substring(j, i))) { dp[i] = true; break; }
  return dp[n];
}`,
    python: `def word_break(s, word_dict):
    words = set(word_dict)
    dp = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        dp[i] = any(dp[j] and s[j:i] in words for j in range(i))
    return dp[-1]`,
  },
  "a2z-s7-m-coloring-problem": {
    cpp: `bool canColor(int u, int col, vector<vector<int>>& adj, vector<int>& color) {
  for (int v : adj[u]) if (color[v] == col) return false;
  return true;
}
bool solveMColor(int u, int m, vector<vector<int>>& adj, vector<int>& color) {
  if (u == (int)adj.size()) return true;
  for (int c = 1; c <= m; c++) {
    if (canColor(u, c, adj, color)) {
      color[u] = c;
      if (solveMColor(u + 1, m, adj, color)) return true;
      color[u] = 0;
    }
  }
  return false;
}`,
    java: `boolean canColor(int u, int col, List<List<Integer>> adj, int[] color) {
  for (int v : adj.get(u)) if (color[v] == col) return false;
  return true;
}
boolean solveMColor(int u, int m, List<List<Integer>> adj, int[] color) {
  if (u == adj.size()) return true;
  for (int c = 1; c <= m; c++) {
    if (canColor(u, c, adj, color)) {
      color[u] = c;
      if (solveMColor(u + 1, m, adj, color)) return true;
      color[u] = 0;
    }
  }
  return false;
}`,
    python: `def m_coloring(adj, m):
    color = [0] * len(adj)
    def dfs(u):
        if u == len(adj): return True
        for c in range(1, m + 1):
            if all(color[v] != c for v in adj[u]):
                color[u] = c
                if dfs(u + 1): return True
                color[u] = 0
        return False
    return dfs(0)`,
  },
  "a2z-s7-sudoku-solver": {
    cpp: `bool solveSudoku(vector<vector<char>>& board) {
  for (int r = 0; r < 9; r++) for (int c = 0; c < 9; c++) {
    if (board[r][c] == '.') {
      for (char ch = '1'; ch <= '9'; ch++) {
        if (isValidCell(board, r, c, ch)) {
          board[r][c] = ch;
          if (solveSudoku(board)) return true;
          board[r][c] = '.';
        }
      }
      return false;
    }
  }
  return true;
}`,
    java: `boolean solveSudoku(char[][] board) {
  for (int r = 0; r < 9; r++) for (int c = 0; c < 9; c++) {
    if (board[r][c] == '.') {
      for (char ch = '1'; ch <= '9'; ch++) {
        if (isValidCell(board, r, c, ch)) {
          board[r][c] = ch;
          if (solveSudoku(board)) return true;
          board[r][c] = '.';
        }
      }
      return false;
    }
  }
  return true;
}`,
    python: `def solve_sudoku(board):
    def valid(r, c, ch):
        for k in range(9):
            if board[r][k] == ch or board[k][c] == ch: return False
            if board[3*(r//3)+k//3][3*(c//3)+k%3] == ch: return False
        return True
    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                for ch in "123456789":
                    if valid(r, c, ch):
                        board[r][c] = ch
                        if solve_sudoku(board): return True
                        board[r][c] = "."
                return False
    return True`,
  },
  "a2z-s7-expression-add-operators": {
    cpp: `void addOps(string& num, int target, int i, long long val, long long last, string path, vector<string>& out) {
  if (i == (int)num.size()) { if (val == target) out.push_back(path); return; }
  for (int j = i; j < (int)num.size(); j++) {
    if (j > i && num[i] == '0') break;
    string part = num.substr(i, j - i + 1);
    long long cur = stoll(part);
    if (i == 0) addOps(num, target, j + 1, cur, cur, part, out);
    else {
      addOps(num, target, j + 1, val + cur, cur, path + "+" + part, out);
      addOps(num, target, j + 1, val - cur, -cur, path + "-" + part, out);
      addOps(num, target, j + 1, val - last + last * cur, last * cur, path + "*" + part, out);
    }
  }
}`,
    java: `void addOps(String num, int target, int i, long val, long last, String path, List<String> out) {
  if (i == num.length()) { if (val == target) out.add(path); return; }
  for (int j = i; j < num.length(); j++) {
    if (j > i && num.charAt(i) == '0') break;
    String part = num.substring(i, j + 1);
    long cur = Long.parseLong(part);
    if (i == 0) addOps(num, target, j + 1, cur, cur, part, out);
    else {
      addOps(num, target, j + 1, val + cur, cur, path + "+" + part, out);
      addOps(num, target, j + 1, val - cur, -cur, path + "-" + part, out);
      addOps(num, target, j + 1, val - last + last * cur, last * cur, path + "*" + part, out);
    }
  }
}`,
    python: `def add_operators(num, target):
    out = []
    def dfs(i, val, last, path):
        if i == len(num):
            if val == target: out.append(path)
            return
        for j in range(i, len(num)):
            if j > i and num[i] == "0": break
            part, cur = num[i:j + 1], int(num[i:j + 1])
            if i == 0: dfs(j + 1, cur, cur, part)
            else:
                dfs(j + 1, val + cur, cur, path + "+" + part)
                dfs(j + 1, val - cur, -cur, path + "-" + part)
                dfs(j + 1, val - last + last * cur, last * cur, path + "*" + part)
    dfs(0, 0, 0, "")
    return out`,
  },

  // ---- STEP 8: Bit Manipulation & Math ----
  "a2z-s8-introduction-to-bit-manipulation": {
    cpp: `tuple<int, int, int> bitOps(int n, int i) {
  int getBit = (n >> i) & 1;
  int setBit = n | (1 << i);
  int clearBit = n & ~(1 << i);
  return {getBit, setBit, clearBit};
}`,
    java: `int[] bitOps(int n, int i) {
  int getBit = (n >> i) & 1;
  int setBit = n | (1 << i);
  int clearBit = n & ~(1 << i);
  return new int[]{getBit, setBit, clearBit};
}`,
    python: `def bit_ops(n, i):
    return (n >> i) & 1, n | (1 << i), n & ~(1 << i)`,
  },
  "a2z-s8-check-if-i-th-bit-is-set": {
    cpp: `bool isIthBitSet(int n, int i) {
  return (n & (1 << i)) != 0;
}`,
    java: `boolean isIthBitSet(int n, int i) {
  return (n & (1 << i)) != 0;
}`,
    python: `def is_ith_bit_set(n, i):
    return (n & (1 << i)) != 0`,
  },
  "a2z-s8-check-if-number-is-odd": {
    cpp: `bool isOdd(int n) {
  return (n & 1) == 1;
}`,
    java: `boolean isOdd(int n) {
  return (n & 1) == 1;
}`,
    python: `def is_odd(n):
    return (n & 1) == 1`,
  },
  "a2z-s8-check-if-number-is-power-of-2": {
    cpp: `bool isPowerOfTwo(int n) {
  return n > 0 && (n & (n - 1)) == 0;
}`,
    java: `boolean isPowerOfTwo(int n) {
  return n > 0 && (n & (n - 1)) == 0;
}`,
    python: `def is_power_of_two(n):
    return n > 0 and (n & (n - 1)) == 0`,
  },
  "a2z-s8-count-number-of-set-bits": {
    cpp: `int countSetBits(int n) {
  int cnt = 0;
  while (n > 0) { n &= (n - 1); cnt++; }
  return cnt;
}`,
    java: `int countSetBits(int n) {
  int cnt = 0;
  while (n > 0) { n &= (n - 1); cnt++; }
  return cnt;
}`,
    python: `def count_set_bits(n):
    cnt = 0
    while n > 0:
        n &= n - 1; cnt += 1
    return cnt`,
  },
  "a2z-s8-set-unset-rightmost-unset-bit": {
    cpp: `int setRightmostUnset(int n) {
  return n | (n + 1);
}`,
    java: `int setRightmostUnset(int n) {
  return n | (n + 1);
}`,
    python: `def set_rightmost_unset(n):
    return n | (n + 1)`,
  },
  "a2z-s8-swap-two-numbers-using-xor": {
    cpp: `void xorSwap(int& a, int& b) {
  a ^= b;
  b ^= a;
  a ^= b;
}`,
    java: `int[] xorSwap(int a, int b) {
  a ^= b;
  b ^= a;
  a ^= b;
  return new int[]{a, b};
}`,
    python: `def xor_swap(a, b):
    a ^= b
    b ^= a
    a ^= b
    return a, b`,
  },
  "a2z-s8-divide-two-integers-without": {
    cpp: `int divide(int dividend, int divisor) {
  if (dividend == INT_MIN && divisor == -1) return INT_MAX;
  bool neg = (dividend < 0) ^ (divisor < 0);
  long long a = llabs(dividend), b = llabs(divisor), q = 0;
  while (a >= b) {
    long long tmp = b, mult = 1;
    while ((tmp << 1) <= a) { tmp <<= 1; mult <<= 1; }
    a -= tmp; q += mult;
  }
  return neg ? -q : q;
}`,
    java: `int divide(int dividend, int divisor) {
  if (dividend == Integer.MIN_VALUE && divisor == -1) return Integer.MAX_VALUE;
  boolean neg = (dividend < 0) ^ (divisor < 0);
  long a = Math.abs((long) dividend), b = Math.abs((long) divisor), q = 0;
  while (a >= b) {
    long tmp = b, mult = 1;
    while ((tmp << 1) <= a) { tmp <<= 1; mult <<= 1; }
    a -= tmp; q += mult;
  }
  return (int) (neg ? -q : q);
}`,
    python: `def divide(dividend, divisor):
    neg = (dividend < 0) ^ (divisor < 0)
    a, b, q = abs(dividend), abs(divisor), 0
    while a >= b:
        tmp, mult = b, 1
        while (tmp << 1) <= a: tmp <<= 1; mult <<= 1
        a -= tmp; q += mult
    return max(-2**31, min(2**31 - 1, -q if neg else q))`,
  },
  "a2z-s8-min-bit-flips-to-convert-a-to-b": {
    cpp: `int minBitFlips(int a, int b) {
  int xr = a ^ b, flips = 0;
  while (xr > 0) { xr &= (xr - 1); flips++; }
  return flips;
}`,
    java: `int minBitFlips(int a, int b) {
  int xr = a ^ b, flips = 0;
  while (xr > 0) { xr &= (xr - 1); flips++; }
  return flips;
}`,
    python: `def min_bit_flips(a, b):
    xr, flips = a ^ b, 0
    while xr > 0:
        xr &= xr - 1; flips += 1
    return flips`,
  },
  "a2z-s8-find-number-appearing-odd-times": {
    cpp: `int oddOccurrence(vector<int>& nums) {
  int xr = 0;
  for (int x : nums) xr ^= x;
  return xr;
}`,
    java: `int oddOccurrence(int[] nums) {
  int xr = 0;
  for (int x : nums) xr ^= x;
  return xr;
}`,
    python: `def odd_occurrence(nums):
    xr = 0
    for x in nums: xr ^= x
    return xr`,
  },
  "a2z-s8-power-set-using-bitmask": {
    cpp: `vector<vector<int>> subsetsBitmask(vector<int>& nums) {
  int n = nums.size(), total = 1 << n;
  vector<vector<int>> out;
  for (int mask = 0; mask < total; mask++) {
    vector<int> sub;
    for (int i = 0; i < n; i++) if (mask & (1 << i)) sub.push_back(nums[i]);
    out.push_back(sub);
  }
  return out;
}`,
    java: `List<List<Integer>> subsetsBitmask(int[] nums) {
  int n = nums.length, total = 1 << n;
  List<List<Integer>> out = new ArrayList<>();
  for (int mask = 0; mask < total; mask++) {
    List<Integer> sub = new ArrayList<>();
    for (int i = 0; i < n; i++) if ((mask & (1 << i)) != 0) sub.add(nums[i]);
    out.add(sub);
  }
  return out;
}`,
    python: `def subsets_bitmask(nums):
    n = len(nums)
    return [[nums[i] for i in range(n) if mask & (1 << i)] for mask in range(1 << n)]`,
  },
  "a2z-s8-xor-of-numbers-from-l-to-r": {
    cpp: `int xorUpto(int n) {
  switch (n % 4) {
    case 0: return n;
    case 1: return 1;
    case 2: return n + 1;
    default: return 0;
  }
}
int xorRange(int l, int r) { return xorUpto(r) ^ xorUpto(l - 1); }`,
    java: `int xorUpto(int n) {
  switch (n % 4) {
    case 0: return n;
    case 1: return 1;
    case 2: return n + 1;
    default: return 0;
  }
}
int xorRange(int l, int r) { return xorUpto(r) ^ xorUpto(l - 1); }`,
    python: `def xor_range(l, r):
    def upto(n):
        return [n, 1, n + 1, 0][n % 4]
    return upto(r) ^ upto(l - 1)`,
  },
  "a2z-s8-two-numbers-appearing-odd-times": {
    cpp: `pair<int, int> twoOddNumbers(vector<int>& nums) {
  long long xr = 0;
  for (int x : nums) xr ^= x;
  long long diff = xr & -xr;
  int a = 0, b = 0;
  for (int x : nums) { if (x & diff) a ^= x; else b ^= x; }
  return {a, b};
}`,
    java: `int[] twoOddNumbers(int[] nums) {
  long xr = 0;
  for (int x : nums) xr ^= x;
  long diff = xr & -xr;
  int a = 0, b = 0;
  for (int x : nums) { if ((x & diff) != 0) a ^= x; else b ^= x; }
  return new int[]{a, b};
}`,
    python: `def two_odd_numbers(nums):
    xr = 0
    for x in nums: xr ^= x
    diff = xr & -xr
    a = b = 0
    for x in nums:
        if x & diff: a ^= x
        else: b ^= x
    return a, b`,
  },
  "a2z-s8-print-prime-factors-of-a-number": {
    cpp: `vector<int> primeFactors(int n) {
  vector<int> pf;
  for (int p = 2; p * p <= n; p++) {
    while (n % p == 0) { pf.push_back(p); n /= p; }
  }
  if (n > 1) pf.push_back(n);
  return pf;
}`,
    java: `List<Integer> primeFactors(int n) {
  List<Integer> pf = new ArrayList<>();
  for (int p = 2; p * p <= n; p++) {
    while (n % p == 0) { pf.add(p); n /= p; }
  }
  if (n > 1) pf.add(n);
  return pf;
}`,
    python: `def prime_factors(n):
    pf, p = [], 2
    while p * p <= n:
        while n % p == 0: pf.append(p); n //= p
        p += 1
    if n > 1: pf.append(n)
    return pf`,
  },
  "a2z-s8-all-divisors-of-a-number": {
    cpp: `vector<int> printDivisors(int n) {
  vector<int> d;
  for (int i = 1; i * i <= n; i++) {
    if (n % i == 0) { d.push_back(i); if (i != n / i) d.push_back(n / i); }
  }
  sort(d.begin(), d.end());
  return d;
}`,
    java: `List<Integer> printDivisors(int n) {
  List<Integer> d = new ArrayList<>();
  for (int i = 1; i * i <= n; i++) {
    if (n % i == 0) { d.add(i); if (i != n / i) d.add(n / i); }
  }
  Collections.sort(d);
  return d;
}`,
    python: `def print_divisors(n):
    d, i = [], 1
    while i * i <= n:
        if n % i == 0:
            d.append(i)
            if i != n // i: d.append(n // i)
        i += 1
    return sorted(d)`,
  },
  "a2z-s8-prime-factorization-using-sieve": {
    cpp: `vector<int> factorizeWithSpf(int n, const vector<int>& spf) {
  vector<int> factors;
  while (n > 1) { factors.push_back(spf[n]); n /= spf[n]; }
  return factors;
}`,
    java: `List<Integer> factorizeWithSpf(int n, int[] spf) {
  List<Integer> factors = new ArrayList<>();
  while (n > 1) { factors.add(spf[n]); n /= spf[n]; }
  return factors;
}`,
    python: `def factorize_with_spf(n, spf):
    factors = []
    while n > 1:
        factors.append(spf[n]); n //= spf[n]
    return factors`,
  },
  "a2z-s8-modular-power-n-x": {
    cpp: `long long modPow(long long base, long long exp, long long mod) {
  long long res = 1; base %= mod;
  while (exp > 0) {
    if (exp & 1) res = (res * base) % mod;
    base = (base * base) % mod; exp >>= 1;
  }
  return res;
}`,
    java: `long modPow(long base, long exp, long mod) {
  long res = 1; base %= mod;
  while (exp > 0) {
    if ((exp & 1) == 1) res = (res * base) % mod;
    base = (base * base) % mod; exp >>= 1;
  }
  return res;
}`,
    python: `def mod_pow(base, exp, mod):
    res, base = 1, base % mod
    while exp > 0:
        if exp & 1: res = (res * base) % mod
        base = (base * base) % mod; exp >>= 1
    return res`,
  },

  // ---- STEP 9: Stack & Queue ----
  "a2z-s9-implement-stack-using-arrays": {
    cpp: `struct ArrayStack {
  vector<int> st;
  void push(int x) { st.push_back(x); }
  int pop() { int v = st.back(); st.pop_back(); return v; }
  int top() { return st.back(); }
  bool empty() { return st.empty(); }
};`,
    java: `class ArrayStack {
  int[] a; int top = -1;
  ArrayStack(int cap) { a = new int[cap]; }
  void push(int x) { a[++top] = x; }
  int pop() { return a[top--]; }
  int top() { return a[top]; }
}`,
    python: `class ArrayStack:
    def __init__(self): self.a = []
    def push(self, x): self.a.append(x)
    def pop(self): return self.a.pop()
    def top(self): return self.a[-1]`,
  },
  "a2z-s9-implement-queue-using-arrays": {
    cpp: `struct ArrayQueue {
  vector<int> a; int front = 0, rear = 0, size = 0, cap;
  ArrayQueue(int c): a(c), cap(c) {}
  void push(int x) { a[rear] = x; rear = (rear + 1) % cap; size++; }
  int pop() { int v = a[front]; front = (front + 1) % cap; size--; return v; }
};`,
    java: `class ArrayQueue {
  int[] a; int front = 0, rear = 0, size = 0;
  ArrayQueue(int c) { a = new int[c]; }
  void push(int x) { a[rear] = x; rear = (rear + 1) % a.length; size++; }
  int pop() { int v = a[front]; front = (front + 1) % a.length; size--; return v; }
}`,
    python: `class ArrayQueue:
    def __init__(self, cap): self.a, self.f, self.r, self.sz = [0]*cap, 0, 0, 0
    def push(self, x):
        self.a[self.r] = x; self.r = (self.r + 1) % len(self.a); self.sz += 1
    def pop(self):
        v = self.a[self.f]; self.f = (self.f + 1) % len(self.a); self.sz -= 1; return v`,
  },
  "a2z-s9-implement-stack-using-queues": {
    cpp: `struct QueueStack {
  queue<int> q;
  void push(int x) {
    q.push(x);
    for (int i = 0; i < (int)q.size() - 1; i++) { q.push(q.front()); q.pop(); }
  }
  int pop() { int v = q.front(); q.pop(); return v; }
  int top() { return q.front(); }
};`,
    java: `class QueueStack {
  Queue<Integer> q = new ArrayDeque<>();
  void push(int x) {
    q.add(x);
    for (int i = 0; i < q.size() - 1; i++) q.add(q.poll());
  }
  int pop() { return q.poll(); }
  int top() { return q.peek(); }
}`,
    python: `class QueueStack:
    def __init__(self): self.q = deque()
    def push(self, x):
        self.q.append(x)
        for _ in range(len(self.q) - 1): self.q.append(self.q.popleft())
    def pop(self): return self.q.popleft()`,
  },
  "a2z-s9-implement-queue-using-stacks": {
    cpp: `struct StackQueue {
  stack<int> in, out;
  void push(int x) { in.push(x); }
  int pop() {
    if (out.empty()) while (!in.empty()) { out.push(in.top()); in.pop(); }
    int v = out.top(); out.pop(); return v;
  }
};`,
    java: `class StackQueue {
  Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
  void push(int x) { in.push(x); }
  int pop() {
    if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
    return out.pop();
  }
}`,
    python: `class StackQueue:
    def __init__(self): self.inp, self.out = [], []
    def push(self, x): self.inp.append(x)
    def pop(self):
        if not self.out:
            while self.inp: self.out.append(self.inp.pop())
        return self.out.pop()`,
  },
  "a2z-s9-implement-stack-using-linked-list": {
    cpp: `struct LLStack {
  ListNode* head = nullptr;
  void push(int x) { head = new ListNode(x, head); }
  int pop() { int v = head->val; head = head->next; return v; }
  int top() { return head->val; }
};`,
    java: `class LLStack {
  ListNode head = null;
  void push(int x) { head = new ListNode(x, head); }
  int pop() { int v = head.val; head = head.next; return v; }
  int top() { return head.val; }
}`,
    python: `class LLStack:
    def __init__(self): self.head = None
    def push(self, x): self.head = ListNode(x, self.head)
    def pop(self): v = self.head.val; self.head = self.head.next; return v`,
  },
  "a2z-s9-implement-queue-using-linked-list": {
    cpp: `struct LLQueue {
  ListNode *head = nullptr, *tail = nullptr;
  void push(int x) {
    ListNode* n = new ListNode(x);
    if (!tail) head = tail = n; else { tail->next = n; tail = n; }
  }
  int pop() { int v = head->val; head = head->next; if (!head) tail = nullptr; return v; }
};`,
    java: `class LLQueue {
  ListNode head = null, tail = null;
  void push(int x) {
    ListNode n = new ListNode(x);
    if (tail == null) head = tail = n; else { tail.next = n; tail = n; }
  }
  int pop() { int v = head.val; head = head.next; if (head == null) tail = null; return v; }
}`,
    python: `class LLQueue:
    def __init__(self): self.head = self.tail = None
    def push(self, x):
        n = ListNode(x)
        if not self.tail: self.head = self.tail = n
        else: self.tail.next = n; self.tail = n
    def pop(self):
        v = self.head.val; self.head = self.head.next
        if not self.head: self.tail = None
        return v`,
  },
  "a2z-s9-implement-min-stack": {
    cpp: `struct MinStack {
  stack<pair<int, int>> st;
  void push(int x) { st.push({x, st.empty() ? x : min(x, st.top().second)}); }
  void pop() { st.pop(); }
  int top() { return st.top().first; }
  int getMin() { return st.top().second; }
};`,
    java: `class MinStack {
  Deque<int[]> st = new ArrayDeque<>();
  void push(int x) { st.push(new int[]{x, st.isEmpty() ? x : Math.min(x, st.peek()[1])}); }
  void pop() { st.pop(); }
  int top() { return st.peek()[0]; }
  int getMin() { return st.peek()[1]; }
}`,
    python: `class MinStack:
    def __init__(self): self.st = []
    def push(self, x): self.st.append((x, x if not self.st else min(x, self.st[-1][1])))
    def pop(self): self.st.pop()
    def top(self): return self.st[-1][0]
    def get_min(self): return self.st[-1][1]`,
  },
  "a2z-s9-infix-to-postfix-conversion": {
    cpp: `int prec(char c) { return c=='^' ? 3 : (c=='*'||c=='/') ? 2 : (c=='+'||c=='-') ? 1 : -1; }
string infixToPostfix(string s) {
  stack<char> st; string out;
  for (char c : s) {
    if (isalnum(c)) out += c;
    else if (c == '(') st.push(c);
    else if (c == ')') { while (!st.empty() && st.top() != '(') { out += st.top(); st.pop(); } st.pop(); }
    else { while (!st.empty() && prec(st.top()) >= prec(c)) { out += st.top(); st.pop(); } st.push(c); }
  }
  while (!st.empty()) { out += st.top(); st.pop(); }
  return out;
}`,
    java: `int prec(char c) { return c=='^' ? 3 : (c=='*'||c=='/') ? 2 : (c=='+'||c=='-') ? 1 : -1; }
String infixToPostfix(String s) {
  Deque<Character> st = new ArrayDeque<>(); StringBuilder out = new StringBuilder();
  for (char c : s.toCharArray()) {
    if (Character.isLetterOrDigit(c)) out.append(c);
    else if (c == '(') st.push(c);
    else if (c == ')') { while (!st.isEmpty() && st.peek() != '(') out.append(st.pop()); st.pop(); }
    else { while (!st.isEmpty() && prec(st.peek()) >= prec(c)) out.append(st.pop()); st.push(c); }
  }
  while (!st.isEmpty()) out.append(st.pop());
  return out.toString();
}`,
    python: `def infix_to_postfix(s):
    prec = {'^': 3, '*': 2, '/': 2, '+': 1, '-': 1}
    st, out = [], []
    for c in s:
        if c.isalnum(): out.append(c)
        elif c == '(': st.append(c)
        elif c == ')':
            while st and st[-1] != '(': out.append(st.pop())
            st.pop()
        else:
            while st and prec.get(st[-1], 0) >= prec.get(c, 0): out.append(st.pop())
            st.append(c)
    return "".join(out + st[::-1])`,
  },
  "a2z-s9-prefix-to-infix-conversion": {
    cpp: `string prefixToInfix(string s) {
  stack<string> st;
  for (int i = s.size() - 1; i >= 0; i--) {
    if (isalnum(s[i])) st.push(string(1, s[i]));
    else { string a = st.top(); st.pop(); string b = st.top(); st.pop(); st.push("(" + a + s[i] + b + ")"); }
  }
  return st.top();
}`,
    java: `String prefixToInfix(String s) {
  Deque<String> st = new ArrayDeque<>();
  for (int i = s.length() - 1; i >= 0; i--) {
    char c = s.charAt(i);
    if (Character.isLetterOrDigit(c)) st.push("" + c);
    else { String a = st.pop(), b = st.pop(); st.push("(" + a + c + b + ")"); }
  }
  return st.peek();
}`,
    python: `def prefix_to_infix(s):
    st = []
    for c in reversed(s):
        if c.isalnum(): st.append(c)
        else: a, b = st.pop(), st.pop(); st.append(f"({a}{c}{b})")
    return st[-1]`,
  },
  "a2z-s9-prefix-to-postfix-conversion": {
    cpp: `string prefixToPostfix(string s) {
  stack<string> st;
  for (int i = s.size() - 1; i >= 0; i--) {
    if (isalnum(s[i])) st.push(string(1, s[i]));
    else { string a = st.top(); st.pop(); string b = st.top(); st.pop(); st.push(a + b + s[i]); }
  }
  return st.top();
}`,
    java: `String prefixToPostfix(String s) {
  Deque<String> st = new ArrayDeque<>();
  for (int i = s.length() - 1; i >= 0; i--) {
    char c = s.charAt(i);
    if (Character.isLetterOrDigit(c)) st.push("" + c);
    else { String a = st.pop(), b = st.pop(); st.push(a + b + c); }
  }
  return st.peek();
}`,
    python: `def prefix_to_postfix(s):
    st = []
    for c in reversed(s):
        if c.isalnum(): st.append(c)
        else: a, b = st.pop(), st.pop(); st.append(a + b + c)
    return st[-1]`,
  },
  "a2z-s9-postfix-to-prefix-conversion": {
    cpp: `string postfixToPrefix(string s) {
  stack<string> st;
  for (char c : s) {
    if (isalnum(c)) st.push(string(1, c));
    else { string b = st.top(); st.pop(); string a = st.top(); st.pop(); st.push(c + a + b); }
  }
  return st.top();
}`,
    java: `String postfixToPrefix(String s) {
  Deque<String> st = new ArrayDeque<>();
  for (char c : s.toCharArray()) {
    if (Character.isLetterOrDigit(c)) st.push("" + c);
    else { String b = st.pop(), a = st.pop(); st.push(c + a + b); }
  }
  return st.peek();
}`,
    python: `def postfix_to_prefix(s):
    st = []
    for c in s:
        if c.isalnum(): st.append(c)
        else: b, a = st.pop(), st.pop(); st.append(c + a + b)
    return st[-1]`,
  },
  "a2z-s9-postfix-to-infix-conversion": {
    cpp: `string postfixToInfix(string s) {
  stack<string> st;
  for (char c : s) {
    if (isalnum(c)) st.push(string(1, c));
    else { string b = st.top(); st.pop(); string a = st.top(); st.pop(); st.push("(" + a + c + b + ")"); }
  }
  return st.top();
}`,
    java: `String postfixToInfix(String s) {
  Deque<String> st = new ArrayDeque<>();
  for (char c : s.toCharArray()) {
    if (Character.isLetterOrDigit(c)) st.push("" + c);
    else { String b = st.pop(), a = st.pop(); st.push("(" + a + c + b + ")"); }
  }
  return st.peek();
}`,
    python: `def postfix_to_infix(s):
    st = []
    for c in s:
        if c.isalnum(): st.append(c)
        else: b, a = st.pop(), st.pop(); st.append(f"({a}{c}{b})")
    return st[-1]`,
  },
  "a2z-s9-infix-to-prefix-conversion": {
    cpp: `string infixToPrefix(string s) {
  reverse(s.begin(), s.end());
  for (char& c : s) { if (c == '(') c = ')'; else if (c == ')') c = '('; }
  string post = infixToPostfix(s);
  reverse(post.begin(), post.end());
  return post;
}`,
    java: `String infixToPrefix(String s) {
  StringBuilder rev = new StringBuilder();
  for (int i = s.length() - 1; i >= 0; i--) {
    char c = s.charAt(i);
    rev.append(c == '(' ? ')' : c == ')' ? '(' : c);
  }
  return new StringBuilder(infixToPostfix(rev.toString())).reverse().toString();
}`,
    python: `def infix_to_prefix(s):
    swap = s[::-1].translate(str.maketrans("()", ")("))
    return infix_to_postfix(swap)[::-1]`,
  },
  "a2z-s9-next-greater-element-ii-circular": {
    cpp: `vector<int> nextGreaterCircular(vector<int>& nums) {
  int n = nums.size(); vector<int> res(n, -1); stack<int> st;
  for (int i = 2 * n - 1; i >= 0; i--) {
    int cur = nums[i % n];
    while (!st.empty() && st.top() <= cur) st.pop();
    if (i < n && !st.empty()) res[i] = st.top();
    st.push(cur);
  }
  return res;
}`,
    java: `int[] nextGreaterCircular(int[] nums) {
  int n = nums.length; int[] res = new int[n]; Arrays.fill(res, -1);
  Deque<Integer> st = new ArrayDeque<>();
  for (int i = 2 * n - 1; i >= 0; i--) {
    int cur = nums[i % n];
    while (!st.isEmpty() && st.peek() <= cur) st.pop();
    if (i < n && !st.isEmpty()) res[i] = st.peek();
    st.push(cur);
  }
  return res;
}`,
    python: `def next_greater_circular(nums):
    n, st = len(nums), []
    res = [-1] * n
    for i in range(2 * n - 1, -1, -1):
        cur = nums[i % n]
        while st and st[-1] <= cur: st.pop()
        if i < n and st: res[i] = st[-1]
        st.append(cur)
    return res`,
  },
  "a2z-s9-next-smaller-element": {
    cpp: `vector<int> nextSmaller(vector<int>& nums) {
  int n = nums.size(); vector<int> res(n, -1); stack<int> st;
  for (int i = 0; i < n; i++) {
    while (!st.empty() && st.top() >= nums[i]) st.pop();
    if (!st.empty()) res[i] = st.top();
    st.push(nums[i]);
  }
  return res;
}`,
    java: `int[] nextSmaller(int[] nums) {
  int n = nums.length; int[] res = new int[n]; Arrays.fill(res, -1);
  Deque<Integer> st = new ArrayDeque<>();
  for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && st.peek() >= nums[i]) st.pop();
    if (!st.isEmpty()) res[i] = st.peek();
    st.push(nums[i]);
  }
  return res;
}`,
    python: `def next_smaller(nums):
    st, res = [], [-1] * len(nums)
    for i, x in enumerate(nums):
        while st and st[-1] >= x: st.pop()
        if st: res[i] = st[-1]
        st.append(x)
    return res`,
  },
  "a2z-s9-number-of-nges-to-the-right": {
    cpp: `vector<int> countNGEsRight(vector<int>& arr, vector<int>& indices) {
  vector<int> ans;
  for (int idx : indices) {
    int cnt = 0;
    for (int j = idx + 1; j < (int)arr.size(); j++) if (arr[j] > arr[idx]) cnt++;
    ans.push_back(cnt);
  }
  return ans;
}`,
    java: `int[] countNGEsRight(int[] arr, int[] indices) {
  int[] ans = new int[indices.length];
  for (int k = 0; k < indices.length; k++) {
    int idx = indices[k], cnt = 0;
    for (int j = idx + 1; j < arr.length; j++) if (arr[j] > arr[idx]) cnt++;
    ans[k] = cnt;
  }
  return ans;
}`,
    python: `def count_nges_right(arr, indices):
    return [sum(1 for j in range(idx + 1, len(arr)) if arr[j] > arr[idx]) for idx in indices]`,
  },
  "a2z-s9-sum-of-subarray-minimums": {
    cpp: `int sumSubarrayMins(vector<int>& arr) {
  const long long MOD = 1e9 + 7;
  int n = arr.size(); vector<int> left(n), right(n); stack<int> st;
  for (int i = 0; i < n; i++) {
    while (!st.empty() && arr[st.top()] > arr[i]) st.pop();
    left[i] = st.empty() ? i + 1 : i - st.top(); st.push(i);
  }
  while (!st.empty()) st.pop();
  for (int i = n - 1; i >= 0; i--) {
    while (!st.empty() && arr[st.top()] >= arr[i]) st.pop();
    right[i] = st.empty() ? n - i : st.top() - i; st.push(i);
  }
  long long ans = 0;
  for (int i = 0; i < n; i++) ans = (ans + 1LL * arr[i] * left[i] * right[i]) % MOD;
  return ans;
}`,
    java: `int sumSubarrayMins(int[] arr) {
  long MOD = 1_000_000_007L;
  int n = arr.length; int[] left = new int[n], right = new int[n];
  Deque<Integer> st = new ArrayDeque<>();
  for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && arr[st.peek()] > arr[i]) st.pop();
    left[i] = st.isEmpty() ? i + 1 : i - st.peek(); st.push(i);
  }
  st.clear();
  for (int i = n - 1; i >= 0; i--) {
    while (!st.isEmpty() && arr[st.peek()] >= arr[i]) st.pop();
    right[i] = st.isEmpty() ? n - i : st.peek() - i; st.push(i);
  }
  long ans = 0;
  for (int i = 0; i < n; i++) ans = (ans + (long) arr[i] * left[i] * right[i]) % MOD;
  return (int) ans;
}`,
    python: `def sum_subarray_mins(arr):
    MOD, n = 10**9 + 7, len(arr)
    left, right, st = [0]*n, [0]*n, []
    for i, x in enumerate(arr):
        while st and arr[st[-1]] > x: st.pop()
        left[i] = i + 1 if not st else i - st[-1]; st.append(i)
    st.clear()
    for i in range(n - 1, -1, -1):
        while st and arr[st[-1]] >= arr[i]: st.pop()
        right[i] = n - i if not st else st[-1] - i; st.append(i)
    return sum(arr[i] * left[i] * right[i] for i in range(n)) % MOD`,
  },
  "a2z-s9-largest-rectangle-in-histogram": {
    cpp: `int largestRectangleArea(vector<int>& h) {
  stack<int> st; int best = 0, n = h.size();
  for (int i = 0; i <= n; i++) {
    int cur = (i == n) ? 0 : h[i];
    while (!st.empty() && h[st.top()] >= cur) {
      int height = h[st.top()]; st.pop();
      int width = st.empty() ? i : i - st.top() - 1;
      best = max(best, height * width);
    }
    st.push(i);
  }
  return best;
}`,
    java: `int largestRectangleArea(int[] h) {
  Deque<Integer> st = new ArrayDeque<>(); int best = 0, n = h.length;
  for (int i = 0; i <= n; i++) {
    int cur = (i == n) ? 0 : h[i];
    while (!st.isEmpty() && h[st.peek()] >= cur) {
      int height = h[st.pop()];
      int width = st.isEmpty() ? i : i - st.peek() - 1;
      best = Math.max(best, height * width);
    }
    st.push(i);
  }
  return best;
}`,
    python: `def largest_rectangle_area(h):
    st, best = [], 0
    for i, cur in enumerate(h + [0]):
        while st and h[st[-1]] >= cur:
            height = h[st.pop()]
            width = i if not st else i - st[-1] - 1
            best = max(best, height * width)
        st.append(i)
    return best`,
  },
  "a2z-s9-maximal-rectangle-in-binary-matrix": {
    cpp: `int maximalRectangle(vector<vector<char>>& mat) {
  if (mat.empty()) return 0;
  vector<int> heights(mat[0].size(), 0); int best = 0;
  for (auto& row : mat) {
    for (int c = 0; c < (int)row.size(); c++)
      heights[c] = row[c] == '1' ? heights[c] + 1 : 0;
    best = max(best, largestRectangleArea(heights));
  }
  return best;
}`,
    java: `int maximalRectangle(char[][] mat) {
  if (mat.length == 0) return 0;
  int[] heights = new int[mat[0].length]; int best = 0;
  for (char[] row : mat) {
    for (int c = 0; c < row.length; c++)
      heights[c] = row[c] == '1' ? heights[c] + 1 : 0;
    best = Math.max(best, largestRectangleArea(heights));
  }
  return best;
}`,
    python: `def maximal_rectangle(mat):
    if not mat: return 0
    heights, best = [0] * len(mat[0]), 0
    for row in mat:
        for c, ch in enumerate(row):
            heights[c] = heights[c] + 1 if ch == "1" else 0
        best = max(best, largest_rectangle_area(heights))
    return best`,
  },
  "a2z-s9-sliding-window-maximum": {
    cpp: `vector<int> maxSlidingWindow(vector<int>& nums, int k) {
  deque<int> dq; vector<int> out;
  for (int i = 0; i < (int)nums.size(); i++) {
    if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
    while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
    dq.push_back(i);
    if (i >= k - 1) out.push_back(nums[dq.front()]);
  }
  return out;
}`,
    java: `int[] maxSlidingWindow(int[] nums, int k) {
  Deque<Integer> dq = new ArrayDeque<>();
  int[] out = new int[nums.length - k + 1];
  for (int i = 0; i < nums.length; i++) {
    if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
    while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
    dq.addLast(i);
    if (i >= k - 1) out[i - k + 1] = nums[dq.peekFirst()];
  }
  return out;
}`,
    python: `def max_sliding_window(nums, k):
    dq, out = deque(), []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k: dq.popleft()
        while dq and nums[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if i >= k - 1: out.append(nums[dq[0]])
    return out`,
  },
  "a2z-s9-online-stock-span": {
    cpp: `struct StockSpanner {
  stack<pair<int, int>> st;
  int next(int price) {
    int span = 1;
    while (!st.empty() && st.top().first <= price) { span += st.top().second; st.pop(); }
    st.push({price, span});
    return span;
  }
};`,
    java: `class StockSpanner {
  Deque<int[]> st = new ArrayDeque<>();
  int next(int price) {
    int span = 1;
    while (!st.isEmpty() && st.peek()[0] <= price) span += st.pop()[1];
    st.push(new int[]{price, span});
    return span;
  }
}`,
    python: `class StockSpanner:
    def __init__(self): self.st = []
    def next(self, price):
        span = 1
        while self.st and self.st[-1][0] <= price: span += self.st.pop()[1]
        self.st.append((price, span))
        return span`,
  },
  "a2z-s9-the-celebrity-problem": {
    cpp: `int findCelebrity(vector<vector<int>>& knows) {
  int n = knows.size(), top = 0, down = n - 1;
  while (top < down) {
    if (knows[top][down]) top++;
    else down--;
  }
  for (int i = 0; i < n; i++) {
    if (i != top && (knows[top][i] || !knows[i][top])) return -1;
  }
  return top;
}`,
    java: `int findCelebrity(int[][] knows) {
  int n = knows.length, top = 0, down = n - 1;
  while (top < down) {
    if (knows[top][down] == 1) top++;
    else down--;
  }
  for (int i = 0; i < n; i++) {
    if (i != top && (knows[top][i] == 1 || knows[i][top] == 0)) return -1;
  }
  return top;
}`,
    python: `def find_celebrity(knows):
    n, top, down = len(knows), 0, len(knows) - 1
    while top < down:
        if knows[top][down]: top += 1
        else: down -= 1
    if any(i != top and (knows[top][i] or not knows[i][top]) for i in range(n)):
        return -1
    return top`,
  },
  "a2z-s9-lru-cache": {
    cpp: `class LRUCache {
  int cap; list<pair<int, int>> order;
  unordered_map<int, list<pair<int, int>>::iterator> mp;
public:
  LRUCache(int c): cap(c) {}
  int get(int k) {
    if (!mp.count(k)) return -1;
    order.splice(order.begin(), order, mp[k]);
    return mp[k]->second;
  }
  void put(int k, int v) {
    if (mp.count(k)) { mp[k]->second = v; order.splice(order.begin(), order, mp[k]); return; }
    if ((int)order.size() == cap) { mp.erase(order.back().first); order.pop_back(); }
    order.push_front({k, v}); mp[k] = order.begin();
  }
};`,
    java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
  private final int cap;
  LRUCache(int cap) { super(cap, 0.75f, true); this.cap = cap; }
  public int getVal(int k) { return super.getOrDefault(k, -1); }
  @Override protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
    return size() > cap;
  }
}`,
    python: `class LRUCache:
    def __init__(self, cap):
        from collections import OrderedDict
        self.cap, self.cache = cap, OrderedDict()
    def get(self, k):
        if k not in self.cache: return -1
        self.cache.move_to_end(k); return self.cache[k]
    def put(self, k, v):
        if k in self.cache: self.cache.move_to_end(k)
        self.cache[k] = v
        if len(self.cache) > self.cap: self.cache.popitem(last=False)`,
  },
  "a2z-s9-lfu-cache": {
    cpp: `class LFUCache {
  int cap, minFreq = 0;
  unordered_map<int, pair<int, int>> valFreq;
  unordered_map<int, list<int>> freqList;
  unordered_map<int, list<int>::iterator> pos;
public:
  LFUCache(int c): cap(c) {}
  void touch(int k) {
    int f = valFreq[k].second++; freqList[f].erase(pos[k]);
    if (freqList[f].empty() && minFreq == f) minFreq++;
    freqList[f + 1].push_front(k); pos[k] = freqList[f + 1].begin();
  }
};`,
    java: `class LFUCache {
  int cap, minFreq = 0;
  Map<Integer, Integer> vals = new HashMap<>(), freqs = new HashMap<>();
  Map<Integer, LinkedHashSet<Integer>> lists = new HashMap<>();
  LFUCache(int c) { cap = c; }
  void touch(int k) {
    int f = freqs.get(k); freqs.put(k, f + 1); lists.get(f).remove(k);
    if (lists.get(f).isEmpty() && minFreq == f) minFreq++;
    lists.computeIfAbsent(f + 1, x -> new LinkedHashSet<>()).add(k);
  }
}`,
    python: `class LFUCache:
    def __init__(self, cap):
        from collections import defaultdict, OrderedDict
        self.cap, self.min_f = cap, 0
        self.vals, self.freqs = {}, {}
        self.lists = defaultdict(OrderedDict)
    def touch(self, k):
        f = self.freqs[k]; self.freqs[k] = f + 1; del self.lists[f][k]
        if not self.lists[f] and self.min_f == f: self.min_f += 1
        self.lists[f + 1][k] = None`,
  },
};
