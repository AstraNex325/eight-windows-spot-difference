// Every picture in Eight Windows is drawn in code on canvas: layered
// backdrops plus a cast of outlined, shaded element painters. An element
// is { id, t, x, y, s, c, c2, o } — type, centre, size, two colours, opts.
export const PANEL_W = 622;
export const PANEL_H = 574;
const INK = "rgba(38,26,54,0.62)";

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function circ(ctx, x, y, r, fill, stroke = true) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke(); }
}
export function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
}
export function poly(ctx, pts, fill, stroke = true) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke(); }
}
export function seg(ctx, x1, y1, x2, y2, colour, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = width;
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  ctx.stroke();
}
export function star5(ctx, x, y, r, fill, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(ctx, pts, fill);
}
export function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.7, y - s * 1.15, x, y - s * 0.35);
  ctx.bezierCurveTo(x + s * 0.7, y - s * 1.15, x + s * 1.5, y - s * 0.1, x, y + s * 0.85);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
}
export function face(ctx, x, y, s, happy = true) {
  circ(ctx, x - s * 0.34, y - s * 0.1, Math.max(2, s * 0.11), "#2b2135", false);
  circ(ctx, x + s * 0.34, y - s * 0.1, Math.max(2, s * 0.11), "#2b2135", false);
  circ(ctx, x - s * 0.3, y - s * 0.15, Math.max(1, s * 0.04), "#ffffff", false);
  circ(ctx, x + s * 0.38, y - s * 0.15, Math.max(1, s * 0.04), "#ffffff", false);
  ctx.beginPath();
  if (happy) ctx.arc(x, y + s * 0.12, s * 0.34, 0.15 * Math.PI, 0.85 * Math.PI);
  else ctx.arc(x, y + s * 0.62, s * 0.3, 1.15 * Math.PI, 1.85 * Math.PI);
  ctx.lineWidth = Math.max(2, s * 0.09);
  ctx.strokeStyle = "#2b2135";
  ctx.stroke();
  ell(ctx, x - s * 0.62, y + s * 0.22, s * 0.2, s * 0.12, "rgba(255,130,150,0.55)");
  ell(ctx, x + s * 0.62, y + s * 0.22, s * 0.2, s * 0.12, "rgba(255,130,150,0.55)");
}
export function skyGradient(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
export function hill(ctx, y, amp, colour, phase = 0) {
  ctx.beginPath();
  ctx.moveTo(0, PANEL_H);
  for (let x = 0; x <= PANEL_W; x += 18) {
    ctx.lineTo(x, y + Math.sin(x / 95 + phase) * amp);
  }
  ctx.lineTo(PANEL_W, PANEL_H);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}
export function speckle(ctx, seed, count, y0, y1, colour, rMax = 3) {
  let a = seed;
  const rnd = () => { a = (Math.imul(a, 1103515245) + 12345) & 0x7fffffff; return a / 0x7fffffff; };
  ctx.fillStyle = colour;
  for (let i = 0; i < count; i++) {
    ctx.beginPath();
    ctx.arc(rnd() * PANEL_W, y0 + rnd() * (y1 - y0), 1 + rnd() * rMax, 0, Math.PI * 2);
    ctx.fill();
  }
}
export function shadow(ctx, x, y, rx) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.22, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(20,12,40,0.22)";
  ctx.fill();
}

