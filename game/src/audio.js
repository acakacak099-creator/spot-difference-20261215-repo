// Tiny WebAudio chimes, synthesized on the fly: no audio files to load.

let ctx = null;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.12) {
  const ac = ensureContext();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, ac.currentTime + at);
  amp.gain.linearRampToValueAtTime(gain, ac.currentTime + at + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

export function playFound(combo) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, "triangle", 0.14);
  tone(base * 1.5, 0.07, 0.28, "triangle", 0.12);
}

export function playMiss() {
  tone(180, 0, 0.18, "sawtooth", 0.05);
  tone(140, 0.06, 0.2, "sawtooth", 0.04);
}

export function playHint() {
  tone(990, 0, 0.3, "sine", 0.08);
  tone(1320, 0.12, 0.35, "sine", 0.07);
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.45, "triangle", 0.13));
}

export function playTick() {
  tone(1200, 0, 0.05, "square", 0.025);
}
