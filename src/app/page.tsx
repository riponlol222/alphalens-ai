import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DIVISIONS } from "@/data/site";
import { PRODUCT_PLATES } from "@/data/products";
import { MODEL_REGISTRY } from "@/data/models";
import { MILESTONES, ROADMAP_PHASES, VERIFIED_MILESTONE_COUNT } from "@/data/development";
import { SectionBand } from "@/components/SectionBand";
import { StatusBadge } from "@/components/StatusBadge";
import { GpuBudgetCalculator } from "@/components/GpuBudgetCalculator";
import { ResearchWorkbench } from "@/components/ResearchWorkbench";

const PILLARS = [
  {
    index: "01",
    title: "Small models before scaling",
    description:
      "Start with compact 100M–500M custom time-series models on AWS EC2 G5 before committing compute to 7B–8B fine-tuning or 14B+ research.",
  },
  {
    index: "02",
    title: "Leakage-controlled research",
    description:
      "Strict chronological splits, embargo gaps, and publication-timestamp alignment across licensed OHLCV, news, filings, and macro series.",
  },
  {
    index: "03",
    title: "Compliance-gated release",
    description:
      "Initial v1.0 focuses on research, backtesting, portfolio analytics, and paper simulation. Live execution and advisory await regulatory approval.",
  },
];

const BUILT_TODAY = [
  {
    index: "01",
    tag: "BUILT & EXECUTED",
    title: "Quant-1 Nano Baseline (PyTorch + MLflow)",
    detail:
      "6 real hyperparameter runs logged in ml/mlflow.db on NVIDIA RTX 3070 using embargoed ^NSEI splits (0.0522–0.0543 holdout vol RMSE vs 0.0611 EWMA).",
    href: "/research",
    cta: "Open Research Lab →",
  },
  {
    index: "02",
    tag: "BUILT & INTERACTIVE",
    title: "Institutional Platform & Planning Tools",
    detail:
      "41-route Next.js site with interactive AWS GPU credit calculator, Terminal layout & JSON spec preview, 5 model cards, and 16-item milestone ledger.",
    href: "/terminal",
    cta: "Inspect Terminal spec →",
  },
  {
    index: "03",
    tag: "SPEC & BLUEPRINT READY",
    title: "Architecture, Cost & Regulatory Specs",
    detail:
      "10 monochrome technical plates, 6 engineering flow diagrams, AWS VPC/IAM security model, draft v1 REST schemas, and strict SEBI execution gates.",
    href: "/architecture",
    cta: "View AWS topology →",
  },
];

