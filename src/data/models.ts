export interface QuantTask {
  id: string;
  name: string;
  domain: string;
  description: string;
  targetOutput: string;
  primaryData: string;
}

export interface ModelVersion {
  slug: string;
  name: string;
  family: "Quant-1" | "Quant-2";
  parameterCount: string;
  trainingMethod: string;
  computeTarget: string;
  status: "Local baseline" | "Planned" | "Future research";
  targetRelease: string;
  priority: string;
  summary: string;
  intendedUse: string[];
  outOfScope: string[];
  datasets: string[];
  evaluationPlan: {
    metric: string;
    baseline: string;
    result: string;
  }[];
  versionHistory: {
    version: string;
    date: string;
    note: string;
  }[];
  architectureNotes: string;
}

export const QUANT_TASKS: QuantTask[] = [
  {
    id: "forecast",
    name: "Quant-1 Forecast",
    domain: "Time-series",
    description:
      "Probabilistic financial time-series forecasting focused on return distributions, volatility bands, and regime transitions rather than single-point price claims.",
    targetOutput: "Quantile distribution & realized-vol forecast",
    primaryData: "Historical OHLCV, technical indicators, economic indicators",
  },
  {
    id: "sentiment",
    name: "Quant-1 Sentiment",
    domain: "NLP classification",
    description:
      "Timestamp-aligned sentiment scoring across corporate disclosures, earnings transcripts, and licensed financial news feeds with strict publication-time cutoffs.",
    targetOutput: "Calibrated polarity, uncertainty & event tags",
    primaryData: "Financial news, company financial reports",
  },
  {
    id: "risk",
    name: "Quant-1 Risk",
    domain: "Portfolio modeling",
    description:
      "Covariance estimation, tail-risk stress diagnostics, factor exposure breakdown, and volatility-adjusted position sizing boundaries.",
    targetOutput: "VaR / CVaR estimates & correlation regime flags",
    primaryData: "Portfolio datasets, OHLCV, economic indicators",
  },
  {
    id: "llm",
    name: "Quant-1 LLM",
    domain: "Domain language model",
    description:
      "Fine-tuned open-weight language model adapted for grounded financial document retrieval, ratio explanation, and research synthesis — citing source passages.",
    targetOutput: "Citation-linked research summaries & structured extraction",
    primaryData: "Company reports, financial research documents",
  },
  {
    id: "vision",
    name: "Quant-1 Vision",
    domain: "Visual pattern research",
    description:
      "Exploratory research into structured chart-representation encoders evaluated strictly against numerical time-series baselines to confirm incremental signal.",
    targetOutput: "Comparative representation benchmarks",
    primaryData: "Historical OHLCV rendered windows, technical indicators",
  },
  {
    id: "strategy",
    name: "Quant-1 Strategy",
    domain: "Systematic research",
    description:
      "Research framework coupling forecast, sentiment, and risk signals with realistic slippage, brokerage, and turnover penalties in walk-forward simulations.",
    targetOutput: "Backtest diagnostics & drawdown attribution",
    primaryData: "Combined licensed series & order-book microstructure",
  },
];

