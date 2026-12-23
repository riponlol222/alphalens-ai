import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";

export const metadata: Metadata = {
  title: "Early Access",
  description: "Prepare a pre-launch early access inquiry for AlphaLens AI beta testing.",
};

export default function EarlyAccessPage() {
  return (
    <>
      <PageHeader
        eyebrow="Business · Early Access"
        title="Private beta & research access"
        lead="Selected researchers, independent developers, and cloud reviewers can prepare an early access brief ahead of the targeted April 2027 Private Beta."
        status="Intake setup pending"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Business" }, { label: "Early Access" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <EarlyAccessForm />
          </div>
          <aside className="lg:col-span-5 space-y-5">
            <div className="border border-border bg-alabaster p-5 rounded-[2px] space-y-3 text-[13.5px] leading-[1.65] text-ink-secondary">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.07em] text-ink-muted">
                Expected beta scope
              </h2>
              <p>
                Early testers will evaluate historical backtesting workflows, citation-grounded
                filing summaries (Quant-1 Base), and paper-trading risk diagnostics.
              </p>
              <p>
                Beta access does not include real-money brokerage execution or personalized
                investment recommendations.
              </p>
            </div>
            <div className="border border-border-subtle bg-paper p-5 rounded-[2px] font-mono text-[11.5px] text-ink-muted space-y-2">
              <div className="flex justify-between">
                <span>Alpha target</span>
                <span className="text-ink">March 2027</span>
              </div>
              <div className="flex justify-between">
                <span>Private beta target</span>
                <span className="text-ink">April 2027</span>
              </div>
              <div className="flex justify-between">
                <span>v1.0 target</span>
                <span className="text-ink">June 2027</span>
              </div>
            </div>
          </aside>
        </div>
      </SectionBand>
    </>
  );
}
