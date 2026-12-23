export function TerminalFlowDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 190"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-labelledby="term-diag-title term-diag-desc"
        >
          <title id="term-diag-title">AlphaLens AI Terminal Data-to-Viewport Flow</title>
          <desc id="term-diag-desc">
            Point-in-time locked market data, filings, and news feed into Quant-1 inference models,
            deterministic risk validation, and the unified Terminal viewport with simulated paper ledger.
          </desc>

          <rect x="18" y="34" width="190" height="122" fill="#f7f6f2" stroke="#d6dae0" />
          <text x="32" y="56" fontFamily="monospace" fontSize="10" fill="#5a6575">01 · AS-OF SNAPSHOT</text>
          <text x="32" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Point-in-Time Feeds</text>
          <line x1="32" y1="89" x2="194" y2="89" stroke="#e2e0d8" />
          <text x="32" y="109" fontFamily="sans-serif" fontSize="11" fill="#39424f">· OHLCV + adjustments</text>
          <text x="32" y="127" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Acceptance-dated filings</text>
          <text x="32" y="145" fontFamily="sans-serif" fontSize="11" fill="#39424f">· UTC-indexed news</text>

          <line x1="208" y1="95" x2="246" y2="95" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="246,91 254,95 246,99" fill="#142b47" />

          <rect x="254" y="34" width="196" height="122" fill="#142b47" />
          <text x="268" y="56" fontFamily="monospace" fontSize="10" fill="#c5d1e0">02 · MODEL LAYER</text>
          <text x="268" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">Quant-1 Inference</text>
          <line x1="268" y1="89" x2="436" y2="89" stroke="#304868" />
          <text x="268" y="109" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Quantile forecast bands</text>
          <text x="268" y="127" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Polarity &amp; uncertainty</text>
          <text x="268" y="145" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Grounded passage RAG</text>

          <line x1="450" y1="95" x2="488" y2="95" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="488,91 496,95 488,99" fill="#142b47" />

          <rect x="496" y="34" width="190" height="122" fill="#ffffff" stroke="#1d5740" strokeWidth="1.25" />
          <text x="510" y="56" fontFamily="monospace" fontSize="10" fill="#1d5740">03 · VERIFICATION</text>
          <text x="510" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Risk &amp; Citation Gate</text>
          <line x1="510" y1="89" x2="672" y2="89" stroke="#d9e7e0" />
          <text x="510" y="109" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Deterministic Python math</text>
          <text x="510" y="127" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Source offset checks</text>
          <text x="510" y="145" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Volatility / cap checks</text>

          <line x1="686" y1="95" x2="724" y2="95" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="724,91 732,95 724,99" fill="#142b47" />

          <rect x="732" y="34" width="170" height="122" fill="#ffffff" stroke="#142b47" strokeWidth="1.25" />
          <text x="746" y="56" fontFamily="monospace" fontSize="10" fill="#142b47">04 · WORKSPACE</text>
          <text x="746" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Terminal UI</text>
          <line x1="746" y1="89" x2="888" y2="89" stroke="#e6e8ec" />
          <text x="746" y="109" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Analysis viewport</text>
          <text x="746" y="127" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Citation memo drawer</text>
          <text x="746" y="145" fontFamily="monospace" fontSize="10" fill="#1d5740">Paper ledger only</text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>FIG. T-01 — Planned signal, citation, and simulation path inside AlphaLens AI Terminal.</span>
        <span>Pre-launch specification · Not a live trace</span>
      </figcaption>
    </figure>
  );
}

