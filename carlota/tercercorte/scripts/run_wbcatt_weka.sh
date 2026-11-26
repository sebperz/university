#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WEKA_CP="$ROOT/weka-3-8-7/weka.jar"
DATA="$ROOT/dataset/wbcatt"
OUT="$DATA/results/trainval"

mkdir -p "$OUT"

echo "Naive Bayes"
java -cp "$WEKA_CP" weka.classifiers.bayes.NaiveBayes \
  -t "$DATA/wbcatt_trainval.arff" \
  -T "$DATA/wbcatt_test.arff" \
  -c 12 > "$OUT/naive_bayes_test.txt" 2>&1

echo "J48"
java -cp "$WEKA_CP" weka.classifiers.trees.J48 \
  -t "$DATA/wbcatt_trainval.arff" \
  -T "$DATA/wbcatt_test.arff" \
  -c 12 > "$OUT/j48_test.txt" 2>&1

echo "Multilayer Perceptron"
java -cp "$WEKA_CP" weka.classifiers.functions.MultilayerPerceptron \
  -t "$DATA/wbcatt_trainval.arff" \
  -T "$DATA/wbcatt_test.arff" \
  -c 12 -H 10 -N 500 -L 0.3 -M 0.2 -V 10 > "$OUT/mlp_test.txt" 2>&1

python3 "$ROOT/scripts/summarize_wbcatt_results.py" "$OUT"