const TARGET_MARKET = [
  {
    index: "01",
    segment: "Independent Quant Analysts",
    model: "SaaS Subscription",
    summary:
      "Research Terminal workspace, cost-aware walk-forward backtests, portfolio risk analytics, and citation-linked corporate filing summaries.",
    href: "/pricing",
    cta: "View indicative tiers →",
  },
  {
    index: "02",
    segment: "Fintech & Engineering Teams",
    model: "Usage-Based REST API",
    summary:
      "Metered programmatic endpoints (/v1/forecast, /v1/sentiment, /v1/risk/portfolio) built for integration into internal research stacks.",
    href: "/api-docs",
    cta: "Inspect draft API spec →",
  },
  {
    index: "03",
    segment: "Research Desks & Institutions",
    model: "Custom Workspaces (Post-v1.0)",
    summary:
      "Dedicated VPC-isolated deployments, custom dataset evaluation runs, and compliance-reviewed analytics workflows for professional teams.",
    href: "/business-model",
    cta: "Read business model →",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero — Transluce-inspired crisp white editorial split */}
      <section className="bg-paper border-b border-border-subtle">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-start gap-2.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                <span className="h-1.5 w-1.5 mt-[5px] bg-navy inline-block shrink-0" aria-hidden="true" />
                <span>AI Research &amp; Quantitative FinTech Startup · India</span>
              </div>

              <h1 className="font-sans text-[clamp(2.35rem,4.8vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink max-w-[16ch]">
                AI-native systems for quantitative financial research
              </h1>

              <p className="font-serif text-[18px] sm:text-[19px] leading-[1.6] text-ink-secondary max-w-[46ch]">
                AlphaLens AI is preparing proprietary time-series models, domain-adapted language
                systems, and risk analytics infrastructure built on Amazon Web Services.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[600px]">
                <Link
                  href="/research"
                  className="group block border border-[#bfd6cb] bg-forest-soft px-4 py-3.5 rounded-[2px] hover:border-forest transition-colors"
                >
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-forest">
                    Research Lab · Live Results
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-3">
                    <span className="block">
                      <span className="block text-[14.5px] font-semibold text-ink">
                        6 Real MLflow Runs Logged
                      </span>
                      <span className="block text-[12.5px] font-serif text-ink-secondary mt-0.5">
                        Quant-1 Nano baseline (RTX 3070)
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-forest shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>

                <Link
                  href="/roadmap"
                  className="group block border border-[#d6e0ec] bg-gradient-to-r from-[#eef3f9] to-[#f8fafc] px-4 py-3.5 rounded-[2px] hover:border-navy transition-colors"
                >
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-navy">
                    Master Plan
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-3">
                    <span className="block">
                      <span className="block text-[14.5px] font-semibold text-ink">
                        2027 Research Roadmap
                      </span>
                      <span className="block text-[12.5px] font-serif text-ink-secondary mt-0.5">
                        Foundation to Quant-1 Pro target
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-navy shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <img
                src="/images/hero-schematic.jpg"
                alt="Monochrome isometric technical line drawing of a layered computational research architecture"
                width={900}
                height={1200}
                className="w-full max-w-[390px] lg:max-w-[440px] h-auto mix-blend-multiply select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Statement & 01/02/03 Pillars — Vayo Capital-inspired alabaster */}
      <SectionBand surface="alabaster" bordered={false}>
        <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-ink-muted mb-5">
          AlphaLens AI — Quantitative Research &amp; Infrastructure
        </p>
        <h2 className="font-serif text-[clamp(1.75rem,3.1vw,2.6rem)] font-normal leading-[1.2] tracking-[-0.015em] text-ink max-w-[32ch]">
          We are building owned datasets, auditable model weights, and evaluation pipelines for
          market research — not a thin wrapper around third-party chat APIs.
        </h2>
        <p className="mt-5 text-[15.5px] leading-[1.65] text-ink-secondary max-w-[58ch]">
          Initial engineering focuses on India&apos;s market research ecosystem with future global
          expansion planned. No live trading results, accuracy claims, or customer metrics are
          published prior to verified execution.
        </p>
        <div className="mt-7 flex flex-wrap gap-6 text-[14px] font-medium text-ink">
          <Link href="/labs" className="editorial-link inline-flex items-center gap-1.5">
            Explore AI Labs <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link href="/architecture" className="editorial-link inline-flex items-center gap-1.5">
            Read cloud architecture <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-14 pt-10 border-t border-border-warm grid grid-cols-1 md:grid-cols-3 gap-10">
          {PILLARS.map((pillar) => (
            <div key={pillar.index}>
              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                {pillar.index}
              </span>
              <h3 className="mt-3 text-[16px] font-semibold text-ink tracking-[-0.01em]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-ink-secondary">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </SectionBand>

      {/* Featured Research Lab & Experiment Dashboard — Real MLflow Curves */}
      <SectionBand surface="paper" id="research-lab">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-forest">
                Featured · Research Lab &amp; Experiment Dashboard
              </p>
              <StatusBadge tone="forest">Real MLflow 3.19.0 runs</StatusBadge>
            </div>
            <h2 className="font-serif text-[clamp(1.65rem,2.7vw,2.2rem)] font-normal text-ink">
              Quant-1 Nano baseline results (local RTX 3070)
            </h2>
          </div>
          <Link href="/research" className="text-[13.5px] font-medium editorial-link text-ink whitespace-nowrap">
            Open full lab &amp; working papers →
          </Link>
        </div>

        <ResearchWorkbench />
      </SectionBand>

      {/* What We Have Built Today vs Product Roadmap */}
      <SectionBand surface="alabaster">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Verified Progress · Built vs Planned
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-normal text-ink">
              What AlphaLens AI has built today
            </h2>
          </div>
          <Link href="/achievements" className="text-[13.5px] font-medium editorial-link text-ink whitespace-nowrap">
            View {VERIFIED_MILESTONE_COUNT} / {MILESTONES.length} verified milestones →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border mb-14">
          {BUILT_TODAY.map((item) => (
            <Link
              key={item.index}
              href={item.href}
              className="group p-6 border-r border-b border-border bg-paper hover:bg-navy-soft/35 transition-colors flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-ink-muted">{item.index}</span>
                  <StatusBadge tone="forest">{item.tag}</StatusBadge>
                </div>
                <h3 className="mt-4 text-[16.5px] font-semibold text-ink group-hover:text-navy transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-secondary">
                  {item.detail}
                </p>
              </div>
              <span className="font-mono text-[12px] text-navy">{item.cta}</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pt-10 border-t border-border-warm">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Product Specifications &amp; Plates
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.55rem,2.4vw,2rem)] font-normal text-ink">
              Four core products &amp; technical blueprints
            </h2>
          </div>
          <p className="text-[13px] text-ink-muted max-w-[40ch]">
            Pre-launch architectural schematics and system diagrams — no fabricated live trading
            screenshots or synthetic profit curves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
          {PRODUCT_PLATES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group p-5 sm:p-6 border-r border-b border-border bg-paper hover:bg-alabaster/40 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-ink-muted">{item.plate}</span>
                <StatusBadge>{item.status}</StatusBadge>
              </div>
              <div className="border border-border-subtle bg-paper p-3 rounded-[2px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  width={1600}
                  height={900}
                  className="w-full h-auto mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.015]"
                />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-[16px] font-semibold text-ink group-hover:text-navy transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-ink-secondary">{item.subtitle}</p>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-navy shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </SectionBand>

      {/* Core Product Ecosystem — 6 unified divisions */}
      <SectionBand surface="paper">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Core Product Ecosystem
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] font-normal text-ink">
              Six divisions under one startup
            </h2>
          </div>
          <p className="text-[13.5px] text-ink-muted max-w-[38ch]">
            All six product and research capabilities operate inside AlphaLens AI rather than as
            separate companies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
          {DIVISIONS.map((div) => (
            <Link
              key={div.id}
              href={div.href}
              className="group p-6 border-r border-b border-border bg-paper hover:bg-alabaster/70 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {div.index}
                  </span>
                  <StatusBadge>{div.status}</StatusBadge>
                </div>
                <h3 className="mt-4 text-[16.5px] font-semibold text-ink group-hover:text-navy transition-colors">
                  {div.name}
                </h3>
                <p className="mt-1 font-mono text-[11.5px] text-ink-muted">
                  {div.role}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-secondary">
                  {div.summary}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11.5px] text-navy">
                View specification
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </SectionBand>

      {/* Quant-1 Model Registry Summary */}
      <SectionBand surface="alabaster">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              AlphaLens AI Labs
            </p>
            <h2 className="font-serif text-[clamp(1.6rem,2.5vw,2.1rem)] font-normal leading-[1.2] text-ink">
              Proposed Quant-1 model registry
            </h2>
            <p className="text-[14px] leading-[1.65] text-ink-secondary">
              Dedicated model cards track intended use, limitations, dataset categories, and
              evaluation baselines. No training runs have executed yet.
            </p>
            <div className="p-4 border border-border-warm bg-paper rounded-[2px] text-[12.5px] space-y-1.5">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-ink-muted">Local prototype runs</span>
                <span className="text-forest">6 logged (RTX 3070)</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-ink-muted">AWS GPU allocation</span>
                <span className="text-ink">Pending quota</span>
              </div>
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-ink-muted">Synthetic curves</span>
                <span className="text-forest">None displayed</span>
              </div>
            </div>
            <div className="pt-1 flex flex-wrap gap-5 text-[13.5px] font-medium">
              <Link href="/models" className="editorial-link text-ink">
                Full registry →
              </Link>
              <Link href="/research" className="editorial-link text-ink">
                Research workbench →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 border border-border bg-paper rounded-[2px] overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead>
                <tr className="border-b border-border bg-panel/60 font-mono text-[11px] uppercase tracking-[0.05em] text-ink-muted">
                  <th className="py-2.5 pl-5 pr-4 font-medium">Model</th>
                  <th className="py-2.5 px-4 font-medium">Parameters</th>
                  <th className="py-2.5 px-4 font-medium">Method</th>
                  <th className="py-2.5 px-4 font-medium">Target</th>
                  <th className="py-2.5 pl-4 pr-5 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {MODEL_REGISTRY.map((model) => (
                  <tr key={model.slug} className="hover:bg-alabaster/60 transition-colors">
                    <td className="py-3 pl-5 pr-4 font-medium">
                      <Link href={`/models/${model.slug}`} className="text-navy hover:underline">
                        {model.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 font-mono text-[12px] text-ink tabular-nums whitespace-nowrap">
                      {model.parameterCount}
                    </td>
                    <td className="py-3 px-4 text-ink-secondary">{model.trainingMethod}</td>
                    <td className="py-3 px-4 font-mono text-[12px] text-ink-muted whitespace-nowrap">
                      {model.targetRelease}
                    </td>
                    <td className="py-3 pl-4 pr-5 text-right">
                      <StatusBadge>{model.status}</StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionBand>

      {/* AWS Compute & Interactive GPU Budget Calculator */}
      <SectionBand surface="paper">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Cloud Compute Planning
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.6rem,2.5vw,2.1rem)] font-normal text-ink">
              AWS GPU budget calculator
            </h2>
          </div>
          <Link href="/gpu-computing" className="text-[13.5px] font-medium editorial-link text-ink">
            View EC2 GPU families &amp; $5K breakdown →
          </Link>
        </div>

        <GpuBudgetCalculator compact />
      </SectionBand>

      {/* Target Market & Commercial Model */}
      <SectionBand surface="alabaster">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                Target Market &amp; Commercial Model
              </p>
              <StatusBadge tone="neutral">Pre-revenue · Pricing TBD</StatusBadge>
            </div>
            <h2 className="font-serif text-[clamp(1.6rem,2.5vw,2.1rem)] font-normal text-ink">
              Who AlphaLens AI is built for
            </h2>
          </div>
          <Link href="/business-model" className="text-[13.5px] font-medium editorial-link text-ink whitespace-nowrap">
            Full revenue model →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-border">
          {TARGET_MARKET.map((item) => (
            <Link
              key={item.index}
              href={item.href}
              className="group p-6 border-r border-b border-border bg-paper hover:bg-navy-soft/35 transition-colors flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-ink-muted">{item.index}</span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.05em] text-navy border border-[#c5d1e0] bg-navy-soft px-2 py-0.5 rounded-[2px]">
                    {item.model}
                  </span>
                </div>
                <h3 className="mt-4 text-[16.5px] font-semibold text-ink group-hover:text-navy transition-colors">
                  {item.segment}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-ink-secondary">
                  {item.summary}
                </p>
              </div>
              <span className="font-mono text-[12px] text-navy">{item.cta}</span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-[12.5px] text-ink-muted max-w-[78ch]">
          Initial market focus: India, with future global expansion planned. Live automated
          brokerage execution and personalized investment advisory remain outside v1.0 until
          applicable regulatory approvals are obtained.
        </p>
      </SectionBand>

      {/* Roadmap Snapshot & Verified Milestone Counter */}
      <SectionBand surface="paper">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Schedule
                </p>
                <h2 className="mt-1.5 font-serif text-[26px] font-normal text-ink">
                  Development roadmap (2026–2027)
                </h2>
              </div>
              <Link href="/roadmap" className="text-[13.5px] font-medium editorial-link text-ink">
                Full roadmap →
              </Link>
            </div>
            <div className="border-t border-border divide-y divide-border-subtle">
              {ROADMAP_PHASES.map((phase) => (
                <div
                  key={phase.phase}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-3 font-mono text-[11.5px] text-ink-muted tabular-nums">
                    {phase.phase} · {phase.window}
                  </span>
                  <span className="sm:col-span-3 text-[14px] font-semibold text-ink">
                    {phase.title}
                  </span>
                  <span className="sm:col-span-6 text-[13.5px] text-ink-secondary">
                    {phase.focus}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-border bg-paper p-6 rounded-[2px] space-y-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Transparency Ledger
                </p>
                <h3 className="mt-2 font-serif text-[22px] font-normal text-ink">
                  Verified startup milestones
                </h3>
                <p className="mt-3 font-serif text-[42px] leading-none text-ink tabular-nums">
                  {VERIFIED_MILESTONE_COUNT}{" "}
                  <span className="text-[20px] text-ink-muted">/ {MILESTONES.length}</span>
                </p>
                <p className="mt-2 text-[13px] leading-[1.6] text-ink-secondary">
                  Items move from pending to verified only after documented evidence exists —
                  domain purchase, legal entity filing, licensed data acquisition, and MLflow runs.
                </p>
              </div>
              <div className="pt-4 border-t border-border-subtle flex flex-col gap-2.5">
                <Link
                  href="/achievements"
                  className="inline-flex justify-center items-center px-4 py-2 text-[13.5px] font-medium bg-navy text-paper hover:bg-navy-hover rounded-[2px] transition-colors"
                >
                  Inspect all 16 milestones
                </Link>
                <Link
                  href="/compliance"
                  className="inline-flex justify-center items-center px-4 py-2 text-[13.5px] font-medium border border-border text-ink hover:border-navy rounded-[2px] transition-colors"
                >
                  Compliance &amp; risk disclosure
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </SectionBand>
    </>
  );
}
