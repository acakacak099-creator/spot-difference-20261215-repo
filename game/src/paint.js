// Small canvas painting helpers shared by every Lantern Lane scene.
// All coordinates inside a scene are normalized: x and y run 0..1 across
// one picture panel, so the same drawing code fills either panel.

export function makePainter(ctx, px, py, pw, ph) {
  const X = (u) => px + u * pw;
  const Y = (v) => py + v * ph;
  const W = (u) => u * pw;
  const H = (v) => v * ph;

  function rect(u, v, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(X(u), Y(v), W(w), H(h));
  }

  function rrect(u, v, w, h, r, fill) {
    ctx.beginPath();
    ctx.roundRect(X(u), Y(v), W(w), H(h), r * pw);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function circle(u, v, r, fill) {
    ctx.beginPath();
    ctx.arc(X(u), Y(v), r * pw, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function ellipse(u, v, rx, ry, fill, rot = 0) {
    ctx.beginPath();
    ctx.ellipse(X(u), Y(v), rx * pw, ry * ph, rot, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function poly(points, fill) {
    ctx.beginPath();
    points.forEach(([u, v], i) => (i === 0 ? ctx.moveTo(X(u), Y(v)) : ctx.lineTo(X(u), Y(v))));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function line(u1, v1, u2, v2, stroke, width = 0.004) {
    ctx.beginPath();
    ctx.moveTo(X(u1), Y(v1));
    ctx.lineTo(X(u2), Y(v2));
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(1, width * pw);
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function ring(u, v, r, stroke, width = 0.006) {
    ctx.beginPath();
    ctx.arc(X(u), Y(v), r * pw, 0, Math.PI * 2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(1.5, width * pw);
    ctx.stroke();
  }

  function text(str, u, v, size, fill, align = "center", weight = "bold") {
    ctx.fillStyle = fill;
    ctx.font = `${weight} ${Math.round(size * ph)}px Georgia, serif`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(str, X(u), Y(v));
  }

  function glow(u, v, r, color) {
    const g = ctx.createRadialGradient(X(u), Y(v), 0, X(u), Y(v), r * pw);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(255,190,90,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(X(u), Y(v), r * pw, 0, Math.PI * 2);
    ctx.fill();
  }

  function skyGradient(stops) {
    const g = ctx.createLinearGradient(0, py, 0, py + ph);
    for (const [at, color] of stops) g.addColorStop(at, color);
    ctx.fillStyle = g;
    ctx.fillRect(px, py, pw, ph);
  }

  // Deterministic pseudo-random from a seed, so both panels scatter the
  // same stars, snowflakes and cobblestones.
  function scatter(seed, count, fn) {
    let s = seed >>> 0;
    const next = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < count; i++) fn(next(), next(), next(), i);
  }

  return { X, Y, W, H, rect, rrect, circle, ellipse, poly, line, ring, text, glow, skyGradient, scatter, ctx };
}