export function AlgoPipelineDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 220"
          className="w-full min-w-[700px] h-auto"
          role="img"
          aria-labelledby="algo-diag-title algo-diag-desc"
        >
          <title id="algo-diag-title">AlphaLens AI Algo Sequential Gate Pipeline</title>
          <desc id="algo-diag-desc">
            Five sequential gates from strategy specification to walk-forward backtest, cost model,
            pre-trade risk engine, and hard regulatory lock before any live broker execution.
          </desc>

          <rect x="20" y="32" width="150" height="96" fill="#f7f6f2" stroke="#d6dae0" />
          <text x="34" y="54" fontFamily="monospace" fontSize="10" fill="#5a6575">GATE 01</text>
          <text x="34" y="76" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">Signal Spec</text>
          <text x="34" y="96" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">Versioned ruleset</text>
          <text x="34" y="112" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">&amp; lookback cutoff</text>

          <line x1="170" y1="80" x2="196" y2="80" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="196,76 204,80 196,84" fill="#142b47" />

          <rect x="204" y="32" width="150" height="96" fill="#ffffff" stroke="#142b47" />
          <text x="218" y="54" fontFamily="monospace" fontSize="10" fill="#142b47">GATE 02</text>
          <text x="218" y="76" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">Walk-Forward</text>
          <text x="218" y="96" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">Embargoed folds</text>
          <text x="218" y="112" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">no random split</text>

          <line x1="354" y1="80" x2="380" y2="80" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="380,76 388,80 380,84" fill="#142b47" />

          <rect x="388" y="32" width="150" height="96" fill="#eef2f7" stroke="#c5d1e0" />
          <text x="402" y="54" fontFamily="monospace" fontSize="10" fill="#142b47">GATE 03</text>
          <text x="402" y="76" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">Cost Engine</text>
          <text x="402" y="96" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">Fees, STT, spread,</text>
          <text x="402" y="112" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">slippage &amp; delay</text>

          <line x1="538" y1="80" x2="564" y2="80" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="564,76 572,80 564,84" fill="#142b47" />

          <rect x="572" y="32" width="150" height="96" fill="#ecf3ef" stroke="#1d5740" />
          <text x="586" y="54" fontFamily="monospace" fontSize="10" fill="#1d5740">GATE 04</text>
          <text x="586" y="76" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#11161d">Pre-Trade Risk</text>
          <text x="586" y="96" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">Size caps, kill-switch,</text>
          <text x="586" y="112" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">paper fill audit log</text>

          <line x1="722" y1="80" x2="748" y2="80" stroke="#734b12" strokeWidth="1.25" strokeDasharray="3 3" />
          <polygon points="748,76 756,80 748,84" fill="#734b12" />

          <rect x="756" y="32" width="144" height="96" fill="#f7f1e6" stroke="#734b12" strokeWidth="1.25" />
          <text x="770" y="54" fontFamily="monospace" fontSize="10" fill="#734b12">GATE 05 · LOCKED</text>
          <text x="770" y="76" fontFamily="sans-serif" fontSize="12.5" fontWeight="600" fill="#734b12">Live Broker</text>
          <text x="770" y="96" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">Disabled pending</text>
          <text x="770" y="112" fontFamily="sans-serif" fontSize="10.5" fill="#39424f">SEBI / exchange review</text>

          {/* Bottom state bar */}
          <rect x="20" y="154" width="702" height="44" fill="#f1f0eb" stroke="#d6dae0" />
          <text x="36" y="180" fontFamily="monospace" fontSize="10.5" fill="#1d5740">
            v1.0 RELEASE BOUNDARY:  IDLE  →  SIMULATING (PAPER)  →  AUDIT_LOGGED  |  BREACH → HALTED_RISK_LIMIT
          </text>
          <rect x="756" y="154" width="144" height="44" fill="#f7f1e6" stroke="#e3d1b2" />
          <text x="828" y="180" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#734b12">
            Q3 2027+ GATE
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>FIG. A-01 — Proposed sequential validation and kill-switch pipeline for AlphaLens AI Algo.</span>
        <span>Pre-launch specification · Live execution locked</span>
      </figcaption>
    </figure>
  );
}

