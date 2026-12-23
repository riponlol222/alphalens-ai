# AlphaLens AI

AI-native quantitative financial research, walk-forward backtesting, and portfolio risk analytics platform — built with Next.js, TypeScript, Tailwind CSS, PyTorch, and MLflow.

- **Website:** https://alphalensai.site
- **Founder:** Ripon Mallick
- **Contact:** riponmallick@alphalensai.site
- **Stage:** Early Access · Active R&D (India-first, global expansion planned)
- **Target v1.0:** June 2027

## Repository Structure

```text
.
├── src/
│   ├── app/             # 30 core routes + 5 dynamic model card routes (App Router)
│   ├── components/      # Institutional UI, Research Workbench, GPU Budget Calculator, SVG diagrams
│   └── data/            # Structured site metadata, model cards, specs & exported baseline metrics
├── public/images/       # Bespoke monochrome architectural technical plates (PLATE 01–09 + hero)
└── ml/
    ├── train_baseline.py    # Reproducible Quant-1 Nano PyTorch + MLflow baseline
    ├── requirements.txt     # Python ML dependencies
    └── README.md            # Baseline methodology, splits & disclosures
```

## Quant-1 Nano Local Baseline (`ml/`)

- **Hardware:** Local workstation (`NVIDIA GeForce RTX 3070`) — pre-AWS EC2 `G5`/`G6e`.
- **Dataset:** Public `^NSEI` (NIFTY 50) daily OHLCV (`4,142` usable rows, `2010–2026`, `yfinance` non-commercial prototype only).
- **Validation:** Strict chronological `70% / 15% / 15%` split with 5-session embargo gaps; scalers fit strictly on training folds.
- **Result summary:** 6 hyperparameter runs archived verbatim in `src/data/verifiedRuns.json` (`0.0522–0.0543` holdout realized-volatility RMSE vs `0.0611` EWMA `λ = 0.94`; empirical 80% interval coverage `65.2%–74.0%`, motivating future recalibration).

Run locally:

```powershell
# Web platform
npm install
npm run dev

# Reproducible ML baseline
pip install -r ml/requirements.txt
python ml/train_baseline.py
```

## Compliance & Disclosures

- Initial platform scope focuses strictly on financial research, backtesting, portfolio analytics, and simulated workflows.
- Real-money automated brokerage execution and personalized investment advisory remain gated on applicable regulatory approvals.
- Public market-data downloads in `ml/` are for non-commercial pipeline verification only; commercial deployment requires licensed vendor data.
