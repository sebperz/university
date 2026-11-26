#!/usr/bin/env python3
"""Corre 10 repeticiones de validación cruzada de 10 folds en Weka.

Este script evita el Experimenter y la GUI. Ejecuta Weka por línea de comandos,
guarda cada salida y calcula media, desviación estándar, intervalos de confianza
y pruebas pareadas (t de Student y Wilcoxon) entre los modelos.
"""

from __future__ import annotations

import csv
import re
import subprocess
from pathlib import Path

import numpy as np
from scipy import stats

ROOT = Path(__file__).resolve().parent.parent
WEKA_JAR = ROOT / "weka-3-8-7" / "weka.jar"
DATA = ROOT / "dataset" / "wbcatt"
OUT = DATA / "results" / "repeated_cv"
HOLDOUT = DATA / "results" / "holdout"
SEEDS = list(range(1, 11))

MODELS = {
    "Naive Bayes": {
        "class": "weka.classifiers.bayes.NaiveBayes",
        "options": [],
    },
    "J48": {
        "class": "weka.classifiers.trees.J48",
        "options": [],
    },
    "MLP": {
        "class": "weka.classifiers.functions.MultilayerPerceptron",
        "options": [
            "-L", "0.3",
            "-M", "0.2",
            "-N", "500",
            "-V", "0",
            "-S", "0",
            "-E", "20",
            "-H", "a",
        ],
    },
}

ACCURACY = re.compile(r"Correctly Classified Instances\s+\d+\s+([0-9.]+)\s*%")
KAPPA = re.compile(r"Kappa statistic\s+([0-9.]+)")
CLASS_ROW = re.compile(
    r"^\s+([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s+"
    r"([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s+([A-Za-z]+)\s*$"
)
WEIGHTED = re.compile(
    r"^Weighted Avg\.\s+([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)\s+"
    r"([0-9.]+)\s+([0-9.]+)"
)


