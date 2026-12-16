// Window 8 — Enchanted Library: the finale. Bookshelf walls, candle
// glow, a wise owl, a witch librarian and twenty differences.
import { circ, ell, rr, seg, skyGradient, speckle, star5 } from "./paint.js";
import { diff, el } from "./differences.js";

function libraryBackdrop(ctx) {
  skyGradient(ctx, "#2a1a4d", "#4a2a6b");
  speckle(ctx, 131, 90, 12, 300, "rgba(255,233,168,0.55)", 1.8);
  // Bookshelf walls left and right, rows of coloured spines.
  const spineCols = ["#b8452e", "#2e7d6b", "#c9973f", "#5a3d8f", "#14707a", "#8a4b21", "#7a2e4d"];
  let a = 4242;
  const rnd = () => { a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff; return a / 0x7fffffff; };
  for (const shelfX of [0, 492]) {
    ctx.fillStyle = "#3a2415";
    ctx.fillRect(shelfX, 30, 130, 470);
    for (let row = 0; row < 6; row++) {
      const y = 52 + row * 76;
      let x = shelfX + 8;
      while (x < shelfX + 112) {
        const w = 11 + rnd() * 9;
        const h = 48 + rnd() * 14;
        ctx.fillStyle = spineCols[Math.floor(rnd() * spineCols.length)];
        ctx.fillRect(x, y + 62 - h, w, h);
        ctx.fillStyle = "rgba(255,233,168,0.8)";
        ctx.fillRect(x + 2, y + 62 - h + 7, w - 4, 3);
        x += w + 2.5;
      }
      ctx.fillStyle = "#5a3a1e";
      ctx.fillRect(shelfX + 4, y + 62, 122, 8);
    }
  }
  // Arched moon window in the middle wall.
  ctx.beginPath();
  ctx.moveTo(238, 300);
  ctx.lineTo(238, 150);
  ctx.arc(311, 150, 73, Math.PI, 0);
  ctx.lineTo(384, 300);
  ctx.closePath();
  ctx.fillStyle = "#1d2a52";
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#c9973f";
  ctx.stroke();
  circ(ctx, 348, 128, 26, "#fff3c4", false);
  circ(ctx, 360, 120, 22, "#1d2a52", false);
  for (const [x, y, r] of [[272, 118, 8], [300, 196, 6], [356, 228, 7], [266, 256, 5]]) {
    star5(ctx, x, y, r, "#fff3c4");
  }
  seg(ctx, 311, 80, 311, 300, "#c9973f", 6);
  seg(ctx, 238, 196, 384, 196, "#c9973f", 6);
  // Floor boards and a round rug.
  ctx.fillStyle = "#4a2e1a";
  ctx.fillRect(0, 500, 622, 74);
  for (let x = 0; x < 622; x += 52) seg(ctx, x, 500, x - 18, 574, "rgba(30,18,8,0.6)", 3);
  ell(ctx, 311, 538, 210, 30, "#7a2e4d");
  ell(ctx, 311, 538, 168, 22, "#8f3a5e");
  ell(ctx, 311, 538, 120, 15, "#c9973f");
  // Hanging star garland.
  ctx.beginPath();
  ctx.moveTo(130, 44);
  ctx.quadraticCurveTo(311, 118, 492, 44);
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = "rgba(255,215,106,0.75)";
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    star5(ctx, 130 + t * 362, 44 + Math.sin(t * Math.PI) * 62 + 12, 11, i % 2 ? "#ffd76a" : "#ff9ec4");
  }
  rr(ctx, 196, 470, 230, 16, 7);
  ctx.fillStyle = "#5a3a1e";
  ctx.fill();
}

