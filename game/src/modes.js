// Three ways to play the same eight windows. Campaign walks them in
// order against the clock; Daily seeds one window from the date with a
// reshuffled subset; Zen Remix deals endless calm rounds, no timer.
import { hashSeed, makeRng, pickSubset, todayKey } from "./rng.js";

export const MODE_INFO = {
  campaign: { name: "Campaign", timed: true, hints: 3 },
  daily: { name: "Daily Window", timed: true, hints: 3 },
  zen: { name: "Zen Remix", timed: false, hints: 99 },
};

export function campaignRound(scenes, index) {
  const scene = scenes[index];
  return {
    mode: "campaign",
    sceneIndex: index,
    scene,
    diffs: scene.diffs,
    seconds: scene.seconds,
    label: `WINDOW ${index + 1} OF 8 · CAMPAIGN`,
  };
}

export function dailyRound(scenes, date = new Date()) {
  const key = todayKey(date);
  const rng = makeRng(`eight-windows-daily-${key}`);
  const sceneIndex = Math.floor(rng() * scenes.length);
  const scene = scenes[sceneIndex];
  const count = Math.max(6, Math.round(scene.diffs.length * 0.75));
  const diffs = pickSubset(rng, scene.diffs, count)
    .sort((a, b) => scene.diffs.indexOf(a) - scene.diffs.indexOf(b));
  return {
    mode: "daily",
    sceneIndex,
    scene,
    diffs,
    seconds: Math.round(scene.seconds * 0.85),
    label: `DAILY WINDOW · ${key} · WINDOW ${sceneIndex + 1} OF 8`,
    dailyKey: key,
  };
}

export function zenRound(scenes, roundNumber, seedText) {
  const rng = makeRng(hashSeed(`zen-${seedText}-${roundNumber}`));
  const sceneIndex = Math.floor(rng() * scenes.length);
  const scene = scenes[sceneIndex];
  const count = 6 + Math.floor(rng() * Math.max(2, scene.diffs.length - 5));
  const diffs = pickSubset(rng, scene.diffs, count)
    .sort((a, b) => scene.diffs.indexOf(a) - scene.diffs.indexOf(b));
  return {
    mode: "zen",
    sceneIndex,
    scene,
    diffs,
    seconds: 0,
    label: `ZEN REMIX · ROUND ${roundNumber} · NO TIMER`,
  };
}

export function shotRound(scenes, shot) {
  // Fixed poses for screenshots: rich scenes mid-hunt, several finds
  // ringed, several still hiding, timer part-drained.
  const poses = {
    1: { sceneIndex: 7, found: 9, score: 1840, streak: 4, timeFrac: 0.42, hints: 2, mode: "campaign",
      toast: "Found — the owl lost its golden glasses! +165 · 11 still hiding." },
    2: { sceneIndex: 6, found: 7, score: 1215, streak: 3, timeFrac: 0.18, hints: 1, mode: "daily",
      toast: "Hint ring pulsing — look inside the green circles! (−10s)", hint: true, crosshair: true },
    3: { sceneIndex: 1, found: 5, score: 640, streak: 5, timeFrac: 1, hints: 99, mode: "zen",
      toast: "Found — the turtle grew a pink bow! +175 · 5 still hiding." },
    4: { sceneIndex: 5, found: 8, score: 1490, streak: 2, timeFrac: 0.55, hints: 2, mode: "campaign",
      toast: "Found — a skull appeared on the big sail! +130 · 8 still hiding." },
  };
  const pose = poses[shot] || poses[1];
  const scene = scenes[pose.sceneIndex];
  return {
    ...pose,
    scene,
    diffs: scene.diffs,
    seconds: scene.seconds,
    label: pose.mode === "zen" ? "ZEN REMIX · ROUND 3 · NO TIMER"
      : pose.mode === "daily" ? `DAILY WINDOW · WINDOW ${pose.sceneIndex + 1} OF 8`
      : `WINDOW ${pose.sceneIndex + 1} OF 8 · CAMPAIGN`,
  };
}
