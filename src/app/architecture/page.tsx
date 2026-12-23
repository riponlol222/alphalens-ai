import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

export const metadata: Metadata = {
  title: "Cloud Architecture",
  description: "End-to-end target AWS architecture covering S3 pipelines, EC2 G5/G6e training, MLflow, vLLM serving, and VPC security.",
};

const FLOW_STEPS = [
  { index: "01", title: "Ingestion & Licensing Gate", body: "Commercial dataset rights verified before any scheduled loader pushes immutable raw artifacts into Amazon S3." },
  { index: "02", title: "Point-in-Time Lake", body: "Separate S3 prefixes isolate raw archives, chronological temporal splits (with embargo gaps), and versioned model checkpoints." },
  { index: "03", title: "GPU Training & Tracking", body: "Ephemeral EC2 G5/G6e nodes or SageMaker AI jobs execute reproducible PyTorch/PEFT runs logged to MLflow with dataset hashes." },
  { index: "04", title: "Model Serving & API", body: "Approved artifacts move to vLLM or ONNX Runtime behind FastAPI, Amazon Cognito JWT verification, and PostgreSQL state on RDS." },
];

export default function ArchitecturePage() {
  return (
    <>
      <PageHeader
        eyebrow="Infrastructure · Architecture"
        title="Target AWS cloud architecture"
        lead="Single-account, VPC-isolated reference topology designed to keep early-stage GPU compute ephemeral, reproducible, encrypted at rest, and tightly cost-capped."
        status="Design baseline"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }, { label: "Cloud Architecture" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <ArchitectureDiagram />
      </SectionBand>

      <SectionBand surface="alabaster">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FLOW_STEPS.map((step) => (
            <div key={step.index} className="pt-4 border-t border-border-warm">
              <span className="font-mono text-[11px] text-ink-muted">{step.index}</span>
              <h2 className="mt-2 text-[15.5px] font-semibold text-ink">{step.title}</h2>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-secondary">{step.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-6 text-[14px] font-medium">
          <Link href="/security" className="editorial-link text-ink">
            Review security controls →
          </Link>
          <Link href="/gpu-computing" className="editorial-link text-ink">
            Inspect GPU budget planner →
          </Link>
        </div>
      </SectionBand>
    </>
  );
}
