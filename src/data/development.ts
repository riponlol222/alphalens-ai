export interface Milestone {
  id: number;
  title: string;
  category: "Foundation" | "Research" | "Infrastructure" | "Legal & Access";
  status: "Pending" | "Verified";
  verificationCriteria: string;
}

export interface RoadmapPhase {
  phase: string;
  window: string;
  title: string;
  focus: string;
  deliverables: string[];
  gate: string;
}

export interface BlogEntry {
  slug: string;
  date: string;
  category: "Architecture" | "Governance" | "Research Plan";
  title: string;
  summary: string;
  status: "Published note";
  body: string[];
}

export interface ChangelogEntry {
  version: string;
  date: string;
  status: "Pre-launch baseline";
  changes: string[];
}

export interface ApiEndpointSpec {
  method: "GET" | "POST";
  path: string;
  summary: string;
  model: string;
  requestExample: string;
  responseExample: string;
}

export const MILESTONES: Milestone[] = [
  { id: 1, title: "Domain purchased", category: "Foundation", status: "Verified", verificationCriteria: "Domain alphalensai.site confirmed by founder." },
  { id: 2, title: "Startup name finalized", category: "Foundation", status: "Verified", verificationCriteria: "Brand name finalized as AlphaLens AI matching alphalensai.site." },
  { id: 3, title: "Founder details available", category: "Foundation", status: "Verified", verificationCriteria: "Confirmed founder details: Ripon Mallick — Bagbazar, Surpara, Chandannagar, PIN 712136, India." },
  { id: 4, title: "Company registered", category: "Foundation", status: "Pending", verificationCriteria: "Certificate of incorporation issued and corporate entity ID confirmed." },
  { id: 5, title: "Business email configured", category: "Foundation", status: "Verified", verificationCriteria: "Custom domain email riponmallick@alphalensai.site confirmed by founder." },
  { id: 6, title: "Product requirements written", category: "Foundation", status: "Pending", verificationCriteria: "Signed-off PRD covering Terminal, Algo, Risk, Research, and API scope." },
  { id: 7, title: "AI model architecture designed", category: "Research", status: "Pending", verificationCriteria: "Peer-reviewed technical spec for Quant-1 Nano input/output heads and baselines." },
  { id: 8, title: "Training dataset acquired", category: "Research", status: "Pending", verificationCriteria: "Licensed commercial datasets ingested with documented rights ledger." },
  { id: 9, title: "GitHub repository created", category: "Infrastructure", status: "Verified", verificationCriteria: "Public repository live at https://github.com/riponlol222/alphalens-ai (web platform + ml/ Quant-1 Nano baseline)." },
  { id: 10, title: "Working prototype developed", category: "Research", status: "Verified", verificationCriteria: "Executed local PyTorch + MLflow baseline pipeline (ml/train_baseline.py, 6 runs on NVIDIA RTX 3070, public ^NSEI data, embargoed splits, EWMA comparison)." },
  { id: 11, title: "First model trained", category: "Research", status: "Pending", verificationCriteria: "Quant-1 Nano run logged in MLflow with reproducible seed and S3 weights." },
  { id: 12, title: "Backtesting engine developed", category: "Research", status: "Pending", verificationCriteria: "Walk-forward engine accounting for transaction costs, slippage, and embargo gaps." },
  { id: 13, title: "AWS account created", category: "Infrastructure", status: "Pending", verificationCriteria: "Root MFA enabled, IAM Identity Center configured, and budget alerts active." },
  { id: 14, title: "GPU quota requested", category: "Infrastructure", status: "Pending", verificationCriteria: "AWS Service Quota request submitted for EC2 G5 / G6e vCPUs." },
  { id: 15, title: "Early-access system developed", category: "Legal & Access", status: "Pending", verificationCriteria: "Backed intake endpoint deployed with consent logging and privacy notice." },
  { id: 16, title: "Legal and compliance review completed", category: "Legal & Access", status: "Pending", verificationCriteria: "Counsel review of Terms, Privacy Policy, and India/SEBI regulatory boundaries." },
];

