export function PipelineLeakageDiagram() {
  return (
    <figure className="border border-border bg-paper rounded-[2px] p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 880 170"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-labelledby="split-title split-desc"
        >
          <title id="split-title">Chronological Train, Validation, and Test Split</title>
          <desc id="split-desc">
            Strict chronological timeline separating Training window, Embargo gap, Validation
            window, Embargo gap, and Out-of-time Test window to avoid look-ahead data leakage.
          </desc>

          <line x1="30" y1="30" x2="850" y2="30" stroke="#5a6575" strokeWidth="1" />
          <polygon points="844,26 852,30 844,34" fill="#5a6575" />
          <text x="30" y="19" fontFamily="monospace" fontSize="10.5" fill="#5a6575">
            STRICT CHRONOLOGICAL TIME AXIS (NO RANDOM SHUFFLING)
          </text>
          <text x="770" y="19" fontFamily="monospace" fontSize="10.5" fill="#5a6575">
            PRESENT →
          </text>

          <rect x="30" y="54" width="380" height="58" fill="#142b47" />
          <text x="46" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#ffffff">
            Training Window
          </text>
          <text x="46" y="98" fontFamily="monospace" fontSize="10.5" fill="#c5d1e0">
            Scalers, encoders &amp; adapters fit strictly here
          </text>

          <rect x="414" y="54" width="44" height="58" fill="#f7f1e6" stroke="#734b12" strokeDasharray="3 2" />
          <text x="436" y="86" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#734b12">
            GAP
          </text>

          <rect x="462" y="54" width="166" height="58" fill="#eef2f7" stroke="#142b47" />
          <text x="478" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#11161d">
            Validation
          </text>
          <text x="478" y="98" fontFamily="monospace" fontSize="10.5" fill="#39424f">
            Hyperparameter selection
          </text>

          <rect x="632" y="54" width="44" height="58" fill="#f7f1e6" stroke="#734b12" strokeDasharray="3 2" />
          <text x="654" y="86" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#734b12">
            GAP
          </text>

          <rect x="680" y="54" width="170" height="58" fill="#ecf3ef" stroke="#1d5740" />
          <text x="696" y="79" fontFamily="sans-serif" fontSize="13" fontWeight="600" fill="#1d5740">
            Holdout Test
          </text>
          <text x="696" y="98" fontFamily="monospace" fontSize="10.5" fill="#1d5740">
            Single frozen evaluation
          </text>

          <text x="436" y="136" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#734b12">
            Embargo horizon
          </text>
          <text x="654" y="136" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#734b12">
            Embargo horizon
          </text>
          <text x="30" y="156" fontFamily="sans-serif" fontSize="11.5" fill="#39424f">
            Publication UTC timestamps for news and acceptance dates for filings prevent future information from entering past training windows.
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 pt-3 border-t border-border-subtle font-mono text-[11px] text-ink-muted">
        FIG. 02 — Planned walk-forward temporal split and embargo rule to prevent look-ahead leakage.
      </figcaption>
    </figure>
  );
}
