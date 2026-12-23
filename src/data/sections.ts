export const LABS_TRAINING_POLICY = [
  { parameter: "Numerical precision", standard: "BF16 / FP16 mixed precision (FP32 master where required)", rationale: "Halves activation memory on A10G / L40S without numerical drift." },
  { parameter: "Determinism & seeding", standard: "Fixed seed logged alongside git SHA & library versions", rationale: "Allows exact rerun audit of published evaluation tables." },
  { parameter: "Checkpointing cadence", standard: "Resumable optimizer + adapter snapshots synced to S3", rationale: "Protects early GPU budgets against Spot preemption or failures." },
  { parameter: "Gradient & loss guards", standard: "Norm clipping + NaN/Inf early-abort hook", rationale: "Terminates unstable runs automatically before wasting GPU hours." },
  { parameter: "Baseline requirement", standard: "Must run simple non-DL comparator on identical split", rationale: "Prevents claiming deep-learning gains without statistical lift." },
  { parameter: "Abort / cost cap", standard: "Hard wall-clock runtime ceiling per EC2 run", rationale: "Eliminates orphaned GPU spend under AWS credit scenarios." },
];

export const MODEL_LICENSE_CHECKLIST = [
  { check: "Commercial SaaS & API rights", requirement: "Permits hosted inference and commercial product integration without revenue blockers." },
  { check: "Derivative weights & adapters", requirement: "Explicitly allows redistribution or private deployment of LoRA/QLoRA fine-tuned weights." },
  { check: "Attribution & notice compliance", requirement: "Exact NOTICE / LICENSE text preserved inside model card and repository root." },
  { check: "No restricted benchmark leakage", requirement: "Training corpora verified free of target holdout periods where documentation permits." },
];

export const SCALING_DECISION_GATES = [
  { tier: "Quant-1 Nano (100M–500M)", gate: "Beats GARCH / EWMA / LightGBM on out-of-sample CRPS or volatility RMSE across embargoed windows." },
  { tier: "Quant-1 Small (0.5B–1.5B)", gate: "Improves Macro F1 and calibration ECE over lexicon & base encoder on timestamped news holdout." },
  { tier: "Quant-1 Base (3B QLoRA)", gate: "Raises citation grounding precision and abstention rate over prompted base 3B + RAG." },
  { tier: "Quant-1 Pro (7B–8B)", gate: "Demonstrates measurable long-context QA accuracy lift justifying L40S serving cost per 1M tokens." },
  { tier: "Quant-2 (14B+ future)", gate: "Deferred unless Quant-1 ensemble plateaus AND dedicated P4d/P5 funding/credits are secured." },
];

export const DATA_QUALITY_CONTRACTS = [
  { rule: "Point-in-time corporate actions", detail: "Splits, bonuses, and dividends applied only as of effective date without retroactive look-ahead leaks." },
  { rule: "Survivorship bias tracking", detail: "Delisted instruments retained in historical evaluation universes whenever vendor licensing supports it." },
  { rule: "Missing-bar & halt handling", detail: "No forward-filled synthetic prices used as tradable bars; exchange halts explicitly flagged." },
  { rule: "Macroeconomic revision vintages", detail: "Initial-release values separated from revised series where licensing provides vintage archives." },
  { rule: "Immutable manifest hashing", detail: "Every processed S3 snapshot emits a SHA-256 checksum recorded verbatim in the matching MLflow run." },
  { rule: "Commercial redistribution audit", detail: "Vendor terms verified for internal model training, derived scores, and API output exposure." },
];

export const GPU_VRAM_SIZING = [
  { workload: "Quant-1 Nano (100M–500M) full train", precision: "BF16 / FP32", estVram: "~4–12 GB", instanceFit: "EC2 G5 (A10G, 24 GB)" },
  { workload: "Quant-1 Small (0.5B–1.5B) fine-tune", precision: "BF16 + grad ckpt", estVram: "~10–20 GB", instanceFit: "EC2 G5 (A10G, 24 GB)" },
  { workload: "Quant-1 Base (3B) QLoRA adapter", precision: "4-bit NF4 + BF16", estVram: "~10–18 GB", instanceFit: "EC2 G5 (A10G, 24 GB)" },
  { workload: "Quant-1 Pro (7B–8B) SFT / vLLM eval", precision: "4-bit / BF16", estVram: "~24–44 GB", instanceFit: "EC2 G6e (L40S, 48 GB)" },
  { workload: "Quant-2 (14B+) future scaling study", precision: "FSDP sharded", estVram: "80 GB+ multi-GPU", instanceFit: "EC2 P4d / P5 (deferred)" },
];

export const BUDGET_GUARDRAILS = [
  { threshold: "25% budget used", action: "Automated AWS Budgets notice to founder inbox; verify idle volumes." },
  { threshold: "50% budget used", action: "Mid-credit audit comparing logged MLflow run hours vs model gains." },
  { threshold: "75% budget used", action: "Freeze exploratory sweeps; reserve remaining balance for evaluation & demo." },
  { threshold: "90% budget used", action: "Suspend non-essential GPU jobs; retain only lightweight static/API hosting." },
];

export const THREAT_MODEL_ROWS = [
  { threat: "Runaway / orphaned GPU billing", surface: "EC2 G5 / G6e", mitigation: "Wall-clock job caps, CloudWatch idle-GPU shutdown alarms, AWS Budgets alerts.", status: "Design Baseline" },
  { threat: "Leaked API or DB credentials", surface: "GitHub / containers", mitigation: "Secrets Manager injection, pre-commit secret scanning, short-lived IAM roles.", status: "Planned" },
  { threat: "Cross-fold temporal data leakage", surface: "ML pipelines", mitigation: "Read-only raw S3 prefix, enforced cutoff assertions, automated embargo tests.", status: "Design Baseline" },
  { threat: "Unauthorized API / brute-force traffic", surface: "FastAPI edge", mitigation: "Cognito JWT auth, per-key rate limits, strict request schema validation.", status: "Planned" },
  { threat: "Unreviewed container / supply-chain CVE", surface: "ECR / CI/CD", mitigation: "Pinned lockfiles, image digest signing, ECR vulnerability scans before deploy.", status: "Planned" },
];

export const AWS_REVIEWER_INDEX = [
  { topic: "Startup identity, founder & contact", route: "/about", note: "AlphaLens AI profile, Ripon Mallick, custom domain email & draft AWS brief." },
  { topic: "Technical justification for GPU compute", route: "/labs", note: "Quant-1 custom model architecture, training methodology & lifecycle." },
  { topic: "EC2 GPU families & credit spending plan", route: "/gpu-computing", note: "G5/G6e/P4d/P5 roadmap, interactive calculator & $5K allocation breakdown." },
  { topic: "Cloud topology & security posture", route: "/architecture", note: "End-to-end AWS VPC schematic (S3, EC2, SageMaker AI, MLflow, RDS, Cognito)." },
  { topic: "Model cards & research honesty", route: "/models", note: "Five dedicated model cards with pending evaluations & anti-leakage rules." },
  { topic: "Verified execution tracker", route: "/achievements", note: "Transparent 16-item milestone ledger (4/16 verified, 12 pending)." },
];