def run_weka(model: str, seed: int) -> Path:
    info = MODELS[model]
    out = OUT / f"{model.replace(' ', '_').lower()}_seed{seed}.txt"
    cmd = [
        "java", "-cp", str(WEKA_JAR), info["class"],
        "-t", str(DATA / "wbcatt_trainval.arff"),
        "-x", "10",
        "-s", str(seed),
        "-c", "12",
        *info["options"],
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
    out.write_text(result.stdout + result.stderr, encoding="utf-8")
    if result.returncode != 0:
        raise RuntimeError(f"Weka falló para {model}, seed {seed}. Revisa {out}")
    return out


def parse_metrics(path: Path) -> dict[str, float]:
    text = path.read_text(encoding="utf-8", errors="replace")
    accuracy = float(ACCURACY.search(text).group(1))
    kappa = float(KAPPA.search(text).group(1))

    f1_scores = []
    weighted_f1 = None
    for line in text.splitlines():
        class_match = CLASS_ROW.match(line)
        if class_match:
            f1_scores.append(float(class_match.group(5)))
        weighted_match = WEIGHTED.match(line)
        if weighted_match:
            weighted_f1 = float(weighted_match.group(5))

    if not f1_scores or weighted_f1 is None:
        raise ValueError(f"No se pudieron leer las métricas de {path}")

    return {
        "accuracy": accuracy,
        "kappa": kappa,
        "macro_f1": sum(f1_scores) / len(f1_scores),
        "weighted_f1": weighted_f1,
    }


def run_holdout(model: str) -> Path:
    info = MODELS[model]
    out = HOLDOUT / f"{model.replace(' ', '_').lower()}_test.txt"
    cmd = [
        "java", "-cp", str(WEKA_JAR), info["class"],
        "-t", str(DATA / "wbcatt_trainval.arff"),
        "-T", str(DATA / "wbcatt_test.arff"),
        "-c", "12",
        *info["options"],
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
    out.write_text(result.stdout + result.stderr, encoding="utf-8")
    if result.returncode != 0:
        raise RuntimeError(f"Weka falló en holdout para {model}. Revisa {out}")
    return out


def holm_adjust(p_values: list[float]) -> list[float]:
    order = sorted(range(len(p_values)), key=lambda i: p_values[i])
    adjusted = [1.0] * len(p_values)
    running = 0.0
    m = len(p_values)
    for rank, index in enumerate(order):
        value = min(1.0, p_values[index] * (m - rank))
        running = max(running, value)
        adjusted[index] = running
    return adjusted


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    HOLDOUT.mkdir(parents=True, exist_ok=True)

    records = []
    for model in MODELS:
        print(f"Modelo: {model}")
        for seed in SEEDS:
            print(f"  seed {seed}")
            path = run_weka(model, seed)
            metrics = parse_metrics(path)
            records.append({"model": model, "seed": seed, **metrics})

    with (OUT / "cv_results.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["model", "seed", "accuracy", "kappa", "macro_f1", "weighted_f1"],
            lineterminator="\n",
        )
        writer.writeheader()
        writer.writerows(records)

    summary = []
    for model in MODELS:
        values = [r for r in records if r["model"] == model]
        acc = np.array([r["accuracy"] for r in values], dtype=float)
        kappa = np.array([r["kappa"] for r in values], dtype=float)
        macro = np.array([r["macro_f1"] for r in values], dtype=float)
        weighted = np.array([r["weighted_f1"] for r in values], dtype=float)
        n = len(acc)
        t_crit = stats.t.ppf(0.975, n - 1)
        half = t_crit * acc.std(ddof=1) / np.sqrt(n)
        summary.append(
            {
                "model": model,
                "n": n,
                "accuracy_mean": acc.mean(),
                "accuracy_std": acc.std(ddof=1),
                "accuracy_ci_low": acc.mean() - half,
                "accuracy_ci_high": acc.mean() + half,
                "kappa_mean": kappa.mean(),
                "kappa_std": kappa.std(ddof=1),
                "macro_f1_mean": macro.mean(),
                "macro_f1_std": macro.std(ddof=1),
                "weighted_f1_mean": weighted.mean(),
                "weighted_f1_std": weighted.std(ddof=1),
            }
        )

    with (OUT / "cv_summary.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(summary[0].keys()), lineterminator="\n")
        writer.writeheader()
        writer.writerows(summary)

    # Comparaciones pareadas por semilla.
    pairs = [
        ("Naive Bayes", "J48"),
        ("Naive Bayes", "MLP"),
        ("J48", "MLP"),
    ]
    test_rows = []
    t_ps = []
    w_ps = []
    for a, b in pairs:
        acc_a = np.array(
            [r["accuracy"] for r in records if r["model"] == a], dtype=float
        )
        acc_b = np.array(
            [r["accuracy"] for r in records if r["model"] == b], dtype=float
        )
        diff = acc_a - acc_b
        t_stat, t_p = stats.ttest_rel(acc_a, acc_b)
        try:
            w_stat, w_p = stats.wilcoxon(acc_a, acc_b)
        except ValueError:
            w_stat, w_p = float("nan"), 1.0
        t_ps.append(t_p)
        w_ps.append(w_p)
        test_rows.append(
            {
                "model_a": a,
                "model_b": b,
                "mean_diff_pp": diff.mean(),
                "diff_ci_low_pp": stats.t.interval(
                    0.95, len(diff) - 1, loc=diff.mean(), scale=stats.sem(diff)
                )[0],
                "diff_ci_high_pp": stats.t.interval(
                    0.95, len(diff) - 1, loc=diff.mean(), scale=stats.sem(diff)
                )[1],
                "t_stat": t_stat,
                "t_p": t_p,
                "wilcoxon_stat": w_stat,
                "wilcoxon_p": w_p,
            }
        )

    for row, t_adj, w_adj in zip(test_rows, holm_adjust(t_ps), holm_adjust(w_ps)):
        row["t_p_holm"] = t_adj
        row["wilcoxon_p_holm"] = w_adj

    with (OUT / "stats_tests.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(test_rows[0].keys()), lineterminator="\n")
        writer.writeheader()
        writer.writerows(test_rows)

    # Holdout final con la misma configuración.
    holdout_rows = []
    for model in MODELS:
        path = run_holdout(model)
        metrics = parse_metrics(path)
        holdout_rows.append({"model": model, **metrics})

    with (HOLDOUT / "holdout_summary.csv").open(
        "w", newline="", encoding="utf-8"
    ) as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["model", "accuracy", "kappa", "macro_f1", "weighted_f1"],
            lineterminator="\n",
        )
        writer.writeheader()
        writer.writerows(holdout_rows)

    print("\nResumen CV")
    for row in summary:
        print(
            f"{row['model']}: accuracy={row['accuracy_mean']:.4f} "
            f"± {row['accuracy_std']:.4f}, macro_f1={row['macro_f1_mean']:.4f}"
        )
    print("\nPruebas pareadas")
    for row in test_rows:
        print(
            f"{row['model_a']} vs {row['model_b']}: "
            f"diff={row['mean_diff_pp']:+.4f} pp, "
            f"t_p={row['t_p']:.4f}, wilcoxon_p={row['wilcoxon_p']:.4f}"
        )
    print("\nHoldout")
    for row in holdout_rows:
        print(f"{row['model']}: accuracy={row['accuracy']:.4f}, kappa={row['kappa']:.4f}")


if __name__ == "__main__":
    main()
