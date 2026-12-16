// Pointer and keyboard input. Clicks land on either panel; the
// keyboard crosshair roams one panel, Tab swaps panels, Enter marks.
import { PANEL_H, PANEL_W } from "./paint.js";

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function attachPointer(canvases, onMark) {
  canvases.forEach((canvas, panel) => {
    canvas.addEventListener("pointerdown", (event) => {
      const point = canvasPoint(canvas, event);
      onMark(panel, point.x, point.y);
    });
  });
}

export function makeCrosshair() {
  return { panel: 1, x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
}

export function attachKeyboard(crosshair, { onMark, onHint, onAnyKey }) {
  const step = 26;
  const fine = 7;
  window.addEventListener("keydown", (event) => {
    const move = event.shiftKey ? fine : step;
    let handled = true;
    switch (event.key) {
      case "ArrowLeft": crosshair.x -= move; break;
      case "ArrowRight": crosshair.x += move; break;
      case "ArrowUp": crosshair.y -= move; break;
      case "ArrowDown": crosshair.y += move; break;
      case "Tab": crosshair.panel = crosshair.panel === 0 ? 1 : 0; break;
      case "Enter":
      case " ":
        if (crosshair.visible) onMark(crosshair.panel, crosshair.x, crosshair.y);
        break;
      case "h":
      case "H": onHint(); break;
      default: handled = false;
    }
    if (handled) {
      event.preventDefault();
      crosshair.visible = true;
      crosshair.x = Math.max(18, Math.min(PANEL_W - 18, crosshair.x));
      crosshair.y = Math.max(18, Math.min(PANEL_H - 18, crosshair.y));
      if (onAnyKey) onAnyKey();
    }
  });
}
