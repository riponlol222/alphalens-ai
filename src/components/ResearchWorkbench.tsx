"use client";

import { useState } from "react";
import Link from "next/link";
import { MODEL_REGISTRY } from "@/data/models";
import verifiedRuns from "@/data/verifiedRuns.json";
import { StatusBadge } from "./StatusBadge";

type TabId = "runs" | "metrics" | "evaluation" | "registry";

const RUN_COLORS = [
  "#142b47",
  "#1d5740",
  "#734b12",
  "#475569",
  "#3d6073",
  "#6b4c3b",
];

const PENDING_CHARTS = [
  { key: "training/loss", yLabel: "Loss", xLabel: "Step", note: "Awaiting first MLflow training run" },
  { key: "validation/pinball_loss", yLabel: "CRPS / Pinball", xLabel: "Epoch", note: "Awaiting out-of-sample split run" },
  { key: "system/gpu_utilization", yLabel: "GPU %", xLabel: "Time", note: "Pending EC2 G5 / G6e allocation" },
  { key: "eval/calibration_ece", yLabel: "ECE", xLabel: "Bucket", note: "Pending holdout evaluation" },
];

function LineMetricChart({
  title,
  yLabel,
  series,
  decimals = 4,
  startEpoch = 1,
}: {
  title: string;
  yLabel: string;
  series: { name: string; color: string; values: number[] }[];
  decimals?: number;
  startEpoch?: number;
}) {
  const width = 440;
  const height = 165;
  const padL = 48;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allVals = series.flatMap((s) => s.values);
  if (allVals.length === 0) {
    return (
      <div className="border border-border-subtle bg-paper rounded-[2px] p-4">
        <span className="font-mono text-[12px] font-medium text-ink">{title}</span>
        <div className="mt-3 h-36 border-l border-b border-border bg-alabaster/40 flex items-center justify-center">
          <span className="font-mono text-[11px] text-ink-muted">Select at least one run</span>
        </div>
      </div>
    );
  }

  const rawMin = Math.min(...allVals);
  const rawMax = Math.max(...allVals);
  const span = rawMax - rawMin || 1e-6;
  const yMin = Math.max(0, rawMin - span * 0.08);
  const yMax = rawMax + span * 0.08;
  const ySpan = yMax - yMin || 1e-6;

  const maxLen = Math.max(...series.map((s) => s.values.length), 2);
  const toX = (i: number) => padL + (i / (maxLen - 1)) * plotW;
  const toY = (v: number) => padT + plotH - ((v - yMin) / ySpan) * plotH;

  const yTicks = [0, 0.5, 1].map((t) => yMin + t * ySpan);
  const xTicks = [0, Math.floor((maxLen - 1) / 2), maxLen - 1];

  return (
    <div className="border border-border-subtle bg-paper rounded-[2px] p-4">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-mono text-[12px] font-medium text-ink">{title}</span>
        <span className="font-mono text-[10px] uppercase text-forest">Real MLflow data</span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label={`${title} across selected training runs`}
      >
        {yTicks.map((tv) => {
          const y = toY(tv);
          return (
            <g key={tv}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#e6e8ec" strokeWidth="1" />
              <text
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                fontFamily="monospace"
                fontSize="9.5"
                fill="#5a6575"
              >
                {tv < 0.002 && tv > 0 ? tv.toExponential(1) : tv.toFixed(decimals)}
              </text>
            </g>
          );
        })}
        <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke="#b6bec8" strokeWidth="1" />
        <line x1={padL} y1={height - padB} x2={width - padR} y2={height - padB} stroke="#b6bec8" strokeWidth="1" />

        {series.map((s) => {
          const pts = s.values.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
          return (
            <polyline
              key={s.name}
              fill="none"
              stroke={s.color}
              strokeWidth="1.6"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={pts}
            />
          );
        })}

        {xTicks.map((idx) => (
          <text
            key={idx}
            x={toX(idx)}
            y={height - 10}
            textAnchor="middle"
            fontFamily="monospace"
            fontSize="9.5"
            fill="#5a6575"
          >
            {idx + startEpoch}
          </text>
        ))}
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-muted">
        <span>Y: {yLabel}</span>
        <span>X: Epoch ({startEpoch}–{startEpoch + maxLen - 1})</span>
      </div>
    </div>
  );
}

