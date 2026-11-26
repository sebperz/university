/* Quiz de recuperación con retroalimentación inmediata.
   Uso:
   <div class="quiz" data-quiz data-explanation="...">
     <p class="quiz-prompt"><span class="qnum">1</span> ...</p>
     <div class="quiz-options">
       <button class="quiz-option" data-correct="false">...</button>
       <button class="quiz-option" data-correct="true">...</button>
     </div>
     <p class="quiz-feedback" aria-live="polite"></p>
   </div>
*/
(function () {
  "use strict";

  function initQuiz(quiz) {
    var options = Array.prototype.slice.call(
      quiz.querySelectorAll(".quiz-option")
    );
    var feedback = quiz.querySelector(".quiz-feedback");
    var explanation = quiz.getAttribute("data-explanation") || "";
    var solved = false;

    if (!options.length || !feedback) return;

    options.forEach(function (option) {
      option.addEventListener("click", function () {
        if (solved) return;

        var correct = option.getAttribute("data-correct") === "true";

        if (correct) {
          solved = true;
          option.classList.add("is-correct");
          options.forEach(function (other) {
            other.disabled = true;
            other.setAttribute("aria-disabled", "true");
            if (other !== option) {
              other.classList.remove("is-wrong");
            }
          });
          feedback.textContent = explanation || "Correcto.";
          feedback.classList.add("is-visible", "is-correct");
          feedback.classList.remove("is-wrong");
          quiz.setAttribute("data-solved", "true");
        } else {
          option.classList.add("is-wrong");
          option.disabled = true;
          option.setAttribute("aria-disabled", "true");
          feedback.textContent =
            "Todavía no. Vuelve a la definición o al cálculo y prueba otra opción.";
          feedback.classList.add("is-visible", "is-wrong");
          feedback.classList.remove("is-correct");
        }
      });
    });
  }

  function init() {
    Array.prototype.slice
      .call(document.querySelectorAll("[data-quiz]"))
      .forEach(initQuiz);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
