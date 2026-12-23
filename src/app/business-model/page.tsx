import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Business Model",
  description: "Planned subscription SaaS and developer API revenue structure for AlphaLens AI.",
};

const STREAMS = [
  {
    index: "01",
    title: "Research & Analytics Subscriptions",
    audience: "Independent analysts, quantitative students, and small research desks",
    description:
      "Recurring SaaS subscriptions covering AlphaLens AI Terminal analytics, backtesting sandboxes, portfolio risk reports, and Quant-1 citation-linked document tools.",
    costDriver: "Licensed data feeds, RDS/storage, and quantized L40S inference.",
  },
  {
    index: "02",
    title: "Usage-Based Developer API",
    audience: "Fintech engineering teams and quantitative builders",
    description:
      "Metered REST API access to versioned model endpoints (/v1/forecast, /v1/sentiment, /v1/risk/portfolio) billed per request or token volume once deployed.",
    costDriver: "GPU inference batch utilization, rate limiting, and API egress.",
  },
  {
    index: "03",
    title: "Institutional & Custom Workspaces",
    audience: "Professional asset managers (future phase)",
    description:
      "Dedicated VPC-isolated deployments, custom dataset evaluation runs, and SLA-backed support — pursued only after v1.0 validation and security audit.",
    costDriver: "Dedicated EC2 capacity, compliance reviews, and engineering support.",
  },
];

export default function BusinessModelPage() {
  return (
    <>
      <PageHeader
        eyebrow="Business · Model"
        title="Subscription & API revenue model"
        lead="AlphaLens AI is planned as an AI/ML research and SaaS business targeting India initially, with future global expansion. No speculative revenue projections or ARR figures are published pre-launch."
        status="Pre-revenue"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Business" }, { label: "Business Model" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="divide-y divide-border border-y border-border">
          {STREAMS.map((s) => (
            <div key={s.index} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-4">
                <span className="font-mono text-[11px] text-ink-muted">{s.index}</span>
                <h2 className="mt-2 font-serif text-[22px] font-normal text-ink">{s.title}</h2>
                <p className="mt-1 font-mono text-[11.5px] text-ink-muted">{s.audience}</p>
              </div>
              <p className="lg:col-span-5 text-[14.5px] leading-[1.7] text-ink-secondary">
                {s.description}
              </p>
              <div className="lg:col-span-3 border border-border-subtle bg-alabaster p-4 rounded-[2px]">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted">
                  Primary unit cost
                </p>
                <p className="mt-1 text-[13px] text-ink-secondary">{s.costDriver}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[13.5px] text-ink-muted">
          Revenue streams tied to brokerage execution or personalized investment advice remain
          excluded until applicable regulatory approvals are granted. See{" "}
          <Link href="/pricing" className="editorial-link text-navy">
            indicative pre-launch tiers
          </Link>
          .
        </p>
      </SectionBand>
    </>
  );
}
