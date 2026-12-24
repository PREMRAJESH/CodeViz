import type { RawLangSnippets } from "./types.ts";

// Steps 15-18 exact title-specific C++, Java, and Python implementations
export const PROBLEM_CODE_PART4: Record<string, RawLangSnippets> = {
  // ---- STEP 15: Graphs ----
  "a2z-s15-introduction-to-graphs-representations": {
    cpp: `vector<vector<int>> buildAdjList(int n, vector<pair<int, int>>& edges) {
  vector<vector<int>> adj(n);
  for (auto& [u, v] : edges) {
    adj[u].push_back(v);
    adj[v].push_back(u);
  }
  return adj;
}`,
    java: `List<List<Integer>> buildAdjList(int n, int[][] edges) {
  List<List<Integer>> adj = new ArrayList<>();
  for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
  for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
  return adj;
}`,
    python: `def build_adj_list(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v); adj[v].append(u)
    return adj`,
  },
  "a2z-s15-connected-components": {
    cpp: `int countComponents(int n, vector<vector<int>>& adj) {
  vector<bool> vis(n, false); int comps = 0;
  function<void(int)> dfs = [&](int u) {
    vis[u] = true; for (int v : adj[u]) if (!vis[v]) dfs(v);
  };
  for (int i = 0; i < n; i++) if (!vis[i]) { comps++; dfs(i); }
  return comps;
}`,
    java: `int countComponents(int n, List<List<Integer>> adj) {
  boolean[] vis = new boolean[n]; int comps = 0;
  for (int i = 0; i < n; i++) if (!vis[i]) { comps++; dfs(i, adj, vis); }
  return comps;
}`,
    python: `def count_components(n, adj):
    vis, comps = set(), 0
    def dfs(u):
        vis.add(u)
        for v in adj[u]:
            if v not in vis: dfs(v)
    for i in range(n):
        if i not in vis: comps += 1; dfs(i)
    return comps`,
  },
  "a2z-s15-depth-first-search-dfs": {
    cpp: `void dfs(int u, vector<vector<int>>& adj, vector<bool>& vis, vector<int>& order) {
  vis[u] = true; order.push_back(u);
  for (int v : adj[u]) if (!vis[v]) dfs(v, adj, vis, order);
}`,
    java: `void dfs(int u, List<List<Integer>> adj, boolean[] vis, List<Integer> order) {
  vis[u] = true; order.add(u);
  for (int v : adj.get(u)) if (!vis[v]) dfs(v, adj, vis, order);
}`,
    python: `def dfs_graph(adj, start):
    vis, order = set(), []
    def dfs(u):
        vis.add(u); order.append(u)
        for v in adj[u]:
            if v not in vis: dfs(v)
    dfs(start); return order`,
  },
  "a2z-s15-number-of-provinces": {
    cpp: `int findCircleNum(vector<vector<int>>& mat) {
  int n = mat.size(), prov = 0; vector<bool> vis(n, false);
  function<void(int)> dfs = [&](int u) {
    vis[u] = true;
    for (int v = 0; v < n; v++) if (mat[u][v] && !vis[v]) dfs(v);
  };
  for (int i = 0; i < n; i++) if (!vis[i]) { prov++; dfs(i); }
  return prov;
}`,
    java: `int findCircleNum(int[][] mat) {
  int n = mat.length, prov = 0; boolean[] vis = new boolean[n];
  for (int i = 0; i < n; i++) if (!vis[i]) { prov++; dfsMat(i, mat, vis); }
  return prov;
}`,
    python: `def find_circle_num(mat):
    n, vis, prov = len(mat), set(), 0
    def dfs(u):
        vis.add(u)
        for v in range(n):
            if mat[u][v] and v not in vis: dfs(v)
    for i in range(n):
        if i not in vis: prov += 1; dfs(i)
    return prov`,
  },
  "a2z-s15-flood-fill-algorithm": {
    cpp: `vector<vector<int>> floodFill(vector<vector<int>>& img, int sr, int sc, int color) {
  int orig = img[sr][sc]; if (orig == color) return img;
  function<void(int, int)> dfs = [&](int r, int c) {
    if (r < 0 || c < 0 || r >= (int)img.size() || c >= (int)img[0].size() || img[r][c] != orig) return;
    img[r][c] = color;
    dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1);
  };
  dfs(sr, sc); return img;
}`,
    java: `int[][] floodFill(int[][] img, int sr, int sc, int color) {
  int orig = img[sr][sc]; if (orig == color) return img;
  fillDfs(img, sr, sc, orig, color); return img;
}
void fillDfs(int[][] img, int r, int c, int orig, int color) {
  if (r < 0 || c < 0 || r >= img.length || c >= img[0].length || img[r][c] != orig) return;
  img[r][c] = color;
  fillDfs(img, r+1, c, orig, color); fillDfs(img, r-1, c, orig, color);
  fillDfs(img, r, c+1, orig, color); fillDfs(img, r, c-1, orig, color);
}`,
    python: `def flood_fill(img, sr, sc, color):
    orig, R, C = img[sr][sc], len(img), len(img[0])
    if orig == color: return img
    def dfs(r, c):
        if r < 0 or c < 0 or r >= R or c >= C or img[r][c] != orig: return
        img[r][c] = color
        dfs(r+1, c); dfs(r-1, c); dfs(r, c+1); dfs(r, c-1)
    dfs(sr, sc); return img`,
  },
  "a2z-s15-cycle-detection-in-undirected-graph-bfs": {
    cpp: `bool hasCycleUndirectedBFS(int src, vector<vector<int>>& adj, vector<bool>& vis) {
  queue<pair<int, int>> q; q.push({src, -1}); vis[src] = true;
  while (!q.empty()) {
    auto [u, par] = q.front(); q.pop();
    for (int v : adj[u]) {
      if (!vis[v]) { vis[v] = true; q.push({v, u}); }
      else if (v != par) return true;
    }
  }
  return false;
}`,
    java: `boolean hasCycleUndirectedBFS(int src, List<List<Integer>> adj, boolean[] vis) {
  Queue<int[]> q = new ArrayDeque<>(); q.add(new int[]{src, -1}); vis[src] = true;
  while (!q.isEmpty()) {
    int[] cur = q.poll(); int u = cur[0], par = cur[1];
    for (int v : adj.get(u)) {
      if (!vis[v]) { vis[v] = true; q.add(new int[]{v, u}); }
      else if (v != par) return true;
    }
  }
  return false;
}`,
    python: `def has_cycle_undirected_bfs(adj):
    vis = set()
    for start in range(len(adj)):
        if start in vis: continue
        vis.add(start); q = deque([(start, -1)])
        while q:
            u, par = q.popleft()
            for v in adj[u]:
                if v not in vis: vis.add(v); q.append((v, u))
                elif v != par: return True
    return False`,
  },
  "a2z-s15-cycle-detection-in-undirected-graph-dfs": {
    cpp: `bool hasCycleUndirectedDFS(int u, int par, vector<vector<int>>& adj, vector<bool>& vis) {
  vis[u] = true;
  for (int v : adj[u]) {
    if (!vis[v]) { if (hasCycleUndirectedDFS(v, u, adj, vis)) return true; }
    else if (v != par) return true;
  }
  return false;
}`,
    java: `boolean hasCycleUndirectedDFS(int u, int par, List<List<Integer>> adj, boolean[] vis) {
  vis[u] = true;
  for (int v : adj.get(u)) {
    if (!vis[v]) { if (hasCycleUndirectedDFS(v, u, adj, vis)) return true; }
    else if (v != par) return true;
  }
  return false;
}`,
    python: `def has_cycle_undirected_dfs(adj):
    vis = set()
    def dfs(u, par):
        vis.add(u)
        for v in adj[u]:
            if v not in vis:
                if dfs(v, u): return True
            elif v != par: return True
        return False
    return any(i not in vis and dfs(i, -1) for i in range(len(adj)))`,
  },
  "a2z-s15-01-matrix-nearest-1-distance": {
    cpp: `vector<vector<int>> nearestZeroDist(vector<vector<int>>& mat) {
  int R = mat.size(), C = mat[0].size();
  vector<vector<int>> dist(R, vector<int>(C, -1));
  queue<pair<int, int>> q;
  for (int r = 0; r < R; r++) for (int c = 0; c < C; c++)
    if (mat[r][c] == 0) { dist[r][c] = 0; q.push({r, c}); }
  int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
  while (!q.empty()) {
    auto [r, c] = q.front(); q.pop();
    for (int k = 0; k < 4; k++) {
      int nr = r + dr[k], nc = c + dc[k];
      if (nr >= 0 && nc >= 0 && nr < R && nc < C && dist[nr][nc] == -1) {
        dist[nr][nc] = dist[r][c] + 1; q.push({nr, nc});
      }
    }
  }
  return dist;
}`,
    java: `int[][] nearestZeroDist(int[][] mat) {
  int R = mat.length, C = mat[0].length;
  int[][] dist = new int[R][C]; for (int[] row : dist) Arrays.fill(row, -1);
  Queue<int[]> q = new ArrayDeque<>();
  for (int r = 0; r < R; r++) for (int c = 0; c < C; c++)
    if (mat[r][c] == 0) { dist[r][c] = 0; q.add(new int[]{r, c}); }
  int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
  while (!q.isEmpty()) {
    int[] cur = q.poll();
    for (int[] d : dirs) {
      int nr = cur[0] + d[0], nc = cur[1] + d[1];
      if (nr >= 0 && nc >= 0 && nr < R && nc < C && dist[nr][nc] == -1) {
        dist[nr][nc] = dist[cur[0]][cur[1]] + 1; q.add(new int[]{nr, nc});
      }
    }
  }
  return dist;
}`,
    python: `def nearest_zero_dist(mat):
    R, C = len(mat), len(mat[0])
    dist = [[-1] * C for _ in range(R)]
    q = deque()
    for r in range(R):
        for c in range(C):
            if mat[r][c] == 0: dist[r][c] = 0; q.append((r, c))
    while q:
        r, c = q.popleft()
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1; q.append((nr, nc))
    return dist`,
  },
  "a2z-s15-surrounded-regions": {
    cpp: `void solveSurrounded(vector<vector<char>>& b) {
  int R = b.size(), C = b[0].size();
  function<void(int, int)> dfs = [&](int r, int c) {
    if (r < 0 || c < 0 || r >= R || c >= C || b[r][c] != 'O') return;
    b[r][c] = '#'; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  };
  for (int r = 0; r < R; r++) { dfs(r, 0); dfs(r, C - 1); }
  for (int c = 0; c < C; c++) { dfs(0, c); dfs(R - 1, c); }
  for (auto& row : b) for (char& ch : row) ch = (ch == '#') ? 'O' : 'X';
}`,
    java: `void solveSurrounded(char[][] b) {
  int R = b.length, C = b[0].length;
  for (int r = 0; r < R; r++) { markO(b, r, 0); markO(b, r, C - 1); }
  for (int c = 0; c < C; c++) { markO(b, 0, c); markO(b, R - 1, c); }
  for (int r = 0; r < R; r++) for (int c = 0; c < C; c++)
    b[r][c] = b[r][c] == '#' ? 'O' : 'X';
}`,
    python: `def solve_surrounded(board):
    R, C = len(board), len(board[0])
    def dfs(r, c):
        if r < 0 or c < 0 or r >= R or c >= C or board[r][c] != "O": return
        board[r][c] = "#"; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
    for r in range(R): dfs(r, 0); dfs(r, C - 1)
    for c in range(C): dfs(0, c); dfs(R - 1, c)
    for r in range(R):
        for c in range(C):
            board[r][c] = "O" if board[r][c] == "#" else "X"`,
  },
  "a2z-s15-number-of-enclaves": {
    cpp: `int numEnclaves(vector<vector<int>>& g) {
  int R = g.size(), C = g[0].size();
  function<void(int, int)> dfs = [&](int r, int c) {
    if (r < 0 || c < 0 || r >= R || c >= C || g[r][c] != 1) return;
    g[r][c] = 0; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  };
  for (int r = 0; r < R; r++) { dfs(r, 0); dfs(r, C - 1); }
  for (int c = 0; c < C; c++) { dfs(0, c); dfs(R - 1, c); }
  int cnt = 0; for (auto& row : g) for (int x : row) cnt += x;
  return cnt;
}`,
    java: `int numEnclaves(int[][] g) {
  int R = g.length, C = g[0].length;
  for (int r = 0; r < R; r++) { sink(g, r, 0); sink(g, r, C - 1); }
  for (int c = 0; c < C; c++) { sink(g, 0, c); sink(g, R - 1, c); }
  int cnt = 0; for (int[] row : g) for (int x : row) cnt += x;
  return cnt;
}`,
    python: `def num_enclaves(g):
    R, C = len(g), len(g[0])
    def dfs(r, c):
        if r < 0 or c < 0 or r >= R or c >= C or g[r][c] != 1: return
        g[r][c] = 0; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)
    for r in range(R): dfs(r, 0); dfs(r, C - 1)
    for c in range(C): dfs(0, c); dfs(R - 1, c)
    return sum(sum(row) for row in g)`,
  },
  "a2z-s15-word-ladder-i": {
    cpp: `int ladderLength(string begin, string end, vector<string>& list) {
  unordered_set<string> words(list.begin(), list.end());
  queue<pair<string, int>> q; q.push({begin, 1});
  while (!q.empty()) {
    auto [w, steps] = q.front(); q.pop();
    if (w == end) return steps;
    for (int i = 0; i < (int)w.size(); i++) {
      char orig = w[i];
      for (char c = 'a'; c <= 'z'; c++) {
        w[i] = c;
        if (words.erase(w)) q.push({w, steps + 1});
      }
      w[i] = orig;
    }
  }
  return 0;
}`,
    java: `int ladderLength(String begin, String end, List<String> list) {
  Set<String> words = new HashSet<>(list);
  Queue<Object[]> q = new ArrayDeque<>(); q.add(new Object[]{begin, 1});
  while (!q.isEmpty()) {
    Object[] cur = q.poll(); String w = (String) cur[0]; int steps = (int) cur[1];
    if (w.equals(end)) return steps;
    char[] arr = w.toCharArray();
    for (int i = 0; i < arr.length; i++) {
      char orig = arr[i];
      for (char c = 'a'; c <= 'z'; c++) {
        arr[i] = c; String next = new String(arr);
        if (words.remove(next)) q.add(new Object[]{next, steps + 1});
      }
      arr[i] = orig;
    }
  }
  return 0;
}`,
    python: `def ladder_length(begin, end, word_list):
    words, q = set(word_list), deque([(begin, 1)])
    while q:
        w, steps = q.popleft()
        if w == end: return steps
        for i in range(len(w)):
            for c in "abcdefghijklmnopqrstuvwxyz":
                nxt = w[:i] + c + w[i + 1:]
                if nxt in words: words.remove(nxt); q.append((nxt, steps + 1))
    return 0`,
  },
  "a2z-s15-word-ladder-ii": {
    cpp: `vector<vector<string>> findLadders(string begin, string end, vector<string>& list) {
  unordered_set<string> words(list.begin(), list.end());
  vector<vector<string>> ans; queue<vector<string>> q; q.push({begin});
  while (!q.empty() && ans.empty()) {
    unordered_set<string> levelUsed;
    for (int sz = q.size(); sz > 0; sz--) {
      auto path = q.front(); q.pop(); string w = path.back();
      if (w == end) { ans.push_back(path); continue; }
      for (int i = 0; i < (int)w.size(); i++) {
        char orig = w[i];
        for (char c = 'a'; c <= 'z'; c++) {
          w[i] = c;
          if (words.count(w)) { levelUsed.insert(w); auto np = path; np.push_back(w); q.push(np); }
        }
        w[i] = orig;
      }
    }
    for (auto& u : levelUsed) words.erase(u);
  }
  return ans;
}`,
    java: `List<List<String>> findLadders(String begin, String end, List<String> list) {
  Set<String> words = new HashSet<>(list);
  List<List<String>> ans = new ArrayList<>();
  Queue<List<String>> q = new ArrayDeque<>(); q.add(List.of(begin));
  while (!q.isEmpty() && ans.isEmpty()) {
    Set<String> used = new HashSet<>();
    for (int sz = q.size(); sz > 0; sz--) {
      List<String> path = q.poll(); String w = path.get(path.size() - 1);
      if (w.equals(end)) { ans.add(path); continue; }
      char[] arr = w.toCharArray();
      for (int i = 0; i < arr.length; i++) {
        char orig = arr[i];
        for (char c = 'a'; c <= 'z'; c++) {
          arr[i] = c; String next = new String(arr);
          if (words.contains(next)) { used.add(next); List<String> np = new ArrayList<>(path); np.add(next); q.add(np); }
        }
        arr[i] = orig;
      }
    }
    words.removeAll(used);
  }
  return ans;
}`,
    python: `def find_ladders(begin, end, word_list):
    words, layer, ans = set(word_list), [[begin]], []
    while layer and not ans:
        nxt_layer, used = [], set()
        for path in layer:
            w = path[-1]
            if w == end: ans.append(path); continue
            for i in range(len(w)):
                for c in "abcdefghijklmnopqrstuvwxyz":
                    nw = w[:i] + c + w[i + 1:]
                    if nw in words: used.add(nw); nxt_layer.append(path + [nw])
        words -= used; layer = nxt_layer
    return ans`,
  },
  "a2z-s15-bipartite-graph-check-bfs-dfs": {
    cpp: `bool isBipartite(vector<vector<int>>& adj) {
  int n = adj.size(); vector<int> col(n, -1);
  for (int i = 0; i < n; i++) {
    if (col[i] != -1) continue;
    queue<int> q; q.push(i); col[i] = 0;
    while (!q.empty()) {
      int u = q.front(); q.pop();
      for (int v : adj[u]) {
        if (col[v] == -1) { col[v] = 1 - col[u]; q.push(v); }
        else if (col[v] == col[u]) return false;
      }
    }
  }
  return true;
}`,
    java: `boolean isBipartite(int[][] adj) {
  int n = adj.length; int[] col = new int[n]; Arrays.fill(col, -1);
  for (int i = 0; i < n; i++) {
    if (col[i] != -1) continue;
    Queue<Integer> q = new ArrayDeque<>(); q.add(i); col[i] = 0;
    while (!q.isEmpty()) {
      int u = q.poll();
      for (int v : adj[u]) {
        if (col[v] == -1) { col[v] = 1 - col[u]; q.add(v); }
        else if (col[v] == col[u]) return false;
      }
    }
  }
  return true;
}`,
    python: `def is_bipartite(adj):
    col = {}
    for start in range(len(adj)):
        if start in col: continue
        col[start] = 0; q = deque([start])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if v not in col: col[v] = 1 - col[u]; q.append(v)
                elif col[v] == col[u]: return False
    return True`,
  },
  "a2z-s15-cycle-detection-in-directed-graph-dfs": {
    cpp: `bool hasCycleDirected(int n, vector<vector<int>>& adj) {
  vector<int> state(n, 0); // 0=unvisited, 1=visiting, 2=done
  function<bool(int)> dfs = [&](int u) {
    state[u] = 1;
    for (int v : adj[u]) {
      if (state[v] == 1) return true;
      if (state[v] == 0 && dfs(v)) return true;
    }
    state[u] = 2; return false;
  };
  for (int i = 0; i < n; i++) if (state[i] == 0 && dfs(i)) return true;
  return false;
}`,
    java: `boolean hasCycleDirected(int n, List<List<Integer>> adj) {
  int[] state = new int[n];
  for (int i = 0; i < n; i++) if (state[i] == 0 && dfsDir(i, adj, state)) return true;
  return false;
}
boolean dfsDir(int u, List<List<Integer>> adj, int[] state) {
  state[u] = 1;
  for (int v : adj.get(u)) {
    if (state[v] == 1) return true;
    if (state[v] == 0 && dfsDir(v, adj, state)) return true;
  }
  state[u] = 2; return false;
}`,
    python: `def has_cycle_directed(adj):
    state = [0] * len(adj)
    def dfs(u):
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1: return True
            if state[v] == 0 and dfs(v): return True
        state[u] = 2; return False
    return any(state[i] == 0 and dfs(i) for i in range(len(adj)))`,
  },
  "a2z-s15-topological-sort-dfs-kahn-s-bfs": {
    cpp: `vector<int> kahnTopoSort(int n, vector<vector<int>>& adj) {
  vector<int> indeg(n, 0), order;
  for (int u = 0; u < n; u++) for (int v : adj[u]) indeg[v]++;
  queue<int> q; for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
  while (!q.empty()) {
    int u = q.front(); q.pop(); order.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
  }
  return order;
}`,
    java: `List<Integer> kahnTopoSort(int n, List<List<Integer>> adj) {
  int[] indeg = new int[n];
  for (int u = 0; u < n; u++) for (int v : adj.get(u)) indeg[v]++;
  Queue<Integer> q = new ArrayDeque<>(); List<Integer> order = new ArrayList<>();
  for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
  while (!q.isEmpty()) {
    int u = q.poll(); order.add(u);
    for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
  }
  return order;
}`,
    python: `def kahn_topo_sort(adj):
    n = len(adj); indeg = [0] * n
    for u in range(n):
        for v in adj[u]: indeg[v] += 1
    q, order = deque(i for i in range(n) if indeg[i] == 0), []
    while q:
        u = q.popleft(); order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0: q.append(v)
    return order`,
  },
  "a2z-s15-find-eventual-safe-states": {
    cpp: `vector<int> eventualSafeNodes(vector<vector<int>>& g) {
  int n = g.size(); vector<vector<int>> rev(n); vector<int> outdeg(n, 0);
  for (int u = 0; u < n; u++) { outdeg[u] = g[u].size(); for (int v : g[u]) rev[v].push_back(u); }
  queue<int> q; for (int i = 0; i < n; i++) if (outdeg[i] == 0) q.push(i);
  vector<int> safe;
  while (!q.empty()) {
    int u = q.front(); q.pop(); safe.push_back(u);
    for (int p : rev[u]) if (--outdeg[p] == 0) q.push(p);
  }
  sort(safe.begin(), safe.end()); return safe;
}`,
    java: `List<Integer> eventualSafeNodes(int[][] g) {
  int n = g.length; List<List<Integer>> rev = new ArrayList<>(); int[] outdeg = new int[n];
  for (int i = 0; i < n; i++) rev.add(new ArrayList<>());
  for (int u = 0; u < n; u++) { outdeg[u] = g[u].length; for (int v : g[u]) rev.get(v).add(u); }
  Queue<Integer> q = new ArrayDeque<>(); for (int i = 0; i < n; i++) if (outdeg[i] == 0) q.add(i);
  List<Integer> safe = new ArrayList<>();
  while (!q.isEmpty()) { int u = q.poll(); safe.add(u); for (int p : rev.get(u)) if (--outdeg[p] == 0) q.add(p); }
  Collections.sort(safe); return safe;
}`,
    python: `def eventual_safe_nodes(g):
    n = len(g); rev = [[] for _ in range(n)]; outdeg = [len(g[u]) for u in range(n)]
    for u, nbrs in enumerate(g):
        for v in nbrs: rev[v].append(u)
    q, safe = deque(i for i in range(n) if outdeg[i] == 0), []
    while q:
        u = q.popleft(); safe.append(u)
        for p in rev[u]:
            outdeg[p] -= 1
            if outdeg[p] == 0: q.append(p)
    return sorted(safe)`,
  },
  "a2z-s15-shortest-path-in-unit-weight-undirected-graph": {
    cpp: `vector<int> shortestUnitPath(int n, vector<vector<int>>& adj, int src) {
  vector<int> dist(n, -1); queue<int> q;
  dist[src] = 0; q.push(src);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
  }
  return dist;
}`,
    java: `int[] shortestUnitPath(int n, List<List<Integer>> adj, int src) {
  int[] dist = new int[n]; Arrays.fill(dist, -1);
  Queue<Integer> q = new ArrayDeque<>(); dist[src] = 0; q.add(src);
  while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }
  }
  return dist;
}`,
    python: `def shortest_unit_path(adj, src):
    dist, q = [-1] * len(adj), deque([src]); dist[src] = 0
    while q:
        u = q.popleft()
        for v in adj[u]:
            if dist[v] == -1: dist[v] = dist[u] + 1; q.append(v)
    return dist`,
  },
  "a2z-s15-shortest-path-in-dag": {
    cpp: `vector<int> shortestPathDAG(int n, vector<vector<pair<int, int>>>& adj, int src) {
  vector<int> topo = topoOrder(n, adj);
  vector<int> dist(n, 1e9); dist[src] = 0;
  for (int u : topo) if (dist[u] < 1e9)
    for (auto [v, w] : adj[u]) dist[v] = min(dist[v], dist[u] + w);
  return dist;
}`,
    java: `int[] shortestPathDAG(int n, List<List<int[]>> adj, int src) {
  List<Integer> topo = topoOrder(n, adj);
  int[] dist = new int[n]; Arrays.fill(dist, (int) 1e9); dist[src] = 0;
  for (int u : topo) if (dist[u] < 1e9)
    for (int[] e : adj.get(u)) dist[e[0]] = Math.min(dist[e[0]], dist[u] + e[1]);
  return dist;
}`,
    python: `def shortest_path_dag(adj, topo, src):
    dist = [float("inf")] * len(adj); dist[src] = 0
    for u in topo:
        if dist[u] < float("inf"):
            for v, w in adj[u]:
                dist[v] = min(dist[v], dist[u] + w)
    return dist`,
  },
  "a2z-s15-shortest-path-in-a-binary-maze": {
    cpp: `int shortestPathBinaryMaze(vector<vector<int>>& g) {
  int n = g.size(); if (g[0][0] || g[n-1][n-1]) return -1;
  queue<tuple<int, int, int>> q; q.push({0, 0, 1}); g[0][0] = 1;
  while (!q.empty()) {
    auto [r, c, d] = q.front(); q.pop();
    if (r == n - 1 && c == n - 1) return d;
    for (int dr = -1; dr <= 1; dr++) for (int dc = -1; dc <= 1; dc++) {
      int nr = r + dr, nc = c + dc;
      if (nr >= 0 && nc >= 0 && nr < n && nc < n && g[nr][nc] == 0) {
        g[nr][nc] = 1; q.push({nr, nc, d + 1});
      }
    }
  }
  return -1;
}`,
    java: `int shortestPathBinaryMaze(int[][] g) {
  int n = g.length; if (g[0][0] == 1 || g[n-1][n-1] == 1) return -1;
  Queue<int[]> q = new ArrayDeque<>(); q.add(new int[]{0, 0, 1}); g[0][0] = 1;
  while (!q.isEmpty()) {
    int[] cur = q.poll(); if (cur[0] == n - 1 && cur[1] == n - 1) return cur[2];
    for (int dr = -1; dr <= 1; dr++) for (int dc = -1; dc <= 1; dc++) {
      int nr = cur[0] + dr, nc = cur[1] + dc;
      if (nr >= 0 && nc >= 0 && nr < n && nc < n && g[nr][nc] == 0) {
        g[nr][nc] = 1; q.add(new int[]{nr, nc, cur[2] + 1});
      }
    }
  }
  return -1;
}`,
    python: `def shortest_path_binary_maze(g):
    n = len(g)
    if g[0][0] or g[n - 1][n - 1]: return -1
    q = deque([(0, 0, 1)]); g[0][0] = 1
    while q:
        r, c, d = q.popleft()
        if r == n - 1 and c == n - 1: return d
        for dr in (-1, 0, 1):
            for dc in (-1, 0, 1):
                nr, nc = r + dr, c + dc
                if 0 <= nr < n and 0 <= nc < n and g[nr][nc] == 0:
                    g[nr][nc] = 1; q.append((nr, nc, d + 1))
    return -1`,
  },
  "a2z-s15-path-with-minimum-effort": {
    cpp: `int minimumEffortPath(vector<vector<int>>& h) {
  int R = h.size(), C = h[0].size();
  vector<vector<int>> dist(R, vector<int>(C, INT_MAX));
  using T = tuple<int, int, int>;
  priority_queue<T, vector<T>, greater<T>> pq;
  dist[0][0] = 0; pq.push({0, 0, 0});
  int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
  while (!pq.empty()) {
    auto [e, r, c] = pq.top(); pq.pop();
    if (r == R - 1 && c == C - 1) return e;
    for (int k = 0; k < 4; k++) {
      int nr = r + dr[k], nc = c + dc[k];
      if (nr >= 0 && nc >= 0 && nr < R && nc < C) {
        int ne = max(e, abs(h[nr][nc] - h[r][c]));
        if (ne < dist[nr][nc]) { dist[nr][nc] = ne; pq.push({ne, nr, nc}); }
      }
    }
  }
  return 0;
}`,
    java: `int minimumEffortPath(int[][] h) {
  int R = h.length, C = h[0].length;
  int[][] dist = new int[R][C]; for (int[] row : dist) Arrays.fill(row, Integer.MAX_VALUE);
  PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
  dist[0][0] = 0; pq.add(new int[]{0, 0, 0});
  int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
  while (!pq.isEmpty()) {
    int[] cur = pq.poll(); if (cur[1] == R - 1 && cur[2] == C - 1) return cur[0];
    for (int[] d : dirs) {
      int nr = cur[1] + d[0], nc = cur[2] + d[1];
      if (nr >= 0 && nc >= 0 && nr < R && nc < C) {
        int ne = Math.max(cur[0], Math.abs(h[nr][nc] - h[cur[1]][cur[2]]));
        if (ne < dist[nr][nc]) { dist[nr][nc] = ne; pq.add(new int[]{ne, nr, nc}); }
      }
    }
  }
  return 0;
}`,
    python: `def minimum_effort_path(h):
    import heapq
    R, C = len(h), len(h[0])
    dist = [[float("inf")] * C for _ in range(R)]; dist[0][0] = 0
    pq = [(0, 0, 0)]
    while pq:
        e, r, c = heapq.heappop(pq)
        if r == R - 1 and c == C - 1: return e
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C:
                ne = max(e, abs(h[nr][nc] - h[r][c]))
                if ne < dist[nr][nc]: dist[nr][nc] = ne; heapq.heappush(pq, (ne, nr, nc))`,
  },
  "a2z-s15-cheapest-flights-within-k-stops": {
    cpp: `int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
  vector<int> dist(n, 1e9); dist[src] = 0;
  for (int i = 0; i <= k; i++) {
    vector<int> tmp = dist;
    for (auto& f : flights)
      if (dist[f[0]] < 1e9) tmp[f[1]] = min(tmp[f[1]], dist[f[0]] + f[2]);
    dist.swap(tmp);
  }
  return dist[dst] >= 1e9 ? -1 : dist[dst];
}`,
    java: `int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
  int[] dist = new int[n]; Arrays.fill(dist, (int) 1e9); dist[src] = 0;
  for (int i = 0; i <= k; i++) {
    int[] tmp = dist.clone();
    for (int[] f : flights)
      if (dist[f[0]] < 1e9) tmp[f[1]] = Math.min(tmp[f[1]], dist[f[0]] + f[2]);
    dist = tmp;
  }
  return dist[dst] >= 1e9 ? -1 : dist[dst];
}`,
    python: `def find_cheapest_price(n, flights, src, dst, k):
    dist = [float("inf")] * n; dist[src] = 0
    for _ in range(k + 1):
        tmp = dist[:]
        for u, v, w in flights:
            if dist[u] + w < tmp[v]: tmp[v] = dist[u] + w
        dist = tmp
    return -1 if dist[dst] == float("inf") else dist[dst]`,
  },
  "a2z-s15-network-delay-time": {
    cpp: `int networkDelayTime(vector<vector<int>>& times, int n, int k) {
  vector<vector<pair<int, int>>> adj(n + 1);
  for (auto& t : times) adj[t[0]].push_back({t[1], t[2]});
  vector<int> dist(n + 1, 1e9); dist[k] = 0;
  priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq; pq.push({0, k});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
  }
  int mx = *max_element(dist.begin() + 1, dist.end());
  return mx >= 1e9 ? -1 : mx;
}`,
    java: `int networkDelayTime(int[][] times, int n, int k) {
  List<List<int[]>> adj = new ArrayList<>();
  for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
  for (int[] t : times) adj.get(t[0]).add(new int[]{t[1], t[2]});
  int[] dist = new int[n + 1]; Arrays.fill(dist, (int) 1e9); dist[k] = 0;
  PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]); pq.add(new int[]{0, k});
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    if (cur[0] > dist[cur[1]]) continue;
    for (int[] e : adj.get(cur[1])) if (cur[0] + e[1] < dist[e[0]]) { dist[e[0]] = cur[0] + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }
  }
  int mx = 0; for (int i = 1; i <= n; i++) mx = Math.max(mx, dist[i]);
  return mx >= 1e9 ? -1 : mx;
}`,
    python: `def network_delay_time(times, n, k):
    import heapq
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times: adj[u].append((v, w))
    dist = [float("inf")] * (n + 1); dist[k] = 0; pq = [(0, k)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]: dist[v] = d + w; heapq.heappush(pq, (dist[v], v))
    mx = max(dist[1:])
    return -1 if mx == float("inf") else mx`,
  },
  "a2z-s15-number-of-ways-to-arrive-at-destination": {
    cpp: `int countPaths(int n, vector<vector<pair<int, int>>>& adj) {
  const long long MOD = 1e9 + 7;
  vector<long long> dist(n, LLONG_MAX), ways(n, 0);
  dist[0] = 0; ways[0] = 1;
  priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> pq;
  pq.push({0, 0});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u]) {
      if (d + w < dist[v]) { dist[v] = d + w; ways[v] = ways[u]; pq.push({dist[v], v}); }
      else if (d + w == dist[v]) ways[v] = (ways[v] + ways[u]) % MOD;
    }
  }
  return ways[n - 1];
}`,
    java: `int countPaths(int n, List<List<int[]>> adj) {
  long MOD = 1_000_000_007L;
  long[] dist = new long[n], ways = new long[n]; Arrays.fill(dist, Long.MAX_VALUE);
  dist[0] = 0; ways[0] = 1;
  PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
  pq.add(new long[]{0, 0});
  while (!pq.isEmpty()) {
    long[] cur = pq.poll(); int u = (int) cur[1];
    if (cur[0] > dist[u]) continue;
    for (int[] e : adj.get(u)) {
      long nd = cur[0] + e[1];
      if (nd < dist[e[0]]) { dist[e[0]] = nd; ways[e[0]] = ways[u]; pq.add(new long[]{nd, e[0]}); }
      else if (nd == dist[e[0]]) ways[e[0]] = (ways[e[0]] + ways[u]) % MOD;
    }
  }
  return (int) ways[n - 1];
}`,
    python: `def count_paths(n, adj):
    import heapq
    MOD = 10**9 + 7
    dist, ways = [float("inf")] * n, [0] * n
    dist[0], ways[0], pq = 0, 1, [(0, 0)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]: dist[v] = d + w; ways[v] = ways[u]; heapq.heappush(pq, (dist[v], v))
            elif d + w == dist[v]: ways[v] = (ways[v] + ways[u]) % MOD
    return ways[n - 1]`,
  },
  "a2z-s15-bellman-ford-algorithm": {
    cpp: `vector<int> bellmanFord(int n, vector<vector<int>>& edges, int src) {
  vector<int> dist(n, 1e9); dist[src] = 0;
  for (int i = 0; i < n - 1; i++)
    for (auto& e : edges)
      if (dist[e[0]] < 1e9 && dist[e[0]] + e[2] < dist[e[1]])
        dist[e[1]] = dist[e[0]] + e[2];
  return dist;
}`,
    java: `int[] bellmanFord(int n, int[][] edges, int src) {
  int[] dist = new int[n]; Arrays.fill(dist, (int) 1e9); dist[src] = 0;
  for (int i = 0; i < n - 1; i++)
    for (int[] e : edges)
      if (dist[e[0]] < 1e9 && dist[e[0]] + e[2] < dist[e[1]])
        dist[e[1]] = dist[e[0]] + e[2];
  return dist;
}`,
    python: `def bellman_ford(n, edges, src):
    dist = [float("inf")] * n; dist[src] = 0
    for _ in range(n - 1):
        for u, v, w in edges:
            if dist[u] + w < dist[v]: dist[v] = dist[u] + w
    return dist`,
  },
  "a2z-s15-floyd-warshall-algorithm": {
    cpp: `void floydWarshall(vector<vector<int>>& d) {
  int n = d.size();
  for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
      for (int j = 0; j < n; j++)
        if (d[i][k] < 1e9 && d[k][j] < 1e9)
          d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
}`,
    java: `void floydWarshall(int[][] d) {
  int n = d.length;
  for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
      for (int j = 0; j < n; j++)
        if (d[i][k] < 1e9 && d[k][j] < 1e9)
          d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
}`,
    python: `def floyd_warshall(d):
    n = len(d)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if d[i][k] + d[k][j] < d[i][j]: d[i][j] = d[i][k] + d[k][j]
    return d`,
  },
  "a2z-s15-minimum-spanning-tree-theory": {
    cpp: `// An MST connects V vertices using exactly V - 1 edges
// with minimum total weight and zero cycles.
bool isValidMSTEdgeCount(int V, int E) {
  return V > 0 && E == V - 1;
}`,
    java: `// An MST connects V vertices using exactly V - 1 edges
// with minimum total weight and zero cycles.
boolean isValidMSTEdgeCount(int V, int E) {
  return V > 0 && E == V - 1;
}`,
    python: `# An MST connects V vertices using exactly V - 1 edges
# with minimum total weight and zero cycles.
def is_valid_mst_edge_count(V, E):
    return V > 0 and E == V - 1`,
  },
  "a2z-s15-prim-s-algorithm": {
    cpp: `int primMST(int n, vector<vector<pair<int, int>>>& adj) {
  vector<bool> used(n, false); int total = 0;
  priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;
  pq.push({0, 0});
  while (!pq.empty()) {
    auto [w, u] = pq.top(); pq.pop();
    if (used[u]) continue;
    used[u] = true; total += w;
    for (auto [v, wt] : adj[u]) if (!used[v]) pq.push({wt, v});
  }
  return total;
}`,
    java: `int primMST(int n, List<List<int[]>> adj) {
  boolean[] used = new boolean[n]; int total = 0;
  PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
  pq.add(new int[]{0, 0});
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    if (used[cur[1]]) continue;
    used[cur[1]] = true; total += cur[0];
    for (int[] e : adj.get(cur[1])) if (!used[e[0]]) pq.add(new int[]{e[1], e[0]});
  }
  return total;
}`,
    python: `def prim_mst(n, adj):
    import heapq
    used, total, pq = set(), 0, [(0, 0)]
    while pq:
        w, u = heapq.heappop(pq)
        if u in used: continue
        used.add(u); total += w
        for v, wt in adj[u]:
            if v not in used: heapq.heappush(pq, (wt, v))
    return total`,
  },
  "a2z-s15-disjoint-set-union-rank-path-compression": {
    cpp: `struct DSU {
  vector<int> par, rank;
  DSU(int n): par(n), rank(n, 0) { iota(par.begin(), par.end(), 0); }
  int find(int x) { return par[x] == x ? x : par[x] = find(par[x]); }
  bool unite(int a, int b) {
    a = find(a); b = find(b); if (a == b) return false;
    if (rank[a] < rank[b]) swap(a, b);
    par[b] = a; if (rank[a] == rank[b]) rank[a]++;
    return true;
  }
};`,
    java: `class DSU {
  int[] par, rank;
  DSU(int n) { par = new int[n]; rank = new int[n]; for (int i = 0; i < n; i++) par[i] = i; }
  int find(int x) { return par[x] == x ? x : (par[x] = find(par[x])); }
  boolean unite(int a, int b) {
    a = find(a); b = find(b); if (a == b) return false;
    if (rank[a] < rank[b]) { int t = a; a = b; b = t; }
    par[b] = a; if (rank[a] == rank[b]) rank[a]++;
    return true;
  }
}`,
    python: `class DSU:
    def __init__(self, n):
        self.par, self.rank = list(range(n)), [0] * n
    def find(self, x):
        if self.par[x] != x: self.par[x] = self.find(self.par[x])
        return self.par[x]
    def unite(self, a, b):
        a, b = self.find(a), self.find(b)
        if a == b: return False
        if self.rank[a] < self.rank[b]: a, b = b, a
        self.par[b] = a
        if self.rank[a] == self.rank[b]: self.rank[a] += 1
        return True`,
  },
  "a2z-s15-kruskal-s-algorithm": {
    cpp: `int kruskalMST(int n, vector<vector<int>>& edges) {
  sort(edges.begin(), edges.end(), [](auto& a, auto& b) { return a[2] < b[2]; });
  DSU dsu(n); int total = 0;
  for (auto& e : edges) if (dsu.unite(e[0], e[1])) total += e[2];
  return total;
}`,
    java: `int kruskalMST(int n, int[][] edges) {
  Arrays.sort(edges, (a, b) -> a[2] - b[2]);
  DSU dsu = new DSU(n); int total = 0;
  for (int[] e : edges) if (dsu.unite(e[0], e[1])) total += e[2];
  return total;
}`,
    python: `def kruskal_mst(n, edges):
    dsu, total = DSU(n), 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if dsu.unite(u, v): total += w
    return total`,
  },
  "a2z-s15-operations-to-make-network-connected": {
    cpp: `int makeConnected(int n, vector<vector<int>>& conns) {
  if ((int)conns.size() < n - 1) return -1;
  DSU dsu(n); int comps = n;
  for (auto& e : conns) if (dsu.unite(e[0], e[1])) comps--;
  return comps - 1;
}`,
    java: `int makeConnected(int n, int[][] conns) {
  if (conns.length < n - 1) return -1;
  DSU dsu = new DSU(n); int comps = n;
  for (int[] e : conns) if (dsu.unite(e[0], e[1])) comps--;
  return comps - 1;
}`,
    python: `def make_connected(n, conns):
    if len(conns) < n - 1: return -1
    dsu, comps = DSU(n), n
    for u, v in conns:
        if dsu.unite(u, v): comps -= 1
    return comps - 1`,
  },
  "a2z-s15-most-stones-removed-row-col-dsu": {
    cpp: `int removeStones(vector<vector<int>>& stones) {
  DSU dsu(20005); unordered_set<int> used;
  for (auto& s : stones) {
    dsu.unite(s[0], s[1] + 10002);
    used.insert(s[0]); used.insert(s[1] + 10002);
  }
  unordered_set<int> roots; for (int x : used) roots.insert(dsu.find(x));
  return stones.size() - roots.size();
}`,
    java: `int removeStones(int[][] stones) {
  DSU dsu = new DSU(20005); Set<Integer> used = new HashSet<>();
  for (int[] s : stones) { dsu.unite(s[0], s[1] + 10002); used.add(s[0]); used.add(s[1] + 10002); }
  Set<Integer> roots = new HashSet<>(); for (int x : used) roots.add(dsu.find(x));
  return stones.length - roots.size();
}`,
    python: `def remove_stones(stones):
    dsu, used = DSU(20005), set()
    for r, c in stones:
        dsu.unite(r, c + 10002); used.add(r); used.add(c + 10002)
    return len(stones) - len({dsu.find(x) for x in used})`,
  },
  "a2z-s15-accounts-merge": {
    cpp: `vector<vector<string>> accountsMerge(vector<vector<string>>& accs) {
  DSU dsu(accs.size()); unordered_map<string, int> owner;
  for (int i = 0; i < (int)accs.size(); i++)
    for (int j = 1; j < (int)accs[i].size(); j++) {
      if (owner.count(accs[i][j])) dsu.unite(i, owner[accs[i][j]]);
      else owner[accs[i][j]] = i;
    }
  unordered_map<int, set<string>> groups;
  for (auto& [email, i] : owner) groups[dsu.find(i)].insert(email);
  vector<vector<string>> out;
  for (auto& [root, emails] : groups) {
    vector<string> row = {accs[root][0]}; row.insert(row.end(), emails.begin(), emails.end());
    out.push_back(row);
  }
  return out;
}`,
    java: `List<List<String>> accountsMerge(List<List<String>> accs) {
  DSU dsu = new DSU(accs.size()); Map<String, Integer> owner = new HashMap<>();
  for (int i = 0; i < accs.size(); i++)
    for (int j = 1; j < accs.get(i).size(); j++) {
      String e = accs.get(i).get(j);
      if (owner.containsKey(e)) dsu.unite(i, owner.get(e)); else owner.put(e, i);
    }
  Map<Integer, TreeSet<String>> groups = new HashMap<>();
  for (var en : owner.entrySet()) groups.computeIfAbsent(dsu.find(en.getValue()), k -> new TreeSet<>()).add(en.getKey());
  List<List<String>> out = new ArrayList<>();
  for (var g : groups.entrySet()) {
    List<String> row = new ArrayList<>(); row.add(accs.get(g.getKey()).get(0)); row.addAll(g.getValue()); out.add(row);
  }
  return out;
}`,
    python: `def accounts_merge(accs):
    dsu, owner = DSU(len(accs)), {}
    for i, acc in enumerate(accs):
        for email in acc[1:]:
            if email in owner: dsu.unite(i, owner[email])
            else: owner[email] = i
    groups = {}
    for email, i in owner.items():
        groups.setdefault(dsu.find(i), []).append(email)
    return [[accs[r][0]] + sorted(emails) for r, emails in groups.items()]`,
  },
  "a2z-s15-number-of-islands-ii": {
    cpp: `vector<int> numIslands2(int R, int C, vector<pair<int, int>>& ops) {
  DSU dsu(R * C); vector<vector<bool>> land(R, vector<bool>(C, false));
  int count = 0; vector<int> ans;
  int dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
  for (auto [r, c] : ops) {
    if (!land[r][c]) {
      land[r][c] = true; count++;
      for (int k = 0; k < 4; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr >= 0 && nc >= 0 && nr < R && nc < C && land[nr][nc] && dsu.unite(r*C+c, nr*C+nc)) count--;
      }
    }
    ans.push_back(count);
  }
  return ans;
}`,
    java: `List<Integer> numIslands2(int R, int C, int[][] ops) {
  DSU dsu = new DSU(R * C); boolean[][] land = new boolean[R][C];
  int count = 0; List<Integer> ans = new ArrayList<>();
  int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
  for (int[] op : ops) {
    int r = op[0], c = op[1];
    if (!land[r][c]) {
      land[r][c] = true; count++;
      for (int[] d : dirs) {
        int nr = r + d[0], nc = c + d[1];
        if (nr >= 0 && nc >= 0 && nr < R && nc < C && land[nr][nc] && dsu.unite(r*C+c, nr*C+nc)) count--;
      }
    }
    ans.add(count);
  }
  return ans;
}`,
    python: `def num_islands_2(R, C, ops):
    dsu, land, count, ans = DSU(R * C), set(), 0, []
    for r, c in ops:
        if (r, c) not in land:
            land.add((r, c)); count += 1
            for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
                nr, nc = r + dr, c + dc
                if (nr, nc) in land and dsu.unite(r*C+c, nr*C+nc): count -= 1
        ans.append(count)
    return ans`,
  },
  "a2z-s15-making-a-large-island": {
    cpp: `int largestIsland(vector<vector<int>>& g) {
  int n = g.size(), id = 2, best = 0; unordered_map<int, int> area;
  function<int(int, int)> paint = [&](int r, int c) -> int {
    if (r < 0 || c < 0 || r >= n || c >= n || g[r][c] != 1) return 0;
    g[r][c] = id; return 1 + paint(r+1,c) + paint(r-1,c) + paint(r,c+1) + paint(r,c-1);
  };
  for (int r = 0; r < n; r++) for (int c = 0; c < n; c++)
    if (g[r][c] == 1) { area[id] = paint(r, c); best = max(best, area[id]); id++; }
  for (int r = 0; r < n; r++) for (int c = 0; c < n; c++) if (g[r][c] == 0) {
    unordered_set<int> nbrs; int total = 1;
    if (r > 0) nbrs.insert(g[r-1][c]); if (r+1 < n) nbrs.insert(g[r+1][c]);
    if (c > 0) nbrs.insert(g[r][c-1]); if (c+1 < n) nbrs.insert(g[r][c+1]);
    for (int nid : nbrs) total += area[nid];
    best = max(best, total);
  }
  return best;
}`,
    java: `int largestIsland(int[][] g) {
  int n = g.length, id = 2, best = 0; Map<Integer, Integer> area = new HashMap<>();
  for (int r = 0; r < n; r++) for (int c = 0; c < n; c++)
    if (g[r][c] == 1) { int a = paint(g, r, c, id); area.put(id++, a); best = Math.max(best, a); }
  for (int r = 0; r < n; r++) for (int c = 0; c < n; c++) if (g[r][c] == 0) {
    Set<Integer> nbrs = new HashSet<>(); int total = 1;
    if (r > 0) nbrs.add(g[r-1][c]); if (r+1 < n) nbrs.add(g[r+1][c]);
    if (c > 0) nbrs.add(g[r][c-1]); if (c+1 < n) nbrs.add(g[r][c+1]);
    for (int nid : nbrs) total += area.getOrDefault(nid, 0);
    best = Math.max(best, total);
  }
  return best;
}`,
    python: `def largest_island(g):
    n, area, gid, best = len(g), {}, 2, 0
    def paint(r, c):
        if r < 0 or c < 0 or r >= n or c >= n or g[r][c] != 1: return 0
        g[r][c] = gid; return 1 + paint(r+1,c) + paint(r-1,c) + paint(r,c+1) + paint(r,c-1)
    for r in range(n):
        for c in range(n):
            if g[r][c] == 1: area[gid] = paint(r, c); best = max(best, area[gid]); gid += 1
    for r in range(n):
        for c in range(n):
            if g[r][c] == 0:
                nbrs = {g[nr][nc] for nr, nc in ((r-1,c),(r+1,c),(r,c-1),(r,c+1)) if 0 <= nr < n and 0 <= nc < n}
                best = max(best, 1 + sum(area.get(x, 0) for x in nbrs))
    return best`,
  },
  "a2z-s15-kosaraju-s-algorithm-scc": {
    cpp: `int kosarajuSCC(int n, vector<vector<int>>& adj) {
  vector<bool> vis(n, false); vector<int> order;
  function<void(int)> dfs1 = [&](int u) {
    vis[u] = true; for (int v : adj[u]) if (!vis[v]) dfs1(v); order.push_back(u);
  };
  for (int i = 0; i < n; i++) if (!vis[i]) dfs1(i);
  vector<vector<int>> rev(n);
  for (int u = 0; u < n; u++) for (int v : adj[u]) rev[v].push_back(u);
  fill(vis.begin(), vis.end(), false); int scc = 0;
  function<void(int)> dfs2 = [&](int u) {
    vis[u] = true; for (int v : rev[u]) if (!vis[v]) dfs2(v);
  };
  for (int i = n - 1; i >= 0; i--) if (!vis[order[i]]) { scc++; dfs2(order[i]); }
  return scc;
}`,
    java: `int kosarajuSCC(int n, List<List<Integer>> adj) {
  boolean[] vis = new boolean[n]; List<Integer> order = new ArrayList<>();
  for (int i = 0; i < n; i++) if (!vis[i]) dfsOrder(i, adj, vis, order);
  List<List<Integer>> rev = new ArrayList<>(); for (int i = 0; i < n; i++) rev.add(new ArrayList<>());
  for (int u = 0; u < n; u++) for (int v : adj.get(u)) rev.get(v).add(u);
  Arrays.fill(vis, false); int scc = 0;
  for (int i = n - 1; i >= 0; i--) if (!vis[order.get(i)]) { scc++; dfsMark(order.get(i), rev, vis); }
  return scc;
}`,
    python: `def kosaraju_scc(adj):
    n, vis, order = len(adj), set(), []
    def dfs1(u):
        vis.add(u)
        for v in adj[u]:
            if v not in vis: dfs1(v)
        order.append(u)
    for i in range(n):
        if i not in vis: dfs1(i)
    rev = [[] for _ in range(n)]
    for u in range(n):
        for v in adj[u]: rev[v].append(u)
    vis.clear(); scc = 0
    def dfs2(u):
        vis.add(u)
        for v in rev[u]:
            if v not in vis: dfs2(v)
    for u in reversed(order):
        if u not in vis: scc += 1; dfs2(u)
    return scc`,
  },
  "a2z-s15-bridges-in-graph-tarjan-s-algorithm": {
    cpp: `void tarjanBridges(int u, int par, vector<vector<int>>& adj, vector<int>& tin, vector<int>& low, int& timer, vector<pair<int, int>>& bridges) {
  tin[u] = low[u] = ++timer;
  for (int v : adj[u]) {
    if (v == par) continue;
    if (!tin[v]) {
      tarjanBridges(v, u, adj, tin, low, timer, bridges);
      low[u] = min(low[u], low[v]);
      if (low[v] > tin[u]) bridges.push_back({u, v});
    } else low[u] = min(low[u], tin[v]);
  }
}`,
    java: `int timer = 0;
void tarjanBridges(int u, int par, List<List<Integer>> adj, int[] tin, int[] low, List<int[]> bridges) {
  tin[u] = low[u] = ++timer;
  for (int v : adj.get(u)) {
    if (v == par) continue;
    if (tin[v] == 0) {
      tarjanBridges(v, u, adj, tin, low, bridges);
      low[u] = Math.min(low[u], low[v]);
      if (low[v] > tin[u]) bridges.add(new int[]{u, v});
    } else low[u] = Math.min(low[u], tin[v]);
  }
}`,
    python: `def tarjan_bridges(adj):
    n, timer, bridges = len(adj), 0, []
    tin, low = [0] * n, [0] * n
    def dfs(u, par):
        nonlocal timer
        timer += 1; tin[u] = low[u] = timer
        for v in adj[u]:
            if v == par: continue
            if tin[v] == 0:
                dfs(v, u); low[u] = min(low[u], low[v])
                if low[v] > tin[u]: bridges.append((u, v))
            else: low[u] = min(low[u], tin[v])
    for i in range(n):
        if tin[i] == 0: dfs(i, -1)
    return bridges`,
  },
  "a2z-s15-articulation-points-in-graph": {
    cpp: `void tarjanAP(int u, int par, vector<vector<int>>& adj, vector<int>& tin, vector<int>& low, int& timer, vector<bool>& isAP) {
  tin[u] = low[u] = ++timer; int children = 0;
  for (int v : adj[u]) {
    if (v == par) continue;
    if (!tin[v]) {
      children++; tarjanAP(v, u, adj, tin, low, timer, isAP);
      low[u] = min(low[u], low[v]);
      if (par != -1 && low[v] >= tin[u]) isAP[u] = true;
    } else low[u] = min(low[u], tin[v]);
  }
  if (par == -1 && children > 1) isAP[u] = true;
}`,
    java: `int timer = 0;
void tarjanAP(int u, int par, List<List<Integer>> adj, int[] tin, int[] low, boolean[] isAP) {
  tin[u] = low[u] = ++timer; int children = 0;
  for (int v : adj.get(u)) {
    if (v == par) continue;
    if (tin[v] == 0) {
      children++; tarjanAP(v, u, adj, tin, low, isAP);
      low[u] = Math.min(low[u], low[v]);
      if (par != -1 && low[v] >= tin[u]) isAP[u] = true;
    } else low[u] = Math.min(low[u], tin[v]);
  }
  if (par == -1 && children > 1) isAP[u] = true;
}`,
    python: `def articulation_points(adj):
    n, timer = len(adj), 0
    tin, low, is_ap = [0] * n, [0] * n, [False] * n
    def dfs(u, par):
        nonlocal timer
        timer += 1; tin[u] = low[u] = timer; children = 0
        for v in adj[u]:
            if v == par: continue
            if tin[v] == 0:
                children += 1; dfs(v, u); low[u] = min(low[u], low[v])
                if par != -1 and low[v] >= tin[u]: is_ap[u] = True
            else: low[u] = min(low[u], tin[v])
        if par == -1 and children > 1: is_ap[u] = True
    for i in range(n):
        if tin[i] == 0: dfs(i, -1)
    return [i for i, ap in enumerate(is_ap) if ap]`,
  },

  // ---- STEP 16: Dynamic Programming ----
  "a2z-s16-frog-jump-with-k-distances": {
    cpp: `int frogJumpK(vector<int>& h, int k) {
  int n = h.size(); vector<int> dp(n, INT_MAX); dp[0] = 0;
  for (int i = 1; i < n; i++)
    for (int j = 1; j <= k && i - j >= 0; j++)
      dp[i] = min(dp[i], dp[i - j] + abs(h[i] - h[i - j]));
  return dp[n - 1];
}`,
    java: `int frogJumpK(int[] h, int k) {
  int n = h.length; int[] dp = new int[n]; Arrays.fill(dp, Integer.MAX_VALUE); dp[0] = 0;
  for (int i = 1; i < n; i++)
    for (int j = 1; j <= k && i - j >= 0; j++)
      dp[i] = Math.min(dp[i], dp[i - j] + Math.abs(h[i] - h[i - j]));
  return dp[n - 1];
}`,
    python: `def frog_jump_k(h, k):
    n = len(h); dp = [float("inf")] * n; dp[0] = 0
    for i in range(1, n):
        for j in range(1, min(k, i) + 1):
            dp[i] = min(dp[i], dp[i - j] + abs(h[i] - h[i - j]))
    return dp[-1]`,
  },
  "a2z-s16-house-robber-ii-circular": {
    cpp: `int robLinear(vector<int>& nums, int l, int r) {
  int prev2 = 0, prev1 = 0;
  for (int i = l; i <= r; i++) {
    int cur = max(prev1, nums[i] + prev2);
    prev2 = prev1; prev1 = cur;
  }
  return prev1;
}
int robCircular(vector<int>& nums) {
  if (nums.size() == 1) return nums[0];
  return max(robLinear(nums, 0, nums.size() - 2), robLinear(nums, 1, nums.size() - 1));
}`,
    java: `int robLinear(int[] nums, int l, int r) {
  int prev2 = 0, prev1 = 0;
  for (int i = l; i <= r; i++) {
    int cur = Math.max(prev1, nums[i] + prev2);
    prev2 = prev1; prev1 = cur;
  }
  return prev1;
}
int robCircular(int[] nums) {
  if (nums.length == 1) return nums[0];
  return Math.max(robLinear(nums, 0, nums.length - 2), robLinear(nums, 1, nums.length - 1));
}`,
    python: `def rob_circular(nums):
    def rob_line(arr):
        p2 = p1 = 0
        for x in arr: p2, p1 = p1, max(p1, x + p2)
        return p1
    return nums[0] if len(nums) == 1 else max(rob_line(nums[:-1]), rob_line(nums[1:]))`,
  },
  "a2z-s16-ninja-s-training": {
    cpp: `int ninjaTraining(vector<vector<int>>& pts) {
  vector<int> prev(3, 0); prev = pts[0];
  for (int d = 1; d < (int)pts.size(); d++) {
    vector<int> cur(3, 0);
    for (int t = 0; t < 3; t++)
      cur[t] = pts[d][t] + max(prev[(t + 1) % 3], prev[(t + 2) % 3]);
    prev.swap(cur);
  }
  return *max_element(prev.begin(), prev.end());
}`,
    java: `int ninjaTraining(int[][] pts) {
  int[] prev = pts[0].clone();
  for (int d = 1; d < pts.length; d++) {
    int[] cur = new int[3];
    for (int t = 0; t < 3; t++)
      cur[t] = pts[d][t] + Math.max(prev[(t + 1) % 3], prev[(t + 2) % 3]);
    prev = cur;
  }
  return Math.max(prev[0], Math.max(prev[1], prev[2]));
}`,
    python: `def ninja_training(pts):
    prev = pts[0][:]
    for day in pts[1:]:
        prev = [day[t] + max(prev[(t + 1) % 3], prev[(t + 2) % 3]) for t in range(3)]
    return max(prev)`,
  },
  "a2z-s16-grid-unique-paths": {
    cpp: `int uniquePaths(int m, int n) {
  vector<int> dp(n, 1);
  for (int r = 1; r < m; r++)
    for (int c = 1; c < n; c++) dp[c] += dp[c - 1];
  return dp[n - 1];
}`,
    java: `int uniquePaths(int m, int n) {
  int[] dp = new int[n]; Arrays.fill(dp, 1);
  for (int r = 1; r < m; r++)
    for (int c = 1; c < n; c++) dp[c] += dp[c - 1];
  return dp[n - 1];
}`,
    python: `def unique_paths(m, n):
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n): dp[c] += dp[c - 1]
    return dp[-1]`,
  },
  "a2z-s16-grid-unique-paths-ii-obstacles": {
    cpp: `int uniquePathsWithObstacles(vector<vector<int>>& g) {
  int m = g.size(), n = g[0].size(); vector<int> dp(n, 0); dp[0] = g[0][0] == 0;
  for (int r = 0; r < m; r++)
    for (int c = 0; c < n; c++) {
      if (g[r][c] == 1) dp[c] = 0;
      else if (c > 0) dp[c] += dp[c - 1];
    }
  return dp[n - 1];
}`,
    java: `int uniquePathsWithObstacles(int[][] g) {
  int m = g.length, n = g[0].length; int[] dp = new int[n]; dp[0] = g[0][0] == 0 ? 1 : 0;
  for (int r = 0; r < m; r++)
    for (int c = 0; c < n; c++) {
      if (g[r][c] == 1) dp[c] = 0;
      else if (c > 0) dp[c] += dp[c - 1];
    }
  return dp[n - 1];
}`,
    python: `def unique_paths_with_obstacles(g):
    dp = [0] * len(g[0]); dp[0] = int(g[0][0] == 0)
    for row in g:
        for c, cell in enumerate(row):
            if cell == 1: dp[c] = 0
            elif c > 0: dp[c] += dp[c - 1]
    return dp[-1]`,
  },
  "a2z-s16-minimum-path-sum-in-grid": {
    cpp: `int minPathSum(vector<vector<int>>& g) {
  int m = g.size(), n = g[0].size();
  for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {
    if (r == 0 && c == 0) continue;
    int up = r > 0 ? g[r - 1][c] : INT_MAX;
    int left = c > 0 ? g[r][c - 1] : INT_MAX;
    g[r][c] += min(up, left);
  }
  return g[m - 1][n - 1];
}`,
    java: `int minPathSum(int[][] g) {
  int m = g.length, n = g[0].length;
  for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) {
    if (r == 0 && c == 0) continue;
    int up = r > 0 ? g[r - 1][c] : Integer.MAX_VALUE;
    int left = c > 0 ? g[r][c - 1] : Integer.MAX_VALUE;
    g[r][c] += Math.min(up, left);
  }
  return g[m - 1][n - 1];
}`,
    python: `def min_path_sum(g):
    m, n = len(g), len(g[0])
    for r in range(m):
        for c in range(n):
            if r == 0 and c == 0: continue
            up = g[r - 1][c] if r > 0 else float("inf")
            left = g[r][c - 1] if c > 0 else float("inf")
            g[r][c] += min(up, left)
    return g[-1][-1]`,
  },
  "a2z-s16-triangle-minimum-path-sum": {
    cpp: `int minimumTotal(vector<vector<int>>& tri) {
  vector<int> dp = tri.back();
  for (int r = tri.size() - 2; r >= 0; r--)
    for (int c = 0; c <= r; c++) dp[c] = tri[r][c] + min(dp[c], dp[c + 1]);
  return dp[0];
}`,
    java: `int minimumTotal(List<List<Integer>> tri) {
  int n = tri.size(); int[] dp = new int[n];
  for (int c = 0; c < n; c++) dp[c] = tri.get(n - 1).get(c);
  for (int r = n - 2; r >= 0; r--)
    for (int c = 0; c <= r; c++) dp[c] = tri.get(r).get(c) + Math.min(dp[c], dp[c + 1]);
  return dp[0];
}`,
    python: `def minimum_total(tri):
    dp = tri[-1][:]
    for r in range(len(tri) - 2, -1, -1):
        dp = [tri[r][c] + min(dp[c], dp[c + 1]) for c in range(r + 1)]
    return dp[0]`,
  },
  "a2z-s16-minimum-falling-path-sum": {
    cpp: `int minFallingPathSum(vector<vector<int>>& mat) {
  int n = mat.size();
  for (int r = 1; r < n; r++) for (int c = 0; c < n; c++) {
    int best = mat[r - 1][c];
    if (c > 0) best = min(best, mat[r - 1][c - 1]);
    if (c + 1 < n) best = min(best, mat[r - 1][c + 1]);
    mat[r][c] += best;
  }
  return *min_element(mat[n - 1].begin(), mat[n - 1].end());
}`,
    java: `int minFallingPathSum(int[][] mat) {
  int n = mat.length;
  for (int r = 1; r < n; r++) for (int c = 0; c < n; c++) {
    int best = mat[r - 1][c];
    if (c > 0) best = Math.min(best, mat[r - 1][c - 1]);
    if (c + 1 < n) best = Math.min(best, mat[r - 1][c + 1]);
    mat[r][c] += best;
  }
  return Arrays.stream(mat[n - 1]).min().getAsInt();
}`,
    python: `def min_falling_path_sum(mat):
    n = len(mat)
    for r in range(1, n):
        for c in range(n):
            mat[r][c] += min(mat[r - 1][max(0, c - 1):min(n, c + 2)])
    return min(mat[-1])`,
  },
  "a2z-s16-3d-dp-chocolate-pickup": {
    cpp: `int cherryPickup(vector<vector<int>>& g) {
  int R = g.size(), C = g[0].size();
  vector<vector<vector<int>>> dp(R, vector<vector<int>>(C, vector<int>(C, -1)));
  function<int(int, int, int)> f = [&](int r, int c1, int c2) -> int {
    if (c1 < 0 || c2 < 0 || c1 >= C || c2 >= C) return -1e9;
    int gain = (c1 == c2) ? g[r][c1] : g[r][c1] + g[r][c2];
    if (r == R - 1) return gain;
    if (dp[r][c1][c2] != -1) return dp[r][c1][c2];
    int best = 0;
    for (int d1 = -1; d1 <= 1; d1++) for (int d2 = -1; d2 <= 1; d2++)
      best = max(best, f(r + 1, c1 + d1, c2 + d2));
    return dp[r][c1][c2] = gain + best;
  };
  return f(0, 0, C - 1);
}`,
    java: `int cherryPickup(int[][] g) {
  int R = g.length, C = g[0].length;
  int[][][] dp = new int[R][C][C]; for (int[][] a : dp) for (int[] b : a) Arrays.fill(b, -1);
  return solve3D(g, 0, 0, C - 1, dp);
}
int solve3D(int[][] g, int r, int c1, int c2, int[][][] dp) {
  int C = g[0].length; if (c1 < 0 || c2 < 0 || c1 >= C || c2 >= C) return (int) -1e9;
  int gain = (c1 == c2) ? g[r][c1] : g[r][c1] + g[r][c2];
  if (r == g.length - 1) return gain;
  if (dp[r][c1][c2] != -1) return dp[r][c1][c2];
  int best = 0; for (int d1 = -1; d1 <= 1; d1++) for (int d2 = -1; d2 <= 1; d2++) best = Math.max(best, solve3D(g, r + 1, c1 + d1, c2 + d2, dp));
  return dp[r][c1][c2] = gain + best;
}`,
    python: `def cherry_pickup(g):
    from functools import lru_cache
    R, C = len(g), len(g[0])
    @lru_cache(None)
    def f(r, c1, c2):
        if c1 < 0 or c2 < 0 or c1 >= C or c2 >= C: return -10**9
        gain = g[r][c1] if c1 == c2 else g[r][c1] + g[r][c2]
        if r == R - 1: return gain
        return gain + max(f(r + 1, c1 + d1, c2 + d2) for d1 in (-1, 0, 1) for d2 in (-1, 0, 1))
    return f(0, 0, C - 1)`,
  },
  "a2z-s16-subset-sum-equal-to-target": {
    cpp: `bool isSubsetSum(vector<int>& arr, int target) {
  vector<bool> dp(target + 1, false); dp[0] = true;
  for (int x : arr)
    for (int s = target; s >= x; s--) dp[s] = dp[s] || dp[s - x];
  return dp[target];
}`,
    java: `boolean isSubsetSum(int[] arr, int target) {
  boolean[] dp = new boolean[target + 1]; dp[0] = true;
  for (int x : arr)
    for (int s = target; s >= x; s--) dp[s] = dp[s] || dp[s - x];
  return dp[target];
}`,
    python: `def is_subset_sum(arr, target):
    dp = [True] + [False] * target
    for x in arr:
        for s in range(target, x - 1, -1): dp[s] = dp[s] or dp[s - x]
    return dp[target]`,
  },
  "a2z-s16-partition-equal-subset-sum": {
    cpp: `bool canPartition(vector<int>& nums) {
  int total = accumulate(nums.begin(), nums.end(), 0);
  if (total % 2) return false;
  return isSubsetSum(nums, total / 2);
}`,
    java: `boolean canPartition(int[] nums) {
  int total = Arrays.stream(nums).sum();
  if (total % 2 != 0) return false;
  return isSubsetSum(nums, total / 2);
}`,
    python: `def can_partition(nums):
    total = sum(nums)
    if total % 2: return False
    target = total // 2; dp = [True] + [False] * target
    for x in nums:
        for s in range(target, x - 1, -1): dp[s] = dp[s] or dp[s - x]
    return dp[target]`,
  },
  "a2z-s16-min-sum-difference-partition": {
    cpp: `int minSubsetDiff(vector<int>& nums) {
  int total = accumulate(nums.begin(), nums.end(), 0);
  vector<bool> dp(total + 1, false); dp[0] = true;
  for (int x : nums) for (int s = total; s >= x; s--) dp[s] = dp[s] || dp[s - x];
  int best = total;
  for (int s = 0; s <= total / 2; s++) if (dp[s]) best = min(best, total - 2 * s);
  return best;
}`,
    java: `int minSubsetDiff(int[] nums) {
  int total = Arrays.stream(nums).sum();
  boolean[] dp = new boolean[total + 1]; dp[0] = true;
  for (int x : nums) for (int s = total; s >= x; s--) dp[s] = dp[s] || dp[s - x];
  int best = total;
  for (int s = 0; s <= total / 2; s++) if (dp[s]) best = Math.min(best, total - 2 * s);
  return best;
}`,
    python: `def min_subset_diff(nums):
    total = sum(nums); dp = [True] + [False] * total
    for x in nums:
        for s in range(total, x - 1, -1): dp[s] = dp[s] or dp[s - x]
    return min(total - 2 * s for s in range(total // 2 + 1) if dp[s])`,
  },
  "a2z-s16-count-subsets-with-sum-k": {
    cpp: `int countSubsetsSumK(vector<int>& nums, int k) {
  vector<int> dp(k + 1, 0); dp[0] = 1;
  for (int x : nums)
    for (int s = k; s >= x; s--) dp[s] += dp[s - x];
  return dp[k];
}`,
    java: `int countSubsetsSumK(int[] nums, int k) {
  int[] dp = new int[k + 1]; dp[0] = 1;
  for (int x : nums)
    for (int s = k; s >= x; s--) dp[s] += dp[s - x];
  return dp[k];
}`,
    python: `def count_subsets_sum_k(nums, k):
    dp = [1] + [0] * k
    for x in nums:
        for s in range(k, x - 1, -1): dp[s] += dp[s - x]
    return dp[k]`,
  },
  "a2z-s16-count-partitions-with-given-difference": {
    cpp: `int countPartitionsDiff(vector<int>& nums, int d) {
  int total = accumulate(nums.begin(), nums.end(), 0);
  if (total < d || (total - d) % 2) return 0;
  return countSubsetsSumK(nums, (total - d) / 2);
}`,
    java: `int countPartitionsDiff(int[] nums, int d) {
  int total = Arrays.stream(nums).sum();
  if (total < d || (total - d) % 2 != 0) return 0;
  return countSubsetsSumK(nums, (total - d) / 2);
}`,
    python: `def count_partitions_diff(nums, d):
    total = sum(nums)
    if total < d or (total - d) % 2: return 0
    k = (total - d) // 2; dp = [1] + [0] * k
    for x in nums:
        for s in range(k, x - 1, -1): dp[s] += dp[s - x]
    return dp[k]`,
  },
  "a2z-s16-target-sum-signs": {
    cpp: `int findTargetSumWays(vector<int>& nums, int target) {
  int total = accumulate(nums.begin(), nums.end(), 0);
  if (abs(target) > total || (total + target) % 2) return 0;
  return countSubsetsSumK(nums, (total + target) / 2);
}`,
    java: `int findTargetSumWays(int[] nums, int target) {
  int total = Arrays.stream(nums).sum();
  if (Math.abs(target) > total || (total + target) % 2 != 0) return 0;
  return countSubsetsSumK(nums, (total + target) / 2);
}`,
    python: `def find_target_sum_ways(nums, target):
    total = sum(nums)
    if abs(target) > total or (total + target) % 2: return 0
    k = (total + target) // 2; dp = [1] + [0] * k
    for x in nums:
        for s in range(k, x - 1, -1): dp[s] += dp[s - x]
    return dp[k]`,
  },
  "a2z-s16-coin-change-ii-ways": {
    cpp: `int changeWays(int amount, vector<int>& coins) {
  vector<long long> dp(amount + 1, 0); dp[0] = 1;
  for (int c : coins)
    for (int a = c; a <= amount; a++) dp[a] += dp[a - c];
  return (int)dp[amount];
}`,
    java: `int changeWays(int amount, int[] coins) {
  int[] dp = new int[amount + 1]; dp[0] = 1;
  for (int c : coins)
    for (int a = c; a <= amount; a++) dp[a] += dp[a - c];
  return dp[amount];
}`,
    python: `def change_ways(amount, coins):
    dp = [1] + [0] * amount
    for c in coins:
        for a in range(c, amount + 1): dp[a] += dp[a - c]
    return dp[amount]`,
  },
  "a2z-s16-unbounded-knapsack": {
    cpp: `int unboundedKnapsack(int W, vector<int>& wt, vector<int>& val) {
  vector<int> dp(W + 1, 0);
  for (int i = 0; i < (int)wt.size(); i++)
    for (int w = wt[i]; w <= W; w++) dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
  return dp[W];
}`,
    java: `int unboundedKnapsack(int W, int[] wt, int[] val) {
  int[] dp = new int[W + 1];
  for (int i = 0; i < wt.length; i++)
    for (int w = wt[i]; w <= W; w++) dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
  return dp[W];
}`,
    python: `def unbounded_knapsack(W, wt, val):
    dp = [0] * (W + 1)
    for weight, value in zip(wt, val):
        for w in range(weight, W + 1): dp[w] = max(dp[w], value + dp[w - weight])
    return dp[W]`,
  },
  "a2z-s16-rod-cutting-problem": {
    cpp: `int cutRod(vector<int>& price) {
  int n = price.size(); vector<int> dp(n + 1, 0);
  for (int len = 1; len <= n; len++)
    for (int cut = 1; cut <= len; cut++) dp[len] = max(dp[len], price[cut - 1] + dp[len - cut]);
  return dp[n];
}`,
    java: `int cutRod(int[] price) {
  int n = price.length; int[] dp = new int[n + 1];
  for (int len = 1; len <= n; len++)
    for (int cut = 1; cut <= len; cut++) dp[len] = Math.max(dp[len], price[cut - 1] + dp[len - cut]);
  return dp[n];
}`,
    python: `def cut_rod(price):
    n = len(price); dp = [0] * (n + 1)
    for length in range(1, n + 1):
        for cut in range(1, length + 1):
            dp[length] = max(dp[length], price[cut - 1] + dp[length - cut])
    return dp[n]`,
  },
  "a2z-s16-print-lcs": {
    cpp: `string printLCS(string a, string b) {
  int m = a.size(), n = b.size();
  vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    dp[i][j] = (a[i-1] == b[j-1]) ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
  string out; int i = m, j = n;
  while (i > 0 && j > 0) {
    if (a[i-1] == b[j-1]) { out += a[--i]; j--; }
    else if (dp[i-1][j] > dp[i][j-1]) i--; else j--;
  }
  reverse(out.begin(), out.end()); return out;
}`,
    java: `String printLCS(String a, String b) {
  int m = a.length(), n = b.length(); int[][] dp = new int[m + 1][n + 1];
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
  StringBuilder out = new StringBuilder(); int i = m, j = n;
  while (i > 0 && j > 0) {
    if (a.charAt(i-1) == b.charAt(j-1)) { out.append(a.charAt(--i)); j--; }
    else if (dp[i-1][j] > dp[i][j-1]) i--; else j--;
  }
  return out.reverse().toString();
}`,
    python: `def print_lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = 1 + dp[i-1][j-1] if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])
    out, i, j = [], m, n
    while i > 0 and j > 0:
        if a[i-1] == b[j-1]: out.append(a[i-1]); i -= 1; j -= 1
        elif dp[i-1][j] > dp[i][j-1]: i -= 1
        else: j -= 1
    return "".join(reversed(out))`,
  },
  "a2z-s16-longest-common-substring": {
    cpp: `int longestCommonSubstr(string a, string b) {
  int m = a.size(), n = b.size(), best = 0;
  vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    if (a[i-1] == b[j-1]) best = max(best, dp[i][j] = 1 + dp[i-1][j-1]);
  return best;
}`,
    java: `int longestCommonSubstr(String a, String b) {
  int m = a.length(), n = b.length(), best = 0;
  int[][] dp = new int[m + 1][n + 1];
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    if (a.charAt(i-1) == b.charAt(j-1)) best = Math.max(best, dp[i][j] = 1 + dp[i-1][j-1]);
  return best;
}`,
    python: `def longest_common_substr(a, b):
    m, n, best = len(a), len(b), 0
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i-1] == b[j-1]: dp[i][j] = 1 + dp[i-1][j-1]; best = max(best, dp[i][j])
    return best`,
  },
  "a2z-s16-longest-palindromic-subsequence": {
    cpp: `int longestPalSubseq(string s) {
  string r = s; reverse(r.begin(), r.end());
  return lcs(s, r);
}`,
    java: `int longestPalSubseq(String s) {
  return lcs(s, new StringBuilder(s).reverse().toString());
}`,
    python: `def longest_pal_subseq(s):
    r = s[::-1]; n = len(s)
    dp = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            dp[i][j] = 1 + dp[i-1][j-1] if s[i-1] == r[j-1] else max(dp[i-1][j], dp[i][j-1])
    return dp[n][n]`,
  },
  "a2z-s16-min-insertions-to-make-palindrome": {
    cpp: `int minInsertionsPalindrome(string s) {
  return (int)s.size() - longestPalSubseq(s);
}`,
    java: `int minInsertionsPalindrome(String s) {
  return s.length() - longestPalSubseq(s);
}`,
    python: `def min_insertions_palindrome(s):
    return len(s) - longest_pal_subseq(s)`,
  },
  "a2z-s16-min-insertions-deletions-a-to-b": {
    cpp: `int minOpsAToB(string a, string b) {
  int k = lcs(a, b);
  return (int)a.size() + (int)b.size() - 2 * k;
}`,
    java: `int minOpsAToB(String a, String b) {
  int k = lcs(a, b);
  return a.length() + b.length() - 2 * k;
}`,
    python: `def min_ops_a_to_b(a, b):
    return len(a) + len(b) - 2 * lcs(a, b)`,
  },
  "a2z-s16-shortest-common-supersequence": {
    cpp: `string shortestCommonSuperseq(string a, string b) {
  int m = a.size(), n = b.size();
  vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    dp[i][j] = a[i-1] == b[j-1] ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
  string out; int i = m, j = n;
  while (i > 0 && j > 0) {
    if (a[i-1] == b[j-1]) { out += a[--i]; j--; }
    else if (dp[i-1][j] > dp[i][j-1]) out += a[--i];
    else out += b[--j];
  }
  while (i > 0) out += a[--i]; while (j > 0) out += b[--j];
  reverse(out.begin(), out.end()); return out;
}`,
    java: `String shortestCommonSuperseq(String a, String b) {
  int m = a.length(), n = b.length(); int[][] dp = new int[m + 1][n + 1];
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? 1 + dp[i-1][j-1] : Math.max(dp[i-1][j], dp[i][j-1]);
  StringBuilder out = new StringBuilder(); int i = m, j = n;
  while (i > 0 && j > 0) {
    if (a.charAt(i-1) == b.charAt(j-1)) { out.append(a.charAt(--i)); j--; }
    else if (dp[i-1][j] > dp[i][j-1]) out.append(a.charAt(--i));
    else out.append(b.charAt(--j));
  }
  while (i > 0) out.append(a.charAt(--i)); while (j > 0) out.append(b.charAt(--j));
  return out.reverse().toString();
}`,
    python: `def shortest_common_superseq(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = 1 + dp[i-1][j-1] if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])
    out, i, j = [], m, n
    while i > 0 and j > 0:
        if a[i-1] == b[j-1]: out.append(a[i-1]); i -= 1; j -= 1
        elif dp[i-1][j] > dp[i][j-1]: out.append(a[i-1]); i -= 1
        else: out.append(b[j-1]); j -= 1
    return a[:i] + b[:j] + "".join(reversed(out))`,
  },
  "a2z-s16-distinct-subsequences": {
    cpp: `int numDistinct(string s, string t) {
  int n = t.size(); vector<unsigned long long> dp(n + 1, 0); dp[0] = 1;
  for (char c : s)
    for (int j = n; j >= 1; j--) if (c == t[j - 1]) dp[j] += dp[j - 1];
  return (int)dp[n];
}`,
    java: `int numDistinct(String s, String t) {
  int n = t.length(); long[] dp = new long[n + 1]; dp[0] = 1;
  for (char c : s.toCharArray())
    for (int j = n; j >= 1; j--) if (c == t.charAt(j - 1)) dp[j] += dp[j - 1];
  return (int) dp[n];
}`,
    python: `def num_distinct(s, t):
    dp = [1] + [0] * len(t)
    for c in s:
        for j in range(len(t), 0, -1):
            if c == t[j - 1]: dp[j] += dp[j - 1]
    return dp[-1]`,
  },
  "a2z-s16-edit-distance": {
    cpp: `int editDistance(string a, string b) {
  int m = a.size(), n = b.size();
  vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
  for (int i = 0; i <= m; i++) dp[i][0] = i;
  for (int j = 0; j <= n; j++) dp[0][j] = j;
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    dp[i][j] = (a[i-1] == b[j-1]) ? dp[i-1][j-1] : 1 + min({dp[i-1][j], dp[i][j-1], dp[i-1][j-1]});
  return dp[m][n];
}`,
    java: `int editDistance(String a, String b) {
  int m = a.length(), n = b.length(); int[][] dp = new int[m + 1][n + 1];
  for (int i = 0; i <= m; i++) dp[i][0] = i;
  for (int j = 0; j <= n; j++) dp[0][j] = j;
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)
    dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], Math.min(dp[i][j-1], dp[i-1][j-1]));
  return dp[m][n];
}`,
    python: `def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            dp[i][j] = dp[i-1][j-1] if a[i-1] == b[j-1] else 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
    return dp[m][n]`,
  },
  "a2z-s16-wildcard-matching": {
    cpp: `bool isWildcardMatch(string s, string p) {
  int m = s.size(), n = p.size();
  vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false)); dp[0][0] = true;
  for (int j = 1; j <= n; j++) if (p[j - 1] == '*') dp[0][j] = dp[0][j - 1];
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++) {
    if (p[j - 1] == '*') dp[i][j] = dp[i - 1][j] || dp[i][j - 1];
    else if (p[j - 1] == '?' || s[i - 1] == p[j - 1]) dp[i][j] = dp[i - 1][j - 1];
  }
  return dp[m][n];
}`,
    java: `boolean isWildcardMatch(String s, String p) {
  int m = s.length(), n = p.length(); boolean[][] dp = new boolean[m + 1][n + 1]; dp[0][0] = true;
  for (int j = 1; j <= n; j++) if (p.charAt(j - 1) == '*') dp[0][j] = dp[0][j - 1];
  for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++) {
    if (p.charAt(j - 1) == '*') dp[i][j] = dp[i - 1][j] || dp[i][j - 1];
    else if (p.charAt(j - 1) == '?' || s.charAt(i - 1) == p.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1];
  }
  return dp[m][n];
}`,
    python: `def is_wildcard_match(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]; dp[0][0] = True
    for j in range(1, n + 1):
        if p[j - 1] == "*": dp[0][j] = dp[0][j - 1]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == "*": dp[i][j] = dp[i - 1][j] or dp[i][j - 1]
            elif p[j - 1] in ("?", s[i - 1]): dp[i][j] = dp[i - 1][j - 1]
    return dp[m][n]`,
  },
  "a2z-s16-buy-sell-stock-ii": {
    cpp: `int maxProfitII(vector<int>& prices) {
  int profit = 0;
  for (int i = 1; i < (int)prices.size(); i++)
    if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
  return profit;
}`,
    java: `int maxProfitII(int[] prices) {
  int profit = 0;
  for (int i = 1; i < prices.length; i++)
    if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
  return profit;
}`,
    python: `def max_profit_ii(prices):
    return sum(max(0, prices[i] - prices[i - 1]) for i in range(1, len(prices)))`,
  },
  "a2z-s16-buy-sell-stock-iii-at-most-2": {
    cpp: `int maxProfitIII(vector<int>& prices) {
  int b1 = INT_MIN, s1 = 0, b2 = INT_MIN, s2 = 0;
  for (int p : prices) {
    b1 = max(b1, -p); s1 = max(s1, b1 + p);
    b2 = max(b2, s1 - p); s2 = max(s2, b2 + p);
  }
  return s2;
}`,
    java: `int maxProfitIII(int[] prices) {
  int b1 = Integer.MIN_VALUE, s1 = 0, b2 = Integer.MIN_VALUE, s2 = 0;
  for (int p : prices) {
    b1 = Math.max(b1, -p); s1 = Math.max(s1, b1 + p);
    b2 = Math.max(b2, s1 - p); s2 = Math.max(s2, b2 + p);
  }
  return s2;
}`,
    python: `def max_profit_iii(prices):
    b1 = b2 = float("-inf"); s1 = s2 = 0
    for p in prices:
        b1 = max(b1, -p); s1 = max(s1, b1 + p)
        b2 = max(b2, s1 - p); s2 = max(s2, b2 + p)
    return s2`,
  },
  "a2z-s16-buy-sell-stock-iv-at-most-k": {
    cpp: `int maxProfitIV(int k, vector<int>& prices) {
  vector<int> buy(k + 1, INT_MIN), sell(k + 1, 0);
  for (int p : prices)
    for (int t = 1; t <= k; t++) {
      buy[t] = max(buy[t], sell[t - 1] - p);
      sell[t] = max(sell[t], buy[t] + p);
    }
  return sell[k];
}`,
    java: `int maxProfitIV(int k, int[] prices) {
  int[] buy = new int[k + 1], sell = new int[k + 1]; Arrays.fill(buy, Integer.MIN_VALUE);
  for (int p : prices)
    for (int t = 1; t <= k; t++) {
      buy[t] = Math.max(buy[t], sell[t - 1] - p);
      sell[t] = Math.max(sell[t], buy[t] + p);
    }
  return sell[k];
}`,
    python: `def max_profit_iv(k, prices):
    buy, sell = [float("-inf")] * (k + 1), [0] * (k + 1)
    for p in prices:
        for t in range(1, k + 1):
            buy[t] = max(buy[t], sell[t - 1] - p)
            sell[t] = max(sell[t], buy[t] + p)
    return sell[k]`,
  },
  "a2z-s16-stock-with-cooldown": {
    cpp: `int maxProfitCooldown(vector<int>& prices) {
  int hold = INT_MIN, sold = 0, rest = 0;
  for (int p : prices) {
    int prevSold = sold;
    sold = hold + p;
    hold = max(hold, rest - p);
    rest = max(rest, prevSold);
  }
  return max(sold, rest);
}`,
    java: `int maxProfitCooldown(int[] prices) {
  int hold = Integer.MIN_VALUE, sold = 0, rest = 0;
  for (int p : prices) {
    int prevSold = sold;
    sold = hold + p;
    hold = Math.max(hold, rest - p);
    rest = Math.max(rest, prevSold);
  }
  return Math.max(sold, rest);
}`,
    python: `def max_profit_cooldown(prices):
    hold, sold, rest = float("-inf"), 0, 0
    for p in prices:
        hold, sold, rest = max(hold, rest - p), hold + p, max(rest, sold)
    return max(sold, rest)`,
  },
  "a2z-s16-stock-with-transaction-fee": {
    cpp: `int maxProfitFee(vector<int>& prices, int fee) {
  int hold = -prices[0], cash = 0;
  for (int p : prices) {
    cash = max(cash, hold + p - fee);
    hold = max(hold, cash - p);
  }
  return cash;
}`,
    java: `int maxProfitFee(int[] prices, int fee) {
  int hold = -prices[0], cash = 0;
  for (int p : prices) {
    cash = Math.max(cash, hold + p - fee);
    hold = Math.max(hold, cash - p);
  }
  return cash;
}`,
    python: `def max_profit_fee(prices, fee):
    hold, cash = -prices[0], 0
    for p in prices:
        cash = max(cash, hold + p - fee)
        hold = max(hold, cash - p)
    return cash`,
  },
  "a2z-s16-longest-increasing-subsequence-lis": {
    cpp: `int lengthOfLIS(vector<int>& nums) {
  vector<int> tails;
  for (int x : nums) {
    auto it = lower_bound(tails.begin(), tails.end(), x);
    if (it == tails.end()) tails.push_back(x); else *it = x;
  }
  return tails.size();
}`,
    java: `int lengthOfLIS(int[] nums) {
  List<Integer> tails = new ArrayList<>();
  for (int x : nums) {
    int i = Collections.binarySearch(tails, x);
    if (i < 0) i = -(i + 1);
    if (i == tails.size()) tails.add(x); else tails.set(i, x);
  }
  return tails.size();
}`,
    python: `def length_of_lis(nums):
    from bisect import bisect_left
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails): tails.append(x)
        else: tails[i] = x
    return len(tails)`,
  },
  "a2z-s16-print-lis": {
    cpp: `vector<int> printLIS(vector<int>& nums) {
  int n = nums.size(), bestI = 0;
  vector<int> dp(n, 1), par(n, -1);
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++)
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; par[i] = j; }
    if (dp[i] > dp[bestI]) bestI = i;
  }
  vector<int> out; for (int i = bestI; i != -1; i = par[i]) out.push_back(nums[i]);
  reverse(out.begin(), out.end()); return out;
}`,
    java: `List<Integer> printLIS(int[] nums) {
  int n = nums.length, bestI = 0;
  int[] dp = new int[n], par = new int[n]; Arrays.fill(dp, 1); Arrays.fill(par, -1);
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++)
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; par[i] = j; }
    if (dp[i] > dp[bestI]) bestI = i;
  }
  List<Integer> out = new ArrayList<>(); for (int i = bestI; i != -1; i = par[i]) out.add(nums[i]);
  Collections.reverse(out); return out;
}`,
    python: `def print_lis(nums):
    n = len(nums); dp, par = [1] * n, [-1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i] and dp[j] + 1 > dp[i]: dp[i], par[i] = dp[j] + 1, j
    i = max(range(n), key=lambda k: dp[k]); out = []
    while i != -1: out.append(nums[i]); i = par[i]
    return out[::-1]`,
  },
  "a2z-s16-largest-divisible-subset": {
    cpp: `vector<int> largestDivisibleSubset(vector<int>& nums) {
  sort(nums.begin(), nums.end()); int n = nums.size(), bestI = 0;
  vector<int> dp(n, 1), par(n, -1);
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++)
      if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; par[i] = j; }
    if (dp[i] > dp[bestI]) bestI = i;
  }
  vector<int> out; for (int i = bestI; i != -1; i = par[i]) out.push_back(nums[i]);
  return out;
}`,
    java: `List<Integer> largestDivisibleSubset(int[] nums) {
  Arrays.sort(nums); int n = nums.length, bestI = 0;
  int[] dp = new int[n], par = new int[n]; Arrays.fill(dp, 1); Arrays.fill(par, -1);
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++)
      if (nums[i] % nums[j] == 0 && dp[j] + 1 > dp[i]) { dp[i] = dp[j] + 1; par[i] = j; }
    if (dp[i] > dp[bestI]) bestI = i;
  }
  List<Integer> out = new ArrayList<>(); for (int i = bestI; i != -1; i = par[i]) out.add(nums[i]);
  return out;
}`,
    python: `def largest_divisible_subset(nums):
    nums.sort(); n = len(nums); dp, par = [1] * n, [-1] * n
    for i in range(n):
        for j in range(i):
            if nums[i] % nums[j] == 0 and dp[j] + 1 > dp[i]: dp[i], par[i] = dp[j] + 1, j
    i = max(range(n), key=lambda k: dp[k]); out = []
    while i != -1: out.append(nums[i]); i = par[i]
    return out`,
  },
  "a2z-s16-longest-string-chain": {
    cpp: `int longestStrChain(vector<string>& words) {
  sort(words.begin(), words.end(), [](auto& a, auto& b) { return a.size() < b.size(); });
  unordered_map<string, int> dp; int best = 0;
  for (auto& w : words) {
    int cur = 1;
    for (int i = 0; i < (int)w.size(); i++) {
      string pred = w.substr(0, i) + w.substr(i + 1);
      if (dp.count(pred)) cur = max(cur, dp[pred] + 1);
    }
    dp[w] = cur; best = max(best, cur);
  }
  return best;
}`,
    java: `int longestStrChain(String[] words) {
  Arrays.sort(words, (a, b) -> a.length() - b.length());
  Map<String, Integer> dp = new HashMap<>(); int best = 0;
  for (String w : words) {
    int cur = 1;
    for (int i = 0; i < w.length(); i++) {
      String pred = w.substring(0, i) + w.substring(i + 1);
      cur = Math.max(cur, dp.getOrDefault(pred, 0) + 1);
    }
    dp.put(w, cur); best = Math.max(best, cur);
  }
  return best;
}`,
    python: `def longest_str_chain(words):
    dp = {}
    for w in sorted(words, key=len):
        dp[w] = 1 + max((dp.get(w[:i] + w[i + 1:], 0) for i in range(len(w))), default=0)
    return max(dp.values(), default=0)`,
  },
  "a2z-s16-longest-bitonic-subsequence": {
    cpp: `int longestBitonic(vector<int>& nums) {
  int n = nums.size(); vector<int> inc(n, 1), dec(n, 1);
  for (int i = 0; i < n; i++) for (int j = 0; j < i; j++)
    if (nums[j] < nums[i]) inc[i] = max(inc[i], inc[j] + 1);
  for (int i = n - 1; i >= 0; i--) for (int j = n - 1; j > i; j--)
    if (nums[j] < nums[i]) dec[i] = max(dec[i], dec[j] + 1);
  int best = 0; for (int i = 0; i < n; i++) best = max(best, inc[i] + dec[i] - 1);
  return best;
}`,
    java: `int longestBitonic(int[] nums) {
  int n = nums.length; int[] inc = new int[n], dec = new int[n];
  Arrays.fill(inc, 1); Arrays.fill(dec, 1);
  for (int i = 0; i < n; i++) for (int j = 0; j < i; j++)
    if (nums[j] < nums[i]) inc[i] = Math.max(inc[i], inc[j] + 1);
  for (int i = n - 1; i >= 0; i--) for (int j = n - 1; j > i; j--)
    if (nums[j] < nums[i]) dec[i] = Math.max(dec[i], dec[j] + 1);
  int best = 0; for (int i = 0; i < n; i++) best = Math.max(best, inc[i] + dec[i] - 1);
  return best;
}`,
    python: `def longest_bitonic(nums):
    n = len(nums); inc, dec = [1] * n, [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]: inc[i] = max(inc[i], inc[j] + 1)
    for i in range(n - 1, -1, -1):
        for j in range(n - 1, i, -1):
            if nums[j] < nums[i]: dec[i] = max(dec[i], dec[j] + 1)
    return max(inc[i] + dec[i] - 1 for i in range(n))`,
  },
  "a2z-s16-number-of-lis": {
    cpp: `int findNumberOfLIS(vector<int>& nums) {
  int n = nums.size(), maxLen = 1; vector<int> len(n, 1), cnt(n, 1);
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) if (nums[j] < nums[i]) {
      if (len[j] + 1 > len[i]) { len[i] = len[j] + 1; cnt[i] = cnt[j]; }
      else if (len[j] + 1 == len[i]) cnt[i] += cnt[j];
    }
    maxLen = max(maxLen, len[i]);
  }
  int total = 0; for (int i = 0; i < n; i++) if (len[i] == maxLen) total += cnt[i];
  return total;
}`,
    java: `int findNumberOfLIS(int[] nums) {
  int n = nums.length, maxLen = 1; int[] len = new int[n], cnt = new int[n];
  Arrays.fill(len, 1); Arrays.fill(cnt, 1);
  for (int i = 0; i < n; i++) {
    for (int j = 0; j < i; j++) if (nums[j] < nums[i]) {
      if (len[j] + 1 > len[i]) { len[i] = len[j] + 1; cnt[i] = cnt[j]; }
      else if (len[j] + 1 == len[i]) cnt[i] += cnt[j];
    }
    maxLen = Math.max(maxLen, len[i]);
  }
  int total = 0; for (int i = 0; i < n; i++) if (len[i] == maxLen) total += cnt[i];
  return total;
}`,
    python: `def find_number_of_lis(nums):
    n = len(nums); length, cnt = [1] * n, [1] * n
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length[j] + 1 > length[i]: length[i], cnt[i] = length[j] + 1, cnt[j]
                elif length[j] + 1 == length[i]: cnt[i] += cnt[j]
    best = max(length)
    return sum(c for l, c in zip(length, cnt) if l == best)`,
  },
  "a2z-s16-matrix-chain-multiplication": {
    cpp: `int matrixChainOrder(vector<int>& dims) {
  int n = dims.size(); vector<vector<int>> dp(n, vector<int>(n, 0));
  for (int len = 2; len < n; len++)
    for (int i = 1; i + len - 1 < n; i++) {
      int j = i + len - 1; dp[i][j] = INT_MAX;
      for (int k = i; k < j; k++)
        dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + dims[i-1] * dims[k] * dims[j]);
    }
  return dp[1][n - 1];
}`,
    java: `int matrixChainOrder(int[] dims) {
  int n = dims.length; int[][] dp = new int[n][n];
  for (int len = 2; len < n; len++)
    for (int i = 1; i + len - 1 < n; i++) {
      int j = i + len - 1; dp[i][j] = Integer.MAX_VALUE;
      for (int k = i; k < j; k++)
        dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k+1][j] + dims[i-1] * dims[k] * dims[j]);
    }
  return dp[1][n - 1];
}`,
    python: `def matrix_chain_order(dims):
    n = len(dims); dp = [[0] * n for _ in range(n)]
    for length in range(2, n):
        for i in range(1, n - length + 1):
            j = i + length - 1
            dp[i][j] = min(dp[i][k] + dp[k+1][j] + dims[i-1] * dims[k] * dims[j] for k in range(i, j))
    return dp[1][n - 1]`,
  },
  "a2z-s16-minimum-cost-to-cut-the-stick": {
    cpp: `int minCostCutStick(int n, vector<int>& cuts) {
  cuts.push_back(0); cuts.push_back(n); sort(cuts.begin(), cuts.end());
  int m = cuts.size(); vector<vector<int>> dp(m, vector<int>(m, 0));
  for (int len = 2; len < m; len++)
    for (int i = 0; i + len < m; i++) {
      int j = i + len; dp[i][j] = INT_MAX;
      for (int k = i + 1; k < j; k++)
        dp[i][j] = min(dp[i][j], cuts[j] - cuts[i] + dp[i][k] + dp[k][j]);
    }
  return dp[0][m - 1];
}`,
    java: `int minCostCutStick(int n, int[] raw) {
  int[] cuts = Arrays.copyOf(raw, raw.length + 2); cuts[raw.length] = 0; cuts[raw.length + 1] = n;
  Arrays.sort(cuts); int m = cuts.length; int[][] dp = new int[m][m];
  for (int len = 2; len < m; len++)
    for (int i = 0; i + len < m; i++) {
      int j = i + len; dp[i][j] = Integer.MAX_VALUE;
      for (int k = i + 1; k < j; k++)
        dp[i][j] = Math.min(dp[i][j], cuts[j] - cuts[i] + dp[i][k] + dp[k][j]);
    }
  return dp[0][m - 1];
}`,
    python: `def min_cost_cut_stick(n, cuts):
    c = sorted([0] + cuts + [n]); m = len(c)
    dp = [[0] * m for _ in range(m)]
    for length in range(2, m):
        for i in range(m - length):
            j = i + length
            dp[i][j] = min(c[j] - c[i] + dp[i][k] + dp[k][j] for k in range(i + 1, j))
    return dp[0][m - 1]`,
  },
  "a2z-s16-burst-balloons": {
    cpp: `int maxCoinsBalloons(vector<int>& nums) {
  vector<int> a = {1}; a.insert(a.end(), nums.begin(), nums.end()); a.push_back(1);
  int n = a.size(); vector<vector<int>> dp(n, vector<int>(n, 0));
  for (int len = 2; len < n; len++)
    for (int l = 0; l + len < n; l++) {
      int r = l + len;
      for (int k = l + 1; k < r; k++)
        dp[l][r] = max(dp[l][r], a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);
    }
  return dp[0][n - 1];
}`,
    java: `int maxCoinsBalloons(int[] nums) {
  int n = nums.length + 2; int[] a = new int[n]; a[0] = a[n - 1] = 1;
  System.arraycopy(nums, 0, a, 1, nums.length); int[][] dp = new int[n][n];
  for (int len = 2; len < n; len++)
    for (int l = 0; l + len < n; l++) {
      int r = l + len;
      for (int k = l + 1; k < r; k++)
        dp[l][r] = Math.max(dp[l][r], a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);
    }
  return dp[0][n - 1];
}`,
    python: `def max_coins_balloons(nums):
    a = [1] + nums + [1]; n = len(a)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n):
        for l in range(n - length):
            r = l + length
            dp[l][r] = max(a[l] * a[k] * a[r] + dp[l][k] + dp[k][r] for k in range(l + 1, r))
    return dp[0][n - 1]`,
  },
  "a2z-s16-evaluate-boolean-expression-to-true": {
    cpp: `long long countWaysTrue(string& exp, int i, int j, bool want, vector<vector<array<long long, 2>>>& dp) {
  if (i == j) return (exp[i] == 'T') == want;
  if (dp[i][j][want] != -1) return dp[i][j][want];
  long long ways = 0;
  for (int k = i + 1; k < j; k += 2) {
    long long lt = countWaysTrue(exp, i, k - 1, true, dp), lf = countWaysTrue(exp, i, k - 1, false, dp);
    long long rt = countWaysTrue(exp, k + 1, j, true, dp), rf = countWaysTrue(exp, k + 1, j, false, dp);
    if (exp[k] == '&') ways += want ? lt * rt : lt * rf + lf * rt + lf * rf;
    else if (exp[k] == '|') ways += want ? lt * rt + lt * rf + lf * rt : lf * rf;
    else ways += want ? lt * rf + lf * rt : lt * rt + lf * rf;
  }
  return dp[i][j][want] = ways;
}`,
    java: `long countWaysTrue(String exp, int i, int j, int want, long[][][] dp) {
  if (i == j) return ((exp.charAt(i) == 'T') ? 1 : 0) == want ? 1 : 0;
  if (dp[i][j][want] != -1) return dp[i][j][want];
  long ways = 0;
  for (int k = i + 1; k < j; k += 2) {
    long lt = countWaysTrue(exp, i, k - 1, 1, dp), lf = countWaysTrue(exp, i, k - 1, 0, dp);
    long rt = countWaysTrue(exp, k + 1, j, 1, dp), rf = countWaysTrue(exp, k + 1, j, 0, dp);
    char op = exp.charAt(k);
    if (op == '&') ways += want == 1 ? lt * rt : lt * rf + lf * rt + lf * rf;
    else if (op == '|') ways += want == 1 ? lt * rt + lt * rf + lf * rt : lf * rf;
    else ways += want == 1 ? lt * rf + lf * rt : lt * rt + lf * rf;
  }
  return dp[i][j][want] = ways;
}`,
    python: `def count_ways_true(exp):
    from functools import lru_cache
    @lru_cache(None)
    def f(i, j, want):
        if i == j: return int((exp[i] == "T") == want)
        ways = 0
        for k in range(i + 1, j, 2):
            lt, lf = f(i, k - 1, True), f(i, k - 1, False)
            rt, rf = f(k + 1, j, True), f(k + 1, j, False)
            if exp[k] == "&": ways += lt * rt if want else lt * rf + lf * rt + lf * rf
            elif exp[k] == "|": ways += lt * rt + lt * rf + lf * rt if want else lf * rf
            else: ways += lt * rf + lf * rt if want else lt * rt + lf * rf
        return ways
    return f(0, len(exp) - 1, True)`,
  },
  "a2z-s16-palindrome-partitioning-ii": {
    cpp: `int minCutPalindrome(string s) {
  int n = s.size(); vector<int> cuts(n, 0);
  vector<vector<bool>> pal(n, vector<bool>(n, false));
  for (int i = 0; i < n; i++) {
    int best = i;
    for (int j = 0; j <= i; j++) {
      if (s[j] == s[i] && (i - j <= 2 || pal[j + 1][i - 1])) {
        pal[j][i] = true; best = j == 0 ? 0 : min(best, cuts[j - 1] + 1);
      }
    }
    cuts[i] = best;
  }
  return cuts[n - 1];
}`,
    java: `int minCutPalindrome(String s) {
  int n = s.length(); int[] cuts = new int[n]; boolean[][] pal = new boolean[n][n];
  for (int i = 0; i < n; i++) {
    int best = i;
    for (int j = 0; j <= i; j++) {
      if (s.charAt(j) == s.charAt(i) && (i - j <= 2 || pal[j + 1][i - 1])) {
        pal[j][i] = true; best = j == 0 ? 0 : Math.min(best, cuts[j - 1] + 1);
      }
    }
    cuts[i] = best;
  }
  return cuts[n - 1];
}`,
    python: `def min_cut_palindrome(s):
    n = len(s); cuts = [0] * n
    pal = [[False] * n for _ in range(n)]
    for i in range(n):
        best = i
        for j in range(i + 1):
            if s[j] == s[i] and (i - j <= 2 or pal[j + 1][i - 1]):
                pal[j][i] = True; best = 0 if j == 0 else min(best, cuts[j - 1] + 1)
        cuts[i] = best
    return cuts[-1]`,
  },
  "a2z-s16-partition-array-for-maximum-sum": {
    cpp: `int maxSumAfterPartitioning(vector<int>& arr, int k) {
  int n = arr.size(); vector<int> dp(n + 1, 0);
  for (int i = 1; i <= n; i++) {
    int mx = 0;
    for (int len = 1; len <= k && len <= i; len++) {
      mx = max(mx, arr[i - len]);
      dp[i] = max(dp[i], dp[i - len] + mx * len);
    }
  }
  return dp[n];
}`,
    java: `int maxSumAfterPartitioning(int[] arr, int k) {
  int n = arr.length; int[] dp = new int[n + 1];
  for (int i = 1; i <= n; i++) {
    int mx = 0;
    for (int len = 1; len <= k && len <= i; len++) {
      mx = Math.max(mx, arr[i - len]);
      dp[i] = Math.max(dp[i], dp[i - len] + mx * len);
    }
  }
  return dp[n];
}`,
    python: `def max_sum_after_partitioning(arr, k):
    n = len(arr); dp = [0] * (n + 1)
    for i in range(1, n + 1):
        mx = 0
        for length in range(1, min(k, i) + 1):
            mx = max(mx, arr[i - length])
            dp[i] = max(dp[i], dp[i - length] + mx * length)
    return dp[n]`,
  },
  "a2z-s16-count-square-submatrices-with-all-ones": {
    cpp: `int countSquares(vector<vector<int>>& mat) {
  int R = mat.size(), C = mat[0].size(), total = 0;
  for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
    if (mat[r][c] == 1 && r > 0 && c > 0)
      mat[r][c] = 1 + min({mat[r-1][c], mat[r][c-1], mat[r-1][c-1]});
    total += mat[r][c];
  }
  return total;
}`,
    java: `int countSquares(int[][] mat) {
  int R = mat.length, C = mat[0].length, total = 0;
  for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) {
    if (mat[r][c] == 1 && r > 0 && c > 0)
      mat[r][c] = 1 + Math.min(mat[r-1][c], Math.min(mat[r][c-1], mat[r-1][c-1]));
    total += mat[r][c];
  }
  return total;
}`,
    python: `def count_squares(mat):
    R, C, total = len(mat), len(mat[0]), 0
    for r in range(R):
        for c in range(C):
            if mat[r][c] == 1 and r > 0 and c > 0:
                mat[r][c] = 1 + min(mat[r-1][c], mat[r][c-1], mat[r-1][c-1])
            total += mat[r][c]
    return total`,
  },

  // ---- STEP 17: Tries ----
  "a2z-s17-introduction-to-tries": {
    cpp: `struct TrieNode {
  unordered_map<char, TrieNode*> children;
  bool isEnd = false;
};`,
    java: `class TrieNode {
  Map<Character, TrieNode> children = new HashMap<>();
  boolean isEnd = false;
}`,
    python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False`,
  },
  "a2z-s17-implement-trie-ii-counts-erase": {
    cpp: `struct TrieII {
  struct Node { Node* next[26] = {}; int prefix = 0, ends = 0; } root;
  void insert(const string& w) {
    Node* cur = &root;
    for (char c : w) { if (!cur->next[c-'a']) cur->next[c-'a'] = new Node(); cur = cur->next[c-'a']; cur->prefix++; }
    cur->ends++;
  }
  void erase(const string& w) {
    Node* cur = &root;
    for (char c : w) { cur = cur->next[c-'a']; cur->prefix--; }
    cur->ends--;
  }
};`,
    java: `class TrieII {
  static class Node { Node[] next = new Node[26]; int prefix, ends; }
  Node root = new Node();
  void insert(String w) {
    Node cur = root;
    for (char c : w.toCharArray()) { if (cur.next[c-'a'] == null) cur.next[c-'a'] = new Node(); cur = cur.next[c-'a']; cur.prefix++; }
    cur.ends++;
  }
  void erase(String w) {
    Node cur = root;
    for (char c : w.toCharArray()) { cur = cur.next[c-'a']; cur.prefix--; }
    cur.ends--;
  }
}`,
    python: `class TrieII:
    def __init__(self): self.root = {"p": 0, "e": 0}
    def insert(self, w):
        cur = self.root
        for c in w:
            cur = cur.setdefault(c, {"p": 0, "e": 0}); cur["p"] += 1
        cur["e"] += 1
    def erase(self, w):
        cur = self.root
        for c in w: cur = cur[c]; cur["p"] -= 1
        cur["e"] -= 1`,
  },
  "a2z-s17-complete-string-all-prefixes": {
    cpp: `string completeString(vector<string>& words) {
  unordered_set<string> st(words.begin(), words.end()); string best;
  for (auto& w : words) {
    bool ok = true;
    for (int i = 1; i <= (int)w.size(); i++) if (!st.count(w.substr(0, i))) { ok = false; break; }
    if (ok && (w.size() > best.size() || (w.size() == best.size() && w < best))) best = w;
  }
  return best.empty() ? "None" : best;
}`,
    java: `String completeString(List<String> words) {
  Set<String> st = new HashSet<>(words); String best = "";
  for (String w : words) {
    boolean ok = true;
    for (int i = 1; i <= w.length(); i++) if (!st.contains(w.substring(0, i))) { ok = false; break; }
    if (ok && (w.length() > best.length() || (w.length() == best.length() && w.compareTo(best) < 0))) best = w;
  }
  return best.isEmpty() ? "None" : best;
}`,
    python: `def complete_string(words):
    st, best = set(words), ""
    for w in words:
        if all(w[:i] in st for i in range(1, len(w) + 1)):
            if len(w) > len(best) or (len(w) == len(best) and w < best): best = w
    return best or "None"`,
  },
  "a2z-s17-number-of-distinct-substrings": {
    cpp: `int countDistinctSubstrings(const string& s) {
  struct Node { Node* next[26] = {}; } root; int nodes = 1;
  for (int i = 0; i < (int)s.size(); i++) {
    Node* cur = &root;
    for (int j = i; j < (int)s.size(); j++) {
      if (!cur->next[s[j] - 'a']) { cur->next[s[j] - 'a'] = new Node(); nodes++; }
      cur = cur->next[s[j] - 'a'];
    }
  }
  return nodes; // includes empty substring
}`,
    java: `int countDistinctSubstrings(String s) {
  class Node { Node[] next = new Node[26]; }
  Node root = new Node(); int nodes = 1;
  for (int i = 0; i < s.length(); i++) {
    Node cur = root;
    for (int j = i; j < s.length(); j++) {
      int k = s.charAt(j) - 'a';
      if (cur.next[k] == null) { cur.next[k] = new Node(); nodes++; }
      cur = cur.next[k];
    }
  }
  return nodes;
}`,
    python: `def count_distinct_substrings(s):
    root, nodes = {}, 1
    for i in range(len(s)):
        cur = root
        for ch in s[i:]:
            if ch not in cur: cur[ch] = {}; nodes += 1
            cur = cur[ch]
    return nodes`,
  },
  "a2z-s17-maximum-xor-of-two-numbers": {
    cpp: `int findMaximumXOR(vector<int>& nums) {
  int best = 0, mask = 0;
  for (int b = 30; b >= 0; b--) {
    mask |= (1 << b); unordered_set<int> prefixes;
    for (int x : nums) prefixes.insert(x & mask);
    int cand = best | (1 << b);
    for (int p : prefixes) if (prefixes.count(p ^ cand)) { best = cand; break; }
  }
  return best;
}`,
    java: `int findMaximumXOR(int[] nums) {
  int best = 0, mask = 0;
  for (int b = 30; b >= 0; b--) {
    mask |= (1 << b); Set<Integer> prefixes = new HashSet<>();
    for (int x : nums) prefixes.add(x & mask);
    int cand = best | (1 << b);
    for (int p : prefixes) if (prefixes.contains(p ^ cand)) { best = cand; break; }
  }
  return best;
}`,
    python: `def find_maximum_xor(nums):
    best = mask = 0
    for b in range(30, -1, -1):
        mask |= (1 << b)
        prefixes = {x & mask for x in nums}
        cand = best | (1 << b)
        if any((p ^ cand) in prefixes for p in prefixes): best = cand
    return best`,
  },
  "a2z-s17-maximum-xor-with-element-from-array": {
    cpp: `vector<int> maximizeXor(vector<int>& nums, vector<vector<int>>& queries) {
  sort(nums.begin(), nums.end());
  vector<int> ans(queries.size(), -1);
  for (int qi = 0; qi < (int)queries.size(); qi++) {
    int x = queries[qi][0], m = queries[qi][1], best = -1;
    for (int v : nums) { if (v > m) break; best = max(best, x ^ v); }
    ans[qi] = best;
  }
  return ans;
}`,
    java: `int[] maximizeXor(int[] nums, int[][] queries) {
  Arrays.sort(nums); int[] ans = new int[queries.length];
  for (int qi = 0; qi < queries.length; qi++) {
    int x = queries[qi][0], m = queries[qi][1], best = -1;
    for (int v : nums) { if (v > m) break; best = Math.max(best, x ^ v); }
    ans[qi] = best;
  }
  return ans;
}`,
    python: `def maximize_xor(nums, queries):
    nums.sort(); ans = []
    for x, m in queries:
        best = -1
        for v in nums:
            if v > m: break
            best = max(best, x ^ v)
        ans.append(best)
    return ans`,
  },

  // ---- STEP 18: Hard String Algorithms ----
  "a2z-s18-minimum-bracket-reversals": {
    cpp: `int minAddToMakeValid(string s) {
  int open = 0, need = 0;
  for (char c : s) {
    if (c == '(') open++;
    else if (open > 0) open--;
    else need++;
  }
  return open + need;
}`,
    java: `int minAddToMakeValid(String s) {
  int open = 0, need = 0;
  for (char c : s.toCharArray()) {
    if (c == '(') open++;
    else if (open > 0) open--;
    else need++;
  }
  return open + need;
}`,
    python: `def min_add_to_make_valid(s):
    open_cnt = need = 0
    for c in s:
        if c == "(": open_cnt += 1
        elif open_cnt > 0: open_cnt -= 1
        else: need += 1
    return open_cnt + need`,
  },
  "a2z-s18-count-and-say": {
    cpp: `string countAndSay(int n) {
  string cur = "1";
  for (int step = 1; step < n; step++) {
    string nxt;
    for (int i = 0; i < (int)cur.size(); ) {
      int j = i; while (j < (int)cur.size() && cur[j] == cur[i]) j++;
      nxt += to_string(j - i) + cur[i]; i = j;
    }
    cur.swap(nxt);
  }
  return cur;
}`,
    java: `String countAndSay(int n) {
  String cur = "1";
  for (int step = 1; step < n; step++) {
    StringBuilder nxt = new StringBuilder();
    for (int i = 0; i < cur.length(); ) {
      int j = i; while (j < cur.length() && cur.charAt(j) == cur.charAt(i)) j++;
      nxt.append(j - i).append(cur.charAt(i)); i = j;
    }
    cur = nxt.toString();
  }
  return cur;
}`,
    python: `def count_and_say(n):
    cur = "1"
    for _ in range(n - 1):
        nxt, i = [], 0
        while i < len(cur):
            j = i
            while j < len(cur) and cur[j] == cur[i]: j += 1
            nxt.append(f"{j - i}{cur[i]}"); i = j
        cur = "".join(nxt)
    return cur`,
  },
  "a2z-s18-hashing-in-strings-rolling-hash": {
    cpp: `long long polynomialHash(const string& s) {
  const long long P = 31, MOD = 1e9 + 9;
  long long hash = 0, power = 1;
  for (char c : s) {
    hash = (hash + (c - 'a' + 1) * power) % MOD;
    power = (power * P) % MOD;
  }
  return hash;
}`,
    java: `long polynomialHash(String s) {
  long P = 31, MOD = 1_000_000_009L, hash = 0, power = 1;
  for (char c : s.toCharArray()) {
    hash = (hash + (c - 'a' + 1) * power) % MOD;
    power = (power * P) % MOD;
  }
  return hash;
}`,
    python: `def polynomial_hash(s):
    P, MOD, h, power = 31, 10**9 + 9, 0, 1
    for c in s:
        h = (h + (ord(c) - 96) * power) % MOD
        power = (power * P) % MOD
    return h`,
  },
  "a2z-s18-rabin-karp-pattern-matching": {
    cpp: `vector<int> rabinKarp(const string& txt, const string& pat) {
  const long long B = 256, MOD = 1e9 + 7;
  int n = txt.size(), m = pat.size(); if (m > n) return {};
  long long hp = 0, ht = 0, high = 1;
  for (int i = 0; i < m - 1; i++) high = (high * B) % MOD;
  for (int i = 0; i < m; i++) { hp = (hp * B + pat[i]) % MOD; ht = (ht * B + txt[i]) % MOD; }
  vector<int> hits;
  for (int i = 0; i <= n - m; i++) {
    if (hp == ht && txt.substr(i, m) == pat) hits.push_back(i);
    if (i < n - m) ht = ((ht - txt[i] * high % MOD + MOD) * B + txt[i + m]) % MOD;
  }
  return hits;
}`,
    java: `List<Integer> rabinKarp(String txt, String pat) {
  long B = 256, MOD = 1_000_000_007L;
  int n = txt.length(), m = pat.length(); List<Integer> hits = new ArrayList<>();
  if (m > n) return hits;
  long hp = 0, ht = 0, high = 1;
  for (int i = 0; i < m - 1; i++) high = (high * B) % MOD;
  for (int i = 0; i < m; i++) { hp = (hp * B + pat.charAt(i)) % MOD; ht = (ht * B + txt.charAt(i)) % MOD; }
  for (int i = 0; i <= n - m; i++) {
    if (hp == ht && txt.substring(i, i + m).equals(pat)) hits.add(i);
    if (i < n - m) ht = ((ht - txt.charAt(i) * high % MOD + MOD) * B + txt.charAt(i + m)) % MOD;
  }
  return hits;
}`,
    python: `def rabin_karp(txt, pat):
    B, MOD = 256, 10**9 + 7
    n, m = len(txt), len(pat)
    if m > n: return []
    hp = ht = 0; high = pow(B, m - 1, MOD)
    for i in range(m): hp = (hp * B + ord(pat[i])) % MOD; ht = (ht * B + ord(txt[i])) % MOD
    hits = []
    for i in range(n - m + 1):
        if hp == ht and txt[i:i + m] == pat: hits.append(i)
        if i < n - m: ht = ((ht - ord(txt[i]) * high) * B + ord(txt[i + m])) % MOD
    return hits`,
  },
  "a2z-s18-z-algorithm-z-array": {
    cpp: `vector<int> buildZArray(const string& s) {
  int n = s.size(), l = 0, r = 0; vector<int> z(n, 0);
  for (int i = 1; i < n; i++) {
    if (i < r) z[i] = min(r - i, z[i - l]);
    while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
    if (i + z[i] > r) { l = i; r = i + z[i]; }
  }
  return z;
}`,
    java: `int[] buildZArray(String s) {
  int n = s.length(), l = 0, r = 0; int[] z = new int[n];
  for (int i = 1; i < n; i++) {
    if (i < r) z[i] = Math.min(r - i, z[i - l]);
    while (i + z[i] < n && s.charAt(z[i]) == s.charAt(i + z[i])) z[i]++;
    if (i + z[i] > r) { l = i; r = i + z[i]; }
  }
  return z;
}`,
    python: `def build_z_array(s):
    n, l, r = len(s), 0, 0; z = [0] * n
    for i in range(1, n):
        if i < r: z[i] = min(r - i, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]: z[i] += 1
        if i + z[i] > r: l, r = i, i + z[i]
    return z`,
  },
  "a2z-s18-shortest-palindrome-kmp": {
    cpp: `string shortestPalindrome(string s) {
  string rev = s; reverse(rev.begin(), rev.end());
  string combined = s + "#" + rev;
  vector<int> lps = buildLPS(combined);
  int keep = lps.back();
  return rev.substr(0, s.size() - keep) + s;
}`,
    java: `String shortestPalindrome(String s) {
  String rev = new StringBuilder(s).reverse().toString();
  int[] lps = buildLPS(s + "#" + rev);
  int keep = lps[lps.length - 1];
  return rev.substring(0, s.length() - keep) + s;
}`,
    python: `def shortest_palindrome(s):
    rev = s[::-1]; combined = s + "#" + rev
    lps, length, i = [0] * len(combined), 0, 1
    while i < len(combined):
        if combined[i] == combined[length]: length += 1; lps[i] = length; i += 1
        elif length: length = lps[length - 1]
        else: i += 1
    return rev[:len(s) - lps[-1]] + s`,
  },
};
