// Window 4 — Moon Base: starfield, grey regolith, a dome, a rocket,
// two astronauts, one friendly alien and fourteen differences.
import { circ, ell, hill, seg, skyGradient, speckle, star5 } from "./paint.js";
import { diff, el } from "./differences.js";

function moonbaseBackdrop(ctx) {
  skyGradient(ctx, "#0b1030", "#232a5e");
  speckle(ctx, 201, 170, 8, 380, "rgba(255,255,255,0.9)", 1.9);
  speckle(ctx, 77, 60, 8, 300, "rgba(160,200,255,0.8)", 1.4);
  for (const [x, y, r] of [[70, 60, 9], [210, 44, 7], [430, 66, 8], [580, 150, 7], [150, 150, 6]]) {
    star5(ctx, x, y, r, "#fff3c4");
  }
  hill(ctx, 402, 26, "#6a7296", 1.6);
  hill(ctx, 458, 20, "#565e82", 4.2);
  ctx.fillStyle = "#454d70";
  ctx.fillRect(0, 500, 622, 74);
  // Craters with lit rims.
  for (const [x, y, rx] of [[110, 532, 62], [330, 548, 84], [530, 526, 54], [220, 500, 38], [452, 492, 30]]) {
    ell(ctx, x, y, rx, rx * 0.26, "#39405e");
    ctx.beginPath();
    ctx.ellipse(x, y - 3, rx, rx * 0.26, 0, Math.PI * 1.05, Math.PI * 1.95);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(210,220,255,0.55)";
    ctx.stroke();
  }
  speckle(ctx, 99, 80, 470, 566, "rgba(210,220,255,0.35)", 2.2);
  ell(ctx, 311, 486, 270, 30, "rgba(190,205,255,0.16)");
  seg(ctx, 20, 500, 602, 500, "rgba(210,220,255,0.35)", 3);
}

const elements = [
  el("earth", "planet", 512, 92, 42, "#3d8fe0", "#7ee2a0", { face: true }),
  el("saturn", "planet", 120, 84, 30, "#e8b86a", "#ffd76a", { ring: true }),
  el("moonlet", "moon", 316, 66, 24, "#e8ecf7", "#232a5e", {}),
  el("dome", "dome", 196, 372, 78, "#cfe6ff", null, { antenna: true, door: "#ffd76a" }),
  el("rocket", "rocket", 486, 330, 52, "#f4f6ff", "#e2483d", { face: true }),
  el("astro-a", "person", 330, 430, 44, "#f4f6ff", "#e2483d",
    { hat: "helmet", hair: "#5a3a1a", pants: "#cfd8ec", pose: "wave", buttons: 3 }),
  el("astro-b", "person", 96, 452, 40, "#ffe9a8", "#4dc9ff",
    { hat: "helmet", hair: "#241a30", skin: "#8a5a3b", pants: "#cfd8ec", pose: "hold", buttons: 2 }),
  el("alien", "alien", 404, 462, 38, "#7ee2a0", "#7a5fd0", { wave: true, tip: "#ffd76a" }),
  el("telescope", "telescope", 580, 452, 34, "#7a5fd0", "#ffd76a", {}),
  el("flag", "flag", 262, 452, 30, "#4dc9ff", "#ffffff", { star: true }),
  el("sign", "sign", 150, 262, 34, "#27355e", "#7fd4ff", { text: "MOON" }),
  el("lamp-a", "lamp", 36, 396, 26, "#ffe9a8", null, { face: true }),
  el("lamp-b", "lamp", 596, 330, 24, "#ffe9a8", null, {}),
  el("rock-a", "rock", 52, 512, 32, "#7a82a8", null, {}),
  el("rock-b", "rock", 556, 522, 28, "#6a7296", null, { face: true }),
  el("rock-c", "rock", 300, 530, 22, "#828ab2", null, {}),
  el("gem-a", "gem", 212, 516, 20, "#40e0c8", null, {}),
  el("gem-b", "gem", 452, 534, 16, "#ff7ab8", null, {}),
  el("cat", "cat", 368, 522, 26, "#f49b42", "#fff1d6", { collar: "#4dc9ff" }),
  el("gift", "gift", 130, 532, 22, "#e2483d", "#ffd76a", { dots: 4 }),
  el("balloon", "balloon", 408, 196, 24, "#ff7ab8", null, { face: true }),
  el("kite", "kite", 238, 150, 22, "#ffd76a", "#4dc9ff", { bows: 3 }),
  el("owl", "owl", 58, 252, 24, "#8d99c9", "#e8ecf7", {}),
  el("cup", "cup", 512, 540, 18, "#4dc9ff", "#8a5a2b", { steam: true }),
  el("star-prop", "starfish", 196, 150, 18, "#ffd76a", "#ffffff", { face: true }),
  el("mushroom", "mushroom", 592, 548, 16, "#7a5fd0", null, { spots: 3, front: true }),
  el("flower", "flower", 262, 548, 14, "#ff9ec4", "#ffd76a", { petals: 6 }),
  el("barrel", "barrel", 420, 352, 24, "#8d99c9", null, {}),
];

const diffs = [
  diff("Earth lost its smile", 512, 92, 50, { on: "earth", unset: ["face"] }),
  diff("Saturn's ring vanished", 120, 84, 56, { on: "saturn", unset: ["ring"] }),
  diff("the dome antenna light went out", 196, 228, 36, { on: "dome", unset: ["antenna"] }),
  diff("the rocket lit its flame", 486, 452, 44, { on: "rocket", set: { flame: true } }),
  diff("the waving astronaut lost a button", 330, 442, 40, { on: "astro-a", set: { buttons: 2 } }),
  diff("the alien's antenna tips turned pink", 404, 386, 40, { on: "alien", set: { tip: "#ff4d7e" } }),
  diff("the flag flipped to the other side", 290, 420, 40, { on: "flag", set: { flip: true } }),
  diff("the MOON sign renamed the base", 150, 238, 48, { on: "sign", set: { text: "MARS" } }),
  diff("the telescope turned teal", 580, 438, 46, { on: "telescope", colour: "#14707a" }),
  diff("a second cat stowed away", 470, 500, 34,
    { show: el("cat-b", "cat", 470, 500, 24, "#8d99c9", "#ffffff", { bow: true }) }),
  diff("the pink balloon drifted off", 408, 196, 40, { hide: "balloon" }),
  diff("the moon rock grew a face", 52, 512, 40, { on: "rock-a", set: { face: true } }),
  diff("the gift box turned mint", 130, 532, 36, { on: "gift", colour: "#2ec98f" }),
  diff("the kite gained a tail bow", 238, 196, 34, { on: "kite", set: { bows: 5 } }),
];

export const moonbaseScene = {
  id: "moonbase", name: "Moon Base", short: "Moon", seconds: 195,
  backdrop: moonbaseBackdrop, elements, diffs,
};
