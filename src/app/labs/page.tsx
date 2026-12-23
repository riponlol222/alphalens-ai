import type { Metadata } from "next";
import Link from "next/link";
import { MODEL_REGISTRY, QUANT_TASKS } from "@/data/models";
import { GPU_INSTANCES } from "@/data/infrastructure";
import { LABS_TRAINING_POLICY } from "@/data/sections";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { ExperimentLifecycleDiagram } from "@/components/SectionDiagrams";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "AI Labs",
  description: "AlphaLens AI Labs research agenda, laboratory blueprint plate, training policy, experiment lifecycle, GPU requirements, and evaluation rules.",
};

export default function LabsPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Research · AlphaLens AI Labs"
        title="Custom financial ML research & model training"
        lead="AlphaLens AI Labs owns the complete lifecycle for AlphaLens AI Quant-1: dataset acquisition, temporal validation splits, custom model weights, LoRA/QLoRA adapters, evaluation harnesses, and inference optimization."
        status="Active R&D · 6 local runs"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "AI Research" }, { label: "AI Labs" }]}
        meta={[
          { label: "Model family", value: "Quant-1 (planned)" },
          { label: "Initial compute", value: "EC2 G5 / G6e" },
          { label: "Experiments run", value: "6 local (RTX 3070)" },
          { label: "First target", value: "Feb 2027 (Nano)" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-labs.jpg"
              alt="Monochrome isometric technical drawing of a precision laboratory experimentation bench and adapter rig"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 05 — Experimentation bench &amp; adapter rig</span>
              <span>Conceptual illustration · Not a live hardware photo</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Lab Charter · Pre-launch
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Reproducible research rig built for limited early GPU budgets
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Instead of expensive uncalibrated foundation runs, the lab treats each model variant
              as an interchangeable adapter evaluated under identical temporal cutoffs, seed logs,
              and non-deep-learning baseline comparators.
            </p>
            <Link href="/research" className="inline-block text-[13.5px] font-medium editorial-link text-ink">
              Open MLflow Research Workbench →
            </Link>
          </div>
        </div>
      </SectionBand>

      {/* Experiment Lifecycle */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Six-stage experiment lifecycle
        </h2>
        <ExperimentLifecycleDiagram />
      </SectionBand>

      {/* Six Research Tracks */}
      <SectionBand surface="paper">
        <h2 className="font-serif text-[26px] font-normal text-ink mb-2">
          Six specialized research tracks
        </h2>
        <p className="text-[14.5px] text-ink-secondary max-w-[66ch] mb-8">
          Rather than relying on a single general-purpose chat model, Quant-1 decomposes financial
          research into verifiable narrow tasks with distinct loss functions and baselines.
        </p>

        <div className="overflow-x-auto border border-border rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Model Track</th>
                <th className="py-2.5 px-4 font-medium">Domain</th>
                <th className="py-2.5 px-4 font-medium">Primary Role</th>
                <th className="py-2.5 px-4 font-medium">Target Output</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {QUANT_TASKS.map((task) => (
                <tr key={task.id} className="hover:bg-alabaster/40">
                  <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                    {task.name}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[12px] text-ink-muted whitespace-nowrap">
                    {task.domain}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary max-w-[40ch]">
                    {task.description}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary text-[13px]">
                    {task.targetOutput}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionBand>

      {/* Training Policy & Controls */}
      <SectionBand surface="alabaster">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Training Methodology
            </p>
            <h2 className="font-serif text-[25px] font-normal text-ink">
              Standardized training &amp; reproducibility policy
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Quant-1 Nano (100M–500M) runs first on EC2 G5 instances to validate pipelines and
              out-of-sample splits before any 3B or 7B–8B adapter fine-tuning begins.
            </p>
            <div className="border border-border bg-paper p-5 rounded-[2px] space-y-2 font-mono text-[12px]">
              <div className="flex justify-between">
                <span className="text-ink-muted">Local prototype runs</span>
                <span className="text-forest">6 logged (MLflow)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">AWS GPU compute status</span>
                <span className="text-amber">Quota request pending</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">Dataset rights audit</span>
                <span className="text-ink">Pending acquisition</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 overflow-x-auto border border-border bg-paper rounded-[2px]">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="bg-panel/60 border-b border-border font-mono text-[10.5px] uppercase tracking-[0.05em] text-ink-muted">
                  <th className="py-2.5 px-4 font-medium">Policy item</th>
                  <th className="py-2.5 px-4 font-medium">Standard</th>
                  <th className="py-2.5 px-4 font-medium">Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {LABS_TRAINING_POLICY.map((p) => (
                  <tr key={p.parameter}>
                    <td className="py-3 px-4 font-medium text-ink whitespace-nowrap">
                      {p.parameter}
                    </td>
                    <td className="py-3 px-4 text-ink-secondary">{p.standard}</td>
                    <td className="py-3 px-4 text-ink-muted">{p.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionBand>

      {/* GPU Requirements & Upcoming Releases */}
      <SectionBand surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[24px] font-normal text-ink mb-3">
              GPU requirements by phase
            </h2>
            <p className="text-[14px] text-ink-secondary leading-[1.65] mb-4">
              Initial development is scoped for G5 and G6e instances. Multi-GPU P4d and P5 clusters
              are deferred until empirical benchmarks and funding justify scaling.
            </p>
            <Link href="/gpu-computing" className="text-[13.5px] font-medium editorial-link text-ink">
              Open GPU Budget Planner →
            </Link>
          </div>
          <div className="lg:col-span-7 border-t border-border divide-y divide-border-subtle">
            {GPU_INSTANCES.map((g) => (
              <div key={g.id} className="py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-medium text-ink">{g.gpuModel}</span>
                  <span className="ml-2 font-mono text-[12px] text-ink-muted">{g.ec2Family} · {g.vram}</span>
                </div>
                <StatusBadge>{g.stage}</StatusBadge>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between gap-4 mb-6 pt-10 border-t border-border-subtle">
          <h2 className="font-serif text-[24px] font-normal text-ink">Upcoming model releases</h2>
          <Link href="/models" className="text-[13.5px] font-medium editorial-link text-ink">
            Browse model registry →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-border">
          {MODEL_REGISTRY.map((m) => (
            <Link
              key={m.slug}
              href={`/models/${m.slug}`}
              className="p-4 border-r border-b border-border bg-paper hover:bg-navy-soft/40 transition-colors"
            >
              <span className="font-mono text-[11px] text-ink-muted">{m.targetRelease}</span>
              <div className="mt-1.5 font-semibold text-ink text-[15px]">{m.name}</div>
              <div className="mt-1 font-mono text-[11.5px] text-ink-secondary">{m.parameterCount}</div>
              <div className="mt-3">
                <StatusBadge>{m.status}</StatusBadge>
              </div>
            </Link>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
