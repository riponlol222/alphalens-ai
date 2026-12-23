"""
AlphaLens AI — Quant-1 Nano Local Baseline Prototype
-----------------------------------------------------
Real PyTorch + MLflow experiment running a strict chronological, embargoed
split on public ^NSEI (NIFTY 50) daily OHLCV history downloaded via yfinance.

Task: Predict next-5-session annualized realized volatility quantiles (p10, p50, p90)
      using a compact temporal Conv1D-GRU encoder and pinball loss, benchmarked
      strictly against EWMA (lambda = 0.94) on the identical holdout test split.

NOTE: Non-commercial research prototype executed on local hardware prior to
      licensed dataset acquisition and AWS EC2 G5/G6e quota allocation.
"""

from __future__ import annotations

import hashlib
import json
import math
import random
import time
from datetime import datetime, timezone
from pathlib import Path

import mlflow
import numpy as np
import pandas as pd
import torch
import torch.nn as nn
import yfinance as yf
from torch.utils.data import DataLoader, TensorDataset

SEED = 42
SYMBOL = "^NSEI"
START_DATE = "2010-01-01"
LOOKBACK = 30
HORIZON = 5
EMBARGO = 5
QUANTILES = [0.1, 0.5, 0.9]
EPOCHS = 35

ROOT = Path(__file__).resolve().parent.parent
ML_DIR = ROOT / "ml"
ARTIFACT_DIR = ML_DIR / "artifacts"
OUT_JSON = ROOT / "src" / "data" / "verifiedRuns.json"


def set_seed(seed: int) -> None:
    random.seed(seed)
    np.random.seed(seed)
    torch.manual_seed(seed)
    if torch.cuda.is_available():
        torch.cuda.manual_seed_all(seed)


def pinball_loss(preds: torch.Tensor, target: torch.Tensor, quantiles: list[float]) -> torch.Tensor:
    losses = []
    for i, q in enumerate(quantiles):
        err = target - preds[:, i]
        losses.append(torch.maximum(q * err, (q - 1.0) * err))
    return torch.stack(losses, dim=1).mean()


