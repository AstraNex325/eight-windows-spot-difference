// Window 1 — Sunrise Bakery: warm peach dawn, a striped awning, the
// baker, his cat, and eight gentle first differences.
import { circ, ell, hill, seg, skyGradient, speckle } from "./paint.js";
import { diff, el } from "./differences.js";

function bakeryBackdrop(ctx) {
  skyGradient(ctx, "#ffd9a0", "#fff3d6");
  circ(ctx, 540, 86, 118, "rgba(255,190,90,0.35)", false);
  hill(ctx, 392, 26, "#f2b880", 1.2);
  hill(ctx, 448, 20, "#d98e5f", 3.4);
  ctx.fillStyle = "#b87a52";
  ctx.fillRect(0, 500, 622, 74);
  ctx.fillStyle = "rgba(255,240,210,0.5)";
  for (let x = 8; x < 622; x += 64) ctx.fillRect(x, 532, 38, 7);
  speckle(ctx, 41, 46, 506, 566, "rgba(120,72,40,0.35)", 2.4);
  // Distant rooftops and chimneys on the horizon.
  for (const [x, w, h, c] of [[18, 92, 96, "#e8a37c"], [452, 110, 118, "#e09a72"], [548, 86, 84, "#eab086"]]) {
    ctx.fillStyle = c;
    ctx.fillRect(x, 448 - h, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 8, 448 - h);
    ctx.lineTo(x + w + 8, 448 - h);
    ctx.lineTo(x + w / 2, 448 - h - 42);
    ctx.closePath();
    ctx.fillStyle = "#b85c3e";
    ctx.fill();
    ctx.fillStyle = "#fff3c4";
    ctx.fillRect(x + 16, 448 - h + 26, 20, 26);
    ctx.fillRect(x + w - 36, 448 - h + 26, 20, 26);
  }
  // Bunting across the shop front.
  const cols = ["#e2483d", "#ffd76a", "#4dc9ff", "#7ee2a0", "#ff7ab8"];
  ctx.beginPath();
  ctx.moveTo(96, 128);
  ctx.quadraticCurveTo(311, 196, 526, 128);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(90,58,26,0.7)";
  ctx.stroke();
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const x = 96 + t * 430;
    const y = 128 + Math.sin(t * Math.PI) * 52;
    ctx.beginPath();
    ctx.moveTo(x - 13, y);
    ctx.lineTo(x + 13, y);
    ctx.lineTo(x, y + 30);
    ctx.closePath();
    ctx.fillStyle = cols[i % cols.length];
    ctx.fill();
  }
  ell(ctx, 311, 512, 238, 26, "rgba(255,225,180,0.55)");
  seg(ctx, 70, 500, 552, 500, "rgba(120,72,40,0.5)", 4);
}

const elements = [
  el("sun", "sun", 538, 84, 40, "#ffd76a", "#ffb703", {}),
  el("cloud-a", "cloud", 150, 74, 34, "#ffffff", null, { face: true }),
  el("cloud-b", "cloud", 352, 56, 26, "#fff6e8", null, {}),
  el("bird-a", "bird", 238, 104, 17, "#4dc9ff", "#ffffff", {}),
  el("bird-b", "bird", 448, 142, 14, "#ff7ab8", "#ffe9f4", { flip: true }),
  el("tree", "tree", 66, 330, 52, "#5da85f", "#e2483d", { fruit: 7 }),
  el("lamp", "lamp", 574, 330, 30, "#ffe9a8", null, {}),
  el("shop", "house", 311, 322, 104, "#fff1d6", "#c2503a",
    { awning: "#e2483d", chimney: true, smoke: true, door: "#8a5a2b", shutters: "#3e8e5a", lit: true }),
  el("sign", "sign", 311, 168, 40, "#8a4b21", "#ffe9a8", { text: "BAKERY" }),
  el("baker", "person", 168, 398, 46, "#ffffff", "#e2483d",
    { hat: "chef", apron: true, pose: "wave", hair: "#3a2a1a", pants: "#5a6a8a" }),
  el("customer", "person", 462, 404, 44, "#7a5fd0", "#ffd76a",
    { hat: "cap", bun: true, hair: "#241a30", skin: "#c98a5e", pants: "#33304d", pose: "hold" }),
  el("cat", "cat", 258, 478, 34, "#f49b42", "#fff1d6", { bow: true, collar: "#e2483d", stripes: true }),
  el("dog", "dog", 520, 482, 32, "#c98a5e", "#fff1d6", { collar: "#4dc9ff", ear: "#8a5a2b" }),
  el("cake", "cake", 356, 452, 34, "#ff9ec4", "#fff1f2", { cherries: 3 }),
  el("bread-a", "bread", 118, 474, 30, "#e0a458", null, { cuts: 3, face: true }),
  el("bread-b", "bread", 420, 500, 24, "#d18f3e", null, { cuts: 2 }),
  el("cup", "cup", 196, 512, 22, "#4dc9ff", "#8a5a2b", { steam: true, heart: true }),
  el("jar", "jar", 396, 368, 24, "#ff7ab8", "#ffffff", { dots: 6, lid: "#e2483d" }),
  el("jar-b", "jar", 226, 372, 21, "#ffb703", "#fff3c4", { dots: 4, lid: "#3e8e5a" }),
  el("bike", "bicycle", 84, 478, 34, "#e2483d", null, { basket: true, front: true }),
  el("flower-a", "flower", 226, 522, 17, "#ff7ab8", "#ffd76a", { petals: 6, face: true }),
  el("flower-b", "flower", 398, 530, 15, "#b388ff", "#fff3c4", { petals: 5 }),
  el("flower-c", "flower", 556, 528, 16, "#ff9a3d", "#fff3c4", { petals: 7 }),
  el("mushroom", "mushroom", 40, 520, 20, "#e2483d", null, { spots: 4 }),
  el("balloon", "balloon", 506, 212, 26, "#ff4d7e", null, { face: true }),
  el("gift", "gift", 300, 522, 24, "#4dc9ff", "#ffd76a", { dots: 5 }),
  el("kite", "kite", 96, 196, 24, "#ffd76a", "#e2483d", { bows: 3, face: true }),
  el("butterfly", "bird", 410, 238, 12, "#b388ff", "#ffd76a", {}),
];

const diffs = [
  diff("the cat lost its pink bow", 256, 440, 34, { on: "cat", unset: ["bow"] }),
  diff("the cake grew two extra cherries", 356, 418, 38, { on: "cake", set: { cherries: 5 } }),
  diff("the BAKERY sign turned teal", 311, 140, 52, { on: "sign", colour: "#14707a" }),
  diff("the sun woke up with a face", 538, 84, 46, { on: "sun", set: { face: true } }),
  diff("the bicycle basket vanished", 128, 458, 36, { on: "bike", unset: ["basket"] }),
  diff("the baker swapped his chef hat for a cap", 168, 322, 42, { on: "baker", set: { hat: "cap" } }),
  diff("the sweet jar got a purple lid", 396, 342, 32, { on: "jar", set: { lid: "#7a5fd0" } }),
  diff("a third bird flew in over the roof", 292, 92, 34,
    { show: el("bird-c", "bird", 292, 92, 15, "#7ee2a0", "#ffffff", {}) }),
];

export const bakeryScene = {
  id: "bakery", name: "Sunrise Bakery", short: "Bakery", seconds: 150,
  backdrop: bakeryBackdrop, elements, diffs,
};
