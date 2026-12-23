import type { Metadata } from "next";
import { ROADMAP_PHASES } from "@/data/development";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Roadmap 2026–2027",
  description: "Nine-phase AlphaLens AI development roadmap from December 2026 foundation to late-2027 research.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHeader
        eyebrow="Development · Roadmap"
        title="Development & release roadmap (2026–2027)"
        lead="Target dates below are planning estimates contingent on dataset licensing, AWS GPU quota approval, empirical benchmark outcomes, and regulatory compliance reviews — not binding launch guarantees."
        status="Proposed schedule"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Development" }, { label: "Roadmap" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="border-t border-border divide-y divide-border-subtle">
          {ROADMAP_PHASES.map((phase) => (
            <article
              key={phase.phase}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-[12px] text-navy font-medium tabular-nums">
                  Phase {phase.phase} · {phase.window}
                </p>
                <h2 className="mt-1.5 font-serif text-[22px] font-normal text-ink">
                  {phase.title}
                </h2>
              </div>
              <div className="lg:col-span-6 space-y-3">
                <p className="text-[14.5px] leading-[1.65] text-ink-secondary">
                  {phase.focus}
                </p>
                <ul className="space-y-1.5 text-[13.5px] text-ink-secondary list-disc pl-5">
                  {phase.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3 border border-border-subtle bg-alabaster p-4 rounded-[2px]">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted">
                  Exit gate
                </p>
                <p className="mt-1 text-[13px] font-medium text-ink">
                  {phase.gate}
                </p>
              </div>
            </article>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
