import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Mission",
  description: "Research principles and technical rationale guiding AlphaLens AI.",
};

const PRINCIPLES = [
  {
    index: "01",
    title: "Owned research rather than API wrappers",
    body: "Generic LLM prompts do not constitute a quantitative edge. AlphaLens AI intends to train compact domain-specific time-series models and fine-tune commercially permissible open weights on audited financial corpora with reproducible evaluation harnesses.",
  },
  {
    index: "02",
    title: "Empirical honesty over marketing narratives",
    body: "Financial machine learning is prone to overfitting, survivorship bias, and regime collapse. We commit to publishing negative findings, baseline comparisons, and empty pending states before real experiments exist.",
  },
  {
    index: "03",
    title: "Strict temporal integrity",
    body: "Every training, validation, and testing split is constructed chronologically with embargo gaps. Corporate filings and news articles are aligned strictly to publication acceptance timestamps.",
  },
  {
    index: "04",
    title: "Compute discipline",
    body: "Multi-GPU P4d and P5 clusters are expensive and unnecessary prior to validating pipeline assumptions. We begin on single-GPU G5 and G6e instances under strict budget alerts and automatic idle shutdown rules.",
  },
  {
    index: "05",
    title: "Regulatory compliance as architecture",
    body: "In India and globally, automated trade execution and personalized investment advice carry legal obligations. AlphaLens AI separates research, analytics, and simulation from regulated live-capital services.",
  },
];

export default function MissionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company · Mission"
        title="Disciplined financial intelligence through transparent research"
        lead="Our objective is to build rigorous, reproducible AI research tools for market analysis and portfolio risk — grounded in statistical validation rather than promotional hype."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Mission" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="divide-y divide-border-subtle border-y border-border">
          {PRINCIPLES.map((item) => (
            <div
              key={item.index}
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <span className="md:col-span-1 font-mono text-[12px] text-ink-muted tabular-nums">
                {item.index}
              </span>
              <h2 className="md:col-span-4 font-serif text-[21px] font-normal text-ink leading-[1.3]">
                {item.title}
              </h2>
              <p className="md:col-span-7 text-[15px] leading-[1.7] text-ink-secondary">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-6 text-[14px] font-medium">
          <Link href="/datasets" className="editorial-link text-ink">
            Read dataset integrity standards →
          </Link>
          <Link href="/compliance" className="editorial-link text-ink">
            Review regulatory boundaries →
          </Link>
        </div>
      </SectionBand>
    </>
  );
}
