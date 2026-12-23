import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { CREDIT_TIERS, FIVE_K_ALLOCATION, GPU_INSTANCES } from "@/data/infrastructure";
import { BUDGET_GUARDRAILS, GPU_VRAM_SIZING } from "@/data/sections";
import { OFFICIAL_AWS_RESOURCES } from "@/data/site";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { GpuBudgetCalculator } from "@/components/GpuBudgetCalculator";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "GPU Computing & Budget Planner",
  description: "AWS EC2 GPU instance families (G5, G6e, P4d, P5), compute blade plate, VRAM sizing matrix, interactive credit calculator, and $5,000 allocation breakdown.",
};

export default function GpuComputingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Infrastructure · GPU Computing"
        title="GPU compute infrastructure & credit planning"
        lead="Initial Quant-1 research starts on cost-controlled AWS EC2 G5 (A10G) and G6e (L40S) instances. Multi-GPU P4d and P5 clusters remain deferred until benchmarks and funding justify scaling."
        status="Quota pending"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }, { label: "GPU Computing" }]}
        meta={[
          { label: "Phase 1 GPU", value: "A10G (24 GB)" },
          { label: "Phase 2 GPU", value: "L40S (48 GB)" },
          { label: "Multi-GPU P4d/P5", value: "Deferred" },
          { label: "Credit target", value: "AWS Activate" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-gpu.jpg"
              alt="Monochrome isometric exploded technical drawing of a GPU compute blade and heatsink assembly"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 08 — Single-node GPU compute blade schematic</span>
              <span>Conceptual illustration · Not a hardware photo</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Hardware Discipline
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Size every training workload to single-GPU VRAM before provisioning clusters
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Combined with BF16 mixed precision, gradient checkpointing, and 4-bit QLoRA adapters,
              a single 24 GB A10G or 48 GB L40S covers the entire Quant-1 Nano through Pro roadmap
              at a fraction of multi-node A100/H100 hourly burn rates.
            </p>
          </div>
        </div>
      </SectionBand>

      {/* EC2 Accelerated Instance Roadmap */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[25px] font-normal text-ink mb-6">
          EC2 accelerated instance roadmap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {GPU_INSTANCES.map((gpu) => (
            <div key={gpu.id} className="p-6 border-r border-b border-border bg-paper flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11.5px] text-ink-muted">{gpu.ec2Family}</span>
                  <StatusBadge>{gpu.stage}</StatusBadge>
                </div>
                <h3 className="mt-3 text-[19px] font-semibold text-ink">
                  {gpu.gpuModel}{" "}
                  <span className="font-mono text-[13px] font-normal text-ink-muted">
                    — {gpu.vram}
                  </span>
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-secondary">
                  {gpu.workload}
                </p>
              </div>
              <p className="pt-3 border-t border-border-subtle text-[12.5px] text-ink-muted">
                {gpu.notes}
              </p>
            </div>
          ))}
        </div>
      </SectionBand>

      {/* VRAM Sizing Matrix & Automated Budget Guardrails */}
      <SectionBand surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[24px] font-normal text-ink mb-4">
              Estimated VRAM sizing matrix
            </h2>
            <div className="overflow-x-auto border border-border rounded-[2px]">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr className="bg-alabaster border-b border-border font-mono text-[10.5px] uppercase tracking-[0.05em] text-ink-muted">
                    <th className="py-2.5 px-4 font-medium">Workload</th>
                    <th className="py-2.5 px-4 font-medium">Precision</th>
                    <th className="py-2.5 px-4 font-medium">Est. VRAM</th>
                    <th className="py-2.5 px-4 font-medium">Target Node</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {GPU_VRAM_SIZING.map((row) => (
                    <tr key={row.workload}>
                      <td className="py-3 px-4 font-medium text-ink">{row.workload}</td>
                      <td className="py-3 px-4 font-mono text-[11.5px] text-ink-muted whitespace-nowrap">
                        {row.precision}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11.5px] text-navy whitespace-nowrap tabular-nums">
                        {row.estVram}
                      </td>
                      <td className="py-3 px-4 text-ink-secondary whitespace-nowrap">
                        {row.instanceFit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-serif text-[24px] font-normal text-ink mb-4">
              Automated credit-alert thresholds
            </h2>
            <div className="border-t border-border divide-y divide-border-subtle">
              {BUDGET_GUARDRAILS.map((g) => (
                <div key={g.threshold} className="py-3.5 space-y-1">
                  <p className="font-mono text-[12px] font-medium text-navy">{g.threshold}</p>
                  <p className="text-[13.5px] text-ink-secondary leading-[1.55]">{g.action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionBand>

      {/* Interactive Calculator */}
      <SectionBand surface="alabaster">
        <div className="mb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            Interactive Planner
          </p>
          <h2 className="mt-2 font-serif text-[25px] font-normal text-ink">
            AWS Activate credit &amp; GPU budget calculator
          </h2>
        </div>
        <GpuBudgetCalculator />
      </SectionBand>

      {/* $5K Allocation & Program Tiers */}
      <SectionBand surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[24px] font-normal text-ink mb-2">
              Proposed $5,000 credit allocation
            </h2>
            <p className="text-[13.5px] text-ink-muted mb-5">
              Illustrative spending plan if approved for a $5,000 AWS Activate Founders credit.
            </p>
            <div className="overflow-x-auto border border-border rounded-[2px]">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                    <th className="py-2.5 px-4 font-medium">Budget line</th>
                    <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                    <th className="py-2.5 px-4 font-medium text-right">Share</th>
                    <th className="py-2.5 px-4 font-medium">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {FIVE_K_ALLOCATION.map((item) => (
                    <tr key={item.category}>
                      <td className="py-3 px-4 font-medium text-ink whitespace-nowrap">
                        {item.category}
                      </td>
                      <td className="py-3 px-4 font-mono text-[12.5px] text-ink text-right tabular-nums whitespace-nowrap">
                        ${item.amount.toLocaleString("en-US")}
                      </td>
                      <td className="py-3 px-4 font-mono text-[12px] text-ink-muted text-right tabular-nums">
                        {item.sharePct}%
                      </td>
                      <td className="py-3 px-4 text-[13px] text-ink-secondary">
                        {item.purpose}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-alabaster font-semibold">
                    <td className="py-3 px-4 text-ink">Total</td>
                    <td className="py-3 px-4 font-mono text-[12.5px] text-ink text-right tabular-nums">
                      $5,000
                    </td>
                    <td className="py-3 px-4 font-mono text-[12px] text-ink-muted text-right tabular-nums">
                      100%
                    </td>
                    <td className="py-3 px-4 text-[12.5px] font-normal text-ink-muted">
                      Protected by billing alerts &amp; auto-shutdown
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-serif text-[24px] font-normal text-ink mb-4">
                AWS Activate program tiers
              </h2>
              <div className="border-t border-border divide-y divide-border-subtle">
                {CREDIT_TIERS.map((tier) => (
                  <div key={tier.program} className="py-3.5">
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="font-semibold text-ink text-[14px]">{tier.program}</span>
                      <span className="font-mono text-[12px] text-navy">{tier.amount}</span>
                    </div>
                    <p className="mt-1 text-[13px] text-ink-secondary">{tier.eligibility}</p>
                    <p className="mt-0.5 text-[11.5px] text-ink-muted">{tier.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#e3d1b2] bg-amber-soft/60 p-4 rounded-[2px] text-[13px] leading-[1.6] text-ink-secondary">
              <strong className="text-amber">Operational warning:</strong> GPU Service Quotas must
              be requested separately from AWS Activate Credits. Once credits expire or deplete,
              continued workloads incur direct account charges.
            </div>
          </div>
        </div>
      </SectionBand>

      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[22px] font-normal text-ink mb-5">
          Official AWS resources
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {OFFICIAL_AWS_RESOURCES.map((res) => (
            <a
              key={res.url}
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 border-r border-b border-border bg-paper hover:bg-navy-soft/40 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[14.5px] text-navy">{res.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-ink-muted shrink-0" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-[13px] text-ink-secondary">{res.description}</p>
              </div>
              <span className="font-mono text-[11px] text-ink-muted truncate">{res.url}</span>
            </a>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
