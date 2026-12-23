export interface GpuInstance {
  id: string;
  gpuModel: string;
  vram: string;
  ec2Family: string;
  stage: "Initial MVP" | "Scaling" | "Future Research";
  workload: string;
  illustrativeHourlyRate: number;
  notes: string;
}

export interface BudgetAllocationItem {
  category: string;
  amount: number;
  sharePct: number;
  purpose: string;
}

export interface DatasetCategory {
  id: string;
  name: string;
  purpose: string;
  primaryModels: string;
  licenseStatus: "Pending audit";
  leakageControl: string;
}

export interface TechStackRow {
  layer: string;
  component: string;
  technology: string;
  role: string;
}

export interface SecurityControl {
  domain: string;
  control: string;
  awsService: string;
  status: "Planned" | "Design Baseline";
}

export const GPU_INSTANCES: GpuInstance[] = [
  {
    id: "g5",
    gpuModel: "NVIDIA A10G",
    vram: "24 GB VRAM",
    ec2Family: "AWS EC2 G5",
    stage: "Initial MVP",
    workload: "Dataset experiments, Quant-1 Nano training, QLoRA fine-tuning, and early evaluation.",
    illustrativeHourlyRate: 1.01,
    notes: "Primary Phase 1 instance family. Lowest barrier to validating data and training pipelines.",
  },
  {
    id: "g6e",
    gpuModel: "NVIDIA L40S",
    vram: "48 GB VRAM",
    ec2Family: "AWS EC2 G6e",
    stage: "Initial MVP",
    workload: "Larger 7B–8B fine-tuning workloads, vLLM inference serving, and long-context evaluation.",
    illustrativeHourlyRate: 1.86,
    notes: "Secondary Phase 1–2 family when VRAM exceeds 24 GB for batch training or serving.",
  },
  {
    id: "p4d",
    gpuModel: "NVIDIA A100",
    vram: "40 GB VRAM / GPU",
    ec2Family: "AWS EC2 P4d",
    stage: "Scaling",
    workload: "Advanced multi-GPU distributed training with FSDP or DeepSpeed.",
    illustrativeHourlyRate: 32.77,
    notes: "Multi-GPU cluster node. Deferred until Quant-1 benchmarks and funding justify cost.",
  },
  {
    id: "p5",
    gpuModel: "NVIDIA H100",
    vram: "80 GB VRAM / GPU",
    ec2Family: "AWS EC2 P5",
    stage: "Future Research",
    workload: "Large-scale 14B+ research and multi-modal pretraining under Quant-2.",
    illustrativeHourlyRate: 98.32,
    notes: "Reserved strictly for future funded research phases. Requires quota & benchmark approval.",
  },
];

export const CREDIT_TIERS = [
  {
    program: "AWS Activate Founders",
    amount: "Starts at $1,000 (up to $5,000)",
    eligibility: "Eligible early-stage, self-funded startups applying directly to AWS Activate.",
    note: "Approval amount and selection are determined solely by AWS.",
  },
  {
    program: "AWS Activate Portfolio",
    amount: "Up to $200,000",
    eligibility: "Startups affiliated with an approved AWS Activate Provider (accelerator, VC, or incubator).",
    note: "Requires valid Organization ID from an Activate Provider.",
  },
  {
    program: "AI Startup Credits",
    amount: "Additional $200,000+ (invitation-based)",
    eligibility: "Eligible scaling AI startups meeting AWS invitation criteria.",
    note: "Not guaranteed; contingent on traction, architecture, and review.",
  },
];

