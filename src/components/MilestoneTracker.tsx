"use client";

import { useState } from "react";
import { MILESTONES, VERIFIED_MILESTONE_COUNT, type Milestone } from "@/data/development";
import { StatusBadge } from "./StatusBadge";

const CATEGORIES: ("All" | Milestone["category"])[] = [
  "All",
  "Foundation",
  "Research",
  "Infrastructure",
  "Legal & Access",
];

export function MilestoneTracker() {
  const [category, setCategory] = useState<"All" | Milestone["category"]>("All");

  const filtered =
    category === "All"
      ? MILESTONES
      : MILESTONES.filter((m) => m.category === category);

  return (
    <div className="border border-border bg-paper rounded-[2px]">
      <div className="px-5 py-4 bg-alabaster border-b border-border flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted">
            Verified startup milestones
          </p>
          <p className="mt-1 font-serif text-[24px] leading-none text-ink tabular-nums">
            {VERIFIED_MILESTONE_COUNT} / {MILESTONES.length}{" "}
            <span className="font-sans text-[13px] text-ink-muted font-normal">
              verified — remaining items pending
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter milestones by category">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`px-2.5 py-1 font-mono text-[11px] border rounded-[2px] transition-colors ${
                  active
                    ? "bg-navy text-paper border-navy"
                    : "bg-paper text-ink-secondary border-border hover:border-navy hover:text-navy"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[13.5px]">
          <thead>
            <tr className="border-b border-border bg-panel/60 font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
              <th className="py-2.5 pl-5 pr-3 font-medium w-12">#</th>
              <th className="py-2.5 px-3 font-medium">Milestone</th>
              <th className="py-2.5 px-3 font-medium">Category</th>
              <th className="py-2.5 px-3 font-medium">Verification criteria</th>
              <th className="py-2.5 pl-3 pr-5 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-alabaster/50 transition-colors">
                <td className="py-3 pl-5 pr-3 font-mono text-[12px] text-ink-muted tabular-nums">
                  {String(item.id).padStart(2, "0")}
                </td>
                <td className="py-3 px-3 font-medium text-ink whitespace-nowrap">
                  {item.title}
                </td>
                <td className="py-3 px-3 text-[12.5px] text-ink-secondary whitespace-nowrap">
                  {item.category}
                </td>
                <td className="py-3 px-3 text-[12.5px] text-ink-muted leading-[1.5]">
                  {item.verificationCriteria}
                </td>
                <td className="py-3 pl-3 pr-5 text-right">
                  <StatusBadge tone={item.status === "Verified" ? "forest" : "neutral"}>
                    {item.status}
                  </StatusBadge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
