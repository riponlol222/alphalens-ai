import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Pre-launch draft privacy policy notice for AlphaLens AI.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal · Privacy Policy"
        title="Privacy Policy (Pre-launch draft)"
        lead="This pre-launch site is informational and collects no personal data, cookies, analytics profiles, or form submissions to remote servers."
        status="Pending legal review"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Legal" }, { label: "Privacy Policy" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="max-w-[76ch] space-y-6 text-[14.5px] leading-[1.75] text-ink-secondary">
          <div className="border-l-2 border-navy bg-alabaster px-5 py-4 text-[13.5px]">
            Draft status: Final Privacy Policy aligned with India&apos;s Digital Personal Data
            Protection (DPDP) Act and applicable international frameworks will be reviewed by legal
            counsel prior to public backend deployment or user onboarding.
          </div>
          <section>
            <h2 className="font-serif text-[21px] font-normal text-ink mb-2">1. Current data collection</h2>
            <p>
              The interactive GPU budget calculator, model registry filters, research workbench, and
              early-access brief builder execute entirely inside your browser. Inputs entered into
              the early-access brief builder are formatted locally and are not transmitted or stored
              on AlphaLens AI servers.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-[21px] font-normal text-ink mb-2">2. Planned future data handling</h2>
            <p>
              Once accounts, waitlist storage, or API services launch, AlphaLens AI intends to enforce
              strict data minimization, encryption in transit (TLS 1.3) and at rest (AWS KMS),
              explicit consent records, and clear deletion mechanisms.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-[21px] font-normal text-ink mb-2">3. Financial &amp; brokerage credentials</h2>
            <p>
              AlphaLens AI does not request, store, or process brokerage passwords, trading PINs, or
              payment card credentials during pre-launch.
            </p>
          </section>
        </div>
      </SectionBand>
    </>
  );
}
