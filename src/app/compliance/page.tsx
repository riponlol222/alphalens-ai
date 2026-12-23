import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SectionBand } from "@/components/SectionBand";

export const metadata: Metadata = {
  title: "Compliance & Risk Disclosure",
  description: "Regulatory boundaries, India/SEBI approval gates, and quantitative ML risk disclosures for AlphaLens AI.",
};

export default function CompliancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal · Compliance & Risk"
        title="Compliance & Risk Disclosure"
        lead="Financial markets involve substantial risk of loss. AlphaLens AI separates software research infrastructure from regulated automated execution and personalized advisory services."
        status="Mandatory disclosure"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Legal" }, { label: "Compliance & Risk" }]}
      />

      <SectionBand surface="paper" bordered={false}>
        <div className="max-w-[78ch] space-y-8 text-[14.5px] leading-[1.75] text-ink-secondary">
          <div className="border-l-2 border-amber bg-amber-soft px-5 py-4">
            <strong className="text-amber font-semibold">Regulatory boundary (India):</strong>{" "}
            Initial platform scope is limited to financial research tools, historical backtesting,
            portfolio analytics, and simulated paper trading. Real-money automated trading and
            personalized investment advisory will be introduced only subject to applicable SEBI,
            exchange, and jurisdictional approvals.
          </div>

          <section>
            <h2 className="font-serif text-[22px] font-normal text-ink mb-2">
              1. Machine learning &amp; quantitative model risk
            </h2>
            <p>
              Statistical models trained on historical financial data can fail abruptly during
              structural market breaks, liquidity crises, policy shocks, or regime changes. No model
              output guarantees future performance, profitability, or downside protection.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[22px] font-normal text-ink mb-2">
              2. Backtesting &amp; simulation limitations
            </h2>
            <p>
              Hypothetical or simulated backtest results benefit from hindsight, simplified fill
              models, and finite historical samples. Even with transaction-cost assumptions and
              embargo gaps, simulated returns do not represent actual live trading results.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[22px] font-normal text-ink mb-2">
              3. Language model hallucination risk
            </h2>
            <p>
              Domain-adapted language models (Quant-1 Base / Pro) are intended strictly as
              citation-linked research aids. Analysts must verify all extracted financial figures
              against primary regulatory filings and official disclosures.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[22px] font-normal text-ink mb-2">
              4. Dataset &amp; open-weight licensing compliance
            </h2>
            <p>
              AlphaLens AI intends to ingest only datasets and open-weight base models whose licenses
              explicitly permit the intended commercial research or SaaS use case.
            </p>
          </section>
        </div>
      </SectionBand>
    </>
  );
}
