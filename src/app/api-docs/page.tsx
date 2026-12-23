import type { Metadata } from "next";
import { API_ENDPOINTS } from "@/data/development";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "API Documentation",
  description: "Draft v1 REST API specification for AlphaLens AI model inference and risk endpoints.",
};

export default function ApiDocsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Developer · API Reference"
        title="AlphaLens AI API (Draft v1 specification)"
        lead="Planned REST interface exposing versioned Quant-1 inference, sentiment scoring, and portfolio risk computations. Endpoints below are contract drafts and are not yet deployed live."
        status="Draft spec · Not live"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Developer" }, { label: "API Documentation" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="space-y-8">
          <div className="p-4 border border-border bg-alabaster rounded-[2px] font-mono text-[12px] text-ink-secondary flex flex-wrap justify-between gap-2">
            <span>Planned base URL: https://api.alphalensai.site/v1</span>
            <span>Auth scheme: Amazon Cognito / Bearer API key</span>
          </div>

          {API_ENDPOINTS.map((ep) => (
            <article key={ep.path} className="border border-border rounded-[2px] overflow-hidden">
              <div className="px-5 py-3.5 bg-alabaster border-b border-border flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-2 py-0.5 font-mono text-[11px] font-semibold rounded-[2px] border ${
                      ep.method === "GET"
                        ? "bg-forest-soft text-forest border-[#bfd6cb]"
                        : "bg-navy-soft text-navy border-[#c5d1e0]"
                    }`}
                  >
                    {ep.method}
                  </span>
                  <code className="font-mono text-[13.5px] font-medium text-ink">
                    {ep.path}
                  </code>
                </div>
                <StatusBadge tone="neutral">{ep.model}</StatusBadge>
              </div>
              <div className="p-5 space-y-4">
                <p className="text-[14px] text-ink-secondary">{ep.summary}</p>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted mb-1.5">
                      Request example
                    </p>
                    <pre className="p-3.5 bg-alabaster border border-border-subtle font-mono text-[12px] leading-[1.55] text-ink overflow-x-auto">
                      {ep.requestExample}
                    </pre>
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-muted mb-1.5">
                      Pre-launch / draft response
                    </p>
                    <pre className="p-3.5 bg-panel border border-border-subtle font-mono text-[12px] leading-[1.55] text-ink-secondary overflow-x-auto">
                      {ep.responseExample}
                    </pre>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionBand>
    </>
  );
}
