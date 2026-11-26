# Recursos: aprendizaje sensible al costo

## Conocimiento

- [Artículo: "The Foundations of Cost-Sensitive Learning", Charles Elkan (IJCAI 2001)](https://ijcai.org/proceedings/2001/0133.pdf)
  Fuente primaria para la regla de decisión de costo esperado mínimo y el umbral óptimo. Usar para: bloques 1 y 3, y para entender por qué el umbral 0,5 es un caso especial.
- [Artículo: "Cost curves: An improved method for visualizing classifier performance", Drummond & Holte (Machine Learning, 2006)](https://link.springer.com/content/pdf/10.1007/s10994-006-8199-5.pdf)
  Fuente primaria de las curvas de costo, la fórmula de `PC(+)`, el costo esperado normalizado y las limitaciones de ROC. Usar para: bloque 2.
- [Transparencias: "Cost-sensitive Classifier Evaluation using Cost Curves", Holte & Drummond (PAKDD 2008)](https://webdocs.cs.ualberta.ca/~holte/Publications/pakdd08.pdf)
  Versión corta y visual del paper anterior. Usar para: repasar el bloque 2 antes del examen.
- [Artículo: "An introduction to ROC analysis", Tom Fawcett (Pattern Recognition Letters, 2006)](https://people.inf.elte.hu/kiss/11dwhdm/roc.pdf)
  Tutorial estándar de ROC, AUC, convex hull y errores comunes. Usar para: bloque 2.
- [Artículo: "Robust Classification for Imprecise Environments", Provost & Fawcett (Machine Learning, 2001)](https://arxiv.org/pdf/cs/0009007)
  Origen del ROC convex hull y de la idea de operar bajo costos y distribuciones imprecisas. Usar para: bloque 2, preguntas conceptuales.
- [Artículo: "Learning from Imbalanced Data", He & Garcia (IEEE TKDE, 2009)](https://ieeexplore.ieee.org/document/5128907)
  Revisión de referencia sobre desbalanceo, remuestreo y alternativas sensibles al costo. Usar para: bloque 3.
- [Revisión: "Cost-sensitive learning for imbalanced medical data: a review", Araf, Idri & Chairi (2024)](https://link.springer.com/article/10.1007/s10462-023-10652-8)
  Revisión abierta y reciente que ordena enfoques de datos, algoritmo e híbridos. Usar para: bloque 3, si se necesita una taxonomía.
- [Documentación: "Post-tuning the decision threshold for cost-sensitive learning", scikit-learn](https://scikit-learn.org/stable/auto_examples/model_selection/plot_cost_sensitive_learning.html)
  Ejemplo ejecutable con matriz de costos, umbral y métrica de negocio. Usar para: bloques 1 y 3.
- [Documentación: `compute_class_weight`, scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.utils.class_weight.compute_class_weight.html)
  Fórmula de los pesos balanceados y uso de `class_weight`. Usar para: bloque 3.
- [Documentación: `CostSensitiveClassifier`, Weka 3.8.7](https://weka.sourceforge.io/doc.stable-3-8/weka/classifiers/meta/CostSensitiveClassifier.html)
  Dos modos: reweighting y decisión por costo esperado mínimo. Usar para: bloques 1 y 3, y para el laboratorio en Weka.
- [Wiki: "Cost sensitive classifier", Weka](https://waikato.github.io/weka-wiki/cost_sensitive_classifier)
  Explica la normalización de la matriz de costos y la diferencia entre los dos modos. Usar para: bloque 3 y trampas de Weka.
- [Artículo: "Evaluating the stability of model explanations in instance-dependent cost-sensitive credit scoring" (EJOR, 2025)](https://arxiv.org/pdf/2509.01409)
  Conecta clasificadores sensibles al costo con SHAP/LIME y muestra que las explicaciones pueden volverse inestables. Usar para: bloque 4, explicabilidad sensible al costo.
- [Artículo: "A Unified Approach to Interpreting Model Predictions", Lundberg & Lee (NeurIPS 2017)](https://arxiv.org/abs/1705.07874)
  Origen de SHAP. Usar para: bloque 4, si el examen pide explicabilidad.

## Sabiduría (comunidades)

- [Cross Validated](https://stats.stackexchange.com/)
  Comunidad de estadística y machine learning con moderación fuerte. Usar para: dudas conceptuales sobre ROC, costos y validación.
- [Data Science Stack Exchange](https://datascience.stackexchange.com/)
  Más orientada a práctica. Usar para: dudas de implementación y de interpretación de métricas.
- **Clase y ayudantía del curso**
  La comunidad más relevante esta semana: el profesor define la convención de matrices y el significado exacto de "Flota". Usar para: confirmar convenciones antes del examen.
- [Foro de Weka](https://forums.pentaho.com/forum/70-weka/)
  Foro oficial de usuarios de Weka. Usar para: dudas específicas de `CostSensitiveClassifier` y `ThresholdSelector`.

## Brechas

- No se encontró una fuente primaria en español equivalente a Elkan o Drummond & Holte. Las lecciones traducen y citan las fuentes en inglés.
- Falta confirmar la definición exacta de "Flota" y si el examen usa la convención de matriz con filas reales o filas predichas.
- Falta el programa oficial del curso y exámenes anteriores; conseguirlos sería la mejora más grande para calibrar el nivel.
