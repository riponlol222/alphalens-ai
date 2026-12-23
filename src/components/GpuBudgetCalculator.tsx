"use client";

import { useState } from "react";
import { GPU_INSTANCES } from "@/data/infrastructure";

const CREDIT_PRESETS = [1000, 5000, 25000, 100000];

function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatPreset(amount: number) {
  return `$${amount / 1000}K`;
}

export function GpuBudgetCalculator({ compact = false }: { compact?: boolean }) {
  const [credit, setCredit] = useState<number>(1000);
  const [hourlyCost, setHourlyCost] = useState<string>("1.50");
  const [gpuShare, setGpuShare] = useState<number>(65);

  const parsedRate = Number.parseFloat(hourlyCost);
  const validRate = Number.isFinite(parsedRate) && parsedRate > 0 ? parsedRate : 0;

  const gpuBudget = Math.round((credit * gpuShare) / 100);
  const otherBudget = credit - gpuBudget;
  const estimatedHours = validRate > 0 ? gpuBudget / validRate : 0;
  const continuousDays = estimatedHours / 24;

  return (
    <div className="bg-paper border border-border rounded-[2px]">
      <div className="px-5 sm:px-6 py-4 border-b border-border-subtle bg-alabaster flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-semibold text-ink">
            GPU training budget planner
          </h3>
          <p className="text-[12.5px] text-ink-muted">
            Model compute allocation against potential AWS Activate credit scenarios.
          </p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted border border-border px-2 py-0.5 bg-paper rounded-[2px]">
          Illustrative model
        </span>
      </div>

      <div className={`p-5 sm:p-6 grid grid-cols-1 ${compact ? "lg:grid-cols-12" : "md:grid-cols-12"} gap-8`}>
        <div className="md:col-span-6 space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted mb-2.5">
              Credit scenario
            </p>
            <div className="grid grid-cols-4 gap-2" role="group" aria-label="Select AWS credit scenario">
              {CREDIT_PRESETS.map((preset) => {
                const active = credit === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCredit(preset)}
                    className={`px-3 py-2 font-mono text-[13px] border rounded-[2px] tabular-nums transition-colors ${
                      active
                        ? "bg-navy text-paper border-navy"
                        : "bg-paper text-ink-secondary border-border hover:border-navy hover:text-navy"
                    }`}
                  >
                    {formatPreset(preset)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="gpu-hourly-cost"
              className="block font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted mb-2"
            >
              GPU hourly instance cost (USD, editable)
            </label>
            <div className="flex items-center border border-border rounded-[2px] bg-paper focus-within:border-navy">
              <span className="pl-3 pr-2 font-mono text-sm text-ink-muted">$</span>
              <input
                id="gpu-hourly-cost"
                type="number"
                min="0.10"
                max="500"
                step="0.05"
                value={hourlyCost}
                onChange={(e) => setHourlyCost(e.target.value)}
                className="w-full py-2 pr-3 font-mono text-sm text-ink tabular-nums bg-transparent focus:outline-none"
              />
              <span className="pr-3 font-mono text-xs text-ink-muted whitespace-nowrap">/ hour</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {GPU_INSTANCES.map((inst) => (
                <button
                  key={inst.id}
                  type="button"
                  onClick={() => setHourlyCost(inst.illustrativeHourlyRate.toFixed(2))}
                  className="px-2 py-1 font-mono text-[11px] text-ink-secondary border border-border-subtle bg-alabaster hover:border-navy hover:text-navy rounded-[2px] transition-colors"
                >
                  {inst.id.toUpperCase()} (${inst.illustrativeHourlyRate.toFixed(2)})
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between mb-2">
              <label
                htmlFor="gpu-allocation-slider"
                className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted"
              >
                GPU budget allocation
              </label>
              <span className="font-mono text-sm font-medium text-ink tabular-nums">
                {gpuShare}%
              </span>
            </div>
            <input
              id="gpu-allocation-slider"
              type="range"
              min="10"
              max="90"
              step="5"
              value={gpuShare}
              onChange={(e) => setGpuShare(Number(e.target.value))}
              className="w-full accent-[#142b47] cursor-pointer"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-muted">
              <span>10%</span>
              <span>50%</span>
              <span>90%</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 flex flex-col justify-between space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-border-subtle bg-alabaster rounded-[2px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                GPU compute budget
              </p>
              <p className="mt-1.5 font-serif text-[26px] leading-none text-ink tabular-nums">
                {formatUsd(gpuBudget)}
              </p>
            </div>
            <div className="p-4 border border-border-subtle bg-alabaster rounded-[2px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                Estimated instance hours
              </p>
              <p className="mt-1.5 font-serif text-[26px] leading-none text-ink tabular-nums">
                {validRate > 0 ? `${Math.round(estimatedHours).toLocaleString("en-US")}h` : "—"}
              </p>
            </div>
            <div className="p-4 border border-border-subtle bg-paper rounded-[2px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                24-hour continuous usage
              </p>
              <p className="mt-1.5 font-mono text-[17px] font-medium text-ink tabular-nums">
                {validRate > 0 ? `${continuousDays.toFixed(1)} days` : "—"}
              </p>
            </div>
            <div className="p-4 border border-border-subtle bg-paper rounded-[2px]">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                Other infrastructure
              </p>
              <p className="mt-1.5 font-mono text-[17px] font-medium text-ink tabular-nums">
                {formatUsd(otherBudget)}
              </p>
            </div>
          </div>

          <div>
            <div
              className="h-3.5 w-full flex overflow-hidden border border-border rounded-[2px]"
              role="img"
              aria-label={`GPU compute ${gpuShare} percent, other infrastructure ${100 - gpuShare} percent`}
            >
              <div
                className="bg-navy transition-all duration-150"
                style={{ width: `${gpuShare}%` }}
              />
              <div
                className="bg-[#c9d2dc] transition-all duration-150"
                style={{ width: `${100 - gpuShare}%` }}
              />
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 text-[12px] text-ink-secondary">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-navy inline-block rounded-[1px]" aria-hidden="true" />
                GPU compute ({gpuShare}%)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-[#c9d2dc] border border-border inline-block rounded-[1px]" aria-hidden="true" />
                Storage, inference, DB, monitoring ({100 - gpuShare}%)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 sm:px-6 py-3.5 border-t border-border-subtle bg-panel text-[12px] leading-[1.55] text-ink-muted">
        Hourly rates are illustrative and editable. Actual AWS cost varies by region, instance
        availability, EBS/S3 storage, data transfer, Spot vs On-Demand pricing, and tax. AWS credit
        approval is separate from EC2 GPU Service Quota approval.
      </div>
    </div>
  );
}