export function AdvisoryGroundingDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 196"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-labelledby="adv-diag-title adv-diag-desc"
        >
          <title id="adv-diag-title">Citation-Grounded Intelligence Architecture</title>
          <desc id="adv-diag-desc">
            Licensed corporate filings are indexed by acceptance timestamp, retrieved into Quant-1
            Base or Pro alongside deterministic Python math, verified for source offsets, and either
            returned as a cited research memo or abstained.
          </desc>

          <rect x="20" y="34" width="180" height="126" fill="#f7f6f2" stroke="#d6dae0" />
          <text x="34" y="56" fontFamily="monospace" fontSize="10" fill="#5a6575">01 · ARCHIVE</text>
          <text x="34" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Primary Filings</text>
          <text x="34" y="102" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Annual &amp; quarterly</text>
          <text x="34" y="120" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Earnings transcripts</text>
          <text x="34" y="138" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Acceptance date hash</text>

          <line x1="200" y1="97" x2="236" y2="97" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="236,93 244,97 236,101" fill="#142b47" />

          <rect x="244" y="34" width="194" height="126" fill="#142b47" />
          <text x="258" y="56" fontFamily="monospace" fontSize="10" fill="#c5d1e0">02 · RETRIEVAL &amp; LLM</text>
          <text x="258" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">Quant-1 Base / Pro</text>
          <text x="258" y="102" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Passage chunk index</text>
          <text x="258" y="120" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Python ratio engine</text>
          <text x="258" y="138" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Source-offset tagging</text>

          <line x1="438" y1="97" x2="474" y2="97" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="474,93 482,97 474,101" fill="#142b47" />

          <rect x="482" y="34" width="184" height="126" fill="#ffffff" stroke="#142b47" strokeWidth="1.25" />
          <text x="496" y="56" fontFamily="monospace" fontSize="10" fill="#142b47">03 · VERIFIER</text>
          <text x="496" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Grounding Checks</text>
          <text x="496" y="102" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Citation presence check</text>
          <text x="496" y="120" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Numeric match audit</text>
          <text x="496" y="138" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Advice-phrase filter</text>

          {/* Split outputs */}
          <path d="M666 72 H704 M704 72 V64 H720" fill="none" stroke="#1d5740" strokeWidth="1.25" />
          <polygon points="720,60 728,64 720,68" fill="#1d5740" />
          <rect x="728" y="34" width="172" height="58" fill="#ecf3ef" stroke="#1d5740" />
          <text x="742" y="57" fontFamily="monospace" fontSize="10" fill="#1d5740">PASS · CITED MEMO</text>
          <text x="742" y="76" fontFamily="sans-serif" fontSize="11" fill="#11161d">Source-linked summary</text>

          <path d="M666 122 H704 M704 122 V130 H720" fill="none" stroke="#734b12" strokeWidth="1.25" />
          <polygon points="720,126 728,130 720,134" fill="#734b12" />
          <rect x="728" y="102" width="172" height="58" fill="#f7f1e6" stroke="#734b12" />
          <text x="742" y="125" fontFamily="monospace" fontSize="10" fill="#734b12">FAIL · ABSTAIN</text>
          <text x="742" y="144" fontFamily="sans-serif" fontSize="11" fill="#11161d">Flag missing evidence</text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>FIG. D-01 — Grounded retrieval, deterministic ratio math, and abstention flow for research intelligence.</span>
        <span>Personalized advice remains gated</span>
      </figcaption>
    </figure>
  );
}

