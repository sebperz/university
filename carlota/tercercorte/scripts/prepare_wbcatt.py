#!/usr/bin/env python3
"""Prepara WBCAtt para Weka.

Lee los tres CSV originales de WBCAtt, valida su estructura, crea un CSV
unificado con la columna `split` y genera archivos ARFF con `label` como
último atributo, que es la clase que Weka debe predecir.

Uso:
    python3 scripts/prepare_wbcatt.py
"""

from __future__ import annotations

import csv
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "dataset" / "wbcatt"

SPLITS = ("train", "val", "test")
RAW = {split: DATA / f"pbc_attr_v1_{split}.csv" for split in SPLITS}

FEATURES = [
    "cell_size",
    "cell_shape",
    "nucleus_shape",
    "nuclear_cytoplasmic_ratio",
    "chromatin_density",
    "cytoplasm_vacuole",
    "cytoplasm_texture",
    "cytoplasm_colour",
    "granule_type",
    "granule_colour",
    "granularity",
]

FEATURE_VALUES = {
    "cell_size": ["big", "small"],
    "cell_shape": ["round", "irregular"],
    "nucleus_shape": [
        "unsegmented-band",
        "unsegmented-round",
        "segmented-multilobed",
        "segmented-bilobed",
        "irregular",
        "unsegmented-indented",
    ],
    "nuclear_cytoplasmic_ratio": ["low", "high"],
    "chromatin_density": ["densely", "loosely"],
    "cytoplasm_vacuole": ["no", "yes"],
    "cytoplasm_texture": ["clear", "frosted"],
    "cytoplasm_colour": ["light blue", "blue", "purple blue"],
    "granule_type": ["small", "round", "coarse", "nil"],
    "granule_colour": ["pink", "purple", "red", "nil"],
    "granularity": ["yes", "no"],
}

LABELS = ["Basophil", "Eosinophil", "Lymphocyte", "Monocyte", "Neutrophil"]


def read_split(split: str) -> tuple[list[str], list[dict[str, str]]]:
    with RAW[split].open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        rows = list(reader)
        header = reader.fieldnames or []
    if not rows:
        raise ValueError(f"{split} está vacío")
    expected = ["img_name", "label", *FEATURES, "path"]
    if header != expected:
        raise ValueError(f"Encabezado inesperado en {split}: {header}")
    return header, rows


def validate(split: str, rows: list[dict[str, str]]) -> None:
    for row in rows:
        if any(row[name] == "" for name in ["img_name", "label", *FEATURES, "path"]):
            raise ValueError(f"Valor vacío en {split}: {row}")
        if row["label"] not in LABELS:
            raise ValueError(f"Etiqueta desconocida en {split}: {row['label']}")
        for feature in FEATURES:
            if row[feature] not in FEATURE_VALUES[feature]:
                raise ValueError(
                    f"Valor desconocido en {split}, {feature}: {row[feature]}"
                )


def write_csv(path: Path, fieldnames: list[str], rows: list[dict[str, str]]) -> None:
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle, fieldnames=fieldnames, lineterminator="\n", extrasaction="ignore"
        )
        writer.writeheader()
        writer.writerows(rows)


def arff_token(value: str) -> str:
    if re.fullmatch(r"[A-Za-z0-9_\-]+", value):
        return value
    return "'" + value.replace("'", "\\'") + "'"


def write_arff(path: Path, rows: list[dict[str, str]], relation: str) -> None:
    lines = [f"@relation {relation}", ""]
    for feature in FEATURES:
        values = ",".join(arff_token(value) for value in FEATURE_VALUES[feature])
        lines.append(f"@attribute {feature} {{{values}}}")
    lines.append(f"@attribute label {{{','.join(LABELS)}}}")
    lines.append("")
    lines.append("@data")
    for row in rows:
        values = [arff_token(row[feature]) for feature in FEATURES]
        values.append(arff_token(row["label"]))
        lines.append(",".join(values))
    lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    DATA.mkdir(parents=True, exist_ok=True)

    all_rows: list[dict[str, str]] = []
    summary: dict[str, object] = {
        "source": "WBCAtt, NeurIPS 2023",
        "license": "MIT (GitHub)",
        "features": FEATURES,
        "labels": LABELS,
        "splits": {},
    }

    for split in SPLITS:
        _, rows = read_split(split)
        validate(split, rows)
        for row in rows:
            row["split"] = split
        all_rows.extend(rows)
        counts = Counter(row["label"] for row in rows)
        summary["splits"][split] = {
            "rows": len(rows),
            "labels": {label: counts.get(label, 0) for label in LABELS},
        }

    if len(all_rows) != 10298:
        raise ValueError(f"Se esperaban 10,298 filas, llegaron {len(all_rows)}")

    full_header = ["img_name", "label", *FEATURES, "path", "split"]
    model_header = [*FEATURES, "label"]

    write_csv(DATA / "wbcatt_full.csv", full_header, all_rows)
    write_csv(DATA / "wbcatt_model.csv", model_header, all_rows)

    for split in SPLITS:
        split_rows = [row for row in all_rows if row["split"] == split]
        write_csv(DATA / f"wbcatt_{split}.csv", model_header, split_rows)
        write_arff(DATA / f"wbcatt_{split}.arff", split_rows, f"wbcatt_{split}")

    trainval_rows = [row for row in all_rows if row["split"] in ("train", "val")]
    write_csv(DATA / "wbcatt_trainval.csv", model_header, trainval_rows)
    write_arff(DATA / "wbcatt_trainval.arff", trainval_rows, "wbcatt_trainval")

    write_arff(DATA / "wbcatt_full.arff", all_rows, "wbcatt_full")

    distribution_rows = []
    total = len(all_rows)
    for split in SPLITS:
        split_rows = [row for row in all_rows if row["split"] == split]
        counts = Counter(row["label"] for row in split_rows)
        for label in LABELS:
            count = counts.get(label, 0)
            distribution_rows.append(
                {
                    "split": split,
                    "label": label,
                    "count": count,
                    "percent": f"{100 * count / len(split_rows):.2f}",
                }
            )
    write_csv(
        DATA / "class_distribution.csv",
        ["split", "label", "count", "percent"],
        distribution_rows,
    )

    summary["total_rows"] = total
    summary["overall_labels"] = {
        label: sum(1 for row in all_rows if row["label"] == label) for label in LABELS
    }
    (DATA / "summary.json").write_text(
        json.dumps(summary, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )

    print("Listo.")
    for split in SPLITS:
        info = summary["splits"][split]
        print(f"{split}: {info['rows']} filas, {info['labels']}")
    print(f"total: {total} filas")
    print("Archivos generados en", DATA)


if __name__ == "__main__":
    main()
