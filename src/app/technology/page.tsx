import type { Metadata } from "next";
import { TECH_STACK } from "@/data/infrastructure";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Technology Stack",
  description: "Proposed frontend, backend, deep learning, serving, cloud, and security technology stack for AlphaLens AI.",
};

export default function TechnologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Infrastructure · Technology"
        title="Proposed technology stack"
        lead="Selected for strict typing, reproducibility, open-weight ML flexibility, and managed security primitives on Amazon Web Services."
        status="Design baseline"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }, { label: "Technology" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="overflow-x-auto border border-border rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Layer</th>
                <th className="py-2.5 px-4 font-medium">Component</th>
                <th className="py-2.5 px-4 font-medium">Technology</th>
                <th className="py-2.5 px-4 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {TECH_STACK.map((row) => (
                <tr key={row.component} className="hover:bg-alabaster/40">
                  <td className="py-3 px-4 font-mono text-[11.5px] text-ink-muted whitespace-nowrap">
                    {row.layer}
                  </td>
                  <td className="py-3 px-4 font-medium text-ink whitespace-nowrap">
                    {row.component}
                  </td>
                  <td className="py-3 px-4 font-mono text-[12.5px] text-navy whitespace-nowrap">
                    {row.technology}
                  </td>
                  <td className="py-3 px-4 text-ink-secondary">
                    {row.role}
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