export const MODEL_REGISTRY: ModelVersion[] = [
  {
    slug: "quant-1-nano",
    name: "Quant-1 Nano",
    family: "Quant-1",
    parameterCount: "100M–500M",
    trainingMethod: "Custom time-series model",
    computeTarget: "AWS EC2 G5 (1× NVIDIA A10G, 24GB)",
    status: "Local baseline",
    targetRelease: "February 2027",
    priority: "Phase 1 — First custom baseline",
    summary:
      "Compact encoder trained from scratch on licensed historical OHLCV and macroeconomic series. Designed to validate data pipelines, leakage guards, and baseline forecasting metrics before larger compute commitments.",
    architectureNotes:
      "Proposed patch-based temporal transformer or dilated convolutional-attention hybrid with probabilistic quantile heads. Exact layer width and context horizon will be finalized after dataset acquisition and exploratory autocorrelation analysis.",
    intendedUse: [
      "End-to-end validation of S3 temporal data splits and embargo windows",
      "Volatility and distribution forecasting research benchmarks",
      "Reproducible comparison against simple linear, ARIMA, and GBDT baselines",
      "Cost-controlled training experiment on single-GPU G5 instances",
    ],
    outOfScope: [
      "Live real-money execution without broker integration and regulatory review",
      "Deterministic single-price prediction claims",
      "Personalized retail investment recommendations",
    ],
    datasets: [
      "Historical OHLCV (commercial license pending verification)",
      "Technical indicators derived strictly inside training fold boundaries",
      "Economic indicators aligned to historical release timestamps",
    ],
    evaluationPlan: [
      { metric: "CRPS / Pinball loss (quantile forecast)", baseline: "GARCH / Historical Quantile", result: "Pending training run" },
      { metric: "Out-of-sample directional AUC", baseline: "Logistic / LightGBM baseline", result: "Pending training run" },
      { metric: "Realized vs predicted volatility RMSE", baseline: "EWMA (λ = 0.94)", result: "Pending training run" },
      { metric: "Inference p95 latency (ONNX / CPU & A10G)", baseline: "Target < 100ms batch", result: "Pending benchmark" },
    ],
    versionHistory: [
      { version: "0.0.1-spec", date: "2026-12-21", note: "Initial model card specification created. No training executed." },
    ],
  },
  {
    slug: "quant-1-small",
    name: "Quant-1 Small",
    family: "Quant-1",
    parameterCount: "0.5B–1.5B",
    trainingMethod: "Fine-tuning",
    computeTarget: "AWS EC2 G5 (1× NVIDIA A10G, 24GB)",
    status: "Planned",
    targetRelease: "March 2027",
    priority: "Phase 2 — Alpha prototype",
    summary:
      "Mid-weight domain fine-tuned model supporting early financial news sentiment scoring, structured filing classification, and integration into the Alpha backtesting engine.",
    architectureNotes:
      "Full-parameter or adapter fine-tuning of a commercially permissive open-weight 0.5B–1.5B backbone (exact base model license to be audited prior to ingestion). Optimized for fast low-cost inference.",
    intendedUse: [
      "Timestamp-safe sentiment scoring across licensed news archives",
      "Filing and earnings-release event taxonomy tagging",
      "Integration testing with the AlphaLens AI Alpha paper-trading simulator",
    ],
    outOfScope: [
      "Autonomous portfolio rebalancing on live capital",
      "Unverified generation of financial advice or regulatory filings",
    ],
    datasets: [
      "Financial news corpus with exact publication UTC timestamps",
      "Company financial reports (structured filings, license audit required)",
      "Annotated sentiment calibration holdout split",
    ],
    evaluationPlan: [
      { metric: "Macro F1 on out-of-time sentiment split", baseline: "Lexicon & base encoder", result: "Pending training run" },
      { metric: "Expected Calibration Error (ECE)", baseline: "Temperature-scaled baseline", result: "Pending training run" },
      { metric: "Throughput (docs / sec on A10G)", baseline: "Target TBD after profiling", result: "Pending benchmark" },
    ],
    versionHistory: [
      { version: "0.0.1-spec", date: "2026-12-21", note: "Initial model card draft registered prior to dataset acquisition." },
    ],
  },
  {
    slug: "quant-1-base",
    name: "Quant-1 Base",
    family: "Quant-1",
    parameterCount: "3B",
    trainingMethod: "LoRA / QLoRA",
    computeTarget: "AWS EC2 G5 / G6e (A10G 24GB or L40S 48GB)",
    status: "Planned",
    targetRelease: "April 2027",
    priority: "Phase 3 — Private beta assistant",
    summary:
      "Parameter-efficient fine-tuned 3B research assistant grounded in financial retrieval corpora, designed for private-beta document synthesis and quantitative workflow queries.",
    architectureNotes:
      "4-bit QLoRA / LoRA adapters trained via Hugging Face Transformers and PEFT over a commercially permitted open-weight 3B base model, evaluated strictly with retrieval grounding and citation verification.",
    intendedUse: [
      "Grounded Q&A over uploaded financial statements and research notes",
      "Drafting structured memo summaries with explicit source citations",
      "Assisting quantitative analysts in inspecting backtest diagnostics",
    ],
    outOfScope: [
      "Direct trade execution prompts without human review",
      "Guaranteeing factual accuracy without retrieval source verification",
      "Replacing licensed human financial advisors",
    ],
    datasets: [
      "Financial research documents (commercial redistribution verified)",
      "Company annual & quarterly reports (temporal cutoff tracked)",
      "Synthetic-free human-reviewed instruction evaluation set",
    ],
    evaluationPlan: [
      { metric: "Citation grounding precision", baseline: "Base open-weight 3B + RAG", result: "Pending training run" },
      { metric: "Financial ratio extraction exact-match", baseline: "Prompted base model", result: "Pending training run" },
      { metric: "Abstention rate on unanswerable prompts", baseline: "Target high abstention", result: "Pending evaluation" },
    ],
    versionHistory: [
      { version: "0.0.1-spec", date: "2026-12-21", note: "Architecture & QLoRA evaluation plan documented. Pending GPU quota." },
    ],
  },
  {
    slug: "quant-1-pro",
    name: "Quant-1 Pro",
    family: "Quant-1",
    parameterCount: "7B–8B",
    trainingMethod: "Domain-specific fine-tuning",
    computeTarget: "AWS EC2 G6e (NVIDIA L40S, 48GB)",
    status: "Planned",
    targetRelease: "June 2027",
    priority: "Phase 4 — Public v1.0 research release",
    summary:
      "Flagship v1.0 domain-adapted 7B–8B model targeted for public research and analytics platform launch, combining deeper multi-document reasoning with quantized vLLM serving.",
    architectureNotes:
      "Continued domain adaptation and supervised fine-tuning on commercially permissible 7B–8B open weights using EC2 G6e (L40S 48GB) instances. Served via vLLM with strict token quotas and citation enforcement.",
    intendedUse: [
      "Multi-document fundamental and macro research synthesis",
      "Structured risk-factor extraction across earnings seasons",
      "API-accessible research inference for institutional evaluation",
    ],
    outOfScope: [
      "Real-money automated trading decisions without regulatory approval",
      "Unmonitored production deployment lacking drift and hallucination gates",
    ],
    datasets: [
      "Multi-year licensed filings and corporate disclosures",
      "Curated macroeconomic policy documents",
      "Internal domain-specific QA pairs audited for look-ahead leakage",
    ],
    evaluationPlan: [
      { metric: "Long-context financial QA accuracy", baseline: "Quant-1 Base & un-tuned 7B–8B", result: "Pending training run" },
      { metric: "Temporal leakage audit pass rate", baseline: "100% chronological cutoff required", result: "Pending audit" },
      { metric: "vLLM cost per 1M output tokens (L40S)", baseline: "Target TBD after load test", result: "Pending benchmark" },
    ],
    versionHistory: [
      { version: "0.0.1-spec", date: "2026-12-21", note: "Target June 2027 release defined in master plan. Pre-launch status." },
    ],
  },
  {
    slug: "quant-2",
    name: "Quant-2",
    family: "Quant-2",
    parameterCount: "14B+",
    trainingMethod: "Future research",
    computeTarget: "AWS EC2 P4d / P5 (pending funding & benchmarks)",
    status: "Future research",
    targetRelease: "December 2027",
    priority: "Phase 5 — Conditional scaling research",
    summary:
      "Long-horizon scaling study investigating whether 14B+ multi-task financial models yield statistically meaningful gains over smaller specialized Quant-1 models after accounting for inference cost.",
    architectureNotes:
      "Distributed training via FSDP / DeepSpeed on P4d (A100) or P5 (H100) instances only if Quant-1 benchmarks justify the capital expenditure and dedicated funding/credits are secured.",
    intendedUse: [
      "Scaling-law experiments comparing generalist vs specialized financial models",
      "Cross-modal research linking filings, time-series, and order-book features",
    ],
    outOfScope: [
      "Short-term MVP launch dependencies",
      "Unfunded compute execution prior to validated Quant-1 ROI",
    ],
    datasets: [
      "Expanded licensed global equities, fixed income, and macro archives",
      "Historical order-book microstructure datasets (subject to cost review)",
    ],
    evaluationPlan: [
      { metric: "Marginal Sharpe/calibration gain per compute dollar", baseline: "Quant-1 Pro specialized ensemble", result: "Not scheduled" },
      { metric: "Distributed training MFU efficiency", baseline: "FSDP / DeepSpeed baseline", result: "Not scheduled" },
    ],
    versionHistory: [
      { version: "0.0.1-concept", date: "2026-12-21", note: "Recorded strictly as future research pending Quant-1 evaluation." },
    ],
  },
];

export function getModelBySlug(slug: string): ModelVersion | undefined {
  return MODEL_REGISTRY.find((m) => m.slug === slug);
}
