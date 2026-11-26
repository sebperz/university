/* Calculadora de costo, ahorro y ROI.
   El HTML debe contener [data-roi-lab] con inputs data-fp, data-fn,
   data-cfp, data-cfn, data-base, data-impl y outputs data-*.
*/
(function () {
  "use strict";

  var money = new Intl.NumberFormat("es-MX", {
    maximumFractionDigits: 0
  });

  function fmtMoney(value) {
    return "$" + money.format(Math.round(value));
  }

  function fmtPct(value) {
    return (Math.round(value * 10) / 10).toFixed(1).replace(".", ",") + "%";
  }

  function initLab(lab) {
    var fpInput = lab.querySelector("[data-fp]");
    var fnInput = lab.querySelector("[data-fn]");
    var cfpInput = lab.querySelector("[data-cfp]");
    var cfnInput = lab.querySelector("[data-cfn]");
    var baseInput = lab.querySelector("[data-base]");
    var implInput = lab.querySelector("[data-impl]");
    var modelOut = lab.querySelector("[data-model-cost]");
    var savingsOut = lab.querySelector("[data-savings]");
    var netOut = lab.querySelector("[data-net]");
    var roiOut = lab.querySelector("[data-roi]");
    var verdict = lab.querySelector("[data-roi-verdict]");

    var inputs = [fpInput, fnInput, cfpInput, cfnInput, baseInput, implInput];
    if (inputs.some(function (input) { return !input; })) return;

    function update() {
      var fp = Number(fpInput.value) || 0;
      var fn = Number(fnInput.value) || 0;
      var cfp = Number(cfpInput.value) || 0;
      var cfn = Number(cfnInput.value) || 0;
      var base = Number(baseInput.value) || 0;
      var impl = Number(implInput.value) || 0;

      var model = fp * cfp + fn * cfn;
      var savings = base - model;
      var net = savings - impl;
      var roi = impl > 0 ? (net / impl) * 100 : null;

      if (modelOut) modelOut.textContent = fmtMoney(model);
      if (savingsOut) savingsOut.textContent = fmtMoney(savings);
      if (netOut) netOut.textContent = fmtMoney(net);
      if (roiOut) {
        roiOut.textContent = roi === null ? "No aplica" : fmtPct(roi);
      }

      if (verdict) {
        var text;
        if (savings <= 0) {
          text =
            "El modelo cuesta " + fmtMoney(model) +
            " y la línea base cuesta " + fmtMoney(base) +
            ". No hay ahorro: el modelo es más caro.";
        } else if (net <= 0) {
          text =
            "El modelo ahorra " + fmtMoney(savings) +
            ", pero la implementación cuesta " + fmtMoney(impl) +
            ". El proyecto todavía no se paga.";
        } else {
          text =
            "El modelo ahorra " + fmtMoney(savings) +
            ". Después de pagar " + fmtMoney(impl) +
            " de implementación, quedan " + fmtMoney(net) +
            (roi === null ? "." : ". ROI = " + fmtPct(roi) + ".");
        }
        verdict.textContent = text;
        verdict.className =
          "lab-verdict " +
          (savings <= 0 || net <= 0 ? "negative" : "positive");
      }
    }

    inputs.forEach(function (input) {
      input.addEventListener("input", update);
    });

    update();
  }

  function init() {
    Array.prototype.slice
      .call(document.querySelectorAll("[data-roi-lab]"))
      .forEach(initLab);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
