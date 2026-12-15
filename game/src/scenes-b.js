// Scenes three and four: a snowbound cabin and a sunlit greenhouse.

export function drawSnowCabin(p, d, t) {
  p.skyGradient([[0, "#1c2b52"], [0.6, "#3d5a86"], [1, "#7d9bbd"]]);
  p.scatter(17, 70, (a, b, c) => p.circle(a, b * 0.55, 0.0015 + c * 0.0018, "rgba(255,255,255,0.85)"));
  p.glow(0.13, 0.15, 0.13, "rgba(220,235,255,0.45)");
  p.circle(0.13, 0.15, 0.042, "#eef4fb");
  p.circle(0.115, 0.14, 0.008, "#cfdce9");
  // Far pines.
  const pine = (u, v, s, tone) => {
    p.rect(u - 0.006 * s, v, 0.012 * s, 0.05 * s, "#4a3428");
    for (let i = 0; i < 3; i++) {
      const w = (0.055 - i * 0.013) * s, y = v - i * 0.055 * s;
      p.poly([[u - w, y], [u + w, y], [u, y - 0.085 * s]], tone);
      p.poly([[u - w * 0.55, y - 0.045 * s], [u + w * 0.55, y - 0.045 * s], [u, y - 0.085 * s]], "rgba(240,248,255,0.85)");
    }
  };
  pine(0.06, 0.62, 1.1, "#24473c");
  pine(0.94, 0.6, 1.25, "#24473c");
  pine(0.85, 0.66, 0.9, "#2c5548");
  pine(0.16, 0.68, 0.8, "#2c5548");
  // Snowfield.
  p.poly([[0, 0.66], [0.3, 0.6], [0.65, 0.64], [1, 0.6], [1, 1], [0, 1]], "#e8f1f9");
  p.ellipse(0.25, 0.86, 0.2, 0.035, "rgba(180,205,235,0.5)");
  p.ellipse(0.78, 0.92, 0.22, 0.04, "rgba(180,205,235,0.45)");
  // Cabin walls of logs.
  p.rect(0.3, 0.44, 0.42, 0.34, "#7a5138");
  for (let i = 0; i < 7; i++) p.line(0.3, 0.475 + i * 0.045, 0.72, 0.475 + i * 0.045, "rgba(50,30,18,0.45)", 0.006);
  p.poly([[0.26, 0.45], [0.51, 0.27], [0.76, 0.45]], "#5a3a28");
  p.poly([[0.26, 0.45], [0.51, 0.27], [0.76, 0.45], [0.72, 0.45], [0.51, 0.315], [0.3, 0.45]], "#f2f8fd");
  // Chimney and its smoke ribbon.
  p.rect(0.63, 0.24, 0.045, 0.11, "#6e4a3a");
  p.rect(0.625, 0.23, 0.055, 0.018, "#f2f8fd");
  if (!d.has("smoke")) {
    for (let i = 0; i < 5; i++) p.circle(0.652 + i * 0.016 + Math.sin(t + i) * 0.006, 0.2 - i * 0.032, 0.013 + i * 0.006, "rgba(235,242,250,0.6)");
  }
  // Icicles along the eave; the longest one melts away when changed.
  for (let i = 0; i < 9; i++) {
    const u = 0.31 + i * 0.05;
    if (d.has("icicle") && i === 4) continue;
    const len = 0.03 + (i % 3) * 0.014;
    p.poly([[u - 0.007, 0.452], [u + 0.007, 0.452], [u, 0.452 + len]], "rgba(210,235,250,0.95)");
  }
  // Windows: lamplit, one going dark in the changed picture.
  const window_ = (u, lit) => {
    p.rrect(u, 0.52, 0.09, 0.11, 0.008, lit ? "#ffd98a" : "#2c3e58");
    p.line(u + 0.045, 0.52, u + 0.045, 0.63, "#5a3a28", 0.007);
    p.line(u, 0.575, u + 0.09, 0.575, "#5a3a28", 0.007);
    p.rect(u - 0.006, 0.63, 0.102, 0.014, "#f2f8fd");
  };
  window_(0.345, true);
  window_(0.585, !d.has("window"));
  // Door with wreath.
  p.rrect(0.472, 0.56, 0.076, 0.22, 0.02, "#4c5e46");
  p.circle(0.535, 0.675, 0.007, "#f6c453");
  p.ring(0.51, 0.615, 0.024, "#3f6d43", 0.011);
  p.circle(0.51, 0.593, 0.007, "#c93b4a");
  p.circle(0.49, 0.63, 0.006, "#c93b4a");
  p.circle(0.53, 0.63, 0.006, "#c93b4a");
  // Wood pile beside the cabin; a log goes missing when changed.
  const log = (u, v) => { p.circle(u, v, 0.02, "#a87c50"); p.ring(u, v, 0.012, "#7d5a38", 0.004); p.circle(u, v, 0.004, "#7d5a38"); };
  log(0.755, 0.755); log(0.8, 0.755); log(0.845, 0.755);
  log(0.777, 0.715); log(0.822, 0.715);
  if (!d.has("log")) log(0.8, 0.675);
  // Snowman with scarf and carrot; the scarf changes colour.
  p.circle(0.17, 0.82, 0.055, "#f6fafd");
  p.circle(0.17, 0.72, 0.04, "#f6fafd");
  p.circle(0.17, 0.645, 0.03, "#f6fafd");
  p.circle(0.16, 0.64, 0.005, "#26303e");
  p.circle(0.18, 0.64, 0.005, "#26303e");
  p.poly([[0.17, 0.65], [0.205, 0.657], [0.17, 0.662]], "#e07b39");
  p.rect(0.138, 0.668, 0.064, 0.018, d.has("scarf") ? "#2e7d74" : "#c93b4a");
  p.rect(0.185, 0.68, 0.02, 0.055, d.has("scarf") ? "#2e7d74" : "#c93b4a");
  p.line(0.132, 0.71, 0.085, 0.66, "#5a3a28", 0.007);
  p.line(0.208, 0.71, 0.255, 0.65, "#5a3a28", 0.007);
  p.circle(0.17, 0.71, 0.006, "#26303e");
  p.circle(0.17, 0.74, 0.006, "#26303e");
  // Decorated pine by the path; one bauble changes.
  pine(0.9, 0.86, 1.5, "#2c5548");
  const bauble = (u, v, c) => p.circle(u, v, 0.011, c);
  bauble(0.9, 0.62, "#f6c453");
  bauble(0.87, 0.7, "#c93b4a");
  bauble(0.93, 0.72, d.has("bauble") ? "#8fd0c5" : "#e88bb0");
  bauble(0.885, 0.79, "#8fd0c5");
  bauble(0.92, 0.81, "#f6c453");
  // Sled leaning by the door, and footprints in the snow.
  p.line(0.4, 0.8, 0.455, 0.7, "#a8433a", 0.01);
  p.line(0.42, 0.81, 0.475, 0.71, "#c2554c", 0.01);
  p.line(0.415, 0.775, 0.44, 0.775, "#7d5a38", 0.006);
  p.line(0.435, 0.735, 0.46, 0.735, "#7d5a38", 0.006);
  if (!d.has("prints")) {
    for (let i = 0; i < 5; i++) p.ellipse(0.5 + i * 0.035, 0.815 + i * 0.028, 0.011, 0.006, "rgba(150,180,215,0.8)", 0.5);
  }
  // Falling snow, same in both panels.
  p.scatter(23, 80, (a, b, c) => p.circle((a + t * 0.008 * (0.5 + c)) % 1, (b + t * 0.02 * (0.4 + c)) % 1, 0.0022 + c * 0.0025, "rgba(255,255,255,0.8)"));
}

