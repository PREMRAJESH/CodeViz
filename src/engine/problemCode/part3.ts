import type { RawLangSnippets } from "./types.ts";

// Steps 10-14 exact title-specific C++, Java, and Python implementations
export const PROBLEM_CODE_PART3: Record<string, RawLangSnippets> = {
  // ---- STEP 10: Sliding Window & Two Pointer ----
  "a2z-s10-longest-substring-without-repeating-chars": {
    cpp: `int lengthOfLongestSubstring(string s) {
  unordered_map<char, int> last; int l = 0, best = 0;
  for (int r = 0; r < (int)s.size(); r++) {
    if (last.count(s[r]) && last[s[r]] >= l) l = last[s[r]] + 1;
    last[s[r]] = r;
    best = max(best, r - l + 1);
  }
  return best;
}`,
    java: `int lengthOfLongestSubstring(String s) {
  Map<Character, Integer> last = new HashMap<>(); int l = 0, best = 0;
  for (int r = 0; r < s.length(); r++) {
    char c = s.charAt(r);
    if (last.containsKey(c) && last.get(c) >= l) l = last.get(c) + 1;
    last.put(c, r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    python: `def length_of_longest_substring(s):
    last, l, best = {}, 0, 0
    for r, c in enumerate(s):
        if c in last and last[c] >= l: l = last[c] + 1
        last[c] = r
        best = max(best, r - l + 1)
    return best`,
  },
  "a2z-s10-max-consecutive-ones-iii": {
    cpp: `int longestOnes(vector<int>& nums, int k) {
  int l = 0, zeros = 0, best = 0;
  for (int r = 0; r < (int)nums.size(); r++) {
    if (nums[r] == 0) zeros++;
    while (zeros > k) if (nums[l++] == 0) zeros--;
    best = max(best, r - l + 1);
  }
  return best;
}`,
    java: `int longestOnes(int[] nums, int k) {
  int l = 0, zeros = 0, best = 0;
  for (int r = 0; r < nums.length; r++) {
    if (nums[r] == 0) zeros++;
    while (zeros > k) if (nums[l++] == 0) zeros--;
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    python: `def longest_ones(nums, k):
    l = zeros = best = 0
    for r, x in enumerate(nums):
        if x == 0: zeros += 1
        while zeros > k:
            if nums[l] == 0: zeros -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
  },
  "a2z-s10-fruit-into-baskets": {
    cpp: `int totalFruit(vector<int>& fruits) {
  unordered_map<int, int> cnt; int l = 0, best = 0;
  for (int r = 0; r < (int)fruits.size(); r++) {
    cnt[fruits[r]]++;
    while (cnt.size() > 2) {
      if (--cnt[fruits[l]] == 0) cnt.erase(fruits[l]);
      l++;
    }
    best = max(best, r - l + 1);
  }
  return best;
}`,
    java: `int totalFruit(int[] fruits) {
  Map<Integer, Integer> cnt = new HashMap<>(); int l = 0, best = 0;
  for (int r = 0; r < fruits.length; r++) {
    cnt.put(fruits[r], cnt.getOrDefault(fruits[r], 0) + 1);
    while (cnt.size() > 2) {
      int f = fruits[l++];
      if (cnt.put(f, cnt.get(f) - 1) == 1) cnt.remove(f);
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    python: `def total_fruit(fruits):
    cnt, l, best = {}, 0, 0
    for r, f in enumerate(fruits):
        cnt[f] = cnt.get(f, 0) + 1
        while len(cnt) > 2:
            cnt[fruits[l]] -= 1
            if cnt[fruits[l]] == 0: del cnt[fruits[l]]
            l += 1
        best = max(best, r - l + 1)
    return best`,
  },
  "a2z-s10-longest-repeating-character-replacement": {
    cpp: `int characterReplacement(string s, int k) {
  int cnt[26] = {0}, l = 0, maxF = 0, best = 0;
  for (int r = 0; r < (int)s.size(); r++) {
    maxF = max(maxF, ++cnt[s[r] - 'A']);
    while (r - l + 1 - maxF > k) cnt[s[l++] - 'A']--;
    best = max(best, r - l + 1);
  }
  return best;
}`,
    java: `int characterReplacement(String s, int k) {
  int[] cnt = new int[26]; int l = 0, maxF = 0, best = 0;
  for (int r = 0; r < s.length(); r++) {
    maxF = Math.max(maxF, ++cnt[s.charAt(r) - 'A']);
    while (r - l + 1 - maxF > k) cnt[s.charAt(l++) - 'A']--;
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    python: `def character_replacement(s, k):
    cnt, l, max_f, best = {}, 0, 0, 0
    for r, c in enumerate(s):
        cnt[c] = cnt.get(c, 0) + 1
        max_f = max(max_f, cnt[c])
        while r - l + 1 - max_f > k:
            cnt[s[l]] -= 1; l += 1
        best = max(best, r - l + 1)
    return best`,
  },
  "a2z-s10-binary-subarrays-with-sum": {
    cpp: `int atMostBinarySum(vector<int>& nums, int goal) {
  if (goal < 0) return 0;
  int l = 0, sum = 0, res = 0;
  for (int r = 0; r < (int)nums.size(); r++) {
    sum += nums[r];
    while (sum > goal) sum -= nums[l++];
    res += r - l + 1;
  }
  return res;
}
int numSubarraysWithSum(vector<int>& nums, int goal) {
  return atMostBinarySum(nums, goal) - atMostBinarySum(nums, goal - 1);
}`,
    java: `int atMostBinarySum(int[] nums, int goal) {
  if (goal < 0) return 0;
  int l = 0, sum = 0, res = 0;
  for (int r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum > goal) sum -= nums[l++];
    res += r - l + 1;
  }
  return res;
}
int numSubarraysWithSum(int[] nums, int goal) {
  return atMostBinarySum(nums, goal) - atMostBinarySum(nums, goal - 1);
}`,
    python: `def num_subarrays_with_sum(nums, goal):
    def at_most(g):
        if g < 0: return 0
        l = s = res = 0
        for r, x in enumerate(nums):
            s += x
            while s > g: s -= nums[l]; l += 1
            res += r - l + 1
        return res
    return at_most(goal) - at_most(goal - 1)`,
  },
  "a2z-s10-count-number-of-nice-subarrays": {
    cpp: `int atMostOdd(vector<int>& nums, int k) {
  int l = 0, odd = 0, res = 0;
  for (int r = 0; r < (int)nums.size(); r++) {
    odd += nums[r] % 2;
    while (odd > k) odd -= nums[l++] % 2;
    res += r - l + 1;
  }
  return res;
}
int numberOfSubarrays(vector<int>& nums, int k) {
  return atMostOdd(nums, k) - atMostOdd(nums, k - 1);
}`,
    java: `int atMostOdd(int[] nums, int k) {
  int l = 0, odd = 0, res = 0;
  for (int r = 0; r < nums.length; r++) {
    odd += nums[r] % 2;
    while (odd > k) odd -= nums[l++] % 2;
    res += r - l + 1;
  }
  return res;
}
int numberOfSubarrays(int[] nums, int k) {
  return atMostOdd(nums, k) - atMostOdd(nums, k - 1);
}`,
    python: `def number_of_nice_subarrays(nums, k):
    def at_most(limit):
        if limit < 0: return 0
        l = odd = res = 0
        for r, x in enumerate(nums):
            odd += x % 2
            while odd > limit: odd -= nums[l] % 2; l += 1
            res += r - l + 1
        return res
    return at_most(k) - at_most(k - 1)`,
  },
  "a2z-s10-substrings-containing-all-three-chars": {
    cpp: `int numberOfSubstrings(string s) {
  int last[3] = {-1, -1, -1}, total = 0;
  for (int i = 0; i < (int)s.size(); i++) {
    last[s[i] - 'a'] = i;
    total += 1 + min({last[0], last[1], last[2]});
  }
  return total;
}`,
    java: `int numberOfSubstrings(String s) {
  int[] last = {-1, -1, -1}; int total = 0;
  for (int i = 0; i < s.length(); i++) {
    last[s.charAt(i) - 'a'] = i;
    total += 1 + Math.min(last[0], Math.min(last[1], last[2]));
  }
  return total;
}`,
    python: `def number_of_substrings(s):
    last, total = [-1, -1, -1], 0
    for i, c in enumerate(s):
        last[ord(c) - 97] = i
        total += 1 + min(last)
    return total`,
  },
  "a2z-s10-maximum-points-from-cards": {
    cpp: `int maxScoreCards(vector<int>& cardPoints, int k) {
  int n = cardPoints.size(), left = 0;
  for (int i = 0; i < k; i++) left += cardPoints[i];
  int best = left, right = 0;
  for (int i = 0; i < k; i++) {
    left -= cardPoints[k - 1 - i];
    right += cardPoints[n - 1 - i];
    best = max(best, left + right);
  }
  return best;
}`,
    java: `int maxScoreCards(int[] cardPoints, int k) {
  int n = cardPoints.length, left = 0;
  for (int i = 0; i < k; i++) left += cardPoints[i];
  int best = left, right = 0;
  for (int i = 0; i < k; i++) {
    left -= cardPoints[k - 1 - i];
    right += cardPoints[n - 1 - i];
    best = Math.max(best, left + right);
  }
  return best;
}`,
    python: `def max_score_cards(card_points, k):
    left = sum(card_points[:k])
    best, right = left, 0
    for i in range(k):
        left -= card_points[k - 1 - i]
        right += card_points[-1 - i]
        best = max(best, left + right)
    return best`,
  },
  "a2z-s10-longest-substring-at-most-k-distinct-chars": {
    cpp: `int lengthOfLongestSubstringKDistinct(string s, int k) {
  unordered_map<char, int> cnt; int l = 0, best = 0;
  for (int r = 0; r < (int)s.size(); r++) {
    cnt[s[r]]++;
    while ((int)cnt.size() > k) {
      if (--cnt[s[l]] == 0) cnt.erase(s[l]);
      l++;
    }
    best = max(best, r - l + 1);
  }
  return best;
}`,
    java: `int lengthOfLongestSubstringKDistinct(String s, int k) {
  Map<Character, Integer> cnt = new HashMap<>(); int l = 0, best = 0;
  for (int r = 0; r < s.length(); r++) {
    char c = s.charAt(r); cnt.put(c, cnt.getOrDefault(c, 0) + 1);
    while (cnt.size() > k) {
      char lc = s.charAt(l++);
      if (cnt.put(lc, cnt.get(lc) - 1) == 1) cnt.remove(lc);
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    python: `def longest_k_distinct(s, k):
    cnt, l, best = {}, 0, 0
    for r, c in enumerate(s):
        cnt[c] = cnt.get(c, 0) + 1
        while len(cnt) > k:
            cnt[s[l]] -= 1
            if cnt[s[l]] == 0: del cnt[s[l]]
            l += 1
        best = max(best, r - l + 1)
    return best`,
  },
  "a2z-s10-subarrays-with-k-different-integers": {
    cpp: `int atMostKDistinct(vector<int>& nums, int k) {
  unordered_map<int, int> cnt; int l = 0, res = 0;
  for (int r = 0; r < (int)nums.size(); r++) {
    cnt[nums[r]]++;
    while ((int)cnt.size() > k) {
      if (--cnt[nums[l]] == 0) cnt.erase(nums[l]);
      l++;
    }
    res += r - l + 1;
  }
  return res;
}
int subarraysWithKDistinct(vector<int>& nums, int k) {
  return atMostKDistinct(nums, k) - atMostKDistinct(nums, k - 1);
}`,
    java: `int atMostKDistinct(int[] nums, int k) {
  Map<Integer, Integer> cnt = new HashMap<>(); int l = 0, res = 0;
  for (int r = 0; r < nums.length; r++) {
    cnt.put(nums[r], cnt.getOrDefault(nums[r], 0) + 1);
    while (cnt.size() > k) {
      int v = nums[l++];
      if (cnt.put(v, cnt.get(v) - 1) == 1) cnt.remove(v);
    }
    res += r - l + 1;
  }
  return res;
}
int subarraysWithKDistinct(int[] nums, int k) {
  return atMostKDistinct(nums, k) - atMostKDistinct(nums, k - 1);
}`,
    python: `def subarrays_with_k_distinct(nums, k):
    def at_most(limit):
        cnt, l, res = {}, 0, 0
        for r, x in enumerate(nums):
            cnt[x] = cnt.get(x, 0) + 1
            while len(cnt) > limit:
                cnt[nums[l]] -= 1
                if cnt[nums[l]] == 0: del cnt[nums[l]]
                l += 1
            res += r - l + 1
        return res
    return at_most(k) - at_most(k - 1)`,
  },
  "a2z-s10-minimum-window-substring": {
    cpp: `string minWindow(string s, string t) {
  unordered_map<char, int> need;
  for (char c : t) need[c]++;
  int l = 0, missing = t.size(), bestL = 0, bestLen = INT_MAX;
  for (int r = 0; r < (int)s.size(); r++) {
    if (need[s[r]]-- > 0) missing--;
    while (missing == 0) {
      if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
      if (++need[s[l++]] > 0) missing++;
    }
  }
  return bestLen == INT_MAX ? "" : s.substr(bestL, bestLen);
}`,
    java: `String minWindow(String s, String t) {
  int[] need = new int[128];
  for (char c : t.toCharArray()) need[c]++;
  int l = 0, missing = t.length(), bestL = 0, bestLen = Integer.MAX_VALUE;
  for (int r = 0; r < s.length(); r++) {
    if (need[s.charAt(r)]-- > 0) missing--;
    while (missing == 0) {
      if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
      if (++need[s.charAt(l++)] > 0) missing++;
    }
  }
  return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
}`,
    python: `def min_window(s, t):
    need = {}
    for c in t: need[c] = need.get(c, 0) + 1
    l, missing, best = 0, len(t), (float("inf"), 0)
    for r, c in enumerate(s):
        if need.get(c, 0) > 0: missing -= 1
        need[c] = need.get(c, 0) - 1
        while missing == 0:
            if r - l + 1 < best[0]: best = (r - l + 1, l)
            need[s[l]] += 1
            if need[s[l]] > 0: missing += 1
            l += 1
    return "" if best[0] == float("inf") else s[best[1]:best[1] + best[0]]`,
  },
  "a2z-s10-minimum-window-subsequence": {
    cpp: `string minWindowSubseq(string s, string t) {
  int n = s.size(), m = t.size(), bestL = 0, bestLen = INT_MAX;
  for (int i = 0; i < n; i++) {
    int j = 0, k = i;
    while (k < n && j < m) { if (s[k] == t[j]) j++; k++; }
    if (j == m && k - i < bestLen) { bestLen = k - i; bestL = i; }
  }
  return bestLen == INT_MAX ? "" : s.substr(bestL, bestLen);
}`,
    java: `String minWindowSubseq(String s, String t) {
  int n = s.length(), m = t.length(), bestL = 0, bestLen = Integer.MAX_VALUE;
  for (int i = 0; i < n; i++) {
    int j = 0, k = i;
    while (k < n && j < m) { if (s.charAt(k) == t.charAt(j)) j++; k++; }
    if (j == m && k - i < bestLen) { bestLen = k - i; bestL = i; }
  }
  return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
}`,
    python: `def min_window_subseq(s, t):
    n, m, best = len(s), len(t), ""
    for i in range(n):
        j = 0
        for k in range(i, n):
            if s[k] == t[j]: j += 1
            if j == m:
                cand = s[i:k + 1]
                if not best or len(cand) < len(best): best = cand
                break
    return best`,
  },

  // ---- STEP 11: Heaps ----
  "a2z-s11-introduction-to-heaps-priority-queues": {
    cpp: `vector<int> heapOps(vector<int>& nums) {
  priority_queue<int> maxPQ;
  for (int x : nums) maxPQ.push(x);
  vector<int> sorted;
  while (!maxPQ.empty()) { sorted.push_back(maxPQ.top()); maxPQ.pop(); }
  return sorted;
}`,
    java: `List<Integer> heapOps(int[] nums) {
  PriorityQueue<Integer> maxPQ = new PriorityQueue<>(Collections.reverseOrder());
  for (int x : nums) maxPQ.add(x);
  List<Integer> sorted = new ArrayList<>();
  while (!maxPQ.isEmpty()) sorted.add(maxPQ.poll());
  return sorted;
}`,
    python: `def heap_ops(nums):
    import heapq
    pq = []
    for x in nums: heapq.heappush(pq, -x)
    return [-heapq.heappop(pq) for _ in range(len(pq))]`,
  },
  "a2z-s11-check-if-array-represents-a-min-heap": {
    cpp: `bool isMinHeap(vector<int>& arr) {
  int n = arr.size();
  for (int i = 0; i <= (n - 2) / 2; i++) {
    int l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[i] > arr[l]) return false;
    if (r < n && arr[i] > arr[r]) return false;
  }
  return true;
}`,
    java: `boolean isMinHeap(int[] arr) {
  int n = arr.length;
  for (int i = 0; i <= (n - 2) / 2; i++) {
    int l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[i] > arr[l]) return false;
    if (r < n && arr[i] > arr[r]) return false;
  }
  return true;
}`,
    python: `def is_min_heap(arr):
    n = len(arr)
    for i in range(n // 2):
        l, r = 2 * i + 1, 2 * i + 2
        if l < n and arr[i] > arr[l]: return False
        if r < n and arr[i] > arr[r]: return False
    return True`,
  },
  "a2z-s11-convert-min-heap-to-max-heap": {
    cpp: `void convertMinToMaxHeap(vector<int>& arr) {
  int n = arr.size();
  for (int i = n / 2 - 1; i >= 0; i--) maxHeapify(arr, n, i);
}`,
    java: `void convertMinToMaxHeap(int[] arr) {
  int n = arr.length;
  for (int i = n / 2 - 1; i >= 0; i--) maxHeapify(arr, n, i);
}`,
    python: `def convert_min_to_max_heap(arr):
    def sift(i):
        n = len(arr)
        while True:
            lg, l, r = i, 2*i + 1, 2*i + 2
            if l < n and arr[l] > arr[lg]: lg = l
            if r < n and arr[r] > arr[lg]: lg = r
            if lg == i: break
            arr[i], arr[lg] = arr[lg], arr[i]; i = lg
    for i in range(len(arr) // 2 - 1, -1, -1): sift(i)
    return arr`,
  },
  "a2z-s11-kth-largest-element-in-an-array": {
    cpp: `int findKthLargest(vector<int>& nums, int k) {
  priority_queue<int, vector<int>, greater<int>> minPQ;
  for (int x : nums) {
    minPQ.push(x);
    if ((int)minPQ.size() > k) minPQ.pop();
  }
  return minPQ.top();
}`,
    java: `int findKthLargest(int[] nums, int k) {
  PriorityQueue<Integer> minPQ = new PriorityQueue<>();
  for (int x : nums) {
    minPQ.add(x);
    if (minPQ.size() > k) minPQ.poll();
  }
  return minPQ.peek();
}`,
    python: `def find_kth_largest(nums, k):
    import heapq
    return heapq.nlargest(k, nums)[-1]`,
  },
  "a2z-s11-sort-k-sorted-array": {
    cpp: `vector<int> sortKSorted(vector<int>& arr, int k) {
  priority_queue<int, vector<int>, greater<int>> pq;
  vector<int> out;
  for (int x : arr) {
    pq.push(x);
    if ((int)pq.size() > k) { out.push_back(pq.top()); pq.pop(); }
  }
  while (!pq.empty()) { out.push_back(pq.top()); pq.pop(); }
  return out;
}`,
    java: `List<Integer> sortKSorted(int[] arr, int k) {
  PriorityQueue<Integer> pq = new PriorityQueue<>();
  List<Integer> out = new ArrayList<>();
  for (int x : arr) {
    pq.add(x);
    if (pq.size() > k) out.add(pq.poll());
  }
  while (!pq.isEmpty()) out.add(pq.poll());
  return out;
}`,
    python: `def sort_k_sorted(arr, k):
    import heapq
    pq, out = [], []
    for x in arr:
        heapq.heappush(pq, x)
        if len(pq) > k: out.append(heapq.heappop(pq))
    while pq: out.append(heapq.heappop(pq))
    return out`,
  },
  "a2z-s11-kth-smallest-element-in-an-array": {
    cpp: `int findKthSmallest(vector<int>& nums, int k) {
  priority_queue<int> maxPQ;
  for (int x : nums) {
    maxPQ.push(x);
    if ((int)maxPQ.size() > k) maxPQ.pop();
  }
  return maxPQ.top();
}`,
    java: `int findKthSmallest(int[] nums, int k) {
  PriorityQueue<Integer> maxPQ = new PriorityQueue<>(Collections.reverseOrder());
  for (int x : nums) {
    maxPQ.add(x);
    if (maxPQ.size() > k) maxPQ.poll();
  }
  return maxPQ.peek();
}`,
    python: `def find_kth_smallest(nums, k):
    import heapq
    return heapq.nsmallest(k, nums)[-1]`,
  },
  "a2z-s11-merge-k-sorted-lists-arrays": {
    cpp: `vector<int> mergeKSortedArrays(vector<vector<int>>& lists) {
  using T = tuple<int, int, int>;
  priority_queue<T, vector<T>, greater<T>> pq;
  for (int r = 0; r < (int)lists.size(); r++)
    if (!lists[r].empty()) pq.push({lists[r][0], r, 0});
  vector<int> out;
  while (!pq.empty()) {
    auto [val, r, c] = pq.top(); pq.pop(); out.push_back(val);
    if (c + 1 < (int)lists[r].size()) pq.push({lists[r][c + 1], r, c + 1});
  }
  return out;
}`,
    java: `List<Integer> mergeKSortedArrays(List<List<Integer>> lists) {
  PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
  for (int r = 0; r < lists.size(); r++)
    if (!lists.get(r).isEmpty()) pq.add(new int[]{lists.get(r).get(0), r, 0});
  List<Integer> out = new ArrayList<>();
  while (!pq.isEmpty()) {
    int[] cur = pq.poll(); out.add(cur[0]);
    if (cur[2] + 1 < lists.get(cur[1]).size())
      pq.add(new int[]{lists.get(cur[1]).get(cur[2] + 1), cur[1], cur[2] + 1});
  }
  return out;
}`,
    python: `def merge_k_sorted_arrays(lists):
    import heapq
    pq = [(row[0], r, 0) for r, row in enumerate(lists) if row]
    heapq.heapify(pq); out = []
    while pq:
        val, r, c = heapq.heappop(pq); out.append(val)
        if c + 1 < len(lists[r]): heapq.heappush(pq, (lists[r][c + 1], r, c + 1))
    return out`,
  },
  "a2z-s11-replace-elements-by-rank": {
    cpp: `vector<int> replaceWithRank(vector<int>& arr) {
  vector<int> sorted = arr;
  sort(sorted.begin(), sorted.end());
  unordered_map<int, int> rank; int r = 1;
  for (int x : sorted) if (!rank.count(x)) rank[x] = r++;
  vector<int> out;
  for (int x : arr) out.push_back(rank[x]);
  return out;
}`,
    java: `int[] replaceWithRank(int[] arr) {
  int[] sorted = arr.clone(); Arrays.sort(sorted);
  Map<Integer, Integer> rank = new HashMap<>(); int r = 1;
  for (int x : sorted) rank.putIfAbsent(x, r++);
  int[] out = new int[arr.length];
  for (int i = 0; i < arr.length; i++) out[i] = rank.get(arr[i]);
  return out;
}`,
    python: `def replace_with_rank(arr):
    rank = {x: i + 1 for i, x in enumerate(sorted(set(arr)))}
    return [rank[x] for x in arr]`,
  },
  "a2z-s11-task-scheduler": {
    cpp: `int leastInterval(vector<char>& tasks, int n) {
  int freq[26] = {0}, maxF = 0, maxCnt = 0;
  for (char c : tasks) maxF = max(maxF, ++freq[c - 'A']);
  for (int f : freq) if (f == maxF) maxCnt++;
  return max((int)tasks.size(), (maxF - 1) * (n + 1) + maxCnt);
}`,
    java: `int leastInterval(char[] tasks, int n) {
  int[] freq = new int[26]; int maxF = 0, maxCnt = 0;
  for (char c : tasks) maxF = Math.max(maxF, ++freq[c - 'A']);
  for (int f : freq) if (f == maxF) maxCnt++;
  return Math.max(tasks.length, (maxF - 1) * (n + 1) + maxCnt);
}`,
    python: `def least_interval(tasks, n):
    from collections import Counter
    freq = Counter(tasks)
    max_f = max(freq.values())
    max_cnt = sum(1 for v in freq.values() if v == max_f)
    return max(len(tasks), (max_f - 1) * (n + 1) + max_cnt)`,
  },
  "a2z-s11-hand-of-straights": {
    cpp: `bool isNStraightHand(vector<int>& hand, int groupSize) {
  if (hand.size() % groupSize != 0) return false;
  map<int, int> cnt;
  for (int x : hand) cnt[x]++;
  for (auto& [val, f] : cnt) {
    if (f == 0) continue;
    for (int d = 0; d < groupSize; d++) {
      if (cnt[val + d] < f) return false;
      cnt[val + d] -= f;
    }
  }
  return true;
}`,
    java: `boolean isNStraightHand(int[] hand, int groupSize) {
  if (hand.length % groupSize != 0) return false;
  TreeMap<Integer, Integer> cnt = new TreeMap<>();
  for (int x : hand) cnt.put(x, cnt.getOrDefault(x, 0) + 1);
  for (int val : cnt.keySet()) {
    int f = cnt.get(val);
    if (f == 0) continue;
    for (int d = 0; d < groupSize; d++) {
      if (cnt.getOrDefault(val + d, 0) < f) return false;
      cnt.put(val + d, cnt.get(val + d) - f);
    }
  }
  return true;
}`,
    python: `def is_n_straight_hand(hand, group_size):
    from collections import Counter
    if len(hand) % group_size: return False
    cnt = Counter(hand)
    for val in sorted(cnt):
        f = cnt[val]
        if f == 0: continue
        for d in range(group_size):
            if cnt[val + d] < f: return False
            cnt[val + d] -= f
    return True`,
  },
  "a2z-s11-top-k-frequent-elements": {
    cpp: `vector<int> topKFrequent(vector<int>& nums, int k) {
  unordered_map<int, int> freq;
  for (int x : nums) freq[x]++;
  priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
  for (auto& [x, f] : freq) { pq.push({f, x}); if ((int)pq.size() > k) pq.pop(); }
  vector<int> out;
  while (!pq.empty()) { out.push_back(pq.top().second); pq.pop(); }
  return out;
}`,
    java: `int[] topKFrequent(int[] nums, int k) {
  Map<Integer, Integer> freq = new HashMap<>();
  for (int x : nums) freq.put(x, freq.getOrDefault(x, 0) + 1);
  PriorityQueue<Integer> pq = new PriorityQueue<>((a, b) -> freq.get(a) - freq.get(b));
  for (int x : freq.keySet()) { pq.add(x); if (pq.size() > k) pq.poll(); }
  return pq.stream().mapToInt(i -> i).toArray();
}`,
    python: `def top_k_frequent(nums, k):
    from collections import Counter
    return [x for x, _ in Counter(nums).most_common(k)]`,
  },
  "a2z-s11-find-median-from-data-stream": {
    cpp: `class MedianFinder {
  priority_queue<int> low;
  priority_queue<int, vector<int>, greater<int>> high;
public:
  void addNum(int num) {
    low.push(num); high.push(low.top()); low.pop();
    if (high.size() > low.size()) { low.push(high.top()); high.pop(); }
  }
  double findMedian() {
    return low.size() > high.size() ? low.top() : (low.top() + high.top()) / 2.0;
  }
};`,
    java: `class MedianFinder {
  PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
  PriorityQueue<Integer> high = new PriorityQueue<>();
  void addNum(int num) {
    low.add(num); high.add(low.poll());
    if (high.size() > low.size()) low.add(high.poll());
  }
  double findMedian() {
    return low.size() > high.size() ? low.peek() : (low.peek() + high.peek()) / 2.0;
  }
}`,
    python: `class MedianFinder:
    def __init__(self): self.low, self.high = [], []
    def add_num(self, num):
        import heapq
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))
    def find_median(self):
        return -self.low[0] if len(self.low) > len(self.high) else (-self.low[0] + self.high[0]) / 2`,
  },
  "a2z-s11-kth-largest-element-in-a-stream": {
    cpp: `class KthLargest {
  int k; priority_queue<int, vector<int>, greater<int>> pq;
public:
  KthLargest(int k, vector<int>& nums): k(k) { for (int x : nums) add(x); }
  int add(int val) {
    pq.push(val);
    if ((int)pq.size() > k) pq.pop();
    return pq.top();
  }
};`,
    java: `class KthLargest {
  int k; PriorityQueue<Integer> pq = new PriorityQueue<>();
  KthLargest(int k, int[] nums) { this.k = k; for (int x : nums) add(x); }
  int add(int val) {
    pq.add(val);
    if (pq.size() > k) pq.poll();
    return pq.peek();
  }
}`,
    python: `class KthLargest:
    def __init__(self, k, nums):
        import heapq
        self.k, self.pq = k, []
        for x in nums: self.add(x)
    def add(self, val):
        import heapq
        heapq.heappush(self.pq, val)
        if len(self.pq) > self.k: heapq.heappop(self.pq)
        return self.pq[0]`,
  },
  "a2z-s11-design-twitter": {
    cpp: `class Twitter {
  int time = 0;
  unordered_map<int, vector<pair<int, int>>> tweets;
  unordered_map<int, unordered_set<int>> follows;
public:
  void postTweet(int user, int id) { tweets[user].push_back({time++, id}); }
  void follow(int a, int b) { follows[a].insert(b); }
  vector<int> getNewsFeed(int user) {
    priority_queue<pair<int, int>> pq; follows[user].insert(user);
    for (int f : follows[user]) for (auto& t : tweets[f]) pq.push(t);
    vector<int> out;
    while (!pq.empty() && out.size() < 10) { out.push_back(pq.top().second); pq.pop(); }
    return out;
  }
};`,
    java: `class Twitter {
  int time = 0;
  Map<Integer, List<int[]>> tweets = new HashMap<>();
  Map<Integer, Set<Integer>> follows = new HashMap<>();
  void postTweet(int u, int id) { tweets.computeIfAbsent(u, k -> new ArrayList<>()).add(new int[]{time++, id}); }
  void follow(int a, int b) { follows.computeIfAbsent(a, k -> new HashSet<>()).add(b); }
  List<Integer> getNewsFeed(int u) {
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> b[0] - a[0]);
    follow(u, u);
    for (int f : follows.get(u)) pq.addAll(tweets.getOrDefault(f, List.of()));
    List<Integer> out = new ArrayList<>();
    while (!pq.isEmpty() && out.size() < 10) out.add(pq.poll()[1]);
    return out;
  }
}`,
    python: `class Twitter:
    def __init__(self):
        self.time, self.tweets, self.follows = 0, {}, {}
    def post_tweet(self, u, tid):
        self.tweets.setdefault(u, []).append((self.time, tid)); self.time += 1
    def follow(self, a, b):
        self.follows.setdefault(a, set()).add(b)
    def get_news_feed(self, u):
        self.follow(u, u)
        all_t = [t for f in self.follows[u] for t in self.tweets.get(f, [])]
        return [tid for _, tid in sorted(all_t, reverse=True)[:10]]`,
  },
  "a2z-s11-connect-n-ropes-with-minimum-cost": {
    cpp: `long long minRopeCost(vector<int>& ropes) {
  priority_queue<long long, vector<long long>, greater<>> pq(ropes.begin(), ropes.end());
  long long cost = 0;
  while (pq.size() > 1) {
    long long a = pq.top(); pq.pop();
    long long b = pq.top(); pq.pop();
    cost += a + b; pq.push(a + b);
  }
  return cost;
}`,
    java: `long minRopeCost(int[] ropes) {
  PriorityQueue<Long> pq = new PriorityQueue<>();
  for (int r : ropes) pq.add((long) r);
  long cost = 0;
  while (pq.size() > 1) {
    long sum = pq.poll() + pq.poll();
    cost += sum; pq.add(sum);
  }
  return cost;
}`,
    python: `def min_rope_cost(ropes):
    import heapq
    pq = list(ropes); heapq.heapify(pq); cost = 0
    while len(pq) > 1:
        s = heapq.heappop(pq) + heapq.heappop(pq)
        cost += s; heapq.heappush(pq, s)
    return cost`,
  },
  "a2z-s11-maximum-sum-combination": {
    cpp: `vector<int> maxSumCombinations(vector<int>& a, vector<int>& b, int k) {
  sort(a.rbegin(), a.rend()); sort(b.rbegin(), b.rend());
  priority_queue<tuple<int, int, int>> pq; set<pair<int, int>> seen;
  pq.push({a[0] + b[0], 0, 0}); seen.insert({0, 0});
  vector<int> out;
  while (k-- > 0 && !pq.empty()) {
    auto [s, i, j] = pq.top(); pq.pop(); out.push_back(s);
    if (i + 1 < (int)a.size() && seen.insert({i + 1, j}).second) pq.push({a[i + 1] + b[j], i + 1, j});
    if (j + 1 < (int)b.size() && seen.insert({i, j + 1}).second) pq.push({a[i] + b[j + 1], i, j + 1});
  }
  return out;
}`,
    java: `List<Integer> maxSumCombinations(int[] a, int[] b, int k) {
  Arrays.sort(a); Arrays.sort(b); int n = a.length;
  PriorityQueue<int[]> pq = new PriorityQueue<>((x, y) -> y[0] - x[0]);
  Set<String> seen = new HashSet<>();
  pq.add(new int[]{a[n - 1] + b[n - 1], n - 1, n - 1}); seen.add((n - 1) + "," + (n - 1));
  List<Integer> out = new ArrayList<>();
  while (k-- > 0 && !pq.isEmpty()) {
    int[] cur = pq.poll(); out.add(cur[0]); int i = cur[1], j = cur[2];
    if (i > 0 && seen.add((i - 1) + "," + j)) pq.add(new int[]{a[i - 1] + b[j], i - 1, j});
    if (j > 0 && seen.add(i + "," + (j - 1))) pq.add(new int[]{a[i] + b[j - 1], i, j - 1});
  }
  return out;
}`,
    python: `def max_sum_combinations(a, b, k):
    import heapq
    a.sort(reverse=True); b.sort(reverse=True)
    pq, seen, out = [(-(a[0] + b[0]), 0, 0)], {(0, 0)}, []
    for _ in range(k):
        neg, i, j = heapq.heappop(pq); out.append(-neg)
        for ni, nj in ((i + 1, j), (i, j + 1)):
            if ni < len(a) and nj < len(b) and (ni, nj) not in seen:
                seen.add((ni, nj)); heapq.heappush(pq, (-(a[ni] + b[nj]), ni, nj))
    return out`,
  },

  // ---- STEP 12: Greedy Algorithms ----
  "a2z-s12-assign-cookies": {
    cpp: `int findContentChildren(vector<int>& g, vector<int>& s) {
  sort(g.begin(), g.end()); sort(s.begin(), s.end());
  int i = 0, j = 0;
  while (i < (int)g.size() && j < (int)s.size()) {
    if (s[j] >= g[i]) i++;
    j++;
  }
  return i;
}`,
    java: `int findContentChildren(int[] g, int[] s) {
  Arrays.sort(g); Arrays.sort(s);
  int i = 0, j = 0;
  while (i < g.length && j < s.length) {
    if (s[j] >= g[i]) i++;
    j++;
  }
  return i;
}`,
    python: `def find_content_children(g, s):
    g.sort(); s.sort(); i = j = 0
    while i < len(g) and j < len(s):
        if s[j] >= g[i]: i += 1
        j += 1
    return i`,
  },
  "a2z-s12-lemonade-change": {
    cpp: `bool lemonadeChange(vector<int>& bills) {
  int five = 0, ten = 0;
  for (int b : bills) {
    if (b == 5) five++;
    else if (b == 10) { if (five-- == 0) return false; ten++; }
    else if (ten > 0 && five > 0) { ten--; five--; }
    else if (five >= 3) five -= 3;
    else return false;
  }
  return true;
}`,
    java: `boolean lemonadeChange(int[] bills) {
  int five = 0, ten = 0;
  for (int b : bills) {
    if (b == 5) five++;
    else if (b == 10) { if (five-- == 0) return false; ten++; }
    else if (ten > 0 && five > 0) { ten--; five--; }
    else if (five >= 3) five -= 3;
    else return false;
  }
  return true;
}`,
    python: `def lemonade_change(bills):
    five = ten = 0
    for b in bills:
        if b == 5: five += 1
        elif b == 10:
            if five == 0: return False
            five -= 1; ten += 1
        elif ten > 0 and five > 0: ten -= 1; five -= 1
        elif five >= 3: five -= 3
        else: return False
    return True`,
  },
  "a2z-s12-valid-parenthesis-string-wildcard": {
    cpp: `bool checkValidString(string s) {
  int lo = 0, hi = 0;
  for (char c : s) {
    if (c == '(') { lo++; hi++; }
    else if (c == ')') { lo--; hi--; }
    else { lo--; hi++; }
    if (hi < 0) return false;
    lo = max(lo, 0);
  }
  return lo == 0;
}`,
    java: `boolean checkValidString(String s) {
  int lo = 0, hi = 0;
  for (char c : s.toCharArray()) {
    if (c == '(') { lo++; hi++; }
    else if (c == ')') { lo--; hi--; }
    else { lo--; hi++; }
    if (hi < 0) return false;
    lo = Math.max(lo, 0);
  }
  return lo == 0;
}`,
    python: `def check_valid_string(s):
    lo = hi = 0
    for c in s:
        if c == "(": lo += 1; hi += 1
        elif c == ")": lo -= 1; hi -= 1
        else: lo -= 1; hi += 1
        if hi < 0: return False
        lo = max(lo, 0)
    return lo == 0`,
  },
  "a2z-s12-fractional-knapsack": {
    cpp: `double fractionalKnapsack(int cap, vector<pair<int, int>>& items) {
  sort(items.begin(), items.end(), [](auto& a, auto& b) {
    return (double)a.first / a.second > (double)b.first / b.second;
  });
  double value = 0;
  for (auto& [val, wt] : items) {
    int take = min(cap, wt);
    value += take * (double)val / wt; cap -= take;
    if (cap == 0) break;
  }
  return value;
}`,
    java: `double fractionalKnapsack(int cap, int[][] items) {
  Arrays.sort(items, (a, b) -> Double.compare((double) b[0] / b[1], (double) a[0] / a[1]));
  double value = 0;
  for (int[] it : items) {
    int take = Math.min(cap, it[1]);
    value += take * (double) it[0] / it[1]; cap -= take;
    if (cap == 0) break;
  }
  return value;
}`,
    python: `def fractional_knapsack(cap, items):
    value = 0.0
    for val, wt in sorted(items, key=lambda x: x[0] / x[1], reverse=True):
        take = min(cap, wt)
        value += take * val / wt; cap -= take
        if cap == 0: break
    return value`,
  },
  "a2z-s12-minimum-coins-canonical-greedy": {
    cpp: `vector<int> minCoinsGreedy(int amount) {
  vector<int> coins = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1}, used;
  for (int c : coins) while (amount >= c) { amount -= c; used.push_back(c); }
  return used;
}`,
    java: `List<Integer> minCoinsGreedy(int amount) {
  int[] coins = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};
  List<Integer> used = new ArrayList<>();
  for (int c : coins) while (amount >= c) { amount -= c; used.add(c); }
  return used;
}`,
    python: `def min_coins_greedy(amount):
    used = []
    for c in (2000, 500, 200, 100, 50, 20, 10, 5, 2, 1):
        while amount >= c: amount -= c; used.append(c)
    return used`,
  },
  "a2z-s12-n-meetings-in-one-room": {
    cpp: `int maxMeetings(vector<pair<int, int>>& meetings) {
  sort(meetings.begin(), meetings.end(), [](auto& a, auto& b) { return a.second < b.second; });
  int count = 0, lastEnd = -1;
  for (auto& [s, e] : meetings) {
    if (s > lastEnd) { count++; lastEnd = e; }
  }
  return count;
}`,
    java: `int maxMeetings(int[][] meetings) {
  Arrays.sort(meetings, (a, b) -> a[1] - b[1]);
  int count = 0, lastEnd = -1;
  for (int[] m : meetings) {
    if (m[0] > lastEnd) { count++; lastEnd = m[1]; }
  }
  return count;
}`,
    python: `def max_meetings(meetings):
    count, last_end = 0, -1
    for s, e in sorted(meetings, key=lambda m: m[1]):
        if s > last_end: count += 1; last_end = e
    return count`,
  },
  "a2z-s12-jump-game": {
    cpp: `bool canJump(vector<int>& nums) {
  int reach = 0;
  for (int i = 0; i < (int)nums.size(); i++) {
    if (i > reach) return false;
    reach = max(reach, i + nums[i]);
  }
  return true;
}`,
    java: `boolean canJump(int[] nums) {
  int reach = 0;
  for (int i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}`,
    python: `def can_jump(nums):
    reach = 0
    for i, step in enumerate(nums):
        if i > reach: return False
        reach = max(reach, i + step)
    return True`,
  },
  "a2z-s12-jump-game-ii": {
    cpp: `int jumpGameII(vector<int>& nums) {
  int jumps = 0, end = 0, far = 0;
  for (int i = 0; i < (int)nums.size() - 1; i++) {
    far = max(far, i + nums[i]);
    if (i == end) { jumps++; end = far; }
  }
  return jumps;
}`,
    java: `int jumpGameII(int[] nums) {
  int jumps = 0, end = 0, far = 0;
  for (int i = 0; i < nums.length - 1; i++) {
    far = Math.max(far, i + nums[i]);
    if (i == end) { jumps++; end = far; }
  }
  return jumps;
}`,
    python: `def jump_game_ii(nums):
    jumps = end = far = 0
    for i in range(len(nums) - 1):
        far = max(far, i + nums[i])
        if i == end: jumps += 1; end = far
    return jumps`,
  },
  "a2z-s12-minimum-railway-platforms": {
    cpp: `int minPlatforms(vector<int>& arr, vector<int>& dep) {
  sort(arr.begin(), arr.end()); sort(dep.begin(), dep.end());
  int i = 0, j = 0, cur = 0, best = 0;
  while (i < (int)arr.size()) {
    if (arr[i] <= dep[j]) { cur++; best = max(best, cur); i++; }
    else { cur--; j++; }
  }
  return best;
}`,
    java: `int minPlatforms(int[] arr, int[] dep) {
  Arrays.sort(arr); Arrays.sort(dep);
  int i = 0, j = 0, cur = 0, best = 0;
  while (i < arr.length) {
    if (arr[i] <= dep[j]) { cur++; best = Math.max(best, cur); i++; }
    else { cur--; j++; }
  }
  return best;
}`,
    python: `def min_platforms(arr, dep):
    arr.sort(); dep.sort()
    i = j = cur = best = 0
    while i < len(arr):
        if arr[i] <= dep[j]: cur += 1; best = max(best, cur); i += 1
        else: cur -= 1; j += 1
    return best`,
  },
  "a2z-s12-job-sequencing-problem": {
    cpp: `pair<int, int> jobSequencing(vector<pair<int, int>>& jobs) {
  sort(jobs.begin(), jobs.end(), [](auto& a, auto& b) { return a.second > b.second; });
  int maxD = 0; for (auto& [d, p] : jobs) maxD = max(maxD, d);
  vector<bool> slot(maxD + 1, false); int count = 0, profit = 0;
  for (auto& [d, p] : jobs) {
    for (int t = d; t >= 1; t--) if (!slot[t]) { slot[t] = true; count++; profit += p; break; }
  }
  return {count, profit};
}`,
    java: `int[] jobSequencing(int[][] jobs) {
  Arrays.sort(jobs, (a, b) -> b[1] - a[1]);
  int maxD = 0; for (int[] j : jobs) maxD = Math.max(maxD, j[0]);
  boolean[] slot = new boolean[maxD + 1]; int count = 0, profit = 0;
  for (int[] j : jobs) {
    for (int t = j[0]; t >= 1; t--) if (!slot[t]) { slot[t] = true; count++; profit += j[1]; break; }
  }
  return new int[]{count, profit};
}`,
    python: `def job_sequencing(jobs):
    jobs.sort(key=lambda x: x[1], reverse=True)
    slot = [False] * (max(d for d, _ in jobs) + 1)
    count = profit = 0
    for d, p in jobs:
        for t in range(d, 0, -1):
            if not slot[t]: slot[t] = True; count += 1; profit += p; break
    return count, profit`,
  },
  "a2z-s12-candy-distribution": {
    cpp: `int candy(vector<int>& ratings) {
  int n = ratings.size(); vector<int> c(n, 1);
  for (int i = 1; i < n; i++) if (ratings[i] > ratings[i - 1]) c[i] = c[i - 1] + 1;
  for (int i = n - 2; i >= 0; i--) if (ratings[i] > ratings[i + 1]) c[i] = max(c[i], c[i + 1] + 1);
  return accumulate(c.begin(), c.end(), 0);
}`,
    java: `int candy(int[] ratings) {
  int n = ratings.length; int[] c = new int[n]; Arrays.fill(c, 1);
  for (int i = 1; i < n; i++) if (ratings[i] > ratings[i - 1]) c[i] = c[i - 1] + 1;
  for (int i = n - 2; i >= 0; i--) if (ratings[i] > ratings[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);
  return Arrays.stream(c).sum();
}`,
    python: `def candy(ratings):
    n = len(ratings); c = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]: c[i] = c[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]: c[i] = max(c[i], c[i + 1] + 1)
    return sum(c)`,
  },
  "a2z-s12-shortest-job-first-sjf": {
    cpp: `double avgWaitingTimeSJF(vector<int>& burst) {
  sort(burst.begin(), burst.end());
  long long wait = 0, elapsed = 0;
  for (int b : burst) { wait += elapsed; elapsed += b; }
  return (double)wait / burst.size();
}`,
    java: `double avgWaitingTimeSJF(int[] burst) {
  Arrays.sort(burst);
  long wait = 0, elapsed = 0;
  for (int b : burst) { wait += elapsed; elapsed += b; }
  return (double) wait / burst.length;
}`,
    python: `def avg_waiting_time_sjf(burst):
    burst.sort()
    wait = elapsed = 0
    for b in burst: wait += elapsed; elapsed += b
    return wait / len(burst)`,
  },
  "a2z-s12-lru-page-replacement": {
    cpp: `int lruPageFaults(vector<int>& pages, int cap) {
  list<int> frame; int faults = 0;
  for (int p : pages) {
    auto it = find(frame.begin(), frame.end(), p);
    if (it != frame.end()) frame.erase(it);
    else { faults++; if ((int)frame.size() == cap) frame.pop_front(); }
    frame.push_back(p);
  }
  return faults;
}`,
    java: `int lruPageFaults(int[] pages, int cap) {
  LinkedList<Integer> frame = new LinkedList<>(); int faults = 0;
  for (int p : pages) {
    if (frame.remove((Integer) p)) frame.addLast(p);
    else { faults++; if (frame.size() == cap) frame.removeFirst(); frame.addLast(p); }
  }
  return faults;
}`,
    python: `def lru_page_faults(pages, cap):
    frame, faults = [], 0
    for p in pages:
        if p in frame: frame.remove(p)
        else:
            faults += 1
            if len(frame) == cap: frame.pop(0)
        frame.append(p)
    return faults`,
  },
  "a2z-s12-insert-interval": {
    cpp: `vector<vector<int>> insertInterval(vector<vector<int>>& ivs, vector<int>& cur) {
  vector<vector<int>> out; int i = 0, n = ivs.size();
  while (i < n && ivs[i][1] < cur[0]) out.push_back(ivs[i++]);
  while (i < n && ivs[i][0] <= cur[1]) {
    cur[0] = min(cur[0], ivs[i][0]); cur[1] = max(cur[1], ivs[i][1]); i++;
  }
  out.push_back(cur);
  while (i < n) out.push_back(ivs[i++]);
  return out;
}`,
    java: `int[][] insertInterval(int[][] ivs, int[] cur) {
  List<int[]> out = new ArrayList<>(); int i = 0, n = ivs.length;
  while (i < n && ivs[i][1] < cur[0]) out.add(ivs[i++]);
  while (i < n && ivs[i][0] <= cur[1]) {
    cur[0] = Math.min(cur[0], ivs[i][0]); cur[1] = Math.max(cur[1], ivs[i][1]); i++;
  }
  out.add(cur);
  while (i < n) out.add(ivs[i++]);
  return out.toArray(new int[0][]);
}`,
    python: `def insert_interval(ivs, cur):
    out, i, n = [], 0, len(ivs)
    while i < n and ivs[i][1] < cur[0]: out.append(ivs[i]); i += 1
    while i < n and ivs[i][0] <= cur[1]:
        cur = [min(cur[0], ivs[i][0]), max(cur[1], ivs[i][1])]; i += 1
    out.append(cur)
    return out + ivs[i:]`,
  },
  "a2z-s12-merge-intervals": {
    cpp: `vector<vector<int>> mergeIntervals(vector<vector<int>>& ivs) {
  sort(ivs.begin(), ivs.end());
  vector<vector<int>> res;
  for (auto& cur : ivs) {
    if (res.empty() || res.back()[1] < cur[0]) res.push_back(cur);
    else res.back()[1] = max(res.back()[1], cur[1]);
  }
  return res;
}`,
    java: `int[][] mergeIntervals(int[][] ivs) {
  Arrays.sort(ivs, (a, b) -> a[0] - b[0]);
  List<int[]> res = new ArrayList<>();
  for (int[] cur : ivs) {
    if (res.isEmpty() || res.get(res.size() - 1)[1] < cur[0]) res.add(cur);
    else res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], cur[1]);
  }
  return res.toArray(new int[0][]);
}`,
    python: `def merge_intervals(ivs):
    ivs.sort(); res = []
    for s, e in ivs:
        if not res or res[-1][1] < s: res.append([s, e])
        else: res[-1][1] = max(res[-1][1], e)
    return res`,
  },
  "a2z-s12-non-overlapping-intervals": {
    cpp: `int eraseOverlapIntervals(vector<vector<int>>& ivs) {
  sort(ivs.begin(), ivs.end(), [](auto& a, auto& b) { return a[1] < b[1]; });
  int kept = 0, lastEnd = INT_MIN;
  for (auto& iv : ivs) if (iv[0] >= lastEnd) { kept++; lastEnd = iv[1]; }
  return ivs.size() - kept;
}`,
    java: `int eraseOverlapIntervals(int[][] ivs) {
  Arrays.sort(ivs, (a, b) -> a[1] - b[1]);
  int kept = 0, lastEnd = Integer.MIN_VALUE;
  for (int[] iv : ivs) if (iv[0] >= lastEnd) { kept++; lastEnd = iv[1]; }
  return ivs.length - kept;
}`,
    python: `def erase_overlap_intervals(ivs):
    kept, last_end = 0, float("-inf")
    for s, e in sorted(ivs, key=lambda x: x[1]):
        if s >= last_end: kept += 1; last_end = e
    return len(ivs) - kept`,
  },

  // ---- STEP 13: Binary Trees ----
  "a2z-s13-introduction-to-binary-trees": {
    cpp: `struct TreeNode {
  int val; TreeNode *left, *right;
  TreeNode(int v): val(v), left(nullptr), right(nullptr) {}
};
int maxNodesAtLevel(int level) { return 1 << (level - 1); }`,
    java: `class TreeNode {
  int val; TreeNode left, right;
  TreeNode(int v) { val = v; }
}
int maxNodesAtLevel(int level) { return 1 << (level - 1); }`,
    python: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right
def max_nodes_at_level(level):
    return 1 << (level - 1)`,
  },
  "a2z-s13-iterative-preorder-traversal": {
    cpp: `vector<int> preorderIterative(TreeNode* root) {
  vector<int> out; if (!root) return out;
  stack<TreeNode*> st; st.push(root);
  while (!st.empty()) {
    TreeNode* u = st.top(); st.pop(); out.push_back(u->val);
    if (u->right) st.push(u->right);
    if (u->left) st.push(u->left);
  }
  return out;
}`,
    java: `List<Integer> preorderIterative(TreeNode root) {
  List<Integer> out = new ArrayList<>(); if (root == null) return out;
  Deque<TreeNode> st = new ArrayDeque<>(); st.push(root);
  while (!st.isEmpty()) {
    TreeNode u = st.pop(); out.add(u.val);
    if (u.right != null) st.push(u.right);
    if (u.left != null) st.push(u.left);
  }
  return out;
}`,
    python: `def preorder_iterative(root):
    if not root: return []
    st, out = [root], []
    while st:
        u = st.pop(); out.append(u.val)
        if u.right: st.append(u.right)
        if u.left: st.append(u.left)
    return out`,
  },
  "a2z-s13-iterative-inorder-traversal": {
    cpp: `vector<int> inorderIterative(TreeNode* root) {
  vector<int> out; stack<TreeNode*> st; TreeNode* cur = root;
  while (cur || !st.empty()) {
    while (cur) { st.push(cur); cur = cur->left; }
    cur = st.top(); st.pop(); out.push_back(cur->val);
    cur = cur->right;
  }
  return out;
}`,
    java: `List<Integer> inorderIterative(TreeNode root) {
  List<Integer> out = new ArrayList<>(); Deque<TreeNode> st = new ArrayDeque<>();
  TreeNode cur = root;
  while (cur != null || !st.isEmpty()) {
    while (cur != null) { st.push(cur); cur = cur.left; }
    cur = st.pop(); out.add(cur.val);
    cur = cur.right;
  }
  return out;
}`,
    python: `def inorder_iterative(root):
    st, out, cur = [], [], root
    while cur or st:
        while cur: st.append(cur); cur = cur.left
        cur = st.pop(); out.append(cur.val); cur = cur.right
    return out`,
  },
  "a2z-s13-iterative-postorder-2-stacks": {
    cpp: `vector<int> postorderTwoStacks(TreeNode* root) {
  if (!root) return {};
  stack<TreeNode*> s1, s2; s1.push(root);
  while (!s1.empty()) {
    TreeNode* u = s1.top(); s1.pop(); s2.push(u);
    if (u->left) s1.push(u->left);
    if (u->right) s1.push(u->right);
  }
  vector<int> out;
  while (!s2.empty()) { out.push_back(s2.top()->val); s2.pop(); }
  return out;
}`,
    java: `List<Integer> postorderTwoStacks(TreeNode root) {
  if (root == null) return List.of();
  Deque<TreeNode> s1 = new ArrayDeque<>(), s2 = new ArrayDeque<>(); s1.push(root);
  while (!s1.isEmpty()) {
    TreeNode u = s1.pop(); s2.push(u);
    if (u.left != null) s1.push(u.left);
    if (u.right != null) s1.push(u.right);
  }
  List<Integer> out = new ArrayList<>();
  while (!s2.isEmpty()) out.add(s2.pop().val);
  return out;
}`,
    python: `def postorder_two_stacks(root):
    if not root: return []
    s1, s2 = [root], []
    while s1:
        u = s1.pop(); s2.append(u.val)
        if u.left: s1.append(u.left)
        if u.right: s1.append(u.right)
    return s2[::-1]`,
  },
  "a2z-s13-iterative-postorder-1-stack": {
    cpp: `vector<int> postorderOneStack(TreeNode* root) {
  vector<int> out; stack<TreeNode*> st; TreeNode *cur = root, *last = nullptr;
  while (cur || !st.empty()) {
    if (cur) { st.push(cur); cur = cur->left; }
    else {
      TreeNode* peek = st.top();
      if (peek->right && last != peek->right) cur = peek->right;
      else { out.push_back(peek->val); last = peek; st.pop(); }
    }
  }
  return out;
}`,
    java: `List<Integer> postorderOneStack(TreeNode root) {
  List<Integer> out = new ArrayList<>(); Deque<TreeNode> st = new ArrayDeque<>();
  TreeNode cur = root, last = null;
  while (cur != null || !st.isEmpty()) {
    if (cur != null) { st.push(cur); cur = cur.left; }
    else {
      TreeNode peek = st.peek();
      if (peek.right != null && last != peek.right) cur = peek.right;
      else { out.add(peek.val); last = st.pop(); }
    }
  }
  return out;
}`,
    python: `def postorder_one_stack(root):
    st, out, cur, last = [], [], root, None
    while cur or st:
        if cur: st.append(cur); cur = cur.left
        else:
            peek = st[-1]
            if peek.right and last is not peek.right: cur = peek.right
            else: out.append(peek.val); last = st.pop()
    return out`,
  },
  "a2z-s13-level-order-traversal-bfs": {
    cpp: `vector<vector<int>> levelOrder(TreeNode* root) {
  vector<vector<int>> res; if (!root) return res;
  queue<TreeNode*> q; q.push(root);
  while (!q.empty()) {
    vector<int> level;
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode* u = q.front(); q.pop(); level.push_back(u->val);
      if (u->left) q.push(u->left); if (u->right) q.push(u->right);
    }
    res.push_back(level);
  }
  return res;
}`,
    java: `List<List<Integer>> levelOrder(TreeNode root) {
  List<List<Integer>> res = new ArrayList<>(); if (root == null) return res;
  Queue<TreeNode> q = new ArrayDeque<>(); q.add(root);
  while (!q.isEmpty()) {
    List<Integer> level = new ArrayList<>();
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode u = q.poll(); level.add(u.val);
      if (u.left != null) q.add(u.left); if (u.right != null) q.add(u.right);
    }
    res.add(level);
  }
  return res;
}`,
    python: `def level_order(root):
    if not root: return []
    q, res = deque([root]), []
    while q:
        level = []
        for _ in range(len(q)):
            u = q.popleft(); level.append(u.val)
            if u.left: q.append(u.left)
            if u.right: q.append(u.right)
        res.append(level)
    return res`,
  },
  "a2z-s13-height-max-depth-of-binary-tree": {
    cpp: `int maxDepth(TreeNode* root) {
  if (!root) return 0;
  return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`,
    java: `int maxDepth(TreeNode root) {
  if (root == null) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
    python: `def max_depth(root):
    if not root: return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
  },
  "a2z-s13-check-height-balanced-binary-tree": {
    cpp: `int checkHeight(TreeNode* root) {
  if (!root) return 0;
  int l = checkHeight(root->left), r = checkHeight(root->right);
  if (l == -1 || r == -1 || abs(l - r) > 1) return -1;
  return 1 + max(l, r);
}
bool isBalanced(TreeNode* root) { return checkHeight(root) != -1; }`,
    java: `int checkHeight(TreeNode root) {
  if (root == null) return 0;
  int l = checkHeight(root.left), r = checkHeight(root.right);
  if (l == -1 || r == -1 || Math.abs(l - r) > 1) return -1;
  return 1 + Math.max(l, r);
}
boolean isBalanced(TreeNode root) { return checkHeight(root) != -1; }`,
    python: `def is_balanced(root):
    def height(node):
        if not node: return 0
        l, r = height(node.left), height(node.right)
        if l == -1 or r == -1 or abs(l - r) > 1: return -1
        return 1 + max(l, r)
    return height(root) != -1`,
  },
  "a2z-s13-diameter-of-binary-tree": {
    cpp: `int diameterOfBinaryTree(TreeNode* root) {
  int best = 0;
  function<int(TreeNode*)> h = [&](TreeNode* n) -> int {
    if (!n) return 0;
    int l = h(n->left), r = h(n->right);
    best = max(best, l + r);
    return 1 + max(l, r);
  };
  h(root); return best;
}`,
    java: `int best = 0;
int heightForDia(TreeNode n) {
  if (n == null) return 0;
  int l = heightForDia(n.left), r = heightForDia(n.right);
  best = Math.max(best, l + r);
  return 1 + Math.max(l, r);
}`,
    python: `def diameter_of_binary_tree(root):
    best = 0
    def h(n):
        nonlocal best
        if not n: return 0
        l, r = h(n.left), h(n.right)
        best = max(best, l + r)
        return 1 + max(l, r)
    h(root); return best`,
  },
  "a2z-s13-maximum-path-sum": {
    cpp: `int maxPathSum(TreeNode* root) {
  int best = INT_MIN;
  function<int(TreeNode*)> gain = [&](TreeNode* n) -> int {
    if (!n) return 0;
    int l = max(0, gain(n->left)), r = max(0, gain(n->right));
    best = max(best, n->val + l + r);
    return n->val + max(l, r);
  };
  gain(root); return best;
}`,
    java: `int best = Integer.MIN_VALUE;
int maxGain(TreeNode n) {
  if (n == null) return 0;
  int l = Math.max(0, maxGain(n.left)), r = Math.max(0, maxGain(n.right));
  best = Math.max(best, n.val + l + r);
  return n.val + Math.max(l, r);
}`,
    python: `def max_path_sum(root):
    best = float("-inf")
    def gain(n):
        nonlocal best
        if not n: return 0
        l, r = max(0, gain(n.left)), max(0, gain(n.right))
        best = max(best, n.val + l + r)
        return n.val + max(l, r)
    gain(root); return best`,
  },
  "a2z-s13-same-identical-trees": {
    cpp: `bool isSameTree(TreeNode* p, TreeNode* q) {
  if (!p || !q) return p == q;
  return p->val == q->val && isSameTree(p->left, q->left) && isSameTree(p->right, q->right);
}`,
    java: `boolean isSameTree(TreeNode p, TreeNode q) {
  if (p == null || q == null) return p == q;
  return p.val == q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
    python: `def is_same_tree(p, q):
    if not p or not q: return p is q
    return p.val == q.val and is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)`,
  },
  "a2z-s13-zigzag-level-order-traversal": {
    cpp: `vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
  vector<vector<int>> res; if (!root) return res;
  queue<TreeNode*> q; q.push(root); bool rev = false;
  while (!q.empty()) {
    vector<int> level;
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode* u = q.front(); q.pop(); level.push_back(u->val);
      if (u->left) q.push(u->left); if (u->right) q.push(u->right);
    }
    if (rev) reverse(level.begin(), level.end());
    res.push_back(level); rev = !rev;
  }
  return res;
}`,
    java: `List<List<Integer>> zigzagLevelOrder(TreeNode root) {
  List<List<Integer>> res = new ArrayList<>(); if (root == null) return res;
  Queue<TreeNode> q = new ArrayDeque<>(); q.add(root); boolean rev = false;
  while (!q.isEmpty()) {
    List<Integer> level = new ArrayList<>();
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode u = q.poll(); level.add(u.val);
      if (u.left != null) q.add(u.left); if (u.right != null) q.add(u.right);
    }
    if (rev) Collections.reverse(level);
    res.add(level); rev = !rev;
  }
  return res;
}`,
    python: `def zigzag_level_order(root):
    if not root: return []
    q, res, rev = deque([root]), [], False
    while q:
        level = []
        for _ in range(len(q)):
            u = q.popleft(); level.append(u.val)
            if u.left: q.append(u.left)
            if u.right: q.append(u.right)
        res.append(level[::-1] if rev else level); rev = not rev
    return res`,
  },
  "a2z-s13-boundary-traversal-of-binary-tree": {
    cpp: `vector<int> boundaryTraversal(TreeNode* root) {
  if (!root) return {};
  vector<int> out = {root->val};
  for (TreeNode* c = root->left; c && (c->left || c->right); c = c->left ? c->left : c->right) out.push_back(c->val);
  collectLeaves(root, out);
  vector<int> right;
  for (TreeNode* c = root->right; c && (c->left || c->right); c = c->right ? c->right : c->left) right.push_back(c->val);
  out.insert(out.end(), right.rbegin(), right.rend());
  return out;
}`,
    java: `List<Integer> boundaryTraversal(TreeNode root) {
  if (root == null) return List.of();
  List<Integer> out = new ArrayList<>(List.of(root.val));
  for (TreeNode c = root.left; c != null && (c.left != null || c.right != null); c = c.left != null ? c.left : c.right) out.add(c.val);
  collectLeaves(root, out);
  List<Integer> right = new ArrayList<>();
  for (TreeNode c = root.right; c != null && (c.left != null || c.right != null); c = c.right != null ? c.right : c.left) right.add(c.val);
  Collections.reverse(right); out.addAll(right);
  return out;
}`,
    python: `def boundary_traversal(root):
    if not root: return []
    out = [root.val]
    def leaves(n):
        if not n: return
        if not n.left and not n.right: out.append(n.val); return
        leaves(n.left); leaves(n.right)
    c = root.left
    while c and (c.left or c.right): out.append(c.val); c = c.left or c.right
    leaves(root.left); leaves(root.right)
    r, c = [], root.right
    while c and (c.left or c.right): r.append(c.val); c = c.right or c.left
    return out + r[::-1]`,
  },
  "a2z-s13-vertical-order-traversal": {
    cpp: `vector<vector<int>> verticalTraversal(TreeNode* root) {
  map<int, map<int, multiset<int>>> mp;
  queue<tuple<TreeNode*, int, int>> q; q.push({root, 0, 0});
  while (!q.empty()) {
    auto [u, col, row] = q.front(); q.pop();
    mp[col][row].insert(u->val);
    if (u->left) q.push({u->left, col - 1, row + 1});
    if (u->right) q.push({u->right, col + 1, row + 1});
  }
  vector<vector<int>> out;
  for (auto& [c, rows] : mp) {
    vector<int> colVals;
    for (auto& [r, vals] : rows) colVals.insert(colVals.end(), vals.begin(), vals.end());
    out.push_back(colVals);
  }
  return out;
}`,
    java: `List<List<Integer>> verticalTraversal(TreeNode root) {
  List<int[]> nodes = new ArrayList<>();
  collectCoords(root, 0, 0, nodes);
  nodes.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] != b[1] ? a[1] - b[1] : a[2] - b[2]);
  Map<Integer, List<Integer>> cols = new TreeMap<>();
  for (int[] n : nodes) cols.computeIfAbsent(n[0], k -> new ArrayList<>()).add(n[2]);
  return new ArrayList<>(cols.values());
}`,
    python: `def vertical_traversal(root):
    nodes = []
    def dfs(u, col, row):
        if not u: return
        nodes.append((col, row, u.val))
        dfs(u.left, col - 1, row + 1); dfs(u.right, col + 1, row + 1)
    dfs(root, 0, 0); cols = {}
    for col, _, val in sorted(nodes): cols.setdefault(col, []).append(val)
    return [cols[c] for c in sorted(cols)]`,
  },
  "a2z-s13-top-view-of-binary-tree": {
    cpp: `vector<int> topView(TreeNode* root) {
  if (!root) return {};
  map<int, int> seen; queue<pair<TreeNode*, int>> q; q.push({root, 0});
  while (!q.empty()) {
    auto [u, col] = q.front(); q.pop();
    if (!seen.count(col)) seen[col] = u->val;
    if (u->left) q.push({u->left, col - 1});
    if (u->right) q.push({u->right, col + 1});
  }
  vector<int> out; for (auto& [c, v] : seen) out.push_back(v);
  return out;
}`,
    java: `List<Integer> topView(TreeNode root) {
  if (root == null) return List.of();
  Map<Integer, Integer> seen = new TreeMap<>();
  Queue<Object[]> q = new ArrayDeque<>(); q.add(new Object[]{root, 0});
  while (!q.isEmpty()) {
    Object[] cur = q.poll(); TreeNode u = (TreeNode) cur[0]; int col = (int) cur[1];
    seen.putIfAbsent(col, u.val);
    if (u.left != null) q.add(new Object[]{u.left, col - 1});
    if (u.right != null) q.add(new Object[]{u.right, col + 1});
  }
  return new ArrayList<>(seen.values());
}`,
    python: `def top_view(root):
    if not root: return []
    seen, q = {}, deque([(root, 0)])
    while q:
        u, col = q.popleft()
        seen.setdefault(col, u.val)
        if u.left: q.append((u.left, col - 1))
        if u.right: q.append((u.right, col + 1))
    return [seen[c] for c in sorted(seen)]`,
  },
  "a2z-s13-bottom-view-of-binary-tree": {
    cpp: `vector<int> bottomView(TreeNode* root) {
  if (!root) return {};
  map<int, int> seen; queue<pair<TreeNode*, int>> q; q.push({root, 0});
  while (!q.empty()) {
    auto [u, col] = q.front(); q.pop();
    seen[col] = u->val;
    if (u->left) q.push({u->left, col - 1});
    if (u->right) q.push({u->right, col + 1});
  }
  vector<int> out; for (auto& [c, v] : seen) out.push_back(v);
  return out;
}`,
    java: `List<Integer> bottomView(TreeNode root) {
  if (root == null) return List.of();
  Map<Integer, Integer> seen = new TreeMap<>();
  Queue<Object[]> q = new ArrayDeque<>(); q.add(new Object[]{root, 0});
  while (!q.isEmpty()) {
    Object[] cur = q.poll(); TreeNode u = (TreeNode) cur[0]; int col = (int) cur[1];
    seen.put(col, u.val);
    if (u.left != null) q.add(new Object[]{u.left, col - 1});
    if (u.right != null) q.add(new Object[]{u.right, col + 1});
  }
  return new ArrayList<>(seen.values());
}`,
    python: `def bottom_view(root):
    if not root: return []
    seen, q = {}, deque([(root, 0)])
    while q:
        u, col = q.popleft(); seen[col] = u.val
        if u.left: q.append((u.left, col - 1))
        if u.right: q.append((u.right, col + 1))
    return [seen[c] for c in sorted(seen)]`,
  },
  "a2z-s13-right-left-view-of-binary-tree": {
    cpp: `vector<int> rightSideView(TreeNode* root) {
  vector<int> out;
  function<void(TreeNode*, int)> dfs = [&](TreeNode* u, int d) {
    if (!u) return;
    if (d == (int)out.size()) out.push_back(u->val);
    dfs(u->right, d + 1); dfs(u->left, d + 1);
  };
  dfs(root, 0); return out;
}`,
    java: `void rightSideView(TreeNode u, int depth, List<Integer> out) {
  if (u == null) return;
  if (depth == out.size()) out.add(u.val);
  rightSideView(u.right, depth + 1, out);
  rightSideView(u.left, depth + 1, out);
}`,
    python: `def right_side_view(root):
    out = []
    def dfs(u, d):
        if not u: return
        if d == len(out): out.append(u.val)
        dfs(u.right, d + 1); dfs(u.left, d + 1)
    dfs(root, 0); return out`,
  },
  "a2z-s13-symmetric-binary-tree": {
    cpp: `bool isMirror(TreeNode* a, TreeNode* b) {
  if (!a || !b) return a == b;
  return a->val == b->val && isMirror(a->left, b->right) && isMirror(a->right, b->left);
}
bool isSymmetric(TreeNode* root) { return !root || isMirror(root->left, root->right); }`,
    java: `boolean isMirror(TreeNode a, TreeNode b) {
  if (a == null || b == null) return a == b;
  return a.val == b.val && isMirror(a.left, b.right) && isMirror(a.right, b.left);
}
boolean isSymmetric(TreeNode root) { return root == null || isMirror(root.left, root.right); }`,
    python: `def is_symmetric(root):
    def mirror(a, b):
        if not a or not b: return a is b
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)
    return not root or mirror(root.left, root.right)`,
  },
  "a2z-s13-root-to-node-path": {
    cpp: `bool findPath(TreeNode* root, int target, vector<int>& path) {
  if (!root) return false;
  path.push_back(root->val);
  if (root->val == target) return true;
  if (findPath(root->left, target, path) || findPath(root->right, target, path)) return true;
  path.pop_back(); return false;
}`,
    java: `boolean findPath(TreeNode root, int target, List<Integer> path) {
  if (root == null) return false;
  path.add(root.val);
  if (root.val == target) return true;
  if (findPath(root.left, target, path) || findPath(root.right, target, path)) return true;
  path.remove(path.size() - 1); return false;
}`,
    python: `def root_to_node_path(root, target):
    path = []
    def dfs(u):
        if not u: return False
        path.append(u.val)
        if u.val == target or dfs(u.left) or dfs(u.right): return True
        path.pop(); return False
    dfs(root); return path`,
  },
  "a2z-s13-lowest-common-ancestor-lca": {
    cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
  if (!root || root == p || root == q) return root;
  TreeNode* l = lowestCommonAncestor(root->left, p, q);
  TreeNode* r = lowestCommonAncestor(root->right, p, q);
  return (l && r) ? root : (l ? l : r);
}`,
    java: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
  if (root == null || root == p || root == q) return root;
  TreeNode l = lowestCommonAncestor(root.left, p, q);
  TreeNode r = lowestCommonAncestor(root.right, p, q);
  return (l != null && r != null) ? root : (l != null ? l : r);
}`,
    python: `def lowest_common_ancestor(root, p, q):
    if not root or root is p or root is q: return root
    l = lowest_common_ancestor(root.left, p, q)
    r = lowest_common_ancestor(root.right, p, q)
    return root if (l and r) else (l or r)`,
  },
  "a2z-s13-maximum-width-of-binary-tree": {
    cpp: `int widthOfBinaryTree(TreeNode* root) {
  if (!root) return 0;
  queue<pair<TreeNode*, unsigned long long>> q; q.push({root, 0});
  unsigned long long best = 0;
  while (!q.empty()) {
    int sz = q.size(); unsigned long long base = q.front().second, last = base;
    while (sz-- > 0) {
      auto [u, idx] = q.front(); q.pop(); last = idx;
      if (u->left) q.push({u->left, 2 * (idx - base)});
      if (u->right) q.push({u->right, 2 * (idx - base) + 1});
    }
    best = max(best, last - base + 1);
  }
  return (int)best;
}`,
    java: `int widthOfBinaryTree(TreeNode root) {
  if (root == null) return 0;
  Queue<Object[]> q = new ArrayDeque<>(); q.add(new Object[]{root, 0L});
  long best = 0;
  while (!q.isEmpty()) {
    int sz = q.size(); long base = (long) q.peek()[1], last = base;
    while (sz-- > 0) {
      Object[] cur = q.poll(); TreeNode u = (TreeNode) cur[0]; long idx = (long) cur[1]; last = idx;
      if (u.left != null) q.add(new Object[]{u.left, 2 * (idx - base)});
      if (u.right != null) q.add(new Object[]{u.right, 2 * (idx - base) + 1});
    }
    best = Math.max(best, last - base + 1);
  }
  return (int) best;
}`,
    python: `def width_of_binary_tree(root):
    if not root: return 0
    q, best = deque([(root, 0)]), 0
    while q:
        base, last = q[0][1], q[-1][1]
        best = max(best, last - base + 1)
        for _ in range(len(q)):
            u, idx = q.popleft()
            if u.left: q.append((u.left, 2 * (idx - base)))
            if u.right: q.append((u.right, 2 * (idx - base) + 1))
    return best`,
  },
  "a2z-s13-children-sum-property": {
    cpp: `void enforceChildrenSum(TreeNode* root) {
  if (!root) return;
  int child = (root->left ? root->left->val : 0) + (root->right ? root->right->val : 0);
  if (child < root->val) {
    if (root->left) root->left->val = root->val;
    else if (root->right) root->right->val = root->val;
  } else root->val = child;
  enforceChildrenSum(root->left); enforceChildrenSum(root->right);
  int total = (root->left ? root->left->val : 0) + (root->right ? root->right->val : 0);
  if (root->left || root->right) root->val = total;
}`,
    java: `void enforceChildrenSum(TreeNode root) {
  if (root == null) return;
  int child = (root.left != null ? root.left.val : 0) + (root.right != null ? root.right.val : 0);
  if (child < root.val) {
    if (root.left != null) root.left.val = root.val;
    else if (root.right != null) root.right.val = root.val;
  } else root.val = child;
  enforceChildrenSum(root.left); enforceChildrenSum(root.right);
  int total = (root.left != null ? root.left.val : 0) + (root.right != null ? root.right.val : 0);
  if (root.left != null || root.right != null) root.val = total;
}`,
    python: `def enforce_children_sum(root):
    if not root: return
    child = (root.left.val if root.left else 0) + (root.right.val if root.right else 0)
    if child < root.val:
        if root.left: root.left.val = root.val
        elif root.right: root.right.val = root.val
    else: root.val = child
    enforce_children_sum(root.left); enforce_children_sum(root.right)
    if root.left or root.right:
        root.val = (root.left.val if root.left else 0) + (root.right.val if root.right else 0)`,
  },
  "a2z-s13-all-nodes-at-distance-k": {
    cpp: `vector<int> distanceK(TreeNode* root, TreeNode* target, int k) {
  unordered_map<TreeNode*, TreeNode*> par; mapParents(root, nullptr, par);
  queue<TreeNode*> q; unordered_set<TreeNode*> vis; q.push(target); vis.insert(target);
  while (!q.empty() && k-- > 0) {
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode* u = q.front(); q.pop();
      for (TreeNode* nb : {u->left, u->right, par[u]})
        if (nb && vis.insert(nb).second) q.push(nb);
    }
  }
  vector<int> out; while (!q.empty()) { out.push_back(q.front()->val); q.pop(); }
  return out;
}`,
    java: `List<Integer> distanceK(TreeNode root, TreeNode target, int k) {
  Map<TreeNode, TreeNode> par = new HashMap<>(); mapParents(root, null, par);
  Queue<TreeNode> q = new ArrayDeque<>(); Set<TreeNode> vis = new HashSet<>();
  q.add(target); vis.add(target);
  while (!q.isEmpty() && k-- > 0) {
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode u = q.poll();
      for (TreeNode nb : new TreeNode[]{u.left, u.right, par.get(u)})
        if (nb != null && vis.add(nb)) q.add(nb);
    }
  }
  List<Integer> out = new ArrayList<>(); while (!q.isEmpty()) out.add(q.poll().val);
  return out;
}`,
    python: `def distance_k(root, target, k):
    par = {}
    def dfs(u, p):
        if not u: return
        par[u] = p; dfs(u.left, u); dfs(u.right, u)
    dfs(root, None)
    q, vis = deque([target]), {target}
    for _ in range(k):
        for _ in range(len(q)):
            u = q.popleft()
            for nb in (u.left, u.right, par[u]):
                if nb and nb not in vis: vis.add(nb); q.append(nb)
    return [u.val for u in q]`,
  },
  "a2z-s13-minimum-time-to-burn-binary-tree": {
    cpp: `int timeToBurnTree(TreeNode* root, TreeNode* start) {
  unordered_map<TreeNode*, TreeNode*> par; mapParents(root, nullptr, par);
  queue<TreeNode*> q; unordered_set<TreeNode*> vis; q.push(start); vis.insert(start);
  int mins = -1;
  while (!q.empty()) {
    mins++;
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode* u = q.front(); q.pop();
      for (TreeNode* nb : {u->left, u->right, par[u]})
        if (nb && vis.insert(nb).second) q.push(nb);
    }
  }
  return mins;
}`,
    java: `int timeToBurnTree(TreeNode root, TreeNode start) {
  Map<TreeNode, TreeNode> par = new HashMap<>(); mapParents(root, null, par);
  Queue<TreeNode> q = new ArrayDeque<>(); Set<TreeNode> vis = new HashSet<>();
  q.add(start); vis.add(start); int mins = -1;
  while (!q.isEmpty()) {
    mins++;
    for (int sz = q.size(); sz > 0; sz--) {
      TreeNode u = q.poll();
      for (TreeNode nb : new TreeNode[]{u.left, u.right, par.get(u)})
        if (nb != null && vis.add(nb)) q.add(nb);
    }
  }
  return mins;
}`,
    python: `def time_to_burn_tree(root, start):
    par = {}
    def dfs(u, p):
        if not u: return
        par[u] = p; dfs(u.left, u); dfs(u.right, u)
    dfs(root, None)
    q, vis, mins = deque([start]), {start}, -1
    while q:
        mins += 1
        for _ in range(len(q)):
            u = q.popleft()
            for nb in (u.left, u.right, par[u]):
                if nb and nb not in vis: vis.add(nb); q.append(nb)
    return mins`,
  },
  "a2z-s13-count-nodes-in-complete-binary-tree": {
    cpp: `int countNodesComplete(TreeNode* root) {
  if (!root) return 0;
  int lh = 0, rh = 0;
  for (TreeNode* c = root; c; c = c->left) lh++;
  for (TreeNode* c = root; c; c = c->right) rh++;
  if (lh == rh) return (1 << lh) - 1;
  return 1 + countNodesComplete(root->left) + countNodesComplete(root->right);
}`,
    java: `int countNodesComplete(TreeNode root) {
  if (root == null) return 0;
  int lh = 0, rh = 0;
  for (TreeNode c = root; c != null; c = c.left) lh++;
  for (TreeNode c = root; c != null; c = c.right) rh++;
  if (lh == rh) return (1 << lh) - 1;
  return 1 + countNodesComplete(root.left) + countNodesComplete(root.right);
}`,
    python: `def count_nodes_complete(root):
    if not root: return 0
    lh = rh = 0; l = r = root
    while l: lh += 1; l = l.left
    while r: rh += 1; r = r.right
    if lh == rh: return (1 << lh) - 1
    return 1 + count_nodes_complete(root.left) + count_nodes_complete(root.right)`,
  },
  "a2z-s13-construct-tree-from-inorder-preorder": {
    cpp: `TreeNode* buildPreIn(vector<int>& pre, int& pi, int inL, int inR, unordered_map<int, int>& idx) {
  if (inL > inR) return nullptr;
  int val = pre[pi++]; TreeNode* root = new TreeNode(val); int m = idx[val];
  root->left = buildPreIn(pre, pi, inL, m - 1, idx);
  root->right = buildPreIn(pre, pi, m + 1, inR, idx);
  return root;
}`,
    java: `int pi = 0;
TreeNode buildPreIn(int[] pre, int inL, int inR, Map<Integer, Integer> idx) {
  if (inL > inR) return null;
  int val = pre[pi++]; TreeNode root = new TreeNode(val); int m = idx.get(val);
  root.left = buildPreIn(pre, inL, m - 1, idx);
  root.right = buildPreIn(pre, m + 1, inR, idx);
  return root;
}`,
    python: `def build_tree_pre_in(preorder, inorder):
    idx = {v: i for i, v in enumerate(inorder)}; pi = 0
    def build(l, r):
        nonlocal pi
        if l > r: return None
        val = preorder[pi]; pi += 1; m = idx[val]
        return TreeNode(val, build(l, m - 1), build(m + 1, r))
    return build(0, len(inorder) - 1)`,
  },
  "a2z-s13-construct-tree-from-inorder-postorder": {
    cpp: `TreeNode* buildInPost(vector<int>& post, int& pi, int inL, int inR, unordered_map<int, int>& idx) {
  if (inL > inR) return nullptr;
  int val = post[pi--]; TreeNode* root = new TreeNode(val); int m = idx[val];
  root->right = buildInPost(post, pi, m + 1, inR, idx);
  root->left = buildInPost(post, pi, inL, m - 1, idx);
  return root;
}`,
    java: `int pi;
TreeNode buildInPost(int[] post, int inL, int inR, Map<Integer, Integer> idx) {
  if (inL > inR) return null;
  int val = post[pi--]; TreeNode root = new TreeNode(val); int m = idx.get(val);
  root.right = buildInPost(post, m + 1, inR, idx);
  root.left = buildInPost(post, inL, m - 1, idx);
  return root;
}`,
    python: `def build_tree_in_post(inorder, postorder):
    idx = {v: i for i, v in enumerate(inorder)}; pi = len(postorder) - 1
    def build(l, r):
        nonlocal pi
        if l > r: return None
        val = postorder[pi]; pi -= 1; m = idx[val]
        right = build(m + 1, r); left = build(l, m - 1)
        return TreeNode(val, left, right)
    return build(0, len(inorder) - 1)`,
  },
  "a2z-s13-serialize-and-deserialize-binary-tree": {
    cpp: `void serialize(TreeNode* root, string& out) {
  if (!root) { out += "#,"; return; }
  out += to_string(root->val) + ",";
  serialize(root->left, out); serialize(root->right, out);
}`,
    java: `void serialize(TreeNode root, StringBuilder out) {
  if (root == null) { out.append("#,"); return; }
  out.append(root.val).append(',');
  serialize(root.left, out); serialize(root.right, out);
}`,
    python: `def serialize_tree(root):
    vals = []
    def dfs(u):
        if not u: vals.append("#"); return
        vals.append(str(u.val)); dfs(u.left); dfs(u.right)
    dfs(root); return ",".join(vals)`,
  },
  "a2z-s13-flatten-binary-tree-to-linked-list": {
    cpp: `void flattenTree(TreeNode* root) {
  for (TreeNode* cur = root; cur; cur = cur->right) {
    if (cur->left) {
      TreeNode* pred = cur->left;
      while (pred->right) pred = pred->right;
      pred->right = cur->right; cur->right = cur->left; cur->left = nullptr;
    }
  }
}`,
    java: `void flattenTree(TreeNode root) {
  for (TreeNode cur = root; cur != null; cur = cur.right) {
    if (cur.left != null) {
      TreeNode pred = cur.left;
      while (pred.right != null) pred = pred.right;
      pred.right = cur.right; cur.right = cur.left; cur.left = null;
    }
  }
}`,
    python: `def flatten_tree(root):
    cur = root
    while cur:
        if cur.left:
            pred = cur.left
            while pred.right: pred = pred.right
            pred.right, cur.right, cur.left = cur.right, cur.left, None
        cur = cur.right`,
  },
  "a2z-s13-morris-preorder-traversal": {
    cpp: `vector<int> morrisPreorder(TreeNode* root) {
  vector<int> out; TreeNode* cur = root;
  while (cur) {
    if (!cur->left) { out.push_back(cur->val); cur = cur->right; }
    else {
      TreeNode* p = cur->left;
      while (p->right && p->right != cur) p = p->right;
      if (!p->right) { out.push_back(cur->val); p->right = cur; cur = cur->left; }
      else { p->right = nullptr; cur = cur->right; }
    }
  }
  return out;
}`,
    java: `List<Integer> morrisPreorder(TreeNode root) {
  List<Integer> out = new ArrayList<>(); TreeNode cur = root;
  while (cur != null) {
    if (cur.left == null) { out.add(cur.val); cur = cur.right; }
    else {
      TreeNode p = cur.left;
      while (p.right != null && p.right != cur) p = p.right;
      if (p.right == null) { out.add(cur.val); p.right = cur; cur = cur.left; }
      else { p.right = null; cur = cur.right; }
    }
  }
  return out;
}`,
    python: `def morris_preorder(root):
    out, cur = [], root
    while cur:
        if not cur.left: out.append(cur.val); cur = cur.right
        else:
            p = cur.left
            while p.right and p.right is not cur: p = p.right
            if not p.right: out.append(cur.val); p.right = cur; cur = cur.left
            else: p.right = None; cur = cur.right
    return out`,
  },
  "a2z-s13-morris-inorder-traversal": {
    cpp: `vector<int> morrisInorder(TreeNode* root) {
  vector<int> out; TreeNode* cur = root;
  while (cur) {
    if (!cur->left) { out.push_back(cur->val); cur = cur->right; }
    else {
      TreeNode* p = cur->left;
      while (p->right && p->right != cur) p = p->right;
      if (!p->right) { p->right = cur; cur = cur->left; }
      else { p->right = nullptr; out.push_back(cur->val); cur = cur->right; }
    }
  }
  return out;
}`,
    java: `List<Integer> morrisInorder(TreeNode root) {
  List<Integer> out = new ArrayList<>(); TreeNode cur = root;
  while (cur != null) {
    if (cur.left == null) { out.add(cur.val); cur = cur.right; }
    else {
      TreeNode p = cur.left;
      while (p.right != null && p.right != cur) p = p.right;
      if (p.right == null) { p.right = cur; cur = cur.left; }
      else { p.right = null; out.add(cur.val); cur = cur.right; }
    }
  }
  return out;
}`,
    python: `def morris_inorder(root):
    out, cur = [], root
    while cur:
        if not cur.left: out.append(cur.val); cur = cur.right
        else:
            p = cur.left
            while p.right and p.right is not cur: p = p.right
            if not p.right: p.right = cur; cur = cur.left
            else: p.right = None; out.append(cur.val); cur = cur.right
    return out`,
  },

  // ---- STEP 14: Binary Search Trees ----
  "a2z-s14-introduction-to-bst": {
    cpp: `bool isValidInorderBST(vector<int>& inorder) {
  for (int i = 1; i < (int)inorder.size(); i++)
    if (inorder[i] <= inorder[i - 1]) return false;
  return true;
}`,
    java: `boolean isValidInorderBST(int[] inorder) {
  for (int i = 1; i < inorder.length; i++)
    if (inorder[i] <= inorder[i - 1]) return false;
  return true;
}`,
    python: `def is_valid_inorder_bst(inorder):
    return all(inorder[i] > inorder[i - 1] for i in range(1, len(inorder)))`,
  },
  "a2z-s14-search-in-a-bst": {
    cpp: `TreeNode* searchBST(TreeNode* root, int val) {
  while (root && root->val != val)
    root = val < root->val ? root->left : root->right;
  return root;
}`,
    java: `TreeNode searchBST(TreeNode root, int val) {
  while (root != null && root.val != val)
    root = val < root.val ? root.left : root.right;
  return root;
}`,
    python: `def search_bst(root, val):
    while root and root.val != val:
        root = root.left if val < root.val else root.right
    return root`,
  },
  "a2z-s14-find-min-max-in-bst": {
    cpp: `pair<int, int> minMaxBST(TreeNode* root) {
  TreeNode *mn = root, *mx = root;
  while (mn->left) mn = mn->left;
  while (mx->right) mx = mx->right;
  return {mn->val, mx->val};
}`,
    java: `int[] minMaxBST(TreeNode root) {
  TreeNode mn = root, mx = root;
  while (mn.left != null) mn = mn.left;
  while (mx.right != null) mx = mx.right;
  return new int[]{mn.val, mx.val};
}`,
    python: `def min_max_bst(root):
    mn = mx = root
    while mn.left: mn = mn.left
    while mx.right: mx = mx.right
    return mn.val, mx.val`,
  },
  "a2z-s14-ceil-in-a-bst": {
    cpp: `int findCeilBST(TreeNode* root, int key) {
  int ceilVal = -1;
  while (root) {
    if (root->val == key) return key;
    if (key < root->val) { ceilVal = root->val; root = root->left; }
    else root = root->right;
  }
  return ceilVal;
}`,
    java: `int findCeilBST(TreeNode root, int key) {
  int ceilVal = -1;
  while (root != null) {
    if (root.val == key) return key;
    if (key < root.val) { ceilVal = root.val; root = root.left; }
    else root = root.right;
  }
  return ceilVal;
}`,
    python: `def find_ceil_bst(root, key):
    ceil_val = -1
    while root:
        if root.val == key: return key
        if key < root.val: ceil_val, root = root.val, root.left
        else: root = root.right
    return ceil_val`,
  },
  "a2z-s14-floor-in-a-bst": {
    cpp: `int findFloorBST(TreeNode* root, int key) {
  int floorVal = -1;
  while (root) {
    if (root->val == key) return key;
    if (key > root->val) { floorVal = root->val; root = root->right; }
    else root = root->left;
  }
  return floorVal;
}`,
    java: `int findFloorBST(TreeNode root, int key) {
  int floorVal = -1;
  while (root != null) {
    if (root.val == key) return key;
    if (key > root.val) { floorVal = root.val; root = root.right; }
    else root = root.left;
  }
  return floorVal;
}`,
    python: `def find_floor_bst(root, key):
    floor_val = -1
    while root:
        if root.val == key: return key
        if key > root.val: floor_val, root = root.val, root.right
        else: root = root.left
    return floor_val`,
  },
  "a2z-s14-insert-a-node-in-bst": {
    cpp: `TreeNode* insertIntoBST(TreeNode* root, int val) {
  if (!root) return new TreeNode(val);
  if (val < root->val) root->left = insertIntoBST(root->left, val);
  else root->right = insertIntoBST(root->right, val);
  return root;
}`,
    java: `TreeNode insertIntoBST(TreeNode root, int val) {
  if (root == null) return new TreeNode(val);
  if (val < root.val) root.left = insertIntoBST(root.left, val);
  else root.right = insertIntoBST(root.right, val);
  return root;
}`,
    python: `def insert_into_bst(root, val):
    if not root: return TreeNode(val)
    if val < root.val: root.left = insert_into_bst(root.left, val)
    else: root.right = insert_into_bst(root.right, val)
    return root`,
  },
  "a2z-s14-delete-a-node-in-bst": {
    cpp: `TreeNode* deleteNodeBST(TreeNode* root, int key) {
  if (!root) return nullptr;
  if (key < root->val) root->left = deleteNodeBST(root->left, key);
  else if (key > root->val) root->right = deleteNodeBST(root->right, key);
  else {
    if (!root->left) return root->right;
    if (!root->right) return root->left;
    TreeNode* succ = root->right;
    while (succ->left) succ = succ->left;
    root->val = succ->val;
    root->right = deleteNodeBST(root->right, succ->val);
  }
  return root;
}`,
    java: `TreeNode deleteNodeBST(TreeNode root, int key) {
  if (root == null) return null;
  if (key < root.val) root.left = deleteNodeBST(root.left, key);
  else if (key > root.val) root.right = deleteNodeBST(root.right, key);
  else {
    if (root.left == null) return root.right;
    if (root.right == null) return root.left;
    TreeNode succ = root.right;
    while (succ.left != null) succ = succ.left;
    root.val = succ.val;
    root.right = deleteNodeBST(root.right, succ.val);
  }
  return root;
}`,
    python: `def delete_node_bst(root, key):
    if not root: return None
    if key < root.val: root.left = delete_node_bst(root.left, key)
    elif key > root.val: root.right = delete_node_bst(root.right, key)
    else:
        if not root.left: return root.right
        if not root.right: return root.left
        succ = root.right
        while succ.left: succ = succ.left
        root.val = succ.val
        root.right = delete_node_bst(root.right, succ.val)
    return root`,
  },
  "a2z-s14-kth-smallest-element-in-bst": {
    cpp: `int kthSmallestBST(TreeNode* root, int k) {
  stack<TreeNode*> st; TreeNode* cur = root;
  while (cur || !st.empty()) {
    while (cur) { st.push(cur); cur = cur->left; }
    cur = st.top(); st.pop();
    if (--k == 0) return cur->val;
    cur = cur->right;
  }
  return -1;
}`,
    java: `int kthSmallestBST(TreeNode root, int k) {
  Deque<TreeNode> st = new ArrayDeque<>(); TreeNode cur = root;
  while (cur != null || !st.isEmpty()) {
    while (cur != null) { st.push(cur); cur = cur.left; }
    cur = st.pop();
    if (--k == 0) return cur.val;
    cur = cur.right;
  }
  return -1;
}`,
    python: `def kth_smallest_bst(root, k):
    st, cur = [], root
    while cur or st:
        while cur: st.append(cur); cur = cur.left
        cur = st.pop(); k -= 1
        if k == 0: return cur.val
        cur = cur.right`,
  },
  "a2z-s14-kth-largest-element-in-bst": {
    cpp: `int kthLargestBST(TreeNode* root, int k) {
  stack<TreeNode*> st; TreeNode* cur = root;
  while (cur || !st.empty()) {
    while (cur) { st.push(cur); cur = cur->right; }
    cur = st.top(); st.pop();
    if (--k == 0) return cur->val;
    cur = cur->left;
  }
  return -1;
}`,
    java: `int kthLargestBST(TreeNode root, int k) {
  Deque<TreeNode> st = new ArrayDeque<>(); TreeNode cur = root;
  while (cur != null || !st.isEmpty()) {
    while (cur != null) { st.push(cur); cur = cur.right; }
    cur = st.pop();
    if (--k == 0) return cur.val;
    cur = cur.left;
  }
  return -1;
}`,
    python: `def kth_largest_bst(root, k):
    st, cur = [], root
    while cur or st:
        while cur: st.append(cur); cur = cur.right
        cur = st.pop(); k -= 1
        if k == 0: return cur.val
        cur = cur.left`,
  },
  "a2z-s14-validate-binary-search-tree": {
    cpp: `bool isValidBST(TreeNode* root, long long lo = LLONG_MIN, long long hi = LLONG_MAX) {
  if (!root) return true;
  if (root->val <= lo || root->val >= hi) return false;
  return isValidBST(root->left, lo, root->val) && isValidBST(root->right, root->val, hi);
}`,
    java: `boolean isValidBST(TreeNode root, long lo, long hi) {
  if (root == null) return true;
  if (root.val <= lo || root.val >= hi) return false;
  return isValidBST(root.left, lo, root.val) && isValidBST(root.right, root.val, hi);
}`,
    python: `def is_valid_bst(root, lo=float("-inf"), hi=float("inf")):
    if not root: return True
    if not (lo < root.val < hi): return False
    return is_valid_bst(root.left, lo, root.val) and is_valid_bst(root.right, root.val, hi)`,
  },
  "a2z-s14-lca-in-a-bst": {
    cpp: `TreeNode* lcaBST(TreeNode* root, int p, int q) {
  while (root) {
    if (p < root->val && q < root->val) root = root->left;
    else if (p > root->val && q > root->val) root = root->right;
    else return root;
  }
  return nullptr;
}`,
    java: `TreeNode lcaBST(TreeNode root, int p, int q) {
  while (root != null) {
    if (p < root.val && q < root.val) root = root.left;
    else if (p > root.val && q > root.val) root = root.right;
    else return root;
  }
  return null;
}`,
    python: `def lca_bst(root, p, q):
    while root:
        if p < root.val and q < root.val: root = root.left
        elif p > root.val and q > root.val: root = root.right
        else: return root`,
  },
  "a2z-s14-construct-bst-from-preorder": {
    cpp: `TreeNode* bstFromPreorder(vector<int>& pre, int& i, int bound) {
  if (i == (int)pre.size() || pre[i] > bound) return nullptr;
  TreeNode* root = new TreeNode(pre[i++]);
  root->left = bstFromPreorder(pre, i, root->val);
  root->right = bstFromPreorder(pre, i, bound);
  return root;
}`,
    java: `int idx = 0;
TreeNode bstFromPreorder(int[] pre, int bound) {
  if (idx == pre.length || pre[idx] > bound) return null;
  TreeNode root = new TreeNode(pre[idx++]);
  root.left = bstFromPreorder(pre, root.val);
  root.right = bstFromPreorder(pre, bound);
  return root;
}`,
    python: `def bst_from_preorder(pre):
    idx = 0
    def build(bound):
        nonlocal idx
        if idx == len(pre) or pre[idx] > bound: return None
        val = pre[idx]; idx += 1
        return TreeNode(val, build(val), build(bound))
    return build(float("inf"))`,
  },
  "a2z-s14-inorder-successor-predecessor": {
    cpp: `TreeNode* inorderSuccessor(TreeNode* root, int key) {
  TreeNode* succ = nullptr;
  while (root) {
    if (key < root->val) { succ = root; root = root->left; }
    else root = root->right;
  }
  return succ;
}`,
    java: `TreeNode inorderSuccessor(TreeNode root, int key) {
  TreeNode succ = null;
  while (root != null) {
    if (key < root.val) { succ = root; root = root.left; }
    else root = root.right;
  }
  return succ;
}`,
    python: `def inorder_successor(root, key):
    succ = None
    while root:
        if key < root.val: succ, root = root, root.left
        else: root = root.right
    return succ`,
  },
  "a2z-s14-bst-iterator-o-h-space": {
    cpp: `class BSTIterator {
  stack<TreeNode*> st;
  void pushLeft(TreeNode* u) { while (u) { st.push(u); u = u->left; } }
public:
  BSTIterator(TreeNode* root) { pushLeft(root); }
  int next() { TreeNode* u = st.top(); st.pop(); pushLeft(u->right); return u->val; }
  bool hasNext() { return !st.empty(); }
};`,
    java: `class BSTIterator {
  Deque<TreeNode> st = new ArrayDeque<>();
  void pushLeft(TreeNode u) { while (u != null) { st.push(u); u = u.left; } }
  BSTIterator(TreeNode root) { pushLeft(root); }
  int next() { TreeNode u = st.pop(); pushLeft(u.right); return u.val; }
  boolean hasNext() { return !st.isEmpty(); }
}`,
    python: `class BSTIterator:
    def __init__(self, root):
        self.st = []; self._push(root)
    def _push(self, u):
        while u: self.st.append(u); u = u.left
    def next(self):
        u = self.st.pop(); self._push(u.right); return u.val
    def has_next(self): return bool(self.st)`,
  },
  "a2z-s14-two-sum-iv-input-is-a-bst": {
    cpp: `bool findTargetBST(TreeNode* root, int k, unordered_set<int>& seen) {
  if (!root) return false;
  if (seen.count(k - root->val)) return true;
  seen.insert(root->val);
  return findTargetBST(root->left, k, seen) || findTargetBST(root->right, k, seen);
}`,
    java: `boolean findTargetBST(TreeNode root, int k, Set<Integer> seen) {
  if (root == null) return false;
  if (seen.contains(k - root.val)) return true;
  seen.add(root.val);
  return findTargetBST(root.left, k, seen) || findTargetBST(root.right, k, seen);
}`,
    python: `def find_target_bst(root, k):
    seen = set()
    def dfs(u):
        if not u: return False
        if k - u.val in seen: return True
        seen.add(u.val)
        return dfs(u.left) or dfs(u.right)
    return dfs(root)`,
  },
  "a2z-s14-recover-bst-swapped-nodes": {
    cpp: `void recoverTree(TreeNode* root) {
  TreeNode *first = nullptr, *second = nullptr, *prev = nullptr;
  function<void(TreeNode*)> inorder = [&](TreeNode* u) {
    if (!u) return;
    inorder(u->left);
    if (prev && prev->val > u->val) { if (!first) first = prev; second = u; }
    prev = u; inorder(u->right);
  };
  inorder(root); if (first && second) swap(first->val, second->val);
}`,
    java: `TreeNode first = null, second = null, prev = null;
void inorderRecover(TreeNode u) {
  if (u == null) return;
  inorderRecover(u.left);
  if (prev != null && prev.val > u.val) { if (first == null) first = prev; second = u; }
  prev = u; inorderRecover(u.right);
}`,
    python: `def recover_tree(root):
    first = second = prev = None
    def inorder(u):
        nonlocal first, second, prev
        if not u: return
        inorder(u.left)
        if prev and prev.val > u.val:
            if not first: first = prev
            second = u
        prev = u; inorder(u.right)
    inorder(root)
    if first and second: first.val, second.val = second.val, first.val`,
  },
};