function paintSun(ctx, e) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    seg(ctx, e.x + Math.cos(a) * e.s * 1.15, e.y + Math.sin(a) * e.s * 1.15,
      e.x + Math.cos(a) * e.s * 1.55, e.y + Math.sin(a) * e.s * 1.55, e.c2 || "#ffb703", e.s * 0.16);
  }
  circ(ctx, e.x, e.y, e.s, e.c);
  circ(ctx, e.x - e.s * 0.3, e.y - e.s * 0.3, e.s * 0.42, "rgba(255,255,255,0.45)", false);
  if (e.o.face) face(ctx, e.x, e.y, e.s * 0.62);
}
function paintMoon(ctx, e) {
  circ(ctx, e.x, e.y, e.s, e.c);
  circ(ctx, e.x + e.s * 0.42, e.y - e.s * 0.22, e.s * 0.82, e.c2 || "#1d2a52", false);
  circ(ctx, e.x - e.s * 0.42, e.y + e.s * 0.3, e.s * 0.14, "rgba(0,0,0,0.12)", false);
  circ(ctx, e.x - e.s * 0.55, e.y - e.s * 0.35, e.s * 0.1, "rgba(0,0,0,0.12)", false);
  if (e.o.face) face(ctx, e.x - e.s * 0.28, e.y + e.s * 0.05, e.s * 0.4);
}
function paintCloud(ctx, e) {
  const c = e.c;
  ell(ctx, e.x, e.y + e.s * 0.18, e.s * 1.25, e.s * 0.5, c);
  circ(ctx, e.x - e.s * 0.62, e.y, e.s * 0.52, c);
  circ(ctx, e.x, e.y - e.s * 0.3, e.s * 0.68, c);
  circ(ctx, e.x + e.s * 0.66, e.y - e.s * 0.05, e.s * 0.55, c);
  if (e.o.face) face(ctx, e.x, e.y, e.s * 0.42);
  if (e.o.rain) {
    for (let i = -2; i <= 2; i++) {
      seg(ctx, e.x + i * e.s * 0.45, e.y + e.s * 0.75, e.x + i * e.s * 0.45 - 6, e.y + e.s * 1.25, "#7fd4ff", 3);
    }
  }
}
function paintBird(ctx, e) {
  const f = e.o.flip ? -1 : 1;
  ell(ctx, e.x, e.y, e.s, e.s * 0.72, e.c);
  circ(ctx, e.x + f * e.s * 0.78, e.y - e.s * 0.45, e.s * 0.52, e.c);
  poly(ctx, [[e.x + f * e.s * 1.22, e.y - e.s * 0.45], [e.x + f * e.s * 1.75, e.y - e.s * 0.28],
    [e.x + f * e.s * 1.2, e.y - e.s * 0.12]], e.c2 || "#ffb703");
  ell(ctx, e.x - f * e.s * 0.12, e.y - e.s * 0.08, e.s * 0.58, e.s * 0.34, e.c2 || "#ffffff", f * -0.5);
  poly(ctx, [[e.x - f * e.s * 0.9, e.y], [e.x - f * e.s * 1.65, e.y - e.s * 0.5],
    [e.x - f * e.s * 1.55, e.y + e.s * 0.35]], e.c);
  circ(ctx, e.x + f * e.s * 0.92, e.y - e.s * 0.58, Math.max(2, e.s * 0.11), "#2b2135", false);
  seg(ctx, e.x - e.s * 0.2, e.y + e.s * 0.7, e.x - e.s * 0.2, e.y + e.s * 1.05, "#8a5a2b", 3);
  seg(ctx, e.x + e.s * 0.3, e.y + e.s * 0.7, e.x + e.s * 0.3, e.y + e.s * 1.05, "#8a5a2b", 3);
}
function paintBalloon(ctx, e) {
  ell(ctx, e.x, e.y - e.s * 0.5, e.s * 0.82, e.s, e.c);
  ell(ctx, e.x - e.s * 0.3, e.y - e.s * 0.85, e.s * 0.26, e.s * 0.42, "rgba(255,255,255,0.5)", -0.4);
  poly(ctx, [[e.x - 6, e.y + e.s * 0.48], [e.x + 6, e.y + e.s * 0.48], [e.x, e.y + e.s * 0.72]], e.c);
  ctx.beginPath();
  ctx.moveTo(e.x, e.y + e.s * 0.72);
  ctx.bezierCurveTo(e.x - 12, e.y + e.s * 1.1, e.x + 12, e.y + e.s * 1.4, e.x - 4, e.y + e.s * 1.85);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = "rgba(40,30,60,0.7)";
  ctx.stroke();
  if (e.o.face) face(ctx, e.x, e.y - e.s * 0.5, e.s * 0.45);
}
function paintFlag(ctx, e) {
  seg(ctx, e.x, e.y - e.s * 1.5, e.x, e.y + e.s * 1.5, "#7a5230", 5);
  circ(ctx, e.x, e.y - e.s * 1.58, 6, "#ffd76a");
  const f = e.o.flip ? -1 : 1;
  poly(ctx, [[e.x, e.y - e.s * 1.5], [e.x + f * e.s * 1.9, e.y - e.s * 1.18],
    [e.x, e.y - e.s * 0.72]], e.c);
  if (e.o.star) star5(ctx, e.x + f * e.s * 0.55, e.y - e.s * 1.12, e.s * 0.3, e.c2 || "#ffffff");
  if (e.o.skull) {
    circ(ctx, e.x + f * e.s * 0.6, e.y - e.s * 1.14, e.s * 0.3, "#ffffff");
    circ(ctx, e.x + f * e.s * 0.5, e.y - e.s * 1.18, 3.4, "#2b2135", false);
    circ(ctx, e.x + f * e.s * 0.72, e.y - e.s * 1.18, 3.4, "#2b2135", false);
  }
}
function paintTree(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.85, e.s * 1.1);
  rr(ctx, e.x - e.s * 0.16, e.y + e.s * 0.5, e.s * 0.32, e.s * 1.4, 6);
  ctx.fillStyle = "#7a5230"; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
  circ(ctx, e.x, e.y - e.s * 0.55, e.s * 0.95, e.c);
  circ(ctx, e.x - e.s * 0.75, e.y, e.s * 0.68, e.c);
  circ(ctx, e.x + e.s * 0.75, e.y, e.s * 0.68, e.c);
  circ(ctx, e.x - e.s * 0.3, e.y - e.s * 0.85, e.s * 0.4, "rgba(255,255,255,0.28)", false);
  const n = e.o.fruit || 0;
  for (let i = 0; i < n; i++) {
    const a = i * 2.4 + 0.7;
    circ(ctx, e.x + Math.cos(a) * e.s * 0.72, e.y - e.s * 0.25 + Math.sin(a) * e.s * 0.62, e.s * 0.15, e.c2 || "#e2483d");
  }
  if (e.o.face) face(ctx, e.x, e.y - e.s * 0.2, e.s * 0.5);
}
function paintPine(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.9, e.s * 0.9);
  rr(ctx, e.x - e.s * 0.14, e.y + e.s * 1.1, e.s * 0.28, e.s * 0.85, 5);
  ctx.fillStyle = "#6b4423"; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const w = e.s * (1.25 - i * 0.3);
    const top = e.y - e.s * 1.7 + i * e.s * 0.85;
    poly(ctx, [[e.x - w, top + e.s * 1.05], [e.x + w, top + e.s * 1.05], [e.x, top]], e.c);
    if (e.o.snow) poly(ctx, [[e.x - w * 0.42, top + e.s * 0.42], [e.x + w * 0.42, top + e.s * 0.42], [e.x, top]], "#ffffff", false);
  }
  const n = e.o.baubles || 0;
  const cols = ["#e2483d", "#ffd76a", "#4dc9ff", "#ff7ab8"];
  for (let i = 0; i < n; i++) {
    circ(ctx, e.x + ((i * 37) % 61 - 30) / 30 * e.s * 0.62, e.y - e.s * 0.9 + (i % 4) * e.s * 0.55, e.s * 0.13, cols[i % 4]);
  }
  if (e.o.star) star5(ctx, e.x, e.y - e.s * 1.85, e.s * 0.34, "#ffd76a");
}
function paintPalm(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.9, e.s);
  ctx.beginPath();
  ctx.moveTo(e.x, e.y + e.s * 1.9);
  ctx.quadraticCurveTo(e.x + e.s * 0.35, e.y, e.x + e.s * 0.8, e.y - e.s * 1.35);
  ctx.lineWidth = e.s * 0.3;
  ctx.strokeStyle = "#8a5a2b";
  ctx.lineCap = "round";
  ctx.stroke();
  const tx = e.x + e.s * 0.8, ty = e.y - e.s * 1.35;
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.08 + i * 0.17);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(tx + Math.cos(a) * e.s * 1.1, ty - Math.sin(a) * e.s * 0.95,
      tx + Math.cos(a) * e.s * 1.75, ty - Math.sin(a) * e.s * 0.45 + e.s * 0.35);
    ctx.lineWidth = e.s * 0.2;
    ctx.strokeStyle = e.c;
    ctx.stroke();
  }
  const n = e.o.coconuts ?? 2;
  for (let i = 0; i < n; i++) circ(ctx, tx - 10 + i * 17, ty + 12, e.s * 0.2, "#6b4423");
}
function paintFlower(ctx, e) {
  seg(ctx, e.x, e.y + e.s * 0.4, e.x, e.y + e.s * 1.6, "#2e7d4f", 4);
  ell(ctx, e.x - e.s * 0.42, e.y + e.s * 1.05, e.s * 0.42, e.s * 0.18, "#3fae6a", -0.6);
  const petals = e.o.petals || 6;
  for (let i = 0; i < petals; i++) {
    const a = (i * Math.PI * 2) / petals;
    ell(ctx, e.x + Math.cos(a) * e.s * 0.52, e.y + Math.sin(a) * e.s * 0.52, e.s * 0.42, e.s * 0.26, e.c, a);
  }
  circ(ctx, e.x, e.y, e.s * 0.38, e.c2 || "#ffd76a");
  if (e.o.face) face(ctx, e.x, e.y, e.s * 0.3);
}
function paintMushroom(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.15, e.s * 0.9);
  rr(ctx, e.x - e.s * 0.42, e.y, e.s * 0.84, e.s * 1.1, e.s * 0.3);
  ctx.fillStyle = "#fff1d6"; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath();
  ctx.arc(e.x, e.y + e.s * 0.1, e.s * 1.05, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
  const n = e.o.spots ?? 4;
  for (let i = 0; i < n; i++) {
    circ(ctx, e.x + ((i * 41) % 71 - 35) / 35 * e.s * 0.66, e.y - e.s * (0.35 + (i % 3) * 0.24), e.s * 0.15, "#ffffff", false);
  }
  if (e.o.door) {
    rr(ctx, e.x - e.s * 0.24, e.y + e.s * 0.42, e.s * 0.48, e.s * 0.68, e.s * 0.22);
    ctx.fillStyle = "#8a5a2b"; ctx.fill(); ctx.stroke();
    circ(ctx, e.x + e.s * 0.12, e.y + e.s * 0.76, 3, "#ffd76a");
  }
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.45, e.s * 0.34);
}
function paintRock(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 0.72, e.s * 1.1);
  poly(ctx, [[e.x - e.s * 1.15, e.y + e.s * 0.7], [e.x - e.s * 0.8, e.y - e.s * 0.35],
    [e.x - e.s * 0.1, e.y - e.s * 0.85], [e.x + e.s * 0.75, e.y - e.s * 0.4],
    [e.x + e.s * 1.15, e.y + e.s * 0.7]], e.c);
  poly(ctx, [[e.x - e.s * 0.1, e.y - e.s * 0.85], [e.x + e.s * 0.75, e.y - e.s * 0.4],
    [e.x + e.s * 0.3, e.y + e.s * 0.7], [e.x - e.s * 0.35, e.y + e.s * 0.7]], "rgba(255,255,255,0.22)", false);
  if (e.o.snow) ell(ctx, e.x - e.s * 0.05, e.y - e.s * 0.72, e.s * 0.55, e.s * 0.2, "#ffffff");
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.05, e.s * 0.42);
}
function paintLamp(ctx, e) {
  seg(ctx, e.x, e.y - e.s * 1.5, e.x, e.y + e.s * 1.7, "#33304d", 6);
  rr(ctx, e.x - e.s * 0.5, e.y + e.s * 1.55, e.s, e.s * 0.3, 6);
  ctx.fillStyle = "#33304d"; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
  const glow = ctx.createRadialGradient(e.x, e.y - e.s * 1.5, 4, e.x, e.y - e.s * 1.5, e.s * 2.1);
  glow.addColorStop(0, "rgba(255,214,106,0.55)");
  glow.addColorStop(1, "rgba(255,214,106,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 1.5, e.s * 2.1, 0, Math.PI * 2); ctx.fill();
  poly(ctx, [[e.x - e.s * 0.62, e.y - e.s * 1.05], [e.x + e.s * 0.62, e.y - e.s * 1.05],
    [e.x + e.s * 0.4, e.y - e.s * 1.95], [e.x - e.s * 0.4, e.y - e.s * 1.95]], e.c);
  poly(ctx, [[e.x - e.s * 0.72, e.y - e.s * 1.95], [e.x + e.s * 0.72, e.y - e.s * 1.95], [e.x, e.y - e.s * 2.45]], "#33304d");
  if (e.o.face) face(ctx, e.x, e.y - e.s * 1.5, e.s * 0.34);
}
function paintLantern(ctx, e) {
  seg(ctx, e.x, e.y - e.s * 1.7, e.x, e.y - e.s * 1.05, "rgba(40,30,60,0.75)", 2.5);
  ell(ctx, e.x, e.y, e.s * 0.85, e.s * 1.02, e.c);
  for (const k of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.ellipse(e.x + k * e.s * 0.55, e.y, e.s * 0.34, e.s * 1.0, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(90,40,20,0.45)";
    ctx.stroke();
  }
  rr(ctx, e.x - e.s * 0.34, e.y - e.s * 1.16, e.s * 0.68, e.s * 0.24, 4);
  ctx.fillStyle = "#8a5a2b"; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, e.x - e.s * 0.34, e.y + e.s * 0.94, e.s * 0.68, e.s * 0.24, 4);
  ctx.fillStyle = "#8a5a2b"; ctx.fill(); ctx.stroke();
  seg(ctx, e.x, e.y + e.s * 1.18, e.x, e.y + e.s * 1.62, e.c2 || "#ffd76a", 5);
  if (e.o.glyph) {
    ctx.fillStyle = e.c2 || "#fff3c4";
    ctx.font = `900 ${e.s * 0.95}px Georgia, serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(e.o.glyph, e.x, e.y + 2);
  }
}
function paintCandle(ctx, e) {
  const glow = ctx.createRadialGradient(e.x, e.y - e.s * 1.15, 3, e.x, e.y - e.s * 1.15, e.s * 1.9);
  glow.addColorStop(0, "rgba(255,190,80,0.6)");
  glow.addColorStop(1, "rgba(255,190,80,0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 1.15, e.s * 1.9, 0, Math.PI * 2); ctx.fill();
  rr(ctx, e.x - e.s * 0.42, e.y - e.s * 0.55, e.s * 0.84, e.s * 1.75, 7);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = INK; ctx.stroke();
  ell(ctx, e.x, e.y - e.s * 0.55, e.s * 0.42, e.s * 0.15, "#ffffff");
  ell(ctx, e.x, e.y - e.s * 1.18, e.s * 0.3, e.s * 0.58, "#ffb703");
  ell(ctx, e.x, e.y - e.s * 1.05, e.s * 0.15, e.s * 0.32, "#fff3c4");
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.45, e.s * 0.3);
}

function paintPerson(ctx, e) {
  const o = e.o;
  shadow(ctx, e.x, e.y + e.s * 1.95, e.s * 0.85);
  // legs and shoes
  seg(ctx, e.x - e.s * 0.3, e.y + e.s * 0.95, e.x - e.s * 0.38, e.y + e.s * 1.8, o.pants || "#3d4a7a", e.s * 0.34);
  seg(ctx, e.x + e.s * 0.3, e.y + e.s * 0.95, e.x + e.s * 0.42, e.y + e.s * 1.8, o.pants || "#3d4a7a", e.s * 0.34);
  ell(ctx, e.x - e.s * 0.42, e.y + e.s * 1.88, e.s * 0.34, e.s * 0.15, "#33304d");
  ell(ctx, e.x + e.s * 0.48, e.y + e.s * 1.88, e.s * 0.34, e.s * 0.15, "#33304d");
  // coat body
  rr(ctx, e.x - e.s * 0.72, e.y - e.s * 0.25, e.s * 1.44, e.s * 1.35, e.s * 0.4);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  if (o.apron) {
    rr(ctx, e.x - e.s * 0.45, e.y + e.s * 0.12, e.s * 0.9, e.s * 0.92, 8);
    ctx.fillStyle = "#fff8ec"; ctx.fill(); ctx.stroke();
  }
  if (o.belt) { ctx.fillStyle = "#5a3a1a"; ctx.fillRect(e.x - e.s * 0.72, e.y + e.s * 0.62, e.s * 1.44, e.s * 0.22); }
  if (o.buttons) for (let i = 0; i < o.buttons; i++) circ(ctx, e.x, e.y + e.s * (0.05 + i * 0.34), 4.5, "#ffd76a");
  if (o.scarf) {
    rr(ctx, e.x - e.s * 0.55, e.y - e.s * 0.42, e.s * 1.1, e.s * 0.34, 9);
    ctx.fillStyle = o.scarf; ctx.fill(); ctx.stroke();
    rr(ctx, e.x + e.s * 0.18, e.y - e.s * 0.1, e.s * 0.34, e.s * 0.85, 7);
    ctx.fillStyle = o.scarf; ctx.fill(); ctx.stroke();
  }
  // arms: pose wave / hold / down
  const handL = o.pose === "wave" ? [e.x - e.s * 1.25, e.y - e.s * 1.15] : [e.x - e.s * 1.02, e.y + e.s * 0.72];
  const handR = o.pose === "hold" ? [e.x + e.s * 0.95, e.y + e.s * 0.35] : [e.x + e.s * 1.02, e.y + e.s * 0.72];
  seg(ctx, e.x - e.s * 0.62, e.y + e.s * 0.05, handL[0], handL[1], e.c, e.s * 0.36);
  seg(ctx, e.x + e.s * 0.62, e.y + e.s * 0.05, handR[0], handR[1], e.c, e.s * 0.36);
  circ(ctx, handL[0], handL[1], e.s * 0.2, o.skin || "#f2c49b");
  circ(ctx, handR[0], handR[1], e.s * 0.2, o.skin || "#f2c49b");
  // head, hair, hat
  circ(ctx, e.x, e.y - e.s * 0.85, e.s * 0.62, o.skin || "#f2c49b");
  ctx.beginPath();
  ctx.arc(e.x, e.y - e.s * 0.98, e.s * 0.62, Math.PI * 1.02, Math.PI * 1.98);
  ctx.lineTo(e.x + e.s * 0.62, e.y - e.s * 0.85);
  ctx.closePath();
  ctx.fillStyle = o.hair || "#5a3a1a"; ctx.fill();
  if (o.bun) circ(ctx, e.x + e.s * 0.52, e.y - e.s * 1.38, e.s * 0.3, o.hair || "#5a3a1a");
  if (o.beard) {
    ctx.beginPath();
    ctx.arc(e.x, e.y - e.s * 0.62, e.s * 0.55, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = o.beard; ctx.fill();
  }
  face(ctx, e.x, e.y - e.s * 0.82, e.s * 0.46, o.happy !== false);
  if (o.glasses) {
    ctx.lineWidth = 3; ctx.strokeStyle = "#2b2135";
    ctx.beginPath(); ctx.arc(e.x - e.s * 0.26, e.y - e.s * 0.9, e.s * 0.24, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(e.x + e.s * 0.26, e.y - e.s * 0.9, e.s * 0.24, 0, Math.PI * 2); ctx.stroke();
    seg(ctx, e.x - e.s * 0.05, e.y - e.s * 0.9, e.x + e.s * 0.05, e.y - e.s * 0.9, "#2b2135", 3);
  }
  if (o.hat === "chef") {
    rr(ctx, e.x - e.s * 0.55, e.y - e.s * 1.62, e.s * 1.1, e.s * 0.4, 8);
    ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.stroke();
    circ(ctx, e.x - e.s * 0.38, e.y - e.s * 1.72, e.s * 0.4, "#ffffff");
    circ(ctx, e.x, e.y - e.s * 1.9, e.s * 0.48, "#ffffff");
    circ(ctx, e.x + e.s * 0.38, e.y - e.s * 1.72, e.s * 0.4, "#ffffff");
  } else if (o.hat === "cap") {
    ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 1.18, e.s * 0.64, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = e.c2 || "#e2483d"; ctx.fill(); ctx.stroke();
    ell(ctx, e.x + e.s * 0.72, e.y - e.s * 1.16, e.s * 0.42, e.s * 0.13, e.c2 || "#e2483d");
  } else if (o.hat === "pirate") {
    ell(ctx, e.x, e.y - e.s * 1.32, e.s * 0.95, e.s * 0.34, "#2b2135");
    ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 1.32, e.s * 0.6, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "#2b2135"; ctx.fill(); ctx.stroke();
    circ(ctx, e.x, e.y - e.s * 1.52, e.s * 0.2, "#ffffff");
    circ(ctx, e.x - 5, e.y - e.s * 1.55, 3, "#2b2135", false);
    circ(ctx, e.x + 5, e.y - e.s * 1.55, 3, "#2b2135", false);
  } else if (o.hat === "witch") {
    ell(ctx, e.x, e.y - e.s * 1.28, e.s * 1.0, e.s * 0.24, "#3b2d63");
    poly(ctx, [[e.x - e.s * 0.52, e.y - e.s * 1.3], [e.x + e.s * 0.52, e.y - e.s * 1.3],
      [e.x + e.s * 0.18, e.y - e.s * 2.5]], "#3b2d63");
    star5(ctx, e.x + e.s * 0.05, e.y - e.s * 1.72, e.s * 0.2, "#ffd76a");
  } else if (o.hat === "beanie") {
    ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 1.12, e.s * 0.66, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = e.c2 || "#4dc9ff"; ctx.fill(); ctx.stroke();
    rr(ctx, e.x - e.s * 0.66, e.y - e.s * 1.24, e.s * 1.32, e.s * 0.26, 8);
    ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.stroke();
    circ(ctx, e.x, e.y - e.s * 1.82, e.s * 0.22, "#ffffff");
  } else if (o.hat === "helmet") {
    ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 0.85, e.s * 0.86, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(160,220,255,0.35)"; ctx.fill();
    ctx.lineWidth = 3.4; ctx.strokeStyle = "#dff4ff"; ctx.stroke();
    ell(ctx, e.x - e.s * 0.38, e.y - e.s * 1.22, e.s * 0.3, e.s * 0.14, "rgba(255,255,255,0.75)", -0.6);
  }
  if (o.patch) {
    circ(ctx, e.x + e.s * 0.26, e.y - e.s * 0.92, e.s * 0.22, "#2b2135");
    seg(ctx, e.x - e.s * 0.5, e.y - e.s * 1.3, e.x + e.s * 0.26, e.y - e.s * 0.92, "#2b2135", 3);
  }
}
function paintCat(ctx, e) {
  const o = e.o;
  shadow(ctx, e.x, e.y + e.s * 1.05, e.s * 1.05);
  ctx.beginPath();
  ctx.moveTo(e.x + e.s * 0.85, e.y + e.s * 0.55);
  ctx.bezierCurveTo(e.x + e.s * 1.8, e.y + e.s * 0.4, e.x + e.s * 1.7, e.y - e.s * 0.9, e.x + e.s * 1.25, e.y - e.s * 1.05);
  ctx.lineWidth = e.s * 0.3; ctx.strokeStyle = e.c; ctx.lineCap = "round"; ctx.stroke();
  ell(ctx, e.x, e.y + e.s * 0.42, e.s * 0.95, e.s * 0.66, e.c);
  ell(ctx, e.x - e.s * 0.1, e.y + e.s * 0.55, e.s * 0.55, e.s * 0.42, e.c2 || "#ffffff");
  circ(ctx, e.x - e.s * 0.55, e.y - e.s * 0.42, e.s * 0.62, e.c);
  poly(ctx, [[e.x - e.s * 1.05, e.y - e.s * 0.78], [e.x - e.s * 0.95, e.y - e.s * 1.42], [e.x - e.s * 0.5, e.y - e.s * 0.98]], e.c);
  poly(ctx, [[e.x - e.s * 0.32, e.y - e.s * 0.98], [e.x - e.s * 0.08, e.y - e.s * 1.42], [e.x + e.s * 0.02, e.y - e.s * 0.72]], e.c);
  poly(ctx, [[e.x - e.s * 0.92, e.y - e.s * 0.95], [e.x - e.s * 0.88, e.y - e.s * 1.22], [e.x - e.s * 0.64, e.y - e.s * 0.98]], "#ffb3c8", false);
  face(ctx, e.x - e.s * 0.55, e.y - e.s * 0.38, e.s * 0.42);
  poly(ctx, [[e.x - e.s * 0.62, e.y - e.s * 0.24], [e.x - e.s * 0.48, e.y - e.s * 0.24], [e.x - e.s * 0.55, e.y - e.s * 0.13]], "#ff7aa2", false);
  for (const d of [-1, 1]) {
    seg(ctx, e.x - e.s * 0.55 + d * e.s * 0.3, e.y - e.s * 0.22, e.x - e.s * 0.55 + d * e.s * 0.85, e.y - e.s * 0.3, "rgba(40,30,60,0.55)", 2);
    seg(ctx, e.x - e.s * 0.55 + d * e.s * 0.3, e.y - e.s * 0.14, e.x - e.s * 0.55 + d * e.s * 0.85, e.y - e.s * 0.05, "rgba(40,30,60,0.55)", 2);
  }
  ell(ctx, e.x - e.s * 0.55, e.y + e.s * 0.98, e.s * 0.34, e.s * 0.16, e.c);
  ell(ctx, e.x + e.s * 0.45, e.y + e.s * 0.98, e.s * 0.34, e.s * 0.16, e.c);
  if (o.stripes) for (let i = 0; i < 3; i++) {
    seg(ctx, e.x + e.s * (0.15 + i * 0.3), e.y - e.s * 0.12, e.x + e.s * (0.05 + i * 0.3), e.y + e.s * 0.3, "rgba(60,35,20,0.5)", 5);
  }
  if (o.bow) {
    poly(ctx, [[e.x - e.s * 0.05, e.y - e.s * 1.15], [e.x + e.s * 0.42, e.y - e.s * 1.42], [e.x + e.s * 0.42, e.y - e.s * 0.88]], "#ff4d7e");
    poly(ctx, [[e.x - e.s * 0.05, e.y - e.s * 1.15], [e.x - e.s * 0.5, e.y - e.s * 1.42], [e.x - e.s * 0.5, e.y - e.s * 0.88]], "#ff4d7e");
    circ(ctx, e.x - e.s * 0.05, e.y - e.s * 1.15, e.s * 0.15, "#ffd76a");
  }
  if (o.collar) {
    ctx.beginPath(); ctx.arc(e.x - e.s * 0.5, e.y + e.s * 0.08, e.s * 0.5, 0.2 * Math.PI, 0.85 * Math.PI);
    ctx.lineWidth = e.s * 0.18; ctx.strokeStyle = o.collar; ctx.stroke();
    circ(ctx, e.x - e.s * 0.5, e.y + e.s * 0.58, e.s * 0.14, "#ffd76a");
  }
}
function paintDog(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.0, e.s * 1.1);
  seg(ctx, e.x + e.s * 0.95, e.y + e.s * 0.1, e.x + e.s * 1.55, e.y - e.s * 0.55, e.c, e.s * 0.26);
  ell(ctx, e.x, e.y + e.s * 0.35, e.s * 1.05, e.s * 0.66, e.c);
  ell(ctx, e.x + e.s * 0.25, e.y + e.s * 0.28, e.s * 0.45, e.s * 0.4, e.c2 || "#ffffff");
  circ(ctx, e.x - e.s * 0.82, e.y - e.s * 0.32, e.s * 0.6, e.c);
  ell(ctx, e.x - e.s * 1.28, e.y - e.s * 0.12, e.s * 0.4, e.s * 0.3, e.c2 || "#ffffff");
  circ(ctx, e.x - e.s * 1.6, e.y - e.s * 0.2, e.s * 0.16, "#2b2135");
  ell(ctx, e.x - e.s * 0.55, e.y - e.s * 0.72, e.s * 0.26, e.s * 0.55, e.o.ear || "#8a5a2b", 0.35);
  circ(ctx, e.x - e.s * 0.95, e.y - e.s * 0.48, Math.max(2.4, e.s * 0.11), "#2b2135", false);
  ell(ctx, e.x - e.s * 1.18, e.y + e.s * 0.18, e.s * 0.16, e.s * 0.28, "#ff8fab");
  for (const dx of [-0.62, 0.62]) {
    rr(ctx, e.x + dx * e.s - e.s * 0.15, e.y + e.s * 0.72, e.s * 0.3, e.s * 0.42, 6);
    ctx.fillStyle = e.c; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2.2; ctx.stroke();
  }
  if (e.o.collar) {
    ctx.beginPath(); ctx.arc(e.x - e.s * 0.72, e.y + e.s * 0.12, e.s * 0.46, 0.15 * Math.PI, 0.8 * Math.PI);
    ctx.lineWidth = e.s * 0.18; ctx.strokeStyle = e.o.collar; ctx.stroke();
  }
  if (e.o.spot) circ(ctx, e.x - e.s * 0.95, e.y - e.s * 0.45, e.s * 0.3, e.o.spot, false);
}
function paintOwl(ctx, e) {
  ell(ctx, e.x, e.y + e.s * 0.15, e.s * 0.85, e.s * 1.1, e.c);
  ell(ctx, e.x, e.y + e.s * 0.55, e.s * 0.55, e.s * 0.68, e.c2 || "#f7e3bd");
  for (let r = 0; r < 3; r++) for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(e.x + i * e.s * 0.3, e.y + e.s * (0.35 + r * 0.3), e.s * 0.15, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.lineWidth = 2.4; ctx.strokeStyle = "rgba(90,58,26,0.55)"; ctx.stroke();
  }
  poly(ctx, [[e.x - e.s * 0.72, e.y - e.s * 0.78], [e.x - e.s * 0.95, e.y - e.s * 1.35], [e.x - e.s * 0.3, e.y - e.s * 0.95]], e.c);
  poly(ctx, [[e.x + e.s * 0.72, e.y - e.s * 0.78], [e.x + e.s * 0.95, e.y - e.s * 1.35], [e.x + e.s * 0.3, e.y - e.s * 0.95]], e.c);
  ell(ctx, e.x - e.s * 0.82, e.y + e.s * 0.2, e.s * 0.3, e.s * 0.72, e.c, 0.25);
  ell(ctx, e.x + e.s * 0.82, e.y + e.s * 0.2, e.s * 0.3, e.s * 0.72, e.c, -0.25);
  circ(ctx, e.x - e.s * 0.36, e.y - e.s * 0.55, e.s * 0.34, "#ffffff");
  circ(ctx, e.x + e.s * 0.36, e.y - e.s * 0.55, e.s * 0.34, "#ffffff");
  circ(ctx, e.x - e.s * 0.36, e.y - e.s * 0.55, e.s * 0.17, "#2b2135", false);
  circ(ctx, e.x + e.s * 0.36, e.y - e.s * 0.55, e.s * 0.17, "#2b2135", false);
  circ(ctx, e.x - e.s * 0.3, e.y - e.s * 0.62, 3, "#ffffff", false);
  circ(ctx, e.x + e.s * 0.42, e.y - e.s * 0.62, 3, "#ffffff", false);
  poly(ctx, [[e.x - e.s * 0.16, e.y - e.s * 0.28], [e.x + e.s * 0.16, e.y - e.s * 0.28], [e.x, e.y - e.s * 0.02]], "#ffb703");
  seg(ctx, e.x - e.s * 0.35, e.y + e.s * 1.22, e.x - e.s * 0.35, e.y + e.s * 1.42, "#ffb703", 4);
  seg(ctx, e.x + e.s * 0.35, e.y + e.s * 1.22, e.x + e.s * 0.35, e.y + e.s * 1.42, "#ffb703", 4);
  if (e.o.glasses) {
    ctx.lineWidth = 3; ctx.strokeStyle = "#ffd76a";
    ctx.beginPath(); ctx.arc(e.x - e.s * 0.36, e.y - e.s * 0.55, e.s * 0.42, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(e.x + e.s * 0.36, e.y - e.s * 0.55, e.s * 0.42, 0, Math.PI * 2); ctx.stroke();
  }
  if (e.o.scarf) {
    rr(ctx, e.x - e.s * 0.62, e.y - e.s * 0.08, e.s * 1.24, e.s * 0.3, 9);
    ctx.fillStyle = e.o.scarf; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
  }
}
function paintPenguin(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.35, e.s * 0.85);
  ell(ctx, e.x, e.y, e.s * 0.82, e.s * 1.18, e.c);
  ell(ctx, e.x, e.y + e.s * 0.32, e.s * 0.54, e.s * 0.82, "#ffffff");
  ell(ctx, e.x - e.s * 0.85, e.y + e.s * 0.1, e.s * 0.26, e.s * 0.72, e.c, 0.3);
  ell(ctx, e.x + e.s * 0.85, e.y + e.s * 0.1, e.s * 0.26, e.s * 0.72, e.c, -0.3);
  face(ctx, e.x, e.y - e.s * 0.62, e.s * 0.44);
  poly(ctx, [[e.x - e.s * 0.18, e.y - e.s * 0.42], [e.x + e.s * 0.18, e.y - e.s * 0.42], [e.x, e.y - e.s * 0.2]], "#ffb703");
  ell(ctx, e.x - e.s * 0.38, e.y + e.s * 1.28, e.s * 0.36, e.s * 0.15, "#ffb703");
  ell(ctx, e.x + e.s * 0.38, e.y + e.s * 1.28, e.s * 0.36, e.s * 0.15, "#ffb703");
  if (e.o.scarf) {
    rr(ctx, e.x - e.s * 0.58, e.y - e.s * 0.28, e.s * 1.16, e.s * 0.3, 9);
    ctx.fillStyle = e.o.scarf; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
    rr(ctx, e.x + e.s * 0.2, e.y, e.s * 0.3, e.s * 0.7, 7);
    ctx.fillStyle = e.o.scarf; ctx.fill(); ctx.stroke();
  }
  if (e.o.bowtie) {
    poly(ctx, [[e.x, e.y - e.s * 0.12], [e.x - e.s * 0.42, e.y - e.s * 0.3], [e.x - e.s * 0.42, e.y + e.s * 0.06]], "#e2483d");
    poly(ctx, [[e.x, e.y - e.s * 0.12], [e.x + e.s * 0.42, e.y - e.s * 0.3], [e.x + e.s * 0.42, e.y + e.s * 0.06]], "#e2483d");
    circ(ctx, e.x, e.y - e.s * 0.12, e.s * 0.11, "#ffd76a");
  }
}
function paintSnowman(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.55, e.s * 1.15);
  circ(ctx, e.x, e.y + e.s * 0.72, e.s * 0.92, "#ffffff");
  circ(ctx, e.x, e.y - e.s * 0.62, e.s * 0.62, "#ffffff");
  circ(ctx, e.x - e.s * 0.3, e.y + e.s * 0.35, e.s * 0.34, "rgba(170,215,255,0.5)", false);
  seg(ctx, e.x - e.s * 0.8, e.y + e.s * 0.45, e.x - e.s * 1.7, e.y - e.s * 0.25, "#7a5230", 6);
  seg(ctx, e.x + e.s * 0.8, e.y + e.s * 0.45, e.x + e.s * 1.7, e.y - e.s * 0.45, "#7a5230", 6);
  seg(ctx, e.x - e.s * 1.7, e.y - e.s * 0.25, e.x - e.s * 1.95, e.y - e.s * 0.6, "#7a5230", 4);
  face(ctx, e.x, e.y - e.s * 0.66, e.s * 0.44);
  poly(ctx, [[e.x, e.y - e.s * 0.58], [e.x + e.s * 0.72, e.y - e.s * 0.46], [e.x, e.y - e.s * 0.36]], "#ff8c42");
  const n = e.o.buttons ?? 3;
  for (let i = 0; i < n; i++) circ(ctx, e.x, e.y + e.s * (0.28 + i * 0.4), e.s * 0.1, "#2b2135", false);
  if (e.o.scarf) {
    rr(ctx, e.x - e.s * 0.58, e.y - e.s * 0.18, e.s * 1.16, e.s * 0.3, 9);
    ctx.fillStyle = e.o.scarf; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
    rr(ctx, e.x + e.s * 0.22, e.y + e.s * 0.1, e.s * 0.3, e.s * 0.78, 7);
    ctx.fillStyle = e.o.scarf; ctx.fill(); ctx.stroke();
  }
  if (e.o.hat) {
    rr(ctx, e.x - e.s * 0.66, e.y - e.s * 1.28, e.s * 1.32, e.s * 0.2, 6);
    ctx.fillStyle = "#2b2135"; ctx.fill(); ctx.stroke();
    rr(ctx, e.x - e.s * 0.45, e.y - e.s * 2.0, e.s * 0.9, e.s * 0.78, 6);
    ctx.fillStyle = "#2b2135"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = e.c || "#e2483d";
    ctx.fillRect(e.x - e.s * 0.45, e.y - e.s * 1.44, e.s * 0.9, e.s * 0.2);
  }
}

function paintFish(ctx, e) {
  const f = e.o.flip ? -1 : 1;
  poly(ctx, [[e.x - f * e.s * 0.85, e.y], [e.x - f * e.s * 1.65, e.y - e.s * 0.72],
    [e.x - f * e.s * 1.65, e.y + e.s * 0.72]], e.c2 || e.c);
  ell(ctx, e.x, e.y, e.s * 1.05, e.s * 0.66, e.c);
  poly(ctx, [[e.x - f * e.s * 0.2, e.y - e.s * 0.6], [e.x + f * e.s * 0.35, e.y - e.s * 1.05],
    [e.x + f * e.s * 0.45, e.y - e.s * 0.5]], e.c2 || e.c);
  ell(ctx, e.x + f * e.s * 0.05, e.y + e.s * 0.22, e.s * 0.42, e.s * 0.2, e.c2 || "#ffffff", f * 0.5);
  const stripes = e.o.stripes || 0;
  for (let i = 0; i < stripes; i++) {
    ctx.beginPath();
    ctx.ellipse(e.x + f * e.s * (0.42 - i * 0.42), e.y, e.s * 0.14, e.s * 0.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = e.o.stripeColour || "#ffffff";
    ctx.fill();
  }
  circ(ctx, e.x + f * e.s * 0.68, e.y - e.s * 0.16, Math.max(2.6, e.s * 0.13), "#2b2135", false);
  circ(ctx, e.x + f * e.s * 0.72, e.y - e.s * 0.21, 2, "#ffffff", false);
  ctx.beginPath();
  ctx.arc(e.x + f * e.s * 0.82, e.y + e.s * 0.14, e.s * 0.18, f > 0 ? 0.2 : Math.PI - 1.2, f > 0 ? 1.4 : Math.PI - 0.2);
  ctx.lineWidth = 2.6; ctx.strokeStyle = "#2b2135"; ctx.stroke();
  if (e.o.crown) {
    poly(ctx, [[e.x + f * e.s * 0.3, e.y - e.s * 0.72], [e.x + f * e.s * 0.42, e.y - e.s * 1.15],
      [e.x + f * e.s * 0.62, e.y - e.s * 0.82], [e.x + f * e.s * 0.82, e.y - e.s * 1.15],
      [e.x + f * e.s * 0.92, e.y - e.s * 0.66]], "#ffd76a");
  }
}
function paintTurtle(ctx, e) {
  const f = e.o.flip ? -1 : 1;
  ell(ctx, e.x - f * e.s * 0.72, e.y + e.s * 0.62, e.s * 0.42, e.s * 0.2, "#7fc97f", f * 0.6);
  ell(ctx, e.x + f * e.s * 0.62, e.y + e.s * 0.66, e.s * 0.42, e.s * 0.2, "#7fc97f", f * -0.6);
  ell(ctx, e.x, e.y, e.s * 1.1, e.s * 0.78, e.c);
  ell(ctx, e.x, e.y - e.s * 0.08, e.s * 0.72, e.s * 0.5, e.c2 || "#3e8e5a");
  for (const [dx, dy] of [[-0.45, -0.25], [0.05, -0.38], [0.5, -0.18], [-0.2, 0.22], [0.35, 0.28]]) {
    circ(ctx, e.x + dx * e.s, e.y + dy * e.s, e.s * 0.17, "rgba(255,255,255,0.35)", false);
  }
  circ(ctx, e.x + f * e.s * 1.28, e.y - e.s * 0.18, e.s * 0.42, "#8fd694");
  face(ctx, e.x + f * e.s * 1.28, e.y - e.s * 0.16, e.s * 0.3);
  if (e.o.bow) {
    poly(ctx, [[e.x + f * e.s * 1.28, e.y - e.s * 0.62], [e.x + f * e.s * 1.62, e.y - e.s * 0.85], [e.x + f * e.s * 1.62, e.y - e.s * 0.4]], "#ff4d7e");
    poly(ctx, [[e.x + f * e.s * 1.28, e.y - e.s * 0.62], [e.x + f * e.s * 0.95, e.y - e.s * 0.85], [e.x + f * e.s * 0.95, e.y - e.s * 0.4]], "#ff4d7e");
  }
}
function paintCrab(ctx, e) {
  for (const d of [-1, 1]) for (let i = 0; i < 3; i++) {
    seg(ctx, e.x + d * e.s * 0.7, e.y + e.s * 0.25, e.x + d * e.s * (1.25 + i * 0.12), e.y + e.s * (0.45 + i * 0.3), e.c, e.s * 0.16);
  }
  ell(ctx, e.x, e.y, e.s * 0.95, e.s * 0.68, e.c);
  ell(ctx, e.x, e.y + e.s * 0.22, e.s * 0.6, e.s * 0.4, e.c2 || "#ffb3a0");
  for (const d of [-1, 1]) {
    seg(ctx, e.x + d * e.s * 0.75, e.y - e.s * 0.25, e.x + d * e.s * 1.25, e.y - e.s * 0.8, e.c, e.s * 0.24);
    circ(ctx, e.x + d * e.s * 1.38, e.y - e.s * 0.95, e.s * 0.42, e.c);
    poly(ctx, [[e.x + d * e.s * 1.38, e.y - e.s * 0.95], [e.x + d * e.s * 1.85, e.y - e.s * 1.3],
      [e.x + d * e.s * 1.72, e.y - e.s * 0.78]], e.c);
    seg(ctx, e.x + d * e.s * 0.3, e.y - e.s * 0.55, e.x + d * e.s * 0.36, e.y - e.s * 1.0, e.c, 4);
    circ(ctx, e.x + d * e.s * 0.38, e.y - e.s * 1.08, e.s * 0.2, "#ffffff");
    circ(ctx, e.x + d * e.s * 0.38, e.y - e.s * 1.08, e.s * 0.1, "#2b2135", false);
  }
  ctx.beginPath(); ctx.arc(e.x, e.y + e.s * 0.05, e.s * 0.3, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 3; ctx.strokeStyle = "#2b2135"; ctx.stroke();
  if (e.o.hat) {
    ell(ctx, e.x, e.y - e.s * 0.72, e.s * 0.62, e.s * 0.2, e.o.hat);
    ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 0.72, e.s * 0.42, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = e.o.hat; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
  }
}
function paintOctopus(ctx, e) {
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(e.x + i * e.s * 0.26, e.y + e.s * 0.62);
    ctx.quadraticCurveTo(e.x + i * e.s * 0.42, e.y + e.s * 1.15, e.x + i * e.s * 0.3 + (i % 2 ? 8 : -8), e.y + e.s * 1.45);
    ctx.lineWidth = e.s * 0.3; ctx.strokeStyle = e.c; ctx.lineCap = "round"; ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(e.x, e.y + e.s * 0.1, e.s * 0.95, Math.PI, 0);
  ctx.lineTo(e.x + e.s * 0.95, e.y + e.s * 0.72);
  ctx.lineTo(e.x - e.s * 0.95, e.y + e.s * 0.72);
  ctx.closePath();
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  ell(ctx, e.x - e.s * 0.4, e.y - e.s * 0.45, e.s * 0.34, e.s * 0.2, "rgba(255,255,255,0.45)", -0.5);
  const n = e.o.spots ?? 3;
  for (let i = 0; i < n; i++) circ(ctx, e.x + ((i * 53) % 91 - 45) / 45 * e.s * 0.6, e.y - e.s * (0.15 + (i % 2) * 0.4), e.s * 0.13, e.c2 || "#ffffff", false);
  face(ctx, e.x, e.y + e.s * 0.28, e.s * 0.52);
  if (e.o.bow) {
    poly(ctx, [[e.x + e.s * 0.55, e.y - e.s * 0.85], [e.x + e.s * 1.0, e.y - e.s * 1.1], [e.x + e.s * 1.0, e.y - e.s * 0.6]], "#ffd76a");
    poly(ctx, [[e.x + e.s * 0.55, e.y - e.s * 0.85], [e.x + e.s * 0.12, e.y - e.s * 1.1], [e.x + e.s * 0.12, e.y - e.s * 0.6]], "#ffd76a");
  }
}
function paintCoral(ctx, e) {
  const branch = (x, y, len, ang, w, depth) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    seg(ctx, x, y, x2, y2, e.c, w);
    circ(ctx, x2, y2, w * 0.62, e.c2 || e.c, false);
    if (depth <= 0) return;
    branch(x2, y2, len * 0.72, ang - 0.55, w * 0.72, depth - 1);
    branch(x2, y2, len * 0.78, ang + 0.42, w * 0.72, depth - 1);
  };
  branch(e.x, e.y + e.s * 1.3, e.s * 0.95, -Math.PI / 2, e.s * 0.3, e.o.depth ?? 3);
}
function paintShell(ctx, e) {
  ctx.beginPath();
  ctx.arc(e.x, e.y + e.s * 0.35, e.s, Math.PI * 1.05, Math.PI * 1.95);
  ctx.closePath();
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = -3; i <= 3; i++) {
    seg(ctx, e.x, e.y + e.s * 0.35, e.x + Math.sin(i * 0.38) * e.s * 0.95, e.y + e.s * 0.35 - Math.cos(i * 0.38) * e.s * 0.95, "rgba(150,80,90,0.5)", 2.6);
  }
  ell(ctx, e.x, e.y + e.s * 0.42, e.s * 0.62, e.s * 0.2, e.c2 || "#fff1f2");
  if (e.o.pearl) {
    circ(ctx, e.x, e.y + e.s * 0.18, e.s * 0.3, "#ffffff");
    circ(ctx, e.x - e.s * 0.1, e.y + e.s * 0.08, e.s * 0.1, "#ffe9f4", false);
  }
}
function paintStarfish(ctx, e) {
  star5(ctx, e.x, e.y, e.s, e.c, e.o.rot ?? -Math.PI / 2);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    circ(ctx, e.x + Math.cos(a) * e.s * 0.55, e.y + Math.sin(a) * e.s * 0.55, e.s * 0.09, e.c2 || "#ffffff", false);
  }
  if (e.o.face) face(ctx, e.x, e.y, e.s * 0.34);
}
function paintJellyfish(ctx, e) {
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(e.x + i * e.s * 0.34, e.y + e.s * 0.35);
    ctx.bezierCurveTo(e.x + i * e.s * 0.5, e.y + e.s * 0.9, e.x + i * e.s * 0.15, e.y + e.s * 1.25, e.x + i * e.s * 0.38, e.y + e.s * 1.7);
    ctx.lineWidth = e.s * 0.18; ctx.strokeStyle = e.c; ctx.lineCap = "round"; ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(e.x, e.y + e.s * 0.3, e.s * 0.92, Math.PI, 0);
  ctx.quadraticCurveTo(e.x, e.y + e.s * 0.62, e.x - e.s * 0.92, e.y + e.s * 0.3);
  ctx.closePath();
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  ell(ctx, e.x - e.s * 0.38, e.y - e.s * 0.3, e.s * 0.32, e.s * 0.18, "rgba(255,255,255,0.55)", -0.5);
  face(ctx, e.x, e.y + e.s * 0.02, e.s * 0.42);
  if (e.o.spots) for (let i = 0; i < e.o.spots; i++) {
    circ(ctx, e.x + ((i * 47) % 81 - 40) / 40 * e.s * 0.55, e.y - e.s * (0.28 + (i % 2) * 0.3), e.s * 0.11, e.c2 || "#ffffff", false);
  }
}
function paintBoat(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.05, e.s * 1.7);
  seg(ctx, e.x, e.y - e.s * 1.9, e.x, e.y + e.s * 0.35, "#6b4423", 6);
  poly(ctx, [[e.x + 5, e.y - e.s * 1.85], [e.x + 5, e.y - e.s * 0.15], [e.x + e.s * 1.35, e.y - e.s * 0.15]], e.c2 || "#fff8ec");
  poly(ctx, [[e.x - 5, e.y - e.s * 1.55], [e.x - 5, e.y - e.s * 0.15], [e.x - e.s * 1.0, e.y - e.s * 0.15]], e.o.sail2 || "#ffd76a");
  if (e.o.skull) {
    circ(ctx, e.x + e.s * 0.48, e.y - e.s * 0.85, e.s * 0.3, "#2b2135", false);
    circ(ctx, e.x + e.s * 0.38, e.y - e.s * 0.92, 4, "#ffffff", false);
    circ(ctx, e.x + e.s * 0.58, e.y - e.s * 0.92, 4, "#ffffff", false);
  }
  poly(ctx, [[e.x - e.s * 1.75, e.y + e.s * 0.1], [e.x + e.s * 1.75, e.y + e.s * 0.1],
    [e.x + e.s * 1.25, e.y + e.s * 0.95], [e.x - e.s * 1.25, e.y + e.s * 0.95]], e.c);
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillRect(e.x - e.s * 1.6, e.y + e.s * 0.32, e.s * 3.2, e.s * 0.18);
  const n = e.o.portholes ?? 3;
  for (let i = 0; i < n; i++) {
    circ(ctx, e.x + (i - (n - 1) / 2) * e.s * 0.72, e.y + e.s * 0.62, e.s * 0.17, "#ffe9a8");
  }
  if (e.o.flag) {
    poly(ctx, [[e.x, e.y - e.s * 1.95], [e.x + e.s * 0.85, e.y - e.s * 1.78], [e.x, e.y - e.s * 1.55]], e.o.flag);
  }
}
function paintChest(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.05, e.s * 1.25);
  rr(ctx, e.x - e.s * 1.15, e.y - e.s * 0.25, e.s * 2.3, e.s * 1.3, 9);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath();
  ctx.arc(e.x, e.y - e.s * 0.25, e.s * 1.15, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = e.c2 || "#8a5a2b"; ctx.fill(); ctx.stroke();
  if (e.o.open) {
    for (let i = 0; i < 7; i++) circ(ctx, e.x + (i - 3) * e.s * 0.3, e.y - e.s * (0.42 + (i % 2) * 0.16), e.s * 0.19, "#ffd76a");
    star5(ctx, e.x + e.s * 0.5, e.y - e.s * 0.78, e.s * 0.24, "#ff7ab8");
    star5(ctx, e.x - e.s * 0.62, e.y - e.s * 0.72, e.s * 0.2, "#4dc9ff");
  }
  for (const dx of [-0.78, 0.78]) {
    ctx.fillStyle = "#5a3a1a";
    ctx.fillRect(e.x + dx * e.s - 6, e.y - e.s * 0.95, 12, e.s * 2.0);
  }
  rr(ctx, e.x - e.s * 0.26, e.y - e.s * 0.42, e.s * 0.52, e.s * 0.66, 8);
  ctx.fillStyle = "#ffd76a"; ctx.fill(); ctx.stroke();
  circ(ctx, e.x, e.y - e.s * 0.12, e.s * 0.11, "#5a3a1a", false);
}
function paintAnchor(ctx, e) {
  ctx.lineWidth = e.s * 0.24; ctx.strokeStyle = e.c; ctx.lineCap = "round";
  ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 1.15, e.s * 0.34, 0, Math.PI * 2); ctx.stroke();
  seg(ctx, e.x, e.y - e.s * 0.85, e.x, e.y + e.s * 1.05, e.c, e.s * 0.26);
  seg(ctx, e.x - e.s * 0.72, e.y - e.s * 0.45, e.x + e.s * 0.72, e.y - e.s * 0.45, e.c, e.s * 0.22);
  ctx.beginPath();
  ctx.arc(e.x, e.y + e.s * 0.1, e.s * 1.0, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = e.s * 0.26; ctx.strokeStyle = e.c; ctx.stroke();
  poly(ctx, [[e.x - e.s * 1.05, e.y + e.s * 0.55], [e.x - e.s * 0.62, e.y + e.s * 0.42], [e.x - e.s * 0.92, e.y + e.s * 1.0]], e.c);
  poly(ctx, [[e.x + e.s * 1.05, e.y + e.s * 0.55], [e.x + e.s * 0.62, e.y + e.s * 0.42], [e.x + e.s * 0.92, e.y + e.s * 1.0]], e.c);
}
function paintCup(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.05, e.s);
  ell(ctx, e.x, e.y + e.s * 0.95, e.s * 1.05, e.s * 0.24, "#ffffff");
  poly(ctx, [[e.x - e.s * 0.78, e.y - e.s * 0.62], [e.x + e.s * 0.78, e.y - e.s * 0.62],
    [e.x + e.s * 0.58, e.y + e.s * 0.78], [e.x - e.s * 0.58, e.y + e.s * 0.78]], e.c);
  ell(ctx, e.x, e.y - e.s * 0.62, e.s * 0.78, e.s * 0.2, e.c2 || "#8a5a2b");
  ctx.beginPath();
  ctx.arc(e.x + e.s * 0.95, e.y + e.s * 0.05, e.s * 0.42, -Math.PI / 2, Math.PI / 2);
  ctx.lineWidth = e.s * 0.2; ctx.strokeStyle = e.c; ctx.stroke();
  if (e.o.steam) for (const dx of [-0.3, 0.28]) {
    ctx.beginPath();
    ctx.moveTo(e.x + dx * e.s, e.y - e.s * 0.95);
    ctx.bezierCurveTo(e.x + dx * e.s - 9, e.y - e.s * 1.3, e.x + dx * e.s + 9, e.y - e.s * 1.55, e.x + dx * e.s, e.y - e.s * 1.9);
    ctx.lineWidth = 3.4; ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.stroke();
  }
  if (e.o.heart) heart(ctx, e.x, e.y + e.s * 0.12, e.s * 0.3, "#ffffff");
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.12, e.s * 0.34);
}
function paintCake(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.15, e.s * 1.45);
  ell(ctx, e.x, e.y + e.s * 1.02, e.s * 1.5, e.s * 0.28, "#ffffff");
  rr(ctx, e.x - e.s * 1.25, e.y + e.s * 0.05, e.s * 2.5, e.s * 0.95, 10);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, e.x - e.s * 0.92, e.y - e.s * 0.78, e.s * 1.84, e.s * 0.88, 10);
  ctx.fillStyle = e.c2 || "#fff1f2"; ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.x - e.s * 0.92, e.y - e.s * 0.55);
  for (let i = 0; i < 6; i++) ctx.quadraticCurveTo(e.x - e.s * 0.92 + (i + 0.5) * e.s * 0.31, e.y - e.s * 0.18, e.x - e.s * 0.92 + (i + 1) * e.s * 0.31, e.y - e.s * 0.55);
  ctx.lineTo(e.x + e.s * 0.92, e.y - e.s * 0.78);
  ctx.lineTo(e.x - e.s * 0.92, e.y - e.s * 0.78);
  ctx.closePath();
  ctx.fillStyle = "#ffffff"; ctx.fill();
  const n = e.o.cherries ?? 3;
  for (let i = 0; i < n; i++) {
    const cx = e.x + (i - (n - 1) / 2) * e.s * 0.62;
    circ(ctx, cx, e.y - e.s * 0.92, e.s * 0.2, "#e2483d");
    seg(ctx, cx, e.y - e.s * 1.08, cx + 7, e.y - e.s * 1.3, "#2e7d4f", 3);
  }
  if (e.o.candle) {
    rr(ctx, e.x - 5, e.y - e.s * 1.55, 10, e.s * 0.62, 4);
    ctx.fillStyle = "#4dc9ff"; ctx.fill(); ctx.stroke();
    ell(ctx, e.x, e.y - e.s * 1.72, 7, 13, "#ffb703");
  }
}
function paintBread(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 0.78, e.s * 1.3);
  ell(ctx, e.x, e.y, e.s * 1.35, e.s * 0.78, e.c);
  ell(ctx, e.x - e.s * 0.35, e.y - e.s * 0.32, e.s * 0.75, e.s * 0.34, "rgba(255,255,255,0.35)", -0.2);
  const n = e.o.cuts ?? 3;
  for (let i = 0; i < n; i++) {
    seg(ctx, e.x + (i - (n - 1) / 2) * e.s * 0.55 - 8, e.y - e.s * 0.42,
      e.x + (i - (n - 1) / 2) * e.s * 0.55 + 8, e.y - e.s * 0.08, "#a86a2e", 5);
  }
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.18, e.s * 0.4);
}
function paintJar(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.15, e.s * 0.85);
  rr(ctx, e.x - e.s * 0.72, e.y - e.s * 0.72, e.s * 1.44, e.s * 1.85, e.s * 0.34);
  ctx.fillStyle = "rgba(210,240,255,0.55)"; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, e.x - e.s * 0.6, e.y - e.s * 0.05, e.s * 1.2, e.s * 1.05, e.s * 0.26);
  ctx.fillStyle = e.c; ctx.fill();
  const n = e.o.dots ?? 5;
  for (let i = 0; i < n; i++) {
    circ(ctx, e.x + ((i * 37) % 61 - 30) / 30 * e.s * 0.42, e.y + e.s * (0.22 + (i % 3) * 0.28), e.s * 0.13, e.c2 || "#ffffff", false);
  }
  rr(ctx, e.x - e.s * 0.8, e.y - e.s * 1.08, e.s * 1.6, e.s * 0.42, 8);
  ctx.fillStyle = e.o.lid || "#e2483d"; ctx.fill(); ctx.stroke();
  ell(ctx, e.x - e.s * 0.42, e.y + e.s * 0.15, e.s * 0.16, e.s * 0.55, "rgba(255,255,255,0.65)");
}
function paintBook(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.25, e.s * 0.95);
  rr(ctx, e.x - e.s * 0.72, e.y - e.s * 1.15, e.s * 1.44, e.s * 2.3, 8);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.fillRect(e.x + e.s * 0.48, e.y - e.s * 1.02, e.s * 0.16, e.s * 2.04);
  ctx.fillStyle = e.c2 || "#ffd76a";
  ctx.fillRect(e.x - e.s * 0.72, e.y - e.s * 0.92, e.s * 0.2, e.s * 1.84);
  rr(ctx, e.x - e.s * 0.38, e.y - e.s * 0.78, e.s * 0.78, e.s * 0.95, 6);
  ctx.fillStyle = "rgba(255,248,225,0.92)"; ctx.fill(); ctx.stroke();
  if (e.o.glyph) {
    ctx.fillStyle = e.c;
    ctx.font = `900 ${e.s * 0.72}px Georgia, serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(e.o.glyph, e.x, e.y - e.s * 0.28);
  } else star5(ctx, e.x, e.y - e.s * 0.3, e.s * 0.3, e.c);
  seg(ctx, e.x - e.s * 0.34, e.y + e.s * 0.45, e.x + e.s * 0.34, e.y + e.s * 0.45, e.c2 || "#ffd76a", 4);
  seg(ctx, e.x - e.s * 0.34, e.y + e.s * 0.68, e.x + e.s * 0.2, e.y + e.s * 0.68, e.c2 || "#ffd76a", 4);
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.62, e.s * 0.28);
}
function paintSign(ctx, e) {
  seg(ctx, e.x, e.y - e.s * 0.4, e.x, e.y + e.s * 1.6, "#7a5230", 7);
  rr(ctx, e.x - e.s * 1.35, e.y - e.s * 1.35, e.s * 2.7, e.s * 1.15, 12);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, e.x - e.s * 1.18, e.y - e.s * 1.18, e.s * 2.36, e.s * 0.81, 9);
  ctx.lineWidth = 2.4; ctx.strokeStyle = e.c2 || "#fff3c4"; ctx.stroke();
  ctx.fillStyle = e.c2 || "#fff3c4";
  ctx.font = `900 ${e.s * 0.62}px "Trebuchet MS", sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(e.o.text || "OPEN", e.x, e.y - e.s * 0.76);
  circ(ctx, e.x - e.s * 1.18, e.y - e.s * 1.18, 4, "#5a3a1a", false);
  circ(ctx, e.x + e.s * 1.18, e.y - e.s * 1.18, 4, "#5a3a1a", false);
}

function paintHouse(ctx, e) {
  const o = e.o;
  shadow(ctx, e.x, e.y + e.s * 1.55, e.s * 1.6);
  rr(ctx, e.x - e.s * 1.25, e.y - e.s * 0.35, e.s * 2.5, e.s * 1.9, 8);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  poly(ctx, [[e.x - e.s * 1.55, e.y - e.s * 0.3], [e.x + e.s * 1.55, e.y - e.s * 0.3], [e.x, e.y - e.s * 1.65]], e.c2 || "#b8452e");
  if (o.snowRoof) poly(ctx, [[e.x - e.s * 0.95, e.y - e.s * 0.98], [e.x + e.s * 0.95, e.y - e.s * 0.98], [e.x, e.y - e.s * 1.65]], "#ffffff", false);
  if (o.chimney) {
    rr(ctx, e.x + e.s * 0.72, e.y - e.s * 1.62, e.s * 0.42, e.s * 0.85, 5);
    ctx.fillStyle = "#9a5a4a"; ctx.fill(); ctx.stroke();
    if (o.smoke) for (let i = 0; i < 3; i++) {
      circ(ctx, e.x + e.s * (0.95 + i * 0.28), e.y - e.s * (1.85 + i * 0.34), e.s * (0.2 + i * 0.09), "rgba(255,255,255,0.85)", false);
    }
  }
  rr(ctx, e.x - e.s * 0.34, e.y + e.s * 0.42, e.s * 0.68, e.s * 1.13, e.s * 0.3);
  ctx.fillStyle = o.door || "#7a4b21"; ctx.fill(); ctx.stroke();
  circ(ctx, e.x + e.s * 0.18, e.y + e.s * 1.0, 4.5, "#ffd76a");
  if (o.wreath) {
    ctx.beginPath(); ctx.arc(e.x, e.y + e.s * 0.72, e.s * 0.24, 0, Math.PI * 2);
    ctx.lineWidth = e.s * 0.16; ctx.strokeStyle = "#2e7d4f"; ctx.stroke();
    circ(ctx, e.x, e.y + e.s * 0.48, 5, "#e2483d");
  }
  for (const dx of [-0.82, 0.82]) {
    rr(ctx, e.x + dx * e.s - e.s * 0.3, e.y + e.s * 0.08, e.s * 0.6, e.s * 0.62, 6);
    ctx.fillStyle = o.lit ? "#ffe9a8" : "#bfe6ff"; ctx.fill(); ctx.stroke();
    seg(ctx, e.x + dx * e.s, e.y + e.s * 0.08, e.x + dx * e.s, e.y + e.s * 0.7, INK, 2.6);
    seg(ctx, e.x + dx * e.s - e.s * 0.3, e.y + e.s * 0.39, e.x + dx * e.s + e.s * 0.3, e.y + e.s * 0.39, INK, 2.6);
    if (o.shutters) {
      ctx.fillStyle = o.shutters;
      ctx.fillRect(e.x + dx * e.s - e.s * 0.52, e.y + e.s * 0.08, e.s * 0.18, e.s * 0.62);
      ctx.fillRect(e.x + dx * e.s + e.s * 0.34, e.y + e.s * 0.08, e.s * 0.18, e.s * 0.62);
    }
  }
  circ(ctx, e.x, e.y - e.s * 0.62, e.s * 0.26, o.lit ? "#ffe9a8" : "#bfe6ff");
  if (o.awning) {
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i % 2 ? "#ffffff" : (o.awning === true ? "#e2483d" : o.awning);
      ctx.beginPath();
      ctx.moveTo(e.x - e.s * 1.25 + i * e.s * 0.5, e.y + e.s * 0.02);
      ctx.lineTo(e.x - e.s * 1.25 + (i + 1) * e.s * 0.5, e.y + e.s * 0.02);
      ctx.lineTo(e.x - e.s * 1.1 + (i + 1) * e.s * 0.5, e.y + e.s * 0.42);
      ctx.lineTo(e.x - e.s * 1.1 + i * e.s * 0.5, e.y + e.s * 0.42);
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    }
  }
}
function paintBuilding(ctx, e) {
  const o = e.o;
  const w = e.s * 1.7, h = e.s * (o.h || 3.4);
  rr(ctx, e.x - w / 2, e.y - h / 2, w, h, 7);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(e.x - w / 2, e.y - h / 2, w * 0.3, h);
  const cols = o.cols || 3, rows = o.rows || 5;
  const lit = new Set(o.lit || []);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const wx = e.x - w / 2 + (c + 0.5) * (w / cols);
    const wy = e.y - h / 2 + (r + 0.62) * (h / (rows + 0.5));
    rr(ctx, wx - e.s * 0.2, wy - e.s * 0.24, e.s * 0.4, e.s * 0.48, 4);
    ctx.fillStyle = lit.has(r * cols + c) ? "#ffe9a8" : "#27355e";
    ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  }
  if (o.roofSign) {
    rr(ctx, e.x - w * 0.44, e.y - h / 2 - e.s * 0.62, w * 0.88, e.s * 0.58, 8);
    ctx.fillStyle = "#1a1436"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = o.roofSign; ctx.stroke();
    ctx.fillStyle = o.roofSign;
    ctx.font = `900 ${e.s * 0.42}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.shadowColor = o.roofSign; ctx.shadowBlur = 12;
    ctx.fillText(o.text || "HOTEL", e.x, e.y - h / 2 - e.s * 0.32);
    ctx.shadowBlur = 0;
  }
  if (o.antenna) {
    seg(ctx, e.x, e.y - h / 2, e.x, e.y - h / 2 - e.s * 0.9, "#8d99c9", 4);
    circ(ctx, e.x, e.y - h / 2 - e.s * 0.98, 6, "#ff4d6d");
  }
}
function paintNeonSign(ctx, e) {
  rr(ctx, e.x - e.s * 1.45, e.y - e.s * 0.72, e.s * 2.9, e.s * 1.44, 14);
  ctx.fillStyle = "#14102e"; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = e.c;
  ctx.shadowColor = e.c; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
  ctx.fillStyle = e.c;
  ctx.font = `900 ${e.s * 0.78}px "Trebuchet MS", sans-serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.shadowColor = e.c; ctx.shadowBlur = 14;
  ctx.fillText(e.o.text || "OPEN", e.x, e.y + 2);
  ctx.shadowBlur = 0;
  if (e.o.arrow) {
    poly(ctx, [[e.x + e.s * 0.9, e.y + e.s * 1.05], [e.x + e.s * 1.5, e.y + e.s * 1.35], [e.x + e.s * 0.9, e.y + e.s * 1.65]], e.c2 || "#ffd76a");
  }
}
function paintUmbrella(ctx, e) {
  seg(ctx, e.x, e.y - e.s * 0.2, e.x, e.y + e.s * 1.55, "#5a4a3a", 5);
  ctx.beginPath();
  ctx.arc(e.x, e.y + e.s * 0.05, e.s * 1.55, Math.PI, 0);
  for (let i = 0; i < 4; i++) {
    ctx.quadraticCurveTo(e.x + e.s * 1.55 - (i + 0.5) * e.s * 0.775, e.y - e.s * 0.38,
      e.x + e.s * 1.55 - (i + 1) * e.s * 0.775, e.y + e.s * 0.05);
  }
  ctx.closePath();
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(e.x, e.y - e.s * 1.5);
    ctx.quadraticCurveTo(e.x + i * e.s * 0.85, e.y - e.s * 0.8, e.x + i * e.s * 1.15, e.y - e.s * 0.02);
    ctx.lineWidth = 2.6; ctx.strokeStyle = e.c2 || "rgba(255,255,255,0.75)"; ctx.stroke();
  }
  circ(ctx, e.x, e.y - e.s * 1.58, 6, e.c2 || "#ffffff");
  ctx.beginPath();
  ctx.arc(e.x + e.s * 0.22, e.y + e.s * 1.55, e.s * 0.22, 0, Math.PI);
  ctx.lineWidth = 5; ctx.strokeStyle = "#5a4a3a"; ctx.stroke();
  if (e.o.drops) for (let i = 0; i < e.o.drops; i++) {
    seg(ctx, e.x - e.s * 1.3 + i * e.s * 0.65, e.y + e.s * 0.35, e.x - e.s * 1.38 + i * e.s * 0.65, e.y + e.s * 0.72, "#7fd4ff", 3.4);
  }
}
function paintRocket(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 2.0, e.s * 1.1);
  poly(ctx, [[e.x - e.s * 0.62, e.y + e.s * 0.7], [e.x - e.s * 1.35, e.y + e.s * 1.65], [e.x - e.s * 0.45, e.y + e.s * 1.55]], e.c2 || "#e2483d");
  poly(ctx, [[e.x + e.s * 0.62, e.y + e.s * 0.7], [e.x + e.s * 1.35, e.y + e.s * 1.65], [e.x + e.s * 0.45, e.y + e.s * 1.55]], e.c2 || "#e2483d");
  ctx.beginPath();
  ctx.moveTo(e.x, e.y - e.s * 2.1);
  ctx.bezierCurveTo(e.x + e.s * 0.85, e.y - e.s * 1.1, e.x + e.s * 0.72, e.y + e.s * 0.8, e.x + e.s * 0.55, e.y + e.s * 1.55);
  ctx.lineTo(e.x - e.s * 0.55, e.y + e.s * 1.55);
  ctx.bezierCurveTo(e.x - e.s * 0.72, e.y + e.s * 0.8, e.x - e.s * 0.85, e.y - e.s * 1.1, e.x, e.y - e.s * 2.1);
  ctx.closePath();
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.x, e.y - e.s * 2.1);
  ctx.bezierCurveTo(e.x + e.s * 0.5, e.y - e.s * 1.55, e.x + e.s * 0.68, e.y - e.s * 1.1, e.x + e.s * 0.72, e.y - e.s * 0.82);
  ctx.lineTo(e.x - e.s * 0.72, e.y - e.s * 0.82);
  ctx.bezierCurveTo(e.x - e.s * 0.68, e.y - e.s * 1.1, e.x - e.s * 0.5, e.y - e.s * 1.55, e.x, e.y - e.s * 2.1);
  ctx.closePath();
  ctx.fillStyle = e.c2 || "#e2483d"; ctx.fill();
  circ(ctx, e.x, e.y - e.s * 0.25, e.s * 0.42, "#bfe6ff");
  circ(ctx, e.x - e.s * 0.14, e.y - e.s * 0.38, e.s * 0.15, "#ffffff", false);
  if (e.o.face) face(ctx, e.x, e.y - e.s * 0.22, e.s * 0.3);
  star5(ctx, e.x, e.y + e.s * 0.62, e.s * 0.34, e.c2 || "#e2483d");
  ctx.fillStyle = "#8d99c9";
  ctx.fillRect(e.x - e.s * 0.55, e.y + e.s * 1.28, e.s * 1.1, e.s * 0.27);
  if (e.o.flame) {
    poly(ctx, [[e.x - e.s * 0.42, e.y + e.s * 1.6], [e.x + e.s * 0.42, e.y + e.s * 1.6], [e.x, e.y + e.s * 2.6]], "#ff9a3d");
    poly(ctx, [[e.x - e.s * 0.24, e.y + e.s * 1.6], [e.x + e.s * 0.24, e.y + e.s * 1.6], [e.x, e.y + e.s * 2.25]], "#ffd76a", false);
  }
}
function paintPlanet(ctx, e) {
  if (e.o.ring) {
    ctx.beginPath();
    ctx.ellipse(e.x, e.y, e.s * 1.75, e.s * 0.48, -0.32, 0, Math.PI * 2);
    ctx.lineWidth = e.s * 0.3; ctx.strokeStyle = e.c2 || "#ffd76a"; ctx.stroke();
  }
  circ(ctx, e.x, e.y, e.s, e.c);
  ctx.save();
  ctx.beginPath(); ctx.arc(e.x, e.y, e.s, 0, Math.PI * 2); ctx.clip();
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(255,255,255,${0.24 - i * 0.05})`;
    ctx.fillRect(e.x - e.s, e.y - e.s * (0.55 - i * 0.5), e.s * 2, e.s * 0.24);
  }
  circ(ctx, e.x + e.s * 0.42, e.y + e.s * 0.38, e.s * 0.2, "rgba(0,0,0,0.16)", false);
  circ(ctx, e.x - e.s * 0.5, e.y + e.s * 0.12, e.s * 0.14, "rgba(0,0,0,0.16)", false);
  ctx.restore();
  if (e.o.ring) {
    ctx.beginPath();
    ctx.ellipse(e.x, e.y, e.s * 1.75, e.s * 0.48, -0.32, 0.05 * Math.PI, 0.95 * Math.PI);
    ctx.lineWidth = e.s * 0.3; ctx.strokeStyle = e.c2 || "#ffd76a"; ctx.stroke();
  }
  if (e.o.face) face(ctx, e.x, e.y, e.s * 0.5);
}
function paintDome(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.15, e.s * 1.7);
  rr(ctx, e.x - e.s * 1.6, e.y + e.s * 0.55, e.s * 3.2, e.s * 0.6, 10);
  ctx.fillStyle = "#8d99c9"; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath();
  ctx.arc(e.x, e.y + e.s * 0.6, e.s * 1.55, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = e.c; ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(e.x, e.y + e.s * 0.6, e.s * 0.95, e.s * 1.55, 0, Math.PI, 0);
  ctx.lineWidth = 2.6; ctx.strokeStyle = "rgba(70,90,140,0.6)"; ctx.stroke();
  seg(ctx, e.x - e.s * 1.55, e.y + e.s * 0.6, e.x + e.s * 1.55, e.y + e.s * 0.6, "rgba(70,90,140,0.6)", 3);
  ell(ctx, e.x - e.s * 0.72, e.y - e.s * 0.55, e.s * 0.5, e.s * 0.22, "rgba(255,255,255,0.65)", -0.55);
  rr(ctx, e.x - e.s * 0.34, e.y - e.s * 0.05, e.s * 0.68, e.s * 0.62, e.s * 0.3);
  ctx.fillStyle = e.o.door || "#ffd76a"; ctx.fill(); ctx.stroke();
  circ(ctx, e.x + e.s * 0.82, e.y - e.s * 0.18, e.s * 0.26, "#ffe9a8");
  circ(ctx, e.x - e.s * 0.92, e.y + e.s * 0.12, e.s * 0.2, "#ffe9a8");
  if (e.o.antenna) {
    seg(ctx, e.x, e.y - e.s * 0.95, e.x, e.y - e.s * 1.75, "#8d99c9", 4);
    circ(ctx, e.x, e.y - e.s * 1.85, 7, "#ff4d6d");
  }
}
function paintAlien(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.6, e.s * 0.8);
  rr(ctx, e.x - e.s * 0.55, e.y + e.s * 0.25, e.s * 1.1, e.s * 1.05, e.s * 0.42);
  ctx.fillStyle = e.c2 || "#7a5fd0"; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  seg(ctx, e.x - e.s * 0.5, e.y + e.s * 0.5, e.x - e.s * 1.05, e.y + e.s * 1.0, e.c, e.s * 0.26);
  seg(ctx, e.x + e.s * 0.5, e.y + e.s * 0.5, e.x + e.s * 1.05, e.y + e.s * (e.o.wave ? -0.35 : 1.0), e.c, e.s * 0.26);
  circ(ctx, e.x - e.s * 1.08, e.y + e.s * 1.05, e.s * 0.2, e.c);
  circ(ctx, e.x + e.s * 1.08, e.y + e.s * (e.o.wave ? -0.42 : 1.05), e.s * 0.2, e.c);
  ell(ctx, e.x, e.y - e.s * 0.62, e.s * 0.78, e.s * 0.92, e.c);
  ell(ctx, e.x - e.s * 0.34, e.y - e.s * 0.72, e.s * 0.2, e.s * 0.34, "#1d2a52", -0.35);
  ell(ctx, e.x + e.s * 0.34, e.y - e.s * 0.72, e.s * 0.2, e.s * 0.34, "#1d2a52", 0.35);
  circ(ctx, e.x - e.s * 0.28, e.y - e.s * 0.85, 3.4, "#ffffff", false);
  circ(ctx, e.x + e.s * 0.4, e.y - e.s * 0.85, 3.4, "#ffffff", false);
  ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 0.32, e.s * 0.24, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 3; ctx.strokeStyle = "#1d2a52"; ctx.stroke();
  for (const d of [-1, 1]) {
    seg(ctx, e.x + d * e.s * 0.3, e.y - e.s * 1.42, e.x + d * e.s * 0.52, e.y - e.s * 1.95, e.c, 5);
    circ(ctx, e.x + d * e.s * 0.55, e.y - e.s * 2.02, e.s * 0.16, e.o.tip || "#ffd76a");
  }
  star5(ctx, e.x, e.y + e.s * 0.72, e.s * 0.3, "#ffd76a");
}
function paintPumpkin(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 0.95, e.s * 1.1);
  ell(ctx, e.x, e.y, e.s * 1.12, e.s * 0.92, e.c);
  for (const k of [-0.62, -0.3, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(e.x + k * e.s * 0.8, e.y, e.s * 0.42, e.s * 0.9, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2.4; ctx.strokeStyle = "rgba(150,70,10,0.5)"; ctx.stroke();
  }
  rr(ctx, e.x - e.s * 0.14, e.y - e.s * 1.28, e.s * 0.28, e.s * 0.48, 6);
  ctx.fillStyle = "#2e7d4f"; ctx.fill(); ctx.strokeStyle = INK; ctx.stroke();
  if (e.o.face) {
    poly(ctx, [[e.x - e.s * 0.55, e.y - e.s * 0.28], [e.x - e.s * 0.18, e.y - e.s * 0.28], [e.x - e.s * 0.37, e.y - e.s * 0.62]], "#ffe9a8");
    poly(ctx, [[e.x + e.s * 0.18, e.y - e.s * 0.28], [e.x + e.s * 0.55, e.y - e.s * 0.28], [e.x + e.s * 0.37, e.y - e.s * 0.62]], "#ffe9a8");
    poly(ctx, [[e.x - e.s * 0.62, e.y + e.s * 0.28], [e.x - e.s * 0.3, e.y + e.s * 0.55], [e.x, e.y + e.s * 0.3],
      [e.x + e.s * 0.3, e.y + e.s * 0.55], [e.x + e.s * 0.62, e.y + e.s * 0.28],
      [e.x + e.s * 0.4, e.y + e.s * 0.72], [e.x - e.s * 0.4, e.y + e.s * 0.72]], "#ffe9a8");
  }
}
function paintScarecrow(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 2.05, e.s);
  seg(ctx, e.x, e.y - e.s * 0.4, e.x, e.y + e.s * 2.05, "#7a5230", 7);
  seg(ctx, e.x - e.s * 1.45, e.y + e.s * 0.25, e.x + e.s * 1.45, e.y + e.s * 0.05, "#7a5230", 6);
  rr(ctx, e.x - e.s * 0.62, e.y - e.s * 0.25, e.s * 1.24, e.s * 1.35, 10);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 3; i++) seg(ctx, e.x - e.s * 0.62, e.y + e.s * (0.15 + i * 0.4), e.x + e.s * 0.62, e.y + e.s * (0.15 + i * 0.4), e.c2 || "#ffffff", 5);
  for (const d of [-1, 1]) {
    seg(ctx, e.x + d * e.s * 0.55, e.y + e.s * 0.18, e.x + d * e.s * 1.42, e.y + e.s * (d < 0 ? 0.28 : 0.08), e.c, e.s * 0.34);
    for (let i = 0; i < 4; i++) seg(ctx, e.x + d * e.s * 1.42, e.y + e.s * (d < 0 ? 0.28 : 0.08),
      e.x + d * e.s * (1.62 + i * 0.07), e.y + e.s * (0.5 - i * 0.16), "#e8c860", 4);
  }
  circ(ctx, e.x, e.y - e.s * 0.82, e.s * 0.58, "#f2d49b");
  face(ctx, e.x, e.y - e.s * 0.8, e.s * 0.42);
  ell(ctx, e.x, e.y - e.s * 1.28, e.s * 1.0, e.s * 0.22, "#e8c860");
  ctx.beginPath(); ctx.arc(e.x, e.y - e.s * 1.28, e.s * 0.55, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = "#e8c860"; ctx.fill(); ctx.stroke();
  if (e.o.patch) {
    rr(ctx, e.x - e.s * 0.45, e.y + e.s * 0.62, e.s * 0.42, e.s * 0.42, 5);
    ctx.fillStyle = e.o.patch; ctx.fill(); ctx.stroke();
  }
}
function paintTent(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.25, e.s * 1.9);
  poly(ctx, [[e.x - e.s * 1.9, e.y + e.s * 1.25], [e.x + e.s * 1.9, e.y + e.s * 1.25], [e.x, e.y - e.s * 1.45]], e.c);
  poly(ctx, [[e.x, e.y - e.s * 1.45], [e.x + e.s * 1.9, e.y + e.s * 1.25], [e.x + e.s * 0.55, e.y + e.s * 1.25]], "rgba(0,0,0,0.16)", false);
  poly(ctx, [[e.x - e.s * 0.62, e.y + e.s * 1.25], [e.x + e.s * 0.62, e.y + e.s * 1.25], [e.x, e.y - e.s * 0.35]], e.c2 || "#3d2c50");
  if (e.o.flag) {
    seg(ctx, e.x, e.y - e.s * 1.45, e.x, e.y - e.s * 2.05, "#7a5230", 4);
    poly(ctx, [[e.x, e.y - e.s * 2.05], [e.x + e.s * 0.8, e.y - e.s * 1.88], [e.x, e.y - e.s * 1.68]], e.o.flag);
  }
  if (e.o.stripes) for (let i = 1; i <= 2; i++) {
    seg(ctx, e.x - e.s * (1.9 - i * 0.55), e.y + e.s * (1.25 - i * 0.72), e.x + e.s * (1.9 - i * 0.55), e.y + e.s * (1.25 - i * 0.72), "rgba(255,255,255,0.55)", 6);
  }
}
function paintSkiLift(ctx, e) {
  seg(ctx, e.x - e.s * 2.4, e.y - e.s * 1.5, e.x + e.s * 2.4, e.y - e.s * 1.9, "#5a6a8a", 4);
  seg(ctx, e.x, e.y - e.s * 1.72, e.x, e.y - e.s * 0.75, "#5a6a8a", 5);
  rr(ctx, e.x - e.s * 0.85, e.y - e.s * 0.78, e.s * 1.7, e.s * 1.55, 14);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, e.x - e.s * 0.62, e.y - e.s * 0.55, e.s * 1.24, e.s * 0.72, 9);
  ctx.fillStyle = "#bfe6ff"; ctx.fill(); ctx.stroke();
  face(ctx, e.x, e.y - e.s * 0.18, e.s * 0.34);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(e.x - e.s * 0.85, e.y + e.s * 0.5, e.s * 1.7, e.s * 0.27);
}
function paintCar(ctx, e) {
  const f = e.o.flip ? -1 : 1;
  shadow(ctx, e.x, e.y + e.s * 0.95, e.s * 1.9);
  rr(ctx, e.x - e.s * 1.85, e.y - e.s * 0.25, e.s * 3.7, e.s * 0.95, e.s * 0.42);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  poly(ctx, [[e.x - e.s * 1.05, e.y - e.s * 0.22], [e.x - e.s * 0.62, e.y - e.s * 1.05],
    [e.x + e.s * 0.72, e.y - e.s * 1.05], [e.x + e.s * 1.25, e.y - e.s * 0.22]], e.c);
  rr(ctx, e.x - e.s * 0.52, e.y - e.s * 0.92, e.s * 0.62, e.s * 0.58, 7);
  ctx.fillStyle = "#bfe6ff"; ctx.fill(); ctx.stroke();
  rr(ctx, e.x + e.s * 0.22, e.y - e.s * 0.92, e.s * 0.62, e.s * 0.58, 7);
  ctx.fillStyle = "#bfe6ff"; ctx.fill(); ctx.stroke();
  if (e.o.driver) face(ctx, e.x - e.s * 0.2, e.y - e.s * 0.62, e.s * 0.3);
  circ(ctx, e.x + f * e.s * 1.72, e.y + e.s * 0.18, e.s * 0.2, "#ffe9a8");
  circ(ctx, e.x - f * e.s * 1.72, e.y + e.s * 0.18, e.s * 0.16, "#ff4d6d");
  seg(ctx, e.x + e.s * 0.42, e.y + e.s * 0.05, e.x + e.s * 0.78, e.y + e.s * 0.05, "#2b2135", 5);
  for (const dx of [-1.15, 1.15]) {
    circ(ctx, e.x + dx * e.s, e.y + e.s * 0.72, e.s * 0.42, "#2b2135");
    circ(ctx, e.x + dx * e.s, e.y + e.s * 0.72, e.s * 0.2, "#cfd8ec");
    circ(ctx, e.x + dx * e.s, e.y + e.s * 0.72, e.s * 0.08, "#5a6a8a", false);
  }
  if (e.o.taxi) {
    rr(ctx, e.x - e.s * 0.42, e.y - e.s * 1.42, e.s * 0.84, e.s * 0.38, 6);
    ctx.fillStyle = "#ffd76a"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#2b2135";
    ctx.font = `900 ${e.s * 0.3}px "Trebuchet MS", sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("TAXI", e.x, e.y - e.s * 1.22);
  }
}
function paintBicycle(ctx, e) {
  for (const dx of [-1.05, 1.05]) {
    ctx.beginPath(); ctx.arc(e.x + dx * e.s, e.y + e.s * 0.55, e.s * 0.62, 0, Math.PI * 2);
    ctx.lineWidth = 5; ctx.strokeStyle = "#2b2135"; ctx.stroke();
    circ(ctx, e.x + dx * e.s, e.y + e.s * 0.55, 5, "#8d99c9");
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      seg(ctx, e.x + dx * e.s - Math.cos(a) * e.s * 0.58, e.y + e.s * 0.55 - Math.sin(a) * e.s * 0.58,
        e.x + dx * e.s + Math.cos(a) * e.s * 0.58, e.y + e.s * 0.55 + Math.sin(a) * e.s * 0.58, "rgba(141,153,201,0.7)", 2);
    }
  }
  seg(ctx, e.x - e.s * 1.05, e.y + e.s * 0.55, e.x - e.s * 0.25, e.y - e.s * 0.55, e.c, 6);
  seg(ctx, e.x - e.s * 0.25, e.y - e.s * 0.55, e.x + e.s * 0.75, e.y - e.s * 0.48, e.c, 6);
  seg(ctx, e.x + e.s * 0.75, e.y - e.s * 0.48, e.x + e.s * 1.05, e.y + e.s * 0.55, e.c, 6);
  seg(ctx, e.x - e.s * 0.05, e.y + e.s * 0.55, e.x - e.s * 0.25, e.y - e.s * 0.55, e.c, 6);
  seg(ctx, e.x - e.s * 0.05, e.y + e.s * 0.55, e.x + e.s * 0.75, e.y - e.s * 0.48, e.c, 6);
  seg(ctx, e.x - e.s * 0.48, e.y - e.s * 0.68, e.x - e.s * 0.02, e.y - e.s * 0.68, "#5a3a1a", 7);
  seg(ctx, e.x + e.s * 0.62, e.y - e.s * 0.85, e.x + e.s * 0.95, e.y - e.s * 0.72, "#2b2135", 5);
  if (e.o.basket) {
    poly(ctx, [[e.x + e.s * 0.95, e.y - e.s * 0.55], [e.x + e.s * 1.62, e.y - e.s * 0.55],
      [e.x + e.s * 1.5, e.y + e.s * 0.12], [e.x + e.s * 1.05, e.y + e.s * 0.12]], "#b07a3f");
    circ(ctx, e.x + e.s * 1.18, e.y - e.s * 0.62, e.s * 0.17, "#ff7ab8");
    circ(ctx, e.x + e.s * 1.42, e.y - e.s * 0.66, e.s * 0.17, "#ffd76a");
  }
}
function paintGlobe(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.55, e.s * 0.95);
  seg(ctx, e.x, e.y + e.s * 1.05, e.x, e.y + e.s * 1.42, "#8a5a2b", 7);
  ell(ctx, e.x, e.y + e.s * 1.5, e.s * 0.85, e.s * 0.2, "#8a5a2b");
  circ(ctx, e.x, e.y, e.s * 1.05, e.c);
  ctx.save();
  ctx.beginPath(); ctx.arc(e.x, e.y, e.s * 1.05, 0, Math.PI * 2); ctx.clip();
  ell(ctx, e.x - e.s * 0.45, e.y - e.s * 0.35, e.s * 0.5, e.s * 0.36, e.c2 || "#3fae6a", 0.4);
  ell(ctx, e.x + e.s * 0.5, e.y + e.s * 0.3, e.s * 0.55, e.s * 0.4, e.c2 || "#3fae6a", -0.3);
  ell(ctx, e.x - e.s * 0.15, e.y + e.s * 0.68, e.s * 0.4, e.s * 0.26, e.c2 || "#3fae6a", 0.2);
  for (const k of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(e.x, e.y, Math.abs(k) * e.s * 1.7 + 4, e.s * 1.05, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(e.x, e.y, e.s * 1.22, e.s * 1.22, 0, Math.PI * 0.72, Math.PI * 1.62);
  ctx.lineWidth = 5; ctx.strokeStyle = "#c9973f"; ctx.stroke();
}
function paintTeapot(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 0.95, e.s * 1.25);
  ell(ctx, e.x, e.y + e.s * 0.18, e.s * 1.08, e.s * 0.82, e.c);
  poly(ctx, [[e.x - e.s * 0.92, e.y], [e.x - e.s * 1.72, e.y - e.s * 0.62], [e.x - e.s * 1.5, e.y + e.s * 0.28], [e.x - e.s * 0.95, e.y + e.s * 0.42]], e.c);
  ctx.beginPath();
  ctx.arc(e.x + e.s * 1.18, e.y + e.s * 0.12, e.s * 0.52, -Math.PI / 2, Math.PI / 2);
  ctx.lineWidth = e.s * 0.2; ctx.strokeStyle = e.c; ctx.stroke();
  ell(ctx, e.x, e.y - e.s * 0.62, e.s * 0.55, e.s * 0.2, e.c2 || "#ffffff");
  circ(ctx, e.x, e.y - e.s * 0.85, e.s * 0.2, e.c2 || "#ffd76a");
  if (e.o.dots) for (let i = 0; i < e.o.dots; i++) {
    circ(ctx, e.x + ((i * 43) % 81 - 40) / 40 * e.s * 0.62, e.y + e.s * (0.02 + (i % 3) * 0.3), e.s * 0.11, "#ffffff", false);
  }
  if (e.o.steam) {
    ctx.beginPath();
    ctx.moveTo(e.x - e.s * 1.62, e.y - e.s * 0.78);
    ctx.bezierCurveTo(e.x - e.s * 1.85, e.y - e.s * 1.1, e.x - e.s * 1.45, e.y - e.s * 1.3, e.x - e.s * 1.65, e.y - e.s * 1.65);
    ctx.lineWidth = 3.4; ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.stroke();
  }
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.2, e.s * 0.42);
}
function paintClock(ctx, e) {
  circ(ctx, e.x, e.y, e.s, e.c);
  circ(ctx, e.x, e.y, e.s * 0.84, "#fff8ec");
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    seg(ctx, e.x + Math.cos(a) * e.s * 0.68, e.y + Math.sin(a) * e.s * 0.68,
      e.x + Math.cos(a) * e.s * 0.8, e.y + Math.sin(a) * e.s * 0.8, "#5a4a3a", i % 3 === 0 ? 4.5 : 2.4);
  }
  const hourA = ((e.o.hour ?? 10) % 12) * Math.PI / 6 - Math.PI / 2;
  const minA = ((e.o.minute ?? 10) % 60) * Math.PI / 30 - Math.PI / 2;
  seg(ctx, e.x, e.y, e.x + Math.cos(hourA) * e.s * 0.45, e.y + Math.sin(hourA) * e.s * 0.45, "#2b2135", 6);
  seg(ctx, e.x, e.y, e.x + Math.cos(minA) * e.s * 0.68, e.y + Math.sin(minA) * e.s * 0.68, "#2b2135", 4);
  circ(ctx, e.x, e.y, e.s * 0.1, "#e2483d");
  if (e.o.bells) {
    circ(ctx, e.x - e.s * 0.72, e.y - e.s * 0.82, e.s * 0.34, "#ffd76a");
    circ(ctx, e.x + e.s * 0.72, e.y - e.s * 0.82, e.s * 0.34, "#ffd76a");
    seg(ctx, e.x - e.s * 0.5, e.y + e.s * 0.9, e.x - e.s * 0.72, e.y + e.s * 1.3, "#5a4a3a", 5);
    seg(ctx, e.x + e.s * 0.5, e.y + e.s * 0.9, e.x + e.s * 0.72, e.y + e.s * 1.3, "#5a4a3a", 5);
  }
}
function paintKite(ctx, e) {
  poly(ctx, [[e.x, e.y - e.s * 1.35], [e.x + e.s * 0.95, e.y], [e.x, e.y + e.s * 1.55], [e.x - e.s * 0.95, e.y]], e.c);
  poly(ctx, [[e.x, e.y - e.s * 1.35], [e.x + e.s * 0.95, e.y], [e.x, e.y]], e.c2 || "#ffd76a", false);
  poly(ctx, [[e.x, e.y + e.s * 1.55], [e.x - e.s * 0.95, e.y], [e.x, e.y]], "rgba(255,255,255,0.4)", false);
  seg(ctx, e.x, e.y - e.s * 1.35, e.x, e.y + e.s * 1.55, "rgba(60,40,20,0.55)", 3);
  seg(ctx, e.x - e.s * 0.95, e.y, e.x + e.s * 0.95, e.y, "rgba(60,40,20,0.55)", 3);
  ctx.beginPath();
  ctx.moveTo(e.x, e.y + e.s * 1.55);
  ctx.bezierCurveTo(e.x - e.s * 0.7, e.y + e.s * 2.1, e.x + e.s * 0.6, e.y + e.s * 2.5, e.x - e.s * 0.3, e.y + e.s * 3.1);
  ctx.lineWidth = 2.6; ctx.strokeStyle = "rgba(40,30,60,0.7)"; ctx.stroke();
  const cols = ["#e2483d", "#ffd76a", "#4dc9ff", "#7ee2c0"];
  const n = e.o.bows ?? 3;
  for (let i = 0; i < n; i++) {
    const bx = e.x + (i % 2 ? e.s * 0.32 : -e.s * 0.32);
    const by = e.y + e.s * (1.95 + i * 0.45);
    poly(ctx, [[bx, by], [bx - 15, by - 9], [bx - 15, by + 9]], cols[i % 4]);
    poly(ctx, [[bx, by], [bx + 15, by - 9], [bx + 15, by + 9]], cols[i % 4]);
  }
  if (e.o.face) face(ctx, e.x, e.y, e.s * 0.36);
}
function paintGift(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.05, e.s * 1.05);
  rr(ctx, e.x - e.s * 0.95, e.y - e.s * 0.55, e.s * 1.9, e.s * 1.6, 8);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  rr(ctx, e.x - e.s * 1.08, e.y - e.s * 0.92, e.s * 2.16, e.s * 0.45, 8);
  ctx.fillStyle = e.c; ctx.fill(); ctx.stroke();
  ctx.fillStyle = e.c2 || "#ffd76a";
  ctx.fillRect(e.x - e.s * 0.17, e.y - e.s * 0.92, e.s * 0.34, e.s * 1.97);
  ell(ctx, e.x - e.s * 0.42, e.y - e.s * 1.18, e.s * 0.44, e.s * 0.24, e.c2 || "#ffd76a", -0.55);
  ell(ctx, e.x + e.s * 0.42, e.y - e.s * 1.18, e.s * 0.44, e.s * 0.24, e.c2 || "#ffd76a", 0.55);
  circ(ctx, e.x, e.y - e.s * 1.05, e.s * 0.17, e.c2 || "#ffd76a");
  if (e.o.dots) for (let i = 0; i < e.o.dots; i++) {
    circ(ctx, e.x + ((i * 47) % 101 - 50) / 50 * e.s * 0.68, e.y + e.s * (-0.15 + (i % 3) * 0.42), e.s * 0.1, "rgba(255,255,255,0.75)", false);
  }
}
function paintSnowflake(ctx, e) {
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + (e.o.rot || 0);
    const tx = e.x + Math.cos(a) * e.s, ty = e.y + Math.sin(a) * e.s;
    seg(ctx, e.x, e.y, tx, ty, e.c, 4);
    for (const d of [-0.7, 0.7]) {
      const bx = e.x + Math.cos(a) * e.s * 0.62, by = e.y + Math.sin(a) * e.s * 0.62;
      seg(ctx, bx, by, bx + Math.cos(a + d) * e.s * 0.36, by + Math.sin(a + d) * e.s * 0.36, e.c, 3.2);
    }
  }
  circ(ctx, e.x, e.y, e.s * 0.14, e.c, false);
}
function paintBubble(ctx, e) {
  ctx.beginPath(); ctx.arc(e.x, e.y, e.s, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(190,235,255,0.28)"; ctx.fill();
  ctx.lineWidth = 2.6; ctx.strokeStyle = "rgba(220,245,255,0.9)"; ctx.stroke();
  ell(ctx, e.x - e.s * 0.38, e.y - e.s * 0.42, e.s * 0.3, e.s * 0.16, "rgba(255,255,255,0.85)", -0.6);
}
function paintGem(ctx, e) {
  poly(ctx, [[e.x - e.s, e.y - e.s * 0.35], [e.x - e.s * 0.45, e.y - e.s * 0.95],
    [e.x + e.s * 0.45, e.y - e.s * 0.95], [e.x + e.s, e.y - e.s * 0.35], [e.x, e.y + e.s * 1.15]], e.c);
  poly(ctx, [[e.x - e.s, e.y - e.s * 0.35], [e.x + e.s, e.y - e.s * 0.35], [e.x, e.y + e.s * 1.15]], "rgba(255,255,255,0.28)", false);
  seg(ctx, e.x - e.s, e.y - e.s * 0.35, e.x + e.s, e.y - e.s * 0.35, "rgba(255,255,255,0.8)", 3);
  seg(ctx, e.x - e.s * 0.45, e.y - e.s * 0.95, e.x, e.y + e.s * 1.15, "rgba(255,255,255,0.55)", 2.6);
  seg(ctx, e.x + e.s * 0.45, e.y - e.s * 0.95, e.x, e.y + e.s * 1.15, "rgba(255,255,255,0.55)", 2.6);
  star5(ctx, e.x - e.s * 0.42, e.y - e.s * 0.62, e.s * 0.2, "#ffffff");
}
function paintTelescope(ctx, e) {
  seg(ctx, e.x - e.s * 0.2, e.y + e.s * 0.35, e.x - e.s * 1.0, e.y + e.s * 1.75, "#5a4a3a", 6);
  seg(ctx, e.x - e.s * 0.2, e.y + e.s * 0.35, e.x + e.s * 0.55, e.y + e.s * 1.75, "#5a4a3a", 6);
  seg(ctx, e.x - e.s * 0.2, e.y + e.s * 0.35, e.x - e.s * 0.25, e.y + e.s * 1.75, "#5a4a3a", 6);
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.rotate(-0.62);
  rr(ctx, -e.s * 1.55, -e.s * 0.34, e.s * 3.1, e.s * 0.68, e.s * 0.3);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = e.c2 || "#ffd76a";
  ctx.fillRect(e.s * 1.05, -e.s * 0.34, e.s * 0.3, e.s * 0.68);
  ctx.fillRect(-e.s * 1.1, -e.s * 0.34, e.s * 0.24, e.s * 0.68);
  ell(ctx, e.x * 0 + e.s * 1.58, 0, e.s * 0.14, e.s * 0.34, "#bfe6ff");
  ctx.restore();
  circ(ctx, e.x - e.s * 0.2, e.y + e.s * 0.35, e.s * 0.2, "#ffd76a");
}
function paintWitchHatProp(ctx, e) {
  ell(ctx, e.x, e.y + e.s * 0.75, e.s * 1.35, e.s * 0.32, e.c);
  poly(ctx, [[e.x - e.s * 0.72, e.y + e.s * 0.75], [e.x + e.s * 0.72, e.y + e.s * 0.75],
    [e.x + e.s * 0.55, e.y - e.s * 0.7], [e.x + e.s * 1.15, e.y - e.s * 1.35],
    [e.x + e.s * 0.1, e.y - e.s * 1.15], [e.x - e.s * 0.35, e.y - e.s * 0.55]], e.c);
  ctx.fillStyle = e.c2 || "#ffd76a";
  ctx.fillRect(e.x - e.s * 0.68, e.y + e.s * 0.42, e.s * 1.36, e.s * 0.3);
  star5(ctx, e.x + e.s * 0.1, e.y - e.s * 0.25, e.s * 0.26, "#ffd76a");
}
function paintCauldron(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.25, e.s * 1.25);
  ell(ctx, e.x, e.y + e.s * 0.35, e.s * 1.2, e.s * 0.95, e.c);
  ell(ctx, e.x, e.y - e.s * 0.42, e.s * 1.05, e.s * 0.34, "#2b2135");
  ell(ctx, e.x, e.y - e.s * 0.45, e.s * 0.92, e.s * 0.27, e.c2 || "#7ee2a0");
  const n = e.o.bubbles ?? 4;
  for (let i = 0; i < n; i++) {
    circ(ctx, e.x + ((i * 41) % 91 - 45) / 45 * e.s * 0.62, e.y - e.s * (0.62 + (i % 3) * 0.3), e.s * (0.13 + (i % 2) * 0.07), e.c2 || "#7ee2a0");
  }
  seg(ctx, e.x + e.s * 0.55, e.y - e.s * 0.5, e.x + e.s * 1.25, e.y - e.s * 1.5, "#8a5a2b", 8);
  ell(ctx, e.x + e.s * 1.32, e.y - e.s * 1.58, e.s * 0.26, e.s * 0.17, "#8a5a2b", -0.7);
  for (const dx of [-0.62, 0.62]) seg(ctx, e.x + dx * e.s, e.y + e.s * 1.05, e.x + dx * e.s * 1.25, e.y + e.s * 1.42, "#2b2135", 7);
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.42, e.s * 0.44);
}
function paintBroom(ctx, e) {
  seg(ctx, e.x - e.s * 0.9, e.y - e.s * 1.55, e.x + e.s * 0.45, e.y + e.s * 0.55, "#8a5a2b", 7);
  for (let i = 0; i < 6; i++) {
    seg(ctx, e.x + e.s * 0.45, e.y + e.s * 0.55,
      e.x + e.s * (0.75 + i * 0.16), e.y + e.s * (1.55 - Math.abs(i - 2.5) * 0.14), "#e8c860", 7);
  }
  seg(ctx, e.x + e.s * 0.32, e.y + e.s * 0.38, e.x + e.s * 0.72, e.y + e.s * 0.78, "#e2483d", 9);
}
function paintSki(ctx, e) {
  for (const d of [-0.32, 0.32]) {
    ctx.beginPath();
    ctx.moveTo(e.x - e.s * 1.5, e.y + d * e.s);
    ctx.lineTo(e.x + e.s * 1.25, e.y + d * e.s - e.s * 0.35);
    ctx.quadraticCurveTo(e.x + e.s * 1.62, e.y + d * e.s - e.s * 0.42, e.x + e.s * 1.66, e.y + d * e.s - e.s * 0.78);
    ctx.lineWidth = 7; ctx.strokeStyle = e.c; ctx.lineCap = "round"; ctx.stroke();
    rr(ctx, e.x - e.s * 0.18, e.y + d * e.s - e.s * 0.32, e.s * 0.5, e.s * 0.2, 5);
    ctx.fillStyle = "#2b2135"; ctx.fill();
  }
  seg(ctx, e.x - e.s * 0.9, e.y - e.s * 1.15, e.x - e.s * 0.55, e.y + e.s * 0.35, "#8d99c9", 4);
  seg(ctx, e.x + e.s * 0.75, e.y - e.s * 1.3, e.x + e.s * 1.05, e.y + e.s * 0.1, "#8d99c9", 4);
  circ(ctx, e.x - e.s * 0.92, e.y - e.s * 1.2, 6, "#2b2135");
  circ(ctx, e.x + e.s * 0.73, e.y - e.s * 1.35, 6, "#2b2135");
}
function paintBarrel(ctx, e) {
  shadow(ctx, e.x, e.y + e.s * 1.25, e.s * 0.95);
  rr(ctx, e.x - e.s * 0.82, e.y - e.s * 1.1, e.s * 1.64, e.s * 2.3, e.s * 0.42);
  ctx.fillStyle = e.c; ctx.fill(); ctx.lineWidth = 2.8; ctx.strokeStyle = INK; ctx.stroke();
  for (const k of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(e.x + k * e.s, e.y + e.s * 0.05, e.s * 0.34, e.s * 1.12, 0, 0, Math.PI * 2);
    ctx.lineWidth = 2.4; ctx.strokeStyle = "rgba(90,58,26,0.55)"; ctx.stroke();
  }
  for (const dy of [-0.78, 0.05, 0.88]) {
    ctx.fillStyle = "#5a4a3a";
    ctx.fillRect(e.x - e.s * 0.82, e.y + dy * e.s - 5, e.s * 1.64, 10);
  }
  if (e.o.face) face(ctx, e.x, e.y + e.s * 0.05, e.s * 0.4);
}
function paintParrot(ctx, e) {
  const f = e.o.flip ? -1 : 1;
  poly(ctx, [[e.x - f * e.s * 0.35, e.y + e.s * 0.65], [e.x - f * e.s * 0.95, e.y + e.s * 2.0],
    [e.x - f * e.s * 0.15, e.y + e.s * 2.05], [e.x + f * e.s * 0.15, e.y + e.s * 0.8]], e.c2 || "#4dc9ff");
  ell(ctx, e.x, e.y, e.s * 0.72, e.s * 1.02, e.c, f * 0.18);
  ell(ctx, e.x + f * e.s * 0.18, e.y + e.s * 0.3, e.s * 0.44, e.s * 0.68, "#fff3c4", f * 0.18);
  ell(ctx, e.x - f * e.s * 0.42, e.y + e.s * 0.05, e.s * 0.34, e.s * 0.78, e.c2 || "#2e9e6b", f * 0.3);
  circ(ctx, e.x + f * e.s * 0.32, e.y - e.s * 1.02, e.s * 0.52, e.c);
  poly(ctx, [[e.x + f * e.s * 0.72, e.y - e.s * 1.18], [e.x + f * e.s * 1.28, e.y - e.s * 0.92],
    [e.x + f * e.s * 0.78, e.y - e.s * 0.66], [e.x + f * e.s * 0.62, e.y - e.s * 0.95]], "#f2e3c9");
  circ(ctx, e.x + f * e.s * 0.42, e.y - e.s * 1.12, Math.max(2.6, e.s * 0.12), "#2b2135", false);
  for (let i = 0; i < 3; i++) {
    seg(ctx, e.x + f * e.s * 0.1, e.y - e.s * 1.42, e.x - f * e.s * (0.25 + i * 0.22), e.y - e.s * (1.85 - i * 0.12), e.c2 || "#ffd76a", 6);
  }
  seg(ctx, e.x - e.s * 0.2, e.y + e.s * 0.95, e.x - e.s * 0.2, e.y + e.s * 1.25, "#8a5a2b", 4);
  seg(ctx, e.x + e.s * 0.28, e.y + e.s * 0.95, e.x + e.s * 0.28, e.y + e.s * 1.25, "#8a5a2b", 4);
}
function paintRainbow(ctx, e) {
  const cols = ["#e2483d", "#ff9a3d", "#ffd76a", "#3fae6a", "#4dc9ff", "#7a5fd0"];
  const n = e.o.bands ?? 6;
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.s * (1.5 - i * 0.17), Math.PI, 0);
    ctx.lineWidth = e.s * 0.17;
    ctx.strokeStyle = cols[i % cols.length];
    ctx.stroke();
  }
}

const PAINTERS = {
  sun: paintSun, moon: paintMoon, cloud: paintCloud, bird: paintBird,
  balloon: paintBalloon, flag: paintFlag, tree: paintTree, pine: paintPine,
  palm: paintPalm, flower: paintFlower, mushroom: paintMushroom, rock: paintRock,
  lamp: paintLamp, lantern: paintLantern, candle: paintCandle, person: paintPerson,
  cat: paintCat, dog: paintDog, owl: paintOwl, penguin: paintPenguin,
  snowman: paintSnowman, fish: paintFish, turtle: paintTurtle, crab: paintCrab,
  octopus: paintOctopus, coral: paintCoral, shell: paintShell, starfish: paintStarfish,
  jellyfish: paintJellyfish, boat: paintBoat, chest: paintChest, anchor: paintAnchor,
  cup: paintCup, cake: paintCake, bread: paintBread, jar: paintJar, book: paintBook,
  sign: paintSign, house: paintHouse, building: paintBuilding, neon: paintNeonSign,
  umbrella: paintUmbrella, rocket: paintRocket, planet: paintPlanet, dome: paintDome,
  alien: paintAlien, pumpkin: paintPumpkin, scarecrow: paintScarecrow, tent: paintTent,
  skilift: paintSkiLift, car: paintCar, bicycle: paintBicycle, globe: paintGlobe,
  teapot: paintTeapot, clock: paintClock, kite: paintKite, gift: paintGift,
  snowflake: paintSnowflake, bubble: paintBubble, gem: paintGem, telescope: paintTelescope,
  witchhat: paintWitchHatProp, cauldron: paintCauldron, broom: paintBroom, ski: paintSki,
  barrel: paintBarrel, parrot: paintParrot, rainbow: paintRainbow,
};

export function paintElement(ctx, element) {
  const painter = PAINTERS[element.t];
  if (!painter) return;
  ctx.save();
  if (element.o && element.o.alpha) ctx.globalAlpha = element.o.alpha;
  if (element.o && element.o.rot) {
    ctx.translate(element.x, element.y);
    ctx.rotate(element.o.rot);
    ctx.translate(-element.x, -element.y);
  }
  painter(ctx, { ...element, o: element.o || {} });
  ctx.restore();
}

export function paintScene(ctx, scene, elements) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  scene.backdrop(ctx);
  for (const element of elements) paintElement(ctx, element);
  // Soft vignette so panels read as framed windows, not flat posters.
  const v = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.95);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(16,8,36,0.26)");
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

// Numbered ring badge drawn on BOTH panels for every find.
export function paintFoundRing(ctx, x, y, r, number, pulse = 0) {
  const rr2 = r + pulse * 5;
  ctx.beginPath();
  ctx.arc(x, y, rr2, 0, Math.PI * 2);
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, rr2, 0, Math.PI * 2);
  ctx.lineWidth = 3.4;
  ctx.strokeStyle = "#e2483d";
  ctx.setLineDash([10, 7]);
  ctx.stroke();
  ctx.setLineDash([]);
  const bx = x + rr2 * 0.74, by = y - rr2 * 0.74;
  circ(ctx, bx, by, 15, "#e2483d");
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 17px \"Trebuchet MS\", sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(number), bx, by + 1);
}

export function paintHintPulse(ctx, x, y, r, phase) {
  for (let i = 0; i < 3; i++) {
    const k = ((phase + i / 3) % 1);
    ctx.beginPath();
    ctx.arc(x, y, r * (0.55 + k * 0.95), 0, Math.PI * 2);
    ctx.lineWidth = 5 - k * 2.6;
    ctx.strokeStyle = `rgba(64,224,170,${0.95 - k * 0.8})`;
    ctx.stroke();
  }
  star5(ctx, x, y - r - 16, 13, "#40e0aa");
}

export function paintMissMark(ctx, x, y, age) {
  const s = 17 * (1 + Math.max(0, 0.35 - age) * 0.9);
  ctx.globalAlpha = Math.max(0, 1 - age / 1.15);
  seg(ctx, x - s, y - s, x + s, y + s, "#ffffff", 9);
  seg(ctx, x - s, y + s, x + s, y - s, "#ffffff", 9);
  seg(ctx, x - s, y - s, x + s, y + s, "#e2483d", 5);
  seg(ctx, x - s, y + s, x + s, y - s, "#e2483d", 5);
  ctx.globalAlpha = 1;
}

export function paintCrosshair(ctx, x, y, t) {
  const r = 26 + Math.sin(t * 5) * 3;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = "#173a8f";
  ctx.setLineDash([8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    seg(ctx, x + dx * (r + 3), y + dy * (r + 3), x + dx * (r + 15), y + dy * (r + 15), "#ffffff", 5);
    seg(ctx, x + dx * (r + 3), y + dy * (r + 3), x + dx * (r + 15), y + dy * (r + 15), "#173a8f", 2.6);
  }
  circ(ctx, x, y, 3.6, "#173a8f", false);
}
