// DOM heads-up display: mode chips, the eight-window gallery strip,
// big remaining counter, score, streak, hint button and timer bar.
export function grabHud() {
  const byId = (id) => document.getElementById(id);
  return {
    sceneName: byId("sceneName"),
    sceneSub: byId("sceneSub"),
    leftCount: byId("leftCount"),
    foundCount: byId("foundCount"),
    score: byId("score"),
    streak: byId("streak"),
    hintBtn: byId("hintBtn"),
    gallery: byId("gallery"),
    timerBar: byId("timerBar"),
    timerText: byId("timerText"),
    timerLabel: byId("timerLabel"),
    toast: byId("toast"),
    overlay: byId("overlay"),
    cardTitle: byId("cardTitle"),
    cardStamps: byId("cardStamps"),
    cardBody: byId("cardBody"),
    cardBtn: byId("cardBtn"),
    chips: {
      campaign: byId("modeCampaign"),
      daily: byId("modeDaily"),
      zen: byId("modeZen"),
    },
  };
}

export function buildGallery(hud, scenes, onPick) {
  const pills = scenes.map((scene, index) => {
    const pill = document.createElement("button");
    pill.className = "win";
    pill.title = `${scene.name} — ${scene.diffs.length} differences`;
    const dot = document.createElement("i");
    const text = document.createElement("span");
    text.textContent = `${index + 1} ${scene.short}`;
    pill.append(dot, text);
    pill.addEventListener("click", () => onPick(index));
    hud.gallery.append(pill);
    return pill;
  });
  return pills;
}

export function paintGallery(pills, currentIndex, stamps) {
  pills.forEach((pill, index) => {
    pill.classList.toggle("now", index === currentIndex);
    pill.classList.toggle("done", Boolean(stamps[index]) && index !== currentIndex);
  });
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function updateHud(hud, state) {
  const remaining = state.diffs.length - state.found.size;
  hud.sceneName.textContent = state.scene.name;
  hud.sceneSub.textContent = state.label;
  hud.leftCount.textContent = `${remaining} LEFT`;
  hud.foundCount.textContent = `${state.found.size}/${state.diffs.length}`;
  hud.score.textContent = String(state.score);
  hud.streak.textContent = `x${state.streak}`;
  hud.hintBtn.textContent = state.mode === "zen" ? "Hint ∞" : `Hint x${state.hints}`;
  hud.hintBtn.disabled = state.hints <= 0 || remaining === 0;
  for (const [mode, chip] of Object.entries(hud.chips)) {
    chip.classList.toggle("on", mode === state.mode);
  }
  if (state.mode === "zen") {
    hud.timerLabel.textContent = "ZEN · NO TIMER";
    hud.timerBar.style.width = "100%";
    hud.timerBar.classList.remove("low");
    hud.timerText.textContent = "∞ calm";
  } else {
    const frac = state.secondsTotal > 0 ? state.secondsLeft / state.secondsTotal : 0;
    hud.timerLabel.textContent = state.secondsLeft <= 30 ? "HURRY!" : "TIME LEFT";
    hud.timerBar.style.width = `${Math.max(0, Math.min(1, frac)) * 100}%`;
    hud.timerBar.classList.toggle("low", state.secondsLeft <= 30);
    hud.timerText.textContent = formatClock(state.secondsLeft);
  }
}

export function showToast(hud, text, bad = false) {
  hud.toast.textContent = text;
  hud.toast.classList.toggle("bad", bad);
}

export function showCard(hud, { title, stamps, body, button }) {
  hud.cardTitle.textContent = title;
  hud.cardStamps.textContent = stamps || "";
  hud.cardBody.innerHTML = body;
  hud.cardBtn.textContent = button;
  hud.overlay.style.display = "flex";
}

export function hideCard(hud) {
  hud.overlay.style.display = "none";
}
