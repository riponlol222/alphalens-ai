export function ExperimentLifecycleDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 172"
          className="w-full min-w-[700px] h-auto"
          role="img"
          aria-labelledby="exp-life-title exp-life-desc"
        >
          <title id="exp-life-title">Quant-1 Experiment Lifecycle</title>
          <desc id="exp-life-desc">
            Six-stage reproducible MLflow workflow from specification and local smoke test to EC2
            G5 training, leakage audit, baseline gate, and published model card.
          </desc>

          {[
            { x: 18, tag: "01", title: "Spec", sub: "Hypotheses &\nmetric locked", fill: "#f7f6f2", stroke: "#d6dae0", text: "#11161d" },
            { x: 168, tag: "02", title: "Smoke Test", sub: "CPU sample\nshape checks", fill: "#ffffff", stroke: "#d6dae0", text: "#11161d" },
            { x: 318, tag: "03", title: "G5 / G6e Run", sub: "Mixed precision\n+ S3 ckpts", fill: "#142b47", stroke: "#142b47", text: "#ffffff" },
            { x: 468, tag: "04", title: "MLflow Log", sub: "Seed, SHA-256\n& cost trace", fill: "#eef2f7", stroke: "#c5d1e0", text: "#11161d" },
            { x: 618, tag: "05", title: "Audit Gate", sub: "Leakage check\nvs baseline", fill: "#ecf3ef", stroke: "#1d5740", text: "#11161d" },
            { x: 768, tag: "06", title: "Model Card", sub: "Publish gains\n& failures", fill: "#ffffff", stroke: "#142b47", text: "#11161d" },
          ].map((b, i) => (
            <g key={b.tag}>
              <rect x={b.x} y="34" width="130" height="96" fill={b.fill} stroke={b.stroke} strokeWidth="1.2" />
              <text x={b.x + 12} y="55" fontFamily="monospace" fontSize="10" fill={b.fill === "#142b47" ? "#c5d1e0" : "#5a6575"}>
                STAGE {b.tag}
              </text>
              <text x={b.x + 12} y="77" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill={b.text}>
                {b.title}
              </text>
              {b.sub.split("\n").map((line, li) => (
                <text
                  key={line}
                  x={b.x + 12}
                  y={98 + li * 16}
                  fontFamily="sans-serif"
                  fontSize="10.5"
                  fill={b.fill === "#142b47" ? "#eef2f7" : "#39424f"}
                >
                  {line}
                </text>
              ))}
              {i < 5 && (
                <>
                  <line x1={b.x + 130} y1="82" x2={b.x + 144} y2="82" stroke="#142b47" strokeWidth="1.2" />
                  <polygon points={`${b.x + 144},78 ${b.x + 150},82 ${b.x + 144},86`} fill="#142b47" />
                </>
              )}
            </g>
          ))}

          <text x="18" y="154" fontFamily="monospace" fontSize="10" fill="#5a6575">
            FAILED OR NEGATIVE RUNS REMAIN ARCHIVED IN MLFLOW — NEVER SILENTLY DELETED
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>FIG. L-01 — Proposed reproducible experiment lifecycle before model promotion.</span>
        <span>0 runs executed · Pre-launch spec</span>
      </figcaption>
    </figure>
  );
}

export function SecurityPerimeterDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 230"
          className="w-full min-w-[700px] h-auto"
          role="img"
          aria-labelledby="sec-diag-title sec-diag-desc"
        >
          <title id="sec-diag-title">Nested AWS Security Perimeter</title>
          <desc id="sec-diag-desc">
            Traffic flows from public TLS 1.3 edge through Cognito JWT verification into private
            API subnets and strictly isolated training and database subnets guarded by IAM, KMS,
            Secrets Manager, and CloudWatch billing alarms.
          </desc>

          <rect x="20" y="20" width="880" height="190" fill="#f7f6f2" stroke="#d6dae0" strokeDasharray="4 4" />
          <text x="36" y="42" fontFamily="monospace" fontSize="10" fill="#5a6575">
            ZONE 00 · PUBLIC TLS 1.3 EDGE &amp; RATE LIMITING
          </text>

          <rect x="44" y="58" width="210" height="130" fill="#ffffff" stroke="#142b47" strokeWidth="1.2" />
          <text x="58" y="80" fontFamily="monospace" fontSize="10" fill="#142b47">ZONE 01 · IDENTITY</text>
          <text x="58" y="102" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Cognito + IAM</text>
          <text x="58" y="124" fontFamily="sans-serif" fontSize="11" fill="#39424f">· MFA on root / console</text>
          <text x="58" y="142" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Short-lived task roles</text>
          <text x="58" y="160" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Scoped Bearer API keys</text>

          <line x1="254" y1="123" x2="294" y2="123" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="294,119 302,123 294,127" fill="#142b47" />

          <rect x="302" y="58" width="260" height="130" fill="#eef2f7" stroke="#142b47" strokeWidth="1.2" />
          <text x="316" y="80" fontFamily="monospace" fontSize="10" fill="#142b47">ZONE 02 · PRIVATE APP SUBNET</text>
          <text x="316" y="102" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">FastAPI + Inference</text>
          <text x="316" y="124" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Strict Pydantic schema gates</text>
          <text x="316" y="142" fontFamily="sans-serif" fontSize="11" fill="#39424f">· No inbound SSH from internet</text>
          <text x="316" y="160" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Secrets injected at runtime</text>

          <line x1="562" y1="123" x2="602" y2="123" stroke="#1d5740" strokeWidth="1.25" />
          <polygon points="602,119 610,123 602,127" fill="#1d5740" />

          <rect x="610" y="58" width="266" height="130" fill="#ecf3ef" stroke="#1d5740" strokeWidth="1.25" />
          <text x="624" y="80" fontFamily="monospace" fontSize="10" fill="#1d5740">ZONE 03 · ISOLATED DATA &amp; GPU</text>
          <text x="624" y="102" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">S3 · RDS · EC2 G5/G6e</text>
          <text x="624" y="124" fontFamily="sans-serif" fontSize="11" fill="#39424f">· SSE-KMS encryption at rest</text>
          <text x="624" y="142" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Restricted egress allow-list</text>
          <text x="624" y="160" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Idle GPU auto-stop alarms</text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>FIG. S-01 — Planned VPC isolation zones and encryption perimeter.</span>
        <span>Pre-audit design baseline</span>
      </figcaption>
    </figure>
  );
}

