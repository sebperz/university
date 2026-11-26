# WBCAtt para Weka

Dataset de morfología de leucocitos listo para clasificación supervisada.

## Origen

- **Dataset:** WBCAtt, White Blood Cell Attribute Dataset.
- **Paper:** Satoshi Tsutsui, Winnie Pang y Bihan Wen, *WBCAtt: A White Blood Cell Dataset Annotated with Detailed Morphological Attributes*, NeurIPS 2023.
- **Repositorio:** https://github.com/apple2373/wbcatt
- **Página del dataset:** https://rose1.ntu.edu.sg/dataset/WBCAtt/
- **Imágenes originales:** PBC dataset, Hospital Clínic de Barcelona, https://data.mendeley.com/datasets/snkd93bnjr/1
- **Licencia:** MIT en el repositorio de GitHub. Citar el paper si se usa en un trabajo académico.

WBCAtt contiene 10,298 células del dataset PBC. Cada célula está descrita con 11 atributos morfológicos y una etiqueta con el tipo de leucocito. Las imágenes originales no vienen incluidas en este directorio. Aquí quedó la parte tabular, que es la que se usa en Weka.

## Archivos

| Archivo | Contenido |
|---|---|
| `pbc_attr_v1_train.csv` | CSV original de entrenamiento |
| `pbc_attr_v1_val.csv` | CSV original de validación |
| `pbc_attr_v1_test.csv` | CSV original de prueba |
| `wbcatt_full.csv` | Los 10,298 registros unidos, con columna `split` |
| `wbcatt_model.csv` | 11 atributos y `label`, sin identificadores ni `split` |
| `wbcatt_train.csv` | Subconjunto de entrenamiento para modelado |
| `wbcatt_val.csv` | Subconjunto de validación para modelado |
| `wbcatt_trainval.csv` | Entrenamiento más validación, para validación cruzada |
| `wbcatt_test.csv` | Subconjunto de prueba para modelado |
| `wbcatt_full.arff` | Los 10,298 registros en ARFF, clase al final |
| `wbcatt_train.arff` | Entrenamiento en ARFF |
| `wbcatt_val.arff` | Validación en ARFF |
| `wbcatt_trainval.arff` | Entrenamiento más validación en ARFF |
| `wbcatt_test.arff` | Prueba en ARFF |
| `class_distribution.csv` | Conteo y porcentaje por clase y split |
| `summary.json` | Resumen de filas y etiquetas |
| `results/` | Salidas de Weka y resumen comparativo |

## Esquema

Los 11 atributos predictores son nominales:

| Atributo | Valores |
|---|---|
| `cell_size` | big, small |
| `cell_shape` | round, irregular |
| `nucleus_shape` | unsegmented-band, unsegmented-round, segmented-multilobed, segmented-bilobed, irregular, unsegmented-indented |
| `nuclear_cytoplasmic_ratio` | low, high |
| `chromatin_density` | densely, loosely |
| `cytoplasm_vacuole` | no, yes |
| `cytoplasm_texture` | clear, frosted |
| `cytoplasm_colour` | light blue, blue, purple blue |
| `granule_type` | small, round, coarse, nil |
| `granule_colour` | pink, purple, red, nil |
| `granularity` | yes, no |

La clase es `label`, con cinco valores: `Basophil`, `Eosinophil`, `Lymphocyte`, `Monocyte`, `Neutrophil`.

En los archivos ARFF la clase quedó como último atributo, que es la posición 12. Por eso los comandos de Weka usan `-c 12`.

## Distribución de clases

| Split | Basófilo | Eosinófilo | Linfocito | Monocito | Neutrófilo | Total |
|---|---:|---:|---:|---:|---:|---:|
| train | 744 | 1,876 | 736 | 829 | 1,984 | 6,169 |
| val | 125 | 314 | 111 | 146 | 334 | 1,030 |
| train+val | 869 | 2,190 | 847 | 975 | 2,318 | 7,199 |
| test | 349 | 927 | 367 | 445 | 1,011 | 3,099 |
| total | 1,218 | 3,117 | 1,214 | 1,420 | 3,329 | 10,298 |

