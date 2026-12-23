import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Pre-launch draft terms of service notice for AlphaLens AI.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal · Terms of Service"
        title="Terms of Service (Pre-launch draft)"
        lead="Governing notice for browsing AlphaLens AI pre-launch product specifications, research documentation, and illustrative infrastructure calculators."
        status="Pending legal review"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Legal" }, { label: "Terms of Service" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="max-w-[76ch] space-y-6 text-[14.5px] leading-[1.75] text-ink-secondary">
          <div className="border-l-2 border-navy bg-alabaster px-5 py-4 text-[13.5px]">
            Draft status: Binding commercial Terms of Service will be issued after formal entity
            incorporation and legal counsel review ahead of the June 2027 target release.
          </div>
          <section>
            <h2 className="font-serif text-[21px] font-normal text-ink mb-2">1. Informational &amp; planning content only</h2>
            <p>
              All model names, parameter counts, architecture diagrams, AWS cost estimates, and
              target dates are provisional planning proposals. They do not constitute contractual
              delivery commitments, SLA promises, or completed achievements.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-[21px] font-normal text-ink mb-2">2. No investment solicitation or advice</h2>
            <p>
              Nothing published on AlphaLens AI constitutes financial, legal, tax, or investment
              advice, nor a solicitation to buy, sell, or hold any security, derivative, or asset.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-[21px] font-normal text-ink mb-2">3. Third-party trademarks &amp; pricing</h2>
            <p>
              Amazon Web Services, AWS Activate, EC2, SageMaker AI, S3, and NVIDIA GPU product
              names belong to their respective owners. Illustrative hourly instance rates are
              editable estimates and may differ from official regional pricing.
            </p>
          </section>
        </div>
      </SectionBand>
    </>
  );
}
