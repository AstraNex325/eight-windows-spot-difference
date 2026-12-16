// Eight Windows — entry point. Wires the eight scene modules, three
// modes, HUD, input, audio and progress into one hunt: click a
// difference on either panel, every find is named and ringed on both.
import { bakeryScene } from "./scene-bakery.js";
import { reefScene } from "./scene-reef.js";
import { festivalScene } from "./scene-festival.js";
import { moonbaseScene } from "./scene-moonbase.js";
import { skilodgeScene } from "./scene-skilodge.js";
import { pirateScene } from "./scene-pirate.js";
import { neoncityScene } from "./scene-neoncity.js";
import { libraryScene } from "./scene-library.js";
import {
  PANEL_H, PANEL_W, paintCrosshair, paintFoundRing, paintHintPulse,
  paintMissMark, paintScene,
} from "./paint.js";
import { changedElements, foundToast, hitDifference, pointsFor, MISS_LINES } from "./differences.js";
import { campaignRound, dailyRound, shotRound, zenRound, MODE_INFO } from "./modes.js";
import { buildGallery, formatClock, grabHud, hideCard, paintGallery, showCard, showToast, updateHud } from "./hud.js";
import { attachKeyboard, attachPointer, makeCrosshair } from "./input.js";
import {
  playFanfare, playFind, playHint, playMiss, playTick, playTimeUp,
  playWindowWin, unlockAudio,
} from "./audio.js";
import { loadProgress, recordCampaign, saveProgress, stampWindow, verdictFor } from "./progress.js";
import { todayKey } from "./rng.js";

const SCENES = [
  bakeryScene, reefScene, festivalScene, moonbaseScene,
  skilodgeScene, pirateScene, neoncityScene, libraryScene,
];
const TOTAL_DIFFS = SCENES.reduce((sum, s) => sum + s.diffs.length, 0);

const hud = grabHud();
const canvases = [document.getElementById("leftCanvas"), document.getElementById("rightCanvas")];
const contexts = canvases.map((c) => c.getContext("2d"));
const crosshair = makeCrosshair();
const progress = loadProgress();
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
const sceneParam = params.get("scene");

const state = {
  mode: "campaign",
  sceneIndex: 0,
  scene: SCENES[0],
  diffs: SCENES[0].diffs,
  label: "",
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  clicks: 0,
  hints: 3,
  secondsTotal: 150,
  secondsLeft: 150,
  playing: false,
  hintIndex: -1,
  hintUntil: 0,
  misses: [],
  pulses: new Map(),
  campaignScore: 0,
  campaignClicks: 0,
  campaignFinds: 0,
  campaignSeconds: 0,
  zenRoundNumber: 1,
  lastTickSecond: -1,
  frozen: Boolean(shot),
};

const pills = buildGallery(hud, SCENES, (index) => {
  unlockAudio();
  startRound(campaignRound(SCENES, index), true);
});

function startRound(round, resetCampaign = false) {
  if (resetCampaign) {
    state.campaignScore = 0;
    state.campaignClicks = 0;
    state.campaignFinds = 0;
    state.campaignSeconds = 0;
  }
  state.mode = round.mode;
  state.sceneIndex = round.sceneIndex;
  state.scene = round.scene;
  state.diffs = round.diffs;
  state.label = round.label;
  state.dailyKey = round.dailyKey || "";
  state.found = new Set();
  state.streak = 0;
  state.clicks = 0;
  state.hints = MODE_INFO[round.mode].hints;
  state.secondsTotal = round.seconds;
  state.secondsLeft = round.seconds;
  state.playing = true;
  state.hintIndex = -1;
  state.misses = [];
  state.pulses = new Map();
  state.lastTickSecond = -1;
  state.score = round.mode === "campaign" ? state.campaignScore : 0;
  hideCard(hud);
  paintGallery(pills, state.sceneIndex, progress.stamps);
  const remaining = state.diffs.length;
  showToast(hud, state.mode === "zen"
    ? `${state.scene.name} remix — ${remaining} differences, no clock. Breathe and hunt.`
    : `${state.scene.name} — find ${remaining} differences in ${formatClock(round.seconds)}. Click either picture!`);
  updateHud(hud, state);
  draw(performance.now() / 1000);
}

