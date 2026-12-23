import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODEL_REGISTRY, getModelBySlug } from "@/data/models";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export function generateStaticParams() {
  return MODEL_REGISTRY.map((model) => ({ slug: model.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) return { title: "Model Card" };
  return {
    title: `${model.name} — Model Card`,
    description: model.summary,
  };
}

export default async function ModelCardPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const model = getModelBySlug(slug);
  if (!model) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`Model Card · ${model.family}`}
        title={model.name}
        lead={model.summary}
        status={model.status}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Models", href: "/models" },
          { label: model.name },
        ]}
        meta={[
          { label: "Parameter count", value: model.parameterCount },
          { label: "Training method", value: model.trainingMethod },
          { label: "Target release", value: model.targetRelease },
          { label: "Evaluation state", value: "Pending run" },
        ]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-serif text-[22px] font-normal text-ink">
                Architecture &amp; compute target
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-ink-secondary">
                {model.architectureNotes}
              </p>
              <p className="mt-3 font-mono text-[12px] text-ink-muted">
                Planned hardware: {model.computeTarget}
              </p>
            </div>

            <div>
              <h2 className="font-serif text-[22px] font-normal text-ink mb-3">
                Evaluation protocol &amp; results
              </h2>
              <div className="overflow-x-auto border border-border rounded-[2px]">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                      <th className="py-2.5 px-4 font-medium">Metric</th>
                      <th className="py-2.5 px-4 font-medium">Baseline</th>
                      <th className="py-2.5 px-4 font-medium">Observed Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {model.evaluationPlan.map((row) => (
                      <tr key={row.metric}>
                        <td className="py-3 px-4 font-medium text-ink">{row.metric}</td>
                        <td className="py-3 px-4 text-ink-secondary">{row.baseline}</td>
                        <td className="py-3 px-4 font-mono text-[12px] text-ink-muted">
                          {row.result}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-[22px] font-normal text-ink mb-3">
                Version history
              </h2>
              <div className="border-t border-border divide-y divide-border-subtle">
                {model.versionHistory.map((v) => (
                  <div key={v.version} className="py-3 flex flex-wrap gap-3 text-[13.5px]">
                    <span className="font-mono text-[12px] font-medium text-navy">
                      {v.version}
                    </span>
                    <span className="font-mono text-[12px] text-ink-muted">{v.date}</span>
                    <span className="text-ink-secondary">{v.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="border border-border bg-alabaster p-5 rounded-[2px]">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted mb-3">
                Intended use
              </h3>
              <ul className="space-y-2 text-[13.5px] leading-[1.6] text-ink-secondary list-disc pl-5">
                {model.intendedUse.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>

            <div className="border border-[#e3d1b2] bg-amber-soft/60 p-5 rounded-[2px]">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.07em] text-amber mb-3">
                Limitations &amp; out of scope
              </h3>
              <ul className="space-y-2 text-[13.5px] leading-[1.6] text-ink-secondary list-disc pl-5">
                {model.outOfScope.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>

            <div className="border border-border bg-paper p-5 rounded-[2px]">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted mb-3">
                Planned training datasets
              </h3>
              <ul className="space-y-2 text-[13.5px] leading-[1.6] text-ink-secondary list-disc pl-5">
                {model.datasets.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <Link
                href="/datasets"
                className="mt-4 inline-block font-mono text-[11.5px] text-navy editorial-link"
              >
                Inspect dataset governance →
              </Link>
            </div>
          </aside>
        </div>
      </SectionBand>
    </>
  );
}
