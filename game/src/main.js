// Lantern Lane: a spot-the-difference hunt across five painted pictures.
// Click either picture where it differs from its twin. Keyboard players move
// a crosshair with the arrow keys and press Enter to guess.

import { SCENES } from "./scenes.js";
import { makePainter } from "./paint.js";
import { playFound, playMiss, playHint, playWin, playTick } from "./audio.js";

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const W = 1280;
const H = 760;
const PANELS = [
  { x: 36, y: 122, w: 588, h: 496 },
  { x: 656, y: 122, w: 588, h: 496 },
];

const params = new URLSearchParams(location.search);
const state = {
  scene: 0,
  found: new Set(),
  mistakes: 0,
  hintsLeft: 3,
  timeLeft: 0,
  phase: "playing",
  combo: 0,
  score: 0,
  toast: "",
  toastUntil: 0,
  hintId: null,
  hintUntil: 0,
  marks: [],
  particles: [],
  cross: { panel: 0, u: 0.5, v: 0.5, visible: false },
  lastTickSecond: -1,
  startedAt: performance.now(),
};

function scene() {
  return SCENES[state.scene];
}

function startScene(index, prefound = 0) {
  state.scene = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.found = new Set(scene().diffs.slice(0, prefound).map((d) => d.id));
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.timeLeft = scene().seconds;
  state.phase = state.found.size >= scene().diffs.length ? "won" : "playing";
  state.combo = 0;
  if (prefound > 0) state.score = prefound * 100;
  state.hintId = null;
  state.marks = [];
  state.particles = [];
  state.lastTickSecond = -1;
  toast(`${scene().name} — ${scene().tagline}`, 3200);
}

function toast(message, ms = 2400) {
  state.toast = message;
  state.toastUntil = performance.now() + ms;
}

function remaining() {
  return scene().diffs.filter((d) => !state.found.has(d.id));
}

function guess(panel, u, v) {
  if (state.phase !== "playing") return;
  const now = performance.now();
  const hit = remaining().find((d) => {
    const spots = d.alt ? [d, d.alt] : [d];
    return spots.some((s) => Math.hypot(s.x - u, (s.y - v) * 1.18) <= scene().radius);
  });
  if (hit) {
    state.found.add(hit.id);
    state.combo += 1;
    const gained = 100 + (state.combo - 1) * 20;
    state.score += gained;
    if (state.hintId === hit.id) state.hintId = null;
    burst(panel, hit.x, hit.y);
    playFound(state.combo);
    toast(`Found: ${hit.label}  (+${gained})`);
    if (remaining().length === 0) {
      state.phase = "won";
      const bonus = Math.round(state.timeLeft) * 2;
      state.score += bonus;
      playWin();
      toast(`Picture complete! Time bonus +${bonus}`, 4200);
    }
  } else {
    state.mistakes += 1;
    state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.marks.push({ panel, u, v, until: now + 700 });
    playMiss();
    toast("Not there — five seconds gone. (-25)", 1600);
  }
}

function burst(panel, u, v) {
  const p = PANELS[panel];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    state.particles.push({
      x: p.x + u * p.w,
      y: p.y + v * p.h,
      vx: Math.cos(a) * (40 + (i % 5) * 22),
      vy: Math.sin(a) * (40 + (i % 5) * 22) - 30,
      born: performance.now(),
      color: ["#ffd98a", "#8fd0c5", "#e88bb0", "#ffffff"][i % 4],
    });
  }
}

function useHint() {
  if (state.phase !== "playing") return;
  if (state.hintsLeft <= 0) {
    toast("No hints left in this picture.", 1600);
    return;
  }
  const pool = remaining();
  if (!pool.length) return;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  playHint();
  toast(`Hint: look where the ring pulses. (${state.hintsLeft} left, -50)`, 2600);
}

const BUTTONS = [
  { id: "hint", label: "Hint (H)", x: 36, y: 648, w: 150, h: 46 },
  { id: "restart", label: "Restart (R)", x: 202, y: 648, w: 170, h: 46 },
  { id: "next", label: "Next picture →", x: 1074, y: 648, w: 170, h: 46 },
];

