#!/usr/bin/env python3
"""Analiza las predicciones del holdout y las repeticiones de CV disponibles.

Genera:
- dataset/wbcatt/results/holdout_metrics.csv
- dataset/wbcatt/results/holdout_mcnemar.csv
- dataset/wbcatt/results/repeated_cv/partial_summary.csv
- dataset/wbcatt/results/repeated_cv/partial_stats.csv
"""

from __future__ import annotations

import csv
import re
from pathlib import Path

import numpy as np
from scipy import stats

ROOT = Path(__file__).resolve().parent.parent
RESULTS = ROOT / "dataset" / "wbcatt" / "results"
PRED = RESULTS / "holdout_predictions"
CV = RESULTS / "repeated_cv"

LABELS = ["Basophil", "Eosinophil", "Lymphocyte", "Monocyte", "Neutrophil"]
MODEL_FILES = {
    "Naive Bayes": PRED / "naive_bayes.csv",
    "J48": PRED / "j48.csv",
    "MLP": PRED / "mlp.csv",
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


def read_predictions(path: Path) -> tuple[list[str], list[str]]:
    actual, predicted = [], []
    with path.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        for row in reader:
            actual.append(row["actual"].split(":", 1)[1])
            predicted.append(row["predicted"].split(":", 1)[1])
    return actual, predicted


def confusion(actual: list[str], predicted: list[str]) -> np.ndarray:
    index = {label: i for i, label in enumerate(LABELS)}
    matrix = np.zeros((len(LABELS), len(LABELS)), dtype=int)
    for real, pred in zip(actual, predicted):
        matrix[index[real], index[pred]] += 1
    return matrix


def metrics_from_confusion(matrix: np.ndarray) -> dict[str, float]:
    total = matrix.sum()
    accuracy = np.trace(matrix) / total
    row_sums = matrix.sum(axis=1)
    col_sums = matrix.sum(axis=0)
    expected = (row_sums * col_sums).sum() / (total * total)
    kappa = (accuracy - expected) / (1 - expected)

    precisions, recalls, f1s = [], [], []
    for i in range(len(LABELS)):
        tp = matrix[i, i]
        fp = col_sums[i] - tp
        fn = row_sums[i] - tp
        precision = tp / (tp + fp) if tp + fp else 0.0
        recall = tp / (tp + fn) if tp + fn else 0.0
        f1 = 2 * precision * recall / (precision + recall) if precision + recall else 0.0
        precisions.append(precision)
        recalls.append(recall)
        f1s.append(f1)

    macro_f1 = float(np.mean(f1s))
    weighted_f1 = float((row_sums * np.array(f1s)).sum() / total)
    return {
        "accuracy": float(accuracy * 100),
        "kappa": float(kappa),
        "macro_f1": macro_f1,
        "weighted_f1": weighted_f1,
    }


def bootstrap_ci(
    actual: list[str], predicted: list[str], n_boot: int = 10000, seed: int = 42
) -> tuple[float, float]:
    rng = np.random.default_rng(seed)
    actual_arr = np.array(actual)
    predicted_arr = np.array(predicted)
    correct = (actual_arr == predicted_arr).astype(float)
    n = len(correct)
    values = np.empty(n_boot)
    for i in range(n_boot):
        sample = rng.integers(0, n, n)
        values[i] = correct[sample].mean() * 100
    return float(np.percentile(values, 2.5)), float(np.percentile(values, 97.5))


def mcnemar(
    actual: list[str],
    pred_a: list[str],
    pred_b: list[str],
    n_boot: int = 10000,
    seed: int = 43,
) -> dict[str, float]:
    actual_arr = np.array(actual)
    a_correct = np.array(pred_a) == actual_arr
    b_correct = np.array(pred_b) == actual_arr
    b = int(np.sum(a_correct & ~b_correct))
    c = int(np.sum(~a_correct & b_correct))
    discordant = b + c
    p_value = 1.0 if discordant == 0 else stats.binomtest(b, discordant, 0.5).pvalue

    # Bootstrap pareado de la diferencia de accuracy.
    rng = np.random.default_rng(seed)
    n = len(actual_arr)
    diffs = np.empty(n_boot)
    for i in range(n_boot):
        sample = rng.integers(0, n, n)
        diffs[i] = (a_correct[sample].mean() - b_correct[sample].mean()) * 100
    return {
        "a_correct_b_wrong": b,
        "a_wrong_b_correct": c,
        "discordant": discordant,
        "mcnemar_p": float(p_value),
        "diff_pp": float((a_correct.mean() - b_correct.mean()) * 100),
        "diff_ci_low_pp": float(np.percentile(diffs, 2.5)),
        "diff_ci_high_pp": float(np.percentile(diffs, 97.5)),
    }


def parse_cv(path: Path) -> dict[str, float]:
    text = path.read_text(encoding="utf-8", errors="replace")
    marker = "=== Stratified cross-validation ==="
    section = text.split(marker)[-1] if marker in text else text
    accuracy = float(ACCURACY.search(section).group(1))
    kappa = float(KAPPA.search(section).group(1))
    f1_scores = []
    weighted_f1 = None
    for line in section.splitlines():
        match = CLASS_ROW.match(line)
        if match:
            f1_scores.append(float(match.group(5)))
        weighted = WEIGHTED.match(line)
        if weighted:
            weighted_f1 = float(weighted.group(5))
    return {
        "accuracy": accuracy,
        "kappa": kappa,
        "macro_f1": float(np.mean(f1_scores)),
        "weighted_f1": float(weighted_f1),
    }


def main() -> None:
    holdout_rows = []
    predictions = {}
    for model, path in MODEL_FILES.items():
        actual, predicted = read_predictions(path)
        predictions[model] = (actual, predicted)
        matrix = confusion(actual, predicted)
        metrics = metrics_from_confusion(matrix)
        low, high = bootstrap_ci(actual, predicted)
        holdout_rows.append(
            {
                "model": model,
                **{k: round(v, 4) for k, v in metrics.items()},
                "acc_ci_low": round(low, 4),
                "acc_ci_high": round(high, 4),
            }
        )

    with (RESULTS / "holdout_metrics.csv").open(
        "w", newline="", encoding="utf-8"
    ) as handle:
        writer = csv.DictWriter(handle, fieldnames=list(holdout_rows[0].keys()), lineterminator="\n")
        writer.writeheader()
        writer.writerows(holdout_rows)

    pairs = [
        ("Naive Bayes", "J48"),
        ("Naive Bayes", "MLP"),
        ("J48", "MLP"),
    ]
    mcnemar_rows = []
    for a, b in pairs:
        actual, pred_a = predictions[a]
        _, pred_b = predictions[b]
        result = mcnemar(actual, pred_a, pred_b)
        mcnemar_rows.append(
            {
                "model_a": a,
                "model_b": b,
                **{k: round(v, 4) for k, v in result.items()},
            }
        )

    with (RESULTS / "holdout_mcnemar.csv").open(
        "w", newline="", encoding="utf-8"
    ) as handle:
        writer = csv.DictWriter(handle, fieldnames=list(mcnemar_rows[0].keys()), lineterminator="\n")
        writer.writeheader()
        writer.writerows(mcnemar_rows)

    # CV parcial: NB y J48 tienen 10 semillas; MLP tiene 2.
    cv_rows = []
    for model, prefix in [("Naive Bayes", "naive_bayes"), ("J48", "j48"), ("MLP", "mlp")]:
        for path in sorted(CV.glob(f"{prefix}_seed*.txt")):
            seed = int(re.search(r"seed(\d+)", path.name).group(1))
            metrics = parse_cv(path)
            cv_rows.append({"model": model, "seed": seed, **metrics})

    with (CV / "partial_results.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(cv_rows[0].keys()), lineterminator="\n")
        writer.writeheader()
        writer.writerows(cv_rows)

    summary_rows = []
    for model in ["Naive Bayes", "J48", "MLP"]:
        values = [r for r in cv_rows if r["model"] == model]
        acc = np.array([r["accuracy"] for r in values])
        macro = np.array([r["macro_f1"] for r in values])
        kappa = np.array([r["kappa"] for r in values])
        summary_rows.append(
            {
                "model": model,
                "n_seeds": len(values),
                "accuracy_mean": round(float(acc.mean()), 4),
                "accuracy_std": round(float(acc.std(ddof=1)), 4) if len(values) > 1 else 0.0,
                "macro_f1_mean": round(float(macro.mean()), 4),
                "macro_f1_std": round(float(macro.std(ddof=1)), 4) if len(values) > 1 else 0.0,
                "kappa_mean": round(float(kappa.mean()), 4),
            }
        )

    with (CV / "partial_summary.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(summary_rows[0].keys()), lineterminator="\n")
        writer.writeheader()
        writer.writerows(summary_rows)

    # Prueba pareada solo entre NB y J48, que tienen 10 semillas.
    nb = np.array([r["accuracy"] for r in cv_rows if r["model"] == "Naive Bayes"])
    j48 = np.array([r["accuracy"] for r in cv_rows if r["model"] == "J48"])
    t_stat, t_p = stats.ttest_rel(nb, j48)
    w_stat, w_p = stats.wilcoxon(nb, j48)
    diff = nb - j48
    t_interval = stats.t.interval(0.95, len(diff) - 1, loc=diff.mean(), scale=stats.sem(diff))
    stats_row = {
        "model_a": "Naive Bayes",
        "model_b": "J48",
        "mean_diff_pp": round(float(diff.mean()), 4),
        "diff_ci_low_pp": round(float(t_interval[0]), 4),
        "diff_ci_high_pp": round(float(t_interval[1]), 4),
        "t_stat": round(float(t_stat), 4),
        "t_p": round(float(t_p), 4),
        "wilcoxon_stat": round(float(w_stat), 4),
        "wilcoxon_p": round(float(w_p), 4),
    }
    with (CV / "partial_stats.csv").open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(stats_row.keys()), lineterminator="\n")
        writer.writeheader()
        writer.writerow(stats_row)

    print("Holdout")
    for row in holdout_rows:
        print(
            f"{row['model']}: acc={row['accuracy']:.4f} "
            f"[{row['acc_ci_low']:.4f}, {row['acc_ci_high']:.4f}], "
            f"kappa={row['kappa']:.4f}, macro_f1={row['macro_f1']:.4f}"
        )
    print("\nMcNemar holdout")
    for row in mcnemar_rows:
        print(
            f"{row['model_a']} vs {row['model_b']}: "
            f"diff={row['diff_pp']:+.4f} pp, p={row['mcnemar_p']:.4f}, "
            f"b={row['a_correct_b_wrong']}, c={row['a_wrong_b_correct']}"
        )
    print("\nCV parcial")
    for row in summary_rows:
        print(
            f"{row['model']}: n={row['n_seeds']}, "
            f"acc={row['accuracy_mean']:.4f} ± {row['accuracy_std']:.4f}, "
            f"macro_f1={row['macro_f1_mean']:.4f}"
        )
    print(
        f"\nNB vs J48 CV: diff={stats_row['mean_diff_pp']:+.4f} pp, "
        f"t_p={stats_row['t_p']:.4f}, wilcoxon_p={stats_row['wilcoxon_p']:.4f}"
    )


if __name__ == "__main__":
    main()
