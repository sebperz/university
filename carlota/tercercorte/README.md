# Evaluación robusta de un clasificador morfológico de leucocitos

Proyecto de análisis de datos y aprendizaje automático sobre **WBCAtt**, un dataset de atributos morfológicos de células sanguíneas.

## Documento

- `documento/evaluacion_wbcatt.pdf`: documento final en PDF.
- `documento/evaluacion_wbcatt.html`: fuente editable.
- `documento/documento.css`: estilos del documento.

## Dataset

- `dataset/wbcatt/`: CSV originales, archivos ARFF para Weka, particiones y resúmenes.
- `dataset/wbcatt/README.md`: origen, licencia, esquema y distribución de clases.
- `dataset/wbcatt/EVALUACION.md`: protocolo de evaluación robusta.
- `dataset/wbcatt/j48-tree.html`: árbol J48 legible.

## Modelos

| Modelo | Weka |
|---|---|
| Naive Bayes | `weka.classifiers.bayes.NaiveBayes` |
| Árbol J48 | `weka.classifiers.trees.J48` |
| Perceptrón multicapa | `weka.classifiers.functions.MultilayerPerceptron` |
| Baseline | `weka.classifiers.rules.ZeroR` |

## Resultados principales

Validación cruzada repetida sobre 7,199 células y holdout de 3,099 células.

| Modelo | CV accuracy | Holdout accuracy | Kappa holdout |
|---|---:|---:|---:|
| Naive Bayes | 98.8415% | 98.8061% | 0.9842 |
| J48 | 98.8762% | 98.7738% | 0.9838 |
| MLP | 98.9721% | 98.8383% | 0.9846 |

Las diferencias en el holdout no son estadísticamente significativas. La confusión principal es linfocito contra monocito.

## Scripts

```bash
python3 scripts/prepare_wbcatt.py
bash scripts/run_wbcatt_weka.sh
python3 scripts/analyze_wbcatt_results.py
```

Los resultados detallados están en `dataset/wbcatt/results/`.

## Nota

Weka 3.8.7 no se incluye en el repositorio porque pesa más de 500 MB. El proyecto usa el `weka.jar` local. Para reproducir, descarga Weka 3.8.7 y colócalo en `weka-3-8-7/`.
