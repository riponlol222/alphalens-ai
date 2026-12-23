import type { Metadata } from "next";
import Link from "next/link";
import { TERMINAL_SPEC_ROWS, TERMINAL_WORKFLOW } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { TerminalPreview } from "@/components/TerminalPreview";
import { TerminalFlowDiagram } from "@/components/ProductDiagrams";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Trading Terminal",
  description: "Detailed technical specification, architectural plate, data-flow diagram, and interactive layout blueprint for AlphaLens AI Terminal.",
};

export default function TerminalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products · Terminal"
        title="AlphaLens AI Terminal"
        lead="Unified quantitative analysis and paper-simulation workspace designed to surface probabilistic forecasts, citation-linked filing summaries, and portfolio risk readouts in one calm interface."
        status="Planned · Alpha March 2027"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }, { label: "Trading Terminal" }]}
        meta={[
          { label: "Target alpha", value: "March 2027" },
          { label: "Primary models", value: "Quant-1 Nano / Base" },
          { label: "Execution mode", value: "Paper simulation" },
          { label: "Frontend stack", value: "Next.js + TypeScript" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-terminal.jpg"
              alt="Monochrome isometric technical drawing of layered analytical console planes"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 01 — Multi-plane workspace blueprint</span>
              <span>Conceptual illustration · Not a live UI capture</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Design Evidence · Pre-launch
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Layered separation between raw feeds, model envelopes, and human verification
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Rather than merging noisy ticker flashes with opaque AI chat answers, the Terminal
              separates point-in-time historical series, probabilistic forecast bands, and
              source-cited filings into dedicated planes. No live screenshots exist yet because
              vendor data feeds and Quant-1 weights remain pre-launch.
            </p>
            <div className="pt-2 flex flex-wrap gap-5 text-[13.5px] font-medium">
              <a href="#interactive-preview" className="editorial-link text-ink">
                Inspect layout spec ↓
              </a>
              <Link href="/models/quant-1-nano" className="editorial-link text-ink">
                Quant-1 Nano card →
              </Link>
            </div>
          </div>
        </div>
      </SectionBand>

      {/* Interactive Specification Preview */}
      <SectionBand surface="alabaster" id="interactive-preview">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Workspace Blueprint
            </p>
            <h2 className="mt-1.5 font-serif text-[24px] font-normal text-ink">
              Interactive layout &amp; JSON contract preview
            </h2>
          </div>
          <p className="text-[12.5px] text-ink-muted">
            Switch tabs below to inspect planned Forecast, Citation, Risk, and Paper Ticket panels.
          </p>
        </div>
        <TerminalPreview />
      </SectionBand>

      {/* Signal Flow Diagram & Module Spec Table */}
      <SectionBand surface="paper">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Data-to-viewport signal flow
        </h2>
        <TerminalFlowDiagram />

        <h2 className="font-serif text-[24px] font-normal text-ink mt-12 mb-5">
          Module technical specification
        </h2>
        <div className="overflow-x-auto border border-border rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Module</th>
                <th className="py-2.5 px-4 font-medium">Inputs</th>
                <th className="py-2.5 px-4 font-medium">Outputs</th>
                <th className="py-2.5 px-4 font-medium">Model / Layer</th>
                <th className="py-2.5 px-4 font-medium">Target Latency</th>
                <th className="py-2.5 px-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {TERMINAL_SPEC_ROWS.map((row) => (
                <tr key={row.module}>
                  <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                    {row.module}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary">{row.inputs}</td>
                  <td className="py-3.5 px-4 text-ink-secondary">{row.outputs}</td>
                  <td className="py-3.5 px-4 font-mono text-[11.5px] text-navy whitespace-nowrap">
                    {row.targetModel}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11.5px] text-ink-muted whitespace-nowrap">
                    {row.latencyTarget}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <StatusBadge>{row.status}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionBand>

      {/* Analyst Workflow */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-8">
          Intended analyst workflow
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-border-warm">
          {TERMINAL_WORKFLOW.map((item) => (
            <div key={item.step}>
              <span className="font-mono text-[11px] text-ink-muted">{item.step}</span>
              <h3 className="mt-2 text-[15.5px] font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-secondary">{item.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-6 text-[14px] font-medium">
          <Link href="/algo" className="editorial-link text-ink">
            Next: AlphaLens AI Algo →
          </Link>
          <Link href="/risk" className="editorial-link text-ink">
            Inspect Portfolio Risk →
          </Link>
        </div>
      </SectionBand>
    </>
  );
}
