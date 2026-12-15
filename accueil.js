(() => {
  "use strict";

  const intro = document.querySelector("#welcome-intro");
  const skipButton = document.querySelector("#welcome-skip");
  const dictionaryTitle = document.querySelector("#dictionary-title");

  if (!intro) return;

  let closeTimer = null;

  const closeIntro = () => {
    if (intro.hidden) return;
    intro.hidden = true;
    document.body.classList.remove("intro-open");
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    // Le focus est un confort supplémentaire : il ne doit jamais empêcher
    // la fermeture de l'introduction sur un navigateur moins compatible.
    try {
      if (dictionaryTitle) dictionaryTitle.focus({ preventScroll: true });
    } catch (_) {
      if (dictionaryTitle) dictionaryTitle.focus();
    }
  };

  // Le minuteur est installé immédiatement pour éviter qu'une erreur de
  // focus ou d'accessibilité laisse l'écran d'introduction bloqué.
  document.body.classList.add("intro-open");
  closeTimer = window.setTimeout(closeIntro, 4500);

  if (skipButton) {
    skipButton.addEventListener("click", closeIntro);
  }

  // Les liens internes gardent leur navigation native (#dictionnaire).
  // On ferme seulement l'introduction : le navigateur fait le défilement.
  intro.addEventListener("click", event => {
    const link = event.target.closest("a[data-enter]");
    if (link) closeIntro();
  });

  intro.addEventListener("keydown", event => {
    if (event.key === "Escape" && !intro.hidden) {
      event.preventDefault();
      closeIntro();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !intro.hidden) closeIntro();
  });
})();