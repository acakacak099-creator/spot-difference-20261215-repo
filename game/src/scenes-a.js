// Scenes one and two. Each draw function paints one panel; `d` is the set of
// difference ids active in that panel (empty for the left picture).

export function drawBakeryLane(p, d, t) {
  p.skyGradient([[0, "#2b2350"], [0.55, "#6d4470"], [0.8, "#c96f4a"], [1, "#e8a05c"]]);
  p.scatter(41, 46, (a, b, c) => p.circle(a, b * 0.42, 0.0016 + c * 0.0016, "rgba(255,240,200,0.8)"));
  // Moon: full on the left, a crescent on the right.
  p.glow(0.86, 0.14, 0.13, "rgba(255,230,170,0.5)");
  p.circle(0.86, 0.14, 0.045, "#f7e3ae");
  if (d.has("moon")) p.circle(0.885, 0.125, 0.04, "#3a2c5c");
  else { p.circle(0.845, 0.13, 0.008, "#e6cf96"); p.circle(0.875, 0.16, 0.006, "#e6cf96"); }
  // Rooftops behind the lane.
  p.poly([[0, 0.42], [0.14, 0.3], [0.28, 0.42]], "#241c40");
  p.poly([[0.62, 0.4], [0.8, 0.27], [0.98, 0.4]], "#241c40");
  p.rect(0.7, 0.2, 0.035, 0.09, "#1d1736");
  if (!d.has("smoke")) {
    for (let i = 0; i < 4; i++) p.circle(0.717 + Math.sin(t * 0.7 + i) * 0.008, 0.17 - i * 0.035, 0.014 + i * 0.007, "rgba(230,220,240,0.55)");
  }
  // Bakery building.
  p.rect(0.08, 0.34, 0.56, 0.5, "#8a4f3d");
  p.rect(0.08, 0.34, 0.56, 0.03, "#6e3c2d");
  p.poly([[0.05, 0.35], [0.36, 0.22], [0.67, 0.35]], "#4a2c3a");
  p.scatter(7, 60, (a, b) => p.rect(0.09 + a * 0.54, 0.38 + b * 0.44, 0.035, 0.008, "rgba(0,0,0,0.13)"));
  // Sign board with a painted croissant.
  p.rrect(0.17, 0.375, 0.38, 0.075, 0.012, "#f3dfae");
  p.text("THE WARM CRUST", 0.405, 0.413, 0.038, "#5a3220");
  p.ellipse(0.215, 0.413, 0.026, 0.02, "#d98a3d", -0.4);
  p.ellipse(0.215, 0.413, 0.015, 0.011, "#f0b25e", -0.4);
  // Awning: striped teal, or striped plum in the changed picture.
  const awnA = d.has("awning") ? "#7a3b63" : "#2e7d74";
  for (let i = 0; i < 8; i++) {
    p.poly([[0.12 + i * 0.06, 0.47], [0.18 + i * 0.06, 0.47], [0.195 + i * 0.06, 0.545], [0.105 + i * 0.06, 0.545]], i % 2 ? "#f3dfae" : awnA);
  }
  // Shop window with cakes on stands.
  p.rrect(0.14, 0.56, 0.34, 0.24, 0.01, "#ffd98a");
  p.rrect(0.14, 0.56, 0.34, 0.24, 0.01, "rgba(255,170,80,0.25)");
  p.line(0.31, 0.56, 0.31, 0.8, "#6e3c2d", 0.008);
  p.line(0.14, 0.68, 0.48, 0.68, "#6e3c2d", 0.008);
  const cake = (u, v, body, top) => {
    p.rect(u - 0.035, v, 0.07, 0.035, body);
    p.ellipse(u, v, 0.035, 0.012, top);
    p.circle(u, v - 0.02, 0.009, "#c93b4a");
    p.line(u, v + 0.035, u, v + 0.055, "#8a6a4a", 0.005);
  };
  cake(0.225, 0.615, "#fff3e0", "#e88bb0");
  cake(0.395, 0.615, "#6b4232", "#f3dfae");
  cake(0.225, 0.745, "#f6c453", "#fff3e0");
  if (!d.has("tart")) cake(0.395, 0.745, "#a8c686", "#e88bb0");
  // Cat asleep on the window sill (gone in the changed picture).
  if (!d.has("cat")) {
    p.ellipse(0.44, 0.815, 0.045, 0.02, "#e07b39");
    p.circle(0.485, 0.8, 0.02, "#e07b39");
    p.poly([[0.472, 0.788], [0.476, 0.77], [0.486, 0.784]], "#e07b39");
    p.poly([[0.488, 0.784], [0.498, 0.77], [0.5, 0.79]], "#e07b39");
    p.line(0.425, 0.8, 0.425, 0.828, "#b85c26", 0.006);
    p.line(0.45, 0.798, 0.45, 0.83, "#b85c26", 0.006);
    p.line(0.398, 0.81, 0.372, 0.785, "#e07b39", 0.009);
  }
  // Door with wreath, and a clock above it.
  p.rrect(0.53, 0.56, 0.09, 0.28, 0.03, "#3f5a4c");
  p.circle(0.605, 0.71, 0.007, "#f6c453");
  p.ring(0.575, 0.63, 0.026, "#4e7d4a", 0.012);
  p.circle(0.575, 0.606, 0.008, "#c93b4a");
  p.circle(0.575, 0.5, 0.037, "#f7ecd2");
  p.ring(0.575, 0.5, 0.037, "#4a2c3a", 0.007);
  const hourA = d.has("clock") ? 2.6 : -0.9;
  p.line(0.575, 0.5, 0.575 + Math.sin(hourA) * 0.02, 0.5 - Math.cos(hourA) * 0.02, "#33241c", 0.007);
  p.line(0.575, 0.5, 0.575 + Math.sin(0.5) * 0.03, 0.5 - Math.cos(0.5) * 0.03, "#33241c", 0.005);
  // Flower pots flanking the door; the right pot changes colour of bloom.
  const pot = (u, bloom) => {
    p.poly([[u - 0.028, 0.8], [u + 0.028, 0.8], [u + 0.02, 0.855], [u - 0.02, 0.855]], "#a85b3a");
    p.ellipse(u, 0.785, 0.034, 0.02, "#3f6d43");
    for (let i = -1; i <= 1; i++) p.circle(u + i * 0.022, 0.772 - Math.abs(i) * -0.008, 0.011, bloom);
  };
  pot(0.5, "#e88bb0");
  pot(0.655, d.has("flowers") ? "#f6c453" : "#e88bb0");
  // Neighbour house and street lamp.
  p.rect(0.72, 0.44, 0.24, 0.4, "#4c4468");
  p.poly([[0.7, 0.45], [0.84, 0.34], [0.98, 0.45]], "#2c2447");
  p.rrect(0.77, 0.52, 0.06, 0.09, 0.008, "#ffd98a");
  p.rrect(0.87, 0.52, 0.06, 0.09, 0.008, "#ffd98a");
  p.rrect(0.815, 0.68, 0.07, 0.16, 0.02, "#332a52");
  p.line(0.685, 0.84, 0.685, 0.52, "#221c38", 0.01);
  p.line(0.685, 0.52, 0.725, 0.5, "#221c38", 0.008);
  if (!d.has("lamp")) p.glow(0.735, 0.515, 0.09, "rgba(255,205,110,0.65)");
  p.circle(0.735, 0.515, 0.018, d.has("lamp") ? "#5a5470" : "#ffe6a8");
  // String lights across the lane; one bulb is missing when changed.
  for (let i = 0; i <= 10; i++) {
    const u = 0.04 + i * 0.092;
    const v = 0.3 + Math.sin(i / 10 * Math.PI) * 0.045;
    if (i > 0) p.line(u - 0.092, 0.3 + Math.sin((i - 1) / 10 * Math.PI) * 0.045, u, v, "rgba(20,14,34,0.8)", 0.003);
    if (d.has("bulb") && i === 6) continue;
    p.circle(u, v + 0.016, 0.009, ["#ffd98a", "#e88bb0", "#8fd0c5"][i % 3]);
  }
  // Cobblestone lane and a puddle catching the light.
  p.rect(0, 0.84, 1, 0.16, "#3a3358");
  p.scatter(99, 70, (a, b, c) => p.ellipse(a, 0.855 + b * 0.13, 0.02 + c * 0.02, 0.008, "rgba(255,255,255,0.07)"));
  p.ellipse(0.3, 0.925, 0.11, 0.022, "rgba(255,190,110,0.35)");
  p.ellipse(0.72, 0.955, 0.08, 0.016, "rgba(160,170,255,0.28)");
}