export const VERIFIED_MILESTONE_COUNT = MILESTONES.filter(
  (m) => m.status === "Verified"
).length;

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: "01",
    window: "December 2026",
    title: "Startup Foundation",
    focus: "Corporate website, research planning, AWS application preparation, and architecture design.",
    deliverables: [
      "30-page institutional documentation and pre-launch site",
      "Quant-1 architecture specifications and evaluation criteria",
      "AWS Activate application package and budget guardrails",
      "Initial repository and Terraform baseline planning",
    ],
    gate: "Founder confirmation & domain verification",
  },
  {
    phase: "02",
    window: "January 2027",
    title: "Data & GPU Infrastructure",
    focus: "Dataset licensing, S3 pipeline, GPU quota request, and training environment setup.",
    deliverables: [
      "Commercial license audit for OHLCV, news, and filing feeds",
      "Amazon S3 versioned lake with temporal split enforcement",
      "AWS Service Quotas request for EC2 G5 / G6e instances",
      "MLflow tracking server and IAM/KMS security controls",
    ],
    gate: "Verified commercial data rights & active GPU quota",
  },
  {
    phase: "03",
    window: "February 2027",
    title: "First Custom Model",
    focus: "Quant-1 Nano training, baseline evaluation, and experiment documentation.",
    deliverables: [
      "Quant-1 Nano (100M–500M) initial training runs on EC2 G5",
      "Comparison against ARIMA, GARCH, and gradient-boosted baselines",
      "Publication of first real MLflow logs and negative findings",
    ],
    gate: "Out-of-sample leakage audit passed",
  },
  {
    phase: "04",
    window: "March 2027",
    title: "Alpha Release",
    focus: "Quant-1 Small, backtesting engine, and paper-trading prototype.",
    deliverables: [
      "Quant-1 Small (0.5B–1.5B) sentiment fine-tuning",
      "Cost-aware walk-forward backtesting engine",
      "Simulated paper-trading workflow inside internal Terminal build",
    ],
    gate: "Reproducible backtest diagnostics",
  },
  {
    phase: "05",
    window: "April 2027",
    title: "Private Beta",
    focus: "Quant-1 Base, financial research assistant, and selected user testing.",
    deliverables: [
      "Quant-1 Base (3B) LoRA/QLoRA training with retrieval citations",
      "Closed beta access for vetted researchers and testers",
      "Telemetry review of abstention behavior and latency",
    ],
    gate: "Citation precision & qualitative safety review",
  },
  {
    phase: "06",
    window: "May 2027",
    title: "Production Testing",
    focus: "Security audit, inference optimization, risk engine, and performance testing.",
    deliverables: [
      "Load testing vLLM / ONNX serving endpoints on G6e",
      "IAM, KMS, and Secrets Manager configuration audit",
      "Portfolio risk module stress tests and drawdown reporting",
    ],
    gate: "Zero critical security findings",
  },
  {
    phase: "07",
    window: "June 2027",
    title: "AlphaLens AI v1.0",
    focus: "Public research and analytics platform with Quant-1 Pro target release.",
    deliverables: [
      "Public release of research, backtesting, and analytics workspace",
      "Quant-1 Pro (7B–8B) domain-adapted model card and benchmarks",
      "Initial read-only developer API preview",
    ],
    gate: "Legal disclosure & terms sign-off",
  },
  {
    phase: "08",
    window: "July–September 2027",
    title: "Trading Automation",
    focus: "Broker integration, regulatory approvals, and controlled execution testing.",
    deliverables: [
      "Broker sandbox API integration studies",
      "Applicable Indian/SEBI compliance filings and approvals",
      "Kill-switch, position-limit, and audit-log verification",
    ],
    gate: "Mandatory regulatory approval prior to live capital",
  },
  {
    phase: "09",
    window: "October–December 2027",
    title: "Advanced AI Research",
    focus: "Quant-2 research, conditional model scaling, and compliant advisory expansion.",
    deliverables: [
      "Scaling-law cost/benefit review for Quant-2 (14B+)",
      "Cross-modal research across filings, OHLCV, and order-book data",
      "Phased evaluation of regulated advisory offerings",
    ],
    gate: "Funding & empirical ROI over Quant-1 ensemble",
  },
];

