import type { Metadata } from "next";
import Link from "next/link";
import { AWS_STARTUP_DESCRIPTION, COMPANY_PROFILE, DIVISIONS } from "@/data/site";
import { AWS_REVIEWER_INDEX } from "@/data/sections";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { UnifiedCampusPlate } from "@/components/SectionDiagrams";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "About",
  description: "Company profile, unified six-division blueprint, AWS Activate reviewer index, and draft technical brief for AlphaLens AI.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company · About"
        title="About AlphaLens AI"
        lead="AlphaLens AI is a self-funded, early-access AI-native financial technology startup building custom machine learning models, quantitative analysis tools, and AWS cloud infrastructure."
        status="Early Access"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        meta={[
          { label: "Stage", value: "Early Access" },
          { label: "Founder", value: "Ripon Mallick" },
          { label: "Target v1.0", value: "June 2027" },
          { label: "Cloud platform", value: "AWS (planned)" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <UnifiedCampusPlate />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 10 — Six integrated divisions on one foundation</span>
              <span>Conceptual diagram · Single startup entity</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Organizational Architecture
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Six specialized capabilities sharing one codebase, security boundary, and data policy
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              AlphaLens AI Labs, Terminal, Algo, Advisory, Research, and API are internal product
              and research divisions under AlphaLens AI — not separate corporate entities.
            </p>
          </div>
        </div>
      </SectionBand>

      {/* Structured Summary */}
      <SectionBand surface="alabaster">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[26px] font-normal text-ink">
              Structured summary
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.65] text-ink-secondary">
              Every field below reflects the current pre-launch master plan. Entries awaiting
              external registration or legal confirmation are explicitly noted.
            </p>
          </div>
          <div className="lg:col-span-7 border border-border bg-paper rounded-[2px]">
            <dl className="divide-y divide-border-subtle">
              {COMPANY_PROFILE.map((fact) => (
                <div
                  key={fact.label}
                  className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 font-mono text-[11.5px] uppercase tracking-[0.04em] text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="sm:col-span-8 text-[14px] text-ink">
                    {fact.value}
                    {fact.note && (
                      <span className="block text-[12px] text-ink-muted mt-0.5">{fact.note}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SectionBand>

      {/* Six Divisions */}
      <SectionBand surface="paper">
        <h2 className="font-serif text-[26px] font-normal text-ink mb-3">
          One organization, six integrated divisions
        </h2>
        <p className="text-[14.5px] leading-[1.65] text-ink-secondary max-w-[65ch] mb-8">
          Research, model training, terminal software, systematic execution, advisory intelligence,
          and developer APIs share one VPC boundary and data governance contract.
        </p>
        <div className="border-t border-border divide-y divide-border-subtle">
          {DIVISIONS.map((div) => (
            <div key={div.id} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
              <div className="md:col-span-3 flex items-center gap-3">
                <span className="font-mono text-[11px] text-ink-muted">{div.index}</span>
                <Link href={div.href} className="font-semibold text-ink hover:text-navy">
                  {div.name}
                </Link>
              </div>
              <div className="md:col-span-2 font-mono text-[11.5px] text-ink-muted">
                {div.role}
              </div>
              <div className="md:col-span-5 text-[13.5px] text-ink-secondary">
                {div.summary}
              </div>
              <div className="md:col-span-2 md:text-right">
                <StatusBadge>{div.status}</StatusBadge>
              </div>
            </div>
          ))}
        </div>
      </SectionBand>

      {/* AWS Reviewer Quick Index & Draft Description */}
      <SectionBand surface="alabaster">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Quick Index
            </p>
            <h2 className="mt-2 font-serif text-[24px] font-normal text-ink mb-4">
              AWS Activate reviewer guide
            </h2>
            <div className="border border-border bg-paper divide-y divide-border-subtle rounded-[2px]">
              {AWS_REVIEWER_INDEX.map((item) => (
                <Link
                  key={item.route}
                  href={item.route}
                  className="block px-4 py-3 hover:bg-navy-soft/40 transition-colors"
                >
                  <div className="flex justify-between gap-2">
                    <span className="text-[13.5px] font-semibold text-ink">{item.topic}</span>
                    <span className="font-mono text-[11px] text-navy shrink-0">{item.route}</span>
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-ink-muted">{item.note}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Infrastructure Application Reference
            </p>
            <h2 className="mt-2 font-serif text-[24px] font-normal text-ink">
              Draft AWS Activate technical description
            </h2>
            <p className="mt-2 text-[13.5px] text-ink-muted">
              Intended for use only where aligned with verified development progress and actual AWS
              workload plans.
            </p>
            <blockquote className="mt-5 border-l-2 border-navy bg-paper px-6 py-5 space-y-4 font-serif text-[15.5px] leading-[1.7] text-ink-secondary">
              {AWS_STARTUP_DESCRIPTION.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </blockquote>
          </div>
        </div>
      </SectionBand>
    </>
  );
}
