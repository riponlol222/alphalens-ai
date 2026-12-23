import type { Metadata } from "next";
import { QUANT_TASKS } from "@/data/models";
import { MODEL_LICENSE_CHECKLIST, SCALING_DECISION_GATES } from "@/data/sections";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { ModelRegistryTable } from "@/components/ModelRegistryTable";

export const metadata: Metadata = {
  title: "Our Models",
  description: "AlphaLens AI Quant-1 model registry, architectural progression plate, licensing audit checklist, and scaling decision gates.",
};

export default function ModelsPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Research · Model Registry"
        title="AlphaLens AI Quant-1 Model Registry"
        lead="Every proposed model version carries a dedicated model card documenting parameter band, training method, dataset categories, intended use, explicit limitations, and empirical scaling gates."
        status="Planned"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "AI Research", href: "/labs" }, { label: "Our Models" }]}
        meta={[
          { label: "Registered specs", value: "5 model cards" },
          { label: "Smallest tier", value: "100M–500M (Nano)" },
          { label: "Flagship v1.0", value: "7B–8B (Pro)" },
          { label: "Trained weights", value: "0 (pre-launch)" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-models.jpg"
              alt="Monochrome isometric technical drawing of five ascending layered monolithic blocks"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 06 — Parameter scaling progression (Nano → Quant-2)</span>
              <span>Conceptual illustration · Not a performance chart</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Scaling Discipline
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Move up a parameter tier only when smaller models hit an empirical ceiling
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Parameter count is not quality. Each rung from Quant-1 Nano (100M–500M) up to
              Quant-2 (14B+) requires documented out-of-sample gains after accounting for GPU
              training hours and vLLM serving cost.
            </p>
          </div>
        </div>
      </SectionBand>

      <SectionBand surface="alabaster">
        <ModelRegistryTable />
      </SectionBand>

      {/* Scaling Decision Gates & Licensing Checklist */}
      <SectionBand surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-[24px] font-normal text-ink mb-4">
              Empirical scaling decision gates
            </h2>
            <div className="border-t border-border divide-y divide-border-subtle">
              {SCALING_DECISION_GATES.map((s) => (
                <div key={s.tier} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <span className="sm:col-span-4 font-mono text-[12px] font-medium text-navy">
                    {s.tier}
                  </span>
                  <span className="sm:col-span-8 text-[13.5px] text-ink-secondary leading-[1.6]">
                    {s.gate}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-serif text-[24px] font-normal text-ink mb-4">
              Open-weight license audit checklist
            </h2>
            <div className="border border-border bg-alabaster p-5 rounded-[2px] divide-y divide-border-warm">
              {MODEL_LICENSE_CHECKLIST.map((item) => (
                <div key={item.check} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-[13.5px] font-semibold text-ink">{item.check}</p>
                  <p className="mt-1 text-[13px] text-ink-secondary leading-[1.55]">
                    {item.requirement}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionBand>

      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Functional task coverage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {QUANT_TASKS.map((task) => (
            <div key={task.id} className="p-5 border-r border-b border-border bg-paper">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
                {task.domain}
              </span>
              <h3 className="mt-2 text-[16px] font-semibold text-ink">{task.name}</h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-secondary">
                {task.description}
              </p>
              <p className="mt-3 pt-3 border-t border-border-subtle font-mono text-[11px] text-ink-muted">
                Data: {task.primaryData}
              </p>
            </div>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