export const RELEASE_SCHEDULE = [
  { target: "February 2027", item: "Quant-1 Nano", type: "Model", division: "AlphaLens AI Labs", status: "Planned", prereq: "Licensed OHLCV dataset & G5 quota" },
  { target: "March 2027", item: "Quant-1 Small", type: "Model", division: "AlphaLens AI Labs", status: "Planned", prereq: "Timestamped financial news corpus" },
  { target: "March 2027", item: "Backtesting Alpha", type: "Platform", division: "AlphaLens AI Algo", status: "Planned", prereq: "Walk-forward engine & slippage model" },
  { target: "April 2027", item: "Quant-1 Base", type: "Model", division: "AlphaLens AI Labs", status: "Planned", prereq: "QLoRA fine-tuning & RAG grounding eval" },
  { target: "April 2027", item: "Private Beta Terminal", type: "Platform", division: "AlphaLens AI Terminal", status: "Planned", prereq: "Paper-trading sandbox & auth controls" },
  { target: "June 2027", item: "Quant-1 Pro", type: "Model", division: "AlphaLens AI Labs", status: "Planned", prereq: "G6e L40S evaluation & vLLM serving" },
  { target: "June 2027", item: "AlphaLens AI v1.0", type: "Platform", division: "AlphaLens AI", status: "Planned", prereq: "Security audit & legal review" },
  { target: "Q3 2027", item: "Broker Automation Pilot", type: "Integration", division: "AlphaLens AI Algo", status: "Regulatory Gate", prereq: "Applicable broker & regulatory approvals" },
  { target: "December 2027", item: "Quant-2 Study", type: "Research", division: "AlphaLens AI Research", status: "Future research", prereq: "Empirical justification & P4d/P5 funding" },
];

