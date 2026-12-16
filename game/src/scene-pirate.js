// Window 6 — Pirate Cove at Dusk: a tall ship, buried treasure, one
// very proud captain and sixteen differences in the golden light.
import { circ, ell, hill, seg, skyGradient, speckle } from "./paint.js";
import { diff, el } from "./differences.js";

function pirateBackdrop(ctx) {
  skyGradient(ctx, "#5a3d8f", "#ff9a5c");
  circ(ctx, 311, 356, 120, "rgba(255,190,90,0.55)", false);
  circ(ctx, 311, 356, 74, "#ffb703", false);
  // Sea with a glitter path under the sun.
  ctx.fillStyle = "#1e6b8f";
  ctx.fillRect(0, 386, 622, 116);
  for (let i = 0; i < 26; i++) {
    const y = 396 + i * 4;
    const w = 30 + (i % 5) * 16;
    ctx.fillStyle = "rgba(255,214,106,0.65)";
    ctx.fillRect(311 - w / 2 + ((i * 37) % 41 - 20), y, w, 3);
  }
  speckle(ctx, 87, 70, 392, 496, "rgba(210,245,255,0.5)", 2.4);
  for (let x = 10; x < 622; x += 46) {
    ctx.beginPath();
    ctx.arc(x, 404 + (x % 3) * 26, 16, Math.PI * 1.08, Math.PI * 1.92);
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = "rgba(230,250,255,0.75)";
    ctx.stroke();
  }
  hill(ctx, 486, 18, "#f2d49b", 1.1);
  ctx.fillStyle = "#e8c88a";
  ctx.fillRect(0, 512, 622, 62);
  speckle(ctx, 53, 90, 512, 566, "rgba(170,120,60,0.45)", 2.6);
  ell(ctx, 311, 534, 280, 26, "rgba(255,240,200,0.5)");
  speckle(ctx, 29, 70, 14, 200, "rgba(255,240,210,0.8)", 1.7);
  seg(ctx, 0, 386, 622, 386, "rgba(255,230,190,0.8)", 3);
}

const elements = [
  el("boat", "boat", 250, 330, 62, "#8a5a2b", "#fff8ec", { portholes: 4, flag: "#2b2135", sail2: "#ffd76a" }),
  el("palm-a", "palm", 66, 380, 52, "#2e9e6b", null, { coconuts: 3 }),
  el("palm-b", "palm", 552, 392, 46, "#27b57e", null, { coconuts: 2 }),
  el("captain", "person", 420, 440, 46, "#b8452e", "#ffd76a",
    { hat: "pirate", beard: "#33304d", patch: true, belt: true, hair: "#241a30", pants: "#5a3a1a", pose: "wave" }),
  el("mate", "person", 516, 462, 40, "#14707a", "#ffd76a",
    { hat: "cap", hair: "#e07a2e", skin: "#8a5a3b", pants: "#33304d", pose: "hold" }),
  el("parrot", "parrot", 356, 352, 30, "#e2483d", "#2e9e6b", {}),
  el("chest", "chest", 150, 486, 40, "#8a5a2b", "#6b4423", { open: true }),
  el("barrel-a", "barrel", 262, 486, 30, "#a86a2e", null, { face: true }),
  el("barrel-b", "barrel", 322, 500, 24, "#96602a", null, {}),
  el("anchor", "anchor", 66, 500, 30, "#5a6a8a", null, {}),
  el("flag", "flag", 586, 470, 32, "#2b2135", "#ffffff", { skull: true }),
  el("sign", "sign", 112, 286, 34, "#6e3a1e", "#ffe9a8", { text: "COVE" }),
  el("crab", "crab", 468, 522, 30, "#e2483d", "#ffb3a0", { hat: "#ffd76a" }),
  el("cat", "cat", 214, 532, 26, "#33304d", "#ffffff", { collar: "#e2483d", bow: true }),
  el("dog", "dog", 584, 534, 26, "#c98a5e", "#fff1d6", { collar: "#14707a", ear: "#8a5a2b" }),
  el("shell-a", "shell", 368, 532, 24, "#ffb3c8", "#fff1f2", { pearl: true }),
  el("star-a", "starfish", 96, 548, 22, "#ff9a3d", "#fff3c4", { face: true }),
  el("gem", "gem", 180, 430, 20, "#40e0c8", null, {}),
  el("lantern", "lantern", 478, 240, 26, "#ffb703", "#fff3c4", { glyph: "X" }),
  el("jar", "jar", 540, 320, 22, "#7ee2a0", "#ffffff", { dots: 4, lid: "#8a5a2b" }),
  el("bird-a", "bird", 120, 120, 17, "#ffffff", "#ffd76a", {}),
  el("bird-b", "bird", 196, 88, 14, "#ffe9f4", "#ff9ec4", { flip: true }),
  el("cloud-a", "cloud", 452, 84, 30, "#ffb3a0", null, { face: true }),
  el("cloud-b", "cloud", 84, 196, 24, "#ffcfb3", null, {}),
  el("kite", "kite", 470, 128, 28, "#40e0c8", "#ffd76a", { bows: 3, face: true }),
  el("flower", "flower", 300, 548, 15, "#ff7ab8", "#ffd76a", { petals: 6 }),
  el("mushroom", "mushroom", 20, 470, 18, "#e2483d", null, { spots: 3 }),
  el("cup", "cup", 410, 540, 18, "#ffd76a", "#8a5a2b", { steam: true, front: true }),
];

const diffs = [
  diff("a skull appeared on the big sail", 282, 282, 48, { on: "boat", set: { skull: true } }),
  diff("the ship lost a porthole", 250, 368, 52, { on: "boat", set: { portholes: 3 } }),
  diff("the left palm dropped a coconut", 108, 306, 44, { on: "palm-a", set: { coconuts: 2 } }),
  diff("the captain lost his eye patch", 432, 398, 40, { on: "captain", unset: ["patch"] }),
  diff("the parrot turned blue", 356, 352, 44, { on: "parrot", colour: "#4dc9ff" }),
  diff("the treasure chest slammed shut", 150, 462, 52, { on: "chest", unset: ["open"] }),
  diff("the barrel lost its grin", 262, 486, 42, { on: "barrel-a", unset: ["face"] }),
  diff("the anchor rusted teal", 66, 500, 44, { on: "anchor", colour: "#14707a" }),
  diff("the skull flag flipped sides", 586, 432, 46, { on: "flag", set: { flip: true } }),
  diff("the COVE sign now says GOLD", 112, 262, 48, { on: "sign", set: { text: "GOLD" } }),
  diff("the crab lost its sun hat", 468, 490, 40, { on: "crab", unset: ["hat"] }),
  diff("the ship's cat lost its bow", 214, 500, 36, { on: "cat", unset: ["bow"] }),
  diff("the pearl vanished from the shell", 368, 528, 34, { on: "shell-a", unset: ["pearl"] }),
  diff("the lantern letter changed", 478, 240, 38, { on: "lantern", set: { glyph: "O" } }),
  diff("a third gull joined the sky", 300, 120, 34,
    { show: el("bird-c", "bird", 300, 120, 15, "#ffffff", "#4dc9ff", {}) }),
  diff("the cove kite lost a tail bow", 470, 176, 36, { on: "kite", set: { bows: 1 } }),
];

export const pirateScene = {
  id: "pirate", name: "Pirate Cove at Dusk", short: "Pirate", seconds: 225,
  backdrop: pirateBackdrop, elements, diffs,
};
