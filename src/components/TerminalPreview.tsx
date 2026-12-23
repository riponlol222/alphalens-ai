"use client";

import { useState } from "react";
import { StatusBadge } from "./StatusBadge";

type PanelTab = "forecast" | "citations" | "risk" | "ticket";

const TABS: { id: PanelTab; label: string }[] = [
  { id: "forecast", label: "Forecast Spec" },
  { id: "citations", label: "Filing Citations" },
  { id: "risk", label: "Risk Exposure" },
  { id: "ticket", label: "Paper Ticket" },
];

export function TerminalPreview() {
  const [activeTab, setActiveTab] = useState<PanelTab>("forecast");

  return (
    <div className="border border-border bg-paper rounded-[2px] overflow-hidden">
      <div className="px-4 py-2.5 bg-alabaster border-b border-border flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 font-mono text-[11.5px] text-ink">
          <span className="font-semibold">AlphaLens AI Terminal</span>
          <span className="text-border">|</span>
          <span className="text-ink-muted">Interactive Layout Specification · v0.2</span>
        </div>
        <StatusBadge tone="neutral">Pre-launch · No live feed</StatusBadge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border">
        <div className="lg:col-span-3 p-4 space-y-3 bg-alabaster/40">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-muted">
            Watchlist (Schema)
          </p>
          <div className="divide-y divide-border-subtle border border-border-subtle bg-paper">
            {[
              { slot: "EQUITY_SLOT_01", tag: "OHLCV" },
              { slot: "INDEX_SLOT_02", tag: "Vol" },
              { slot: "MACRO_SLOT_03", tag: "Regime" },
              { slot: "RATES_SLOT_04", tag: "Curve" },
            ].map((item) => (
              <div key={item.slot} className="px-3 py-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[11.5px] text-ink-secondary">{item.slot}</span>
                <span className="font-mono text-[10px] text-ink-muted border border-border-subtle px-1.5 py-0.5 bg-alabaster">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[11.5px] text-ink-muted leading-[1.5]">
            Market data vendor licensing is pending verification. No simulated live prices or
            fake P&amp;L numbers are displayed.
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col">
          <div
            role="tablist"
            aria-label="Terminal workspace specification tabs"
            className="px-4 flex gap-1 border-b border-border bg-paper overflow-x-auto"
          >
            {TABS.map((t) => {
              const selected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-3 py-2.5 text-[12.5px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                    selected
                      ? "border-navy text-navy"
                      : "border-transparent text-ink-muted hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 flex-1 flex flex-col justify-between min-h-[270px]">
            {activeTab === "forecast" && (
              <>
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
                  <span className="font-mono text-[11.5px] text-ink">
                    Quant-1 Forecast · Distribution Envelope
                  </span>
                  <span className="font-mono text-[10.5px] text-ink-muted">
                    1D / 5D / 20D Horizon
                  </span>
                </div>
                <div className="my-4 flex-1 min-h-[150px] border border-dashed border-border bg-alabaster/40 flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-[13.5px] font-medium text-ink">
                    No active forecast series loaded
                  </p>
                  <p className="mt-1 text-[12px] text-ink-muted max-w-[44ch]">
                    Probabilistic p10 / p50 / p90 quantile bands and GARCH/EWMA baseline deltas
                    populate here after Quant-1 Nano completes initial evaluation.
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-3 border-t border-border-subtle font-mono text-[11px]">
                  <div>
                    <span className="block text-ink-muted">p10 / p50 / p90</span>
                    <span className="text-ink">Pending</span>
                  </div>
                  <div>
                    <span className="block text-ink-muted">Realized vol</span>
                    <span className="text-ink">Pending</span>
                  </div>
                  <div>
                    <span className="block text-ink-muted">Baseline delta</span>
                    <span className="text-ink">Pending</span>
                  </div>
                </div>
              </>
            )}

            {activeTab === "citations" && (
              <div className="space-y-3">
                <p className="font-mono text-[11.5px] text-ink pb-2 border-b border-border-subtle">
                  Quant-1 Base / Pro · Citation-Linked Document Schema
                </p>
                <pre className="p-3.5 bg-alabaster border border-border-subtle font-mono text-[11.5px] leading-[1.6] text-ink-secondary overflow-x-auto">
{`{
  "query_status": "awaiting_model_deployment",
  "answer": null,
  "citations": [
    {
      "document_id": "<licensed_filing_sha256>",
      "accepted_at": "YYYY-MM-DDTHH:MM:SSZ",
      "page_offset": null
    }
  ],
  "abstention_triggered": true
}`}
                </pre>
                <p className="text-[12px] text-ink-muted">
                  Deterministic Python arithmetic computes ratios; the LLM summarizes cited source
                  text only.
                </p>
              </div>
            )}

            {activeTab === "risk" && (
              <div className="space-y-3">
                <p className="font-mono text-[11.5px] text-ink pb-2 border-b border-border-subtle">
                  Quant-1 Risk · Exposure &amp; Tail-Risk Slot Matrix
                </p>
                <div className="grid grid-cols-2 gap-3 text-[12.5px]">
                  {[
                    { k: "Portfolio σ (annualized)", v: "Pending holdings" },
                    { k: "VaR₉₅ (1-day historical)", v: "Pending holdings" },
                    { k: "CVaR₉₅ (Expected Shortfall)", v: "Pending holdings" },
                    { k: "Max correlation regime", v: "Pending covariance" },
                  ].map((row) => (
                    <div key={row.k} className="p-3 border border-border-subtle bg-alabaster/50">
                      <span className="block font-mono text-[10.5px] text-ink-muted">{row.k}</span>
                      <span className="mt-1 block font-medium text-ink">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "ticket" && (
              <div className="space-y-3">
                <p className="font-mono text-[11.5px] text-ink pb-2 border-b border-border-subtle">
                  Simulation Order Ledger · Execution Contract
                </p>
                <dl className="divide-y divide-border-subtle border border-border-subtle text-[12.5px]">
                  {[
                    ["Execution mode", "Paper simulation only"],
                    ["Slippage assumption", "Half-spread + impact formula"],
                    ["Broker connectivity", "Disabled (pre-launch)"],
                    ["Regulatory lock", "Mandatory approval before live capital"],
                  ].map(([k, v]) => (
                    <div key={k} className="px-3.5 py-2.5 flex justify-between gap-4">
                      <dt className="text-ink-muted">{k}</dt>
                      <dd className="font-mono text-ink text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-3 p-4 space-y-4 bg-alabaster/40">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-muted mb-2">
              Paper Simulation Ticket
            </p>
            <div className="border border-border-subtle bg-paper p-3 space-y-2.5 text-[12px]">
              <div className="flex justify-between">
                <span className="text-ink-muted">Mode</span>
                <span className="font-mono text-forest">Simulated only</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Broker link</span>
                <span className="font-mono text-ink-secondary">Disabled</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Live orders</span>
                <span className="font-mono text-amber">Regulatory gate</span>
              </div>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-muted mb-2">
              Pre-Trade Controls
            </p>
            <p className="text-[12px] text-ink-muted leading-[1.55]">
              Position sizing limits, tax/slippage assumptions, and correlation caps execute prior
              to every simulated fill.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