export const FIVE_K_ALLOCATION: BudgetAllocationItem[] = [
  {
    category: "GPU model training",
    amount: 3250,
    sharePct: 65,
    purpose: "EC2 G5 / G6e training experiments, Quant-1 Nano–Pro runs, hyperparameter sweeps.",
  },
  {
    category: "Data processing & storage",
    amount: 500,
    sharePct: 10,
    purpose: "Amazon S3 raw/processed datasets, model checkpoints, ETL preprocessing compute.",
  },
  {
    category: "Model inference",
    amount: 500,
    sharePct: 10,
    purpose: "Evaluation endpoints, vLLM / ONNX benchmarking, private beta serving tests.",
  },
  {
    category: "Backend & database",
    amount: 350,
    sharePct: 7,
    purpose: "FastAPI application containers and Amazon RDS PostgreSQL metadata store.",
  },
  {
    category: "Security & monitoring",
    amount: 150,
    sharePct: 3,
    purpose: "CloudWatch metrics, KMS keys, Secrets Manager, billing alarm automation.",
  },
  {
    category: "Testing & contingency",
    amount: 250,
    sharePct: 5,
    purpose: "Security review tests, spot-interruption reruns, unexpected egress buffer.",
  },
];

export const DATASET_CATEGORIES: DatasetCategory[] = [
  {
    id: "ohlcv",
    name: "Historical OHLCV",
    purpose: "Price, volume, corporate-action adjusted return series, and realized volatility modeling.",
    primaryModels: "Quant-1 Forecast, Risk, Strategy",
    licenseStatus: "Pending audit",
    leakageControl: "Point-in-time adjustment snapshots; split by calendar cutoff date.",
  },
  {
    id: "news",
    name: "Financial news",
    purpose: "Timestamped headlines and articles for sentiment calibration and event-study research.",
    primaryModels: "Quant-1 Sentiment",
    licenseStatus: "Pending audit",
    leakageControl: "Indexed strictly on original publication UTC timestamp; deduplicated.",
  },
  {
    id: "filings",
    name: "Company financial reports",
    purpose: "Fundamental ratio analysis, earnings disclosures, and grounded document QA.",
    primaryModels: "Quant-1 LLM, Sentiment",
    licenseStatus: "Pending audit",
    leakageControl: "Aligned to filing acceptance date rather than fiscal period-end date.",
  },
  {
    id: "macro",
    name: "Economic indicators",
    purpose: "Interest rates, inflation, growth, and liquidity series for market regime classification.",
    primaryModels: "Quant-1 Forecast, Risk",
    licenseStatus: "Pending audit",
    leakageControl: "Vintage / initial-release values tracked to avoid revision look-ahead bias.",
  },
  {
    id: "technicals",
    name: "Technical indicators",
    purpose: "Derived momentum, volatility, and mean-reversion feature engineering pipelines.",
    primaryModels: "Quant-1 Forecast, Vision, Strategy",
    licenseStatus: "Pending audit",
    leakageControl: "Scalers and rolling windows fit strictly within each training fold.",
  },
  {
    id: "orderbook",
    name: "Historical order book",
    purpose: "Spread, depth imbalance, and slippage estimation for market microstructure research.",
    primaryModels: "Quant-1 Strategy",
    licenseStatus: "Pending audit",
    leakageControl: "Nanosecond/millisecond sequencing; execution latency penalty enforced.",
  },
  {
    id: "portfolio",
    name: "Portfolio datasets",
    purpose: "Simulated holdings, correlation matrices, and stress-test drawdown modeling.",
    primaryModels: "Quant-1 Risk",
    licenseStatus: "Pending audit",
    leakageControl: "No live retail PII ingested; synthetic or licensed benchmark portfolios only.",
  },
  {
    id: "research-docs",
    name: "Financial research documents",
    purpose: "Domain-specific terminology, quantitative methodology, and LLM fine-tuning corpora.",
    primaryModels: "Quant-1 LLM",
    licenseStatus: "Pending audit",
    leakageControl: "Commercial redistribution rights verified before tokenization; versioned in S3.",
  },
];

