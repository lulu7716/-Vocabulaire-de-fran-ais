(() => {
  "use strict";

  const controls = document.createElement("section");
  controls.className = "happy-player";
  controls.setAttribute("aria-label", "Lecteur de la chanson Happy");

  const button = document.createElement("button");
  button.type = "button";
  button.className = "happy-toggle";
  button.textContent = "▶ Écouter Happy";
  button.setAttribute("aria-expanded", "false");

  const panel = document.createElement("div");
  panel.className = "happy-panel";
  panel.hidden = true;

  const caption = document.createElement("p");
  caption.className = "happy-caption";
  caption.textContent = "Happy — Pharrell Williams";

  const player = document.createElement("div");
  player.className = "happy-video";

  panel.append(caption, player);
  controls.append(button, panel);
  document.body.appendChild(controls);

  const style = document.createElement("style");
  style.textContent = `
    .happy-player {
      position: fixed; right: 18px; bottom: 18px; z-index: 9998;
      font-family: system-ui, sans-serif;
    }
    .happy-toggle {
      display: block; margin-left: auto; border: 2px solid #173b70;
      border-radius: 999px; padding: 10px 15px; background: #ffd629;
      color: #173b70; font: 800 14px/1.2 system-ui,sans-serif;
      cursor: pointer; box-shadow: 0 5px 0 #173b7040, 0 8px 24px #17254b25;
    }
    .happy-panel {
      width: min(320px, calc(100vw - 24px)); margin-bottom: 10px;
      padding: 10px; border: 2px solid #173b70; border-radius: 16px;
      background: #fff8d9; box-shadow: 0 8px 24px #17254b30;
    }
    .happy-panel[hidden] { display: none; }
    .happy-caption {
      margin: 0 0 8px; color: #173b70; font-size: 13px; font-weight: 800;
    }
    .happy-video { position: relative; width: 100%; aspect-ratio: 16 / 9; }
    .happy-video iframe {
      display: block; width: 100%; height: 100%; border: 0; border-radius: 9px;
    }
    .happy-toggle:focus-visible { outline: 3px solid #1769aa; outline-offset: 3px; }
    @media(max-width:600px) {
      .happy-player { right: 8px; bottom: 8px; }
      .happy-panel { width: min(300px, calc(100vw - 20px)); }
      .happy-toggle { font-size: 12px; padding: 9px 12px; }
    }
  `;
  document.head.appendChild(style);

  function closePlayer() {
    player.replaceChildren();
    panel.hidden = true;
    button.textContent = "▶ Écouter Happy";
    button.setAttribute("aria-expanded", "false");
  }

  button.addEventListener("click", () => {
    if (!panel.hidden) {
      closePlayer();
      return;
    }
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/ZbZSe6N_BXs?autoplay=1&rel=0";
    iframe.title = "Pharrell Williams - Happy (clip officiel)";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    player.replaceChildren(iframe);
    panel.hidden = false;
    button.textContent = "✕ Fermer Happy";
    button.setAttribute("aria-expanded", "true");
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !panel.hidden) closePlayer();
  });
})();