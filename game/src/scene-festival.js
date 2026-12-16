// Window 3 — Autumn Festival: amber dusk, lanterns, pumpkins, a
// scarecrow host and twelve differences in the harvest crowd.
import { circ, ell, hill, seg, skyGradient, speckle } from "./paint.js";
import { diff, el } from "./differences.js";

function festivalBackdrop(ctx) {
  skyGradient(ctx, "#7a3d8f", "#ff9a5c");
  circ(ctx, 311, 330, 150, "rgba(255,180,90,0.4)", false);
  hill(ctx, 360, 30, "#8a4b5e", 0.8);
  hill(ctx, 428, 24, "#6e3a4a", 3.1);
  ctx.fillStyle = "#7a4b2e";
  ctx.fillRect(0, 492, 622, 82);
  speckle(ctx, 71, 120, 496, 566, "rgba(255,190,110,0.5)", 3);
  speckle(ctx, 33, 60, 16, 210, "rgba(255,240,210,0.75)", 1.8);
  // Falling leaves frozen mid-air.
  const leafCols = ["#ff9a3d", "#e2483d", "#ffd76a", "#c2503a"];
  let a = 1234;
  const rnd = () => { a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff; return a / 0x7fffffff; };
  for (let i = 0; i < 34; i++) {
    ell(ctx, rnd() * 622, 60 + rnd() * 400, 8, 4.5, leafCols[i % 4], rnd() * 3);
  }
  // Two strings of festival bulbs.
  for (const [y0, sag] of [[64, 58], [132, 46]]) {
    ctx.beginPath();
    ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(311, y0 + sag * 2, 628, y0);
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = "rgba(50,26,40,0.8)";
    ctx.stroke();
    for (let i = 0; i < 13; i++) {
      const t = i / 12;
      const x = t * 622;
      const y = y0 + Math.sin(t * Math.PI) * sag;
      circ(ctx, x, y + 9, 7, leafCols[i % 4]);
      circ(ctx, x - 2, y + 6, 2.4, "#ffffff", false);
    }
  }
  ell(ctx, 311, 524, 260, 30, "rgba(255,200,130,0.35)");
  seg(ctx, 30, 492, 592, 492, "rgba(60,32,20,0.55)", 4);
}

const elements = [
  el("moon", "moon", 552, 78, 34, "#fff3c4", "#8a4b8f", { face: true }),
  el("cloud-a", "cloud", 128, 84, 30, "#ffb3a0", null, {}),
  el("owl", "owl", 96, 216, 30, "#8a5a2b", "#f7e3bd", { scarf: "#e2483d" }),
  el("tree-a", "tree", 64, 356, 54, "#e07a2e", "#ffd76a", { fruit: 6 }),
  el("tree-b", "tree", 566, 348, 50, "#c2503a", "#ffb703", { fruit: 5 }),
  el("pine", "pine", 492, 386, 40, "#3e6b4f", null, { baubles: 5 }),
  el("tent", "tent", 196, 396, 52, "#b8452e", "#5a2e3a", { flag: "#ffd76a", stripes: true }),
  el("scarecrow", "scarecrow", 408, 368, 44, "#4a7ab8", "#ffffff", { patch: "#e2483d" }),
  el("witch", "person", 300, 420, 44, "#5a3d8f", "#ffd76a",
    { hat: "witch", hair: "#e07a2e", skin: "#f2c49b", pants: "#33304d", pose: "hold" }),
  el("kid", "person", 128, 448, 36, "#e2483d", "#ffd76a",
    { hat: "cap", hair: "#241a30", skin: "#8a5a3b", pants: "#3d4a7a", pose: "wave" }),
  el("cat", "cat", 486, 486, 30, "#33304d", "#ffffff", { collar: "#ffd76a" }),
  el("dog", "dog", 66, 492, 30, "#e8c860", "#fff6e8", { collar: "#e2483d", ear: "#b07a3f" }),
  el("pumpkin-a", "pumpkin", 248, 502, 36, "#f07f1e", null, { face: true }),
  el("pumpkin-b", "pumpkin", 356, 516, 26, "#e06a12", null, {}),
  el("pumpkin-c", "pumpkin", 548, 502, 24, "#f49b42", null, { face: true }),
  el("lantern-a", "lantern", 180, 196, 26, "#ff9a3d", "#fff3c4", { glyph: "A" }),
  el("lantern-b", "lantern", 330, 168, 30, "#e2483d", "#ffe9a8", { glyph: "B" }),
  el("lantern-c", "lantern", 470, 200, 24, "#ffb703", "#fff3c4", { glyph: "C" }),
  el("sign", "sign", 311, 268, 38, "#6e3a1e", "#ffd76a", { text: "FEST" }),
  el("kite", "kite", 430, 96, 26, "#4dc9ff", "#ff7ab8", { bows: 4 }),
  el("balloon-a", "balloon", 232, 108, 24, "#7ee2a0", null, {}),
  el("balloon-b", "balloon", 262, 140, 19, "#ff7ab8", null, { face: true }),
  el("gift", "gift", 420, 510, 26, "#7a5fd0", "#ffd76a", { dots: 6 }),
  el("cake", "cake", 150, 540, 26, "#c98a5e", "#fff1d6", { cherries: 2 }),
  el("mushroom-a", "mushroom", 20, 528, 22, "#b8452e", null, { spots: 4, door: true }),
  el("mushroom-b", "mushroom", 596, 542, 17, "#e07a2e", null, { spots: 3 }),
  el("bird", "bird", 520, 262, 16, "#33304d", "#ffd76a", { flip: true }),
  el("flower-a", "flower", 300, 548, 15, "#ffb703", "#8a4b21", { petals: 8 }),
  el("flower-b", "flower", 92, 548, 14, "#ff7ab8", "#fff3c4", { petals: 6, front: true }),
  el("barrel", "barrel", 540, 442, 26, "#a86a2e", null, {}),
];

const diffs = [
  diff("the scarecrow lost its red patch", 388, 396, 36, { on: "scarecrow", unset: ["patch"] }),
  diff("the big pumpkin's grin vanished", 248, 502, 42, { on: "pumpkin-a", unset: ["face"] }),
  diff("the middle lantern changed its letter", 330, 168, 38, { on: "lantern-b", set: { glyph: "Z" } }),
  diff("the owl swapped its scarf for glasses", 96, 216, 40,
    { on: "owl", unset: ["scarf"], set: { glasses: true } }),
  diff("the witch's robe turned green", 300, 432, 42, { on: "witch", colour: "#2e7d4f" }),
  diff("the kite lost a tail bow", 430, 150, 36, { on: "kite", set: { bows: 2 } }),
  diff("the FEST sign flipped to teal", 311, 242, 50, { on: "sign", colour: "#14707a" }),
  diff("the tent flag turned pink", 196, 292, 34, { on: "tent", set: { flag: "#ff4d7e" } }),
  diff("the moon closed its eyes", 552, 78, 42, { on: "moon", unset: ["face"] }),
  diff("a second crow landed by the pine", 452, 300, 32,
    { show: el("bird-b", "bird", 452, 300, 15, "#33304d", "#ff9a3d", {}) }),
  diff("the gift ribbon turned mint", 420, 510, 38, { on: "gift", colour2: "#7ee2c0" }),
  diff("the left tree shed its fruit", 64, 330, 56, { on: "tree-a", set: { fruit: 0 } }),
];

export const festivalScene = {
  id: "festival", name: "Autumn Festival", short: "Festival", seconds: 180,
  backdrop: festivalBackdrop, elements, diffs,
};
