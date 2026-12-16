// Window 7 — Rainy Neon City Street: wet pavement, glowing signs, a
// taxi, umbrellas and eighteen differences in the reflections.
import { circ, ell, seg, skyGradient, speckle } from "./paint.js";
import { diff, el } from "./differences.js";

function neonBackdrop(ctx) {
  skyGradient(ctx, "#141a3d", "#2a2a5e");
  speckle(ctx, 111, 60, 10, 220, "rgba(200,220,255,0.7)", 1.6);
  circ(ctx, 556, 64, 52, "rgba(230,240,255,0.25)", false);
  // Far skyline silhouette with pinprick windows.
  let a = 987;
  const rnd = () => { a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff; return a / 0x7fffffff; };
  for (let x = -10; x < 622; x += 58) {
    const h = 190 + rnd() * 190;
    ctx.fillStyle = "#1c2247";
    ctx.fillRect(x, 470 - h, 52, h);
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = rnd() > 0.45 ? "rgba(255,233,168,0.9)" : "rgba(90,110,170,0.8)";
      ctx.fillRect(x + 7 + rnd() * 36, 470 - h + 12 + rnd() * (h - 30), 6, 8);
    }
  }
  // Wet street: dark asphalt, lane paint, neon reflections.
  ctx.fillStyle = "#232038";
  ctx.fillRect(0, 470, 622, 104);
  ctx.fillStyle = "rgba(255,240,200,0.75)";
  for (let x = 6; x < 622; x += 72) ctx.fillRect(x, 518, 42, 7);
  const refl = ["rgba(255,77,126,0.4)", "rgba(77,201,255,0.4)", "rgba(255,215,106,0.4)", "rgba(126,226,192,0.38)"];
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = refl[i % refl.length];
    ctx.fillRect(rnd() * 600, 478 + rnd() * 84, 14 + rnd() * 46, 4);
  }
  // Rain streaks over everything distant.
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(170,215,255,0.4)";
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 622;
    const y = rnd() * 500;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + 22);
    ctx.stroke();
  }
  seg(ctx, 0, 470, 622, 470, "rgba(200,220,255,0.5)", 3);
  ell(ctx, 150, 540, 90, 15, "rgba(120,190,255,0.28)");
  ell(ctx, 470, 552, 110, 16, "rgba(255,140,190,0.22)");
}

const elements = [
  el("tower-a", "building", 96, 268, 52, "#2e3560", null,
    { h: 6.4, cols: 3, rows: 7, lit: [0, 2, 4, 7, 10, 13, 16, 19], roofSign: "#ff4d7e", text: "HOTEL", antenna: true }),
  el("tower-b", "building", 516, 282, 48, "#3a2e5e", null,
    { h: 5.8, cols: 3, rows: 6, lit: [1, 3, 6, 9, 12, 15], roofSign: "#4dc9ff", text: "CAFE" }),
  el("tower-c", "building", 308, 240, 44, "#27355e", null,
    { h: 5.0, cols: 3, rows: 5, lit: [0, 5, 7, 11, 14], antenna: true }),
  el("neon-ramen", "neon", 196, 330, 34, "#ff4d7e", "#ffd76a", { text: "RAMEN", arrow: true }),
  el("neon-bar", "neon", 428, 284, 30, "#40e0c8", "#ff7ab8", { text: "BAR 24H" }),
  el("neon-open", "neon", 308, 374, 26, "#ffd76a", "#ff4d7e", { text: "OPEN" }),
  el("walker", "person", 176, 452, 44, "#e2483d", "#ffd76a",
    { hair: "#241a30", bun: true, skin: "#f2c49b", pants: "#27355e", pose: "hold" }),
  el("umbrella-a", "umbrella", 176, 356, 40, "#ff4d7e", "#ffffff", { drops: 5 }),
  el("walker-b", "person", 448, 462, 42, "#14707a", "#ffd76a",
    { hat: "cap", hair: "#3a2a1a", skin: "#8a5a3b", pants: "#33304d", pose: "wave" }),
  el("umbrella-b", "umbrella", 448, 368, 36, "#4dc9ff", "#ffffff", { drops: 4 }),
  el("taxi", "car", 300, 498, 40, "#ffb703", null, { taxi: true, driver: true }),
  el("car-b", "car", 96, 530, 28, "#7a5fd0", null, { flip: true }),
  el("bike", "bicycle", 540, 500, 32, "#40e0c8", null, { basket: true }),
  el("lamp-a", "lamp", 250, 400, 28, "#ffe9a8", null, { face: true }),
  el("lamp-b", "lamp", 382, 408, 26, "#ffe9a8", null, {}),
  el("cat", "cat", 226, 534, 26, "#33304d", "#ffffff", { collar: "#ff4d7e", bow: true }),
  el("dog", "dog", 492, 540, 26, "#e8c860", "#fff6e8", { collar: "#4dc9ff", ear: "#b07a3f" }),
  el("sign", "sign", 52, 452, 30, "#27355e", "#7fd4ff", { text: "BUS" }),
  el("cup", "cup", 404, 544, 18, "#ff7ab8", "#8a5a2b", { steam: true, heart: true }),
  el("balloon", "balloon", 366, 150, 24, "#ffd76a", null, { face: true }),
  el("bird", "bird", 210, 130, 15, "#8d99c9", "#ffffff", {}),
  el("cloud", "cloud", 470, 70, 32, "#3a4470", null, { rain: true, face: true }),
  el("flower", "flower", 590, 552, 15, "#ff7ab8", "#ffd76a", { petals: 6 }),
  el("gift", "gift", 140, 548, 20, "#ff4d7e", "#ffffff", { dots: 4 }),
  el("mushroom", "mushroom", 24, 548, 16, "#7a5fd0", null, { spots: 3, front: true }),
  el("lantern", "lantern", 150, 210, 22, "#ff9a3d", "#fff3c4", { glyph: "N" }),
];

