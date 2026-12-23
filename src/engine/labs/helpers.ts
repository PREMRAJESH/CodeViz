import type { StepNarration } from "../types.ts";

export function makeNarration(
  whatChanged: string,
  why: string,
  whatNext: string,
  shortOverride?: string,
  detailedOverride?: string
): StepNarration {
  return {
    whatChanged,
    why,
    whatNext,
    short: shortOverride ?? whatChanged,
    detailed: detailedOverride ?? `${whatChanged} ${why} ${whatNext}`,
  };
}

export function parseCsvStrings(
  raw: string,
  maxItems = 10
): { ok: true; values: string[] } | { ok: false; error: string } {
  const parts = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0) {
    return { ok: false, error: "Provide at least one item separated by commas." };
  }
  if (parts.length > maxItems) {
    return { ok: false, error: `Keep input to at most ${maxItems} items for clarity.` };
  }
  return { ok: true, values: parts };
}

export function clampInt(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const t = raw.trim();
  if (!/^-?\d+$/.test(t)) {
    return { ok: false, error: `${label} must be a whole integer.` };
  }
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n < min || n > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value: n };
}
