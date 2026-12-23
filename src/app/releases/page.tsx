import type { Metadata } from "next";
import { RELEASE_SCHEDULE } from "@/data/development";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Release Schedule",
  description: "Consolidated model, platform, and integration target release dates for AlphaLens AI.",
};

export default function ReleasesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Development · Release Schedule"
        title="Target release schedule"
        lead="All dates are provisional planning targets linked to explicit data, compute, audit, and regulatory prerequisites."
        status="Provisional"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Development" }, { label: "Release Schedule" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="overflow-x-auto border border-border rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Target window</th>
                <th className="py-2.5 px-4 font-medium">Deliverable</th>
                <th className="py-2.5 px-4 font-medium">Type</th>
                <th className="py-2.5 px-4 font-medium">Division</th>
                <th className="py-2.5 px-4 font-medium">Prerequisite gate</th>
                <th className="py-2.5 px-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {RELEASE_SCHEDULE.map((row) => (
                <tr key={row.item}>
                  <td className="py-3.5 px-4 font-mono text-[12px] text-ink tabular-nums whitespace-nowrap">
                    {row.target}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                    {row.item}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary whitespace-nowrap">
                    {row.type}
                  </td>
                  <td className="py-3.5 px-4 text-ink-muted whitespace-nowrap">
                    {row.division}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary">
                    {row.prereq}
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
    </>
  );
}
