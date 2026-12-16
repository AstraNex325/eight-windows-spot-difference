// Persistent progress: best campaign score, per-window stamps and the
// daily result, kept in localStorage under one versioned key.
const KEY = "eight-windows-v1";

const blank = () => ({
  bestScore: 0,
  bestAccuracy: 0,
  stamps: [false, false, false, false, false, false, false, false],
  dailyDone: "",
  zenRounds: 0,
  campaignsWon: 0,
});

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    return { ...blank(), ...JSON.parse(raw) };
  } catch {
    return blank();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // Private mode: the game still plays, it just forgets.
  }
}

export function stampWindow(progress, index) {
  progress.stamps[index] = true;
  saveProgress(progress);
  return progress;
}

export function recordCampaign(progress, score, accuracy) {
  progress.campaignsWon += 1;
  if (score > progress.bestScore) progress.bestScore = score;
  if (accuracy > progress.bestAccuracy) progress.bestAccuracy = accuracy;
  saveProgress(progress);
  return progress;
}

export function verdictFor(accuracy, secondsLeft) {
  if (accuracy >= 0.95) return "Eagle eye! Almost flawless spotting.";
  if (accuracy >= 0.85) return "Sharp eyes — the windows barely fooled you.";
  if (accuracy >= 0.7) return "A keen hunt, with a few wild clicks.";
  if (secondsLeft > 60) return "Fast, if a little trigger-happy.";
  return "Every window opened — that is what counts.";
}