export const BLOG_ENTRIES: BlogEntry[] = [
  {
    slug: "pre-launch-architecture-baseline",
    date: "2026-12-21",
    category: "Architecture",
    title: "Establishing the pre-launch architecture and honesty baseline",
    summary:
      "Why AlphaLens AI publishes empty experiment panels, an auditable 16-item milestone ledger, and explicit regulatory gates ahead of GPU allocation.",
    status: "Published note",
    body: [
      "Most early financial AI websites launch with fabricated win-rate charts, placeholder customer logos, and unverified accuracy percentages. That approach undermines credibility with both quantitative researchers and cloud infrastructure reviewers.",
      "AlphaLens AI begins from the opposite baseline: before training occurs on AWS EC2 G5 or G6e instances, every model card records a pending evaluation state, the milestone tracker marks items verified only after confirmation, and real-money automation sits behind explicit regulatory gates.",
      "As soon as commercial dataset rights are audited, AWS quotas are approved, and the first Quant-1 Nano run completes in MLflow, actual logs — including failed hypotheses and baseline comparisons — will replace pending placeholders.",
    ],
  },
  {
    slug: "small-specialized-models-before-scaling",
    date: "2026-12-21",
    category: "Research Plan",
    title: "Why Quant-1 starts with 100M–500M time-series models before 14B+ LLMs",
    summary:
      "Allocating limited early GPU budgets to controlled forecasting baselines and LoRA adaptation rather than training large language models from scratch.",
    status: "Published note",
    body: [
      "Pretraining a large language model from scratch requires multi-node H100 clusters and substantial capital without guaranteeing superior numerical forecasting accuracy on noisy financial series.",
      "Our proposed roadmap sequences compute by empirical information value: first validate temporal leakage controls with Quant-1 Nano (100M–500M) on single A10G GPUs, then fine-tune compact domain adapters (Quant-1 Small and Base), and consider 14B+ research (Quant-2) only if smaller ensembles plateau.",
      "This staged allocation also protects startup credit budgets under AWS Activate by reserving multi-GPU P4d and P5 clusters strictly for funded phases.",
    ],
  },
  {
    slug: "preventing-temporal-leakage-in-financial-ml",
    date: "2026-12-21",
    category: "Governance",
    title: "Design contract for point-in-time data splits and embargo gaps",
    summary:
      "Planned rules separating training, validation, and testing windows to guard against look-ahead bias across news, filings, and market prices.",
    status: "Published note",
    body: [
      "Random k-fold cross-validation invalidates financial backtests because autocorrelated returns and overlapping label horizons leak future information into training folds.",
      "Across all eight planned dataset categories, AlphaLens AI specifies strict chronological splits paired with an embargo gap between train/validation and validation/test windows. Corporate filings are indexed by filing acceptance timestamp rather than fiscal period-end, and macroeconomic series will track initial-release vintages where licensing permits.",
    ],
  },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: "0.4.5-beta",
    date: "2026-12-23",
    status: "Pre-launch baseline",
    changes: [
      "Redesigned the footer brand and contact column with balanced spacing, status indicator, icon-linked direct channels (Email, Domain, GitHub), stacked metadata grid, and clean copyright notice.",
    ],
  },
  {
    version: "0.4.4-beta",
    date: "2026-12-23",
    status: "Pre-launch baseline",
    changes: [
      "Updated /early-access header badge from 'Intake setup pending' to 'Direct inquiry' reflecting the active local brief builder and direct mailto workflow to riponmallick@alphalensai.site.",
    ],
  },
  {
    version: "0.4.3-beta",
    date: "2026-12-23",
    status: "Pre-launch baseline",
    changes: [
      "Published public GitHub repository (https://github.com/riponlol222/alphalens-ai) containing the Next.js web platform and reproducible ml/ PyTorch + MLflow baseline.",
      "Added live GitHub links across Footer, Contact, Team, About, and the Research Lab workbench Parameters tab.",
      "Marked Startup Milestone #09 (GitHub repository created) as Verified (6/16 verified total).",
    ],
  },
  {
    version: "0.4.2-beta",
    date: "2026-12-23",
    status: "Pre-launch baseline",
    changes: [
      "Removed 'Confirmation pending' wording from site metadata, header, and footer; positioned AlphaLens AI accurately as Early Access / Active R&D reflecting the live deployment and working Quant-1 Nano local prototype.",
      "Added a dedicated Target Market & Commercial Model section (Who AlphaLens AI is built for) on the homepage covering SaaS subscriptions, metered REST API, and institutional workspaces.",
    ],
  },
  {
    version: "0.4.1-prelaunch",
    date: "2026-12-21",
    status: "Pre-launch baseline",
    changes: [
      "Promoted Research Lab to a direct top-level navigation link and embedded the full interactive MLflow Research Workbench directly on the homepage (/).",
      "Added a dedicated hero callout for the 6 logged Quant-1 Nano local baseline runs alongside the 2027 Roadmap.",
      "Added a Built Today vs Planned band on the homepage clarifying verified deliverables vs pre-launch blueprints and regulatory-gated products.",
      "Added a Full (1–35) / Zoom (5–35) epoch toggle on the real MLflow metric charts to inspect late-epoch convergence and overfitting separation.",
    ],
  },
  {
    version: "0.4.0-prelaunch",
    date: "2026-12-21",
    status: "Pre-launch baseline",
    changes: [
      "Added reproducible PyTorch + MLflow baseline training script (ml/train_baseline.py) with strict chronological 70/15/15 split, 5-session embargo gaps, SHA-256 dataset manifest, and EWMA (λ=0.94) benchmark.",
      "Executed 6 real local hyperparameter runs on NVIDIA GeForce RTX 3070 using public ^NSEI data (yfinance non-commercial prototype) and exported verbatim metrics to src/data/verifiedRuns.json.",
      "Upgraded /research MLflow workbench with interactive run toggles and real SVG loss/LR/RMSE charts for Quant-1 Nano while keeping unrun model slots strictly pending.",
      "Marked Startup Milestone #10 (Working prototype developed) as Verified (5/16 verified total).",
    ],
  },
  {
    version: "0.3.0-prelaunch",
    date: "2026-12-21",
    status: "Pre-launch baseline",
    changes: [
      "Upgraded PLATE 02 (AlphaLens AI Algo) to a raster monochrome isometric blueprint matching PLATE 01, 03, and 04.",
      "Added monochrome architectural plates and deeper technical specifications across /labs (PLATE 05 + FIG. L-01 + training policy), /models (PLATE 06 + scaling gates + license audit), /datasets (PLATE 07 + data quality contracts), /gpu-computing (PLATE 08 + VRAM sizing matrix + alert thresholds), /security (PLATE 09 + FIG. S-01 + threat model), and /about (PLATE 10 + AWS reviewer index).",
    ],
  },
  {
    version: "0.2.1-prelaunch",
    date: "2026-12-21",
    status: "Pre-launch baseline",
    changes: [
      "Expanded all four product pages (/terminal, /algo, /advisory, /risk) with detailed module specifications, cost models, risk formulas, kill-switch rules, and stress scenarios.",
      "Added four conceptual monochrome architectural plates (PLATE 01–04) and four labeled engineering flow diagrams (FIG. T-01, A-01, D-01, R-01) — explicitly marked pre-launch blueprints, not live screenshots.",
      "Upgraded AlphaLens AI Terminal preview with interactive specification tabs (Forecast Spec, Filing Citations, Risk Exposure, Paper Ticket).",
      "Added 2x2 Product Specifications & Plates overview band to the homepage.",
    ],
  },
  {
    version: "0.2.0-prelaunch",
    date: "2026-12-21",
    status: "Pre-launch baseline",
    changes: [
      "Aligned brand name to AlphaLens AI and domain to alphalensai.site across all 35 content routes and API draft specifications.",
      "Added verified custom-domain contact email (riponmallick@alphalensai.site) with direct mailto links on Contact, Team, Footer, and Early Access.",
      "Updated Verified Startup Milestones ledger to 4/16 verified (Domain, Startup name, Founder details, Business email).",
      "Added SVG favicon (icon.svg), dynamic sitemap.xml, robots.txt, and OpenGraph metadata anchored at https://alphalensai.site.",
    ],
  },
  {
    version: "0.1.1-prelaunch",
    date: "2026-12-21",
    status: "Pre-launch baseline",
    changes: [
      "Added confirmed founder details (Ripon Mallick) and operating address (Bagbazar, Surpara, Chandannagar, PIN 712136, India) across About, Team, Contact, and Footer.",
      "Updated Startup Milestone #03 (Founder details available) to Verified (1/16 verified total).",
    ],
  },
  {
    version: "0.1.0-prelaunch",
    date: "2026-12-21",
    status: "Pre-launch baseline",
    changes: [
      "Published 30-page institutional site structure covering Company, Products, AI Research, Infrastructure, Development, Business, Developer, and Legal sections.",
      "Added Quant-1 model registry specification with five dedicated model cards (Quant-1 Nano through Quant-2).",
      "Implemented interactive AWS Credit & GPU Budget Planner using editable illustrative hourly rates.",
      "Implemented honest MLflow-style Research Workbench displaying pending pre-training states (zero simulated curves).",
      "Added 16-item Verified Startup Milestones ledger initialized to 0/16 pending confirmation.",
      "Documented draft API v1 schemas and technical runbooks prior to backend deployment.",
    ],
  },
];

