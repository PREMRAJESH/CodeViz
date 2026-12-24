export interface TopicConcept {
  title: string;
  explanation: string;
}

export interface TopicPatternRow {
  name: string;
  bestTime: string;
  avgTime: string;
  worstTime: string;
  space: string;
  useCase: string;
}

export interface TopicTheoryNote {
  step: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  coreConcepts: TopicConcept[];
  whenToUse: string[];
  commonPatterns: TopicPatternRow[];
  pitfalls: string[];
  typicalComplexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  dryRunTip: string;
}

export const THEORY_NOTES: readonly TopicTheoryNote[] = [
  {
    step: 1,
    slug: "basics",
    title: "Step 1: Learn the Basics",
    shortTitle: "Basics",
    summary:
      "Every algorithm rests on clean control flow, basic number theory, call-stack recursion, and hash-based counting. Mastering these early removes friction when translating ideas into bug-free C++, Java, or Python.",
    coreConcepts: [
      {
        title: "Control Flow & Branching",
        explanation:
          "Use if/else for range conditions and switch/match for exact discrete values. Always guard edge inputs (0, 1, negatives) before looping.",
      },
      {
        title: "Time & Space Complexity",
        explanation:
          "Big-O measures how operations grow with input size n. Separate best-case (lucky input), average-case (typical input), and worst-case (adversarial input) bounds.",
      },
      {
        title: "Basic Maths & Digit Tricks",
        explanation:
          "Extract digits with n % 10 and n / 10 in O(log10 n). Check divisors only up to sqrt(n) because factors always come in pairs (d, n/d).",
      },
      {
        title: "Hashing for Counting",
        explanation:
          "Trading O(n) memory for a frequency map turns repeated linear scans into O(1) average lookups.",
      },
    ],
    whenToUse: [
      "Counting frequencies, checking duplicates, or printing structured patterns.",
      "Reversing digits, testing palindromes/Armstrong numbers, or computing GCD/LCM.",
      "Reasoning about loops, nested iterations, and base-case recursion.",
    ],
    commonPatterns: [
      { name: "Digit Extraction", bestTime: "O(1)", avgTime: "O(log n)", worstTime: "O(log n)", space: "O(1)", useCase: "Reverse, palindrome, Armstrong" },
      { name: "Euclidean GCD", bestTime: "O(1)", avgTime: "O(log min(a,b))", worstTime: "O(log min(a,b))", space: "O(1)", useCase: "GCD / LCM / fractions" },
      { name: "Trial Division", bestTime: "O(1)", avgTime: "O(√n)", worstTime: "O(√n)", space: "O(1)", useCase: "Primality & divisors" },
      { name: "Frequency Map", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n²)*", space: "O(n)", useCase: "Counts & max/min frequency" },
    ],
    pitfalls: [
      "Integer overflow when reversing 32-bit integers or computing a * b before dividing by GCD.",
      "Missing the base case in recursion, which leads to stack overflow.",
      "Forgetting that prime checks must explicitly reject n <= 1.",
    ],
    typicalComplexity: { best: "O(1) – O(n)", average: "O(log n) – O(n)", worst: "O(n) – O(n²)", space: "O(1) – O(n)" },
    dryRunTip: "Trace n = 0, n = 1, and a negative or single-element input first before testing typical examples.",
  },
  {
    step: 2,
    slug: "sorting",
    title: "Step 2: Sorting Techniques",
    shortTitle: "Sorting",
    summary:
      "Sorting rearranges elements into monotonic order, unlocking O(log n) binary search, fast duplicate grouping, and greedy scheduling. Choosing the right sort depends on input size, stability, memory limits, and nearly-sorted data.",
    coreConcepts: [
      {
        title: "Comparison Lower Bound",
        explanation:
          "Any comparison-based sort needs Ω(n log n) comparisons in the worst case. Quadratic sorts (Bubble, Selection, Insertion) shine only on tiny or nearly-sorted arrays.",
      },
      {
        title: "Stability vs. In-Place",
        explanation:
          "Stable sorts (Merge, Insertion, Bubble) preserve the relative order of equal keys. In-place sorts (Quick, Insertion, Selection, Heap) use O(1) extra heap space.",
      },
      {
        title: "Early Exit Optimization",
        explanation:
          "Bubble Sort and Insertion Sort drop to O(n) best-case time on already-sorted arrays when you stop once no swaps/shifts occur.",
      },
      {
        title: "Divide & Conquer",
        explanation:
          "Merge Sort splits evenly for guaranteed O(n log n) worst case; Quick Sort partitions in place for fast cache locality with O(n²) worst-case pivot risk.",
      },
    ],
    whenToUse: [
      "You need ordered output, k-th smallest/largest elements, or merging intervals.",
      "Two-pointer scans require sorted order to move pointers monotonically.",
      "Counting inversions or reverse pairs by hooking into Merge Sort's merge step.",
    ],
    commonPatterns: [
      { name: "Bubble Sort (early exit)", bestTime: "O(n)", avgTime: "O(n²)", worstTime: "O(n²)", space: "O(1)", useCase: "Teaching & nearly-sorted tiny arrays" },
      { name: "Insertion Sort", bestTime: "O(n)", avgTime: "O(n²)", worstTime: "O(n²)", space: "O(1)", useCase: "Online/tiny/nearly-sorted inputs" },
      { name: "Merge Sort", bestTime: "O(n log n)", avgTime: "O(n log n)", worstTime: "O(n log n)", space: "O(n)", useCase: "Guaranteed bound, linked lists, inversions" },
      { name: "Quick Sort", bestTime: "O(n log n)", avgTime: "O(n log n)", worstTime: "O(n²)", space: "O(log n)", useCase: "Fast in-place general sorting" },
    ],
    pitfalls: [
      "Picking the first/last element as Quick Sort pivot on already-sorted data triggers O(n²) time and deep recursion.",
      "Forgetting to copy the merged temp buffer back into the original slice [lo..hi] in Merge Sort.",
      "Confusing Selection Sort (unstable, minimal swaps) with Insertion Sort (stable, adaptive).",
    ],
    typicalComplexity: { best: "O(n) / O(n log n)", average: "O(n log n)", worst: "O(n log n) / O(n²)", space: "O(1) – O(n)" },
    dryRunTip: "Always test sorting on four inputs: already sorted, reverse sorted, all duplicates, and single element.",
  },
  {
    step: 3,
    slug: "arrays",
    title: "Step 3: Solve Problems on Arrays",
    shortTitle: "Arrays",
    summary:
      "Arrays store contiguous data with O(1) random access, making them the backbone of interviews. Most array problems collapse from O(n²) nested loops to O(n) by carrying state forward with two pointers, prefix sums, hashing, or Kadane's rule.",
    coreConcepts: [
      {
        title: "Prefix Sum + Hash Map",
        explanation:
          "Subarray sum(l..r) = prefix[r] - prefix[l-1]. Storing earliest prefix counts in a hash map solves subarray-sum-equals-K and XOR-equals-K in O(n) average time even with negatives.",
      },
      {
        title: "Kadane's Local-vs-Global Rule",
        explanation:
          "At each index, decide whether to extend the previous subarray or restart at the current value. Drop any running prefix that turns negative.",
      },
      {
        title: "In-Place Partitioning & Reversal",
        explanation:
          "Rotate arrays in O(1) space using three reversals. Partition 0s/1s/2s in one pass using the Dutch National Flag three-pointer invariant.",
      },
      {
        title: "Boyer-Moore Voting",
        explanation:
          "Canceling distinct pairs leaves only a true majority candidate (> n/2 or > n/3) in O(1) space—always verify the candidate with a second pass.",
      },
    ],
    whenToUse: [
      "Finding pairs/triplets/quadruplets summing to a target.",
      "Subarray sums, longest consecutive runs, or interval merging.",
      "Matrix rotations, spiral traversal, and in-place zeroing.",
    ],
    commonPatterns: [
      { name: "Two Pointers", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Sorted pairs, deduplication, rotations" },
      { name: "Hash Map Lookup", bestTime: "O(1)", avgTime: "O(n)", worstTime: "O(n²)*", space: "O(n)", useCase: "Two Sum, longest consecutive" },
      { name: "Kadane's DP", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Max subarray sum" },
      { name: "Merge-based Counting", bestTime: "O(n log n)", avgTime: "O(n log n)", worstTime: "O(n log n)", space: "O(n)", useCase: "Inversions & reverse pairs" },
    ],
    pitfalls: [
      "Using Sliding Window on arrays with negative numbers when sum monotonicity breaks—switch to Prefix Sum + Hash Map.",
      "Forgetting to handle all-negative arrays in Kadane's algorithm (initialize best to arr[0], not 0).",
      "Skipping duplicates improperly in 3-Sum / 4-Sum.",
    ],
    typicalComplexity: { best: "O(n)", average: "O(n) – O(n log n)", worst: "O(n) – O(n²)", space: "O(1) – O(n)" },
    dryRunTip: "When stuck at O(n²), ask: what single summary of [0..i-1] would let me compute index i in O(1)?",
  },
  {
    step: 4,
    slug: "binary-search",
    title: "Step 4: Binary Search",
    shortTitle: "Binary Search",
    summary:
      "Binary Search halves a monotonic search space every step to reach O(log n). Beyond finding targets in sorted arrays, it solves optimization problems via 'binary search on the answer' whenever feasibility flips cleanly from false to true.",
    coreConcepts: [
      {
        title: "Monotonic Predicate",
        explanation:
          "You only need a predicate ok(x) that looks like [F, F, F, T, T, T]. Binary search finds the exact boundary where feasibility switches.",
      },
      {
        title: "Overflow-Safe Midpoint",
        explanation:
          "Always compute mid = lo + (hi - lo) / 2 instead of (lo + hi) / 2 to prevent signed integer overflow in C++ and Java.",
      },
      {
        title: "Lower & Upper Bounds",
        explanation:
          "Lower bound returns the first index >= x; upper bound returns the first index > x. Together they give occurrence count = upper - lower.",
      },
      {
        title: "Search on Answer Space",
        explanation:
          "For problems like Koko Eating Bananas, Book Allocation, or Aggressive Cows, binary search the candidate answer range and check feasibility greedily in O(n).",
      },
    ],
    whenToUse: [
      "Input is sorted (or rotated sorted) and asks for an element, floor, ceil, or peak.",
      "Prompt asks to 'minimize the maximum' or 'maximize the minimum'.",
      "Matrix rows/columns are sorted and you want faster than O(m·n).",
    ],
    commonPatterns: [
      { name: "Classic 1D Search", bestTime: "O(1)", avgTime: "O(log n)", worstTime: "O(log n)", space: "O(1)", useCase: "Find target, bounds, peak" },
      { name: "Rotated Array Search", bestTime: "O(1)", avgTime: "O(log n)", worstTime: "O(n) dup", space: "O(1)", useCase: "Identify sorted half each step" },
      { name: "BS on Answer", bestTime: "O(n)", avgTime: "O(n log R)", worstTime: "O(n log R)", space: "O(1)", useCase: "Capacity, distance, kth element" },
      { name: "2D Staircase / Flatten", bestTime: "O(1)", avgTime: "O(log(mn))", worstTime: "O(m + n)", space: "O(1)", useCase: "Sorted matrix queries" },
    ],
    pitfalls: [
      "Infinite loops from mixing inclusive/exclusive bounds (lo < hi vs lo <= hi) with mid vs mid+1/mid-1.",
      "Duplicates in rotated sorted arrays hide which half is sorted—shrink both ends (lo++, hi--) when arr[lo] == arr[mid] == arr[hi].",
      "Setting the wrong initial answer range [lo, hi] (e.g., forgetting single-item min or total-sum max).",
    ],
    typicalComplexity: { best: "O(1)", average: "O(log n)", worst: "O(log n) / O(n log R)", space: "O(1)" },
    dryRunTip: "Write down the exact loop invariant: what is ALWAYS true of elements left of lo and right of hi?",
  },
  {
    step: 5,
    slug: "strings",
    title: "Step 5: Strings (Basic & Medium)",
    shortTitle: "Strings",
    summary:
      "Strings behave like character arrays over a small, bounded alphabet (often 26 lowercase letters or 128 ASCII chars). That fixed alphabet makes frequency arrays O(1) space and turns palindrome/matching checks into clean linear scans.",
    coreConcepts: [
      {
        title: "Fixed-Alphabet Counting",
        explanation:
          "Use int freq[26] instead of a hash map for lowercase English letters—guaranteed O(1) space and faster cache performance.",
      },
      {
        title: "Expand Around Center",
        explanation:
          "Every palindrome grows symmetrically from 2n-1 centers (odd + even lengths), yielding O(n²) worst-case time and O(1) space.",
      },
      {
        title: "Immutability & Builders",
        explanation:
          "Repeated string concatenation in Java/Python is O(n²). Accumulate characters in a StringBuilder or list and join once at the end.",
      },
      {
        title: "Bijection / Isomorphism",
        explanation:
          "Two strings are isomorphic only if the character mapping is one-to-one in BOTH directions.",
      },
    ],
    whenToUse: [
      "Anagrams, isomorphic strings, frequency sorting, and Roman numeral conversions.",
      "Balancing parentheses depth or reversing word order cleanly.",
      "Substring parsing (atoi) and longest common prefix / palindromic substring.",
    ],
    commonPatterns: [
      { name: "Two-Pointer Scan", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Palindrome, reverse words, trim" },
      { name: "Alphabet Freq Array", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Anagram, isomorphism, counts" },
      { name: "Expand Center", bestTime: "O(n)", avgTime: "O(n²)", worstTime: "O(n²)", space: "O(1)", useCase: "Longest palindromic substring" },
    ],
    pitfalls: [
      "Checking only s → t mapping without verifying t → s in isomorphic strings.",
      "Forgetting leading whitespace, optional +/- signs, and 32-bit clamping in atoi.",
      "Using += on strings inside loops in Java/Python.",
    ],
    typicalComplexity: { best: "O(1) – O(n)", average: "O(n)", worst: "O(n) – O(n²)", space: "O(1) – O(n)" },
    dryRunTip: "Check empty string, single char, all identical chars, and whitespace-heavy inputs.",
  },
  {
    step: 6,
    slug: "linked-list",
    title: "Step 6: Linked List",
    shortTitle: "Linked List",
    summary:
      "Linked lists chain heap-allocated nodes via pointers instead of contiguous memory. Inserts/deletes at known pointers are O(1), while random access is O(n). Almost every interview problem reduces to dummy heads, pointer rewiring, or Floyd's slow/fast pointers.",
    coreConcepts: [
      {
        title: "Dummy (Sentinel) Head",
        explanation:
          "Attaching a temporary dummy node before head eliminates special-case bugs when inserting, deleting, or reversing the first node.",
      },
      {
        title: "Three-Pointer Reversal",
        explanation:
          "Save next = curr.next before rewiring curr.next = prev, then shift prev and curr forward. Reverses in O(n) time and O(1) space.",
      },
      {
        title: "Tortoise & Hare (Slow / Fast)",
        explanation:
          "Moving slow by 1 and fast by 2 finds the middle in one pass, detects cycles in O(1) space, and locates the cycle entry by resetting one pointer to head.",
      },
      {
        title: "Singly vs. Doubly Linked",
        explanation:
          "DLL nodes carry both prev and next pointers, enabling O(1) deletion of an arbitrary node reference—essential for LRU/LFU caches.",
      },
    ],
    whenToUse: [
      "In-place reversal, k-group reversal, or checking palindromes without extra arrays.",
      "Cycle detection, intersection discovery, or removing the N-th node from the end.",
      "Merging sorted lists, sorting lists with Merge Sort, or flattening multi-level lists.",
    ],
    commonPatterns: [
      { name: "Three-Pointer Rewire", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Reverse full / sublist / k-group" },
      { name: "Slow / Fast Pointers", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Middle, cycle, cycle start" },
      { name: "Merge Sort on LL", bestTime: "O(n log n)", avgTime: "O(n log n)", worstTime: "O(n log n)", space: "O(log n)", useCase: "Stable sorting without random access" },
    ],
    pitfalls: [
      "Dereferencing fast.next.next without guarding fast != null && fast.next != null.",
      "Losing the rest of the list by overwriting curr.next before caching it.",
      "Forgetting to sever tail.next = null, accidentally creating a cycle.",
    ],
    typicalComplexity: { best: "O(1) – O(n)", average: "O(n)", worst: "O(n) – O(n log n)", space: "O(1)" },
    dryRunTip: "Draw the boxes and arrows for 0 nodes, 1 node, and 2 nodes—if those work, n nodes usually work.",
  },
  {
    step: 7,
    slug: "recursion",
    title: "Step 7: Recursion & Backtracking",
    shortTitle: "Recursion",
    summary:
      "Recursion explores a decision tree by solving smaller subproblems; backtracking adds the 'choose → explore → undo' rhythm so a single shared path explores all valid configurations while pruning invalid branches early.",
    coreConcepts: [
      {
        title: "Base Case & Recurrence",
        explanation:
          "Every call must shrink the remaining work toward a clear base case. Without progress, the call stack overflows.",
      },
      {
        title: "Pick / Not-Pick Pattern",
        explanation:
          "Generate all subsets/subsequences cleanly by branching into taking arr[i] and skipping arr[i]—2^n leaves total.",
      },
      {
        title: "Choose → Explore → Undo",
        explanation:
          "Mutate shared state (current list, visited grid, queen columns), recurse deeper, and restore state cleanly on return.",
      },
      {
        title: "Pruning & Deduplication",
        explanation:
          "Sort input first so you can skip duplicate siblings (i > start && nums[i] == nums[i-1]) and cut impossible sums early.",
      },
    ],
    whenToUse: [
      "Prompt asks for 'all possible' subsets, combinations, permutations, or paths.",
      "Constraint satisfaction puzzles: N-Queens, Sudoku, Word Search, Rat in a Maze.",
      "Expression generation such as valid parentheses or palindrome partitioning.",
    ],
    commonPatterns: [
      { name: "Subsets (Pick/Skip)", bestTime: "O(2^n)", avgTime: "O(n·2^n)", worstTime: "O(n·2^n)", space: "O(n)", useCase: "Power set, subset sums" },
      { name: "Permutations", bestTime: "O(n!)", avgTime: "O(n·n!)", worstTime: "O(n·n!)", space: "O(n)", useCase: "All orderings" },
      { name: "Constraint Backtrack", bestTime: "Pruned", avgTime: "O(k^d)", worstTime: "O(n!)", space: "O(n)", useCase: "N-Queens, Sudoku, Maze" },
    ],
    pitfalls: [
      "Pushing a mutable list reference to results instead of copying it at the base case.",
      "Forgetting to undo visited[r][c] = false on backtrack in grid searches.",
      "Generating duplicate combinations when input contains repeated values.",
    ],
    typicalComplexity: { best: "Pruned / O(n)", average: "O(2^n) – O(n!)", worst: "O(n·2^n) / O(n!)", space: "O(n) stack" },
    dryRunTip: "Sketch the top 2 levels of the recursion tree for n=3 and verify what each parameter means.",
  },
  {
    step: 8,
    slug: "bit-manipulation",
    title: "Step 8: Bit Manipulation & Maths",
    shortTitle: "Bit Manipulation",
    summary:
      "Operating directly on binary bits replaces loops and hash maps with single CPU instructions. XOR cancels duplicates, n & (n - 1) clears the lowest set bit, and fast exponentiation / Sieve of Eratosthenes accelerate number theory dramatically.",
    coreConcepts: [
      {
        title: "XOR Cancellation",
        explanation:
          "x ^ x = 0 and x ^ 0 = x, and XOR is commutative & associative. Paired values disappear, isolating single odd-occurring numbers in O(1) space.",
      },
      {
        title: "Brian Kernighan's Trick",
        explanation:
          "n & (n - 1) strips the rightmost set bit. Counting loop iterations counts set bits in O(popcount) and tests power-of-two in O(1).",
      },
      {
        title: "Binary Exponentiation",
        explanation:
          "Square the base and halve the exponent each step to compute base^exp (mod M) in O(log exp) instead of O(exp).",
      },
      {
        title: "Sieve of Eratosthenes",
        explanation:
          "Mark multiples starting from p² up to n to find every prime in [2..n] in O(n log log n) time.",
      },
    ],
    whenToUse: [
      "Checking/setting/clearing i-th bit, odd-occurrence problems, or XOR subarrays.",
      "Generating all subsets via bitmasks (0 to 2^n - 1) for n <= 20.",
      "Fast prime queries, prime factorization, or modular power calculations.",
    ],
    commonPatterns: [
      { name: "Bitmask Ops", bestTime: "O(1)", avgTime: "O(1)", worstTime: "O(1)", space: "O(1)", useCase: "Test/set/clear bit, power of 2" },
      { name: "XOR Reduction", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Single/two odd elements" },
      { name: "Binary Exp", bestTime: "O(1)", avgTime: "O(log exp)", worstTime: "O(log exp)", space: "O(1)", useCase: "pow(x, n) mod M" },
      { name: "Sieve", bestTime: "O(n log log n)", avgTime: "O(n log log n)", worstTime: "O(n log log n)", space: "O(n)", useCase: "All primes up to n" },
    ],
    pitfalls: [
      "Operator precedence bugs: == binds tighter than & and ^ in C++/Java—always parenthesize (n & 1) == 0.",
      "Shifting past 31 bits on a signed 32-bit int; use 1LL << i or long.",
      "Negating INT_MIN overflows signed 32-bit integer range.",
    ],
    typicalComplexity: { best: "O(1)", average: "O(log n) – O(n)", worst: "O(n) / O(n log log n)", space: "O(1) – O(n)" },
    dryRunTip: "Write 8-bit binary rows stacked vertically for n, n-1, and -n to see masks immediately.",
  },
  {
    step: 9,
    slug: "stack-queue",
    title: "Step 9: Stack and Queues",
    shortTitle: "Stack & Queue",
    summary:
      "Stacks (LIFO) remember the most recent unfinished context; queues (FIFO) process work fairly in arrival order. Monotonic stacks and deques unlock O(n) amortized answers for Next Greater Element, Histogram Area, Trapping Rain Water, and Sliding Window Max.",
    coreConcepts: [
      {
        title: "Monotonic Stack Invariant",
        explanation:
          "Maintain stack elements strictly increasing or decreasing. Each element is pushed once and popped at most once → O(n) total time.",
      },
      {
        title: "Monotonic Deque",
        explanation:
          "Combine front eviction (expired window indices) with back eviction (dominated smaller values) to track sliding window maximum in O(n).",
      },
      {
        title: "Expression Conversion",
        explanation:
          "Operator precedence rules map cleanly onto a stack for infix/postfix/prefix conversions and balanced bracket validation.",
      },
      {
        title: "O(1) Cache Design (LRU/LFU)",
        explanation:
          "Pair a hash map (key → node) with a doubly linked list so lookup, promote-to-front, and eviction all execute in O(1).",
      },
    ],
    whenToUse: [
      "Finding the nearest greater/smaller element to the left or right.",
      "Nested structures, collisions (asteroids), undo history, or expression parsing.",
      "Bounded windows, stock spans, trapping rain water, and LRU/LFU caches.",
    ],
    commonPatterns: [
      { name: "Bracket / Expression Stack", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(n)", useCase: "Valid parens, infix→postfix" },
      { name: "Monotonic Stack", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(n)", useCase: "NGE, histogram, subarray mins" },
      { name: "Monotonic Deque", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(k)", useCase: "Sliding window max/min" },
      { name: "Hash + DLL Cache", bestTime: "O(1)", avgTime: "O(1)", worstTime: "O(1)", space: "O(cap)", useCase: "LRU / LFU cache" },
    ],
    pitfalls: [
      "Handling duplicates asymmetrically in Sum of Subarray Minimums (use < on one side and <= on the other to avoid double counting).",
      "Forgetting to drain/check the remaining stack after the loop ends.",
      "Storing values instead of indices when distance/width calculation is required.",
    ],
    typicalComplexity: { best: "O(1) – O(n)", average: "O(n)", worst: "O(n)", space: "O(n)" },
    dryRunTip: "Because every element is pushed once and popped once, always prove amortized O(n) by counting pops.",
  },
  {
    step: 10,
    slug: "sliding-window-two-pointer",
    title: "Step 10: Sliding Window & Two Pointer",
    shortTitle: "Sliding Window",
    summary:
      "When a window's validity is monotonic (expanding can break it, shrinking restores it), two pointers sweep the array once without restarting from scratch—dropping O(n²) substring/subarray problems to O(n).",
    coreConcepts: [
      {
        title: "Fixed-Size Window",
        explanation:
          "Add arr[r] and subtract arr[r-k] to maintain rolling sums or counts in O(1) per step.",
      },
      {
        title: "Variable Expand / Shrink Window",
        explanation:
          "Expand r to include new data; while the constraint is violated, shrink l forward. Update best answer when valid.",
      },
      {
        title: "AtMost(K) − AtMost(K−1)",
        explanation:
          "Counting subarrays with EXACTLY K distinct items/odd numbers isn't monotonic—subtract two monotonic atMost() passes instead!",
      },
      {
        title: "Window Validity Counter",
        explanation:
          "Track a single integer `formed` (or `maxFreq`) so checking window validity is O(1) instead of rescanning the frequency map.",
      },
    ],
    whenToUse: [
      "Contiguous subarray/substring with length, sum (non-negative), or distinct-count constraint.",
      "Problems asking for longest/shortest/count of valid contiguous segments.",
    ],
    commonPatterns: [
      { name: "Fixed Window", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Max sum of size k, cards" },
      { name: "Expand / Shrink", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(k)", useCase: "Unique chars, flips, fruits" },
      { name: "AtMost Diff", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(k)", useCase: "Exactly K distinct / nice subarrays" },
    ],
    pitfalls: [
      "Applying shrinking window logic when negative numbers exist (shrinking might increase the sum!).",
      "Updating the best answer while the window is invalid instead of after the while-shrink loop finishes.",
      "Confusing subsequence (non-contiguous) with subarray/substring (contiguous).",
    ],
    typicalComplexity: { best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(1) – O(k)" },
    dryRunTip: "Check whether both pointers only move forward—if so, total iterations are strictly <= 2n.",
  },
  {
    step: 11,
    slug: "heaps",
    title: "Step 11: Heaps & Priority Queues",
    shortTitle: "Heaps",
    summary:
      "A binary heap is a complete binary tree stored flat inside an array where every parent dominates its children. It delivers O(1) peek, O(log n) push/pop, and O(n) bottom-up construction—powering top-K queries, streaming medians, and Dijkstra.",
    coreConcepts: [
      {
        title: "Array Indexing Formula",
        explanation:
          "For index i: left = 2i + 1, right = 2i + 2, parent = floor((i - 1) / 2). Zero pointer overhead, great cache locality.",
      },
      {
        title: "O(n) Build-Heap (Floyd)",
        explanation:
          "Running sift-down bottom-up from n/2 - 1 down to 0 builds a valid heap in O(n) time, not O(n log n).",
      },
      {
        title: "Bounded Size-K Heap",
        explanation:
          "To find the K-th largest element, maintain a MIN-heap of size K. Evicting the smallest keeps the top K candidates in O(n log k).",
      },
      {
        title: "Two-Heap Streaming Median",
        explanation:
          "Split the stream into a max-heap (lower half) and a min-heap (upper half) balanced within 1 element for O(1) median queries.",
      },
    ],
    whenToUse: [
      "Repeatedly extracting the smallest/largest item as values arrive dynamically.",
      "K-th largest/smallest, K most frequent, merging K sorted lists.",
      "Scheduling tasks with cooldowns, median from data stream, and Dijkstra/Prim.",
    ],
    commonPatterns: [
      { name: "Heapify / Heap Sort", bestTime: "O(n log n)", avgTime: "O(n log n)", worstTime: "O(n log n)", space: "O(1)", useCase: "In-place guaranteed sort" },
      { name: "Top-K Min/Max Heap", bestTime: "O(n)", avgTime: "O(n log k)", worstTime: "O(n log k)", space: "O(k)", useCase: "Kth largest, top K frequent" },
      { name: "K-Way Merge", bestTime: "O(N)", avgTime: "O(N log k)", worstTime: "O(N log k)", space: "O(k)", useCase: "Merge K sorted lists/arrays" },
      { name: "Two Heaps", bestTime: "O(1) med", avgTime: "O(log n) add", worstTime: "O(log n) add", space: "O(n)", useCase: "Running median" },
    ],
    pitfalls: [
      "Using a max-heap when you want a bounded size-K min-heap (and vice versa).",
      "Forgetting C++ priority_queue defaults to MAX-heap while Java/Python heapq default to MIN-heap.",
      "Assuming a heap keeps the entire array sorted—only the root is guaranteed extreme.",
    ],
    typicalComplexity: { best: "O(1) peek / O(n) build", average: "O(n log k)", worst: "O(n log n)", space: "O(k) – O(n)" },
    dryRunTip: "When you see 'K largest' or 'merge K sorted', think min-heap of size K immediately.",
  },
  {
    step: 12,
    slug: "greedy",
    title: "Step 12: Greedy Algorithms",
    shortTitle: "Greedy",
    summary:
      "Greedy algorithms make the locally best decision at each step and never look back. They are fast (often O(n log n) after sorting) and simple, but ONLY correct when the problem obeys the greedy-choice property and optimal substructure.",
    coreConcepts: [
      {
        title: "Exchange Argument",
        explanation:
          "Prove a greedy rule works by showing that swapping any other choice with the greedy choice never worsens the final outcome.",
      },
      {
        title: "Sort-Then-Sweep",
        explanation:
          "Interval problems almost always sort by end time (max non-overlapping meetings) or start time (merge overlapping intervals).",
      },
      {
        title: "Reachability Horizon",
        explanation:
          "In Jump Game / Candy / Gas Station, maintain the farthest reachable index or running balance rather than exploring every path.",
      },
      {
        title: "Greedy vs. DP Boundary",
        explanation:
          "Fractional Knapsack is greedy (ratio works); 0/1 Knapsack and arbitrary coin denominations break greedy and require DP.",
      },
    ],
    whenToUse: [
      "Interval scheduling, minimum platforms, job sequencing with deadlines.",
      "Fractional knapsack, assigning cookies, lemonade change, jump game.",
      "When you can prove a local choice dominates all alternatives.",
    ],
    commonPatterns: [
      { name: "Sort by End Time", bestTime: "O(n log n)", avgTime: "O(n log n)", worstTime: "O(n log n)", space: "O(1) – O(n)", useCase: "Max meetings, min arrows" },
      { name: "Two-Pointer Greedy", bestTime: "O(n log n)", avgTime: "O(n log n)", worstTime: "O(n log n)", space: "O(1)", useCase: "Assign cookies, boats" },
      { name: "Farthest Reach", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Jump Game I/II, gas station" },
    ],
    pitfalls: [
      "Assuming greedy works on Coin Change with arbitrary coins (e.g., [1,3,4] target 6: greedy picks 4+1+1=3, DP picks 3+3=2).",
      "Sorting intervals by start time instead of end time for maximum non-overlapping meetings.",
      "Forgetting a quick counterexample check before committing to a greedy rule.",
    ],
    typicalComplexity: { best: "O(n)", average: "O(n log n)", worst: "O(n log n)", space: "O(1) – O(n)" },
    dryRunTip: "Always try to BREAK your greedy rule with a small adversarial counterexample (3–4 items).",
  },
  {
    step: 13,
    slug: "binary-trees",
    title: "Step 13: Binary Trees",
    shortTitle: "Binary Trees",
    summary:
      "Binary trees model hierarchical data with at most two children per node. Nearly every tree problem resolves cleanly via post-order DFS returning computed values upward, or level-order BFS using a queue.",
    coreConcepts: [
      {
        title: "DFS Traversals (In / Pre / Post)",
        explanation:
          "Preorder processes root before children (serialize/copy); Inorder visits sorted order in BSTs; Postorder gathers child results first (height, diameter, LCA).",
      },
      {
        title: "BFS Level Order & Views",
        explanation:
          "Track queue size per level for zigzag, right/left view, width, and vertical-coordinate (col, row) projections.",
      },
      {
        title: "Return vs. Global Best",
        explanation:
          "For Diameter and Max Path Sum, return the best single-branch gain upward while updating a global variable with the combined left + node + right arch.",
      },
      {
        title: "Morris Threading",
        explanation:
          "Temporarily thread the inorder predecessor's right pointer to the current node for O(1) auxiliary space traversal.",
      },
    ],
    whenToUse: [
      "Tree height, balance check, diameter, path sum, symmetry, or LCA.",
      "Level-order views (top, bottom, left, right, boundary, zigzag).",
      "Building trees from Pre+In / Post+In traversals or serialize/deserialize.",
    ],
    commonPatterns: [
      { name: "DFS (Recursion / Stack)", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(h)", useCase: "Height, LCA, path sum, diameter" },
      { name: "BFS Queue", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(w)", useCase: "Level order, views, burn tree" },
      { name: "Morris Traversal", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Constant-space inorder/preorder" },
    ],
    pitfalls: [
      "Computing height repeatedly inside a recursion (turns O(n) into O(n²))—combine into a single bottom-up pass.",
      "Confusing skewed tree space O(n) with balanced tree space O(log n).",
      "Forgetting negative node values when computing Maximum Path Sum (clamp negative child branches to 0).",
    ],
    typicalComplexity: { best: "O(n)", average: "O(n)", worst: "O(n)", space: "O(h) (log n – n)" },
    dryRunTip: "Solve tree problems by stating clearly: 'If left returns X and right returns Y, this node returns ...'.",
  },
  {
    step: 14,
    slug: "bst",
    title: "Step 14: Binary Search Trees",
    shortTitle: "BST",
    summary:
      "A BST enforces left < node < right at EVERY node—not just immediate children. That ordering invariant makes search, insert, delete, floor/ceil, and LCA run in O(h) time (O(log n) balanced, O(n) skewed) and guarantees sorted inorder output.",
    coreConcepts: [
      {
        title: "Strict Range Validation",
        explanation:
          "Pass (minBound, maxBound) down every recursive call. Checking only immediate children misses deep invariant violations.",
      },
      {
        title: "Sorted Inorder Property",
        explanation:
          "Inorder traversal yields strictly ascending values—solve K-th smallest, BST validation, Two Sum IV, and Recover BST effortlessly.",
      },
      {
        title: "O(h) Controlled Iterator",
        explanation:
          "Keep a stack of left spines (next) and right spines (before) to simulate sorted two-pointers in O(h) space instead of O(n).",
      },
      {
        title: "Three Deletion Cases",
        explanation:
          "Leaf → remove; one child → bypass; two children → replace with inorder successor (min of right subtree) and delete successor.",
      },
    ],
    whenToUse: [
      "Ordered search, insert, delete, floor/ceil, or predecessor/successor.",
      "LCA in a BST (split point where p and q diverge).",
      "Validating, recovering two swapped nodes, or finding the largest BST inside a BT.",
    ],
    commonPatterns: [
      { name: "Root-to-Leaf Pruning", bestTime: "O(1)", avgTime: "O(log n)", worstTime: "O(n)", space: "O(1) iter", useCase: "Search, insert, ceil/floor, LCA" },
      { name: "Inorder / Reverse Inorder", bestTime: "O(k)", avgTime: "O(h + k)", worstTime: "O(n)", space: "O(h)", useCase: "Kth smallest/largest, recover" },
      { name: "Bounded Stack Iterator", bestTime: "O(1) amort", avgTime: "O(1) amort", worstTime: "O(h)", space: "O(h)", useCase: "BST Iterator, Two Sum IV" },
    ],
    pitfalls: [
      "Validating only node.left.val < node.val < node.right.val instead of propagating full (min, max) bounds.",
      "Using 32-bit int sentinel bounds when node values can equal INT_MIN or INT_MAX—use long or null.",
      "Assuming height is always log n; unbalanced inserts degrade BSTs to O(n) linked lists.",
    ],
    typicalComplexity: { best: "O(1) – O(log n)", average: "O(log n)", worst: "O(n) skewed", space: "O(1) – O(h)" },
    dryRunTip: "Whenever a problem says 'BST', immediately ask: does sorting/pruning cut one entire subtree?",
  },
  {
    step: 15,
    slug: "graphs",
    title: "Step 15: Graphs",
    shortTitle: "Graphs",
    summary:
      "Graphs generalize trees with arbitrary connections, cycles, directions, and weights. Most graph problems pick one clean tool: BFS for unweighted shortest paths, DFS/Topo for dependencies & cycles, Dijkstra/Bellman-Ford for weighted shortest paths, and DSU/MST for connectivity.",
    coreConcepts: [
      {
        title: "BFS vs. DFS",
        explanation:
          "BFS explores in expanding distance rings → guaranteed shortest path in unweighted graphs and multi-source spreads (Rotting Oranges). DFS excels at components, cycles, bridges, and topological ordering.",
      },
      {
        title: "Topological Sort (Kahn's BFS)",
        explanation:
          "Repeatedly peel vertices with indegree 0. If fewer than V vertices are output, the directed graph contains a cycle.",
      },
      {
        title: "Shortest Paths Matrix",
        explanation:
          "Unweighted → BFS O(V+E). Non-negative weights → Dijkstra O((V+E) log V). Negative weights/cycles → Bellman-Ford O(VE). All-pairs → Floyd-Warshall O(V³).",
      },
      {
        title: "Disjoint Set Union (DSU)",
        explanation:
          "Path compression + union by rank/size merges and queries connected components in near-constant O(α(V)) amortized time—core to Kruskal's MST.",
      },
    ],
    whenToUse: [
      "Grids/islands, spreading simulations, or shortest unweighted hops.",
      "Prerequisites/scheduling (DAG topological order) or cycle detection.",
      "Weighted routing, minimum spanning trees, dynamic connectivity, SCCs, and bridges.",
    ],
    commonPatterns: [
      { name: "BFS / Multi-Source BFS", bestTime: "O(V+E)", avgTime: "O(V+E)", worstTime: "O(V+E)", space: "O(V)", useCase: "Unweighted shortest path, oranges" },
      { name: "DFS / Kahn's Topo", bestTime: "O(V+E)", avgTime: "O(V+E)", worstTime: "O(V+E)", space: "O(V)", useCase: "Cycles, courses, bipartite, SCC" },
      { name: "Dijkstra (Min-Heap)", bestTime: "O(V+E)", avgTime: "O((V+E) log V)", worstTime: "O((V+E) log V)", space: "O(V)", useCase: "Non-negative shortest path" },
      { name: "DSU / Kruskal MST", bestTime: "O(E)", avgTime: "O(E log E)", worstTime: "O(E log E)", space: "O(V)", useCase: "Components, MST, merge accounts" },
    ],
    pitfalls: [
      "Using Dijkstra on graphs with negative edge weights (it locks in suboptimal distances early).",
      "Marking a node visited when POPPING from BFS queue instead of when PUSHING (causes duplicate queue bloat).",
      "Forgetting disconnected components—loop i from 0 to V-1 to launch BFS/DFS from every unvisited node.",
    ],
    typicalComplexity: { best: "O(V+E)", average: "O(V+E) – O(E log V)", worst: "O(V·E) / O(V³)", space: "O(V+E)" },
    dryRunTip: "Pick the algorithm directly from edge properties: unweighted? → BFS. Non-negative weights? → Dijkstra. Negative weights? → Bellman-Ford.",
  },
  {
    step: 16,
    slug: "dp",
    title: "Step 16: Dynamic Programming",
    shortTitle: "DP",
    summary:
      "DP eliminates redundant work when a problem has overlapping subproblems and optimal substructure. Every DP solution follows a reliable 4-stage ladder: Recursion → Memoization (top-down) → Tabulation (bottom-up) → Space Optimization.",
    coreConcepts: [
      {
        title: "Define State & Transition First",
        explanation:
          "Write in plain English what dp[i] or dp[i][j] means BEFORE writing code. Clear state definition turns transitions into simple choices (pick/skip, min/max, sum).",
      },
      {
        title: "4-Step Optimization Ladder",
        explanation:
          "Start with a brute recursive recurrence, cache repeated states (memoization), flip to loops (tabulation), and keep only the previous row/variables (space-opt).",
      },
      {
        title: "Classic DP Families",
        explanation:
          "1D (stairs/frog/robber), Grid (paths/triangle), Subsets/Knapsack (0/1 & unbounded), Strings (LCS/Edit Distance), Stocks (state machine), LIS, and Partition DP (MCM/burst balloons).",
      },
      {
        title: "Space Optimization Rule",
        explanation:
          "If dp[i] depends only on dp[i-1] (or row i depends only on row i-1), collapse O(n·m) space to O(m) or O(1). For 0/1 Knapsack iterate capacity right-to-left.",
      },
    ],
    whenToUse: [
      "Prompt asks for count of ways, min/max cost, or longest/shortest valid choice.",
      "Greedy fails on small counterexamples and brute recursion repeats identical states.",
    ],
    commonPatterns: [
      { name: "1D Rolling DP", bestTime: "O(n)", avgTime: "O(n)", worstTime: "O(n)", space: "O(1)", useCase: "Climbing stairs, frog, robber" },
      { name: "2D Grid / String DP", bestTime: "O(mn)", avgTime: "O(mn)", worstTime: "O(mn)", space: "O(min(m,n))", useCase: "LCS, edit distance, grid paths" },
      { name: "Knapsack / Subset", bestTime: "O(nW)", avgTime: "O(nW)", worstTime: "O(nW)", space: "O(W)", useCase: "Target sum, coin change, rod cut" },
      { name: "Partition / Interval DP", bestTime: "O(n³)", avgTime: "O(n³)", worstTime: "O(n³)", space: "O(n²)", useCase: "MCM, burst balloons, stick cut" },
    ],
    pitfalls: [
      "Iterating capacity left-to-right in 1D 0/1 Knapsack (accidentally turns it into unbounded knapsack!).",
      "Forgetting base cases or sentinel values like INF for impossible states in min-cost DP.",
      "In stock DP, mixing buy/sell states or off-by-one cooldown jumps (i + 2).",
    ],
    typicalComplexity: { best: "O(n)", average: "O(n·W) / O(n·m)", worst: "O(n³)", space: "O(1) – O(n·m)" },
    dryRunTip: "Never jump straight to space optimization—verify memoization first, then tabulate, then compress.",
  },
  {
    step: 17,
    slug: "tries",
    title: "Step 17: Tries",
    shortTitle: "Tries",
    summary:
      "A Trie (prefix tree) shares common prefixes across strings or binary representations. Lookups depend only on word length L—O(L)—making prefix queries, autocomplete, distinct substrings, and maximum XOR pairs blazingly fast.",
    coreConcepts: [
      {
        title: "Prefix Sharing Nodes",
        explanation:
          "Each node stores child links (26 letters or 2 bits) plus end/prefix counters. Shared prefixes occupy a single path from root.",
      },
      {
        title: "Counts vs. Booleans",
        explanation:
          "Replace `isEnd` with `endsHere` and `prefixCount` to support countWordsEqualTo, countWordsStartingWith, and erase in O(L).",
      },
      {
        title: "Binary XOR Trie (0 / 1)",
        explanation:
          "Insert 32-bit integers from MSB (bit 31) down to LSB (bit 0). To maximize XOR, greedily walk the opposite bit at every level in O(32) = O(1).",
      },
    ],
    whenToUse: [
      "Autocomplete, dictionary prefix checks, or counting distinct substrings.",
      "Finding the maximum XOR pair or answering offline XOR limit queries.",
    ],
    commonPatterns: [
      { name: "Alphabet Trie", bestTime: "O(L)", avgTime: "O(L)", worstTime: "O(L)", space: "O(Σ·N)", useCase: "Insert, search, startsWith, erase" },
      { name: "Bitwise XOR Trie", bestTime: "O(32)", avgTime: "O(32)", worstTime: "O(32)", space: "O(32·N)", useCase: "Max XOR of two numbers / queries" },
    ],
    pitfalls: [
      "Forgetting to check `node.isEnd` in full-word search (confusing prefix match with word match).",
      "Iterating bit tries from LSB to MSB instead of MSB to LSB (highest bit dominates XOR value!).",
      "Memory bloat from allocating full 26-pointer arrays on sparse alphabets.",
    ],
    typicalComplexity: { best: "O(L)", average: "O(L)", worst: "O(L)", space: "O(total chars)" },
    dryRunTip: "Check the exact distinction between search('app') and startsWith('app') when only 'apple' is stored.",
  },
  {
    step: 18,
    slug: "advanced-strings",
    title: "Step 18: Advanced Strings",
    shortTitle: "Adv. Strings",
    summary:
      "Naive substring matching takes O(n·m) because a mismatch discards all partial progress. KMP, Z-Algorithm, and Rabin-Karp reuse prefix/hash structure to guarantee O(n + m) linear-time matching even on adversarial repeating strings.",
    coreConcepts: [
      {
        title: "KMP & LPS Array",
        explanation:
          "LPS[i] stores the length of the longest proper prefix of pat[0..i] that is also a suffix. On mismatch, jump j = lps[j-1]—text pointer i never moves backward.",
      },
      {
        title: "Z-Algorithm",
        explanation:
          "Concatenate pattern + '$' + text and compute Z[i] (longest match starting at i with the string prefix). Any index with Z[i] == |pattern| is an exact hit.",
      },
      {
        title: "Rabin-Karp Rolling Hash",
        explanation:
          "Update the polynomial window hash in O(1) as you slide. Always verify actual characters on hash equality to eliminate false collisions.",
      },
      {
        title: "Stack-Free Bracket Balance",
        explanation:
          "Minimum reversals/additions to balance brackets need only open/unmatched counters in O(n) time and O(1) space.",
      },
    ],
    whenToUse: [
      "Exact pattern search in large texts, repeated string matching, or shortest palindrome.",
      "Counting/finding longest happy prefix (proper prefix == suffix).",
    ],
    commonPatterns: [
      { name: "KMP (LPS)", bestTime: "O(n)", avgTime: "O(n + m)", worstTime: "O(n + m)", space: "O(m)", useCase: "Exact match, shortest palindrome" },
      { name: "Z-Algorithm", bestTime: "O(n + m)", avgTime: "O(n + m)", worstTime: "O(n + m)", space: "O(n + m)", useCase: "Pattern match, prefix LCP" },
      { name: "Rabin-Karp", bestTime: "O(n + m)", avgTime: "O(n + m)", worstTime: "O(n·m)*", space: "O(1)", useCase: "Multi-pattern & rolling hash" },
    ],
    pitfalls: [
      "Using a separator character in Z-Algorithm that actually appears inside the pattern or text.",
      "Skipping exact string comparison on Rabin-Karp hash hits (risks collision false positives).",
      "Wrong fallback in KMP: always jump to lps[j-1], not lps[j] or 0.",
    ],
    typicalComplexity: { best: "O(n)", average: "O(n + m)", worst: "O(n + m)", space: "O(1) – O(m)" },
    dryRunTip: "Practice tracing LPS on 'aabaaac' and 'ababaca'—those two examples catch every off-by-one bug.",
  },
];

export const THEORY_NOTES_BY_STEP = new Map<number, TopicTheoryNote>(
  THEORY_NOTES.map((note) => [note.step, note])
);
