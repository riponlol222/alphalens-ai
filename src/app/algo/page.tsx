import type { Metadata } from "next";
import Link from "next/link";
import { ALGO_COST_MODEL, ALGO_KILL_SWITCHES } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { AlgoPipelineDiagram } from "@/components/ProductDiagrams";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Algo Trading",
  description: "Sequential gate blueprint, transaction-cost model, kill-switch rules, and regulatory restrictions for AlphaLens AI Algo.",
};

export default function AlgoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products · Algo Trading"
        title="AlphaLens AI Algo"
        lead="Systematic strategy research, cost-aware walk-forward backtesting, and strictly gated execution controls. Live automated trading remains hard-locked until regulatory approvals are verified."
        status="Regulatory Gate"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }, { label: "Algo Trading" }]}
        meta={[
          { label: "Backtest alpha", value: "March 2027 (target)" },
          { label: "Live execution", value: "Locked (Q3 2027+ gate)" },
          { label: "Validation style", value: "Walk-forward + embargo" },
          { label: "Broker APIs", value: "Disabled pre-launch" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-algo.jpg"
              alt="Monochrome isometric technical drawing of five sequential validation gates on twin parallel rails"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 02 — Sequential validation &amp; risk-gate rail</span>
              <span>Conceptual illustration · Not a live execution log</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Two-Stage Release Boundary
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Every strategy passes five sequential gates — stopping before live capital
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Backtesting and paper-trading simulation operate completely decoupled from brokerage
              credentials. No backtest win rates or equity curves are displayed on this site until
              cost-aware walk-forward runs execute on licensed historical datasets.
            </p>
            <StatusBadge tone="amber">No live capital execution enabled</StatusBadge>
          </div>
        </div>
      </SectionBand>

      {/* Pipeline Schematic */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Five-gate execution &amp; kill-switch architecture
        </h2>
        <AlgoPipelineDiagram />
      </SectionBand>

      {/* Cost Model & Kill Switches */}
      <SectionBand surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[23px] font-normal text-ink mb-2">
              Planned transaction-cost model
            </h2>
            <p className="text-[13.5px] text-ink-muted mb-5">
              Zero-fee mid-price simulations overstate quantitative edges. Every Alpha run must
              deduct the five friction terms below.
            </p>
            <div className="border-t border-border divide-y divide-border-subtle">
              {ALGO_COST_MODEL.map((c) => (
                <div key={c.component} className="py-3.5 space-y-1">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-semibold text-[14px] text-ink">{c.component}</span>
                    <span className="font-mono text-[11px] text-navy">{c.treatment}</span>
                  </div>
                  <p className="text-[13px] text-ink-secondary">{c.purpose}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-serif text-[23px] font-normal text-ink mb-2">
              Pre-trade limits &amp; kill-switches
            </h2>
            <p className="text-[13.5px] text-ink-muted mb-5">
              Automated circuit breakers evaluate simulated and future sandbox order flows before
              state mutation.
            </p>
            <div className="overflow-x-auto border border-border rounded-[2px]">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="bg-alabaster border-b border-border font-mono text-[10.5px] uppercase tracking-[0.05em] text-ink-muted">
                    <th className="py-2.5 px-3.5 font-medium">Trigger</th>
                    <th className="py-2.5 px-3.5 font-medium">Action</th>
                    <th className="py-2.5 px-3.5 font-medium">State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {ALGO_KILL_SWITCHES.map((k) => (
                    <tr key={k.trigger}>
                      <td className="py-3 px-3.5 font-medium text-ink">{k.trigger}</td>
                      <td className="py-3 px-3.5 text-ink-secondary">{k.action}</td>
                      <td className="py-3 px-3.5 font-mono text-[11px] text-ink-muted whitespace-nowrap">
                        {k.threshold}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <p className="mt-10 text-[13.5px] text-ink-muted">
          See <Link href="/compliance" className="editorial-link text-navy">Compliance &amp; Risk Disclosure</Link> for explicit execution restrictions and quantitative model risks.
        </p>
      </SectionBand>
    </>
  );
}
