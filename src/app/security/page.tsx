import type { Metadata } from "next";
import Link from "next/link";
import { SECURITY_CONTROLS } from "@/data/infrastructure";
import { THREAT_MODEL_ROWS } from "@/data/sections";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { SecurityPerimeterDiagram } from "@/components/SectionDiagrams";
import { StatusBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Security",
  description: "Security perimeter plate, VPC isolation diagram, AWS IAM/KMS controls, and threat model baseline for AlphaLens AI.",
};

export default function SecurityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Infrastructure · Security"
        title="Security, access & billing guardrails"
        lead="Security controls are defined before cloud provisioning so raw datasets, model checkpoints, credentials, and GPU compute remain isolated and cost-bounded."
        status="Pre-audit baseline"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }, { label: "Security" }]}
        meta={[
          { label: "Encryption", value: "TLS 1.3 + KMS" },
          { label: "Identity", value: "IAM + Cognito MFA" },
          { label: "Network model", value: "Private VPC zones" },
          { label: "External audit", value: "Pending (pre-v1.0)" },
        ]}
      />

      {/* Technical Blueprint Plate */}
      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 border border-border bg-paper p-4 sm:p-6 rounded-[2px]">
            <img
              src="/images/plate-security.jpg"
              alt="Monochrome isometric cutaway technical drawing of three concentric perimeter walls protecting a central core"
              width={1600}
              height={900}
              className="w-full h-auto mix-blend-multiply select-none"
            />
            <div className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
              <span>PLATE 09 — Concentric perimeter &amp; checkpoint vault</span>
              <span>Conceptual illustration · Pre-audit design</span>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Defense in Depth
            </p>
            <h2 className="font-serif text-[25px] font-normal leading-[1.25] text-ink">
              Isolate raw financial archives and GPU compute behind offset access checkpoints
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-ink-secondary">
              Training workloads and database storage sit inside private subnets with no direct
              inbound internet exposure. Every transition across trust zones requires scoped IAM
              roles, Secrets Manager injection, or verified JWT tokens.
            </p>
            <Link href="/architecture" className="inline-block text-[13.5px] font-medium editorial-link text-ink">
              Inspect full AWS architecture →
            </Link>
          </div>
        </div>
      </SectionBand>

      {/* VPC Perimeter Diagram */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-6">
          Four-zone VPC isolation model
        </h2>
        <SecurityPerimeterDiagram />
      </SectionBand>

      {/* Controls Table */}
      <SectionBand surface="paper">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-5">
          Planned AWS security controls
        </h2>
        <div className="overflow-x-auto border border-border rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-alabaster border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Domain</th>
                <th className="py-2.5 px-4 font-medium">Planned control</th>
                <th className="py-2.5 px-4 font-medium">AWS service</th>
                <th className="py-2.5 px-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {SECURITY_CONTROLS.map((ctrl) => (
                <tr key={ctrl.domain}>
                  <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                    {ctrl.domain}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary max-w-[48ch]">
                    {ctrl.control}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[12px] text-navy whitespace-nowrap">
                    {ctrl.awsService}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <StatusBadge>{ctrl.status}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionBand>

      {/* Threat Model */}
      <SectionBand surface="alabaster">
        <h2 className="font-serif text-[24px] font-normal text-ink mb-5">
          Initial threat model &amp; mitigations
        </h2>
        <div className="overflow-x-auto border border-border bg-paper rounded-[2px]">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <thead>
              <tr className="bg-panel/60 border-b border-border font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                <th className="py-2.5 px-4 font-medium">Threat vector</th>
                <th className="py-2.5 px-4 font-medium">Surface</th>
                <th className="py-2.5 px-4 font-medium">Planned mitigation</th>
                <th className="py-2.5 px-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {THREAT_MODEL_ROWS.map((t) => (
                <tr key={t.threat}>
                  <td className="py-3.5 px-4 font-semibold text-ink whitespace-nowrap">
                    {t.threat}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11.5px] text-ink-muted whitespace-nowrap">
                    {t.surface}
                  </td>
                  <td className="py-3.5 px-4 text-ink-secondary">{t.mitigation}</td>
                  <td className="py-3.5 px-4 text-right">
                    <StatusBadge>{t.status}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-[13px] text-ink-muted max-w-[74ch]">
          Note: AlphaLens AI has not yet completed third-party penetration testing or SOC 2 / ISO
          27001 certification. No compliance badges are displayed prior to independent audit.
        </p>
      </SectionBand>
    </>
  );
}