class Quant1NanoBaseline(nn.Module):
    """Compact temporal encoder (~42K params) for local pipeline verification."""

    def __init__(self, in_features: int, hidden: int = 48, n_quantiles: int = 3) -> None:
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv1d(in_features, hidden, kernel_size=3, padding=1),
            nn.GELU(),
            nn.Conv1d(hidden, hidden, kernel_size=3, padding=2, dilation=2),
            nn.GELU(),
        )
        self.gru = nn.GRU(hidden, hidden, num_layers=1, batch_first=True)
        self.head = nn.Sequential(
            nn.Linear(hidden, 32),
            nn.GELU(),
            nn.Linear(32, n_quantiles),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # x: (B, T, F)
        h = self.conv(x.transpose(1, 2)).transpose(1, 2)
        out, _ = self.gru(h)
        return self.head(out[:, -1, :])


def compute_ewma_vol(log_returns: np.ndarray, lam: float = 0.94) -> np.ndarray:
    var = np.zeros_like(log_returns, dtype=np.float64)
    init_var = np.var(log_returns[:30]) if len(log_returns) >= 30 else np.var(log_returns)
    var[0] = max(float(init_var), 1e-8)
    for t in range(1, len(log_returns)):
        var[t] = lam * var[t - 1] + (1.0 - lam) * (log_returns[t - 1] ** 2)
    return np.sqrt(var) * math.sqrt(252.0)


def load_dataset() -> tuple[pd.DataFrame, str, dict]:
    ARTIFACT_DIR.mkdir(parents=True, exist_ok=True)
    raw = yf.download(SYMBOL, start=START_DATE, auto_adjust=True, progress=False)
    if raw is None or raw.empty:
        raise RuntimeError(f"Failed to download {SYMBOL} data from yfinance.")

    if isinstance(raw.columns, pd.MultiIndex):
        raw.columns = [c[0] for c in raw.columns]

    df = raw[["Open", "High", "Low", "Close", "Volume"]].dropna().copy()
    csv_bytes = df.to_csv(index=True).encode("utf-8")
    data_sha256 = hashlib.sha256(csv_bytes).hexdigest()

    df["ret"] = np.log(df["Close"] / df["Close"].shift(1))
    df["hl_range"] = (df["High"] - df["Low"]) / df["Close"]
    df["oc_ret"] = np.log(df["Close"] / df["Open"])
    df["rv_5"] = df["ret"].rolling(5).std() * math.sqrt(252.0)
    df["rv_20"] = df["ret"].rolling(20).std() * math.sqrt(252.0)
    df["ewma_vol"] = compute_ewma_vol(df["ret"].fillna(0.0).to_numpy())
    # Target: realized volatility over strictly future [t+1 .. t+HORIZON]
    future_sq = df["ret"].pow(2).shift(-1).iloc[::-1].rolling(HORIZON).mean().iloc[::-1]
    df["target_vol"] = np.sqrt(future_sq) * math.sqrt(252.0)

    df = df.dropna().copy()
    meta = {
        "symbol": SYMBOL,
        "source": "yfinance (public non-commercial prototype)",
        "raw_rows": int(len(raw)),
        "usable_rows": int(len(df)),
        "start_date": str(df.index.min().date()),
        "end_date": str(df.index.max().date()),
        "sha256": data_sha256,
    }
    return df, data_sha256, meta


def build_splits(df: pd.DataFrame) -> dict:
    feature_cols = ["ret", "hl_range", "oc_ret", "rv_5", "rv_20", "ewma_vol"]
    feat_vals = df[feature_cols].to_numpy(dtype=np.float32)
    target_vals = df["target_vol"].to_numpy(dtype=np.float32)
    ewma_vals = df["ewma_vol"].to_numpy(dtype=np.float32)
    dates = df.index.to_numpy()

    xs, ys, ewmas, end_dates = [], [], [], []
    for i in range(LOOKBACK - 1, len(df)):
        xs.append(feat_vals[i - LOOKBACK + 1 : i + 1])
        ys.append(target_vals[i])
        ewmas.append(ewma_vals[i])
        end_dates.append(str(pd.Timestamp(dates[i]).date()))

    X = np.stack(xs)
    y = np.array(ys, dtype=np.float32)
    ewma = np.array(ewmas, dtype=np.float32)

    n = len(X)
    train_end = int(n * 0.70)
    val_start = train_end + EMBARGO
    val_end = int(n * 0.85)
    test_start = val_end + EMBARGO

    # Fit scaler STRICTLY on training window (zero look-ahead leakage)
    mean = X[:train_end].reshape(-1, X.shape[-1]).mean(axis=0)
    std = X[:train_end].reshape(-1, X.shape[-1]).std(axis=0) + 1e-8

    X_norm = (X - mean) / std

    return {
        "feature_cols": feature_cols,
        "X_train": X_norm[:train_end],
        "y_train": y[:train_end],
        "X_val": X_norm[val_start:val_end],
        "y_val": y[val_start:val_end],
        "X_test": X_norm[test_start:],
        "y_test": y[test_start:],
        "ewma_test": ewma[test_start:],
        "split_dates": {
            "train": [end_dates[0], end_dates[train_end - 1]],
            "embargo_1_sessions": EMBARGO,
            "validation": [end_dates[val_start], end_dates[val_end - 1]],
            "embargo_2_sessions": EMBARGO,
            "test": [end_dates[test_start], end_dates[-1]],
            "counts": {
                "train": int(train_end),
                "validation": int(val_end - val_start),
                "test": int(n - test_start),
            },
        },
    }


def main() -> None:
    set_seed(SEED)
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    device_name = torch.cuda.get_device_name(0) if torch.cuda.is_available() else "CPU"
    print(f"Device: {device} ({device_name})")

    df, data_sha256, data_meta = load_dataset()
    splits = build_splits(df)

    # Non-ML baseline: EWMA (lambda = 0.94) on exact holdout test window
    y_test_np = splits["y_test"]
    ewma_test_np = splits["ewma_test"]
    ewma_rmse = float(np.sqrt(np.mean((ewma_test_np - y_test_np) ** 2)))
    ewma_mae = float(np.mean(np.abs(ewma_test_np - y_test_np)))

    # Save dataset manifest
    manifest = {**data_meta, "splits": splits["split_dates"], "lookback": LOOKBACK, "horizon": HORIZON}
    (ARTIFACT_DIR / "data_manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    db_path = (ML_DIR / "mlflow.db").resolve().as_posix()
    mlflow.set_tracking_uri(f"sqlite:///{db_path}")
    experiment_name = "Quant-1-Nano-Local-Baseline"
    mlflow.set_experiment(experiment_name)

    configs = [
        {"lr": 1e-4, "batch_size": 32, "weight_decay": 1e-5},
        {"lr": 3e-4, "batch_size": 32, "weight_decay": 1e-5},
        {"lr": 1e-3, "batch_size": 32, "weight_decay": 1e-5},
        {"lr": 1e-4, "batch_size": 64, "weight_decay": 1e-4},
        {"lr": 3e-4, "batch_size": 64, "weight_decay": 1e-4},
        {"lr": 1e-3, "batch_size": 64, "weight_decay": 1e-4},
    ]

    X_val_t = torch.from_numpy(splits["X_val"]).to(device)
    y_val_t = torch.from_numpy(splits["y_val"]).to(device)
    X_test_t = torch.from_numpy(splits["X_test"]).to(device)
    y_test_t = torch.from_numpy(splits["y_test"]).to(device)

    exported_runs = []
    param_count = 0

    for cfg in configs:
        set_seed(SEED)
        run_name = f"bs-{cfg['batch_size']}-lr-{cfg['lr']:.0e}-wd-{cfg['weight_decay']:.0e}"
        t0 = time.perf_counter()

        model = Quant1NanoBaseline(in_features=len(splits["feature_cols"])).to(device)
        param_count = sum(p.numel() for p in model.parameters())
        optimizer = torch.optim.AdamW(model.parameters(), lr=cfg["lr"], weight_decay=cfg["weight_decay"])
        scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=EPOCHS)

        train_loader = DataLoader(
            TensorDataset(torch.from_numpy(splits["X_train"]), torch.from_numpy(splits["y_train"])),
            batch_size=cfg["batch_size"],
            shuffle=True,
        )

        train_loss_curve = []
        val_loss_curve = []
        lr_curve = []

        with mlflow.start_run(run_name=run_name) as run:
            mlflow.log_params({
                **cfg,
                "epochs": EPOCHS,
                "seed": SEED,
                "symbol": SYMBOL,
                "lookback": LOOKBACK,
                "horizon": HORIZON,
                "embargo": EMBARGO,
                "model_params": param_count,
                "dataset_sha256": data_sha256[:16],
                "hardware": device_name,
            })

            for epoch in range(1, EPOCHS + 1):
                model.train()
                epoch_losses = []
                for xb, yb in train_loader:
                    xb, yb = xb.to(device), yb.to(device)
                    optimizer.zero_grad()
                    preds = model(xb)
                    loss = pinball_loss(preds, yb, QUANTILES)
                    loss.backward()
                    nn.utils.clip_grad_norm_(model.parameters(), 1.0)
                    optimizer.step()
                    epoch_losses.append(float(loss.item()))

                current_lr = float(optimizer.param_groups[0]["lr"])
                scheduler.step()

                model.eval()
                with torch.no_grad():
                    val_preds = model(X_val_t)
                    val_loss = float(pinball_loss(val_preds, y_val_t, QUANTILES).item())

                tr_loss = float(np.mean(epoch_losses))
                mlflow.log_metric("training/loss", tr_loss, step=epoch)
                mlflow.log_metric("validation/pinball_loss", val_loss, step=epoch)
                mlflow.log_metric("training/lr", current_lr, step=epoch)

                train_loss_curve.append(round(tr_loss, 5))
                val_loss_curve.append(round(val_loss, 5))
                lr_curve.append(round(current_lr, 7))

            # Single holdout test evaluation
            model.eval()
            with torch.no_grad():
                test_preds = model(X_test_t)
                test_pinball = float(pinball_loss(test_preds, y_test_t, QUANTILES).item())
                median_pred = test_preds[:, 1].cpu().numpy()
                test_rmse = float(np.sqrt(np.mean((median_pred - y_test_np) ** 2)))
                test_mae = float(np.mean(np.abs(median_pred - y_test_np)))
                p10 = test_preds[:, 0].cpu().numpy()
                p90 = test_preds[:, 2].cpu().numpy()
                coverage_80 = float(np.mean((y_test_np >= p10) & (y_test_np <= p90)))

            duration_s = round(time.perf_counter() - t0, 2)
            mlflow.log_metrics({
                "test/pinball_loss": test_pinball,
                "test/median_rmse": test_rmse,
                "test/median_mae": test_mae,
                "test/ewma_baseline_rmse": ewma_rmse,
                "test/coverage_80pct_band": coverage_80,
                "system/duration_seconds": duration_s,
            })

            exported_runs.append({
                "run_id": run.info.run_id[:10],
                "run_name": run_name,
                "params": cfg,
                "duration_seconds": duration_s,
                "metrics": {
                    "final_train_loss": train_loss_curve[-1],
                    "final_val_loss": val_loss_curve[-1],
                    "best_val_loss": min(val_loss_curve),
                    "test_pinball_loss": round(test_pinball, 5),
                    "test_median_rmse": round(test_rmse, 5),
                    "test_median_mae": round(test_mae, 5),
                    "coverage_80pct": round(coverage_80, 4),
                },
                "curves": {
                    "epochs": list(range(1, EPOCHS + 1)),
                    "train_loss": train_loss_curve,
                    "val_loss": val_loss_curve,
                    "lr": lr_curve,
                },
            })
            print(
                f"[{run_name}] val={val_loss_curve[-1]:.4f} test_pinball={test_pinball:.4f} "
                f"test_rmse={test_rmse:.4f} (ewma={ewma_rmse:.4f}) cov80={coverage_80:.1%} ({duration_s}s)"
            )

    payload = {
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "experiment_name": experiment_name,
        "status": "local_workstation_prototype",
        "disclaimer": (
            "Executed on local workstation hardware using public ^NSEI index data via yfinance "
            "for non-commercial pipeline verification only. Not AWS EC2 G5/G6e training, not "
            "commercial production data, and not trading return claims."
        ),
        "environment": {
            "hardware": device_name,
            "pytorch_version": torch.__version__,
            "mlflow_version": mlflow.__version__,
            "seed": SEED,
            "model_class": "Quant1NanoBaseline",
            "parameter_count": param_count,
            "epochs": EPOCHS,
        },
        "dataset": manifest,
        "ewma_baseline": {
            "lambda": 0.94,
            "test_rmse": round(ewma_rmse, 5),
            "test_mae": round(ewma_mae, 5),
        },
        "runs": exported_runs,
    }

    OUT_JSON.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"\nExported {len(exported_runs)} real MLflow runs -> {OUT_JSON}")


if __name__ == "__main__":
    main()