export function RiskDecompositionDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 920 190"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-labelledby="risk-diag-title risk-diag-desc"
        >
          <title id="risk-diag-title">Portfolio Risk Decomposition Flow</title>
          <desc id="risk-diag-desc">
            Portfolio holdings combine with covariance estimation and macro regime flags to produce
            volatility-scaled weights, tail-risk VaR and CVaR reports, and drawdown guardrails.
          </desc>

          <rect x="20" y="34" width="186" height="122" fill="#f7f6f2" stroke="#d6dae0" />
          <text x="34" y="56" fontFamily="monospace" fontSize="10" fill="#5a6575">01 · PORTFOLIO STATE</text>
          <text x="34" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Simulated Holdings</text>
          <text x="34" y="102" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Weights vector (w)</text>
          <text x="34" y="120" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Horizon &amp; liquidity</text>
          <text x="34" y="138" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Sector / factor tags</text>

          <line x1="206" y1="95" x2="244" y2="95" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="244,91 252,95 244,99" fill="#142b47" />

          <rect x="252" y="34" width="198" height="122" fill="#142b47" />
          <text x="266" y="56" fontFamily="monospace" fontSize="10" fill="#c5d1e0">02 · QUANT-1 RISK</text>
          <text x="266" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">Covariance &amp; Regime</text>
          <text x="266" y="102" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· EWMA &amp; shrunk Σ matrix</text>
          <text x="266" y="120" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Rolling correlation shift</text>
          <text x="266" y="138" fontFamily="sans-serif" fontSize="11" fill="#eef2f7">· Stress-state conditioning</text>

          <line x1="450" y1="95" x2="488" y2="95" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="488,91 496,95 488,99" fill="#142b47" />

          <rect x="496" y="34" width="186" height="122" fill="#eef2f7" stroke="#c5d1e0" />
          <text x="510" y="56" fontFamily="monospace" fontSize="10" fill="#142b47">03 · METRICS</text>
          <text x="510" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Tail Diagnostics</text>
          <text x="510" y="102" fontFamily="sans-serif" fontSize="11" fill="#39424f">· VaR₉₅ &amp; CVaR₉₅</text>
          <text x="510" y="120" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Marginal risk (MRCᵢ)</text>
          <text x="510" y="138" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Drawdown recovery</text>

          <line x1="682" y1="95" x2="720" y2="95" stroke="#142b47" strokeWidth="1.25" />
          <polygon points="720,91 728,95 720,99" fill="#142b47" />

          <rect x="728" y="34" width="172" height="122" fill="#ecf3ef" stroke="#1d5740" />
          <text x="742" y="56" fontFamily="monospace" fontSize="10" fill="#1d5740">04 · OUTPUT BOUND</text>
          <text x="742" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">Sizing Guardrails</text>
          <text x="742" y="102" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Vol-scaled weights</text>
          <text x="742" y="120" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Concentration alerts</text>
          <text x="742" y="138" fontFamily="sans-serif" fontSize="11" fill="#39424f">· Stress report export</text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>FIG. R-01 — Portfolio variance, regime conditioning, and sizing pipeline.</span>
        <span>Diagnostics only · Not a guarantee</span>
      </figcaption>
    </figure>
  );
}

