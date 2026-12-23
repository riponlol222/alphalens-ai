export type BadgeTone =
  | "neutral"
  | "navy"
  | "forest"
  | "amber";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-panel text-ink-secondary border-border",
  navy: "bg-navy-soft text-navy border-[#c5d1e0]",
  forest: "bg-forest-soft text-forest border-[#bfd6cb]",
  amber: "bg-amber-soft text-amber border-[#e3d1b2]",
};

export function inferBadgeTone(label: string): BadgeTone {
  const lower = label.toLowerCase();
  if (lower.includes("regulatory") || lower.includes("gate") || lower.includes("audit")) {
    return "amber";
  }
  if (lower.includes("mvp") || lower.includes("baseline") || lower.includes("published") || lower.includes("verified")) {
    return "forest";
  }
  if (lower.includes("planned") || lower.includes("pre-launch") || lower.includes("draft")) {
    return "navy";
  }
  return "neutral";
}

export function StatusBadge({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
}) {
  const text = typeof children === "string" ? children : "";
  const resolved = tone ?? inferBadgeTone(text);

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.04em] border rounded-[2px] whitespace-nowrap ${TONE_CLASSES[resolved]}`}
    >
      {children}
    </span>
  );
}
