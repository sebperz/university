# Resultados para el documento

Dataset: WBCAtt, 7,199 células para entrenamiento y validación, 3,099 para el holdout final.

## Validación cruzada repetida

10 repeticiones de 10 folds sobre `wbcatt_trainval.arff`. El MLP solo tiene 2 repeticiones por tiempo de cómputo. Su resultado coincide con la corrida única de `results.md` (98.986%).

| Modelo | Repeticiones | Accuracy media | DE | Macro-F1 | Kappa |
|---|---:|---:|---:|---:|---:|
| Naive Bayes | 10 | 98.8415% | 0.0187 | 0.9825 | 0.9847 |
| J48 | 10 | 98.8762% | 0.0190 | 0.9830 | 0.9851 |
| MLP | 2 | 98.9721% | 0.0197 | 0.9847 | 0.9864 |

La diferencia Naive Bayes vs J48 es de 0.0347 puntos porcentuales a favor de J48. La prueba t pareada da p = 0.0070 y Wilcoxon p = 0.0156. La diferencia es estadísticamente significativa, pero el tamaño del efecto es mínimo: 2.5 células de 7,199. No tiene relevancia práctica.

## Holdout final

Entrenamiento con `wbcatt_trainval.arff`, prueba con `wbcatt_test.arff`. Los tres modelos ven exactamente los mismos 3,099 casos.

| Modelo | Accuracy | IC 95% | Kappa | Macro-F1 | Weighted-F1 |
|---|---:|---|---:|---:|---:|
| Naive Bayes | 98.8061% | 98.42 a 99.16 | 0.9842 | 0.9820 | 0.9881 |
| J48 | 98.7738% | 98.35 a 99.13 | 0.9838 | 0.9816 | 0.9877 |
| MLP | 98.8383% | 98.45 a 99.19 | 0.9846 | 0.9826 | 0.9884 |

Los intervalos de confianza se solapan casi por completo. La diferencia máxima es de 0.0645 puntos porcentuales entre J48 y MLP, equivalente a 2 células.

## Prueba de McNemar en el holdout

| Comparación | Acierta A y falla B | Falla A y acierta B | Diferencia | Valor p |
|---|---:|---:|---:|---:|
| Naive Bayes vs J48 | 7 | 6 | +0.0323 pp | 1.0000 |
| Naive Bayes vs MLP | 8 | 9 | -0.0323 pp | 1.0000 |
| J48 vs MLP | 3 | 5 | -0.0645 pp | 0.7266 |

Ninguna diferencia es significativa. En el holdout, los tres modelos son estadísticamente indistinguibles.

## Interpretación

- Los tres modelos superan ampliamente a ZeroR, que acierta 32.2% y tiene kappa 0.
- La accuracy no sirve para elegir entre los tres. Las diferencias están dentro del ruido del holdout.
- La decisión debe basarse en interpretabilidad, costo de los errores y facilidad de implementación.
- J48 ofrece reglas legibles y un rendimiento equivalente al MLP.
- Naive Bayes es el más simple y rápido, con un rendimiento prácticamente igual.
- El MLP tiene el menor número de errores, pero no una ventaja estadísticamente significativa.
- La confusión principal es linfocito contra monocito. Ahí se concentran casi todos los errores.
- El recall de monocitos es el más bajo: alrededor de 0.95 a 0.96.

## Limitaciones para el documento

- WBCAtt contiene solo células normales. No es una herramienta de diagnóstico.
- Los 11 atributos son anotaciones de expertos, no píxeles. El modelo aprende a reproducir una representación morfológica, no a diagnosticar desde una imagen cruda.
- El split es por célula, no por paciente. Células del mismo frotis pueden caer en train y test, lo que puede inflar el rendimiento.
- El dataset es altamente separable por construcción. Un accuracy de 99% es esperable y no debe presentarse como un hallazgo clínico.

## Árbol J48

La versión legible está en `j48-tree.html`. La captura de Weka no sirve porque las etiquetas se enciman.
