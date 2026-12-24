import type { RawLangSnippets } from "./types.ts";

// Steps 1-4 exact title-specific C++, Java, and Python implementations
export const PROBLEM_CODE_PART1: Record<string, RawLangSnippets> = {
  // ---- STEP 1: Learn the Basics ----
  "a2z-s1-user-input-output": {
    cpp: `int echoNumber() {
  int x;
  cin >> x;
  cout << x << endl;
  return x;
}`,
    java: `int echoNumber(Scanner sc) {
  int x = sc.nextInt();
  System.out.println(x);
  return x;
}`,
    python: `def echo_number():
    x = int(input())
    print(x)
    return x`,
  },
  "a2z-s1-data-types": {
    cpp: `int dataTypeSize(string type) {
  if (type == "char") return sizeof(char);
  if (type == "int") return sizeof(int);
  if (type == "long") return sizeof(long long);
  if (type == "float") return sizeof(float);
  if (type == "double") return sizeof(double);
  return -1;
}`,
    java: `int dataTypeSize(String type) {
  switch (type) {
    case "Character": return Character.BYTES;
    case "Integer": return Integer.BYTES;
    case "Long": return Long.BYTES;
    case "Float": return Float.BYTES;
    case "Double": return Double.BYTES;
    default: return -1;
  }
}`,
    python: `def data_type_size(type_name):
    sizes = {"char": 1, "int": 4, "long": 8, "float": 4, "double": 8}
    return sizes.get(type_name, -1)`,
  },
  "a2z-s1-if-else-statements": {
    cpp: `string compareNM(int n, int m) {
  if (n < m) {
    return "lesser";
  } else if (n == m) {
    return "equal";
  } else {
    return "greater";
  }
}`,
    java: `String compareNM(int n, int m) {
  if (n < m) {
    return "lesser";
  } else if (n == m) {
    return "equal";
  } else {
    return "greater";
  }
}`,
    python: `def compare_nm(n, m):
    if n < m:
        return "lesser"
    elif n == m:
        return "equal"
    else:
        return "greater"`,
  },
  "a2z-s1-switch-statement": {
    cpp: `string dayName(int day) {
  switch (day) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    case 7: return "Sunday";
    default: return "Invalid";
  }
}`,
    java: `String dayName(int day) {
  switch (day) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    case 4: return "Thursday";
    case 5: return "Friday";
    case 6: return "Saturday";
    case 7: return "Sunday";
    default: return "Invalid";
  }
}`,
    python: `def day_name(day):
    match day:
        case 1: return "Monday"
        case 2: return "Tuesday"
        case 3: return "Wednesday"
        case 4: return "Thursday"
        case 5: return "Friday"
        case 6: return "Saturday"
        case 7: return "Sunday"
        case _: return "Invalid"`,
  },
  "a2z-s1-what-are-arrays-strings": {
    cpp: `pair<int, char> accessExamples(vector<int>& arr, string& s) {
  int firstElem = arr[0];
  arr[arr.size() - 1] += 1;
  char lastChar = s[s.size() - 1];
  return {firstElem, lastChar};
}`,
    java: `String accessExamples(int[] arr, String s) {
  int firstElem = arr[0];
  arr[arr.length - 1] += 1;
  char lastChar = s.charAt(s.length() - 1);
  return firstElem + ":" + lastChar;
}`,
    python: `def access_examples(arr, s):
    first_elem = arr[0]
    arr[-1] += 1
    last_char = s[-1]
    return first_elem, last_char`,
  },
  "a2z-s1-for-loops": {
    cpp: `int sumRange(int n) {
  int total = 0;
  for (int i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}`,
    java: `int sumRange(int n) {
  int total = 0;
  for (int i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}`,
    python: `def sum_range(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total`,
  },
  "a2z-s1-while-loops": {
    cpp: `vector<int> reverseTable(int n) {
  vector<int> out;
  int mult = 10;
  while (mult >= 1) {
    out.push_back(n * mult);
    mult--;
  }
  return out;
}`,
    java: `List<Integer> reverseTable(int n) {
  List<Integer> out = new ArrayList<>();
  int mult = 10;
  while (mult >= 1) {
    out.add(n * mult);
    mult--;
  }
  return out;
}`,
    python: `def reverse_table(n):
    out = []
    mult = 10
    while mult >= 1:
        out.append(n * mult)
        mult -= 1
    return out`,
  },
  "a2z-s1-functions-pass-by-reference-value": {
    cpp: `pair<int, int> passByValueAndRef(int a, int& b) {
  a += 1;  // modifies local copy only
  b += 2;  // modifies caller variable
  return {a, b};
}`,
    java: `int[] passByValueAndRef(int a, int[] b) {
  a += 1;     // primitive copied by value
  b[0] += 2;  // array reference mutates caller data
  return new int[]{a, b[0]};
}`,
    python: `def pass_by_value_and_ref(a, box):
    a += 1        # int is immutable (rebinding stays local)
    box[0] += 2   # list is mutable (change persists outside)
    return a, box[0]`,
  },
  "a2z-s1-time-complexity-basics": {
    cpp: `long long countLoopOps(int n) {
  long long ops = 0;
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
      ops++;  // O(n^2) total iterations
    }
  }
  return ops;
}`,
    java: `long countLoopOps(int n) {
  long ops = 0;
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
      ops++;  // O(n^2) total iterations
    }
  }
  return ops;
}`,
    python: `def count_loop_ops(n):
    ops = 0
    for i in range(n):
        for j in range(n):
            ops += 1  # O(n^2) total iterations
    return ops`,
  },
  "a2z-s1-star-number-patterns-22-variants": {
    cpp: `vector<string> starPyramid(int n) {
  vector<string> rows;
  for (int i = 0; i < n; i++) {
    string row(n - i - 1, ' ');
    row += string(2 * i + 1, '*');
    rows.push_back(row);
  }
  return rows;
}`,
    java: `List<String> starPyramid(int n) {
  List<String> rows = new ArrayList<>();
  for (int i = 0; i < n; i++) {
    String spaces = " ".repeat(n - i - 1);
    String stars = "*".repeat(2 * i + 1);
    rows.add(spaces + stars);
  }
  return rows;
}`,
    python: `def star_pyramid(n):
    rows = []
    for i in range(n):
        rows.append(" " * (n - i - 1) + "*" * (2 * i + 1))
    return rows`,
  },
  "a2z-s1-vectors-maps-sets-priority-queues": {
    cpp: `void stlDemo(vector<int>& nums) {
  sort(nums.begin(), nums.end());
  set<int> uniq(nums.begin(), nums.end());
  unordered_map<int, int> freq;
  for (int x : nums) freq[x]++;
  priority_queue<int> maxHeap(nums.begin(), nums.end());
}`,
    java: `void collectionsDemo(List<Integer> nums) {
  Collections.sort(nums);
  Set<Integer> uniq = new HashSet<>(nums);
  Map<Integer, Integer> freq = new HashMap<>();
  for (int x : nums) freq.put(x, freq.getOrDefault(x, 0) + 1);
  PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
  maxHeap.addAll(nums);
}`,
    python: `def collections_demo(nums):
    nums.sort()
    uniq = set(nums)
    freq = {}
    for x in nums:
        freq[x] = freq.get(x, 0) + 1
    return uniq, freq`,
  },
  "a2z-s1-count-digits": {
    cpp: `int countDigits(int n) {
  if (n == 0) return 1;
  n = abs(n);
  int count = 0;
  while (n > 0) {
    n /= 10;
    count++;
  }
  return count;
}`,
    java: `int countDigits(int n) {
  if (n == 0) return 1;
  n = Math.abs(n);
  int count = 0;
  while (n > 0) {
    n /= 10;
    count++;
  }
  return count;
}`,
    python: `def count_digits(n):
    if n == 0: return 1
    n = abs(n)
    count = 0
    while n > 0:
        n //= 10
        count += 1
    return count`,
  },
  "a2z-s1-reverse-a-number": {
    cpp: `int reverseNumber(int n) {
  long long rev = 0;
  while (n != 0) {
    rev = rev * 10 + (n % 10);
    n /= 10;
  }
  if (rev < INT_MIN || rev > INT_MAX) return 0;
  return (int)rev;
}`,
    java: `int reverseNumber(int n) {
  long rev = 0;
  while (n != 0) {
    rev = rev * 10 + (n % 10);
    n /= 10;
  }
  if (rev < Integer.MIN_VALUE || rev > Integer.MAX_VALUE) return 0;
  return (int) rev;
}`,
    python: `def reverse_number(n):
    sign = -1 if n < 0 else 1
    n, rev = abs(n), 0
    while n > 0:
        rev = rev * 10 + (n % 10)
        n //= 10
    res = sign * rev
    return res if -2**31 <= res <= 2**31 - 1 else 0`,
  },
  "a2z-s1-check-palindrome-number": {
    cpp: `bool isPalindrome(int x) {
  if (x < 0) return false;
  int orig = x;
  long long rev = 0;
  while (x > 0) {
    rev = rev * 10 + (x % 10);
    x /= 10;
  }
  return rev == orig;
}`,
    java: `boolean isPalindrome(int x) {
  if (x < 0) return false;
  int orig = x;
  long rev = 0;
  while (x > 0) {
    rev = rev * 10 + (x % 10);
    x /= 10;
  }
  return rev == orig;
}`,
    python: `def is_palindrome(x):
    if x < 0: return False
    orig, rev = x, 0
    while x > 0:
        rev = rev * 10 + (x % 10)
        x //= 10
    return rev == orig`,
  },
  "a2z-s1-armstrong-numbers": {
    cpp: `bool isArmstrong(int n) {
  int digits = to_string(n).size();
  int temp = n, sum = 0;
  while (temp > 0) {
    int d = temp % 10;
    sum += (int)round(pow(d, digits));
    temp /= 10;
  }
  return sum == n;
}`,
    java: `boolean isArmstrong(int n) {
  int digits = String.valueOf(n).length();
  int temp = n, sum = 0;
  while (temp > 0) {
    int d = temp % 10;
    sum += (int) Math.pow(d, digits);
    temp /= 10;
  }
  return sum == n;
}`,
    python: `def is_armstrong(n):
    digits = len(str(n))
    temp, total = n, 0
    while temp > 0:
        d = temp % 10
        total += d ** digits
        temp //= 10
    return total == n`,
  },
  "a2z-s1-print-all-divisors": {
    cpp: `vector<int> allDivisors(int n) {
  vector<int> divs;
  for (int i = 1; i * i <= n; i++) {
    if (n % i == 0) {
      divs.push_back(i);
      if (i != n / i) divs.push_back(n / i);
    }
  }
  sort(divs.begin(), divs.end());
  return divs;
}`,
    java: `List<Integer> allDivisors(int n) {
  List<Integer> divs = new ArrayList<>();
  for (int i = 1; i * i <= n; i++) {
    if (n % i == 0) {
      divs.add(i);
      if (i != n / i) divs.add(n / i);
    }
  }
  Collections.sort(divs);
  return divs;
}`,
    python: `def all_divisors(n):
    divs = []
    i = 1
    while i * i <= n:
        if n % i == 0:
            divs.append(i)
            if i != n // i:
                divs.append(n // i)
        i += 1
    return sorted(divs)`,
  },
  "a2z-s1-check-for-prime": {
    cpp: `bool isPrime(int n) {
  if (n <= 1) return false;
  for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) return false;
  }
  return true;
}`,
    java: `boolean isPrime(int n) {
  if (n <= 1) return false;
  for (int i = 2; i * i <= n; i++) {
    if (n % i == 0) return false;
  }
  return true;
}`,
    python: `def is_prime(n):
    if n <= 1: return False
    i = 2
    while i * i <= n:
        if n % i == 0: return False
        i += 1
    return True`,
  },
  "a2z-s1-print-something-n-times": {
    cpp: `void printNTimes(int n, const string& msg) {
  if (n <= 0) return;
  cout << msg << endl;
  printNTimes(n - 1, msg);
}`,
    java: `void printNTimes(int n, String msg) {
  if (n <= 0) return;
  System.out.println(msg);
  printNTimes(n - 1, msg);
}`,
    python: `def print_n_times(n, msg):
    if n <= 0: return
    print(msg)
    print_n_times(n - 1, msg)`,
  },
  "a2z-s1-print-name-n-times": {
    cpp: `void printName(int i, int n, const string& name) {
  if (i > n) return;
  cout << name << endl;
  printName(i + 1, n, name);
}`,
    java: `void printName(int i, int n, String name) {
  if (i > n) return;
  System.out.println(name);
  printName(i + 1, n, name);
}`,
    python: `def print_name(i, n, name):
    if i > n: return
    print(name)
    print_name(i + 1, n, name)`,
  },
  "a2z-s1-print-1-to-n-using-recursion": {
    cpp: `void print1ToN(int n) {
  if (n == 0) return;
  print1ToN(n - 1);
  cout << n << " ";
}`,
    java: `void print1ToN(int n) {
  if (n == 0) return;
  print1ToN(n - 1);
  System.out.print(n + " ");
}`,
    python: `def print_1_to_n(n):
    if n == 0: return
    print_1_to_n(n - 1)
    print(n, end=" ")`,
  },
  "a2z-s1-print-n-to-1-using-recursion": {
    cpp: `void printNTo1(int n) {
  if (n == 0) return;
  cout << n << " ";
  printNTo1(n - 1);
}`,
    java: `void printNTo1(int n) {
  if (n == 0) return;
  System.out.print(n + " ");
  printNTo1(n - 1);
}`,
    python: `def print_n_to_1(n):
    if n == 0: return
    print(n, end=" ")
    print_n_to_1(n - 1)`,
  },
  "a2z-s1-sum-of-first-n-numbers": {
    cpp: `int sumFirstN(int n) {
  if (n == 0) return 0;
  return n + sumFirstN(n - 1);
}`,
    java: `int sumFirstN(int n) {
  if (n == 0) return 0;
  return n + sumFirstN(n - 1);
}`,
    python: `def sum_first_n(n):
    if n == 0: return 0
    return n + sum_first_n(n - 1)`,
  },
  "a2z-s1-factorial-of-n-numbers": {
    cpp: `long long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
    java: `long factorial(int n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}`,
    python: `def factorial(n):
    if n <= 1: return 1
    return n * factorial(n - 1)`,
  },
  "a2z-s1-reverse-an-array": {
    cpp: `void reverseArray(vector<int>& arr, int l, int r) {
  if (l >= r) return;
  swap(arr[l], arr[r]);
  reverseArray(arr, l + 1, r - 1);
}`,
    java: `void reverseArray(int[] arr, int l, int r) {
  if (l >= r) return;
  int tmp = arr[l]; arr[l] = arr[r]; arr[r] = tmp;
  reverseArray(arr, l + 1, r - 1);
}`,
    python: `def reverse_array(arr, l, r):
    if l >= r: return
    arr[l], arr[r] = arr[r], arr[l]
    reverse_array(arr, l + 1, r - 1)`,
  },
  "a2z-s1-check-if-string-is-palindrome": {
    cpp: `bool isStringPalindrome(const string& s, int l, int r) {
  if (l >= r) return true;
  if (s[l] != s[r]) return false;
  return isStringPalindrome(s, l + 1, r - 1);
}`,
    java: `boolean isStringPalindrome(String s, int l, int r) {
  if (l >= r) return true;
  if (s.charAt(l) != s.charAt(r)) return false;
  return isStringPalindrome(s, l + 1, r - 1);
}`,
    python: `def is_string_palindrome(s, l, r):
    if l >= r: return True
    if s[l] != s[r]: return False
    return is_string_palindrome(s, l + 1, r - 1)`,
  },
  "a2z-s1-fibonacci-number": {
    cpp: `int fib(int n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}`,
    java: `int fib(int n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}`,
    python: `def fib(n):
    if n <= 1: return n
    return fib(n - 1) + fib(n - 2)`,
  },
  "a2z-s1-hashing-theory": {
    cpp: `unordered_map<int, int> buildHashTable(vector<int>& arr) {
  unordered_map<int, int> table;
  for (int x : arr) {
    table[x]++;  // O(1) average bucket lookup
  }
  return table;
}`,
    java: `Map<Integer, Integer> buildHashTable(int[] arr) {
  Map<Integer, Integer> table = new HashMap<>();
  for (int x : arr) {
    table.put(x, table.getOrDefault(x, 0) + 1);  // O(1) avg
  }
  return table;
}`,
    python: `def build_hash_table(arr):
    table = {}
    for x in arr:
        table[x] = table.get(x, 0) + 1  # O(1) avg lookup
    return table`,
  },
  "a2z-s1-highest-lowest-frequency-element": {
    cpp: `pair<int, int> highLowFreq(vector<int>& arr) {
  unordered_map<int, int> freq;
  for (int x : arr) freq[x]++;
  int maxF = 0, minF = INT_MAX, maxEl = 0, minEl = 0;
  for (auto& [val, cnt] : freq) {
    if (cnt > maxF) { maxF = cnt; maxEl = val; }
    if (cnt < minF) { minF = cnt; minEl = val; }
  }
  return {maxEl, minEl};
}`,
    java: `int[] highLowFreq(int[] arr) {
  Map<Integer, Integer> freq = new HashMap<>();
  for (int x : arr) freq.put(x, freq.getOrDefault(x, 0) + 1);
  int maxF = 0, minF = Integer.MAX_VALUE, maxEl = 0, minEl = 0;
  for (var e : freq.entrySet()) {
    if (e.getValue() > maxF) { maxF = e.getValue(); maxEl = e.getKey(); }
    if (e.getValue() < minF) { minF = e.getValue(); minEl = e.getKey(); }
  }
  return new int[]{maxEl, minEl};
}`,
    python: `def high_low_freq(arr):
    freq = {}
    for x in arr:
        freq[x] = freq.get(x, 0) + 1
    max_el = max(freq, key=freq.get)
    min_el = min(freq, key=freq.get)
    return max_el, min_el`,
  },

  // ---- STEP 2: Sorting Techniques ----
  "a2z-s2-selection-sort": {
    cpp: `void selectionSort(vector<int>& arr) {
  int n = arr.size();
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    swap(arr[i], arr[minIdx]);
  }
}`,
    java: `void selectionSort(int[] arr) {
  int n = arr.length;
  for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    int t = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = t;
  }
}`,
    python: `def selection_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr`,
  },
  "a2z-s2-insertion-sort": {
    cpp: `void insertionSort(vector<int>& arr) {
  for (int i = 1; i < (int)arr.size(); i++) {
    int key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}`,
    java: `void insertionSort(int[] arr) {
  for (int i = 1; i < arr.length; i++) {
    int key = arr[i], j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}`,
    python: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key, j = arr[i], i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
  },
  "a2z-s2-recursive-bubble-sort": {
    cpp: `void recursiveBubbleSort(vector<int>& arr, int n) {
  if (n <= 1) return;
  bool swapped = false;
  for (int j = 0; j < n - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      swap(arr[j], arr[j + 1]);
      swapped = true;
    }
  }
  if (!swapped) return;
  recursiveBubbleSort(arr, n - 1);
}`,
    java: `void recursiveBubbleSort(int[] arr, int n) {
  if (n <= 1) return;
  boolean swapped = false;
  for (int j = 0; j < n - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t;
      swapped = true;
    }
  }
  if (!swapped) return;
  recursiveBubbleSort(arr, n - 1);
}`,
    python: `def recursive_bubble_sort(arr, n):
    if n <= 1: return arr
    swapped = False
    for j in range(n - 1):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]
            swapped = True
    if not swapped: return arr
    return recursive_bubble_sort(arr, n - 1)`,
  },
  "a2z-s2-recursive-insertion-sort": {
    cpp: `void recursiveInsertionSort(vector<int>& arr, int i) {
  if (i >= (int)arr.size()) return;
  int key = arr[i], j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = key;
  recursiveInsertionSort(arr, i + 1);
}`,
    java: `void recursiveInsertionSort(int[] arr, int i) {
  if (i >= arr.length) return;
  int key = arr[i], j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = key;
  recursiveInsertionSort(arr, i + 1);
}`,
    python: `def recursive_insertion_sort(arr, i=1):
    if i >= len(arr): return arr
    key, j = arr[i], i - 1
    while j >= 0 and arr[j] > key:
        arr[j + 1] = arr[j]
        j -= 1
    arr[j + 1] = key
    return recursive_insertion_sort(arr, i + 1)`,
  },

  // ---- STEP 3: Solve Problems on Arrays ----
  "a2z-s3-largest-element-in-an-array": {
    cpp: `int largestElement(vector<int>& arr) {
  int best = arr[0];
  for (int x : arr) {
    if (x > best) best = x;
  }
  return best;
}`,
    java: `int largestElement(int[] arr) {
  int best = arr[0];
  for (int x : arr) {
    if (x > best) best = x;
  }
  return best;
}`,
    python: `def largest_element(arr):
    best = arr[0]
    for x in arr:
        if x > best:
            best = x
    return best`,
  },
  "a2z-s3-second-largest-element-in-an-array": {
    cpp: `int secondLargest(vector<int>& arr) {
  int first = INT_MIN, second = INT_MIN;
  for (int x : arr) {
    if (x > first) { second = first; first = x; }
    else if (x < first && x > second) second = x;
  }
  return second == INT_MIN ? -1 : second;
}`,
    java: `int secondLargest(int[] arr) {
  int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
  for (int x : arr) {
    if (x > first) { second = first; first = x; }
    else if (x < first && x > second) second = x;
  }
  return second == Integer.MIN_VALUE ? -1 : second;
}`,
    python: `def second_largest(arr):
    first = second = float("-inf")
    for x in arr:
        if x > first:
            second, first = first, x
        elif second < x < first:
            second = x
    return -1 if second == float("-inf") else second`,
  },
  "a2z-s3-check-if-array-is-sorted-rotated": {
    cpp: `bool checkSortedRotated(vector<int>& nums) {
  int drops = 0, n = nums.size();
  for (int i = 0; i < n; i++) {
    if (nums[i] > nums[(i + 1) % n]) drops++;
  }
  return drops <= 1;
}`,
    java: `boolean checkSortedRotated(int[] nums) {
  int drops = 0, n = nums.length;
  for (int i = 0; i < n; i++) {
    if (nums[i] > nums[(i + 1) % n]) drops++;
  }
  return drops <= 1;
}`,
    python: `def check_sorted_rotated(nums):
    drops, n = 0, len(nums)
    for i in range(n):
        if nums[i] > nums[(i + 1) % n]:
            drops += 1
    return drops <= 1`,
  },
  "a2z-s3-remove-duplicates-from-sorted-array": {
    cpp: `int removeDuplicates(vector<int>& nums) {
  if (nums.empty()) return 0;
  int write = 1;
  for (int read = 1; read < (int)nums.size(); read++) {
    if (nums[read] != nums[write - 1]) {
      nums[write++] = nums[read];
    }
  }
  return write;
}`,
    java: `int removeDuplicates(int[] nums) {
  if (nums.length == 0) return 0;
  int write = 1;
  for (int read = 1; read < nums.length; read++) {
    if (nums[read] != nums[write - 1]) {
      nums[write++] = nums[read];
    }
  }
  return write;
}`,
    python: `def remove_duplicates(nums):
    if not nums: return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write`,
  },
  "a2z-s3-left-rotate-array-by-one-place": {
    cpp: `void leftRotateByOne(vector<int>& arr) {
  if (arr.size() <= 1) return;
  int first = arr[0];
  for (int i = 1; i < (int)arr.size(); i++) {
    arr[i - 1] = arr[i];
  }
  arr.back() = first;
}`,
    java: `void leftRotateByOne(int[] arr) {
  if (arr.length <= 1) return;
  int first = arr[0];
  for (int i = 1; i < arr.length; i++) {
    arr[i - 1] = arr[i];
  }
  arr[arr.length - 1] = first;
}`,
    python: `def left_rotate_by_one(arr):
    if len(arr) <= 1: return arr
    first = arr[0]
    for i in range(1, len(arr)):
        arr[i - 1] = arr[i]
    arr[-1] = first
    return arr`,
  },
  "a2z-s3-left-rotate-array-by-d-places": {
    cpp: `void leftRotateByD(vector<int>& arr, int d) {
  int n = arr.size();
  if (n == 0) return;
  d %= n;
  reverse(arr.begin(), arr.begin() + d);
  reverse(arr.begin() + d, arr.end());
  reverse(arr.begin(), arr.end());
}`,
    java: `void leftRotateByD(int[] arr, int d) {
  int n = arr.length;
  if (n == 0) return;
  d %= n;
  rev(arr, 0, d - 1);
  rev(arr, d, n - 1);
  rev(arr, 0, n - 1);
}`,
    python: `def left_rotate_by_d(arr, d):
    n = len(arr)
    if n == 0: return arr
    d %= n
    arr[:d] = reversed(arr[:d])
    arr[d:] = reversed(arr[d:])
    arr.reverse()
    return arr`,
  },
  "a2z-s3-move-zeros-to-end": {
    cpp: `void moveZeroes(vector<int>& nums) {
  int write = 0;
  for (int read = 0; read < (int)nums.size(); read++) {
    if (nums[read] != 0) {
      swap(nums[write++], nums[read]);
    }
  }
}`,
    java: `void moveZeroes(int[] nums) {
  int write = 0;
  for (int read = 0; read < nums.length; read++) {
    if (nums[read] != 0) {
      int t = nums[write]; nums[write++] = nums[read]; nums[read] = t;
    }
  }
}`,
    python: `def move_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums`,
  },
  "a2z-s3-linear-search": {
    cpp: `int linearSearch(vector<int>& arr, int target) {
  for (int i = 0; i < (int)arr.size(); i++) {
    if (arr[i] == target) return i;
  }
  return -1;
}`,
    java: `int linearSearch(int[] arr, int target) {
  for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) return i;
  }
  return -1;
}`,
    python: `def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1`,
  },
  "a2z-s3-find-the-union-of-two-sorted-arrays": {
    cpp: `vector<int> unionSorted(vector<int>& a, vector<int>& b) {
  vector<int> out;
  int i = 0, j = 0;
  while (i < (int)a.size() && j < (int)b.size()) {
    int val = a[i] <= b[j] ? a[i++] : b[j++];
    if (out.empty() || out.back() != val) out.push_back(val);
  }
  while (i < (int)a.size()) { if (out.empty() || out.back() != a[i]) out.push_back(a[i]); i++; }
  while (j < (int)b.size()) { if (out.empty() || out.back() != b[j]) out.push_back(b[j]); j++; }
  return out;
}`,
    java: `List<Integer> unionSorted(int[] a, int[] b) {
  List<Integer> out = new ArrayList<>();
  int i = 0, j = 0;
  while (i < a.length && j < b.length) {
    int val = a[i] <= b[j] ? a[i++] : b[j++];
    if (out.isEmpty() || out.get(out.size() - 1) != val) out.add(val);
  }
  while (i < a.length) { if (out.isEmpty() || out.get(out.size() - 1) != a[i]) out.add(a[i]); i++; }
  while (j < b.length) { if (out.isEmpty() || out.get(out.size() - 1) != b[j]) out.add(b[j]); j++; }
  return out;
}`,
    python: `def union_sorted(a, b):
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]: val, i = a[i], i + 1
        else: val, j = b[j], j + 1
        if not out or out[-1] != val: out.append(val)
    for x in a[i:]:
        if not out or out[-1] != x: out.append(x)
    for x in b[j:]:
        if not out or out[-1] != x: out.append(x)
    return out`,
  },
  "a2z-s3-missing-number-in-an-array": {
    cpp: `int missingNumber(vector<int>& nums) {
  int xorAll = nums.size();
  for (int i = 0; i < (int)nums.size(); i++) {
    xorAll ^= i ^ nums[i];
  }
  return xorAll;
}`,
    java: `int missingNumber(int[] nums) {
  int xorAll = nums.length;
  for (int i = 0; i < nums.length; i++) {
    xorAll ^= i ^ nums[i];
  }
  return xorAll;
}`,
    python: `def missing_number(nums):
    xor_all = len(nums)
    for i, x in enumerate(nums):
        xor_all ^= i ^ x
    return xor_all`,
  },
  "a2z-s3-maximum-consecutive-ones": {
    cpp: `int findMaxConsecutiveOnes(vector<int>& nums) {
  int curr = 0, best = 0;
  for (int x : nums) {
    curr = (x == 1) ? curr + 1 : 0;
    best = max(best, curr);
  }
  return best;
}`,
    java: `int findMaxConsecutiveOnes(int[] nums) {
  int curr = 0, best = 0;
  for (int x : nums) {
    curr = (x == 1) ? curr + 1 : 0;
    best = Math.max(best, curr);
  }
  return best;
}`,
    python: `def find_max_consecutive_ones(nums):
    curr = best = 0
    for x in nums:
        curr = curr + 1 if x == 1 else 0
        best = max(best, curr)
    return best`,
  },
  "a2z-s3-single-number-appears-once": {
    cpp: `int singleNumber(vector<int>& nums) {
  int res = 0;
  for (int x : nums) res ^= x;
  return res;
}`,
    java: `int singleNumber(int[] nums) {
  int res = 0;
  for (int x : nums) res ^= x;
  return res;
}`,
    python: `def single_number(nums):
    res = 0
    for x in nums:
        res ^= x
    return res`,
  },
  "a2z-s3-longest-subarray-with-sum-k-positives": {
    cpp: `int longestSubarrayPositives(vector<int>& arr, int k) {
  int l = 0, sum = 0, best = 0;
  for (int r = 0; r < (int)arr.size(); r++) {
    sum += arr[r];
    while (l <= r && sum > k) sum -= arr[l++];
    if (sum == k) best = max(best, r - l + 1);
  }
  return best;
}`,
    java: `int longestSubarrayPositives(int[] arr, int k) {
  int l = 0, sum = 0, best = 0;
  for (int r = 0; r < arr.length; r++) {
    sum += arr[r];
    while (l <= r && sum > k) sum -= arr[l++];
    if (sum == k) best = Math.max(best, r - l + 1);
  }
  return best;
}`,
    python: `def longest_subarray_positives(arr, k):
    l = total = best = 0
    for r, val in enumerate(arr):
        total += val
        while l <= r and total > k:
            total -= arr[l]; l += 1
        if total == k:
            best = max(best, r - l + 1)
    return best`,
  },
  "a2z-s3-longest-subarray-with-sum-k-pos-neg": {
    cpp: `int longestSubarraySumK(vector<int>& arr, long long k) {
  unordered_map<long long, int> firstSeen;
  long long prefix = 0;
  int best = 0;
  for (int i = 0; i < (int)arr.size(); i++) {
    prefix += arr[i];
    if (prefix == k) best = i + 1;
    if (firstSeen.count(prefix - k)) best = max(best, i - firstSeen[prefix - k]);
    if (!firstSeen.count(prefix)) firstSeen[prefix] = i;
  }
  return best;
}`,
    java: `int longestSubarraySumK(int[] arr, long k) {
  Map<Long, Integer> firstSeen = new HashMap<>();
  long prefix = 0;
  int best = 0;
  for (int i = 0; i < arr.length; i++) {
    prefix += arr[i];
    if (prefix == k) best = i + 1;
    if (firstSeen.containsKey(prefix - k)) best = Math.max(best, i - firstSeen.get(prefix - k));
    firstSeen.putIfAbsent(prefix, i);
  }
  return best;
}`,
    python: `def longest_subarray_sum_k(arr, k):
    first_seen = {}
    prefix = best = 0
    for i, val in enumerate(arr):
        prefix += val
        if prefix == k: best = i + 1
        if prefix - k in first_seen:
            best = max(best, i - first_seen[prefix - k])
        first_seen.setdefault(prefix, i)
    return best`,
  },
  "a2z-s3-sort-0s-1s-and-2s-dutch-national-flag": {
    cpp: `void sortColors(vector<int>& nums) {
  int lo = 0, mid = 0, hi = nums.size() - 1;
  while (mid <= hi) {
    if (nums[mid] == 0) swap(nums[lo++], nums[mid++]);
    else if (nums[mid] == 1) mid++;
    else swap(nums[mid], nums[hi--]);
  }
}`,
    java: `void sortColors(int[] nums) {
  int lo = 0, mid = 0, hi = nums.length - 1;
  while (mid <= hi) {
    if (nums[mid] == 0) { int t = nums[lo]; nums[lo++] = nums[mid]; nums[mid++] = t; }
    else if (nums[mid] == 1) mid++;
    else { int t = nums[mid]; nums[mid] = nums[hi]; nums[hi--] = t; }
  }
}`,
    python: `def sort_colors(nums):
    lo = mid = 0
    hi = len(nums) - 1
    while mid <= hi:
        if nums[mid] == 0:
            nums[lo], nums[mid] = nums[mid], nums[lo]; lo += 1; mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[hi] = nums[hi], nums[mid]; hi -= 1
    return nums`,
  },
  "a2z-s3-majority-element-n-2": {
    cpp: `int majorityElement(vector<int>& nums) {
  int cand = 0, count = 0;
  for (int x : nums) {
    if (count == 0) cand = x;
    count += (x == cand) ? 1 : -1;
  }
  return cand;
}`,
    java: `int majorityElement(int[] nums) {
  int cand = 0, count = 0;
  for (int x : nums) {
    if (count == 0) cand = x;
    count += (x == cand) ? 1 : -1;
  }
  return cand;
}`,
    python: `def majority_element(nums):
    cand = count = 0
    for x in nums:
        if count == 0: cand = x
        count += 1 if x == cand else -1
    return cand`,
  },
  "a2z-s3-print-subarray-with-maximum-sum": {
    cpp: `vector<int> maxSubarraySlice(vector<int>& nums) {
  int curr = 0, best = INT_MIN, start = 0, bestL = 0, bestR = 0;
  for (int i = 0; i < (int)nums.size(); i++) {
    if (curr <= 0) { curr = nums[i]; start = i; }
    else curr += nums[i];
    if (curr > best) { best = curr; bestL = start; bestR = i; }
  }
  return vector<int>(nums.begin() + bestL, nums.begin() + bestR + 1);
}`,
    java: `int[] maxSubarraySlice(int[] nums) {
  int curr = 0, best = Integer.MIN_VALUE, start = 0, bestL = 0, bestR = 0;
  for (int i = 0; i < nums.length; i++) {
    if (curr <= 0) { curr = nums[i]; start = i; }
    else curr += nums[i];
    if (curr > best) { best = curr; bestL = start; bestR = i; }
  }
  return Arrays.copyOfRange(nums, bestL, bestR + 1);
}`,
    python: `def max_subarray_slice(nums):
    curr, best = 0, float("-inf")
    start = best_l = best_r = 0
    for i, x in enumerate(nums):
        if curr <= 0: curr, start = x, i
        else: curr += x
        if curr > best: best, best_l, best_r = curr, start, i
    return nums[best_l:best_r + 1]`,
  },
  "a2z-s3-rearrange-elements-by-alternating-sign": {
    cpp: `vector<int> rearrangeArray(vector<int>& nums) {
  vector<int> ans(nums.size());
  int pos = 0, neg = 1;
  for (int x : nums) {
    if (x >= 0) { ans[pos] = x; pos += 2; }
    else { ans[neg] = x; neg += 2; }
  }
  return ans;
}`,
    java: `int[] rearrangeArray(int[] nums) {
  int[] ans = new int[nums.length];
  int pos = 0, neg = 1;
  for (int x : nums) {
    if (x >= 0) { ans[pos] = x; pos += 2; }
    else { ans[neg] = x; neg += 2; }
  }
  return ans;
}`,
    python: `def rearrange_array(nums):
    ans = [0] * len(nums)
    pos, neg = 0, 1
    for x in nums:
        if x >= 0: ans[pos] = x; pos += 2
        else: ans[neg] = x; neg += 2
    return ans`,
  },
  "a2z-s3-next-permutation": {
    cpp: `void nextPermutation(vector<int>& nums) {
  int n = nums.size(), i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    int j = n - 1;
    while (nums[j] <= nums[i]) j--;
    swap(nums[i], nums[j]);
  }
  reverse(nums.begin() + i + 1, nums.end());
}`,
    java: `void nextPermutation(int[] nums) {
  int n = nums.length, i = n - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--;
  if (i >= 0) {
    int j = n - 1;
    while (nums[j] <= nums[i]) j--;
    int t = nums[i]; nums[i] = nums[j]; nums[j] = t;
  }
  for (int l = i + 1, r = n - 1; l < r; l++, r--) {
    int t = nums[l]; nums[l] = nums[r]; nums[r] = t;
  }
}`,
    python: `def next_permutation(nums):
    n, i = len(nums), len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]: i -= 1
    if i >= 0:
        j = n - 1
        while nums[j] <= nums[i]: j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1:] = reversed(nums[i + 1:])
    return nums`,
  },
  "a2z-s3-leaders-in-an-array": {
    cpp: `vector<int> arrayLeaders(vector<int>& arr) {
  vector<int> leaders;
  int maxRight = INT_MIN;
  for (int i = arr.size() - 1; i >= 0; i--) {
    if (arr[i] >= maxRight) {
      leaders.push_back(arr[i]);
      maxRight = arr[i];
    }
  }
  reverse(leaders.begin(), leaders.end());
  return leaders;
}`,
    java: `List<Integer> arrayLeaders(int[] arr) {
  List<Integer> leaders = new ArrayList<>();
  int maxRight = Integer.MIN_VALUE;
  for (int i = arr.length - 1; i >= 0; i--) {
    if (arr[i] >= maxRight) {
      leaders.add(arr[i]);
      maxRight = arr[i];
    }
  }
  Collections.reverse(leaders);
  return leaders;
}`,
    python: `def array_leaders(arr):
    leaders, max_right = [], float("-inf")
    for x in reversed(arr):
        if x >= max_right:
            leaders.append(x)
            max_right = x
    return leaders[::-1]`,
  },
  "a2z-s3-longest-consecutive-sequence": {
    cpp: `int longestConsecutive(vector<int>& nums) {
  unordered_set<int> st(nums.begin(), nums.end());
  int best = 0;
  for (int x : st) {
    if (!st.count(x - 1)) {
      int len = 1;
      while (st.count(x + len)) len++;
      best = max(best, len);
    }
  }
  return best;
}`,
    java: `int longestConsecutive(int[] nums) {
  Set<Integer> st = new HashSet<>();
  for (int x : nums) st.add(x);
  int best = 0;
  for (int x : st) {
    if (!st.contains(x - 1)) {
      int len = 1;
      while (st.contains(x + len)) len++;
      best = Math.max(best, len);
    }
  }
  return best;
}`,
    python: `def longest_consecutive(nums):
    st, best = set(nums), 0
    for x in st:
        if x - 1 not in st:
            length = 1
            while x + length in st:
                length += 1
            best = max(best, length)
    return best`,
  },
  "a2z-s3-set-matrix-zeroes": {
    cpp: `void setZeroes(vector<vector<int>>& mat) {
  int R = mat.size(), C = mat[0].size();
  vector<bool> row(R, false), col(C, false);
  for (int r = 0; r < R; r++)
    for (int c = 0; c < C; c++)
      if (mat[r][c] == 0) row[r] = col[c] = true;
  for (int r = 0; r < R; r++)
    for (int c = 0; c < C; c++)
      if (row[r] || col[c]) mat[r][c] = 0;
}`,
    java: `void setZeroes(int[][] mat) {
  int R = mat.length, C = mat[0].length;
  boolean[] row = new boolean[R], col = new boolean[C];
  for (int r = 0; r < R; r++)
    for (int c = 0; c < C; c++)
      if (mat[r][c] == 0) { row[r] = true; col[c] = true; }
  for (int r = 0; r < R; r++)
    for (int c = 0; c < C; c++)
      if (row[r] || col[c]) mat[r][c] = 0;
}`,
    python: `def set_zeroes(mat):
    R, C = len(mat), len(mat[0])
    rows = {r for r in range(R) for c in range(C) if mat[r][c] == 0}
    cols = {c for r in range(R) for c in range(C) if mat[r][c] == 0}
    for r in range(R):
        for c in range(C):
            if r in rows or c in cols:
                mat[r][c] = 0
    return mat`,
  },
  "a2z-s3-rotate-matrix-by-90-degrees": {
    cpp: `void rotate90(vector<vector<int>>& mat) {
  int n = mat.size();
  for (int r = 0; r < n; r++)
    for (int c = r + 1; c < n; c++)
      swap(mat[r][c], mat[c][r]);
  for (auto& row : mat)
    reverse(row.begin(), row.end());
}`,
    java: `void rotate90(int[][] mat) {
  int n = mat.length;
  for (int r = 0; r < n; r++)
    for (int c = r + 1; c < n; c++) {
      int t = mat[r][c]; mat[r][c] = mat[c][r]; mat[c][r] = t;
    }
  for (int[] row : mat)
    for (int l = 0, r = n - 1; l < r; l++, r--) {
      int t = row[l]; row[l] = row[r]; row[r] = t;
    }
}`,
    python: `def rotate_90(mat):
    n = len(mat)
    for r in range(n):
        for c in range(r + 1, n):
            mat[r][c], mat[c][r] = mat[c][r], mat[r][c]
    for row in mat:
        row.reverse()
    return mat`,
  },
  "a2z-s3-count-subarrays-with-given-sum-k": {
    cpp: `int subarraySum(vector<int>& nums, int k) {
  unordered_map<int, int> freq;
  freq[0] = 1;
  int prefix = 0, count = 0;
  for (int x : nums) {
    prefix += x;
    count += freq[prefix - k];
    freq[prefix]++;
  }
  return count;
}`,
    java: `int subarraySum(int[] nums, int k) {
  Map<Integer, Integer> freq = new HashMap<>();
  freq.put(0, 1);
  int prefix = 0, count = 0;
  for (int x : nums) {
    prefix += x;
    count += freq.getOrDefault(prefix - k, 0);
    freq.put(prefix, freq.getOrDefault(prefix, 0) + 1);
  }
  return count;
}`,
    python: `def subarray_sum(nums, k):
    freq = {0: 1}
    prefix = count = 0
    for x in nums:
        prefix += x
        count += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return count`,
  },
  "a2z-s3-pascal-s-triangle": {
    cpp: `vector<vector<int>> generatePascal(int numRows) {
  vector<vector<int>> tri;
  for (int r = 0; r < numRows; r++) {
    vector<int> row(r + 1, 1);
    for (int c = 1; c < r; c++) {
      row[c] = tri[r - 1][c - 1] + tri[r - 1][c];
    }
    tri.push_back(row);
  }
  return tri;
}`,
    java: `List<List<Integer>> generatePascal(int numRows) {
  List<List<Integer>> tri = new ArrayList<>();
  for (int r = 0; r < numRows; r++) {
    List<Integer> row = new ArrayList<>();
    for (int c = 0; c <= r; c++) {
      row.add((c == 0 || c == r) ? 1 : tri.get(r - 1).get(c - 1) + tri.get(r - 1).get(c));
    }
    tri.add(row);
  }
  return tri;
}`,
    python: `def generate_pascal(num_rows):
    tri = []
    for r in range(num_rows):
        row = [1] * (r + 1)
        for c in range(1, r):
            row[c] = tri[r - 1][c - 1] + tri[r - 1][c]
        tri.append(row)
    return tri`,
  },
  "a2z-s3-majority-element-ii-n-3": {
    cpp: `vector<int> majorityElementII(vector<int>& nums) {
  int c1 = 0, c2 = 1, k1 = 0, k2 = 0;
  for (int x : nums) {
    if (x == c1) k1++;
    else if (x == c2) k2++;
    else if (k1 == 0) { c1 = x; k1 = 1; }
    else if (k2 == 0) { c2 = x; k2 = 1; }
    else { k1--; k2--; }
  }
  vector<int> res;
  if (count(nums.begin(), nums.end(), c1) > (int)nums.size() / 3) res.push_back(c1);
  if (c2 != c1 && count(nums.begin(), nums.end(), c2) > (int)nums.size() / 3) res.push_back(c2);
  return res;
}`,
    java: `List<Integer> majorityElementII(int[] nums) {
  int c1 = 0, c2 = 1, k1 = 0, k2 = 0;
  for (int x : nums) {
    if (x == c1) k1++;
    else if (x == c2) k2++;
    else if (k1 == 0) { c1 = x; k1 = 1; }
    else if (k2 == 0) { c2 = x; k2 = 1; }
    else { k1--; k2--; }
  }
  int cnt1 = 0, cnt2 = 0;
  for (int x : nums) { if (x == c1) cnt1++; else if (x == c2) cnt2++; }
  List<Integer> res = new ArrayList<>();
  if (cnt1 > nums.length / 3) res.add(c1);
  if (cnt2 > nums.length / 3) res.add(c2);
  return res;
}`,
    python: `def majority_element_ii(nums):
    c1, c2, k1, k2 = 0, 1, 0, 0
    for x in nums:
        if x == c1: k1 += 1
        elif x == c2: k2 += 1
        elif k1 == 0: c1, k1 = x, 1
        elif k2 == 0: c2, k2 = x, 1
        else: k1 -= 1; k2 -= 1
    return [c for c in {c1, c2} if nums.count(c) > len(nums) // 3]`,
  },
  "a2z-s3-3-sum-problem": {
    cpp: `vector<vector<int>> threeSum(vector<int>& nums) {
  sort(nums.begin(), nums.end());
  vector<vector<int>> res;
  for (int i = 0; i < (int)nums.size(); i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;
    int l = i + 1, r = nums.size() - 1;
    while (l < r) {
      int sum = nums[i] + nums[l] + nums[r];
      if (sum == 0) {
        res.push_back({nums[i], nums[l++], nums[r--]});
        while (l < r && nums[l] == nums[l - 1]) l++;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`,
    java: `List<List<Integer>> threeSum(int[] nums) {
  Arrays.sort(nums);
  List<List<Integer>> res = new ArrayList<>();
  for (int i = 0; i < nums.length; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;
    int l = i + 1, r = nums.length - 1;
    while (l < r) {
      int sum = nums[i] + nums[l] + nums[r];
      if (sum == 0) {
        res.add(Arrays.asList(nums[i], nums[l++], nums[r--]));
        while (l < r && nums[l] == nums[l - 1]) l++;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`,
    python: `def three_sum(nums):
    nums.sort()
    res = []
    for i in range(len(nums)):
        if i > 0 and nums[i] == nums[i - 1]: continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s == 0:
                res.append([nums[i], nums[l], nums[r]])
                l += 1; r -= 1
                while l < r and nums[l] == nums[l - 1]: l += 1
            elif s < 0: l += 1
            else: r -= 1
    return res`,
  },
  "a2z-s3-4-sum-problem": {
    cpp: `vector<vector<int>> fourSum(vector<int>& nums, int target) {
  sort(nums.begin(), nums.end());
  vector<vector<int>> res;
  int n = nums.size();
  for (int i = 0; i < n; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;
    for (int j = i + 1; j < n; j++) {
      if (j > i + 1 && nums[j] == nums[j - 1]) continue;
      int l = j + 1, r = n - 1;
      while (l < r) {
        long long sum = 1LL * nums[i] + nums[j] + nums[l] + nums[r];
        if (sum == target) { res.push_back({nums[i], nums[j], nums[l++], nums[r--]}); }
        else if (sum < target) l++;
        else r--;
      }
    }
  }
  return res;
}`,
    java: `List<List<Integer>> fourSum(int[] nums, int target) {
  Arrays.sort(nums);
  List<List<Integer>> res = new ArrayList<>();
  int n = nums.length;
  for (int i = 0; i < n; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;
    for (int j = i + 1; j < n; j++) {
      if (j > i + 1 && nums[j] == nums[j - 1]) continue;
      int l = j + 1, r = n - 1;
      while (l < r) {
        long sum = (long) nums[i] + nums[j] + nums[l] + nums[r];
        if (sum == target) { res.add(Arrays.asList(nums[i], nums[j], nums[l++], nums[r--])); }
        else if (sum < target) l++;
        else r--;
      }
    }
  }
  return res;
}`,
    python: `def four_sum(nums, target):
    nums.sort()
    res, n = [], len(nums)
    for i in range(n):
        if i > 0 and nums[i] == nums[i - 1]: continue
        for j in range(i + 1, n):
            if j > i + 1 and nums[j] == nums[j - 1]: continue
            l, r = j + 1, n - 1
            while l < r:
                s = nums[i] + nums[j] + nums[l] + nums[r]
                if s == target:
                    res.append([nums[i], nums[j], nums[l], nums[r]])
                    l += 1; r -= 1
                elif s < target: l += 1
                else: r -= 1
    return res`,
  },
  "a2z-s3-largest-subarray-with-0-sum": {
    cpp: `int maxLenZeroSum(vector<int>& arr) {
  unordered_map<int, int> seen;
  int prefix = 0, best = 0;
  for (int i = 0; i < (int)arr.size(); i++) {
    prefix += arr[i];
    if (prefix == 0) best = i + 1;
    else if (seen.count(prefix)) best = max(best, i - seen[prefix]);
    else seen[prefix] = i;
  }
  return best;
}`,
    java: `int maxLenZeroSum(int[] arr) {
  Map<Integer, Integer> seen = new HashMap<>();
  int prefix = 0, best = 0;
  for (int i = 0; i < arr.length; i++) {
    prefix += arr[i];
    if (prefix == 0) best = i + 1;
    else if (seen.containsKey(prefix)) best = Math.max(best, i - seen.get(prefix));
    else seen.put(prefix, i);
  }
  return best;
}`,
    python: `def max_len_zero_sum(arr):
    seen, prefix, best = {}, 0, 0
    for i, x in enumerate(arr):
        prefix += x
        if prefix == 0: best = i + 1
        elif prefix in seen: best = max(best, i - seen[prefix])
        else: seen[prefix] = i
    return best`,
  },
  "a2z-s3-count-subarrays-with-given-xor-k": {
    cpp: `int countXorSubarrays(vector<int>& arr, int k) {
  unordered_map<int, int> freq;
  freq[0] = 1;
  int xr = 0, count = 0;
  for (int x : arr) {
    xr ^= x;
    count += freq[xr ^ k];
    freq[xr]++;
  }
  return count;
}`,
    java: `int countXorSubarrays(int[] arr, int k) {
  Map<Integer, Integer> freq = new HashMap<>();
  freq.put(0, 1);
  int xr = 0, count = 0;
  for (int x : arr) {
    xr ^= x;
    count += freq.getOrDefault(xr ^ k, 0);
    freq.put(xr, freq.getOrDefault(xr, 0) + 1);
  }
  return count;
}`,
    python: `def count_xor_subarrays(arr, k):
    freq = {0: 1}
    xr = count = 0
    for x in arr:
        xr ^= x
        count += freq.get(xr ^ k, 0)
        freq[xr] = freq.get(xr, 0) + 1
    return count`,
  },
  "a2z-s3-merge-overlapping-subintervals": {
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
  Arrays.sort(ivs, (a, b) -> Integer.compare(a[0], b[0]));
  List<int[]> res = new ArrayList<>();
  for (int[] cur : ivs) {
    if (res.isEmpty() || res.get(res.size() - 1)[1] < cur[0]) res.add(cur);
    else res.get(res.size() - 1)[1] = Math.max(res.get(res.size() - 1)[1], cur[1]);
  }
  return res.toArray(new int[0][]);
}`,
    python: `def merge_intervals(ivs):
    ivs.sort()
    res = []
    for s, e in ivs:
        if not res or res[-1][1] < s: res.append([s, e])
        else: res[-1][1] = max(res[-1][1], e)
    return res`,
  },
  "a2z-s3-merge-two-sorted-arrays-without-extra-space": {
    cpp: `void mergeInPlace(vector<int>& a, vector<int>& b) {
  int i = a.size() - 1, j = 0;
  while (i >= 0 && j < (int)b.size() && a[i] > b[j]) {
    swap(a[i--], b[j++]);
  }
  sort(a.begin(), a.end());
  sort(b.begin(), b.end());
}`,
    java: `void mergeInPlace(int[] a, int[] b) {
  int i = a.length - 1, j = 0;
  while (i >= 0 && j < b.length && a[i] > b[j]) {
    int t = a[i]; a[i--] = b[j]; b[j++] = t;
  }
  Arrays.sort(a);
  Arrays.sort(b);
}`,
    python: `def merge_in_place(a, b):
    i, j = len(a) - 1, 0
    while i >= 0 and j < len(b) and a[i] > b[j]:
        a[i], b[j] = b[j], a[i]
        i -= 1; j += 1
    a.sort(); b.sort()
    return a, b`,
  },
  "a2z-s3-find-repeating-and-missing-number": {
    cpp: `pair<int, int> findRepeatingMissing(vector<int>& arr) {
  long long n = arr.size(), s = 0, s2 = 0;
  for (int x : arr) { s += x; s2 += 1LL * x * x; }
  long long d1 = s - n * (n + 1) / 2;
  long long d2 = s2 - n * (n + 1) * (2 * n + 1) / 6;
  long long sumRM = d2 / d1;
  int rep = (d1 + sumRM) / 2, mis = rep - d1;
  return {rep, mis};
}`,
    java: `int[] findRepeatingMissing(int[] arr) {
  long n = arr.length, s = 0, s2 = 0;
  for (int x : arr) { s += x; s2 += (long) x * x; }
  long d1 = s - n * (n + 1) / 2;
  long d2 = s2 - n * (n + 1) * (2 * n + 1) / 6;
  long sumRM = d2 / d1;
  int rep = (int) ((d1 + sumRM) / 2), mis = (int) (rep - d1);
  return new int[]{rep, mis};
}`,
    python: `def find_repeating_missing(arr):
    n = len(arr)
    d1 = sum(arr) - n * (n + 1) // 2
    d2 = sum(x * x for x in arr) - n * (n + 1) * (2 * n + 1) // 6
    sum_rm = d2 // d1
    rep = (d1 + sum_rm) // 2
    return rep, rep - d1`,
  },
  "a2z-s3-count-inversions": {
    cpp: `long long countInvMerge(vector<int>& a, int l, int m, int r) {
  vector<int> tmp;
  long long inv = 0;
  int i = l, j = m + 1;
  while (i <= m && j <= r) {
    if (a[i] <= a[j]) tmp.push_back(a[i++]);
    else { inv += m - i + 1; tmp.push_back(a[j++]); }
  }
  while (i <= m) tmp.push_back(a[i++]);
  while (j <= r) tmp.push_back(a[j++]);
  for (int k = 0; k < (int)tmp.size(); k++) a[l + k] = tmp[k];
  return inv;
}`,
    java: `long countInvMerge(int[] a, int l, int m, int r) {
  int[] tmp = new int[r - l + 1];
  long inv = 0;
  int i = l, j = m + 1, k = 0;
  while (i <= m && j <= r) {
    if (a[i] <= a[j]) tmp[k++] = a[i++];
    else { inv += m - i + 1; tmp[k++] = a[j++]; }
  }
  while (i <= m) tmp[k++] = a[i++];
  while (j <= r) tmp[k++] = a[j++];
  System.arraycopy(tmp, 0, a, l, tmp.length);
  return inv;
}`,
    python: `def count_inversions(a):
    if len(a) <= 1: return 0
    m = len(a) // 2
    L, R = a[:m], a[m:]
    inv = count_inversions(L) + count_inversions(R)
    i = j = k = 0
    while i < len(L) and j < len(R):
        if L[i] <= R[j]: a[k] = L[i]; i += 1
        else: inv += len(L) - i; a[k] = R[j]; j += 1
        k += 1
    a[k:] = L[i:] + R[j:]
    return inv`,
  },
  "a2z-s3-reverse-pairs": {
    cpp: `int countCrossReversePairs(vector<int>& a, int l, int m, int r) {
  int count = 0, j = m + 1;
  for (int i = l; i <= m; i++) {
    while (j <= r && (long long)a[i] > 2LL * a[j]) j++;
    count += j - (m + 1);
  }
  inplace_merge(a.begin() + l, a.begin() + m + 1, a.begin() + r + 1);
  return count;
}`,
    java: `int countCrossReversePairs(int[] a, int l, int m, int r) {
  int count = 0, j = m + 1;
  for (int i = l; i <= m; i++) {
    while (j <= r && (long) a[i] > 2L * a[j]) j++;
    count += j - (m + 1);
  }
  Arrays.sort(a, l, r + 1);
  return count;
}`,
    python: `def reverse_pairs(nums):
    def sort_count(l, r):
        if r - l <= 1: return 0
        m = (l + r) // 2
        cnt = sort_count(l, m) + sort_count(m, r)
        j = m
        for i in range(l, m):
            while j < r and nums[i] > 2 * nums[j]: j += 1
            cnt += j - m
        nums[l:r] = sorted(nums[l:r])
        return cnt
    return sort_count(0, len(nums))`,
  },
  "a2z-s3-maximum-product-subarray": {
    cpp: `int maxProduct(vector<int>& nums) {
  int curMax = nums[0], curMin = nums[0], best = nums[0];
  for (int i = 1; i < (int)nums.size(); i++) {
    if (nums[i] < 0) swap(curMax, curMin);
    curMax = max(nums[i], curMax * nums[i]);
    curMin = min(nums[i], curMin * nums[i]);
    best = max(best, curMax);
  }
  return best;
}`,
    java: `int maxProduct(int[] nums) {
  int curMax = nums[0], curMin = nums[0], best = nums[0];
  for (int i = 1; i < nums.length; i++) {
    if (nums[i] < 0) { int t = curMax; curMax = curMin; curMin = t; }
    curMax = Math.max(nums[i], curMax * nums[i]);
    curMin = Math.min(nums[i], curMin * nums[i]);
    best = Math.max(best, curMax);
  }
  return best;
}`,
    python: `def max_product(nums):
    cur_max = cur_min = best = nums[0]
    for x in nums[1:]:
        if x < 0: cur_max, cur_min = cur_min, cur_max
        cur_max = max(x, cur_max * x)
        cur_min = min(x, cur_min * x)
        best = max(best, cur_max)
    return best`,
  },

  // ---- STEP 4: Binary Search ----
  "a2z-s4-implement-lower-bound": {
    cpp: `int lowerBound(vector<int>& arr, int x) {
  int lo = 0, hi = arr.size() - 1, ans = arr.size();
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (arr[mid] >= x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
    java: `int lowerBound(int[] arr, int x) {
  int lo = 0, hi = arr.length - 1, ans = arr.length;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (arr[mid] >= x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
    python: `def lower_bound(arr, x):
    lo, hi, ans = 0, len(arr) - 1, len(arr)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] >= x: ans, hi = mid, mid - 1
        else: lo = mid + 1
    return ans`,
  },
  "a2z-s4-implement-upper-bound": {
    cpp: `int upperBound(vector<int>& arr, int x) {
  int lo = 0, hi = arr.size() - 1, ans = arr.size();
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (arr[mid] > x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
    java: `int upperBound(int[] arr, int x) {
  int lo = 0, hi = arr.length - 1, ans = arr.length;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (arr[mid] > x) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
    python: `def upper_bound(arr, x):
    lo, hi, ans = 0, len(arr) - 1, len(arr)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if arr[mid] > x: ans, hi = mid, mid - 1
        else: lo = mid + 1
    return ans`,
  },
  "a2z-s4-search-insert-position": {
    cpp: `int searchInsert(vector<int>& nums, int target) {
  int lo = 0, hi = nums.size() - 1, ans = nums.size();
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] >= target) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
    java: `int searchInsert(int[] nums, int target) {
  int lo = 0, hi = nums.length - 1, ans = nums.length;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] >= target) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  return ans;
}`,
    python: `def search_insert(nums, target):
    lo, hi, ans = 0, len(nums) - 1, len(nums)
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] >= target: ans, hi = mid, mid - 1
        else: lo = mid + 1
    return ans`,
  },
  "a2z-s4-first-and-last-occurrence-in-sorted-array": {
    cpp: `pair<int, int> firstAndLast(vector<int>& arr, int x) {
  auto first = lower_bound(arr.begin(), arr.end(), x) - arr.begin();
  if (first == (int)arr.size() || arr[first] != x) return {-1, -1};
  auto last = upper_bound(arr.begin(), arr.end(), x) - arr.begin() - 1;
  return {(int)first, (int)last};
}`,
    java: `int[] firstAndLast(int[] arr, int x) {
  int first = bound(arr, x, true);
  if (first == arr.length || arr[first] != x) return new int[]{-1, -1};
  int last = bound(arr, x, false) - 1;
  return new int[]{first, last};
}`,
    python: `def first_and_last(arr, x):
    def find_bound(is_first):
        lo, hi, ans = 0, len(arr) - 1, -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if arr[mid] == x:
                ans = mid
                if is_first: hi = mid - 1
                else: lo = mid + 1
            elif arr[mid] < x: lo = mid + 1
            else: hi = mid - 1
        return ans
    return find_bound(True), find_bound(False)`,
  },
  "a2z-s4-count-occurrences-in-sorted-array": {
    cpp: `int countOccurrences(vector<int>& arr, int x) {
  auto lo = lower_bound(arr.begin(), arr.end(), x);
  auto hi = upper_bound(arr.begin(), arr.end(), x);
  return hi - lo;
}`,
    java: `int countOccurrences(int[] arr, int x) {
  int first = lowerBound(arr, x);
  int after = upperBound(arr, x);
  return after - first;
}`,
    python: `def count_occurrences(arr, x):
    from bisect import bisect_left, bisect_right
    return bisect_right(arr, x) - bisect_left(arr, x)`,
  },
  "a2z-s4-search-in-rotated-sorted-array-i": {
    cpp: `int searchRotated(vector<int>& nums, int target) {
  int lo = 0, hi = nums.size() - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] == target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
    java: `int searchRotated(int[] nums, int target) {
  int lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] == target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
    python: `def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target: return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return -1`,
  },
  "a2z-s4-search-in-rotated-sorted-array-ii": {
    cpp: `bool searchRotatedII(vector<int>& nums, int target) {
  int lo = 0, hi = nums.size() - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] == target) return true;
    if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) { lo++; hi--; continue; }
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return false;
}`,
    java: `boolean searchRotatedII(int[] nums, int target) {
  int lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] == target) return true;
    if (nums[lo] == nums[mid] && nums[mid] == nums[hi]) { lo++; hi--; continue; }
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return false;
}`,
    python: `def search_rotated_ii(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target: return True
        if nums[lo] == nums[mid] == nums[hi]: lo += 1; hi -= 1; continue
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]: hi = mid - 1
            else: lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]: lo = mid + 1
            else: hi = mid - 1
    return False`,
  },
  "a2z-s4-find-minimum-in-rotated-sorted-array": {
    cpp: `int findMinRotated(vector<int>& nums) {
  int lo = 0, hi = nums.size() - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}`,
    java: `int findMinRotated(int[] nums) {
  int lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}`,
    python: `def find_min_rotated(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]: lo = mid + 1
        else: hi = mid
    return nums[lo]`,
  },
  "a2z-s4-count-times-array-is-rotated": {
    cpp: `int countRotations(vector<int>& nums) {
  int lo = 0, hi = nums.size() - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
    java: `int countRotations(int[] nums) {
  int lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
    python: `def count_rotations(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]: lo = mid + 1
        else: hi = mid
    return lo`,
  },
  "a2z-s4-single-element-in-a-sorted-array": {
    cpp: `int singleNonDuplicate(vector<int>& nums) {
  int lo = 0, hi = nums.size() - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (mid % 2 == 1) mid--;
    if (nums[mid] == nums[mid + 1]) lo = mid + 2;
    else hi = mid;
  }
  return nums[lo];
}`,
    java: `int singleNonDuplicate(int[] nums) {
  int lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (mid % 2 == 1) mid--;
    if (nums[mid] == nums[mid + 1]) lo = mid + 2;
    else hi = mid;
  }
  return nums[lo];
}`,
    python: `def single_non_duplicate(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if mid % 2 == 1: mid -= 1
        if nums[mid] == nums[mid + 1]: lo = mid + 2
        else: hi = mid
    return nums[lo]`,
  },
  "a2z-s4-find-peak-element": {
    cpp: `int findPeakElement(vector<int>& nums) {
  int lo = 0, hi = nums.size() - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] < nums[mid + 1]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
    java: `int findPeakElement(int[] nums) {
  int lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (nums[mid] < nums[mid + 1]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`,
    python: `def find_peak_element(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]: lo = mid + 1
        else: hi = mid
    return lo`,
  },
  "a2z-s4-square-root-of-a-number-bs": {
    cpp: `int floorSqrt(int n) {
  int lo = 0, hi = n, ans = 0;
  while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (mid * mid <= n) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
}`,
    java: `int floorSqrt(int n) {
  int lo = 0, hi = n, ans = 0;
  while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (mid * mid <= n) { ans = (int) mid; lo = (int) mid + 1; }
    else hi = (int) mid - 1;
  }
  return ans;
}`,
    python: `def floor_sqrt(n):
    lo, hi, ans = 0, n, 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= n: ans, lo = mid, mid + 1
        else: hi = mid - 1
    return ans`,
  },
  "a2z-s4-nth-root-of-a-number-bs": {
    cpp: `int nthRoot(int n, int m) {
  int lo = 1, hi = m;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    long long val = 1;
    for (int i = 0; i < n && val <= m; i++) val *= mid;
    if (val == m) return mid;
    if (val < m) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    java: `int nthRoot(int n, int m) {
  int lo = 1, hi = m;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    long val = 1;
    for (int i = 0; i < n && val <= m; i++) val *= mid;
    if (val == m) return mid;
    if (val < m) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
    python: `def nth_root(n, m):
    lo, hi = 1, m
    while lo <= hi:
        mid = (lo + hi) // 2
        val = mid ** n
        if val == m: return mid
        if val < m: lo = mid + 1
        else: hi = mid - 1
    return -1`,
  },
  "a2z-s4-koko-eating-bananas": {
    cpp: `int minEatingSpeed(vector<int>& piles, int h) {
  int lo = 1, hi = *max_element(piles.begin(), piles.end());
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    long long hrs = 0;
    for (int p : piles) hrs += (p + mid - 1) / mid;
    if (hrs <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    java: `int minEatingSpeed(int[] piles, int h) {
  int lo = 1, hi = Arrays.stream(piles).max().getAsInt();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    long hrs = 0;
    for (int p : piles) hrs += (p + mid - 1) / mid;
    if (hrs <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    python: `def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((p + mid - 1) // mid for p in piles) <= h: hi = mid
        else: lo = mid + 1
    return lo`,
  },
  "a2z-s4-minimum-days-to-make-m-bouquets": {
    cpp: `int minDaysBouquets(vector<int>& bloom, int m, int k) {
  if (1LL * m * k > (int)bloom.size()) return -1;
  int lo = *min_element(bloom.begin(), bloom.end());
  int hi = *max_element(bloom.begin(), bloom.end());
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, made = 0, run = 0;
    for (int d : bloom) {
      if (d <= mid) { if (++run == k) { made++; run = 0; } }
      else run = 0;
    }
    if (made >= m) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    java: `int minDaysBouquets(int[] bloom, int m, int k) {
  if ((long) m * k > bloom.length) return -1;
  int lo = Arrays.stream(bloom).min().getAsInt();
  int hi = Arrays.stream(bloom).max().getAsInt();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, made = 0, run = 0;
    for (int d : bloom) {
      if (d <= mid) { if (++run == k) { made++; run = 0; } }
      else run = 0;
    }
    if (made >= m) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    python: `def min_days_bouquets(bloom, m, k):
    if m * k > len(bloom): return -1
    lo, hi = min(bloom), max(bloom)
    while lo < hi:
        mid, made, run = (lo + hi) // 2, 0, 0
        for d in bloom:
            if d <= mid:
                run += 1
                if run == k: made += 1; run = 0
            else: run = 0
        if made >= m: hi = mid
        else: lo = mid + 1
    return lo`,
  },
  "a2z-s4-smallest-divisor-given-a-threshold": {
    cpp: `int smallestDivisor(vector<int>& nums, int threshold) {
  int lo = 1, hi = *max_element(nums.begin(), nums.end());
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, total = 0;
    for (int x : nums) total += (x + mid - 1) / mid;
    if (total <= threshold) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    java: `int smallestDivisor(int[] nums, int threshold) {
  int lo = 1, hi = Arrays.stream(nums).max().getAsInt();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, total = 0;
    for (int x : nums) total += (x + mid - 1) / mid;
    if (total <= threshold) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    python: `def smallest_divisor(nums, threshold):
    lo, hi = 1, max(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((x + mid - 1) // mid for x in nums) <= threshold: hi = mid
        else: lo = mid + 1
    return lo`,
  },
  "a2z-s4-capacity-to-ship-packages-within-d-days": {
    cpp: `int shipWithinDays(vector<int>& weights, int days) {
  int lo = *max_element(weights.begin(), weights.end());
  int hi = accumulate(weights.begin(), weights.end(), 0);
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, need = 1, load = 0;
    for (int w : weights) {
      if (load + w > mid) { need++; load = 0; }
      load += w;
    }
    if (need <= days) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    java: `int shipWithinDays(int[] weights, int days) {
  int lo = Arrays.stream(weights).max().getAsInt();
  int hi = Arrays.stream(weights).sum();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, need = 1, load = 0;
    for (int w : weights) {
      if (load + w > mid) { need++; load = 0; }
      load += w;
    }
    if (need <= days) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    python: `def ship_within_days(weights, days):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid, need, load = (lo + hi) // 2, 1, 0
        for w in weights:
            if load + w > mid: need += 1; load = 0
            load += w
        if need <= days: hi = mid
        else: lo = mid + 1
    return lo`,
  },
  "a2z-s4-kth-missing-positive-number": {
    cpp: `int findKthPositive(vector<int>& arr, int k) {
  int lo = 0, hi = arr.size() - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int missing = arr[mid] - (mid + 1);
    if (missing < k) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo + k;
}`,
    java: `int findKthPositive(int[] arr, int k) {
  int lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int missing = arr[mid] - (mid + 1);
    if (missing < k) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo + k;
}`,
    python: `def find_kth_positive(arr, k):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] - (mid + 1) < k: lo = mid + 1
        else: hi = mid - 1
    return lo + k`,
  },
  "a2z-s4-aggressive-cows": {
    cpp: `int aggressiveCows(vector<int>& stalls, int k) {
  sort(stalls.begin(), stalls.end());
  int lo = 1, hi = stalls.back() - stalls.front(), ans = 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2, placed = 1, last = stalls[0];
    for (int i = 1; i < (int)stalls.size(); i++) {
      if (stalls[i] - last >= mid) { placed++; last = stalls[i]; }
    }
    if (placed >= k) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
}`,
    java: `int aggressiveCows(int[] stalls, int k) {
  Arrays.sort(stalls);
  int lo = 1, hi = stalls[stalls.length - 1] - stalls[0], ans = 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2, placed = 1, last = stalls[0];
    for (int i = 1; i < stalls.length; i++) {
      if (stalls[i] - last >= mid) { placed++; last = stalls[i]; }
    }
    if (placed >= k) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
}`,
    python: `def aggressive_cows(stalls, k):
    stalls.sort()
    lo, hi, ans = 1, stalls[-1] - stalls[0], 1
    while lo <= hi:
        mid, placed, last = (lo + hi) // 2, 1, stalls[0]
        for s in stalls[1:]:
            if s - last >= mid: placed += 1; last = s
        if placed >= k: ans, lo = mid, mid + 1
        else: hi = mid - 1
    return ans`,
  },
  "a2z-s4-book-allocation-split-array-largest-sum": {
    cpp: `int allocateBooks(vector<int>& pages, int m) {
  if (m > (int)pages.size()) return -1;
  int lo = *max_element(pages.begin(), pages.end());
  int hi = accumulate(pages.begin(), pages.end(), 0);
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, students = 1, cur = 0;
    for (int p : pages) {
      if (cur + p > mid) { students++; cur = 0; }
      cur += p;
    }
    if (students <= m) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    java: `int allocateBooks(int[] pages, int m) {
  if (m > pages.length) return -1;
  int lo = Arrays.stream(pages).max().getAsInt();
  int hi = Arrays.stream(pages).sum();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, students = 1, cur = 0;
    for (int p : pages) {
      if (cur + p > mid) { students++; cur = 0; }
      cur += p;
    }
    if (students <= m) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    python: `def allocate_books(pages, m):
    if m > len(pages): return -1
    lo, hi = max(pages), sum(pages)
    while lo < hi:
        mid, students, cur = (lo + hi) // 2, 1, 0
        for p in pages:
            if cur + p > mid: students += 1; cur = 0
            cur += p
        if students <= m: hi = mid
        else: lo = mid + 1
    return lo`,
  },
  "a2z-s4-painter-s-partition-problem": {
    cpp: `int minPainterTime(vector<int>& boards, int k) {
  int lo = *max_element(boards.begin(), boards.end());
  int hi = accumulate(boards.begin(), boards.end(), 0);
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, painters = 1, cur = 0;
    for (int b : boards) {
      if (cur + b > mid) { painters++; cur = 0; }
      cur += b;
    }
    if (painters <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    java: `int minPainterTime(int[] boards, int k) {
  int lo = Arrays.stream(boards).max().getAsInt();
  int hi = Arrays.stream(boards).sum();
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2, painters = 1, cur = 0;
    for (int b : boards) {
      if (cur + b > mid) { painters++; cur = 0; }
      cur += b;
    }
    if (painters <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    python: `def min_painter_time(boards, k):
    lo, hi = max(boards), sum(boards)
    while lo < hi:
        mid, painters, cur = (lo + hi) // 2, 1, 0
        for b in boards:
            if cur + b > mid: painters += 1; cur = 0
            cur += b
        if painters <= k: hi = mid
        else: lo = mid + 1
    return lo`,
  },
  "a2z-s4-minimize-max-distance-to-gas-station": {
    cpp: `double minmaxGasDist(vector<int>& stations, int k) {
  double lo = 0, hi = stations.back() - stations.front();
  while (hi - lo > 1e-6) {
    double mid = (lo + hi) / 2.0;
    int need = 0;
    for (int i = 1; i < (int)stations.size(); i++)
      need += (int)((stations[i] - stations[i - 1]) / mid);
    if (need <= k) hi = mid;
    else lo = mid;
  }
  return hi;
}`,
    java: `double minmaxGasDist(int[] stations, int k) {
  double lo = 0, hi = stations[stations.length - 1] - stations[0];
  while (hi - lo > 1e-6) {
    double mid = (lo + hi) / 2.0;
    int need = 0;
    for (int i = 1; i < stations.length; i++)
      need += (int) ((stations[i] - stations[i - 1]) / mid);
    if (need <= k) hi = mid;
    else lo = mid;
  }
  return hi;
}`,
    python: `def minmax_gas_dist(stations, k):
    lo, hi = 0.0, float(stations[-1] - stations[0])
    while hi - lo > 1e-6:
        mid = (lo + hi) / 2.0
        need = sum(int((stations[i] - stations[i - 1]) / mid) for i in range(1, len(stations)))
        if need <= k: hi = mid
        else: lo = mid
    return hi`,
  },
  "a2z-s4-median-of-two-sorted-arrays": {
    cpp: `double findMedianSortedArrays(vector<int>& a, vector<int>& b) {
  if (a.size() > b.size()) return findMedianSortedArrays(b, a);
  int m = a.size(), n = b.size(), lo = 0, hi = m;
  while (lo <= hi) {
    int i = (lo + hi) / 2, j = (m + n + 1) / 2 - i;
    int aL = i == 0 ? INT_MIN : a[i - 1], aR = i == m ? INT_MAX : a[i];
    int bL = j == 0 ? INT_MIN : b[j - 1], bR = j == n ? INT_MAX : b[j];
    if (aL <= bR && bL <= aR) {
      if ((m + n) % 2) return max(aL, bL);
      return (max(aL, bL) + min(aR, bR)) / 2.0;
    }
    if (aL > bR) hi = i - 1;
    else lo = i + 1;
  }
  return 0.0;
}`,
    java: `double findMedianSortedArrays(int[] a, int[] b) {
  if (a.length > b.length) return findMedianSortedArrays(b, a);
  int m = a.length, n = b.length, lo = 0, hi = m;
  while (lo <= hi) {
    int i = (lo + hi) / 2, j = (m + n + 1) / 2 - i;
    int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];
    int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];
    if (aL <= bR && bL <= aR) {
      if ((m + n) % 2 == 1) return Math.max(aL, bL);
      return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;
    }
    if (aL > bR) hi = i - 1;
    else lo = i + 1;
  }
  return 0.0;
}`,
    python: `def find_median_sorted_arrays(a, b):
    if len(a) > len(b): a, b = b, a
    m, n = len(a), len(b)
    lo, hi = 0, m
    while lo <= hi:
        i = (lo + hi) // 2
        j = (m + n + 1) // 2 - i
        aL = float("-inf") if i == 0 else a[i - 1]
        aR = float("inf") if i == m else a[i]
        bL = float("-inf") if j == 0 else b[j - 1]
        bR = float("inf") if j == n else b[j]
        if aL <= bR and bL <= aR:
            if (m + n) % 2: return max(aL, bL)
            return (max(aL, bL) + min(aR, bR)) / 2.0
        if aL > bR: hi = i - 1
        else: lo = i + 1`,
  },
  "a2z-s4-kth-element-of-two-sorted-arrays": {
    cpp: `int kthElement(vector<int>& a, vector<int>& b, int k) {
  if (a.size() > b.size()) return kthElement(b, a, k);
  int m = a.size(), n = b.size();
  int lo = max(0, k - n), hi = min(k, m);
  while (lo <= hi) {
    int i = (lo + hi) / 2, j = k - i;
    int aL = i == 0 ? INT_MIN : a[i - 1], aR = i == m ? INT_MAX : a[i];
    int bL = j == 0 ? INT_MIN : b[j - 1], bR = j == n ? INT_MAX : b[j];
    if (aL <= bR && bL <= aR) return max(aL, bL);
    if (aL > bR) hi = i - 1;
    else lo = i + 1;
  }
  return -1;
}`,
    java: `int kthElement(int[] a, int[] b, int k) {
  if (a.length > b.length) return kthElement(b, a, k);
  int m = a.length, n = b.length;
  int lo = Math.max(0, k - n), hi = Math.min(k, m);
  while (lo <= hi) {
    int i = (lo + hi) / 2, j = k - i;
    int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1], aR = i == m ? Integer.MAX_VALUE : a[i];
    int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1], bR = j == n ? Integer.MAX_VALUE : b[j];
    if (aL <= bR && bL <= aR) return Math.max(aL, bL);
    if (aL > bR) hi = i - 1;
    else lo = i + 1;
  }
  return -1;
}`,
    python: `def kth_element(a, b, k):
    if len(a) > len(b): a, b = b, a
    m, n = len(a), len(b)
    lo, hi = max(0, k - n), min(k, m)
    while lo <= hi:
        i = (lo + hi) // 2
        j = k - i
        aL = float("-inf") if i == 0 else a[i - 1]
        aR = float("inf") if i == m else a[i]
        bL = float("-inf") if j == 0 else b[j - 1]
        bR = float("inf") if j == n else b[j]
        if aL <= bR and bL <= aR: return max(aL, bL)
        if aL > bR: hi = i - 1
        else: lo = i + 1`,
  },
  "a2z-s4-row-with-maximum-number-of-1s": {
    cpp: `int rowWithMax1s(vector<vector<int>>& mat) {
  int bestRow = -1, bestCount = 0, C = mat[0].size();
  for (int r = 0; r < (int)mat.size(); r++) {
    int first = lower_bound(mat[r].begin(), mat[r].end(), 1) - mat[r].begin();
    int ones = C - first;
    if (ones > bestCount) { bestCount = ones; bestRow = r; }
  }
  return bestRow;
}`,
    java: `int rowWithMax1s(int[][] mat) {
  int bestRow = -1, bestCount = 0, C = mat[0].length;
  for (int r = 0; r < mat.length; r++) {
    int lo = 0, hi = C;
    while (lo < hi) {
      int mid = (lo + hi) / 2;
      if (mat[r][mid] == 1) hi = mid; else lo = mid + 1;
    }
    if (C - lo > bestCount) { bestCount = C - lo; bestRow = r; }
  }
  return bestRow;
}`,
    python: `def row_with_max_1s(mat):
    from bisect import bisect_left
    best_row, best_cnt, C = -1, 0, len(mat[0])
    for r, row in enumerate(mat):
        ones = C - bisect_left(row, 1)
        if ones > best_cnt: best_cnt, best_row = ones, r
    return best_row`,
  },
  "a2z-s4-search-in-a-2d-matrix": {
    cpp: `bool searchMatrix(vector<vector<int>>& mat, int target) {
  int R = mat.size(), C = mat[0].size();
  int lo = 0, hi = R * C - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int val = mat[mid / C][mid % C];
    if (val == target) return true;
    if (val < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}`,
    java: `boolean searchMatrix(int[][] mat, int target) {
  int R = mat.length, C = mat[0].length;
  int lo = 0, hi = R * C - 1;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int val = mat[mid / C][mid % C];
    if (val == target) return true;
    if (val < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return false;
}`,
    python: `def search_matrix(mat, target):
    R, C = len(mat), len(mat[0])
    lo, hi = 0, R * C - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        val = mat[mid // C][mid % C]
        if val == target: return True
        if val < target: lo = mid + 1
        else: hi = mid - 1
    return False`,
  },
  "a2z-s4-search-in-row-column-sorted-matrix": {
    cpp: `bool searchRowColSorted(vector<vector<int>>& mat, int target) {
  int r = 0, c = mat[0].size() - 1;
  while (r < (int)mat.size() && c >= 0) {
    if (mat[r][c] == target) return true;
    if (mat[r][c] > target) c--;
    else r++;
  }
  return false;
}`,
    java: `boolean searchRowColSorted(int[][] mat, int target) {
  int r = 0, c = mat[0].length - 1;
  while (r < mat.length && c >= 0) {
    if (mat[r][c] == target) return true;
    if (mat[r][c] > target) c--;
    else r++;
  }
  return false;
}`,
    python: `def search_row_col_sorted(mat, target):
    r, c = 0, len(mat[0]) - 1
    while r < len(mat) and c >= 0:
        if mat[r][c] == target: return True
        if mat[r][c] > target: c -= 1
        else: r += 1
    return False`,
  },
  "a2z-s4-find-peak-element-2d-matrix": {
    cpp: `pair<int, int> findPeakGrid(vector<vector<int>>& mat) {
  int R = mat.size(), lo = 0, hi = mat[0].size() - 1;
  while (lo <= hi) {
    int mid = (lo + hi) / 2, maxR = 0;
    for (int r = 1; r < R; r++)
      if (mat[r][mid] > mat[maxR][mid]) maxR = r;
    int left = mid > 0 ? mat[maxR][mid - 1] : -1;
    int right = mid + 1 < (int)mat[0].size() ? mat[maxR][mid + 1] : -1;
    if (mat[maxR][mid] > left && mat[maxR][mid] > right) return {maxR, mid};
    if (left > mat[maxR][mid]) hi = mid - 1;
    else lo = mid + 1;
  }
  return {-1, -1};
}`,
    java: `int[] findPeakGrid(int[][] mat) {
  int R = mat.length, lo = 0, hi = mat[0].length - 1;
  while (lo <= hi) {
    int mid = (lo + hi) / 2, maxR = 0;
    for (int r = 1; r < R; r++)
      if (mat[r][mid] > mat[maxR][mid]) maxR = r;
    int left = mid > 0 ? mat[maxR][mid - 1] : -1;
    int right = mid + 1 < mat[0].length ? mat[maxR][mid + 1] : -1;
    if (mat[maxR][mid] > left && mat[maxR][mid] > right) return new int[]{maxR, mid};
    if (left > mat[maxR][mid]) hi = mid - 1;
    else lo = mid + 1;
  }
  return new int[]{-1, -1};
}`,
    python: `def find_peak_grid(mat):
    R, C = len(mat), len(mat[0])
    lo, hi = 0, C - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        max_r = max(range(R), key=lambda r: mat[r][mid])
        left = mat[max_r][mid - 1] if mid > 0 else -1
        right = mat[max_r][mid + 1] if mid + 1 < C else -1
        if mat[max_r][mid] > left and mat[max_r][mid] > right: return max_r, mid
        if left > mat[max_r][mid]: hi = mid - 1
        else: lo = mid + 1`,
  },
  "a2z-s4-matrix-median": {
    cpp: `int matrixMedian(vector<vector<int>>& mat) {
  int R = mat.size(), C = mat[0].size();
  int lo = 1, hi = 1e9, need = (R * C) / 2;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2, cnt = 0;
    for (auto& row : mat)
      cnt += upper_bound(row.begin(), row.end(), mid) - row.begin();
    if (cnt <= need) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo;
}`,
    java: `int matrixMedian(int[][] mat) {
  int R = mat.length, C = mat[0].length;
  int lo = 1, hi = (int) 1e9, need = (R * C) / 2;
  while (lo <= hi) {
    int mid = lo + (hi - lo) / 2, cnt = 0;
    for (int[] row : mat) {
      int l = 0, r = C;
      while (l < r) { int m = (l + r) / 2; if (row[m] <= mid) l = m + 1; else r = m; }
      cnt += l;
    }
    if (cnt <= need) lo = mid + 1;
    else hi = mid - 1;
  }
  return lo;
}`,
    python: `def matrix_median(mat):
    from bisect import bisect_right
    R, C = len(mat), len(mat[0])
    lo = min(row[0] for row in mat)
    hi = max(row[-1] for row in mat)
    need = (R * C) // 2
    while lo <= hi:
        mid = (lo + hi) // 2
        if sum(bisect_right(row, mid) for row in mat) <= need: lo = mid + 1
        else: hi = mid - 1
    return lo`,
  },
};
