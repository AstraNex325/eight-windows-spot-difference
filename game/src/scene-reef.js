// Window 2 — Coral Reef: teal water, light rays, a whole cast of sea
// friends and ten differences hiding among the coral.
import { circ, ell, hill, seg, skyGradient, speckle } from "./paint.js";
import { diff, el } from "./differences.js";

function reefBackdrop(ctx) {
  skyGradient(ctx, "#0e7fa8", "#063a63");
  // Sun rays slanting through the water.
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 128, 0);
    ctx.lineTo(150 + i * 128, 0);
    ctx.lineTo(60 + i * 128, 574);
    ctx.lineTo(-40 + i * 128, 574);
    ctx.closePath();
    ctx.fillStyle = "rgba(190,245,255,0.10)";
    ctx.fill();
  }
  hill(ctx, 486, 22, "#e8d29a", 0.6);
  hill(ctx, 522, 16, "#d9bd7e", 2.8);
  speckle(ctx, 97, 70, 500, 566, "rgba(160,120,60,0.4)", 2.6);
  speckle(ctx, 55, 90, 20, 470, "rgba(210,245,255,0.35)", 2.2);
  // Seaweed fronds along the sand.
  for (const [x, h, c] of [[36, 150, "#1e9e6b"], [86, 104, "#27b57e"], [540, 132, "#1e9e6b"], [588, 92, "#2ec98f"], [300, 74, "#27b57e"]]) {
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 14, 548);
      ctx.bezierCurveTo(x + i * 14 - 22, 548 - h * 0.4, x + i * 14 + 22, 548 - h * 0.7, x + i * 14 - 8, 548 - h);
      ctx.lineWidth = 11;
      ctx.strokeStyle = c;
      ctx.lineCap = "round";
      ctx.stroke();
    }
  }
  // Distant rock arch.
  ctx.beginPath();
  ctx.ellipse(311, 500, 300, 92, 0, Math.PI, 0);
  ctx.lineWidth = 34;
  ctx.strokeStyle = "rgba(10,70,100,0.55)";
  ctx.stroke();
  ell(ctx, 120, 530, 90, 26, "rgba(255,240,200,0.5)");
  ell(ctx, 500, 540, 110, 24, "rgba(255,240,200,0.45)");
  seg(ctx, 0, 496, 622, 496, "rgba(255,255,255,0.18)", 3);
}

const elements = [
  el("turtle", "turtle", 150, 150, 46, "#4fae62", "#2e7d4f", {}),
  el("octopus", "octopus", 492, 168, 44, "#b388ff", "#e3d4ff", { spots: 4 }),
  el("jelly-a", "jellyfish", 330, 110, 34, "#ff9ec4", "#ffffff", { spots: 3 }),
  el("jelly-b", "jellyfish", 84, 300, 26, "#7fd4ff", "#ffffff", { spots: 2 }),
  el("fish-a", "fish", 250, 210, 30, "#ff9a3d", "#ffd76a", { stripes: 2, stripeColour: "#ffffff" }),
  el("fish-b", "fish", 420, 262, 26, "#4dc9ff", "#bfe6ff", { flip: true, stripes: 1 }),
  el("fish-c", "fish", 120, 392, 24, "#ffd76a", "#ff9a3d", { stripes: 3, stripeColour: "#e2483d" }),
  el("fish-d", "fish", 540, 330, 22, "#7ee2a0", "#ffffff", { flip: true }),
  el("fish-e", "fish", 310, 330, 20, "#ff7ab8", "#ffd7ec", { stripes: 2 }),
  el("fish-f", "fish", 196, 292, 16, "#b388ff", "#ffffff", { flip: true }),
  el("crab", "crab", 452, 452, 38, "#e2483d", "#ffb3a0", {}),
  el("coral-a", "coral", 96, 452, 44, "#ff7a8a", "#ffd7dc", { depth: 3 }),
  el("coral-b", "coral", 560, 462, 40, "#ff9a3d", "#ffe3b3", { depth: 3 }),
  el("coral-c", "coral", 262, 478, 32, "#b388ff", "#e3d4ff", { depth: 2 }),
  el("shell-a", "shell", 356, 492, 30, "#ffb3c8", "#fff1f2", { pearl: true }),
  el("shell-b", "shell", 168, 512, 22, "#ffd9a0", "#fff6e8", {}),
  el("shell-c", "shell", 596, 512, 20, "#c9b8ff", "#f0eaff", {}),
  el("star-a", "starfish", 216, 452, 28, "#ff9a3d", "#fff3c4", { face: true }),
  el("star-b", "starfish", 516, 520, 22, "#ff7ab8", "#ffffff", { rot: 0.5 }),
  el("rock-a", "rock", 40, 508, 34, "#5a7a8a", null, {}),
  el("rock-b", "rock", 408, 524, 28, "#4a6a7a", null, { face: true }),
  el("chest", "chest", 312, 436, 30, "#8a5a2b", "#6b4423", {}),
  el("anchor", "anchor", 66, 168, 26, "#7a8aa8", null, {}),
  el("gem", "gem", 578, 116, 22, "#40e0c8", null, {}),
  el("bubble-a", "bubble", 226, 96, 15, "#ffffff", null, {}),
  el("bubble-b", "bubble", 262, 64, 10, "#ffffff", null, {}),
  el("bubble-c", "bubble", 428, 150, 12, "#ffffff", null, {}),
  el("bubble-d", "bubble", 150, 250, 9, "#ffffff", null, {}),
  el("flower-sea", "flower", 480, 520, 16, "#ff7ab8", "#ffd76a", { petals: 6 }),
  el("mushroom-sea", "mushroom", 24, 420, 18, "#4dc9ff", null, { spots: 3, front: true }),
];

const diffs = [
  diff("the turtle grew a pink bow", 208, 116, 36, { on: "turtle", set: { bow: true } }),
  diff("the orange fish gained a stripe", 250, 210, 42, { on: "fish-a", set: { stripes: 3 } }),
  diff("the octopus got a golden bow", 528, 128, 36, { on: "octopus", set: { bow: true } }),
  diff("the crab put on a sun hat", 452, 414, 40, { on: "crab", set: { hat: "#ffd76a" } }),
  diff("the pink jellyfish sprouted spots", 330, 96, 40, { on: "jelly-a", set: { spots: 6 } }),
  diff("the pearl rolled out of its shell", 356, 488, 36, { on: "shell-a", unset: ["pearl"] }),
  diff("the left coral turned violet", 96, 416, 48, { on: "coral-a", colour: "#9a6bff", colour2: "#d9c8ff" }),
  diff("the treasure chest creaked open", 312, 420, 44, { on: "chest", set: { open: true } }),
  diff("a crowned fish joined the school", 486, 64, 38,
    { show: el("fish-g", "fish", 486, 64, 24, "#ffd76a", "#ff9a3d", { crown: true, flip: true }) }),
  diff("the anchor drifted away", 66, 168, 40, { hide: "anchor" }),
];

export const reefScene = {
  id: "reef", name: "Coral Reef", short: "Reef", seconds: 165,
  backdrop: reefBackdrop, elements, diffs,
};
