# Protocolo de evaluación robusta en Weka

El documento no debe apoyarse en un solo split. Para que la evaluación sea robusta, combina tres cosas:

1. Validación cruzada repetida sobre train+val.
2. Un holdout final que el modelo nunca vio.
3. Métricas por clase y una prueba estadística, no solo accuracy.

## Dataset y archivos

Usa **WBCAtt**. No uses `wbcatt_full.csv` para modelar porque trae `img_name` y `path`. Usa los ARFF.

| Archivo | Para qué |
|---|---|
| `wbcatt_trainval.arff` | 7,199 filas. Validación cruzada y comparación de modelos. |
| `wbcatt_val.arff` | 1,030 filas. Ajuste de hiperparámetros del MLP, si lo necesitas. |
| `wbcatt_test.arff` | 3,099 filas. Holdout final. Se usa una sola vez. |
| `wbcatt_full.arff` | 10,298 filas. Solo si quieres una estimación global, pero no es un test independiente. |

La clase es `label`, atributo 12. En la interfaz de Weka selecciónala como **Class**. En línea de comandos usa `-c 12`.

## Técnicas

| Técnica | Clase de Weka | Papel en el documento |
|---|---|---|
| Naive Bayes | `weka.classifiers.bayes.NaiveBayes` | Línea base probabilística e interpretable |
| Árbol de decisión | `weka.classifiers.trees.J48` | Modelo interpretable con reglas |
| Red neuronal | `weka.classifiers.functions.MultilayerPerceptron` | Modelo no lineal, menos interpretable |
| Baseline trivial | `weka.classifiers.rules.ZeroR` | Referencia para ver si los modelos aportan algo |

`ZeroR` no cuenta como una de las tres técnicas. Solo sirve para comparar contra la clase mayoritaria.

## Protocolo recomendado

### 1. Validación cruzada repetida

Usa **Weka Experimenter** para que te dé media, desviación estándar y prueba estadística.

1. Abre Weka y elige **Experimenter**.
2. En **Setup**, crea un experimento nuevo.
3. En **Datasets**, agrega `wbcatt_trainval.arff`.
4. En **Algorithms**, agrega:
   - `weka.classifiers.bayes.NaiveBayes`
   - `weka.classifiers.trees.J48`
   - `weka.classifiers.functions.MultilayerPerceptron`
   - `weka.classifiers.rules.ZeroR`
5. En **Run**, elige:
   - **Cross-validation**
   - **10 folds**
   - **10 repetitions**
   - **Random seed 1**
6. Ejecuta el experimento.
7. En **Analyze**, carga los resultados y aplica **Paired T-Test** o **Wilcoxon** contra `NaiveBayes` o contra `J48`.
8. Guarda la salida completa.

Si el Experimenter te parece demasiado, haz 10-fold CV en Explorer con `wbcatt_trainval.arff` para cada modelo, con la misma semilla. Es menos robusto que 10 repeticiones, pero sirve.

### 2. Holdout final

1. En **Explorer**, abre `wbcatt_trainval.arff`.
2. En **Classify**, elige el modelo.
3. En **Test options**, elige **Supplied test set** y carga `wbcatt_test.arff`.
4. Ejecuta una sola vez por modelo.
5. Guarda la matriz de confusión y las métricas por clase.

No ajustes hiperparámetros con el test. Si lo haces, el test deja de ser independiente.

### 3. Configuración de los modelos

**Naive Bayes**

- Deja los valores por defecto.
- No uses `KernelEstimator` porque todos los atributos son nominales.

**J48**

- `confidenceFactor = 0.25`
- `minNumObj = 2`
- `unpruned = false`

**Multilayer Perceptron**

- `nominalToBinaryFilter = true`
- `normalizeAttributes = true`
- `hiddenLayers = 10`
- `learningRate = 0.3`
- `momentum = 0.2`
- `trainingTime = 500`
- `validationSetSize = 10`
- `seed = 1`, y luego repite con semillas 2 a 10 para medir estabilidad.

El MLP es estocástico. Una sola corrida no demuestra nada. Reporta media y desviación estándar de varias semillas.

## Métricas que debes reportar

| Métrica | Por qué |
|---|---|
| Accuracy | Referencia general, pero no suficiente |
| Kappa de Cohen | Corrige el acuerdo por azar |
| Macro-F1 | Trata igual a las cinco clases |
| Weighted-F1 | Refleja el tamaño de cada clase |
| Precisión, recall y F1 por clase | Muestra qué clase sufre |
| Matriz de confusión | Muestra los errores reales |
| Media y desviación estándar en CV | Mide estabilidad |
| Valor p de la prueba estadística | Dice si las diferencias son reales |

## Tabla para llenar

| Modelo | CV accuracy (media ± DE) | CV macro-F1 | CV kappa | Test accuracy | Test macro-F1 | Test kappa |
|---|---:|---:|---:|---:|---:|---:|
| ZeroR | | | | | | |
| Naive Bayes | | | | | | |
| J48 | | | | | | |
| MLP | | | | | | |

## Qué enviarme

- La tabla anterior llena.
- Las matrices de confusión de los tres modelos en test.
- Las métricas por clase de cada modelo.
- La salida completa de Weka, en `.txt` o capturas.
- El resultado de la prueba estadística del Experimenter.
- Si usaste varias semillas para el MLP, la media y la desviación estándar.

Con eso armo el documento con tablas, figuras, discusión de errores y conclusiones.

## Advertencia importante

WBCAtt es un dataset muy separable. Los tres modelos van a rondar 98% a 99% de accuracy. Eso no significa que el trabajo sea trivial. Significa que la discusión debe centrarse en:

- Si las diferencias son estadísticamente significativas.
- Qué clase se confunde más, probablemente linfocito contra monocito.
- Qué modelo es más interpretable.
- Qué atributos morfológicos sostienen la decisión.
- Qué límites tiene usar atributos anotados por expertos en lugar de píxeles.

Un resultado donde los tres modelos empatan estadísticamente es válido y defendible. No fuerces un ganador donde no lo hay.