function remainingCount() {
  return state.diffs.length - state.found.size;
}

function draw(now) {
  const changed = changedElements(state.scene, state.diffs);
  paintScene(contexts[0], state.scene, state.scene.elements);
  paintScene(contexts[1], state.scene, changed);
  // Found rings on BOTH panels, numbered in find order.
  [...state.found].forEach((index, order) => {
    const d = state.diffs[index];
    const pulse = Math.max(0, 1 - (now - (state.pulses.get(index) || -9)) / 0.6);
    paintFoundRing(contexts[0], d.x, d.y, d.r, order + 1, pulse);
    paintFoundRing(contexts[1], d.x, d.y, d.r, order + 1, pulse);
  });
  if (state.hintIndex >= 0 && now < state.hintUntil) {
    const d = state.diffs[state.hintIndex];
    paintHintPulse(contexts[0], d.x, d.y, d.r, now % 1);
    paintHintPulse(contexts[1], d.x, d.y, d.r, now % 1);
  }
  state.misses = state.misses.filter((m) => now - m.at < 1.15);
  for (const miss of state.misses) {
    paintMissMark(contexts[miss.panel], miss.x, miss.y, now - miss.at);
  }
  if (crosshair.visible) {
    paintCrosshair(contexts[crosshair.panel], crosshair.x, crosshair.y, now);
  }
}

function finishRound(won) {
  state.playing = false;
  const accuracy = state.clicks > 0 ? state.found.size / state.clicks : 1;
  const stampsLine = SCENES.map((_, i) => (progress.stamps[i] ? "★" : "☆")).join("");
  if (state.mode === "campaign") {
    state.campaignClicks += state.clicks;
    state.campaignFinds += state.found.size;
    state.campaignSeconds += state.secondsTotal - state.secondsLeft;
    if (won) {
      stampWindow(progress, state.sceneIndex);
      paintGallery(pills, state.sceneIndex, progress.stamps);
    }
    if (won && state.sceneIndex === SCENES.length - 1) {
      const totalAccuracy = state.campaignClicks > 0
        ? state.campaignFinds / state.campaignClicks : 1;
      recordCampaign(progress, state.campaignScore, totalAccuracy);
      playFanfare();
      showCard(hud, {
        title: "All Eight Windows open!",
        stamps: SCENES.map(() => "★").join(""),
        body: `${TOTAL_DIFFS} differences hunted across eight worlds.<br>` +
          `Final score <b>${state.campaignScore}</b> · accuracy <b>${Math.round(totalAccuracy * 100)}%</b> · ` +
          `time <b>${formatClock(state.campaignSeconds)}</b><br>` +
          `${verdictFor(totalAccuracy, state.secondsLeft)}<br>` +
          `Best score ever: <b>${progress.bestScore}</b>`,
        button: "Play campaign again",
      });
      hud.cardBtn.onclick = () => startRound(campaignRound(SCENES, 0), true);
      return;
    }
    if (won) playWindowWin(); else playTimeUp();
    showCard(hud, {
      title: won ? `${state.scene.name} complete!` : "Time up — window fogged over",
      stamps: SCENES.map((_, i) => (progress.stamps[i] ? "★" : "☆")).join(""),
      body: won
        ? `All ${state.diffs.length} found with ${formatClock(state.secondsLeft)} to spare.<br>` +
          `Accuracy ${Math.round(accuracy * 100)}% · best streak x${state.bestStreak} · score ${state.campaignScore}<br>` +
          `Next: <b>${SCENES[state.sceneIndex + 1].name}</b> with ${SCENES[state.sceneIndex + 1].diffs.length} differences.`
        : `${state.found.size} of ${state.diffs.length} found. ${remainingCount()} stayed hidden.<br>` +
          `Score so far ${state.campaignScore}. The window resets — try again!`,
      button: won ? `Next: ${SCENES[state.sceneIndex + 1].short}` : "Retry this window",
    });
    hud.cardBtn.onclick = () => {
      if (won) startRound(campaignRound(SCENES, state.sceneIndex + 1));
      else startRound(campaignRound(SCENES, state.sceneIndex));
    };
    return;
  }
  if (state.mode === "daily") {
    if (won) {
      progress.dailyDone = state.dailyKey || todayKey();
      saveProgress(progress);
      playFanfare();
    } else playTimeUp();
    showCard(hud, {
      title: won ? "Daily Window solved!" : "Daily Window fogged",
      stamps: stampsLine,
      body: `${state.scene.name} · ${state.found.size}/${state.diffs.length} found · ` +
        `accuracy ${Math.round(accuracy * 100)}% · score ${state.score}<br>` +
        (won ? "Come back tomorrow for a new seeded window." : "Same seed all day — one more try?"),
      button: won ? "Play Zen Remix" : "Retry today's window",
    });
    hud.cardBtn.onclick = () => {
      if (won) startZen();
      else startRound(dailyRound(SCENES));
    };
    return;
  }
  // Zen: endless calm rounds.
  progress.zenRounds += 1;
  saveProgress(progress);
  playWindowWin();
  showCard(hud, {
    title: "Zen round complete",
    stamps: stampsLine,
    body: `${state.scene.name} remix solved — ${state.diffs.length} finds, ` +
      `accuracy ${Math.round(accuracy * 100)}%, best streak x${state.bestStreak}.<br>` +
      `Zen rounds finished: ${progress.zenRounds}. Another shuffle?`,
    button: "Next Zen round",
  });
  hud.cardBtn.onclick = () => {
    state.zenRoundNumber += 1;
    startRound(zenRound(SCENES, state.zenRoundNumber, String(Date.now())));
  };
}