export function AlgoIsometricPlate({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      viewBox="0 0 800 450"
      className={`w-full h-auto ${compact ? "" : "max-h-[420px]"}`}
      role="img"
      aria-labelledby="algo-plate-title algo-plate-desc"
    >
      <title id="algo-plate-title">Sequential validation gates technical plate</title>
      <desc id="algo-plate-desc">
        Monochrome isometric engineering blueprint of five sequential validation gate frames
        mounted along twin parallel guide rails ending at a locked regulatory stop bar.
      </desc>

      {/* Faint drafting construction grid */}
      <g stroke="#e6e8ec" strokeWidth="0.7" opacity="0.9">
        <line x1="60" y1="365" x2="740" y2="95" strokeDasharray="4 4" />
        <line x1="115" y1="388" x2="760" y2="132" strokeDasharray="4 4" />
        <line x1="150" y1="80" x2="650" y2="395" strokeDasharray="3 5" />
      </g>

      {/* Twin parallel isometric guide rails */}
      <g stroke="#2c3542" strokeWidth="1.2" fill="#f7f6f2">
        <polygon points="90,342 660,115 676,122 106,349" />
        <polygon points="150,378 720,151 736,158 166,385" />
      </g>
      <g stroke="#5a6575" strokeWidth="0.8">
        <line x1="90" y1="342" x2="90" y2="351" />
        <line x1="106" y1="349" x2="106" y2="358" />
        <line x1="90" y1="351" x2="660" y2="124" />
        <line x1="150" y1="378" x2="150" y2="387" />
        <line x1="166" y1="385" x2="166" y2="394" />
        <line x1="150" y1="387" x2="720" y2="160" />
      </g>

      {/* Five sequential isometric gate frames along the rails */}
      {[
        { dx: 0, dy: 0, locked: false, hatched: false },
        { dx: 112, dy: -45, locked: false, hatched: true },
        { dx: 224, dy: -90, locked: false, hatched: false },
        { dx: 336, dy: -135, locked: false, hatched: true },
        { dx: 448, dy: -180, locked: true, hatched: false },
      ].map((g, idx) => (
        <g key={idx} transform={`translate(${g.dx}, ${g.dy})`}>
          {/* Base rail clamp */}
          <polygon
            points="126,336 144,329 214,370 196,377"
            fill={g.locked ? "#f7f1e6" : "#ffffff"}
            stroke={g.locked ? "#734b12" : "#2c3542"}
            strokeWidth="1.15"
          />
          {/* Outer isometric gate slab */}
          <polygon
            points="132,202 204,244 204,364 132,322"
            fill={g.locked ? "#f7f1e6" : "#ffffff"}
            fillOpacity="0.92"
            stroke={g.locked ? "#734b12" : "#1f2733"}
            strokeWidth="1.25"
          />
          {/* Side thickness */}
          <polygon
            points="204,244 218,238 218,358 204,364"
            fill={g.locked ? "#ede2cc" : "#eceff3"}
            stroke={g.locked ? "#734b12" : "#2c3542"}
            strokeWidth="1.1"
          />
          <polygon
            points="132,202 146,196 218,238 204,244"
            fill={g.locked ? "#f5ebd7" : "#f7f6f2"}
            stroke={g.locked ? "#734b12" : "#2c3542"}
            strokeWidth="1.1"
          />
          {/* Inner aperture or locked stop bar */}
          {g.locked ? (
            <g stroke="#734b12" strokeWidth="1.2">
              <line x1="146" y1="230" x2="190" y2="256" />
              <line x1="146" y1="256" x2="190" y2="282" />
              <line x1="146" y1="282" x2="190" y2="308" />
              <line x1="146" y1="308" x2="190" y2="334" />
              <line x1="168" y1="224" x2="168" y2="342" strokeDasharray="3 3" />
            </g>
          ) : (
            <>
              <polygon
                points="147,230 189,255 189,336 147,311"
                fill="none"
                stroke="#5a6575"
                strokeWidth="0.95"
              />
              {g.hatched && (
                <g stroke="#8e98a6" strokeWidth="0.65">
                  <line x1="147" y1="246" x2="163" y2="239" />
                  <line x1="147" y1="268" x2="178" y2="254" />
                  <line x1="147" y1="290" x2="189" y2="271" />
                  <line x1="152" y1="310" x2="189" y2="293" />
                  <line x1="172" y1="323" x2="189" y2="315" />
                </g>
              )}
              <line x1="168" y1="242" x2="168" y2="323" stroke="#9aa3af" strokeWidth="0.7" strokeDasharray="2 3" />
            </>
          )}
          {/* Top calibration ticks */}
          <g stroke="#5a6575" strokeWidth="0.7">
            <line x1="138" y1="199" x2="138" y2="188" />
            <line x1="168" y1="217" x2="168" y2="207" />
            <line x1="198" y1="234" x2="198" y2="224" />
          </g>
        </g>
      ))}

      {/* Central horizontal signal axis threading through open apertures */}
      <line x1="78" y1="324" x2="606" y2="114" stroke="#142b47" strokeWidth="1.35" strokeDasharray="6 4" />
      <circle cx="606" cy="114" r="3.5" fill="#734b12" />

      {/* Outer measurement bracket ticks */}
      <g stroke="#8e98a6" strokeWidth="0.75">
        <line x1="88" y1="378" x2="722" y2="184" opacity="0.35" />
        <line x1="132" y1="176" x2="580" y2="-4" opacity="0.35" />
      </g>
    </svg>
  );
}

