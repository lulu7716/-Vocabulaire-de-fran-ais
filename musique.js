(() => {
  "use strict";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "music-toggle";
  button.textContent = "🎵 Musique : OFF";
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", "Activer la musique de fond");
  button.title = "Activer ou couper la musique";
  document.body.appendChild(button);

  const style = document.createElement("style");
  style.textContent = `
    .music-toggle {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 9998;
      border: 2px solid #173b70;
      border-radius: 999px;
      padding: 11px 16px;
      background: #ffd629;
      color: #173b70;
      box-shadow: 0 5px 0 #173b7040, 0 8px 24px #17254b25;
      font: 800 14px/1.2 system-ui, sans-serif;
      cursor: pointer;
    }
    .music-toggle:hover { transform: translateY(-2px); }
    .music-toggle:focus-visible { outline: 3px solid #1769aa; outline-offset: 4px; }
    @media (max-width: 600px) {
      .music-toggle { right: 10px; bottom: 10px; padding: 10px 13px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .music-toggle:hover { transform: none; }
    }
  `;
  document.head.appendChild(style);

  const melody = [659.25, 783.99, 880, 783.99, 659.25, 523.25, 587.33, 659.25,
                  783.99, 880, 987.77, 880, 783.99, 659.25, 587.33, 523.25];
  const bass = [130.81, 146.83, 164.81, 146.83];
  let audio = null;
  let timer = null;
  let step = 0;
  let playing = false;

  function note(frequency, start, duration, volume, type) {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type || "triangle";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playStep() {
    if (!audio || audio.state !== "running") return;
    const now = audio.currentTime;
    const frequency = melody[step];
    note(frequency, now, 0.19, 0.075, "triangle");
    if (step % 2 === 0) note(frequency * 2, now, 0.11, 0.018, "sine");
    if (step % 4 === 0) note(bass[Math.floor(step / 4) % bass.length], now, 0.32, 0.045, "triangle");
    step = (step + 1) % melody.length;
  }

  async function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      button.textContent = "Musique indisponible";
      button.disabled = true;
      return;
    }
    try {
      if (!audio) audio = new AudioContextClass();
      await audio.resume();
      step = 0;
      playing = true;
      button.textContent = "🎵 Musique : ON";
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", "Couper la musique de fond");
      playStep();
      timer = window.setInterval(playStep, 220);
    } catch (error) {
      stopMusic();
      button.textContent = "Musique indisponible";
      button.disabled = true;
    }
  }

  function stopMusic() {
    playing = false;
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    if (audio && audio.state !== "closed") audio.suspend().catch(() => {});
    button.textContent = "🎵 Musique : OFF";
    button.setAttribute("aria-pressed", "false");
    button.setAttribute("aria-label", "Activer la musique de fond");
  }

  button.addEventListener("click", () => {
    if (playing) stopMusic();
    else startMusic();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) stopMusic();
  });
})();
