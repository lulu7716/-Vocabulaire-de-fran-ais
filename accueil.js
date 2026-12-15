(() => {
  "use strict";

  const intro = document.querySelector("#welcome-intro");
  const skipButton = document.querySelector("#welcome-skip");
  const dictionaryTitle = document.querySelector("#dictionary-title");
  const tutorial = document.querySelector("#tutoriel");
  const tutorialButtons = document.querySelectorAll("[data-tutorial-toggle]");

  if (!intro || !skipButton || !tutorial) return;

  let closeTimer;
  const closeIntro = () => {
    if (intro.hidden) return;
    intro.hidden = true;
    document.body.classList.remove("intro-open");
    if (dictionaryTitle) dictionaryTitle.focus({ preventScroll: true });
    if (closeTimer) window.clearTimeout(closeTimer);
  };

  document.body.classList.add("intro-open");
  skipButton.focus({ preventScroll: true });
  closeTimer = window.setTimeout(closeIntro, 4800);

  skipButton.addEventListener("click", closeIntro);
  intro.addEventListener("click", event => {
    const link = event.target.closest("a[data-enter]");
    if (!link) return;
    const destination = link.getAttribute("href") || "";
    if (destination.startsWith("#")) {
      event.preventDefault();
      closeIntro();
      const target = document.querySelector(destination);
      if (target) target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      });
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !intro.hidden) closeIntro();
  });

  tutorialButtons.forEach(button => {
    button.addEventListener("click", () => {
      const opening = tutorial.hidden;
      tutorial.hidden = !opening;
      tutorialButtons.forEach(control => control.setAttribute("aria-expanded", String(opening)));
      if (opening) tutorial.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      });
    });
  });
})();
