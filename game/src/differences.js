// Difference engine. A scene lists elements once; each difference is a
// named edit applied only to the CHANGED panel: hide, show, recolour,
// resize, shift, flip an option, or change a counted detail.
export function el(id, t, x, y, s, c, c2, o = {}) {
  return { id, t, x, y, s, c, c2, o };
}

export function diff(label, x, y, r, edit) {
  return { label, x, y, r, ...edit };
}

function cloneElement(element) {
  return { ...element, o: { ...(element.o || {}) } };
}

export function changedElements(scene, activeDiffs) {
  const byId = new Map(scene.elements.map((e) => [e.id, cloneElement(e)]));
  const extra = [];
  for (const d of activeDiffs) {
    if (d.hide) byId.delete(d.hide);
    if (d.show) extra.push(cloneElement(d.show));
    const target = d.on ? byId.get(d.on) : null;
    if (!target) continue;
    if (d.colour) target.c = d.colour;
    if (d.colour2) target.c2 = d.colour2;
    if (d.grow) target.s = Math.round(target.s * d.grow);
    if (d.move) { target.x += d.move[0]; target.y += d.move[1]; }
    if (d.set) Object.assign(target.o, d.set);
    if (d.unset) for (const key of d.unset) delete target.o[key];
  }
  // Shown elements keep scene order by inserting before the foreground:
  // scenes tag late elements with o.front, extras slot in just ahead.
  const base = [...byId.values()];
  const frontAt = base.findIndex((e) => e.o && e.o.front);
  if (frontAt === -1) return base.concat(extra);
  return base.slice(0, frontAt).concat(extra, base.slice(frontAt));
}

export function hitDifference(activeDiffs, foundIds, x, y) {
  let best = null;
  let bestDist = Infinity;
  activeDiffs.forEach((d, index) => {
    if (foundIds.has(index)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 14 && dist < bestDist) {
      best = { diff: d, index };
      bestDist = dist;
    }
  });
  return best;
}

export function pointsFor(streak, secondsLeft, total) {
  return 100 + Math.min(streak, 10) * 15 + Math.round((secondsLeft / Math.max(total, 1)) * 40);
}

export function foundToast(d, points, remaining) {
  const tail = remaining === 0 ? "That was the last one!"
    : remaining === 1 ? "One still hiding…"
    : `${remaining} still hiding.`;
  return `Found — ${d.label}! +${points} · ${tail}`;
}

export const MISS_LINES = [
  "Not there — minus 5 seconds. Scan the edges!",
  "Nope, that pair matches. −5s.",
  "Wild click! −5s. Compare shapes, then colours.",
  "That one is identical. −5s, streak reset.",
];
