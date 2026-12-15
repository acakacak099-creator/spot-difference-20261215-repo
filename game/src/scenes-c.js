// Scene five: the night market, the busiest picture of the set.

export function drawNightMarket(p, d, t) {
  p.skyGradient([[0, "#191233"], [0.55, "#34255c"], [1, "#5c3468"]]);
  p.scatter(71, 60, (a, b, c) => p.circle(a, b * 0.4, 0.0015 + c * 0.0016, "rgba(255,240,210,0.85)"));
  p.glow(0.08, 0.11, 0.11, "rgba(240,230,255,0.4)");
  p.circle(0.08, 0.11, 0.036, "#f2ead8");
  p.circle(0.095, 0.1, 0.03, "#241a4a");
  // Rooftop silhouettes.
  p.poly([[0, 0.34], [0.12, 0.24], [0.24, 0.34]], "#1d153d");
  p.poly([[0.74, 0.32], [0.88, 0.21], [1, 0.32]], "#1d153d");
  p.rrect(0.06, 0.28, 0.035, 0.045, 0.005, "#ffd98a");
  p.rrect(0.85, 0.26, 0.035, 0.045, 0.005, "#ffd98a");
  // Two rows of paper lanterns on sagging wires.
  const lanternRow = (v0, sag, seedShift) => {
    for (let i = 0; i <= 8; i++) {
      const u = 0.05 + i * 0.1125;
      const v = v0 + Math.sin(i / 8 * Math.PI) * sag;
      if (i > 0) p.line(u - 0.1125, v0 + Math.sin((i - 1) / 8 * Math.PI) * sag, u, v, "rgba(10,6,24,0.9)", 0.003);
      let color = ["#e2554c", "#f6c453", "#e88bb0", "#8fd0c5"][(i + seedShift) % 4];
      if (d.has("lantern") && seedShift === 0 && i === 5) color = "#8fd0c5";
      p.glow(u, v + 0.045, 0.045, "rgba(255,190,100,0.35)");
      p.ellipse(u, v + 0.045, 0.026, 0.034, color);
      p.line(u - 0.02, v + 0.045, u + 0.02, v + 0.045, "rgba(90,40,20,0.5)", 0.003);
      p.line(u, v + 0.079, u, v + 0.1, "#f6c453", 0.004);
    }
  };
  lanternRow(0.16, 0.05, 0);
  lanternRow(0.3, 0.04, 2);
  // Left stall: dumplings under a striped canopy.
  p.rect(0.05, 0.56, 0.4, 0.3, "#6e4232");
  for (let i = 0; i < 7; i++) {
    p.poly([[0.03 + i * 0.065, 0.47], [0.095 + i * 0.065, 0.47], [0.11 + i * 0.065, 0.56], [0.015 + i * 0.065, 0.56]], i % 2 ? "#f3dfae" : (d.has("canopy") ? "#2e7d74" : "#c93b4a"));
  }
  p.rrect(0.13, 0.585, 0.24, 0.055, 0.01, "#f3dfae");
  p.text(d.has("sign") ? "DUMPLING!" : "DUMPLINGS", 0.25, 0.613, 0.04, "#7a3226");
  // Steamer baskets with steam curls.
  const steamer = (u, v, steam) => {
    p.ellipse(u, v, 0.055, 0.02, "#c9a86a");
    p.rect(u - 0.055, v, 0.11, 0.03, "#b8935a");
    p.ellipse(u, v + 0.03, 0.055, 0.018, "#a87c50");
    if (steam) for (let i = 0; i < 3; i++) p.circle(u - 0.02 + i * 0.02, v - 0.035 - (i % 2) * 0.02 + Math.sin(t * 2 + i) * 0.004, 0.011, "rgba(240,240,250,0.55)");
  };
  steamer(0.15, 0.72, true);
  steamer(0.28, 0.72, !d.has("steam"));
  steamer(0.215, 0.665, true);
  // Vendor with a cap that changes colour.
  p.circle(0.39, 0.66, 0.03, "#e8b48c");
  p.poly([[0.358, 0.645], [0.422, 0.645], [0.41, 0.615], [0.37, 0.615]], d.has("cap") ? "#2e7d74" : "#f6c453");
  p.rect(0.355, 0.69, 0.07, 0.11, "#4c6e8a");
  p.rect(0.365, 0.71, 0.05, 0.09, "#f3dfae");
  // Right stall: fruit pyramids under a teal canopy.
  p.rect(0.56, 0.56, 0.4, 0.3, "#5a4632");
  for (let i = 0; i < 7; i++) {
    p.poly([[0.54 + i * 0.065, 0.47], [0.605 + i * 0.065, 0.47], [0.62 + i * 0.065, 0.56], [0.525 + i * 0.065, 0.56]], i % 2 ? "#f3dfae" : "#2e7d74");
  }
  p.rrect(0.65, 0.585, 0.22, 0.055, 0.01, "#f3dfae");
  p.text("ORCHARD", 0.76, 0.613, 0.04, "#33523a");
  const pyramid = (u, v, fruit) => {
    p.rect(u - 0.06, v + 0.045, 0.12, 0.035, "#8a6a44");
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 3 - row; i++) {
        p.circle(u - 0.032 + i * 0.032 + row * 0.016, v + 0.03 - row * 0.028, 0.016, fruit);
      }
    }
  };
  pyramid(0.65, 0.7, "#e07b39");
  pyramid(0.79, 0.7, d.has("fruit") ? "#a8c686" : "#d64541");
  pyramid(0.92, 0.7, "#f6c453");
  // Balloon bunch tied to the stall post; one balloon pops when changed.
  p.line(0.545, 0.86, 0.53, 0.62, "rgba(240,230,210,0.7)", 0.003);
  p.ellipse(0.515, 0.56, 0.03, 0.04, "#e88bb0");
  p.ellipse(0.565, 0.545, 0.03, 0.04, "#8fd0c5");
  if (!d.has("balloon")) p.ellipse(0.54, 0.5, 0.03, 0.04, "#f6c453");
  // Market cat sitting on a crate between the stalls.
  p.rect(0.465, 0.79, 0.07, 0.07, "#8a6a44");
  p.line(0.465, 0.79, 0.535, 0.86, "#6e5236", 0.004);
  if (!d.has("cat")) {
    p.ellipse(0.5, 0.755, 0.028, 0.032, "#3a3350");
    p.circle(0.5, 0.715, 0.021, "#3a3350");
    p.poly([[0.484, 0.702], [0.488, 0.684], [0.497, 0.698]], "#3a3350");
    p.poly([[0.503, 0.698], [0.512, 0.684], [0.516, 0.702]], "#3a3350");
    p.circle(0.493, 0.715, 0.0035, "#ffd98a");
    p.circle(0.507, 0.715, 0.0035, "#ffd98a");
    p.line(0.526, 0.775, 0.552, 0.745, "#3a3350", 0.008);
  }
  // Ground, rugs and scattered confetti.
  p.rect(0, 0.86, 1, 0.14, "#2c2148");
  p.poly([[0.08, 0.9], [0.42, 0.9], [0.46, 0.97], [0.04, 0.97]], "#7a3b4a");
  p.poly([[0.58, 0.9], [0.94, 0.9], [0.98, 0.97], [0.54, 0.97]], "#33586e");
  p.scatter(37, 60, (a, b, c) => p.rect(a, 0.87 + b * 0.12, 0.012, 0.004, ["#e88bb0", "#f6c453", "#8fd0c5"][Math.floor(c * 3) % 3]));
  // String of small flags between the stalls; one flag flips colour.
  for (let i = 0; i < 6; i++) {
    const u = 0.45 + i * 0.02;
    const v = 0.44 + Math.sin(i / 5 * Math.PI) * 0.02;
    let color = ["#e2554c", "#f6c453", "#8fd0c5"][i % 3];
    if (d.has("bunting") && i === 3) color = "#c39bd3";
    p.poly([[u, v], [u + 0.018, v], [u + 0.009, v + 0.03]], color);
  }
}
