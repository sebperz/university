/* Laboratorio de curvas de costo.
   Dos clasificadores fijos:
   A: FP = 0,10, FN = 0,30
   B: FP = 0,20, FN = 0,15
   El usuario mueve la prevalencia p(+) y el ratio C_FN / C_FP.
*/
(function () {
  "use strict";

  var A = { fp: 0.1, fn: 0.3 };
  var B = { fp: 0.2, fn: 0.15 };

  function fmtPct(value) {
    var pct = value * 100;
    return (Math.abs(pct - Math.round(pct)) < 0.05
      ? Math.round(pct)
      : pct.toFixed(1)) + "%";
  }

  function fmtNum(value) {
    return value.toFixed(3).replace(".", ",");
  }

  function initLab(lab) {
    var pInput = lab.querySelector("[data-cc-p]");
    var rInput = lab.querySelector("[data-cc-r]");
    var pOut = lab.querySelector("[data-cc-p-out]");
    var rOut = lab.querySelector("[data-cc-r-out]");
    var pcOut = lab.querySelector("[data-cc-pc]");
    var verdict = lab.querySelector("[data-cc-verdict]");
    var necAOut = lab.querySelector("[data-cc-nec-a]");
    var necBOut = lab.querySelector("[data-cc-nec-b]");
    var barA = lab.querySelector("[data-cc-bar-a]");
    var barB = lab.querySelector("[data-cc-bar-b]");

    if (!pInput || !rInput || !pcOut || !verdict) return;

    function update() {
      var p = Number(pInput.value) / 100;
      var ratio = Number(rInput.value);
      var numerator = p * ratio;
      var denominator = numerator + (1 - p);
      var pc = denominator > 0 ? numerator / denominator : 0.5;

      var necA = A.fn * pc + A.fp * (1 - pc);
      var necB = B.fn * pc + B.fp * (1 - pc);
      var maxNec = Math.max(necA, necB, 0.001);

      if (pOut) pOut.textContent = fmtPct(p);
      if (rOut) rOut.textContent = ratio.toFixed(1).replace(".", ",");
      pcOut.textContent = fmtPct(pc);

      if (necAOut) necAOut.textContent = fmtNum(necA);
      if (necBOut) necBOut.textContent = fmtNum(necB);

      if (barA) barA.style.width = (necA / maxNec) * 100 + "%";
      if (barB) barB.style.width = (necB / maxNec) * 100 + "%";

      var winner = Math.abs(necA - necB) < 0.0005
        ? "Empate"
        : necA < necB
          ? "Gana A"
          : "Gana B";

      var detail = winner === "Empate"
        ? "Los dos clasificadores cuestan lo mismo en este punto."
        : "El costo esperado normalizado de " +
          (winner === "Gana A" ? "A es " + fmtNum(necA) : "B es " + fmtNum(necB)) +
          ", menor que el del otro.";

      verdict.innerHTML =
        "<strong>PC(+) = " + fmtPct(pc) + ".</strong> " +
        detail +
        " El cruce está en PC(+) = 40%: A gana por debajo y B gana por arriba.";

      lab.setAttribute(
        "data-winner",
        winner === "Gana A" ? "a" : winner === "Gana B" ? "b" : "tie"
      );
    }

    [pInput, rInput].forEach(function (input) {
      input.addEventListener("input", update);
    });

    update();
  }

  function init() {
    Array.prototype.slice
      .call(document.querySelectorAll("[data-cost-curve-lab]"))
      .forEach(initLab);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
