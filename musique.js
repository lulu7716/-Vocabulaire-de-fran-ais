(() => {
  "use strict";

  const controls = document.createElement("div");
  controls.className = "music-controls";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "music-toggle";
  button.textContent = "🍌 Banana Party : OFF";
  button.setAttribute("aria-pressed", "false");
  button.setAttribute("aria-label", "Activer la musique de fond");
  button.title = "Activer ou couper la musique";

  const volumeLabel = document.createElement("label");
  volumeLabel.className = "music-volume-label";
  volumeLabel.textContent = "Volume";
  const volume = document.createElement("input");
  volume.type = "range";
  volume.className = "music-volume";
  volume.min = "0";
  volume.max = "100";
  volume.value = "35";
  volume.setAttribute("aria-label", "Régler le volume de la musique");
  volumeLabel.appendChild(volume);
  controls.append(button, volumeLabel);
  document.body.appendChild(controls);

  const style = document.createElement("style");
  style.textContent = `
    .music-controls {
      position: fixed; right: 18px; bottom: 18px; z-index: 9998;
      display: flex; align-items: center; gap: 10px;
      padding: 8px 11px; border: 2px solid #173b70; border-radius: 18px;
      background: #fff8d9; box-shadow: 0 5px 0 #173b7040, 0 8px 24px #17254b25;
    }
    .music-toggle {
      border: 0; border-radius: 999px; padding: 8px 10px;
      background: #ffd629; color: #173b70; font: 800 14px/1.2 system-ui,sans-serif;
      cursor: pointer;
    }
    .music-volume-label {
      display: grid; gap: 3px; color: #173b70;
      font: 750 11px/1.1 system-ui,sans-serif;
    }
    .music-volume { width: 82px; margin: 0; accent-color: #1769aa; cursor: pointer; }
    .music-toggle:focus-visible,.music-volume:focus-visible {
      outline: 3px solid #1769aa; outline-offset: 3px;
    }
    @media(max-width:600px) {
      .music-controls { right: 8px; bottom: 8px; gap: 7px; padding: 7px; }
      .music-toggle { font-size: 12px; padding: 8px; }
      .music-volume { width: 65px; }
    }
  `;
  document.head.appendChild(style);

  const melody = [659.25, 783.99, 880, 783.99, 659.25, 523.25, 587.33, 659.25,
                  783.99, 880, 987.77, 880, 783.99, 659.25, 587.33, 523.25];
  const bass = [130.81, 146.83, 164.81, 146.83];
  let audio = null;
  let masterGain = null;
  let timer = null;
  let step = 0;
  let playing = false;

  function setVolume() {
    if (audio && masterGain) {
      masterGain.gain.setTargetAtTime(Number(volume.value) / 100 * 0.25, audio.currentTime, 0.04);
    }
  }

  function note(frequency, start, duration, loudness, type) {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = type || "triangle";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(loudness, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(masterGain);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playStep() {
    if (!audio || audio.state !== "running") return;
    const now = audio.currentTime;
    const frequency = melody[step];
    note(frequency, now, 0.19, 0.30, "triangle");
    if (step % 2 === 0) note(frequency * 2, now, 0.11, 0.07, "sine");
    if (step % 4 === 0) note(bass[Math.floor(step / 4) % bass.length], now, 0.32, 0.22, "triangle");
    step = (step + 1) % melody.length;
  }

  async function startMusic() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      button.textContent = "Audio indisponible";
      button.disabled = true;
      return;
    }
    try {
      if (!audio) {
        audio = new AudioContextClass();
        masterGain = audio.createGain();
        masterGain.connect(audio.destination);
      }
      setVolume();
      await audio.resume();
      step = 0;
      playing = true;
      button.textContent = "🍌 Banana Party : ON";
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", "Couper la musique de fond");
      playStep();
      timer = window.setInterval(playStep, 220);
    } catch (error) {
      stopMusic();
      button.textContent = "Audio indisponible";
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
  volume.addEventListener("input", setVolume);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) stopMusic();
  });
})();