function BaselineComparisonChart({
  runs,
  ewmaRmse,
}: {
  runs: { run_name: string; color: string; rmse: number }[];
  ewmaRmse: number;
}) {
  const maxVal = Math.max(ewmaRmse, ...runs.map((r) => r.rmse)) * 1.1;

  return (
    <div className="border border-border-subtle bg-paper rounded-[2px] p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[12px] font-medium text-ink">
          test/median_rmse vs EWMA baseline
        </span>
        <span className="font-mono text-[10px] uppercase text-forest">Lower is better</span>
      </div>

      <div className="space-y-2.5">
        <div className="space-y-1">
          <div className="flex justify-between font-mono text-[10.5px]">
            <span className="text-amber font-medium">EWMA (λ = 0.94) benchmark</span>
            <span className="text-amber tabular-nums">{ewmaRmse.toFixed(5)}</span>
          </div>
          <div className="h-3 bg-alabaster border border-border-subtle rounded-[1px]">
            <div
              className="h-full bg-[#c9a15d]"
              style={{ width: `${(ewmaRmse / maxVal) * 100}%` }}
            />
          </div>
        </div>

        {runs.map((r) => (
          <div key={r.run_name} className="space-y-1">
            <div className="flex justify-between font-mono text-[10.5px]">
              <span className="text-ink-secondary truncate pr-2">{r.run_name}</span>
              <span className="text-ink tabular-nums">{r.rmse.toFixed(5)}</span>
            </div>
            <div className="h-2.5 bg-alabaster border border-border-subtle rounded-[1px]">
              <div
                className="h-full"
                style={{ width: `${(r.rmse / maxVal) * 100}%`, backgroundColor: r.color }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-[10px] text-ink-muted">
        Holdout test window: {verifiedRuns.dataset.splits.test[0]} → {verifiedRuns.dataset.splits.test[1]} ({verifiedRuns.dataset.splits.counts.test} sessions)
      </p>
    </div>
  );
}

export function ResearchWorkbench() {
  const [selectedSlug, setSelectedSlug] = useState<string>(MODEL_REGISTRY[0].slug);
  const [tab, setTab] = useState<TabId>("metrics");
  const [zoomLateEpochs, setZoomLateEpochs] = useState<boolean>(false);
  const [enabledRunIds, setEnabledRunIds] = useState<string[]>(
    verifiedRuns.runs.map((r) => r.run_id)
  );

  const activeModel = MODEL_REGISTRY.find((m) => m.slug === selectedSlug) ?? MODEL_REGISTRY[0];
  const hasRealRuns = activeModel.slug === "quant-1-nano";

  const activeRuns = verifiedRuns.runs
    .map((r, i) => ({ ...r, color: RUN_COLORS[i % RUN_COLORS.length] }))
    .filter((r) => enabledRunIds.includes(r.run_id));

  const sliceStart = zoomLateEpochs ? 4 : 0;

  const bestRmse = Math.min(...verifiedRuns.runs.map((r) => r.metrics.test_median_rmse));

  function toggleRun(id: string) {
    setEnabledRunIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="border border-border bg-paper rounded-[2px] overflow-hidden">
      <div className="px-4 sm:px-5 py-3 bg-alabaster border-b border-border flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <span className="font-mono text-[12px] font-medium text-ink">
            AlphaLens AI Research Lab
          </span>
          <span className="h-3.5 w-px bg-border hidden sm:inline-block" aria-hidden="true" />
          <span className="font-mono text-[11px] text-ink-muted">
            mlflow {verifiedRuns.environment.mlflow_version} / {verifiedRuns.experiment_name}
          </span>
        </div>
        <StatusBadge tone={hasRealRuns ? "forest" : "neutral"}>
          {hasRealRuns ? `${verifiedRuns.runs.length} local runs logged` : "Planning stage · 0 logged runs"}
        </StatusBadge>
      </div>

      {/* Honest provenance banner */}
      <div className="px-4 sm:px-5 py-2.5 bg-amber-soft/70 border-b border-[#e3d1b2] text-[12px] leading-[1.55] text-ink-secondary">
        <strong className="text-amber font-semibold">Prototype provenance:</strong>{" "}
        {verifiedRuns.disclaimer}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-border divide-y sm:divide-y-0 sm:divide-x divide-border-subtle bg-paper">
        <div className="p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
            Training experiments
          </p>
          <p className="mt-1 text-[13.5px] font-medium text-ink">
            {hasRealRuns ? `${verifiedRuns.runs.length} local runs` : "Not yet reported"}
          </p>
        </div>
        <div className="p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
            Compute hardware
          </p>
          <p className="mt-1 text-[13.5px] font-medium text-ink">
            {hasRealRuns ? "RTX 3070 (pre-AWS)" : "Pending EC2 quota"}
          </p>
        </div>
        <div className="p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
            Dataset source
          </p>
          <p className="mt-1 text-[13.5px] font-medium text-ink">
            {hasRealRuns ? `${verifiedRuns.dataset.symbol} · ${verifiedRuns.dataset.usable_rows.toLocaleString("en-US")} rows` : "Pending licensing"}
          </p>
        </div>
        <div className="p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
            Holdout vol RMSE
          </p>
          <p className="mt-1 text-[13.5px] font-medium text-ink tabular-nums">
            {hasRealRuns
              ? `${bestRmse.toFixed(4)} vs ${verifiedRuns.ewma_baseline.test_rmse.toFixed(4)} EWMA`
              : "Pending testing"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-border bg-alabaster/60">
          <div className="px-4 py-2.5 border-b border-border-subtle">
            <p className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted">
              Experiments
            </p>
          </div>
          <ul role="list" className="divide-y divide-border-subtle">
            {MODEL_REGISTRY.map((model) => {
              const selected = model.slug === activeModel.slug;
              const count = model.slug === "quant-1-nano" ? verifiedRuns.runs.length : 0;
              return (
                <li key={model.slug}>
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(model.slug)}
                    className={`w-full text-left px-4 py-3 transition-colors border-l-2 ${
                      selected
                        ? "bg-paper border-l-navy"
                        : "border-l-transparent hover:bg-paper/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[13.5px] font-medium ${selected ? "text-navy" : "text-ink"}`}>
                        {model.name}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted tabular-nums">
                        {model.parameterCount}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                      {count} runs {count > 0 ? "· Local prototype" : `· Target ${model.targetRelease}`}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>

          {hasRealRuns && (
            <div className="border-t border-border">
              <div className="px-4 py-2.5 border-b border-border-subtle bg-panel/50">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.07em] text-ink-muted">
                  Toggle Runs ({enabledRunIds.length}/{verifiedRuns.runs.length})
                </p>
              </div>
              <ul className="divide-y divide-border-subtle">
                {verifiedRuns.runs.map((run, idx) => {
                  const color = RUN_COLORS[idx % RUN_COLORS.length];
                  const checked = enabledRunIds.includes(run.run_id);
                  return (
                    <li key={run.run_id}>
                      <label className="flex items-center gap-2.5 px-4 py-2 cursor-pointer hover:bg-paper/70 text-[11.5px]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRun(run.run_id)}
                          className="accent-[#142b47]"
                        />
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: color }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-ink-secondary truncate">
                          {run.run_name}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>

        <div className="lg:col-span-9 flex flex-col">
          <div className="px-4 sm:px-5 pt-4 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-[16px] font-semibold text-ink">
                {hasRealRuns
                  ? `${activeModel.name} — Local Baseline (${verifiedRuns.environment.model_class}, ${verifiedRuns.environment.parameter_count.toLocaleString("en-US")} params)`
                  : activeModel.name}
              </h3>
              <p className="text-[12.5px] text-ink-muted">
                {hasRealRuns
                  ? `Next-5-session realized volatility quantiles (p10/p50/p90) · PyTorch ${verifiedRuns.environment.pytorch_version}`
                  : `${activeModel.trainingMethod} · ${activeModel.computeTarget}`}
              </p>
            </div>
            <Link
              href={`/models/${activeModel.slug}`}
              className="font-mono text-[11.5px] text-navy editorial-link"
            >
              Open model card →
            </Link>
          </div>

          <div
            role="tablist"
            aria-label="Experiment views"
            className="px-4 sm:px-5 flex gap-1 border-b border-border bg-paper overflow-x-auto"
          >
            {(
              [
                { id: "runs", label: "Runs" },
                { id: "metrics", label: "Metrics" },
                { id: "evaluation", label: "Evaluation" },
                { id: "registry", label: "Parameters" },
              ] as { id: TabId; label: string }[]
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`px-3 py-2.5 text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? "border-navy text-navy"
                      : "border-transparent text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 sm:p-5 bg-paper flex-1">
            {tab === "runs" && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[12.5px]">
                  <thead>
                    <tr className="border-b border-border font-mono text-[10.5px] uppercase tracking-[0.05em] text-ink-muted">
                      <th className="py-2 pr-3 font-medium">Run ID</th>
                      <th className="py-2 pr-3 font-medium">Run Name</th>
                      <th className="py-2 pr-3 font-medium text-right">Val Loss</th>
                      <th className="py-2 pr-3 font-medium text-right">Test Pinball</th>
                      <th className="py-2 pr-3 font-medium text-right">Test RMSE</th>
                      <th className="py-2 pr-3 font-medium text-right">Cov 80%</th>
                      <th className="py-2 font-medium text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {hasRealRuns ? (
                      verifiedRuns.runs.map((run, idx) => (
                        <tr key={run.run_id} className="hover:bg-alabaster/60">
                          <td className="py-2.5 pr-3 font-mono text-navy whitespace-nowrap">
                            {run.run_id}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-ink whitespace-nowrap">
                            <span
                              className="inline-block h-2 w-2 rounded-full mr-2"
                              style={{ backgroundColor: RUN_COLORS[idx % RUN_COLORS.length] }}
                              aria-hidden="true"
                            />
                            {run.run_name}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-right tabular-nums">
                            {run.metrics.final_val_loss.toFixed(5)}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-right tabular-nums">
                            {run.metrics.test_pinball_loss.toFixed(5)}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-right tabular-nums font-medium text-ink">
                            {run.metrics.test_median_rmse.toFixed(5)}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-right tabular-nums text-ink-secondary">
                            {(run.metrics.coverage_80pct * 100).toFixed(1)}%
                          </td>
                          <td className="py-2.5 font-mono text-right tabular-nums text-ink-muted">
                            {run.duration_seconds.toFixed(1)}s
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="border-b border-border-subtle">
                        <td colSpan={7} className="py-10 text-center">
                          <p className="text-[13.5px] font-medium text-ink">
                            No training runs logged for {activeModel.name}
                          </p>
                          <p className="mt-1 text-[12.5px] text-ink-muted max-w-[56ch] mx-auto">
                            This slot displays verified MLflow records once dataset licensing is
                            completed and AWS EC2 GPU quotas are allocated. No simulated curves are shown.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {tab === "metrics" && (
              hasRealRuns ? (
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[11px] text-ink-muted">
                      Showing real epochs {sliceStart + 1}–{verifiedRuns.environment.epochs} across {activeRuns.length} selected run(s)
                    </p>
                    <div className="flex gap-1.5" role="group" aria-label="Chart epoch window">
                      <button
                        type="button"
                        aria-pressed={!zoomLateEpochs}
                        onClick={() => setZoomLateEpochs(false)}
                        className={`px-2.5 py-1 font-mono text-[10.5px] border rounded-[2px] transition-colors ${
                          !zoomLateEpochs
                            ? "bg-navy text-paper border-navy"
                            : "bg-paper text-ink-secondary border-border hover:border-navy"
                        }`}
                      >
                        Full (1–35)
                      </button>
                      <button
                        type="button"
                        aria-pressed={zoomLateEpochs}
                        onClick={() => setZoomLateEpochs(true)}
                        className={`px-2.5 py-1 font-mono text-[10.5px] border rounded-[2px] transition-colors ${
                          zoomLateEpochs
                            ? "bg-navy text-paper border-navy"
                            : "bg-paper text-ink-secondary border-border hover:border-navy"
                        }`}
                      >
                        Zoom (5–35)
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <LineMetricChart
                      title="training/loss"
                      yLabel="Pinball loss"
                      startEpoch={sliceStart + 1}
                      series={activeRuns.map((r) => ({
                        name: r.run_name,
                        color: r.color,
                        values: r.curves.train_loss.slice(sliceStart),
                      }))}
                    />
                    <LineMetricChart
                      title="validation/pinball_loss"
                      yLabel="Out-of-sample loss"
                      startEpoch={sliceStart + 1}
                      series={activeRuns.map((r) => ({
                        name: r.run_name,
                        color: r.color,
                        values: r.curves.val_loss.slice(sliceStart),
                      }))}
                    />
                    <LineMetricChart
                      title="training/lr"
                      yLabel="Learning rate"
                      decimals={5}
                      startEpoch={sliceStart + 1}
                      series={activeRuns.map((r) => ({
                        name: r.run_name,
                        color: r.color,
                        values: r.curves.lr.slice(sliceStart),
                      }))}
                    />
                    <BaselineComparisonChart
                      ewmaRmse={verifiedRuns.ewma_baseline.test_rmse}
                      runs={activeRuns.map((r) => ({
                        run_name: r.run_name,
                        color: r.color,
                        rmse: r.metrics.test_median_rmse,
                      }))}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PENDING_CHARTS.map((chart) => (
                    <div
                      key={chart.key}
                      className="border border-border-subtle bg-paper rounded-[2px] p-4"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[12px] font-medium text-ink">
                          {chart.key}
                        </span>
                        <span className="font-mono text-[10px] uppercase text-ink-muted">
                          Pending
                        </span>
                      </div>
                      <div className="relative h-36 border-l border-b border-border bg-alabaster/40 flex items-center justify-center px-4 text-center">
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-45"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, #e6e8ec 1px, transparent 1px), linear-gradient(to bottom, #e6e8ec 1px, transparent 1px)",
                            backgroundSize: "32px 28px",
                          }}
                        />
                        <span className="relative font-mono text-[11px] text-ink-muted bg-paper/90 border border-border-subtle px-2.5 py-1">
                          {chart.note}
                        </span>
                      </div>
                      <div className="mt-2 flex justify-between font-mono text-[10px] text-ink-muted">
                        <span>Y: {chart.yLabel}</span>
                        <span>X: {chart.xLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}

            {tab === "evaluation" && (
              hasRealRuns ? (
                <div className="space-y-4">
                  <div className="overflow-x-auto border border-border-subtle rounded-[2px]">
                    <table className="w-full text-left border-collapse text-[13px]">
                      <thead>
                        <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                          <th className="py-2 px-3.5 font-medium">Finding</th>
                          <th className="py-2 px-3.5 font-medium">Measured Value</th>
                          <th className="py-2 px-3.5 font-medium">Baseline</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle">
                        <tr>
                          <td className="py-3 px-3.5 font-medium text-ink">Best validation-selected run</td>
                          <td className="py-3 px-3.5 font-mono text-navy">bs-32-lr-1e-04-wd-1e-05</td>
                          <td className="py-3 px-3.5 font-mono text-ink-muted">val loss 0.01321</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3.5 font-medium text-ink">Holdout volatility RMSE</td>
                          <td className="py-3 px-3.5 font-mono text-forest tabular-nums">0.05299 (-13.3%)</td>
                          <td className="py-3 px-3.5 font-mono text-ink-muted tabular-nums">0.06112 (EWMA λ=0.94)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3.5 font-medium text-ink">Nominal 80% band empirical coverage</td>
                          <td className="py-3 px-3.5 font-mono text-amber tabular-nums">65.2%–74.0%</td>
                          <td className="py-3 px-3.5 font-mono text-ink-muted">80.0% target (under-covered)</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3.5 font-medium text-ink">Unstable LR run preserved honestly</td>
                          <td className="py-3 px-3.5 font-mono text-ink-secondary">bs-32-lr-1e-03-wd-1e-05</td>
                          <td className="py-3 px-3.5 font-mono text-ink-muted">val 0.0157 / cov 65.2%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[12.5px] leading-[1.6] text-ink-secondary">
                    <strong className="text-ink">Key limitation discovered:</strong> Although the
                    compact prototype lowers volatility RMSE relative to EWMA on the 2024–2026
                    holdout split, empirical p10–p90 interval coverage (73.0% for the val-selected
                    run) sits below the nominal 80% target — indicating conformal recalibration is
                    required before production analytics use.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                        <th className="py-2 pr-4 font-medium">Metric</th>
                        <th className="py-2 pr-4 font-medium">Comparison Baseline</th>
                        <th className="py-2 font-medium">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {activeModel.evaluationPlan.map((row) => (
                        <tr key={row.metric}>
                          <td className="py-3 pr-4 text-ink font-medium">{row.metric}</td>
                          <td className="py-3 pr-4 text-ink-secondary">{row.baseline}</td>
                          <td className="py-3 font-mono text-[12px] text-ink-muted">{row.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            )}

            {tab === "registry" && (
              hasRealRuns ? (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div className="p-3.5 border border-border-subtle bg-alabaster/50">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Dataset SHA-256</dt>
                    <dd className="mt-1 font-mono text-[11px] text-ink break-all">
                      {verifiedRuns.dataset.sha256}
                    </dd>
                  </div>
                  <div className="p-3.5 border border-border-subtle bg-alabaster/50">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Reproduce command</dt>
                    <dd className="mt-1 space-y-1">
                      <span className="block font-mono text-[12px] text-navy">
                        python ml/train_baseline.py
                      </span>
                      <a
                        href="https://github.com/riponlol222/alphalens-ai/tree/main/ml"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block font-mono text-[11px] text-ink-secondary editorial-link"
                      >
                        View source on GitHub →
                      </a>
                    </dd>
                  </div>
                  <div className="p-3.5 border border-border-subtle bg-paper">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Train / Val / Test (Embargo 5d)</dt>
                    <dd className="mt-1 font-mono text-[11.5px] text-ink-secondary space-y-1">
                      <div>Train: {verifiedRuns.dataset.splits.train[0]} → {verifiedRuns.dataset.splits.train[1]} ({verifiedRuns.dataset.splits.counts.train})</div>
                      <div>Val: {verifiedRuns.dataset.splits.validation[0]} → {verifiedRuns.dataset.splits.validation[1]} ({verifiedRuns.dataset.splits.counts.validation})</div>
                      <div>Test: {verifiedRuns.dataset.splits.test[0]} → {verifiedRuns.dataset.splits.test[1]} ({verifiedRuns.dataset.splits.counts.test})</div>
                    </dd>
                  </div>
                  <div className="p-3.5 border border-border-subtle bg-paper">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Environment</dt>
                    <dd className="mt-1 font-mono text-[11.5px] text-ink-secondary space-y-1">
                      <div>Hardware: {verifiedRuns.environment.hardware}</div>
                      <div>PyTorch: {verifiedRuns.environment.pytorch_version} · Seed: {verifiedRuns.environment.seed}</div>
                      <div>MLflow: {verifiedRuns.environment.mlflow_version} · Store: ml/mlflow.db</div>
                    </dd>
                  </div>
                </dl>
              ) : (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
                  <div className="p-3.5 border border-border-subtle bg-alabaster/50">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Parameters</dt>
                    <dd className="mt-1 font-mono text-ink">{activeModel.parameterCount}</dd>
                  </div>
                  <div className="p-3.5 border border-border-subtle bg-alabaster/50">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Method</dt>
                    <dd className="mt-1 text-ink">{activeModel.trainingMethod}</dd>
                  </div>
                  <div className="p-3.5 border border-border-subtle bg-alabaster/50">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Compute target</dt>
                    <dd className="mt-1 text-ink">{activeModel.computeTarget}</dd>
                  </div>
                  <div className="p-3.5 border border-border-subtle bg-alabaster/50">
                    <dt className="font-mono text-[11px] uppercase text-ink-muted">Target release</dt>
                    <dd className="mt-1 text-ink">{activeModel.targetRelease}</dd>
                  </div>
                </dl>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