export const TECH_STACK: TechStackRow[] = [
  { layer: "Frontend", component: "Website & Terminal UI", technology: "Next.js, TypeScript", role: "App Router architecture, static generation, strict typing." },
  { layer: "Frontend", component: "Design System", technology: "Tailwind CSS, custom CSS tokens", role: "Institutional light-mode palette, IBM Plex typography scale." },
  { layer: "Backend", component: "API & Services", technology: "Python, FastAPI", role: "Typed inference gateway, backtest orchestration, auth validation." },
  { layer: "ML / AI", component: "Deep Learning", technology: "PyTorch", role: "Custom Quant-1 Nano time-series architectures and training loops." },
  { layer: "ML / AI", component: "LLM Fine-Tuning", technology: "Hugging Face Transformers, PEFT", role: "Domain adaptation, LoRA, and 4-bit QLoRA adapters." },
  { layer: "ML / AI", component: "Distributed Training", technology: "FSDP / DeepSpeed", role: "Multi-GPU sharding reserved for validated scaling phases." },
  { layer: "MLOps", component: "Experiment Tracking", technology: "MLflow", role: "Run metrics, hyperparameters, artifacts, and model registry provenance." },
  { layer: "Serving", component: "Model Inference", technology: "vLLM / ONNX Runtime", role: "Quantized LLM serving and low-latency numerical inference." },
  { layer: "Compute", component: "GPU Compute", technology: "AWS EC2 G5 / G6e", role: "Primary NVIDIA A10G (24GB) and L40S (48GB) training nodes." },
  { layer: "Compute", component: "Managed ML", technology: "Amazon SageMaker AI", role: "Managed training jobs, evaluations, and reproducible pipelines." },
  { layer: "Data", component: "Object Storage", technology: "Amazon S3", role: "Versioned raw datasets, feature snapshots, and model checkpoints." },
  { layer: "Data", component: "Relational Database", technology: "PostgreSQL / Amazon RDS", role: "Experiment metadata, strategy specs, user and quota state." },
  { layer: "Platform", component: "Container Registry", technology: "Amazon ECR", role: "Immutable scanned Docker images for training and serving." },
  { layer: "Platform", component: "Authentication", technology: "Amazon Cognito", role: "Identity federation, MFA enforcement, and API client tokens." },
  { layer: "Platform", component: "Infrastructure as Code", technology: "Terraform, Docker", role: "Reproducible VPC, IAM, S3, and EC2 environment provisioning." },
  { layer: "Operations", component: "Monitoring & Billing", technology: "Amazon CloudWatch", role: "GPU utilization alarms, latency logs, and budget threshold alerts." },
  { layer: "Security", component: "Access & Secrets", technology: "IAM, KMS, Secrets Manager", role: "Least-privilege roles, encryption at rest, zero hardcoded keys." },
  { layer: "Delivery", component: "CI/CD", technology: "GitHub Actions", role: "Linting, typechecking, container builds, and gated deployments." },
];

export const SECURITY_CONTROLS: SecurityControl[] = [
  {
    domain: "Identity & Access",
    control: "Least-privilege IAM roles per training job, inference service, and human operator; MFA required for root and console access.",
    awsService: "AWS IAM, Cognito",
    status: "Design Baseline",
  },
  {
    domain: "Data Protection",
    control: "Encryption at rest for raw/processed S3 datasets, model weights, and PostgreSQL volumes; TLS 1.3 in transit.",
    awsService: "AWS KMS, S3 SSE-KMS",
    status: "Design Baseline",
  },
  {
    domain: "Secrets Management",
    control: "Zero secrets stored in repositories or container images; automated rotation for API keys and DB credentials.",
    awsService: "AWS Secrets Manager",
    status: "Planned",
  },
  {
    domain: "Cost & Quota Guardrails",
    control: "AWS Budgets threshold alerts, automated idle GPU instance shutdown scripts, and strict per-run time caps.",
    awsService: "CloudWatch, AWS Budgets",
    status: "Design Baseline",
  },
  {
    domain: "Artifact Provenance",
    control: "Immutable container tags, MLflow dataset-hash logging, and model card version records before any endpoint promotion.",
    awsService: "Amazon ECR, MLflow, S3",
    status: "Planned",
  },
  {
    domain: "Network Isolation",
    control: "Training and database subnets placed inside private VPCs with restricted egress and security group allow-lists.",
    awsService: "Amazon VPC",
    status: "Planned",
  },
];