function sceneChips() {
  return SCENES.map((s, i) => ({ id: `scene-${i}`, label: `${i + 1}. ${s.name}`, x: 36 + i * 196, y: 706, w: 184, h: 38 }));
}

function pressButton(id) {
  if (id === "hint") useHint();
  else if (id === "restart") startScene(state.scene);
  else if (id === "next") startScene(state.scene + 1);
  else if (id.startsWith("scene-")) startScene(Number(id.slice(6)));
}

canvas.addEventListener("pointerdown", (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * W;
  const y = ((event.clientY - rect.top) / rect.height) * H;
  for (const b of [...BUTTONS, ...sceneChips()]) {
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  PANELS.forEach((p, i) => {
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
      guess(i, (x - p.x) / p.w, (y - p.y) / p.h);
    }
  });
});

window.addEventListener("keydown", (event) => {
  const c = state.cross;
  const step = event.shiftKey ? 0.06 : 0.02;
  if (event.key.startsWith("Arrow")) {
    c.visible = true;
    if (event.key === "ArrowLeft") c.u = Math.max(0, c.u - step);
    if (event.key === "ArrowRight") c.u = Math.min(1, c.u + step);
    if (event.key === "ArrowUp") c.v = Math.max(0, c.v - step);
    if (event.key === "ArrowDown") c.v = Math.min(1, c.v + step);
    event.preventDefault();
  } else if (event.key === "Tab") {
    c.panel = 1 - c.panel;
    c.visible = true;
    event.preventDefault();
  } else if (event.key === "Enter" || event.key === " ") {
    if (state.phase === "won") startScene(state.scene + 1);
    else guess(c.panel, c.u, c.v);
    event.preventDefault();
  } else if (event.key === "h" || event.key === "H") useHint();
  else if (event.key === "r" || event.key === "R") startScene(state.scene);
  else if (event.key >= "1" && event.key <= "5") startScene(Number(event.key) - 1);
});