const elements = [
  el("owl", "owl", 311, 356, 42, "#8a5a2b", "#f7e3bd", { glasses: true, scarf: "#7a2e4d" }),
  el("witch", "person", 178, 428, 46, "#5a3d8f", "#ffd76a",
    { hat: "witch", hair: "#e8e0f0", skin: "#f2c49b", pants: "#33304d", pose: "hold", glasses: true }),
  el("apprentice", "person", 452, 438, 42, "#2e7d6b", "#ffd76a",
    { hat: "cap", hair: "#241a30", skin: "#8a5a3b", pants: "#4a2e1a", pose: "wave" }),
  el("cat", "cat", 258, 512, 32, "#33304d", "#ffffff", { bow: true, collar: "#ffd76a" }),
  el("book-a", "book", 150, 300, 34, "#b8452e", "#ffd76a", { glyph: "A" }),
  el("book-b", "book", 470, 296, 34, "#14707a", "#ffd76a", { glyph: "B" }),
  el("book-c", "book", 210, 196, 28, "#5a3d8f", "#ff9ec4", { glyph: "C" }),
  el("book-d", "book", 416, 192, 28, "#2e7d4f", "#ffd76a", { glyph: "D" }),
  el("book-e", "book", 356, 500, 26, "#8a4b21", "#ffd76a", { face: true }),
  el("candle-a", "candle", 224, 392, 26, "#fff1d6", null, { face: true }),
  el("candle-b", "candle", 398, 392, 26, "#ffe3ec", null, {}),
  el("candle-c", "candle", 311, 452, 20, "#e3f2ff", null, {}),
  el("globe", "globe", 520, 440, 36, "#3d8fe0", "#3fae6a", {}),
  el("teapot", "teapot", 116, 470, 30, "#ff7ab8", "#ffd76a", { dots: 6, steam: true, face: true }),
  el("cup", "cup", 496, 532, 20, "#ffd76a", "#8a5a2b", { steam: true, heart: true }),
  el("clock", "clock", 311, 120, 30, "#8a5a2b", null, { hour: 10, minute: 10, bells: true }),
  el("mushroom-a", "mushroom", 66, 512, 26, "#b8452e", null, { spots: 4, door: true, face: true }),
  el("mushroom-b", "mushroom", 562, 522, 20, "#7a5fd0", null, { spots: 3 }),
  el("lantern", "lantern", 196, 118, 24, "#ff9a3d", "#fff3c4", { glyph: "L" }),
  el("gem-a", "gem", 428, 118, 20, "#40e0c8", null, {}),
  el("gem-b", "gem", 160, 548, 16, "#ff7ab8", null, {}),
  el("gift", "gift", 420, 540, 24, "#7a2e4d", "#ffd76a", { dots: 6 }),
  el("cauldron", "cauldron", 86, 400, 34, "#33304d", "#7ee2a0", { bubbles: 4, face: true }),
  el("broom", "broom", 548, 356, 34, "#e8c860", null, {}),
  el("witchhat", "witchhat", 540, 250, 30, "#3b2d63", "#ffd76a", {}),
  el("telescope", "telescope", 92, 252, 30, "#c9973f", "#7a2e4d", {}),
  el("sign", "sign", 311, 284, 32, "#3a2415", "#ffd76a", { text: "SPELLS" }),
  el("balloon", "balloon", 256, 66, 19, "#b388ff", null, { face: true }),
  el("bird", "bird", 404, 238, 15, "#ffd76a", "#ffffff", { flip: true }),
  el("flower", "flower", 300, 552, 14, "#ff9ec4", "#ffd76a", { petals: 6, front: true }),
];

const diffs = [
  diff("the owl lost its golden glasses", 311, 332, 44, { on: "owl", unset: ["glasses"] }),
  diff("the owl's scarf turned teal", 311, 384, 40, { on: "owl", set: { scarf: "#14707a" } }),
  diff("the witch swapped her hat for a cap", 178, 348, 44, { on: "witch", set: { hat: "cap" } }),
  diff("the librarian cat lost its bow", 260, 474, 36, { on: "cat", unset: ["bow"] }),
  diff("book A became book Z", 150, 288, 42, { on: "book-a", set: { glyph: "Z" } }),
  diff("the teal book turned crimson", 470, 296, 44, { on: "book-b", colour: "#b81e3a" }),
  diff("book C floated away", 210, 196, 40, { hide: "book-c" }),
  diff("the little book lost its face", 356, 500, 38, { on: "book-e", unset: ["face"] }),
  diff("the left candle lost its smile", 224, 404, 36, { on: "candle-a", unset: ["face"] }),
  diff("the globe's oceans turned violet", 520, 440, 50, { on: "globe", colour: "#7a5fd0" }),
  diff("the teapot stopped steaming", 66, 428, 38, { on: "teapot", unset: ["steam"] }),
  diff("the clock jumped to three o'clock", 311, 120, 42, { on: "clock", set: { hour: 3, minute: 0 } }),
  diff("the mushroom cottage lost its door", 66, 512, 40, { on: "mushroom-a", unset: ["door"] }),
  diff("the lantern letter changed", 196, 118, 36, { on: "lantern", set: { glyph: "M" } }),
  diff("the gift ribbon turned mint", 420, 540, 38, { on: "gift", colour2: "#7ee2c0" }),
  diff("the cauldron brewed extra bubbles", 86, 368, 44, { on: "cauldron", set: { bubbles: 8 } }),
  diff("the spare witch hat turned green", 540, 250, 44, { on: "witchhat", colour: "#2e7d4f" }),
  diff("the SPELLS sign now says POEMS", 311, 262, 50, { on: "sign", set: { text: "POEMS" } }),
  diff("a second songbird flew in", 240, 262, 34,
    { show: el("bird-b", "bird", 240, 262, 14, "#7fd4ff", "#ffffff", {}) }),
  diff("the apprentice's cap turned pink", 452, 368, 40, { on: "apprentice", colour2: "#ff4d7e" }),
];

export const libraryScene = {
  id: "library", name: "Enchanted Library", short: "Library", seconds: 270,
  backdrop: libraryBackdrop, elements, diffs,
};
