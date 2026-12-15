// The five pictures of Lantern Lane, with the differences planted in each.
// Coordinates are normalized across one panel; `alt` is a second spot that
// also counts, for the one difference that moves instead of changing.

import { drawBakeryLane, drawHarborDawn } from "./scenes-a.js";
import { drawSnowCabin, drawGreenhouse } from "./scenes-b.js";
import { drawNightMarket } from "./scenes-c.js";

export const SCENES = [
  {
    name: "Bakery Lane",
    tagline: "Dusk, warm bread, one sleepy cat.",
    seconds: 180,
    radius: 0.058,
    draw: drawBakeryLane,
    diffs: [
      { id: "moon", x: 0.86, y: 0.14, label: "the moon lost a bite" },
      { id: "awning", x: 0.36, y: 0.505, label: "the awning changed colour" },
      { id: "tart", x: 0.395, y: 0.745, label: "a tart left the window" },
      { id: "cat", x: 0.45, y: 0.8, label: "the sill cat wandered off" },
      { id: "clock", x: 0.575, y: 0.5, label: "the clock jumped ahead" },
      { id: "flowers", x: 0.655, y: 0.78, label: "the doorstep blooms turned gold" },
      { id: "lamp", x: 0.735, y: 0.515, label: "the street lamp went out" },
      { id: "bulb", x: 0.592, y: 0.365, label: "a string-light bulb is missing" },
    ],
  },
  {
    name: "Harbor Dawn",
    tagline: "First light over the fishing boats.",
    seconds: 180,
    radius: 0.055,
    draw: drawHarborDawn,
    diffs: [
      { id: "cloud", x: 0.6, y: 0.26, label: "a small cloud drifted away" },
      { id: "gull", x: 0.66, y: 0.28, label: "one gull left the flock" },
      { id: "stripes", x: 0.845, y: 0.45, label: "the lighthouse repainted itself" },
      { id: "beam", x: 0.6, y: 0.36, label: "the light beam switched off" },
      { id: "flag", x: 0.922, y: 0.142, label: "the gallery flag changed colour" },
      { id: "sail", x: 0.39, y: 0.6, label: "the big sail turned pink" },
      { id: "buoylight", x: 0.58, y: 0.79, label: "the buoy light went dark" },
      { id: "crate", x: 0.067, y: 0.815, label: "a crate left the quay" },
    ],
  },
  {
    name: "Snow Cabin",
    tagline: "Lamplight, woodsmoke and deep snow.",
    seconds: 165,
    radius: 0.05,
    draw: drawSnowCabin,
    diffs: [
      { id: "smoke", x: 0.68, y: 0.13, label: "the chimney smoke stopped" },
      { id: "icicle", x: 0.51, y: 0.475, label: "the longest icicle melted" },
      { id: "window", x: 0.63, y: 0.575, label: "a window went dark" },
      { id: "log", x: 0.8, y: 0.675, label: "a log left the wood pile" },
      { id: "scarf", x: 0.17, y: 0.685, label: "the snowman's scarf changed colour" },
      { id: "bauble", x: 0.93, y: 0.72, label: "a bauble changed colour" },
      { id: "prints", x: 0.57, y: 0.87, label: "the footprints filled with snow" },
    ],
  },
  {
    name: "The Greenhouse",
    tagline: "Tomatoes, sunflowers and one bold cat.",
    seconds: 165,
    radius: 0.05,
    draw: drawGreenhouse,
    diffs: [
      { id: "tomato", x: 0.36, y: 0.66, label: "a tomato ripened early" },
      { id: "sunflower", x: 0.62, y: 0.41, label: "the sunflower turned pink" },
      { id: "cat", x: 0.5, y: 0.72, label: "the door cat slipped inside" },
      { id: "robin", x: 0.17, y: 0.66, label: "the robin flew off" },
      { id: "can", x: 0.8, y: 0.83, label: "the watering can changed colour" },
      { id: "spray", x: 0.92, y: 0.82, label: "the spray of drops stopped" },
      { id: "sprout", x: 0.45, y: 0.81, label: "one seedling shot up" },
      { id: "butterfly", x: 0.8, y: 0.34, alt: { x: 0.24, y: 0.42 }, label: "the butterfly moved beds" },
    ],
  },
  {
    name: "Night Market",
    tagline: "Lanterns, dumplings and a very full moon.",
    seconds: 150,
    radius: 0.046,
    draw: drawNightMarket,
    diffs: [
      { id: "lantern", x: 0.612, y: 0.25, label: "a lantern changed colour" },
      { id: "canopy", x: 0.25, y: 0.51, label: "the dumpling canopy changed colour" },
      { id: "sign", x: 0.25, y: 0.613, label: "the sign lost its S" },
      { id: "steam", x: 0.28, y: 0.68, label: "a steamer stopped steaming" },
      { id: "cap", x: 0.39, y: 0.63, label: "the vendor's cap changed colour" },
      { id: "fruit", x: 0.79, y: 0.71, label: "the apples turned green" },
      { id: "balloon", x: 0.54, y: 0.5, label: "a balloon popped" },
      { id: "cat", x: 0.5, y: 0.74, label: "the market cat vanished" },
      { id: "bunting", x: 0.51, y: 0.475, label: "a bunting flag changed colour" },
    ],
  },
];
