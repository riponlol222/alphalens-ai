# AlphaLens AI — Local Baseline Research Pipeline

Reproducible, leakage-guarded local prototype for `Quant-1 Nano` volatility-quantile forecasting.

## Scope & Disclosures
- **Hardware**: Local workstation (`NVIDIA GeForce RTX 3070` or CPU fallback) — **not** AWS EC2 G5/G6e.
- **Data**: Public historical index data (`^NSEI`, NIFTY 50) downloaded via `yfinance` for **non-commercial pipeline verification only**. Commercial SaaS deployment requires licensed vendor data.
- **No trading claims**: Models predict next-5-session realized volatility quantiles (`p10`, `p50`, `p90`) compared against an `EWMA (λ = 0.94)` baseline — not buy/sell signals or live return guarantees.
- **Zero leakage**: Strict chronological `70% / 15% / 15%` split with explicit 5-session embargo gaps between windows. Feature scalers are fit strictly on the training window.

## Run Locally
```powershell
pip install -r ml/requirements.txt
python ml/train_baseline.py
```

## Outputs
- `ml/mlflow.db` — Real MLflow SQLite tracking store (inspect with `mlflow ui --backend-store-uri sqlite:///ml/mlflow.db`).
- `src/data/verifiedRuns.json` — Verbatim metrics exported from the executed runs for `/research`.
- `ml/artifacts/data_manifest.json` — SHA-256 dataset checksum and exact split cutoff dates.
