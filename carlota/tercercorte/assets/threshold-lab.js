/* Laboratorio de umbral y costo esperado.
   El HTML debe contener un elemento [data-threshold-lab] con los campos
   data-cfn, data-cfp, data-p y los outputs data-*-out.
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
    var pct = value * 100;
    return (Math.abs(pct - Math.round(pct)) < 0.05
      ? Math.round(pct)
      : pct.toFixed(1)) + "%";
  }

  function initLab(lab) {
    var cfnInput = lab.querySelector("[data-cfn]");
    var cfpInput = lab.querySelector("[data-cfp]");
    var pInput = lab.querySelector("[data-p]");
    var cfnOut = lab.querySelector("[data-cfn-out]");
    var cfpOut = lab.querySelector("[data-cfp-out]");
    var pOut = lab.querySelector("[data-p-out]");
    var thresholdOut = lab.querySelector("[data-threshold-out]");
    var verdict = lab.querySelector("[data-verdict]");
    var thresholdMarker = lab.querySelector("[data-threshold-marker]");
    var probMarker = lab.querySelector("[data-prob-marker]");
    var barPos = lab.querySelector("[data-bar-pos]");
    var barNeg = lab.querySelector("[data-bar-neg]");
    var costPosOut = lab.querySelector("[data-cost-pos]");
    var costNegOut = lab.querySelector("[data-cost-neg]");

    if (!cfnInput || !cfpInput || !pInput || !thresholdOut || !verdict) {
      return;
    }

    function update() {
      var cfn = Number(cfnInput.value);
      var cfp = Number(cfpInput.value);
      var p = Number(pInput.value) / 100;
      var total = cfn + cfp;
      var threshold = total > 0 ? cfp / total : 0.5;
      var costPos = (1 - p) * cfp;
      var costNeg = p * cfn;
      var maxCost = Math.max(costPos, costNeg, 1);

      if (cfnOut) cfnOut.textContent = fmtMoney(cfn);
      if (cfpOut) cfpOut.textContent = fmtMoney(cfp);
      if (pOut) pOut.textContent = fmtPct(p);

      thresholdOut.textContent = fmtPct(threshold);

      var decision;
      var decisionClass;
      if (Math.abs(costPos - costNeg) < 0.5) {
        decision = "indiferente";
        decisionClass = "neutral";
      } else if (costPos < costNeg) {
        decision = "intervenir (predecir positivo)";
        decisionClass = "positive";
      } else {
        decision = "no intervenir (predecir negativo)";
        decisionClass = "negative";
      }

      verdict.className = "lab-verdict " + decisionClass;
      verdict.innerHTML =
        "Con <strong>p = " +
        fmtPct(p) +
        "</strong>, el costo esperado de intervenir es <strong>" +
        fmtMoney(costPos) +
        "</strong> y el de no intervenir es <strong>" +
        fmtMoney(costNeg) +
        "</strong>. Decisión: <strong>" +
        decision +
        "</strong>.";

      if (barPos) barPos.style.width = (costPos / maxCost) * 100 + "%";
      if (barNeg) barNeg.style.width = (costNeg / maxCost) * 100 + "%";
      if (costPosOut) costPosOut.textContent = fmtMoney(costPos);
      if (costNegOut) costNegOut.textContent = fmtMoney(costNeg);

      if (thresholdMarker) {
        thresholdMarker.style.left = threshold * 100 + "%";
      }
      if (probMarker) {
        probMarker.style.left = p * 100 + "%";
        probMarker.setAttribute("data-label", "p = " + fmtPct(p));
      }
    }

    [cfnInput, cfpInput, pInput].forEach(function (input) {
      input.addEventListener("input", update);
    });

    update();
  }

  function init() {
    Array.prototype.slice
      .call(document.querySelectorAll("[data-threshold-lab]"))
      .forEach(initLab);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
