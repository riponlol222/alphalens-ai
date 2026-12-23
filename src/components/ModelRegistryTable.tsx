"use client";

import { useState } from "react";
import Link from "next/link";
import { MODEL_REGISTRY } from "@/data/models";
import { StatusBadge } from "./StatusBadge";

type Filter = "All" | "Local baseline" | "Planned" | "Future research";

export function ModelRegistryTable() {
  const [filter, setFilter] = useState<Filter>("All");

  const rows =
    filter === "All"
      ? MODEL_REGISTRY
      : MODEL_REGISTRY.filter((m) => m.status === filter);

  return (
    <div className="border border-border bg-paper rounded-[2px]">
      <div className="px-5 py-3.5 bg-alabaster border-b border-border flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11.5px] text-ink-muted">
          Showing {rows.length} of {MODEL_REGISTRY.length} registered model specifications
        </p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter models by status">
          {(["All", "Local baseline", "Planned", "Future research"] as Filter[]).map((opt) => (
            <button
              key={opt}
              type="button"
              aria-pressed={filter === opt}
              onClick={() => setFilter(opt)}
              className={`px-2.5 py-1 font-mono text-[11px] border rounded-[2px] transition-colors ${
                filter === opt
                  ? "bg-navy text-paper border-navy"
                  : "bg-paper text-ink-secondary border-border hover:border-navy hover:text-navy"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[13.5px]">
          <thead>
            <tr className="border-b border-border bg-panel/50 font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
              <th className="py-2.5 pl-5 pr-4 font-medium">Model</th>
              <th className="py-2.5 px-4 font-medium">Size</th>
              <th className="py-2.5 px-4 font-medium">Training method</th>
              <th className="py-2.5 px-4 font-medium">Status</th>
              <th className="py-2.5 px-4 font-medium">Target release</th>
              <th className="py-2.5 pl-4 pr-5 font-medium text-right">Card</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {rows.map((model) => (
              <tr key={model.slug} className="hover:bg-alabaster/50 transition-colors">
                <td className="py-3.5 pl-5 pr-4">
                  <div className="font-medium text-ink">{model.name}</div>
                  <div className="text-[12px] text-ink-muted">{model.priority}</div>
                </td>
                <td className="py-3.5 px-4 font-mono text-[12.5px] text-ink tabular-nums whitespace-nowrap">
                  {model.parameterCount}
                </td>
                <td className="py-3.5 px-4 text-ink-secondary">{model.trainingMethod}</td>
                <td className="py-3.5 px-4">
                  <StatusBadge>{model.status}</StatusBadge>
                </td>
                <td className="py-3.5 px-4 font-mono text-[12px] text-ink-secondary whitespace-nowrap">
                  {model.targetRelease}
                </td>
                <td className="py-3.5 pl-4 pr-5 text-right whitespace-nowrap">
                  <Link
                    href={`/models/${model.slug}`}
                    className="font-mono text-[12px] text-navy editorial-link"
                  >
                    Model card →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
