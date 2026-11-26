# Notas de trabajo

## Preferencias del estudiante

- Español, trato directo, sin rodeos.
- Nivel principiante: explicar desde cero, pero sin infantilizar.
- Examen esta semana: cada lección debe producir una victoria concreta y terminar con práctica de examen.
- Usar el caso de una **flota de vehículos** para aterrizar los costos. El tablero menciona "Flota" en el bloque 4; confirmar más adelante si el profesor se refiere a un caso de flota, a "flujo" o a otra métrica.
- Weka 3.8.7 está instalado en el workspace; conectar la teoría con `CostSensitiveClassifier`, `ThresholdSelector` y `Resample` cuando sea útil.

## Decisiones de diseño

- Una lección por bloque del tablero, en orden.
- Cada lección: idea central, ejemplo numérico, laboratorio interactivo, quiz de recuperación y fuente primaria.
- Los quizzes usan opciones de longitud similar para no dar pistas.
- Referencia principal: `reference/formulario.html` y `reference/glosario.html`.

## Estado

- Lecciones 01 a 04 escritas y enlazadas desde `lessons/index.html`.
- Formulario de examen en `reference/formulario.html`.
- Componentes compartidos: `course.css`, `quiz.js`, `threshold-lab.js`, `cost-curve-lab.js`, `sort-widget.js`, `roi-lab.js`.
- Voz de las lecciones: directa, con ejemplos numéricos, sin muletillas de IA, sin rayas largas y sin listas de tres forzadas.

## Proyecto WBCAtt

- Dataset descargado y preparado en `dataset/wbcatt/`.
- Archivos para Weka: `wbcatt_train.arff`, `wbcatt_val.arff`, `wbcatt_test.arff`, `wbcatt_full.arff`. La clase `label` es el atributo 12.
- Resultados base en `dataset/wbcatt/results/trainval/results_summary.csv`.
- Scripts: `scripts/prepare_wbcatt.py`, `scripts/run_wbcatt_weka.sh`, `scripts/summarize_wbcatt_results.py`.

## Pendientes

- Confirmar el significado exacto de "Flota" en el bloque 4.
- Después de la Lección 1, escribir el primer learning record con la evidencia del quiz.
- Crear el glosario canónico cuando haya evidencia de que el estudiante usa bien los términos.
- Si el examen incluye Weka, añadir una referencia de comandos y matriz de costos en Weka.
