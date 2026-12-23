import type { Metadata } from "next";
import { CHANGELOG_ENTRIES } from "@/data/development";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Versioned changelog documenting AlphaLens AI specification and platform updates.",
};

export default function ChangelogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Development · Changelog"
        title="Specification & platform changelog"
        lead="Chronological record of public site architecture, model card specifications, and infrastructure documentation changes."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Development" }, { label: "Changelog" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="max-w-[78ch] space-y-10">
          {CHANGELOG_ENTRIES.map((entry) => (
            <article key={entry.version} className="border-l-2 border-navy pl-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-mono text-[16px] font-semibold text-ink">
                  {entry.version}
                </h2>
                <time dateTime={entry.date} className="font-mono text-[12px] text-ink-muted tabular-nums">
                  {entry.date}
                </time>
                <StatusBadge>{entry.status}</StatusBadge>
              </div>
              <ul className="space-y-2 text-[14.5px] leading-[1.65] text-ink-secondary list-disc pl-5">
                {entry.changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
