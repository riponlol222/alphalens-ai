import type { Metadata } from "next";
import Link from "next/link";
import { RISK_FORMULAS, RISK_STRESS_SCENARIOS } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { RiskDecompositionDiagram } from "@/components/ProductDiagrams";

export const metadata: Metadata = {
  title: "Portfolio Risk",
  description: "Structural equilibrium blueprint, mathematical formulations, covariance stress tests, and decomposition pipeline for Portfolio Risk.",
};

const RISK_MODULES = [
  {
    index: "01",
    name: "Volatility-scaled sizing",
    desc: "Allocates notional weights inversely to realized or forecasted volatility so high-variance instruments do not dominate portfolio variance.",
  },
  {
    index: "02",
    name: "Covariance & correlation regimes",
    desc: "Tracks rolling correlation breakdowns during stress periods, flagging diversification collapse relative to calm historical baselines.",
  },
  {
    index: "03",
    name: "Tail-risk diagnostics (VaR / CVaR)",
    desc: "Historical simulation, parametric, and Quant-1 Risk quantile scenarios reporting Expected Shortfall rather than average loss alone.",
  },
  {
    index: "04",
    name: "Drawdown & turnover controls",
    desc: "Evaluates peak-to-trough depth, recovery duration, and rebalancing cost drag across simulated portfolios.",
  },
];

export default function RiskPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products · Portfolio Risk"
        title="Portfolio Risk Engine"
        lead="Risk management precedes alpha claims. Quant-1 Risk is specified to model portfolio variance, correlation regimes, and tail drawdowns across simulated holdings."
        status="Planned"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }, { label: "Portfolio Risk" }]}
        meta={[
          { label: "Baseline benchmark", value: "EWMA (λ = 0.94)" },
          { label: "Tail metric", value: "VaR₉₅ / CVaR₉₅" },
          { label: "Sizing rule", value: "Inverse-vol + cap" },
          { label: "Output type", value: "Analytical diagnostics" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-risk.jpg"
              alt="Monochrome isometric technical drawing of a balanced structural lattice truss over contour lines"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 04 — Covariance lattice &amp; equilibrium blueprint</span>
              <span>Conceptual illustration · Not a live risk report</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Core Risk Philosophy
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Volatility-sized, not capital-sized
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Equal capital allocations hide asymmetric downside exposure when asset volatilities
              diverge or correlations spike toward one. The risk engine pairs classic econometric
              estimators with regime-conditioned stress replays.
            </p>
            <Link href="/api-docs" className="inline-block text-[13.5px] font-medium editorial-link text-ink">
              Inspect draft /v1/risk/portfolio schema →
            </Link>
          </div>
        </div>
      </SectionBand>

      {/* Decomposition Diagram */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Portfolio variance decomposition pipeline
        </h2>
        <RiskDecompositionDiagram />
      </SectionBand>

      {/* Formulas & Modules */}
      <SectionBand surface="paper">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Reference mathematical formulations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {RISK_FORMULAS.map((f) => (
            <div key={f.id} className="p-5 sm:p-6 border-r border-b border-border bg-paper space-y-2.5">
              <h3 className="text-[15px] font-semibold text-ink">{f.name}</h3>
              <code className="block px-3 py-2.5 bg-alabaster border border-border-subtle font-mono text-[12.5px] text-navy overflow-x-auto">
                {f.expression}
              </code>
              <p className="text-[13px] leading-[1.55] text-ink-secondary">{f.note}</p>
            </div>
          ))}
        </div>

        <h2 className="font-serif text-[24px] font-normal text-ink mt-12 mb-6">
          Core risk modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {RISK_MODULES.map((mod) => (
            <div key={mod.index} className="p-6 border-r border-b border-border bg-paper">
              <span className="font-mono text-[11px] text-ink-muted">{mod.index}</span>
              <h3 className="mt-3 text-[16.5px] font-semibold text-ink">{mod.name}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-ink-secondary">{mod.desc}</p>
            </div>
          ))}
        </div>
      </SectionBand>

      {/* Stress Scenarios */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-5">
          Planned stress-test scenarios
        </h2>
        <div className="overflow-x-auto border border-border bg-paper rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-panel/60 border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Scenario</th>
                <th className="py-2.5 px-4 font-medium">Method</th>
                <th className="py-2.5 px-4 font-medium">Diagnostic output</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {RISK_STRESS_SCENARIOS.map((s) => (
                <tr key={s.scenario}>
                  <td className="py-3 px-4 font-semibold text-ink">{s.scenario}</td>
                  <td className="py-3 px-4 font-mono text-[12px] text-ink-muted whitespace-nowrap">
                    {s.type}
                  </td>
                  <td className="py-3 px-4 text-ink-secondary">{s.output}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 p-5 border border-border bg-paper rounded-[2px] text-[13.5px] text-ink-secondary leading-[1.65] max-w-[78ch]">
          <strong className="text-ink">Model limitation:</strong> Risk models calibrated on
          historical distributions can underestimate unprecedented liquidity shocks and structural
          breaks. Stress-test outputs are analytical diagnostics, not capital-preservation
          guarantees. Inspect{" "}
          <Link href="/models/quant-1-nano" className="editorial-link text-navy">
            Quant-1 Nano
          </Link>{" "}
          and{" "}
          <Link href="/compliance" className="editorial-link text-navy">
            Compliance &amp; Risk Disclosure
          </Link>
          .
        </div>
      </SectionBand>
    </>
  );
}