function roundRect(x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawHeader(now) {
  ctx.fillStyle = "#f3e5c8";
  ctx.font = "bold 34px Georgia, serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("🏮 Lantern Lane", 36, 36);
  ctx.font = "italic 17px Georgia, serif";
  ctx.fillStyle = "#cbb8e8";
  ctx.fillText("Spot the difference — click either picture where it differs from its twin.", 38, 70);

  const total = scene().diffs.length;
  const left = total - state.found.size;
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffd98a";
  ctx.font = "bold 30px Georgia, serif";
  ctx.fillText(`${state.found.size} of ${total} found`, 640, 34);
  ctx.font = "bold 19px Georgia, serif";
  ctx.fillStyle = left === 0 ? "#8fd0c5" : "#f3e5c8";
  ctx.fillText(left === 0 ? "all differences found!" : `${left} still hiding`, 640, 68);
  // Progress pips under the counter.
  for (let i = 0; i < total; i++) {
    ctx.beginPath();
    ctx.arc(640 + (i - (total - 1) / 2) * 26, 94, 8, 0, Math.PI * 2);
    ctx.fillStyle = i < state.found.size ? "#8fd0c5" : "rgba(255,255,255,0.18)";
    ctx.fill();
    if (i < state.found.size) {
      ctx.fillStyle = "#173a2e";
      ctx.font = "bold 11px Georgia, serif";
      ctx.fillText("✓", 640 + (i - (total - 1) / 2) * 26, 95);
    }
  }

  const mm = Math.floor(state.timeLeft / 60);
  const ss = Math.floor(state.timeLeft % 60);
  const urgent = state.phase === "playing" && state.timeLeft <= 20;
  ctx.textAlign = "right";
  ctx.fillStyle = urgent && Math.floor(now / 400) % 2 ? "#ff8a7a" : "#f3e5c8";
  ctx.font = "bold 34px Georgia, serif";
  ctx.fillText(`${mm}:${String(ss).padStart(2, "0")}`, 1244, 36);
  ctx.font = "17px Georgia, serif";
  ctx.fillStyle = "#cbb8e8";
  ctx.fillText(`score ${state.score} · misses ${state.mistakes} · hints ${"✦".repeat(state.hintsLeft)}${"·".repeat(3 - state.hintsLeft)}`, 1244, 70);
  // Timer bar.
  roundRect(964, 86, 280, 10, 5, "rgba(255,255,255,0.14)");
  const frac = Math.max(0, state.timeLeft / scene().seconds);
  roundRect(964, 86, 280 * frac, 10, 5, urgent ? "#e2554c" : "#f6c453");
}

function drawPanel(index, now, t) {
  const p = PANELS[index];
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 14);
  ctx.clip();
  const active = index === 1 ? new Set(scene().diffs.map((d) => d.id)) : new Set();
  scene().draw(makePainter(ctx, p.x, p.y, p.w, p.h), active, t);
  ctx.restore();
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.w, p.h, 14);
  ctx.strokeStyle = "rgba(255,217,138,0.55)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = "rgba(20,14,38,0.72)";
  roundRect(p.x + 12, p.y + 12, 118, 30, 15, "rgba(20,14,38,0.72)");
  ctx.fillStyle = "#f3e5c8";
  ctx.font = "bold 16px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText(index === 0 ? "ORIGINAL" : "CHANGED", p.x + 71, p.y + 28);

  // Found markers ring the spot in both pictures.
  for (const d of scene().diffs) {
    if (!state.found.has(d.id)) continue;
    const spots = d.alt ? [d, d.alt] : [d];
    const spot = index === 1 && d.alt ? d.alt : d;
    void spots;
    const cx = p.x + spot.x * p.w;
    const cy = p.y + spot.y * p.h;
    const pulse = 1 + Math.sin(now / 260) * 0.06;
    ctx.beginPath();
    ctx.arc(cx, cy, 30 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "#2ee6a8";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 30 * pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 24, cy - 24, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#2ee6a8";
    ctx.fill();
    ctx.fillStyle = "#0d2b21";
    ctx.font = "bold 15px Georgia, serif";
    ctx.fillText("✓", cx + 24, cy - 23);
  }

  // Hint ring pulses around one unfound difference.
  if (state.hintId && now < state.hintUntil) {
    const d = scene().diffs.find((x) => x.id === state.hintId);
    if (d) {
      const spot = index === 1 && d.alt ? d.alt : d;
      const cx = p.x + spot.x * p.w;
      const cy = p.y + spot.y * p.h;
      const r = 52 + Math.sin(now / 150) * 12;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(246,196,83,0.9)";
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Miss marks fade quickly.
  for (const m of state.marks) {
    if (m.panel !== index || now > m.until) continue;
    const cx = p.x + m.u * p.w;
    const cy = p.y + m.v * p.h;
    ctx.strokeStyle = "rgba(255,90,80,0.95)";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - 14); ctx.lineTo(cx + 14, cy + 14);
    ctx.moveTo(cx + 14, cy - 14); ctx.lineTo(cx - 14, cy + 14);
    ctx.stroke();
  }

  // Keyboard crosshair.
  if (state.cross.visible && state.cross.panel === index && state.phase === "playing") {
    const cx = p.x + state.cross.u * p.w;
    const cy = p.y + state.cross.v * p.h;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 20, 0, Math.PI * 2);
    ctx.moveTo(cx - 30, cy); ctx.lineTo(cx - 10, cy);
    ctx.moveTo(cx + 10, cy); ctx.lineTo(cx + 30, cy);
    ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy - 10);
    ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, cy + 30);
    ctx.stroke();
  }
}

