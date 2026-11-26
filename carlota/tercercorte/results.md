=== Stratified cross-validation ===
=== Summary ===

Correctly Classified Instances        2318               32.1989 %
Incorrectly Classified Instances      4881               67.8011 %
Kappa statistic                          0     
Mean absolute error                      0.3028
Root mean squared error                  0.3891
Relative absolute error                100      %
Root relative squared error            100      %
Total Number of Instances             7199     

=== Detailed Accuracy By Class ===

                 TP Rate  FP Rate  Precision  Recall   F-Measure  MCC      ROC Area  PRC Area  Class
                 0.000    0.000    ?          0.000    ?          ?        0.499     0.121     Basophil
                 0.000    0.000    ?          0.000    ?          ?        0.500     0.304     Eosinophil
                 0.000    0.000    ?          0.000    ?          ?        0.499     0.117     Lymphocyte
                 0.000    0.000    ?          0.000    ?          ?        0.498     0.135     Monocyte
                 1.000    1.000    0.322      1.000    0.487      ?        0.500     0.322     Neutrophil
Weighted Avg.    0.322    0.322    ?          0.322    ?          ?        0.499     0.243     

=== Confusion Matrix ===

    a    b    c    d    e   <-- classified as
    0    0    0    0  869 |    a = Basophil
    0    0    0    0 2190 |    b = Eosinophil
    0    0    0    0  847 |    c = Lymphocyte
    0    0    0    0  975 |    d = Monocyte
    0    0    0    0 2318 |    e = Neutrophil

=== Stratified cross-validation ===
=== Summary ===

Correctly Classified Instances        7116               98.8471 %
Incorrectly Classified Instances        83                1.1529 %
Kappa statistic                          0.9848
Mean absolute error                      0.0057
Root mean squared error                  0.0645
Relative absolute error                  1.8668 %
Root relative squared error             16.5671 %
Total Number of Instances             7199     

=== Detailed Accuracy By Class ===

                 TP Rate  FP Rate  Precision  Recall   F-Measure  MCC      ROC Area  PRC Area  Class
                 0.998    0.001    0.992      0.998    0.995      0.994    1.000     1.000     Basophil
                 1.000    0.000    1.000      1.000    1.000      0.999    1.000     0.998     Eosinophil
                 0.972    0.007    0.946      0.972    0.959      0.953    0.998     0.984     Lymphocyte
                 0.950    0.004    0.975      0.950    0.962      0.956    0.998     0.991     Monocyte
                 0.997    0.001    0.998      0.997    0.998      0.996    1.000     1.000     Neutrophil
Weighted Avg.    0.988    0.002    0.989      0.988    0.988      0.987    0.999     0.996     

=== Confusion Matrix ===

    a    b    c    d    e   <-- classified as
  867    0    0    0    2 |    a = Basophil
    1 2189    0    0    0 |    b = Eosinophil
    1    0  823   23    0 |    c = Lymphocyte
    0    0   47  926    2 |    d = Monocyte
    5    1    0    1 2311 |    e = Neutrophil


=== Stratified cross-validation ===
=== Summary ===

Correctly Classified Instances        7119               98.8887 %
Incorrectly Classified Instances        80                1.1113 %
Kappa statistic                          0.9853
Mean absolute error                      0.0077
Root mean squared error                  0.0637
Relative absolute error                  2.5364 %
Root relative squared error             16.3757 %
Total Number of Instances             7199     

=== Detailed Accuracy By Class ===

                 TP Rate  FP Rate  Precision  Recall   F-Measure  MCC      ROC Area  PRC Area  Class
                 0.995    0.001    0.995      0.995    0.995      0.995    0.998     0.986     Basophil
                 0.999    0.000    1.000      0.999    0.999      0.999    1.000     0.999     Eosinophil
                 0.968    0.006    0.953      0.968    0.961      0.956    0.994     0.934     Lymphocyte
                 0.957    0.004    0.972      0.957    0.964      0.959    0.994     0.966     Monocyte
                 0.998    0.002    0.997      0.998    0.997      0.996    0.998     0.995     Neutrophil
Weighted Avg.    0.989    0.002    0.989      0.989    0.989      0.987    0.997     0.984     

=== Confusion Matrix ===

    a    b    c    d    e   <-- classified as
  865    0    0    0    4 |    a = Basophil
    1 2188    0    0    1 |    b = Eosinophil
    0    0  820   26    1 |    c = Lymphocyte
    0    0   40  933    2 |    d = Monocyte
    3    1    0    1 2313 |    e = Neutrophil

=== Stratified cross-validation ===
=== Summary ===

Correctly Classified Instances        7126               98.986  %
Incorrectly Classified Instances        73                1.014  %
Kappa statistic                          0.9866
Mean absolute error                      0.0064
Root mean squared error                  0.0598
Relative absolute error                  2.1239 %
Root relative squared error             15.369  %
Total Number of Instances             7199     

=== Detailed Accuracy By Class ===

                 TP Rate  FP Rate  Precision  Recall   F-Measure  MCC      ROC Area  PRC Area  Class
                 0.995    0.001    0.992      0.995    0.994      0.993    1.000     0.999     Basophil
                 1.000    0.000    1.000      1.000    1.000      0.999    1.000     1.000     Eosinophil
                 0.978    0.006    0.954      0.978    0.966      0.961    0.998     0.985     Lymphocyte
                 0.958    0.003    0.979      0.958    0.968      0.964    0.999     0.993     Monocyte
                 0.997    0.001    0.998      0.997    0.997      0.996    1.000     0.999     Neutrophil
Weighted Avg.    0.990    0.002    0.990      0.990    0.990      0.988    0.999     0.997     

=== Confusion Matrix ===

    a    b    c    d    e   <-- classified as
  865    0    1    0    3 |    a = Basophil
    0 2189    0    1    0 |    b = Eosinophil
    1    0  828   18    0 |    c = Lymphocyte
    0    0   39  934    2 |    d = Monocyte
    6    1    0    1 2310 |    e = Neutrophil