No hay valores vacíos en los CSV originales. Las clases no están perfectamente balanceadas, pero tampoco hay un desbalance extremo. Reporta métricas por clase, no solo accuracy.

## Cómo usarlo en Weka

### Interfaz gráfica

1. Abre Weka Explorer.
2. En **Preprocess**, abre `wbcatt_trainval.arff`.
3. Verifica que `label` aparezca como clase. Si no, selecciónala con **Class**.
4. En **Classify**, elige uno de estos modelos:
   - `weka.classifiers.bayes.NaiveBayes`
   - `weka.classifiers.trees.J48`
   - `weka.classifiers.functions.MultilayerPerceptron`
5. En **Test options**, elige **Supplied test set** y carga `wbcatt_test.arff`.
6. Pulsa **Start**.
7. Repite con los otros dos modelos.

Para el perceptrón multicapa, revisa estas opciones:

- `nominalToBinaryFilter = true`
- `normalizeAttributes = true`
- `hiddenLayers = 10`
- `learningRate = 0.3`
- `momentum = 0.2`
- `trainingTime = 500`
- `validationSetSize = 10`

Para validación cruzada de 10 folds, abre `wbcatt_trainval.arff` y elige **Cross-validation**, 10 folds. Para la evaluación final, usa `wbcatt_test.arff` como **Supplied test set**. El test no debe entrar en la validación cruzada.

El protocolo completo, con validación cruzada repetida y prueba estadística, está en `EVALUACION.md`.

### Línea de comandos

Desde la raíz del proyecto:

```bash
java -cp weka-3-8-7/weka.jar \
  weka.classifiers.bayes.NaiveBayes \
  -t dataset/wbcatt/wbcatt_trainval.arff \
  -T dataset/wbcatt/wbcatt_test.arff \
  -c 12

java -cp weka-3-8-7/weka.jar \
  weka.classifiers.trees.J48 \
  -t dataset/wbcatt/wbcatt_trainval.arff \
  -T dataset/wbcatt/wbcatt_test.arff \
  -c 12

java -cp weka-3-8-7/weka.jar \
  weka.classifiers.functions.MultilayerPerceptron \
  -t dataset/wbcatt/wbcatt_trainval.arff \
  -T dataset/wbcatt/wbcatt_test.arff \
  -c 12 -H 10 -N 500 -L 0.3 -M 0.2 -V 10
```

Puedes repetir todo con:

```bash
bash scripts/run_wbcatt_weka.sh
```

## Resultados base

Estos resultados usan entrenamiento con `wbcatt_trainval.arff` y prueba con `wbcatt_test.arff`. Están guardados en `results/trainval/`.

| Modelo | Accuracy | Kappa | Macro-F1 | Weighted-F1 |
|---|---:|---:|---:|---:|
| Naive Bayes | 98.81% | 0.9842 | 0.9820 | 0.9880 |
| J48 | 98.77% | 0.9838 | 0.9818 | 0.9880 |
| Multilayer Perceptron | 98.81% | 0.9842 | 0.9824 | 0.9880 |

Los tres modelos separan muy bien las clases. La confusión principal está entre linfocitos y monocitos. Eso es útil para la discusión: el dataset es altamente separable, así que la comparación no se trata de quién acierta más, sino de interpretabilidad, errores por clase y costo de los errores.

## Notas para el documento

- No uses `img_name`, `path` ni `split` como predictores. Son identificadores o metadatos.
- No reportes solo accuracy. Incluye macro-F1 y la matriz de confusión.
- El árbol J48 es el modelo más fácil de explicar. Naive Bayes es el más rápido. La red neuronal es la menos interpretable.
- Si haces la sección de costo, define una matriz de costos ilustrativa y aclara que no viene con el dataset.
- Cita el paper de WBCAtt y, si incluyes imágenes, cita también el PBC dataset.

## Reproducir la preparación

```bash
python3 scripts/prepare_wbcatt.py
python3 scripts/summarize_wbcatt_results.py
```

El primer script descarga nada. Solo lee los tres CSV originales que ya están en este directorio y genera los archivos derivados. Si quieres volver a descargar los originales, usa los enlaces de la sección de origen.
