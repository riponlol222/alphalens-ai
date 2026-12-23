import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { ResearchWorkbench } from "@/components/ResearchWorkbench";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Research Papers & Lab Dashboard",
  description: "Pre-launch MLflow-style research dashboard and planned technical working-paper queue.",
};

const PLANNED_PAPERS = [
  {
    id: "WP-2027-01",
    title: "Baseline evaluation of compact temporal encoders vs GARCH & GBDT on licensed OHLCV series",
    status: "Planned (Feb 2027)",
  },
  {
    id: "WP-2027-02",
    title: "Publication-timestamp alignment and look-ahead bias audit for financial sentiment corpora",
    status: "Planned (Mar 2027)",
  },
  {
    id: "WP-2027-03",
    title: "Citation grounding and abstention rates of 3B–8B QLoRA assistants on corporate filings",
    status: "Planned (May 2027)",
  },
  {
    id: "WP-2027-04",
    title: "Compute-normalized evaluation: specialized Quant-1 ensemble vs 14B+ scaling hypothesis",
    status: "Future research",
  },
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Research · Dashboard & Papers"
        title="Research Lab & Experiment Dashboard"
        lead="Real MLflow experiment records from our local workstation baseline (Quant-1 Nano prototype on public ^NSEI data, NVIDIA RTX 3070) alongside pending AWS EC2 G5/G6e model slots. Zero synthetic or borrowed curves are displayed."
        status="6 local runs logged"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "AI Research", href: "/labs" }, { label: "Research Papers" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <ResearchWorkbench />
      </SectionBand>

      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[25px] font-normal text-ink mb-2">
          Planned working papers
        </h2>
        <p className="text-[14px] text-ink-secondary mb-6 max-w-[64ch]">
          Research notes and reproducible benchmark reports will be published only after underlying
          datasets, seeds, and evaluation logs are archived.
        </p>
        <div className="border-t border-border divide-y divide-border-subtle">
          {PLANNED_PAPERS.map((paper) => (
            <div
              key={paper.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                <span className="font-mono text-[11.5px] text-ink-muted whitespace-nowrap">
                  {paper.id}
                </span>
                <span className="text-[14.5px] font-medium text-ink">
                  {paper.title}
                </span>
              </div>
              <StatusBadge tone="neutral">{paper.status}</StatusBadge>
            </div>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
