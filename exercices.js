(() => {
  "use strict";

  const exercises = {
    present: {
      title: "Le présent de l’indicatif",
      questions: [
        {
          type: "radio",
          question: "Nous ___ nos devoirs. (finir)",
          choices: ["finissons", "finissez", "finissent"],
          answer: [0],
          explanation: "Avec « nous », on écrit : nous finissons."
        },
        {
          type: "checkbox",
          question: "Coche toutes les formes au présent.",
          choices: ["tu prends", "ils prenaient", "vous faites", "je chanterai"],
          answer: [0, 2],
          explanation: "« Tu prends » et « vous faites » sont au présent."
        }
      ]
    },
    imparfait: {
      title: "L’imparfait de l’indicatif",
      questions: [
        {
          type: "radio",
          question: "Quand nous étions petits, nous ___ au parc. (jouer)",
          choices: ["jouons", "jouions", "jouerons"],
          answer: [1],
          explanation: "À l’imparfait, on écrit : nous jouions."
        },
        {
          type: "checkbox",
          question: "Coche les terminaisons de l’imparfait.",
          choices: ["-ais", "-ait", "-ons", "-aient", "-ions", "-iez"],
          answer: [0, 1, 3, 4, 5],
          explanation: "Les terminaisons sont -ais, -ais, -ait, -ions, -iez, -aient."
        }
      ]
    },
    futur: {
      title: "Le futur simple",
      questions: [
        {
          type: "radio",
          question: "Demain, vous ___ le musée. (visiter)",
          choices: ["visitez", "visitiez", "visiterez"],
          answer: [2],
          explanation: "Au futur simple, on écrit : vous visiterez."
        },
        {
          type: "checkbox",
          question: "Coche les formes au futur simple.",
          choices: ["je serai", "tu as", "nous irons", "ils feront"],
          answer: [0, 2, 3],
          explanation: "« Je serai », « nous irons » et « ils feront » sont au futur simple."
        }
      ]
    },
    "passe-simple": {
      title: "Le passé simple",
      questions: [
        {
          type: "radio",
          question: "Le héros ___ la porte. (ouvrir)",
          choices: ["ouvre", "ouvrit", "ouvrira"],
          answer: [1],
          explanation: "« Il ouvrit » est au passé simple."
        },
        {
          type: "checkbox",
          question: "Coche les formes au passé simple.",
          choices: ["il entra", "nous chantâmes", "tu entres", "elles partirent"],
          answer: [0, 1, 3],
          explanation: "« Il entra », « nous chantâmes » et « elles partirent » sont au passé simple."
        }
      ]
    },
    "passe-compose": {
      title: "Le passé composé",
      questions: [
        {
          type: "radio",
          question: "Elles ___ une lettre. (écrire)",
          choices: ["ont écrit", "sont écrit", "avaient écrire"],
          answer: [0],
          explanation: "Le verbe écrire se conjugue avec avoir : elles ont écrit."
        },
        {
          type: "checkbox",
          question: "Coche les phrases correctement écrites.",
          choices: ["Elle est partie.", "Ils ont fini.", "Elles sont arrivées.", "Nous sommes mangé."],
          answer: [0, 1, 2],
          explanation: "Avec être, le participe passé s’accorde avec le sujet. On écrit : nous avons mangé."
        }
      ]
    },
    "plus-que-parfait": {
      title: "Le plus-que-parfait",
      questions: [
        {
          type: "radio",
          question: "Quand le train est arrivé, les voyageurs ___ déjà ___. (partir)",
          choices: ["sommes / partis", "avions / parti", "étaient / partis"],
          answer: [2],
          explanation: "Partir se conjugue avec être : les voyageurs étaient déjà partis. Le participe passé s’accorde avec le sujet."
        },
        {
          type: "checkbox",
          question: "Coche les formes au plus-que-parfait.",
          choices: ["j’avais compris", "tu étais venu", "ils auront fini", "nous avions vu"],
          answer: [0, 1, 3],
          explanation: "Le plus-que-parfait se forme avec avoir ou être à l’imparfait, suivi du participe passé."
        }
      ]
    },
    imperatif: {
      title: "L’impératif présent",
      questions: [
        {
          type: "radio",
          question: "Quelle consigne convient à « vous » avec écouter ?",
          choices: ["Vous écoutez !", "Écoutez !", "Écouter !"],
          answer: [1],
          explanation: "À l’impératif, on ne met pas le pronom sujet : Écoutez !"
        },
        {
          type: "checkbox",
          question: "Coche les formes à l’impératif.",
          choices: ["Finissons !", "Tu prends !", "Prenez !", "Écoute !"],
          answer: [0, 2, 3],
          explanation: "L’impératif se conjugue à tu, nous et vous, sans pronom sujet."
        }
      ]
    }
  };

  const overlay = document.getElementById("exercise-overlay");
  const modal = overlay?.querySelector(".exercise-modal");
  const content = document.getElementById("exercise-content");
  const title = document.getElementById("exercise-title");
  const closeButton = document.getElementById("exercise-close");

  if (!overlay || !modal || !content || !title || !closeButton) {
    console.error("La fenêtre des exercices est incomplète : vérifie les éléments HTML.");
    return;
  }

  let previousFocus = null;
  let previousBodyOverflow = "";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function selectedAnswers(form, questionIndex) {
    return Array.from(
      form.querySelectorAll('input[name="question-' + questionIndex + '"]:checked')
    ).map(input => Number(input.value)).sort((a, b) => a - b);
  }

  function sameAnswers(first, second) {
    return first.length === second.length &&
      first.every((value, index) => value === second[index]);
  }

  function closeExercises() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.style.overflow = previousBodyOverflow;
    if (previousFocus && previousFocus.isConnected) previousFocus.focus();
  }

  function renderExercises(key, trigger) {
    const lesson = exercises[key];
    if (!lesson) return;

    previousFocus = trigger;
    title.textContent = "✏️ Exercices : " + lesson.title;
    content.replaceChildren();

    const form = element("form", "exercise-form");
    form.noValidate = true;
    form.addEventListener("submit", event => event.preventDefault());

    lesson.questions.forEach((question, questionIndex) => {
      const fieldset = element("fieldset", "exercise-question");
      const legend = element("legend", "", (questionIndex + 1) + ". " + question.question);
      const choices = element("div", "exercise-options");
      fieldset.append(legend);

      question.choices.forEach((choice, choiceIndex) => {
        const label = element("label", "exercise-option");
        const input = document.createElement("input");
        input.type = question.type;
        input.name = "question-" + questionIndex;
        input.value = String(choiceIndex);
        label.append(input, document.createTextNode(choice));
        choices.append(label);
      });

      fieldset.append(choices);
      form.append(fieldset);
    });

    const actions = element("div", "exercise-actions");
    const correctButton = element("button", "exercise-correct", "Corriger");
    const resetButton = element("button", "exercise-reset", "Recommencer");
    correctButton.type = "button";
    resetButton.type = "button";
    actions.append(correctButton, resetButton);

    const feedback = element("section", "exercise-feedback");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.setAttribute("aria-atomic", "true");

    form.addEventListener("change", () => feedback.replaceChildren());

    correctButton.addEventListener("click", () => {
      feedback.replaceChildren();
      let correctCount = 0;
      const mistakes = [];

      lesson.questions.forEach((question, questionIndex) => {
        const selected = selectedAnswers(form, questionIndex);
        const expected = question.answer.slice().sort((a, b) => a - b);

        if (sameAnswers(selected, expected)) {
          correctCount += 1;
        } else {
          mistakes.push({ question, questionIndex, expected });
        }
      });

      if (mistakes.length === 0) {
        feedback.append(element("p", "exercise-all-good", "Bravo ! Tes deux réponses sont correctes."));
        return;
      }

      feedback.append(element(
        "p",
        "exercise-score",
        "Résultat : " + correctCount + " / " + lesson.questions.length + ". Voici uniquement les réponses à corriger :"
      ));

      mistakes.forEach(({ question, questionIndex, expected }) => {
        const correction = element("article", "exercise-wrong");
        correction.append(
          element("h3", "", "Exercice " + (questionIndex + 1) + " : à corriger"),
          element("p", "exercise-answer", "Bonne réponse : " + expected.map(index => question.choices[index]).join(", ") + "."),
          element("p", "exercise-why", question.explanation)
        );
        feedback.append(correction);
      });
    });

    resetButton.addEventListener("click", () => {
      form.reset();
      feedback.replaceChildren();
    });

    form.append(actions, feedback);
    content.append(form);
    previousBodyOverflow = document.body.style.overflow;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  document.querySelectorAll("[data-exercise]").forEach(button => {
    button.addEventListener("click", () => renderExercises(button.dataset.exercise, button));
  });

  closeButton.addEventListener("click", closeExercises);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeExercises();
  });

  document.addEventListener("keydown", event => {
    if (overlay.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeExercises();
      return;
    }

    if (event.key === "Tab") {
      const focusable = Array.from(modal.querySelectorAll(
        'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])'
      )).filter(node => !node.disabled && node.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        modal.focus();
      } else if (!modal.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? focusable[focusable.length - 1] : focusable[0]).focus();
      } else if (event.shiftKey && document.activeElement === focusable[0]) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
        event.preventDefault();
        focusable[0].focus();
      }
    }
  });

  // Sur la page dédiée, ouvre directement la leçon demandée dans l’URL.
  const requestedLesson = new URLSearchParams(window.location.search).get("lecon");
  if (requestedLesson && exercises[requestedLesson]) {
    renderExercises(requestedLesson, null);
  }
})();