export const API_ENDPOINTS: ApiEndpointSpec[] = [
  {
    method: "GET",
    path: "/v1/models",
    summary: "List registered Quant-1 model versions, parameter bands, and deployment statuses.",
    model: "Registry service",
    requestExample: `curl -s https://api.alphalensai.site/v1/models \\
  -H "Authorization: Bearer $ALPHALENS_API_KEY"`,
    responseExample: `{
  "status": "draft_spec_not_live",
  "models": [
    {
      "id": "quant-1-nano",
      "parameters": "100M-500M",
      "status": "planned",
      "target_release": "2027-02"
    }
  ]
}`,
  },
  {
    method: "POST",
    path: "/v1/forecast",
    summary: "Request probabilistic return-quantile and realized-volatility forecasts for a symbol window.",
    model: "Quant-1 Forecast",
    requestExample: `{
  "model": "quant-1-nano",
  "symbol": "EXAMPLE_INDEX",
  "horizon_sessions": 5,
  "quantiles": [0.1, 0.5, 0.9],
  "as_of": "2026-12-21T00:00:00Z"
}`,
    responseExample: `{
  "model_version": null,
  "state": "not_deployed_prelaunch",
  "message": "Inference endpoint awaiting first model training run."
}`,
  },
  {
    method: "POST",
    path: "/v1/sentiment",
    summary: "Score timestamped financial text passages with calibrated polarity and uncertainty flags.",
    model: "Quant-1 Sentiment",
    requestExample: `{
  "model": "quant-1-small",
  "published_at": "2026-12-21T09:15:00Z",
  "text": "<licensed news snippet or filing excerpt>"
}`,
    responseExample: `{
  "model_version": null,
  "state": "not_deployed_prelaunch",
  "scores": null
}`,
  },
  {
    method: "POST",
    path: "/v1/risk/portfolio",
    summary: "Compute correlation regime flags, volatility contribution, and tail-risk estimates.",
    model: "Quant-1 Risk",
    requestExample: `{
  "model": "quant-1-risk",
  "lookback_days": 252,
  "positions": [
    { "instrument": "ASSET_A", "weight": 0.6 },
    { "instrument": "ASSET_B", "weight": 0.4 }
  ]
}`,
    responseExample: `{
  "model_version": null,
  "state": "not_deployed_prelaunch",
  "var_95": null,
  "cvar_95": null
}`,
  },
];
