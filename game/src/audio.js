// Tiny WebAudio synth: no audio files, every sound is two or three
// oscillators shaped by an envelope. Created lazily on first gesture.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function setMuted(value) { muted = value; }
export function unlockAudio() { ensureContext(); }

// Pitch climbs with the streak so a run of finds sings upward.
export function playFind(streak) {
  const base = 523.25 * Math.pow(2, Math.min(streak, 10) / 12);
  tone(base, 0, 0.22, "triangle", 0.2);
  tone(base * 1.5, 0.07, 0.3, "sine", 0.16);
}

export function playMiss() {
  tone(196, 0, 0.2, "sawtooth", 0.07);
  tone(147, 0.09, 0.28, "sawtooth", 0.07);
}

export function playHint() {
  tone(880, 0, 0.16, "sine", 0.14);
  tone(1174.66, 0.1, 0.24, "sine", 0.14);
  tone(1567.98, 0.2, 0.3, "sine", 0.1);
}

export function playTick() { tone(1046.5, 0, 0.07, "square", 0.045); }

export function playWindowWin() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.11, 0.34, "triangle", 0.18));
}

export function playFanfare() {
  [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
    tone(f, i * 0.13, 0.5, "triangle", 0.2));
  tone(1567.98, 0.85, 0.9, "sine", 0.18);
}

export function playTimeUp() {
  [440, 349.23, 293.66].forEach((f, i) => tone(f, i * 0.18, 0.36, "triangle", 0.15));
}
