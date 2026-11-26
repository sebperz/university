#!/usr/bin/env python3
"""Resume las salidas de Weka en un CSV comparativo."""

from __future__ import annotations

import csv
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_RESULTS = ROOT / "dataset" / "wbcatt" / "results" / "trainval"
RESULTS = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else DEFAULT_RESULTS

FILES = {
    "Naive Bayes": RESULTS / "naive_bayes_test.txt",
    "J48": RESULTS / "j48_test.txt",
    "Multilayer Perceptron": RESULTS / "mlp_test.txt",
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


def parse(path: Path) -> dict[str, float | str]:
    text = path.read_text(encoding="utf-8", errors="replace")
    marker = "=== Error on test data ==="
    section = text.split(marker)[-1] if marker in text else text
    accuracy = float(ACCURACY.search(section).group(1))
    kappa = float(KAPPA.search(section).group(1))

    f1_scores = []
    weighted_f1 = None
    for line in section.splitlines():
        class_match = CLASS_ROW.match(line)
        if class_match:
            f1_scores.append(float(class_match.group(5)))
        weighted_match = WEIGHTED.match(line)
        if weighted_match:
            weighted_f1 = float(weighted_match.group(5))

    if not f1_scores or weighted_f1 is None:
        raise ValueError(f"No se pudieron leer las métricas de {path}")

    return {
        "model": path.stem,
        "accuracy": accuracy,
        "kappa": kappa,
        "macro_f1": sum(f1_scores) / len(f1_scores),
        "weighted_f1": weighted_f1,
    }


def main() -> None:
    rows = []
    for model, path in FILES.items():
        metrics = parse(path)
        metrics["model"] = model
        for key in ("accuracy", "kappa", "macro_f1", "weighted_f1"):
            metrics[key] = round(float(metrics[key]), 4)
        rows.append(metrics)

    out = RESULTS / "results_summary.csv"
    with out.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["model", "accuracy", "kappa", "macro_f1", "weighted_f1"],
            lineterminator="\n",
        )
        writer.writeheader()
        writer.writerows(rows)

    for row in rows:
        print(
            f"{row['model']}: accuracy={row['accuracy']:.4f}, "
            f"kappa={row['kappa']:.4f}, macro_f1={row['macro_f1']:.4f}, "
            f"weighted_f1={row['weighted_f1']:.4f}"
        )
    print("Escrito en", out)


if __name__ == "__main__":
    main()
