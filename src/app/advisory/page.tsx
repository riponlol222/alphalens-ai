import type { Metadata } from "next";
import Link from "next/link";
import { ADVISORY_GUARDRAILS } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { AdvisoryGroundingDiagram } from "@/components/ProductDiagrams";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Investment Advisory",
  description: "Archival grounding plate, citation verification pipeline, and SEBI regulatory separation for AlphaLens AI Advisory.",
};

export default function AdvisoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products · Investment Advisory"
        title="AlphaLens AI Advisory"
        lead="Structured document intelligence and scenario synthesis for research teams. Personalized investment advisory services are strictly gated on applicable registration and regulatory approval."
        status="Regulatory Gate"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }, { label: "Investment Advisory" }]}
        meta={[
          { label: "SEBI status", value: "Not registered" },
          { label: "v1.0 scope", value: "Research tooling only" },
          { label: "Target models", value: "Quant-1 Base / Pro" },
          { label: "Grounding rule", value: "Citations + Python math" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-advisory.jpg"
              alt="Monochrome isometric technical drawing of archival folios passing through an optical index matrix"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 03 — Archival index &amp; citation-lens blueprint</span>
              <span>Conceptual illustration · Not a live product capture</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="border-l-2 border-amber bg-amber-soft px-4 py-3.5 text-[13.5px] leading-[1.6] text-ink-secondary">
              <strong className="text-amber font-semibold">Scope notice:</strong> AlphaLens AI is
              not currently a SEBI-registered Investment Adviser or Research Analyst. Initial
              capabilities cover software tooling, filing retrieval, and analytical summaries only.
            </div>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              To avoid hallucinated financial ratios, corporate filings are decomposed into
              acceptance-dated passages and paired with deterministic Python calculation modules.
              Unverified claims trigger explicit abstention rather than speculative prose.
            </p>
          </div>
        </div>
      </SectionBand>

      {/* Grounding Diagram */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Citation-verification &amp; abstention architecture
        </h2>
        <AdvisoryGroundingDiagram />
      </SectionBand>

      {/* Guardrails + Regulatory Separation Table */}
      <SectionBand surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-[23px] font-normal text-ink">
              Safety &amp; accuracy guardrails
            </h2>
            <div className="border-t border-border divide-y divide-border-subtle">
              {ADVISORY_GUARDRAILS.map((g) => (
                <div key={g.control} className="py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[14px] text-ink">{g.control}</span>
                    <StatusBadge>{g.status}</StatusBadge>
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.6] text-ink-secondary">{g.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-[23px] font-normal text-ink mb-4">
              Planned intelligence vs regulated advice
            </h2>
            <div className="overflow-x-auto border border-border rounded-[2px]">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                    <th className="py-2.5 px-4 font-medium">Capability</th>
                    <th className="py-2.5 px-4 font-medium">Classification</th>
                    <th className="py-2.5 px-4 font-medium">Release Gate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  <tr>
                    <td className="py-3 px-4 font-medium text-ink">Document summarization &amp; filing citations</td>
                    <td className="py-3 px-4 text-ink-secondary">Research software</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-ink-muted">v1.0 target (June 2027)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-ink">Portfolio exposure &amp; historical stress analytics</td>
                    <td className="py-3 px-4 text-ink-secondary">Analytical tooling</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-ink-muted">v1.0 target (June 2027)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-ink">Personalized buy/sell/hold recommendations</td>
                    <td className="py-3 px-4 text-amber font-medium">Regulated advisory</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-amber">Approval required</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-ink">Discretionary portfolio management</td>
                    <td className="py-3 px-4 text-amber font-medium">Regulated service</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-amber">Out of scope for v1.0</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-[13.5px] text-ink-muted">
              Review the <Link href="/roadmap" className="editorial-link text-navy">2027 Roadmap</Link> (Phase 08 &amp; Phase 09) for regulatory gating milestones.
            </p>
          </div>
        </div>
      </SectionBand>
    </>
  );
}
