export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

export interface Division {
  id: string;
  index: string;
  name: string;
  role: string;
  summary: string;
  href: string;
  status: "Planned" | "Pre-launch" | "Regulatory Gate";
}

export interface CompanyFact {
  label: string;
  value: string;
  note?: string;
}

export const SITE_META = {
  brand: "AlphaLens AI",
  domain: "alphalensai.site",
  stage: "Early Access",
  stageDetail: "Early Access · Active R&D",
  targetRelease: "June 2027",
  market: "India (initial), global expansion planned",
  infrastructure: "Amazon Web Services",
  modelFamily: "AlphaLens AI Quant-1",
  founder: "Ripon Mallick",
  address: "Bagbazar, Surpara, Chandannagar, PIN 712136, India",
  lastUpdated: "2026-12-23",
  email: "riponmallick@alphalensai.site",
  github: "https://github.com/riponlol222/alphalens-ai",
  tagline: "AI-native financial research and quantitative systems infrastructure.",
};

export const HEADER_NAV_GROUPS: NavGroup[] = [
  {
    id: "products",
    label: "Products",
    items: [
      {
        label: "Trading Terminal",
        href: "/terminal",
        description: "Market analysis and simulated execution workspace.",
      },
      {
        label: "Algo Trading",
        href: "/algo",
        description: "Systematic strategy backtesting and execution engine.",
      },
      {
        label: "Investment Advisory",
        href: "/advisory",
        description: "Investment intelligence subject to regulatory approval.",
      },
      {
        label: "Portfolio Risk",
        href: "/risk",
        description: "Volatility sizing, regime filters, and drawdown controls.",
      },
    ],
  },
  {
    id: "research",
    label: "AI Research",
    items: [
      {
        label: "AI Labs",
        href: "/labs",
        description: "Custom architecture, training methodology, and objectives.",
      },
      {
        label: "Our Models",
        href: "/models",
        description: "Quant-1 model registry and dedicated model cards.",
      },
      {
        label: "Research Papers",
        href: "/research",
        description: "Experiment workbench and working-paper index.",
      },
      {
        label: "Dataset Information",
        href: "/datasets",
        description: "Eight source categories and temporal leakage controls.",
      },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    items: [
      {
        label: "Technology Stack",
        href: "/technology",
        description: "Frontend, ML training, serving, and cloud stack.",
      },
      {
        label: "GPU Computing",
        href: "/gpu-computing",
        description: "EC2 GPU instances and AWS credit budget planner.",
      },
      {
        label: "Cloud Architecture",
        href: "/architecture",
        description: "End-to-end AWS data, training, and inference topology.",
      },
      {
        label: "Security",
        href: "/security",
        description: "IAM, KMS, billing guardrails, and audit controls.",
      },
    ],
  },
  {
    id: "development",
    label: "Development",
    items: [
      {
        label: "Roadmap",
        href: "/roadmap",
        description: "Nine-phase schedule from Dec 2026 to Dec 2027.",
      },
      {
        label: "Achievements",
        href: "/achievements",
        description: "Verified startup milestone ledger (6/16 verified).",
      },
      {
        label: "Development Blog",
        href: "/blog",
        description: "Dated architectural and pre-launch engineering notes.",
      },
      {
        label: "Changelog",
        href: "/changelog",
        description: "Versioned specification and platform changes.",
      },
      {
        label: "Release Schedule",
        href: "/releases",
        description: "Consolidated model and product target dates.",
      },
      {
        label: "API Documentation",
        href: "/api-docs",
        description: "Draft v1 endpoints for research and model inference.",
      },
      {
        label: "Technical Docs",
        href: "/docs",
        description: "Engineering handbook and training runbooks.",
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    items: [
      {
        label: "About",
        href: "/about",
        description: "Company profile, scope, and AWS Activate brief.",
      },
      {
        label: "Mission",
        href: "/mission",
        description: "Why custom financial ML over thin API wrappers.",
      },
      {
        label: "Team",
        href: "/team",
        description: "Founder profile and pre-launch governance.",
      },
      {
        label: "Business Model",
        href: "/business-model",
        description: "Planned subscription and API revenue architecture.",
      },
      {
        label: "Pricing",
        href: "/pricing",
        description: "Indicative pre-launch tiers (pricing TBD).",
      },
      {
        label: "Contact",
        href: "/contact",
        description: "Institutional, research, and infrastructure inquiries.",
      },
    ],
  },
];

export const FOOTER_SECTIONS: { heading: string; links: NavItem[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Mission", href: "/mission" },
      { label: "Team", href: "/team" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Trading Terminal", href: "/terminal" },
      { label: "Algo Trading", href: "/algo" },
      { label: "Investment Advisory", href: "/advisory" },
      { label: "Portfolio Risk", href: "/risk" },
    ],
  },
  {
    heading: "AI Research",
    links: [
      { label: "AI Labs", href: "/labs" },
      { label: "Our Models", href: "/models" },
      { label: "Research Papers", href: "/research" },
      { label: "Dataset Information", href: "/datasets" },
    ],
  },
  {
    heading: "Infrastructure",
    links: [
      { label: "Technology", href: "/technology" },
      { label: "GPU Computing", href: "/gpu-computing" },
      { label: "Cloud Architecture", href: "/architecture" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    heading: "Development",
    links: [
      { label: "Achievements", href: "/achievements" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Development Blog", href: "/blog" },
      { label: "Changelog", href: "/changelog" },
      { label: "Release Schedule", href: "/releases" },
    ],
  },
  {
    heading: "Business & Dev",
    links: [
      { label: "Business Model", href: "/business-model" },
      { label: "Pricing", href: "/pricing" },
      { label: "Early Access", href: "/early-access" },
      { label: "Contact", href: "/contact" },
      { label: "API Documentation", href: "/api-docs" },
      { label: "Technical Docs", href: "/docs" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Compliance & Risk", href: "/compliance" },
    ],
  },
];

export const COMPANY_PROFILE: CompanyFact[] = [
  { label: "Brand", value: "AlphaLens AI" },
  { label: "Founder", value: "Ripon Mallick" },
  { label: "Business email", value: "riponmallick@alphalensai.site" },
  { label: "Address", value: "Bagbazar, Surpara, Chandannagar, PIN 712136, India", note: "Entity incorporation pending" },
  { label: "Domain", value: "alphalensai.site" },
  { label: "GitHub", value: "github.com/riponlol222/alphalens-ai" },
  { label: "Industry", value: "Artificial Intelligence & FinTech" },
  { label: "Operating structure", value: "Single startup, six product/research divisions" },
  { label: "Business model", value: "AI/ML Research & SaaS (Subscription + API)" },
  { label: "Initial market", value: "India", note: "Future global expansion planned" },
  { label: "Cloud infrastructure", value: "Amazon Web Services (planned)" },
  { label: "AI development", value: "Custom time-series models & domain fine-tuning" },
  { label: "Current stage", value: "Early Access (working Quant-1 Nano prototype)" },
  { label: "Target v1.0 release", value: "June 2027", note: "Subject to testing & review" },
];

export const DIVISIONS: Division[] = [
  {
    id: "labs",
    index: "01",
    name: "AlphaLens AI Labs",
    role: "Custom AI model training",
    summary:
      "Owns dataset curation, temporal validation splits, Quant-1 model training, fine-tuning adapters, evaluation pipelines, and checkpoint registries.",
    href: "/labs",
    status: "Planned",
  },
  {
    id: "terminal",
    index: "02",
    name: "AlphaLens AI Terminal",
    role: "Market analysis & execution",
    summary:
      "Unified analyst workspace for historical chart inspection, model signals, risk readouts, and simulated paper-trading workflows.",
    href: "/terminal",
    status: "Planned",
  },
  {
    id: "algo",
    index: "03",
    name: "AlphaLens AI Algo",
    role: "Automated trading engine",
    summary:
      "Systematic strategy engine with walk-forward backtesting, transaction-cost assumptions, and gated execution controls.",
    href: "/algo",
    status: "Regulatory Gate",
  },
  {
    id: "advisory",
    index: "04",
    name: "AlphaLens AI Advisory",
    role: "Investment intelligence",
    summary:
      "Structured portfolio intelligence and scenario commentary. Personalized investment advisory remains gated on applicable regulatory approvals.",
    href: "/advisory",
    status: "Regulatory Gate",
  },
  {
    id: "research",
    index: "05",
    name: "AlphaLens AI Research",
    role: "Quantitative research",
    summary:
      "Publishes evaluation methodology, negative results, dataset audits, and reproducible experiment records with zero synthetic benchmarks.",
    href: "/research",
    status: "Pre-launch",
  },
  {
    id: "api",
    index: "06",
    name: "AlphaLens AI API",
    role: "Developer infrastructure",
    summary:
      "Programmatic REST interface exposing versioned model inference, sentiment scoring, and portfolio risk computations for approved clients.",
    href: "/api-docs",
    status: "Planned",
  },
];

export const AWS_STARTUP_DESCRIPTION = [
  "AlphaLens AI is an early-stage AI-native financial technology startup developing proprietary machine learning models and quantitative research infrastructure for financial market analysis, systematic trading, and investment intelligence.",
  "Our research roadmap includes custom financial time-series models, domain-specific language model fine-tuning, portfolio risk modeling, and financial sentiment analysis.",
  "We plan to use AWS GPU-enabled EC2 instances and Amazon SageMaker AI for model training, experimentation, evaluation, and inference. Amazon S3 will support our financial data pipelines and model checkpoint storage, while AWS database, security, and monitoring services will support our application infrastructure.",
  "Our initial release will focus on financial research, backtesting, portfolio analytics, and simulated trading. Real-money automated trading and personalized investment advisory services will be introduced subject to applicable regulatory requirements and approvals.",
  "AWS Activate Credits would help us develop our MVP, conduct GPU-intensive machine learning research, validate model performance, and build a secure and scalable production platform.",
];

export const OFFICIAL_AWS_RESOURCES = [
  {
    label: "AWS Activate",
    description: "Startup credits application portal (Founders, Portfolio, AI Credits).",
    url: "https://aws.amazon.com/startups/credits/",
  },
  {
    label: "AWS EC2 Accelerated Computing",
    description: "Technical specifications for G5, G6e, P4d, and P5 GPU instance families.",
    url: "https://aws.amazon.com/ec2/instance-types/#Accelerated_Computing",
  },
  {
    label: "Amazon SageMaker AI",
    description: "Managed distributed training, experimentation, and model deployment.",
    url: "https://aws.amazon.com/sagemaker/ai/",
  },
  {
    label: "AWS Service Quotas",
    description: "Separate quota requests required to launch GPU EC2 instances.",
    url: "https://console.aws.amazon.com/servicequotas/",
  },
  {
    label: "AWS Pricing Calculator",
    description: "Regional on-demand and storage cost estimation before launching workloads.",
    url: "https://calculator.aws/",
  },
];
