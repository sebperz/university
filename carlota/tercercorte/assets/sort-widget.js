/* Clasificador de intervenciones.
   Cada .sort-item tiene data-answer="datos|algoritmo|post" y botones
   con data-choice. La retroalimentación es inmediata y permite reintentar.
*/
(function () {
  "use strict";

  function initWidget(widget) {
    var items = Array.prototype.slice.call(
      widget.querySelectorAll(".sort-item")
    );
    var scoreOut = widget.querySelector("[data-sort-score]");
    var solved = 0;

    function updateScore() {
      if (scoreOut) {
        scoreOut.textContent = solved + " de " + items.length;
      }
      if (solved === items.length) {
        widget.setAttribute("data-complete", "true");
      }
    }

    items.forEach(function (item) {
      var answer = item.getAttribute("data-answer");
      var explanation = item.getAttribute("data-explanation") || "";
      var feedback = item.querySelector(".sort-feedback");
      var buttons = Array.prototype.slice.call(
        item.querySelectorAll("[data-choice]")
      );
      var done = false;

      buttons.forEach(function (button) {
        button.addEventListener("click", function () {
          if (done) return;

          var choice = button.getAttribute("data-choice");

          if (choice === answer) {
            done = true;
            button.classList.add("is-correct");
            buttons.forEach(function (other) {
              other.disabled = true;
            });
            if (feedback) {
              feedback.textContent = explanation || "Correcto.";
              feedback.classList.add("is-visible", "is-correct");
            }
            solved += 1;
            updateScore();
          } else {
            button.classList.add("is-wrong");
            button.disabled = true;
            if (feedback) {
              feedback.textContent =
                "Todavía no. Piensa si el cambio ocurre antes, durante o después del entrenamiento.";
              feedback.classList.add("is-visible", "is-wrong");
            }
          }
        });
      });
    });

    updateScore();
  }

  function init() {
    Array.prototype.slice
      .call(document.querySelectorAll("[data-sort-widget]"))
      .forEach(initWidget);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