function mark(panel, x, y) {
  unlockAudio();
  if (!state.playing || state.frozen) return;
  state.clicks += 1;
  const hit = hitDifference(state.diffs, state.found, x, y);
  const now = performance.now() / 1000;
  if (hit) {
    state.found.add(hit.index);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = pointsFor(state.streak, state.secondsLeft, state.secondsTotal || 180);
    state.score += points;
    if (state.mode === "campaign") state.campaignScore = state.score;
    state.pulses.set(hit.index, now);
    if (state.hintIndex === hit.index) state.hintIndex = -1;
    playFind(state.streak);
    showToast(hud, foundToast(hit.diff, points, remainingCount()));
    updateHud(hud, state);
    draw(now);
    if (remainingCount() === 0) {
      state.score += Math.round(state.secondsLeft) * 2;
      if (state.mode === "campaign") state.campaignScore = state.score;
      updateHud(hud, state);
      setTimeout(() => finishRound(true), 650);
      state.playing = false;
    }
  } else {
    state.streak = 0;
    state.misses.push({ panel, x, y, at: now });
    playMiss();
    const stage = document.getElementById("stage");
    stage.classList.remove("shake");
    void stage.offsetWidth;
    stage.classList.add("shake");
    if (state.mode !== "zen") {
      state.secondsLeft = Math.max(0, state.secondsLeft - 5);
      showToast(hud, MISS_LINES[state.clicks % MISS_LINES.length], true);
    } else {
      showToast(hud, "Not there — no penalty in Zen. Keep breathing.", true);
    }
    updateHud(hud, state);
    draw(now);
    if (state.mode !== "zen" && state.secondsLeft <= 0) finishRound(false);
  }
}