export function UnifiedCampusPlate() {
  const pavilions = [
    { x: 250, y: 120, h: 42 },
    { x: 378, y: 170, h: 52 },
    { x: 506, y: 220, h: 38 },
    { x: 162, y: 174, h: 36 },
    { x: 290, y: 224, h: 48 },
    { x: 418, y: 274, h: 34 },
  ];

  return (
    <svg
      viewBox="0 0 800 450"
      className="w-full h-auto max-h-[400px]"
      role="img"
      aria-labelledby="campus-plate-title campus-plate-desc"
    >
      <title id="campus-plate-title">Six unified divisions on one foundation slab</title>
      <desc id="campus-plate-desc">
        Monochrome isometric architectural blueprint showing six interconnected rectangular
        pavilions sharing a single foundation plinth representing one startup organization.
      </desc>

      {/* Construction rays */}
      <g stroke="#e6e8ec" strokeWidth="0.75" strokeDasharray="4 4">
        <line x1="60" y1="228" x2="730" y2="228" />
        <line x1="150" y1="355" x2="640" y2="95" />
        <line x1="190" y1="90" x2="660" y2="390" />
      </g>

      {/* Monolithic shared foundation plinth */}
      <g stroke="#1f2733" strokeWidth="1.2">
        <polygon points="88,236 392,100 712,236 408,376" fill="#f7f6f2" />
        <polygon points="88,236 408,376 408,402 88,262" fill="#eceae3" />
        <polygon points="408,376 712,236 712,262 408,402" fill="#dedcd3" />
      </g>

      {/* Plinth surface grid lines */}
      <g stroke="#d5d3ca" strokeWidth="0.7">
        <line x1="164" y1="202" x2="484" y2="342" />
        <line x1="240" y1="168" x2="560" y2="308" />
        <line x1="316" y1="134" x2="636" y2="274" />
        <line x1="195" y1="283" x2="499" y2="147" />
        <line x1="302" y1="330" x2="606" y2="194" />
      </g>

      {/* Thin corridor bridges connecting all six pavilions */}
      <g stroke="#5a6575" strokeWidth="2.5" opacity="0.6">
        <line x1="305" y1="168" x2="430" y2="218" />
        <line x1="430" y1="218" x2="555" y2="268" />
        <line x1="217" y1="222" x2="345" y2="272" />
        <line x1="345" y1="272" x2="473" y2="322" />
        <line x1="305" y1="168" x2="217" y2="222" />
        <line x1="430" y1="218" x2="345" y2="272" />
        <line x1="555" y1="268" x2="473" y2="322" />
      </g>

      {/* Six isometric rectangular pavilions */}
      {pavilions.map((p, idx) => (
        <g key={idx}>
          {/* Top roof */}
          <polygon
            points={`${p.x},${p.y - p.h} ${p.x + 58},${p.y - 24 - p.h} ${p.x + 114},${p.y - p.h} ${p.x + 56},${p.y + 24 - p.h}`}
            fill="#ffffff"
            stroke="#142b47"
            strokeWidth="1.2"
          />
          {/* Left face */}
          <polygon
            points={`${p.x},${p.y - p.h} ${p.x + 56},${p.y + 24 - p.h} ${p.x + 56},${p.y + 24} ${p.x},${p.y}`}
            fill="#f2f4f7"
            stroke="#1f2733"
            strokeWidth="1.1"
          />
          {/* Right face */}
          <polygon
            points={`${p.x + 56},${p.y + 24 - p.h} ${p.x + 114},${p.y - p.h} ${p.x + 114},${p.y} ${p.x + 56},${p.y + 24}`}
            fill="#e2e6ec"
            stroke="#1f2733"
            strokeWidth="1.1"
          />
          {/* Subtle roof drafting crosshairs */}
          <line
            x1={p.x + 28}
            y1={p.y - 12 - p.h}
            x2={p.x + 85}
            y2={p.y + 12 - p.h}
            stroke="#8e98a6"
            strokeWidth="0.7"
          />
          <line
            x1={p.x + 29}
            y1={p.y + 12 - p.h}
            x2={p.x + 86}
            y2={p.y - 12 - p.h}
            stroke="#8e98a6"
            strokeWidth="0.7"
          />
        </g>
      ))}
    </svg>
  );
}

