import type { Metadata } from "next";
import { DATASET_CATEGORIES } from "@/data/infrastructure";
import { DATA_QUALITY_CONTRACTS } from "@/data/sections";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { PipelineLeakageDiagram } from "@/components/PipelineLeakageDiagram";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Dataset Information",
  description: "Eight planned training dataset categories, chronological strata plate, data quality contracts, and temporal leakage prevention.",
};

export default function DatasetsPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Research · Datasets"
        title="Dataset governance & training pipeline"
        lead="Every planned dataset category requires commercial-rights verification before ingestion into Amazon S3, and strict chronological separation between training, validation, and testing windows."
        status="Audit pending"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "AI Research", href: "/labs" }, { label: "Dataset Information" }]}
        meta={[
          { label: "Data categories", value: "8 planned" },
          { label: "Split discipline", value: "Chronological + gap" },
          { label: "License status", value: "Pending audit" },
          { label: "Manifest format", value: "S3 SHA-256 hash" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-datasets.jpg"
              alt="Monochrome isometric technical drawing of three chronological ledger chambers separated by empty embargo spacer gaps"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 07 — Chronological partitions &amp; embargo spacers</span>
              <span>Conceptual illustration · Zero overlap guarantee</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Anti-Leakage Engineering
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Three isolated time chambers separated by embargo voids
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Random shuffling invalidates financial evaluation. Training, validation, and holdout
              test windows sit sequentially along a calibrated UTC timeline with empty embargo gaps
              matching the longest label horizon.
            </p>
          </div>
        </div>
      </SectionBand>

      <SectionBand surface="alabaster">
        <PipelineLeakageDiagram />
      </SectionBand>

      <SectionBand surface="paper">
        <h2 className="font-serif text-[25px] font-normal text-ink mb-6">
          Eight planned dataset categories
        </h2>
        <div className="overflow-x-auto border border-border bg-paper rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Data category</th>
                <th className="py-2.5 px-4 font-medium">Purpose</th>
                <th className="py-2.5 px-4 font-medium">Primary models</th>
                <th className="py-2.5 px-4 font-medium">Leakage control</th>
                <th className="py-2.5 px-4 font-medium text-right">License</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {DATASET_CATEGORIES.map((ds) => (
                <tr key={ds.id} className="hover:bg-alabaster/40">
                  <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                    {ds.name}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary max-w-[30ch]">
                    {ds.purpose}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11.5px] text-ink-muted">
                    {ds.primaryModels}
                  </td>
                  <td className="py-3.5 px-4 text-[13px] text-ink-secondary max-w-[30ch]">
                    {ds.leakageControl}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <StatusBadge tone="amber">{ds.licenseStatus}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionBand>

      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Data quality &amp; point-in-time contract
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {DATA_QUALITY_CONTRACTS.map((item) => (
            <div key={item.rule} className="p-5 border-r border-b border-border bg-paper">
              <h3 className="text-[15px] font-semibold text-ink">{item.rule}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-secondary">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
