// Window 5 — Snowy Ski Lodge: pale alpine light, a smoking chimney,
// penguins on holiday and fifteen differences in the snow.
import { circ, ell, hill, poly, seg, skyGradient, speckle } from "./paint.js";
import { diff, el } from "./differences.js";

function skilodgeBackdrop(ctx) {
  skyGradient(ctx, "#a8d4f0", "#eaf6ff");
  // Alpine peaks with snow caps.
  for (const [x, w, h, c] of [[-30, 300, 300, "#7a9cc4"], [170, 340, 360, "#6a8cb8"], [400, 320, 310, "#7a9cc4"]]) {
    poly(ctx, [[x, 430], [x + w, 430], [x + w / 2, 430 - h]], c, false);
    poly(ctx, [[x + w / 2 - 52, 430 - h + 78], [x + w / 2 + 52, 430 - h + 78], [x + w / 2, 430 - h]], "#ffffff", false);
  }
  hill(ctx, 436, 22, "#eef7ff", 0.9);
  hill(ctx, 488, 16, "#ffffff", 3.3);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 516, 622, 58);
  speckle(ctx, 61, 90, 470, 566, "rgba(150,190,230,0.55)", 2.6);
  speckle(ctx, 43, 130, 10, 430, "rgba(255,255,255,0.95)", 2.6);
  // Ski tracks curving down the slope.
  ctx.beginPath();
  ctx.moveTo(70, 452);
  ctx.bezierCurveTo(200, 486, 330, 470, 470, 522);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(140,180,220,0.7)";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(70, 464);
  ctx.bezierCurveTo(200, 498, 330, 482, 470, 534);
  ctx.stroke();
  ell(ctx, 311, 540, 280, 26, "rgba(190,220,250,0.5)");
  seg(ctx, 16, 516, 606, 516, "rgba(140,180,220,0.6)", 3);
  circ(ctx, 84, 70, 66, "rgba(255,240,190,0.55)", false);
}

const elements = [
  el("sun", "sun", 84, 72, 34, "#ffd76a", "#ffb703", { face: true }),
  el("cloud-a", "cloud", 300, 64, 30, "#ffffff", null, { face: true }),
  el("cloud-b", "cloud", 520, 92, 26, "#f4faff", null, {}),
  el("lodge", "house", 218, 348, 92, "#a86a2e", "#7a4b21",
    { snowRoof: true, chimney: true, smoke: true, door: "#5a3a1a", wreath: true, lit: true, shutters: "#2e7d4f" }),
  el("sign", "sign", 218, 214, 36, "#5a3a1a", "#ffe9a8", { text: "SKI" }),
  el("pine-a", "pine", 56, 356, 48, "#2e6b4f", null, { snow: true }),
  el("pine-b", "pine", 560, 340, 52, "#2e6b4f", null, { snow: true, baubles: 6, star: true }),
  el("pine-c", "pine", 452, 396, 38, "#35785a", null, { snow: true }),
  el("pine-d", "pine", 128, 428, 34, "#2e6b4f", null, { snow: true }),
  el("snowman", "snowman", 352, 420, 42, "#e2483d", null, { hat: true, scarf: "#e2483d", buttons: 3 }),
  el("skier", "person", 492, 452, 42, "#e2483d", "#4dc9ff",
    { hat: "beanie", scarf: "#ffd76a", hair: "#241a30", skin: "#f2c49b", pants: "#27355e", pose: "wave" }),
  el("kid", "person", 300, 476, 34, "#4dc9ff", "#ff7ab8",
    { hat: "beanie", scarf: "#ff7ab8", hair: "#5a3a1a", skin: "#c98a5e", pants: "#5a3d8f" }),
  el("penguin-a", "penguin", 150, 486, 34, "#27355e", null, { scarf: "#e2483d" }),
  el("penguin-b", "penguin", 540, 496, 28, "#33304d", null, { bowtie: true }),
  el("dog", "dog", 420, 512, 28, "#ffffff", "#dbe9f7", { collar: "#e2483d", ear: "#8d99c9", spot: "#8d99c9" }),
  el("cat", "cat", 64, 506, 26, "#f49b42", "#ffffff", { collar: "#4dc9ff", stripes: true }),
  el("skilift", "skilift", 470, 196, 40, "#e2483d", null, {}),
  el("skis", "ski", 352, 536, 30, "#4dc9ff", null, {}),
  el("lamp", "lamp", 596, 436, 26, "#ffe9a8", null, {}),
  el("cup", "cup", 262, 534, 20, "#e2483d", "#8a5a2b", { steam: true, face: true }),
  el("gift", "gift", 180, 540, 22, "#2ec98f", "#e2483d", { dots: 5 }),
  el("flake-a", "snowflake", 180, 120, 20, "#ffffff", null, {}),
  el("flake-b", "snowflake", 392, 140, 16, "#ffffff", null, { rot: 0.4 }),
  el("flake-c", "snowflake", 586, 190, 18, "#ffffff", null, { rot: 0.2 }),
  el("flake-d", "snowflake", 96, 196, 14, "#ffffff", null, { rot: 0.7 }),
  el("rock", "rock", 24, 552, 24, "#a8b8cc", null, { snow: true }),
  el("bird", "bird", 356, 92, 15, "#e2483d", "#ffffff", {}),
  el("tent", "tent", 580, 540, 26, "#4dc9ff", "#27355e", { flag: "#e2483d", front: true }),
];

const diffs = [
  diff("the snowman's scarf turned teal", 352, 412, 42, { on: "snowman", set: { scarf: "#14707a" } }),
  diff("the snowman lost a coal button", 352, 452, 36, { on: "snowman", set: { buttons: 2 } }),
  diff("the lodge wreath fell off the door", 218, 404, 38, { on: "lodge", unset: ["wreath"] }),
  diff("the chimney stopped smoking", 300, 220, 40, { on: "lodge", unset: ["smoke"] }),
  diff("the big pine lost its star", 560, 240, 40, { on: "pine-b", unset: ["star"] }),
  diff("the penguin swapped scarf for a bowtie", 150, 476, 40,
    { on: "penguin-a", unset: ["scarf"], set: { bowtie: true } }),
  diff("the skier's scarf turned pink", 492, 436, 40, { on: "skier", set: { scarf: "#ff4d7e" } }),
  diff("the gondola turned green", 470, 196, 52, { on: "skilift", colour: "#2ec98f" }),
  diff("the SKI sign now says SNOW", 218, 190, 48, { on: "sign", set: { text: "SNOW" } }),
  diff("the sun went behind a cloud", 84, 72, 44, { hide: "sun" }),
  diff("a third penguin waddled in", 438, 478, 36,
    { show: el("penguin-c", "penguin", 438, 478, 24, "#27355e", null, { scarf: "#ffd76a" }) }),
  diff("the cocoa mug lost its face", 262, 534, 32, { on: "cup", unset: ["face"] }),
  diff("the gift ribbon turned gold", 180, 540, 34, { on: "gift", colour2: "#ffd76a" }),
  diff("the left pine shed its snow", 56, 330, 54, { on: "pine-a", unset: ["snow"] }),
  diff("the red bird flew away", 356, 92, 34, { hide: "bird" }),
];

export const skilodgeScene = {
  id: "skilodge", name: "Snowy Ski Lodge", short: "Ski Lodge", seconds: 210,
  backdrop: skilodgeBackdrop, elements, diffs,
};
