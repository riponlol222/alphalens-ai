import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Indicative pre-launch tier structure for AlphaLens AI — exact pricing pending v1.0 cost benchmarking.",
};

const TIERS = [
  {
    name: "Research Preview",
    price: "TBD (Pre-launch)",
    target: "Individual researchers & evaluators",
    includes: [
      "Public Quant-1 model cards & MLflow benchmark records",
      "Paper-simulation workspace access during beta window",
      "Limited daily document summary queries",
      "Standard dataset governance documentation",
    ],
  },
  {
    name: "Pro Analytics",
    price: "TBD (Target June 2027)",
    target: "Active quantitative analysts",
    includes: [
      "Full AlphaLens AI Terminal analytics & backtesting engine",
      "Portfolio volatility, correlation & tail-risk diagnostics",
      "Access to Quant-1 Base / Pro grounded research assistant",
      "CSV/JSON export of simulation logs",
    ],
  },
  {
    name: "API & Institutional",
    price: "Usage-based (TBD)",
    target: "Engineering teams & asset managers",
    includes: [
      "Versioned REST inference (/v1/forecast, /v1/sentiment, /v1/risk)",
      "API key rotation, rate quotas, and audit logs",
      "Optional VPC isolation & custom evaluation runs",
      "SLA terms subject to production load testing",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Business · Pricing"
        title="Indicative pre-launch tiers"
        lead="Exact subscription prices and API token rates will be finalized only after licensed dataset fees and real EC2 G5/G6e serving unit costs are benchmarked. No payments are accepted today."
        status="Pricing TBD"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Business" }, { label: "Pricing" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-border">
          {TIERS.map((tier) => (
            <div key={tier.name} className="p-6 sm:p-7 border-r border-b border-border flex flex-col justify-between bg-paper">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[18px] font-semibold text-ink">{tier.name}</h2>
                  <StatusBadge tone="neutral">Pre-launch</StatusBadge>
                </div>
                <p className="mt-4 font-serif text-[26px] leading-tight text-ink">
                  {tier.price}
                </p>
                <p className="mt-1 font-mono text-[11.5px] text-ink-muted">{tier.target}</p>
                <ul className="mt-6 pt-5 border-t border-border-subtle space-y-2.5 text-[13.5px] text-ink-secondary list-disc pl-5">
                  {tier.includes.map((inc) => (
                    <li key={inc}>{inc}</li>
                  ))}
                </ul>
              </div>
              <Link
                href="/early-access"
                className="mt-8 inline-flex justify-center items-center px-4 py-2 text-[13.5px] font-medium border border-border text-ink hover:border-navy hover:text-navy rounded-[2px] transition-colors"
              >
                Register interest
              </Link>
            </div>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