export function drawHarborDawn(p, d, t) {
  p.skyGradient([[0, "#7fb2d9"], [0.5, "#cfe3ee"], [0.72, "#f6d9a8"], [1, "#f2b880"]]);
  p.glow(0.16, 0.2, 0.16, "rgba(255,220,150,0.7)");
  p.circle(0.16, 0.2, 0.05, "#ffdf8e");
  const cloud = (u, v, s) => {
    p.ellipse(u, v, 0.07 * s, 0.026 * s, "rgba(255,255,255,0.92)");
    p.ellipse(u + 0.05 * s, v + 0.008 * s, 0.055 * s, 0.02 * s, "rgba(255,255,255,0.92)");
    p.ellipse(u - 0.05 * s, v + 0.01 * s, 0.05 * s, 0.018 * s, "rgba(255,255,255,0.9)");
  };
  cloud(0.42, 0.14, 1);
  cloud(0.78, 0.1, 0.8);
  if (!d.has("cloud")) cloud(0.6, 0.26, 0.65);
  // Gulls; one of the flock vanishes in the changed picture.
  const gull = (u, v, s) => {
    p.line(u - 0.02 * s, v, u, v - 0.012 * s, "#33506b", 0.004);
    p.line(u, v - 0.012 * s, u + 0.02 * s, v, "#33506b", 0.004);
  };
  gull(0.3, 0.3, 1); gull(0.38, 0.24, 0.8); gull(0.52, 0.34, 0.9);
  if (!d.has("gull")) gull(0.66, 0.28, 0.75);
  gull(0.88, 0.36, 0.85);
  // Sea.
  p.rect(0, 0.62, 1, 0.38, "#2e6f8e");
  p.rect(0, 0.62, 1, 0.02, "#57a3bd");
  p.scatter(31, 90, (a, b, c) => p.line(a, 0.65 + b * 0.32, a + 0.02 + c * 0.03, 0.65 + b * 0.32, "rgba(255,255,255,0.35)", 0.003));
  p.ellipse(0.16, 0.7, 0.09, 0.014, "rgba(255,220,150,0.5)");
  // Rocky point and lighthouse.
  p.poly([[0.68, 1], [0.74, 0.72], [0.84, 0.66], [0.95, 0.74], [1, 1]], "#5a5f6e");
  p.poly([[0.74, 0.72], [0.84, 0.66], [0.9, 0.78], [0.78, 0.84]], "#6d7284");
  const stripe = d.has("stripes") ? "#2e7d74" : "#c93b4a";
  for (let i = 0; i < 5; i++) {
    const v = 0.66 - i * 0.085;
    const wTop = 0.052 - i * 0.004, wBot = 0.056 - i * 0.004;
    p.poly([[0.845 - wBot, v], [0.845 + wBot, v], [0.845 + wTop, v - 0.085], [0.845 - wTop, v - 0.085]], i % 2 ? "#f7f2e4" : stripe);
  }
  p.rect(0.8, 0.2, 0.09, 0.045, "#33415c");
  p.poly([[0.795, 0.2], [0.845, 0.155], [0.895, 0.2]], "#22304a");
  p.circle(0.845, 0.222, 0.016, "#ffe6a8");
  if (!d.has("beam")) p.poly([[0.83, 0.21], [0.42, 0.3], [0.42, 0.42], [0.83, 0.24]], "rgba(255,230,160,0.28)");
  p.rrect(0.828, 0.56, 0.034, 0.1, 0.012, "#33415c");
  // Flag on the gallery rail.
  p.line(0.9, 0.2, 0.9, 0.13, "#22304a", 0.005);
  p.poly([[0.9, 0.13], [0.945, 0.142], [0.9, 0.155]], d.has("flag") ? "#f6c453" : "#c93b4a");
  // Fishing boat with a sail that changes colour.
  const bob = Math.sin(t * 1.3) * 0.004;
  p.poly([[0.2, 0.78 + bob], [0.46, 0.78 + bob], [0.42, 0.845 + bob], [0.24, 0.845 + bob]], "#7a4632");
  p.rect(0.2, 0.765 + bob, 0.26, 0.018, "#96603f");
  p.line(0.33, 0.77 + bob, 0.33, 0.42 + bob, "#5a3a26", 0.008);
  p.poly([[0.338, 0.44 + bob], [0.338, 0.74 + bob], [0.45, 0.74 + bob]], d.has("sail") ? "#e88bb0" : "#f7f2e4");
  p.poly([[0.322, 0.47 + bob], [0.322, 0.74 + bob], [0.235, 0.74 + bob]], "#f0e2c4");
  p.circle(0.27, 0.81 + bob, 0.014, "#ffd98a");
  p.circle(0.33, 0.81 + bob, 0.014, "#ffd98a");
  p.circle(0.39, 0.81 + bob, 0.014, "#ffd98a");
  p.ellipse(0.33, 0.875, 0.15, 0.014, "rgba(255,255,255,0.3)");
  // Buoy, crates on the quay, and a coiled rope.
  p.poly([[0.56, 0.86], [0.6, 0.86], [0.59, 0.8], [0.57, 0.8]], "#c93b4a");
  p.rect(0.565, 0.825, 0.03, 0.014, "#f7f2e4");
  if (!d.has("buoylight")) { p.glow(0.58, 0.79, 0.035, "rgba(255,120,110,0.7)"); p.circle(0.58, 0.79, 0.009, "#ff8a7a"); }
  p.rect(0, 0.9, 0.2, 0.1, "#6d5a44");
  p.scatter(55, 24, (a, b) => p.line(a * 0.2, 0.905 + b * 0.09, a * 0.2 + 0.03, 0.905 + b * 0.09, "rgba(0,0,0,0.18)", 0.003));
  const crate = (u, v) => { p.rect(u, v, 0.07, 0.055, "#a87c50"); p.line(u, v, u + 0.07, v + 0.055, "#7d5a38", 0.004); p.line(u + 0.07, v, u, v + 0.055, "#7d5a38", 0.004); };
  crate(0.03, 0.845); crate(0.105, 0.845);
  if (!d.has("crate")) crate(0.067, 0.79);
  p.ring(0.155, 0.93, 0.026, "#c9a86a", 0.009);
  p.ring(0.155, 0.93, 0.016, "#b8935a", 0.008);
  // Distant headland.
  p.poly([[0, 0.62], [0.1, 0.55], [0.24, 0.6], [0.3, 0.62]], "rgba(70,100,130,0.55)");
}
