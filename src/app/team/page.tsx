import type { Metadata } from "next";
import Link from "next/link";
import { SITE_META } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Team",
  description: "Founder details and pre-launch governance for AlphaLens AI.",
};

const OPEN_TRACKS = [
  {
    area: "Quantitative ML & Time-Series Research",
    scope: "Quant-1 Nano architecture, probabilistic loss calibration, leakage auditing.",
  },
  {
    area: "Financial Data Engineering",
    scope: "Licensed OHLCV, corporate filing acceptance timestamps, S3 point-in-time pipelines.",
  },
  {
    area: "Cloud & MLOps Infrastructure",
    scope: "Terraform VPC/IAM baselines, EC2 G5/G6e orchestration, MLflow, vLLM serving.",
  },
  {
    area: "Regulatory & Legal Advisory (India)",
    scope: "SEBI research-analyst, investment-adviser, and algorithmic execution boundaries.",
  },
];

export default function TeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company · Team"
        title="Team & governance"
        lead="AlphaLens AI is a self-funded, pre-launch initiative led by its founder. Additional advisor and contributor profiles will be listed here only upon formal confirmation."
        status="Early Access"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Team" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 border border-border bg-paper p-6 sm:p-8 rounded-[2px] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted">
                Founder
              </span>
              <StatusBadge tone="forest">Verified</StatusBadge>
            </div>
            <div>
              <h2 className="font-serif text-[26px] font-normal text-ink">
                {SITE_META.founder}
              </h2>
              <p className="mt-1 font-mono text-[12px] text-ink-muted">
                Founder · AlphaLens AI (Pre-launch)
              </p>
            </div>
            <dl className="pt-4 border-t border-border-subtle space-y-2 text-[13.5px]">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  Email
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="text-navy editorial-link break-all"
                  >
                    {SITE_META.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  GitHub
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={SITE_META.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy editorial-link break-all"
                  >
                    github.com/riponlol222/alphalens-ai
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  Location
                </dt>
                <dd className="mt-0.5 text-ink-secondary">{SITE_META.address}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                  Entity registration
                </dt>
                <dd className="mt-0.5 text-ink-muted">Pending incorporation confirmation</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6 border border-border-warm bg-alabaster p-6 sm:p-8 rounded-[2px] space-y-3">
            <h2 className="font-serif text-[21px] font-normal text-ink">
              Disclosure policy
            </h2>
            <p className="text-[14px] leading-[1.7] text-ink-secondary">
              This page publishes only confirmed information — no placeholder headshots, invented
              advisor boards, or unverified biographies. Milestones 01 (domain), 02 (brand name),
              03 (founder details), 05 (business email), 09 (GitHub repository), and 10 (working
              prototype) are verified, while corporate registration (04) remains pending in the{" "}
              <Link href="/achievements" className="editorial-link text-navy">
                startup milestone ledger
              </Link>
              .
            </p>
          </div>
        </div>
      </SectionBand>

      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Planned functional disciplines
        </h2>
        <div className="border-t border-border divide-y divide-border-subtle">
          {OPEN_TRACKS.map((track) => (
            <div key={track.area} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
              <h3 className="md:col-span-5 text-[15px] font-semibold text-ink">
                {track.area}
              </h3>
              <p className="md:col-span-5 text-[14px] text-ink-secondary">
                {track.scope}
              </p>
              <div className="md:col-span-2 md:text-right">
                <StatusBadge tone="neutral">Planned role</StatusBadge>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-[13.5px] text-ink-muted">
          Interested in research collaboration or technical review? Use the{" "}
          <Link href="/early-access" className="editorial-link text-navy">
            early access inquiry builder
          </Link>{" "}
          to prepare a message while corporate email configuration is finalized.
        </p>
      </SectionBand>
    </>
  );
}