function useHint() {
  unlockAudio();
  if (!state.playing || state.frozen || state.hints <= 0) return;
  const unfound = state.diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (unfound.length === 0) return;
  state.hints -= 1;
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() / 1000 + 3.2;
  if (state.mode !== "zen") state.secondsLeft = Math.max(0, state.secondsLeft - 10);
  playHint();
  showToast(hud, state.mode === "zen"
    ? "Hint ring pulsing — look inside the green circles!"
    : "Hint ring pulsing — look inside the green circles! (−10s)");
  updateHud(hud, state);
  if (state.mode !== "zen" && state.secondsLeft <= 0) finishRound(false);
}

function startZen() {
  state.zenRoundNumber = 1;
  startRound(zenRound(SCENES, 1, String(Date.now())));
}

hud.chips.campaign.addEventListener("click", () => { unlockAudio(); startRound(campaignRound(SCENES, 0), true); });
hud.chips.daily.addEventListener("click", () => { unlockAudio(); startRound(dailyRound(SCENES)); });
hud.chips.zen.addEventListener("click", () => { unlockAudio(); startZen(); });
hud.hintBtn.addEventListener("click", useHint);
attachPointer(canvases, mark);
attachKeyboard(crosshair, {
  onMark: mark,
  onHint: useHint,
  onAnyKey: () => draw(performance.now() / 1000),
});

// Timer + animation loop. Frozen in screenshot poses.
let lastFrame = performance.now();
function loop(frameNow) {
  const dt = Math.min(0.1, (frameNow - lastFrame) / 1000);
  lastFrame = frameNow;
  if (state.playing && !state.frozen && state.mode !== "zen") {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      updateHud(hud, state);
      finishRound(false);
    } else {
      updateHud(hud, state);
    }
  }
  draw(frameNow / 1000);
  requestAnimationFrame(loop);
}

function applyShotPose() {
  const pose = shotRound(SCENES, Number(shot));
  startRound(pose, true);
  state.frozen = true;
  state.playing = false;
  // Pre-mark the first N differences in a spread order so rings scatter.
  const order = pose.diffs.map((_, i) => i)
    .sort((a, b) => ((a * 7) % pose.diffs.length) - ((b * 7) % pose.diffs.length));
  state.found = new Set(order.slice(0, pose.found));
  state.score = pose.score;
  state.campaignScore = pose.score;
  state.streak = pose.streak;
  state.bestStreak = pose.streak;
  state.hints = pose.hints;
  state.secondsLeft = Math.round(pose.seconds * pose.timeFrac);
  if (pose.hint) {
    const unfound = pose.diffs.map((_, i) => i).filter((i) => !state.found.has(i));
    state.hintIndex = unfound.find((i) => pose.diffs[i].r <= 38) ?? unfound[0];
    state.hintUntil = Infinity;
  }
  if (pose.crosshair) {
    crosshair.visible = true;
    crosshair.panel = 1;
    const target = pose.diffs[state.hintIndex] || pose.diffs[0];
    crosshair.x = Math.min(PANEL_W - 60, target.x + 120);
    crosshair.y = Math.max(70, target.y - 90);
  }
  // Stamp earlier windows so the gallery shows campaign progress.
  for (let i = 0; i < pose.sceneIndex; i++) progress.stamps[i] = true;
  paintGallery(pills, pose.sceneIndex, progress.stamps);
  showToast(hud, pose.toast);
  updateHud(hud, state);
  draw(2.35);
}

if (shot) {
  applyShotPose();
} else if (sceneParam !== null && SCENES[Number(sceneParam)]) {
  startRound(campaignRound(SCENES, Number(sceneParam)), true);
} else {
  startRound(campaignRound(SCENES, 0), true);
}
requestAnimationFrame(loop);

// Test hook: lets a headless smoke test read state and aim clicks.
window.__eightWindows = {
  state,
  scenes: SCENES,
  totalDiffs: TOTAL_DIFFS,
  mark,
  useHint,
  startRound,
  campaignRound: (i) => campaignRound(SCENES, i),
  panelSize: { w: PANEL_W, h: PANEL_H },
};
