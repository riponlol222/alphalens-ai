export function ArchitectureDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 960 400"
          className="w-full min-w-[720px] h-auto"
          role="img"
          aria-labelledby="arch-title arch-desc"
        >
          <title id="arch-title">AlphaLens AI Proposed AWS Cloud Architecture</title>
          <desc id="arch-desc">
            Data sources flow into Amazon S3, then EC2 G5 and G6e or SageMaker AI training jobs,
            logged by MLflow, served through vLLM and ONNX Runtime to FastAPI and RDS PostgreSQL,
            and accessed via the Next.js web terminal inside a VPC protected by IAM, KMS, Secrets
            Manager, and CloudWatch.
          </desc>

          <rect x="20" y="20" width="920" height="295" fill="#f7f6f2" stroke="#d6dae0" strokeWidth="1" strokeDasharray="4 4" />
          <text x="36" y="42" fontFamily="monospace" fontSize="11" fill="#5a6575" letterSpacing="1">
            AWS PRIVATE VPC BOUNDARY (PLANNED TARGET TOPOLOGY)
          </text>

          {/* Column 1: Data Sources */}
          <rect x="40" y="74" width="150" height="190" fill="#ffffff" stroke="#d6dae0" strokeWidth="1" />
          <text x="54" y="96" fontFamily="monospace" fontSize="10" fill="#5a6575">01 · INGESTION</text>
          <text x="54" y="118" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Licensed Data</text>
          <line x1="54" y1="128" x2="176" y2="128" stroke="#e6e8ec" />
          <text x="54" y="149" fontFamily="sans-serif" fontSize="11" fill="#39424f">· OHLCV &amp; Macro</text>
          <text x="54" y="169" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Financial News</text>
          <text x="54" y="189" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Corporate Filings</text>
          <text x="54" y="209" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Order Book</text>
          <text x="54" y="229" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Research Docs</text>
          <text x="54" y="250" fontFamily="monospace" fontSize="9.5" fill="#734b12">License audit pending</text>

          {/* Arrow 1 -> 2 */}
          <line x1="190" y1="169" x2="224" y2="169" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="224,165 232,169 224,173" fill="#142b47" />

          {/* Column 2: S3 Data Lake */}
          <rect x="232" y="74" width="150" height="190" fill="#ffffff" stroke="#142b47" strokeWidth="1.25" />
          <text x="246" y="96" fontFamily="monospace" fontSize="10" fill="#142b47">02 · STORAGE</text>
          <text x="246" y="118" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Amazon S3</text>
          <line x1="246" y1="128" x2="368" y2="128" stroke="#e6e8ec" />
          <rect x="246" y="140" width="122" height="32" fill="#f1f0eb" stroke="#d6dae0" />
          <text x="256" y="160" fontFamily="monospace" fontSize="10.5" fill="#11161d">/raw-immutable</text>
          <rect x="246" y="180" width="122" height="32" fill="#eef2f7" stroke="#c5d1e0" />
          <text x="256" y="200" fontFamily="monospace" fontSize="10.5" fill="#142b47">/temporal-splits</text>
          <rect x="246" y="220" width="122" height="32" fill="#ecf3ef" stroke="#bfd6cb" />
          <text x="256" y="240" fontFamily="monospace" fontSize="10.5" fill="#1d5740">/checkpoints</text>

          {/* Arrow 2 -> 3 */}
          <line x1="382" y1="169" x2="416" y2="169" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="416,165 424,169 416,173" fill="#142b47" />

          {/* Column 3: Compute & MLflow */}
          <rect x="424" y="74" width="176" height="118" fill="#142b47" stroke="#142b47" />
          <text x="438" y="96" fontFamily="monospace" fontSize="10" fill="#c5d1e0">03 · GPU TRAINING</text>
          <text x="438" y="118" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">EC2 G5 / G6e</text>
          <text x="438" y="138" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">A10G 24GB · L40S 48GB</text>
          <text x="438" y="156" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">PyTorch · PEFT · QLoRA</text>
          <text x="438" y="176" fontFamily="monospace" fontSize="9.5" fill="#c5d1e0">Amazon SageMaker AI</text>

          <rect x="424" y="206" width="176" height="58" fill="#ffffff" stroke="#1d5740" strokeWidth="1.25" />
          <text x="438" y="227" fontFamily="monospace" fontSize="10" fill="#1d5740">TRACKING &amp; REGISTRY</text>
          <text x="438" y="246" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">MLflow + Amazon ECR</text>

          <line x1="512" y1="192" x2="512" y2="206" stroke="#1d5740" strokeWidth="1.25" />

          {/* Arrow 3 -> 4 */}
          <line x1="600" y1="133" x2="634" y2="133" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="634,129 642,133 634,137" fill="#142b47" />
          <line x1="600" y1="235" x2="634" y2="235" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="634,231 642,235 634,239" fill="#142b47" />

          {/* Column 4: Serving & Backend */}
          <rect x="642" y="74" width="144" height="86" fill="#ffffff" stroke="#d6dae0" />
          <text x="656" y="96" fontFamily="monospace" fontSize="10" fill="#5a6575">04 · INFERENCE</text>
          <text x="656" y="117" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">vLLM / ONNX</text>
          <text x="656" y="136" fontFamily="sans-serif" fontSize="11" fill="#39424f">Quant-1 endpoints</text>
          <text x="656" y="150" fontFamily="monospace" fontSize="9.5" fill="#5a6575">Latency-bounded</text>

          <rect x="642" y="176" width="144" height="88" fill="#ffffff" stroke="#d6dae0" />
          <text x="656" y="198" fontFamily="monospace" fontSize="10" fill="#5a6575">05 · API &amp; DB</text>
          <text x="656" y="219" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">FastAPI + RDS</text>
          <text x="656" y="238" fontFamily="sans-serif" fontSize="11" fill="#39424f">PostgreSQL state</text>
          <text x="656" y="253" fontFamily="monospace" fontSize="9.5" fill="#5a6575">Cognito JWT auth</text>

          {/* Arrow 4 -> 5 with right-angle bus from Inference & API/DB */}
          <path
            d="M786 117 H799 V220 H786 M799 169 H812"
            fill="none"
            stroke="#142b47"
            strokeWidth="1.25"
          />
          <polygon points="812,165 820,169 812,173" fill="#142b47" />

          {/* Column 5: Client */}
          <rect x="820" y="96" width="102" height="146" fill="#ffffff" stroke="#142b47" strokeWidth="1.25" />
          <text x="832" y="118" fontFamily="monospace" fontSize="9.5" fill="#142b47">06 · CLIENT</text>
          <text x="832" y="140" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">Next.js</text>
          <text x="832" y="158" fontFamily="sans-serif" fontSize="11" fill="#39424f">Terminal</text>
          <text x="832" y="176" fontFamily="sans-serif" fontSize="11" fill="#39424f">AI Labs UI</text>
          <text x="832" y="194" fontFamily="sans-serif" fontSize="11" fill="#39424f">REST API</text>
          <text x="832" y="224" fontFamily="monospace" fontSize="9.5" fill="#5a6575">TLS 1.3</text>

          {/* Bottom Cross-Cutting Governance Strip */}
          <rect x="20" y="330" width="920" height="52" fill="#f1f0eb" stroke="#d6dae0" />
          <text x="36" y="352" fontFamily="monospace" fontSize="10" fill="#5a6575" letterSpacing="0.8">
            CROSS-CUTTING GOVERNANCE, SECURITY &amp; OPERATIONS (TERRAFORM + DOCKER + GITHUB ACTIONS)
          </text>
          <text x="36" y="370" fontFamily="sans-serif" fontSize="11.5" fill="#11161d">
            AWS IAM (Least Privilege)   ·   AWS KMS (Encryption at Rest)   ·   Secrets Manager   ·   Amazon CloudWatch   ·   AWS Budgets Auto-Shutdown
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>FIG. 01 — Proposed AWS data, training, tracking, and serving topology.</span>
        <span>Status: Target design · Pending AWS provisioning</span>
      </figcaption>
    </figure>
  );
}