function drawFooter(now) {
  for (const b of BUTTONS) {
    const hot = b.id === "next" && state.phase === "won";
    roundRect(b.x, b.y, b.w, b.h, 12, hot ? "#2e7d74" : "rgba(255,255,255,0.1)");
    ctx.strokeStyle = hot ? "#8fd0c5" : "rgba(255,217,138,0.4)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 12);
    ctx.stroke();
    ctx.fillStyle = "#f3e5c8";
    ctx.font = "bold 19px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
  }
  ctx.textAlign = "center";
  ctx.font = "italic 18px Georgia, serif";
  ctx.fillStyle = now < state.toastUntil ? "#ffd98a" : "rgba(203,184,232,0.75)";
  const line = now < state.toastUntil
    ? state.toast
    : "Wrong clicks cost 5 seconds. Arrows + Enter play by keyboard; Tab swaps picture.";
  ctx.fillText(line, 640, 672);
  for (const chip of sceneChips()) {
    const activeChip = Number(chip.id.slice(6)) === state.scene;
    roundRect(chip.x, chip.y, chip.w, chip.h, 10, activeChip ? "#5c3468" : "rgba(255,255,255,0.07)");
    ctx.strokeStyle = activeChip ? "#e88bb0" : "rgba(255,255,255,0.16)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(chip.x, chip.y, chip.w, chip.h, 10);
    ctx.stroke();
    ctx.fillStyle = activeChip ? "#ffe9f4" : "#cbb8e8";
    ctx.font = "bold 16px Georgia, serif";
    ctx.fillText(chip.label, chip.x + chip.w / 2, chip.y + chip.h / 2 + 1);
  }
}

function drawOverlay() {
  if (state.phase === "playing") return;
  ctx.fillStyle = "rgba(14,9,30,0.55)";
  ctx.fillRect(0, 110, W, 530);
  roundRect(390, 240, 500, 270, 20, "#241a44");
  ctx.strokeStyle = "#ffd98a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(390, 240, 500, 270, 20);
  ctx.stroke();
  ctx.textAlign = "center";
  if (state.phase === "won") {
    const stars = state.mistakes === 0 && state.hintsLeft === 3 ? 3 : state.mistakes <= 3 ? 2 : 1;
    ctx.fillStyle = "#ffd98a";
    ctx.font = "bold 44px Georgia, serif";
    ctx.fillText("Picture complete!", 640, 300);
    ctx.font = "40px Georgia, serif";
    ctx.fillText("★".repeat(stars) + "☆".repeat(3 - stars), 640, 352);
    ctx.fillStyle = "#f3e5c8";
    ctx.font = "21px Georgia, serif";
    ctx.fillText(`${scene().name} solved with ${Math.ceil(state.timeLeft)}s to spare`, 640, 398);
    ctx.fillText(`score ${state.score} · misses ${state.mistakes} · hints used ${3 - state.hintsLeft}`, 640, 430);
    ctx.fillStyle = "#8fd0c5";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText("Press Enter or Next picture →", 640, 472);
  } else {
    ctx.fillStyle = "#ff8a7a";
    ctx.font = "bold 44px Georgia, serif";
    ctx.fillText("Time's up!", 640, 310);
    ctx.fillStyle = "#f3e5c8";
    ctx.font = "21px Georgia, serif";
    ctx.fillText(`${remaining().length} differences were still hiding in ${scene().name}.`, 640, 366);
    ctx.fillText(`score ${state.score} · found ${state.found.size} of ${scene().diffs.length}`, 640, 402);
    ctx.fillStyle = "#8fd0c5";
    ctx.font = "bold 20px Georgia, serif";
    ctx.fillText("Press R to try this picture again", 640, 456);
  }
}

function drawParticles(now) {
  state.particles = state.particles.filter((pt) => now - pt.born < 750);
  for (const pt of state.particles) {
    const age = (now - pt.born) / 1000;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.75);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x + pt.vx * age, pt.y + pt.vy * age + 130 * age * age, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.phase === "playing" && !params.has("still")) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.phase = "timeout";
      toast("Time's up!", 3000);
    }
  }
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#241a44");
  bg.addColorStop(1, "#17102e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const t = (now - state.startedAt) / 1000;
  drawHeader(now);
  drawPanel(0, now, t);
  drawPanel(1, now, t);
  drawParticles(now);
  drawFooter(now);
  drawOverlay();
  requestAnimationFrame(frame);
}

startScene(Number(params.get("scene") || 0), Number(params.get("found") || 0));
if (params.has("still")) state.timeLeft = scene().seconds - 47;
requestAnimationFrame(frame);
