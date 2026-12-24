export type SemanticRole = "comparing" | "swapping" | "visited" | "final" | "neutral";

interface LegendEntry {
  role: SemanticRole;
  label: string;
  symbol: string;
  swatchClass: string;
}

const DEFAULT_ENTRIES: LegendEntry[] = [
  { role: "comparing", label: "Comparing", symbol: "◆", swatchClass: "bg-state-comparing" },
  { role: "swapping", label: "Swapping / Writing", symbol: "⇄", swatchClass: "bg-state-swapping" },
  { role: "visited", label: "Visited / Active", symbol: "●", swatchClass: "bg-state-visited" },
  { role: "final", label: "Final", symbol: "✓", swatchClass: "bg-state-final" },
];

export function StateLegend({
  roles = ["comparing", "swapping", "visited", "final"],
}: {
  roles?: SemanticRole[];
}) {
  const items = DEFAULT_ENTRIES.filter((entry) => roles.includes(entry.role));
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-3.5 sm:gap-x-5 gap-y-1.5 sm:gap-y-2 text-[11px] sm:text-xs text-ink-muted"
      aria-label="Visualization state key"
    >
      {items.map((item) => (
        <span key={item.role} className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <span
            className={`w-2.5 h-2.5 rounded-[3px] shrink-0 ${item.swatchClass}`}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px]" aria-hidden="true">
            {item.symbol}
          </span>
          <span>{item.label}</span>
        </span>
      ))}
    </div>
  );
}
