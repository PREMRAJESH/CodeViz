/**
 * Creates a completely isolated deep clone of any snapshot-safe value
 * so later algorithm mutations can never retroactively alter earlier snapshots.
 */
export function deepClone<T>(value: T): T {
  if (typeof structuredClone === "function") {
    return structuredClone(value);
  }
  return JSON.parse(JSON.stringify(value)) as T;
}

/**
 * Parses a comma-separated list of finite integers with bounds checking.
 */
export function parseIntegerList(
  raw: string,
  options: { minLen?: number; maxLen?: number; allowEmpty?: boolean } = {}
): { ok: true; values: number[] } | { ok: false; error: string } {
  const { minLen = 0, maxLen = 20, allowEmpty = false } = options;
  const trimmed = raw.trim();

  if (!trimmed) {
    if (allowEmpty && minLen === 0) {
      return { ok: true, values: [] };
    }
    return { ok: false, error: "Enter at least one integer separated by commas." };
  }

  const tokens = trimmed.split(",").map((t) => t.trim());
  const values: number[] = [];

  for (const token of tokens) {
    if (!/^-?\d+$/.test(token)) {
      return {
        ok: false,
        error: `"${token}" is not a valid integer. Use whole numbers separated by commas.`,
      };
    }
    const parsed = Number(token);
    if (!Number.isSafeInteger(parsed) || parsed < -999 || parsed > 999) {
      return {
        ok: false,
        error: `Value ${token} is out of range. Keep integers between -999 and 999.`,
      };
    }
    values.push(parsed);
  }

  if (values.length < minLen) {
    return {
      ok: false,
      error: `Provide at least ${minLen} integer${minLen === 1 ? "" : "s"}.`,
    };
  }

  if (values.length > maxLen) {
    return {
      ok: false,
      error: `Keep input to at most ${maxLen} items so every step stays legible.`,
    };
  }

  return { ok: true, values };
}

/**
 * Parses a comma-separated level-order binary tree list supporting "null" / "-".
 */
export function parseLevelOrderTree(
  raw: string,
  maxNodes = 15
): { ok: true; values: (number | null)[] } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: true, values: [] };
  }

  const tokens = trimmed.split(",").map((t) => t.trim());
  if (tokens.length > maxNodes) {
    return {
      ok: false,
      error: `Keep the tree to at most ${maxNodes} level-order entries for clarity.`,
    };
  }

  const values: (number | null)[] = [];
  for (const token of tokens) {
    if (token.toLowerCase() === "null" || token === "") {
      values.push(null);
      continue;
    }
    if (!/^-?\d+$/.test(token)) {
      return {
        ok: false,
        error: `"${token}" must be an integer or "null".`,
      };
    }
    const parsed = Number(token);
    if (!Number.isSafeInteger(parsed) || parsed < -999 || parsed > 999) {
      return {
        ok: false,
        error: `Node value ${token} must be between -999 and 999.`,
      };
    }
    values.push(parsed);
  }

  if (values[0] === null) {
    return { ok: false, error: "The root node (first entry) cannot be null." };
  }

  return { ok: true, values };
}