const diffs = [
  diff("the HOTEL sign turned cyan", 96, 74, 54, { on: "tower-a", set: { roofSign: "#40e0c8" } }),
  diff("three more hotel windows lit up", 96, 268, 58,
    { on: "tower-a", set: { lit: [0, 1, 2, 4, 7, 9, 10, 13, 16, 18, 19] } }),
  diff("the CAFE sign renamed itself TEA", 516, 112, 52, { on: "tower-b", set: { text: "TEA" } }),
  diff("the RAMEN arrow vanished", 238, 376, 36, { on: "neon-ramen", unset: ["arrow"] }),
  diff("the BAR sign now closes at 9", 428, 284, 52, { on: "neon-bar", set: { text: "BAR 9H" } }),
  diff("the OPEN sign turned pink", 308, 374, 48, { on: "neon-open", colour: "#ff4d7e" }),
  diff("her umbrella turned violet", 176, 340, 56, { on: "umbrella-a", colour: "#7a5fd0" }),
  diff("his umbrella lost its drips", 448, 352, 52, { on: "umbrella-b", unset: ["drops"] }),
  diff("the taxi sign came off the roof", 300, 448, 44, { on: "taxi", unset: ["taxi"] }),
  diff("the taxi driver vanished", 292, 472, 38, { on: "taxi", unset: ["driver"] }),
  diff("the purple car turned mint", 96, 530, 52, { on: "car-b", colour: "#2ec98f" }),
  diff("the bicycle basket emptied away", 582, 482, 36, { on: "bike", unset: ["basket"] }),
  diff("the street lamp lost its face", 250, 356, 38, { on: "lamp-a", unset: ["face"] }),
  diff("the BUS sign now says TAXI", 52, 428, 46, { on: "sign", set: { text: "TAXI" } }),
  diff("the cat lost its bow", 226, 502, 34, { on: "cat", unset: ["bow"] }),
  diff("the rain cloud stopped raining", 470, 70, 48, { on: "cloud", unset: ["rain"] }),
  diff("a second pigeon landed on the wire", 262, 104, 34,
    { show: el("bird-b", "bird", 262, 104, 14, "#b8c4e8", "#ffffff", { flip: true }) }),
  diff("the lantern letter changed", 150, 210, 36, { on: "lantern", set: { glyph: "S" } }),
];

export const neoncityScene = {
  id: "neoncity", name: "Rainy Neon City Street", short: "Neon City", seconds: 240,
  backdrop: neonBackdrop, elements, diffs,
};
