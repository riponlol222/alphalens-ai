import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Technical Documentation",
  description: "Engineering handbook covering repository layout, temporal split contracts, MLflow logging, and GPU cost guardrails.",
};

export default function DocsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Developer · Technical Docs"
        title="Engineering handbook (Pre-launch baseline)"
        lead="Proposed conventions governing repository organization, reproducible MLflow experiment tracking, point-in-time dataset contracts, and AWS cost-safety automation."
        status="Draft baseline"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Developer" }, { label: "Technical Docs" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="max-w-[82ch] space-y-12">
          <section className="space-y-3">
            <h2 className="font-serif text-[23px] font-normal text-ink">
              1. Planned repository layout
            </h2>
            <pre className="p-4 bg-alabaster border border-border font-mono text-[12.5px] leading-[1.65] text-ink overflow-x-auto">
{`alphalensai/
├── apps/
│   ├── web/            # Next.js + TypeScript institutional site & Terminal UI
│   └── api/            # FastAPI gateway, auth validation, risk endpoints
├── ml/
│   ├── datasets/       # Point-in-time S3 loaders & temporal split guards
│   ├── models/         # Quant-1 Nano PyTorch code & PEFT/QLoRA configs
│   ├── eval/           # Baseline comparators, calibration & leakage audits
│   └── serving/        # vLLM & ONNX Runtime export scripts
└── infra/
    ├── terraform/      # VPC, IAM least-privilege, S3 KMS, RDS, CloudWatch
    └── docker/         # Reproducible CPU/GPU container definitions`}
            </pre>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-[23px] font-normal text-ink">
              2. Mandatory MLflow run metadata
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Before any model run is cited in public model cards or documentation, the MLflow run
              must capture the exact S3 dataset manifest SHA-256 hash, chronological cutoff dates,
              random seed, git commit SHA, EC2 instance type, wall-clock duration, and baseline
              metric comparison under identical split boundaries.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-[23px] font-normal text-ink">
              3. GPU cost-control runbook
            </h2>
            <ul className="space-y-2 text-[14.5px] leading-[1.65] text-ink-secondary list-disc pl-5">
              <li>Smoke-test dataset loaders and training step logic on local CPU or small sample slices prior to launching EC2 G5/G6e instances.</li>
              <li>Attach CloudWatch idle-GPU alarms and automatic shutdown timers to prevent orphaned training instances.</li>
              <li>Configure AWS Budgets email alerts at 25%, 50%, 75%, and 90% of expected credit balances.</li>
              <li>Save resumable optimizer checkpoints to S3 before long runs to tolerate Spot interruptions where applicable.</li>
            </ul>
            <p className="pt-2 text-[13.5px] text-ink-muted">
              Related specs:{" "}
              <Link href="/datasets" className="editorial-link text-navy">Dataset governance</Link> ·{" "}
              <Link href="/architecture" className="editorial-link text-navy">Cloud architecture</Link> ·{" "}
              <Link href="/gpu-computing" className="editorial-link text-navy">GPU budget calculator</Link>
            </p>
          </section>
        </div>
      </SectionBand>
    </>
  );
}