export function drawGreenhouse(p, d, t) {
  p.skyGradient([[0, "#a8d8ea"], [0.55, "#d8efd8"], [1, "#f2e8b8"]]);
  p.glow(0.88, 0.13, 0.15, "rgba(255,235,160,0.75)");
  p.circle(0.88, 0.13, 0.045, "#ffdf8e");
  const cloud = (u, v, s) => {
    p.ellipse(u, v, 0.07 * s, 0.024 * s, "rgba(255,255,255,0.95)");
    p.ellipse(u + 0.045 * s, v + 0.01 * s, 0.05 * s, 0.018 * s, "rgba(255,255,255,0.95)");
  };
  cloud(0.2, 0.12, 1);
  cloud(0.55, 0.08, 0.75);
  // Rolling lawn and flower beds.
  p.poly([[0, 0.58], [0.35, 0.52], [0.7, 0.57], [1, 0.53], [1, 1], [0, 1]], "#7fb069");
  p.ellipse(0.18, 0.88, 0.17, 0.055, "#5d8a4c");
  p.ellipse(0.84, 0.9, 0.16, 0.05, "#5d8a4c");
  p.scatter(61, 90, (a, b, c) => p.circle(a, 0.6 + b * 0.38, 0.004 + c * 0.004, ["#e88bb0", "#f6c453", "#ffffff", "#c39bd3"][Math.floor(c * 4) % 4]));
  // Glasshouse frame.
  p.poly([[0.3, 0.78], [0.3, 0.42], [0.5, 0.26], [0.7, 0.42], [0.7, 0.78]], "rgba(190,230,240,0.5)");
  p.line(0.3, 0.78, 0.3, 0.42, "#3f6d5a", 0.01);
  p.line(0.7, 0.78, 0.7, 0.42, "#3f6d5a", 0.01);
  p.line(0.3, 0.42, 0.5, 0.26, "#3f6d5a", 0.01);
  p.line(0.7, 0.42, 0.5, 0.26, "#3f6d5a", 0.01);
  p.line(0.3, 0.78, 0.7, 0.78, "#3f6d5a", 0.01);
  p.line(0.4, 0.78, 0.4, 0.345, "rgba(63,109,90,0.75)", 0.006);
  p.line(0.6, 0.78, 0.6, 0.345, "rgba(63,109,90,0.75)", 0.006);
  p.line(0.5, 0.78, 0.5, 0.26, "rgba(63,109,90,0.75)", 0.006);
  p.line(0.3, 0.58, 0.7, 0.58, "rgba(63,109,90,0.6)", 0.005);
  p.poly([[0.36, 0.4], [0.44, 0.33], [0.4, 0.55], [0.34, 0.6]], "rgba(255,255,255,0.35)");
  // Plants inside: tomato vine with fruit, one tomato ripening early.
  p.line(0.38, 0.78, 0.38, 0.5, "#3f7d43", 0.007);
  p.ellipse(0.355, 0.58, 0.028, 0.016, "#4e9a51", -0.6);
  p.ellipse(0.405, 0.64, 0.028, 0.016, "#4e9a51", 0.6);
  p.ellipse(0.355, 0.7, 0.028, 0.016, "#57ab5c", -0.6);
  p.circle(0.4, 0.56, 0.017, "#d64541");
  p.circle(0.36, 0.66, 0.017, d.has("tomato") ? "#d64541" : "#a8c686");
  p.circle(0.405, 0.74, 0.017, "#d64541");
  // Tall sunflower inside; a petal ring changes shade.
  p.line(0.62, 0.78, 0.62, 0.44, "#3f7d43", 0.008);
  p.ellipse(0.59, 0.62, 0.032, 0.017, "#4e9a51", -0.7);
  p.ellipse(0.65, 0.7, 0.032, 0.017, "#57ab5c", 0.7);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    p.ellipse(0.62 + Math.cos(a) * 0.04, 0.41 + Math.sin(a) * 0.055, 0.016, 0.01, d.has("sunflower") ? "#e88bb0" : "#f6c453", a);
  }
  p.circle(0.62, 0.41, 0.03, "#7a4a26");
  p.scatter(5, 26, (a, b) => p.circle(0.6 + a * 0.04, 0.385 + b * 0.05, 0.0035, "#5a3618"));
  // Door ajar with a cat peeking out, gone when changed.
  p.rrect(0.465, 0.58, 0.07, 0.2, 0.01, "rgba(63,109,90,0.85)");
  if (!d.has("cat")) {
    p.circle(0.5, 0.72, 0.026, "#e07b39");
    p.poly([[0.482, 0.705], [0.486, 0.685], [0.496, 0.7]], "#e07b39");
    p.poly([[0.504, 0.7], [0.514, 0.685], [0.518, 0.705]], "#e07b39");
    p.circle(0.491, 0.72, 0.004, "#26303e");
    p.circle(0.509, 0.72, 0.004, "#26303e");
  }
  // Picket fence and a robin on a post.
  for (let i = 0; i < 7; i++) {
    const u = 0.03 + i * 0.045;
    p.poly([[u, 0.72], [u + 0.014, 0.7], [u + 0.028, 0.72], [u + 0.028, 0.82], [u, 0.82]], "#f2ead8");
  }
  p.line(0.02, 0.75, 0.33, 0.75, "#e2d4b8", 0.008);
  if (!d.has("robin")) {
    p.ellipse(0.16, 0.665, 0.026, 0.02, "#8a6a4a", -0.3);
    p.circle(0.183, 0.65, 0.015, "#8a6a4a");
    p.circle(0.188, 0.655, 0.011, "#d64541");
    p.poly([[0.196, 0.648], [0.214, 0.653], [0.196, 0.658]], "#f6c453");
    p.line(0.14, 0.675, 0.115, 0.7, "#6e5236", 0.007);
  }
  // Watering can that changes colour, with a spray of drops.
  const can = d.has("can") ? "#c93b4a" : "#2e7d74";
  p.rrect(0.76, 0.8, 0.085, 0.07, 0.012, can);
  p.poly([[0.845, 0.81], [0.9, 0.77], [0.91, 0.79], [0.845, 0.85]], can);
  p.ring(0.79, 0.79, 0.026, can, 0.009);
  if (!d.has("spray")) {
    for (let i = 0; i < 6; i++) p.circle(0.905 + (i % 3) * 0.014, 0.8 + Math.floor(i / 3) * 0.03 + Math.sin(t * 3 + i) * 0.004, 0.0045, "#7fc4de");
  }
  // Terracotta pots with seedlings; one seedling sprouts taller.
  const pot = (u, tall) => {
    p.poly([[u - 0.03, 0.86], [u + 0.03, 0.86], [u + 0.022, 0.92], [u - 0.022, 0.92]], "#b4623a");
    p.line(u, 0.86, u, 0.86 - tall, "#3f7d43", 0.006);
    p.ellipse(u - 0.016, 0.855 - tall, 0.017, 0.009, "#57ab5c", -0.6);
    p.ellipse(u + 0.016, 0.855 - tall, 0.017, 0.009, "#4e9a51", 0.6);
  };
  pot(0.36, 0.035);
  pot(0.45, d.has("sprout") ? 0.085 : 0.035);
  pot(0.54, 0.035);
  // Butterfly drifting over the beds; it lands elsewhere when changed.
  const bx = d.has("butterfly") ? 0.24 : 0.8;
  const by = (d.has("butterfly") ? 0.42 : 0.34) + Math.sin(t * 2.2) * 0.012;
  const flap = 0.6 + Math.abs(Math.sin(t * 7)) * 0.5;
  p.ellipse(bx - 0.02 * flap, by, 0.022, 0.014, "#c39bd3", -0.5);
  p.ellipse(bx + 0.02 * flap, by, 0.022, 0.014, "#c39bd3", 0.5);
  p.ellipse(bx, by + 0.004, 0.006, 0.018, "#4a3560");
  // Stone path to the door.
  for (let i = 0; i < 4; i++) p.ellipse(0.5 + (i % 2 ? 0.02 : -0.02), 0.82 + i * 0.045, 0.045 - i * -0.004, 0.016, "#cfc4ae");
}
