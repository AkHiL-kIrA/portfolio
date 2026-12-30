// The container world: table arena, glass walls, fruit, props, odor plumes carried by wind, a lamp.
// Port of flybrain/world/world.py (physics only; no behavior). Worlds decide what reaches the senses, never
// where the fly goes.
//
// Backward compatible: `new ContainerWorld(chemistry)` is the original glass container with five fruits.
// New (all optional, used by container.html):
//   world.loadScene('kitchen' | 'orchard' | 'lab' | 'picnic' | 'glass', { shuffle })   SCENES below
//   world.props            one list of props (boards, plates, leaves, bowls...) that render(), wallContact(),
//                          clamp(), groundHeight() and tasteAt() all read; foods live in world.fruits as before
//   world.decayRate        ripeness stages per sim second (0 = off); fruit age 0 fresh, 1 ripe, 2 fermenting, 3 mouldy
//   world.lamp             { x, y, z, power 0..1 }: a point light the fly sees and that lights what it sees
//   world.daylight         0 (night) .. 1 (day, default)
//   world.looming          null or { x, y, z, r }: a dark disc above the table (a hand waved over the fly)
//   world.gusts            true: wind speed and direction drift smoothly around world.windBase
//
// Object shapes (sensing uses cheap analytic shapes, not the meshes):
//   dome  half ellipsoid, semi-axes a, b (footprint) and h (height)      fruit, berries, pebbles, drops
//   cyl   elliptic cylinder 0..h, solid with a top                       bowl, leaves, agar, puddle, crumbs
//   dish  open cylinder: wall 0..h and a floor at `floor`                plate, petri dish
//   box   box of half sizes a, b, height h                               cutting board

export const FRUIT_MODELS = {       // model file, footprint radius (mm), visual colour (r,g,b,uv), visual height / radius
  banana: { model: 'banana', radius: 9, rgbu: [0.95, 0.85, 0.2, 0.05], height: 0.5 },
  apple: { model: 'apple', radius: 8, rgbu: [0.75, 0.12, 0.1, 0.05], height: 1.0 },
  vinegar: { model: 'soda-bottle', radius: 6, rgbu: [0.3, 0.55, 0.35, 0.1], height: 3.0 },
  orange: { model: 'orange', radius: 8, rgbu: [0.95, 0.5, 0.1, 0.05], height: 1.0 },
  moldy_fruit: { model: 'apple-half', radius: 7, rgbu: [0.35, 0.4, 0.25, 0.05], height: 0.6 },
};
export const WALL_HEIGHT = 8;
const TABLE = [0.85, 0.80, 0.72, 0.10], ROOM_FLOOR = [0.14, 0.16, 0.18, 0.03];
const SKY_Z = [0.90, 0.95, 1.00, 1.00], SKY_H = [0.25, 0.27, 0.30, 0.20], GLASS = [0.55, 0.62, 0.70, 0.35];
const LAMP_RGBU = [1.0, 0.92, 0.75, 0.12];          // warm white LED: little UV
const LOOM_RGBU = [0.04, 0.04, 0.05, 0.02];         // the waved hand / card: dark
const NIGHT = 0.03;                                  // light left at daylight 0 (moon, room glow)

// ---------------------------------------------------------------- food chemistry
// Volatile profiles over meta.chemistry.chemicals (relative units like the five built-in fruits), sugar / water /
// bitter 0..1. Rough and simplified: each food has dozens of volatiles, the model has 10 channels, so these are
// "which of the 10 are notable" mapped to dominant ~0.8, present ~0.4, trace ~0.1. Sugar ~ g per 100 g / 12, capped.
// Sources (qualitative headspace composition):
//   strawberry  Ulrich et al. 2018 J Agric Food Chem (ethyl / methyl butanoate and hexanoate dominate)
//   plum        Pino & Quijano 2012 Food Sci Technol 32:76 (ethyl butanoate, ethyl hexanoate, 1-hexanol)
//   melon       Beaulieu & Grimm 2001 J Agric Food Chem 49:1345 (acetate and ethyl esters rise with maturity)
//   blueberry   Gilbert et al. 2015 PLoS ONE 10:e0138494 (C6 aldehydes / hexanal lead, esters low, some terpenes)
//   raspberry   Aprea et al. 2009 J Agric Food Chem 57:4011 (raspberry ketone, ionones: not in the model; C6 present)
//   apple half  Espino-Diaz et al. 2016 Food Technol Biotechnol 54:375 (cutting releases hexanal / hexenal)
//   bread       Pico et al. 2015 Food Res Int 75:200 (crumb: alcohols, hexanal; little else of the 10)
//   cider       Xu, Fan & Qian 2007 J Agric Food Chem 55:3051 (ethyl esters + ethanol; acetic acid when souring)
//   mushroom    Maga 1981 J Agric Food Chem 29:1 (1-octen-3-ol is the "mushroom alcohol")
// Decay direction (DECAY below): Zhu et al. 2003 J Chem Ecol 29:899 and Becher et al. 2012 Funct Ecol 26:822
// (yeast fermentation: ethanol, then acetic acid; flies prefer it); La Guerche et al. 2006 J Agric Food Chem 54:9193
// (rotting grapes: geosmin and 1-octen-3-ol from moulds); Stensmyr et al. 2012 Cell 151:1345 (geosmin -> Or56a / DA2,
// aversive). The timing is a model choice; the direction of the change is real.
export const FOODS = {
  //            shape (mm, after the visual scale)                  vision rgbu                taste                                   volatiles
  strawberry:  { name: 'Strawberry', file: 'strawberry', scale: 0.8, shape: 'dome', a: 13.9, b: 8.5, h: 17.4, rgbu: [0.62, 0.03, 0.04, 0.05],
                 sugar: 0.45, water: 0.7, bitter: 0, ages: true, vol: { isoamyl_acetate: 0.1, ethyl_butyrate: 0.8, ethyl_hexanoate: 0.45, hexanol: 0.35, acetic_acid: 0.05, ethanol: 0.1, limonene: 0.08 } },
  plum:        { name: 'Plum', file: 'plum', scale: 0.55, shape: 'dome', a: 11.6, b: 10.9, h: 27.1, rgbu: [0.18, 0.07, 0.22, 0.22],
                 sugar: 0.8, water: 0.65, bitter: 0.03, ages: true, vol: { isoamyl_acetate: 0.05, ethyl_butyrate: 0.5, ethyl_hexanoate: 0.4, hexanol: 0.45, limonene: 0.08 } },
  melon_slice: { name: 'Melon slice', file: 'melon_slice', scale: 0.5, shape: 'dome', a: 20.2, b: 8, h: 17.8, rgbu: [0.85, 0.4, 0.12, 0.05],
                 sugar: 0.65, water: 0.85, bitter: 0, ages: true, vol: { isoamyl_acetate: 0.3, ethyl_butyrate: 0.45, ethyl_hexanoate: 0.4, hexanol: 0.35, ethanol: 0.05 } },
  blueberry:   { name: 'Blueberry', file: 'blueberry', scale: 1, shape: 'dome', a: 5.2, b: 5.2, h: 8.4, rgbu: [0.1, 0.12, 0.25, 0.3],
                 sugar: 0.8, water: 0.6, bitter: 0.02, ages: true, vol: { ethyl_butyrate: 0.1, ethyl_hexanoate: 0.1, hexanol: 0.75, limonene: 0.25, citral: 0.1 } },
  raspberry:   { name: 'Raspberry', file: 'raspberry', scale: 0.9, shape: 'dome', a: 8, b: 7.9, h: 16.9, rgbu: [0.55, 0.04, 0.08, 0.05],
                 sugar: 0.4, water: 0.7, bitter: 0.05, ages: true, vol: { ethyl_butyrate: 0.12, ethyl_hexanoate: 0.12, hexanol: 0.45, acetic_acid: 0.05, ethanol: 0.1, limonene: 0.1, citral: 0.1 } },
  apple_half:  { name: 'Apple half', file: 'apple_half', scale: 0.5, shape: 'dome', a: 14.6, b: 12.9, h: 16.9, rgbu: [0.78, 0.68, 0.45, 0.05],
                 sugar: 0.85, water: 0.7, bitter: 0, ages: true, vol: { isoamyl_acetate: 0.35, ethyl_butyrate: 0.25, ethyl_hexanoate: 0.45, hexanol: 0.95 } },
  crumbs:      { name: 'Bread crumbs', file: 'crumbs', scale: 1, shape: 'cyl', a: 9.2, b: 5.7, h: 1.8, rgbu: [0.7, 0.5, 0.25, 0.06],
                 sugar: 0.3, water: 0.05, bitter: 0, ages: false, vol: { isoamyl_acetate: 0.1, ethyl_hexanoate: 0.05, hexanol: 0.3, acetic_acid: 0.08, ethanol: 0.35, octenol_1_3: 0.05 } },
  cider_puddle:{ name: 'Spilled cider', file: 'cider_puddle', scale: 1, shape: 'cyl', a: 17.5, b: 13.9, h: 0.6, rgbu: [0.45, 0.25, 0.06, 0.08],
                 sugar: 0.35, water: 0.9, bitter: 0.05, ages: false, vol: { isoamyl_acetate: 0.35, ethyl_butyrate: 0.45, ethyl_hexanoate: 0.4, hexanol: 0.15, acetic_acid: 0.5, ethanol: 0.95 } },
  water_drop:  { name: 'Water drop', file: 'drop_m', scale: 1, shape: 'dome', a: 1.5, b: 1.5, h: 1.2, rgbu: [0.45, 0.5, 0.55, 0.25],
                 sugar: 0, water: 1, bitter: 0, ages: false, vol: {} },
  big_drop:    { name: 'Water drop', file: 'drop_l', scale: 1, shape: 'dome', a: 2.6, b: 2.6, h: 1.9, rgbu: [0.45, 0.5, 0.55, 0.25],
                 sugar: 0, water: 1, bitter: 0, ages: false, vol: {} },
  small_drop:  { name: 'Water drop', file: 'drop_s', scale: 1, shape: 'dome', a: 0.8, b: 0.8, h: 0.65, rgbu: [0.45, 0.5, 0.55, 0.25],
                 sugar: 0, water: 1, bitter: 0, ages: false, vol: {} },
  sugar_agar:  { name: 'Sugar agar', file: 'agar_disc', scale: 1, shape: 'cyl', a: 44, b: 44, h: 3.9, rgbu: [0.7, 0.52, 0.15, 0.1],
                 sugar: 0.2, water: 0.85, bitter: 0, ages: false, vol: {} },     // plain sucrose agar: nothing volatile (model choice)
  mushroom:    { name: 'Mushroom', kenney: 'mushroom', radius: 6, shape: 'dome', heightK: 1.4, rgbu: [0.75, 0.65, 0.55, 0.06],
                 sugar: 0.05, water: 0.6, bitter: 0.05, ages: false, vol: { hexanol: 0.1, geosmin: 0.05, octenol_1_3: 0.9 } },
};

// Ripening (age 0..3): manifest taste_per_stage and vision multipliers; volatiles: esters rise then fall, green C6 notes
// fade, yeast makes ethanol, acetic acid bacteria turn it into acetic acid, then moulds add geosmin and 1-octen-3-ol.
// Every entry is identity at age 1 (ripe), so fruit that is not ageing smells exactly like its base profile.
const DECAY = {
  sugar: [0.7, 1.0, 0.85, 0.4], water: [1.0, 1.0, 1.1, 0.6], bitterAdd: [0, 0, 0.1, 0.6],
  ester: [0.5, 1, 1.3, 0.35], green: [1.2, 1, 0.7, 0.35], terpene: [1, 1, 0.8, 0.4],
  ethanolPerSugar: [0, 0, 0.7, 0.35], aceticPerSugar: [0, 0, 0.25, 0.6], geosmin: [0, 0, 0, 0.9], octenol: [0, 0, 0.05, 0.7],
  vision: [[1.08, 1.1, 1.02, 1.0], [1, 1, 1, 1], [0.62, 0.5, 0.4, 1.1], [0.75, 0.75, 0.72, 1.6]],
};
export const AGE_STAGES = ['fresh', 'ripe', 'fermenting', 'mouldy'];
function lerp4(arr, t) {
  t = Math.min(3, Math.max(0, t));
  const i = Math.min(2, Math.floor(t)), f = t - i, a = arr[i], b = arr[i + 1];
  return Array.isArray(a) ? a.map((v, k) => v + (b[k] - v) * f) : a + (b - a) * f;
}

// ---------------------------------------------------------------- props (no food)
// dims after the visual scale used by the page; z0 is set when placed (on the table or on another prop)
export const PROPS = {
  cutting_board: { name: 'Cutting board', file: 'cutting_board', scale: 1, shape: 'box', a: 50, b: 31, h: 8, rgbu: [0.3, 0.17, 0.09, 0.06], walk: true },
  ceramic_bowl:  { name: 'Bowl', file: 'ceramic_bowl', scale: 0.8, shape: 'cyl', a: 28.2, b: 28.2, h: 25.5, rgbu: [0.55, 0.62, 0.52, 0.12], top: [0.3, 0.36, 0.3, 0.08], solid: true },
  plate:         { name: 'Plate', file: 'plate', scale: 0.8, shape: 'dish', a: 44, b: 44, h: 9.4, floor: 2.6, rimIn: 0.45, rgbu: [0.85, 0.84, 0.8, 0.15], walk: true },
  petri_dish:    { name: 'Petri dish', file: 'petri_dish', scale: 1, shape: 'dish', a: 45, b: 45, h: 14, floor: 1.1, rimIn: 0.97, rgbu: [0.55, 0.62, 0.7, 0.3], glass: true, walk: true },
  leaf_apple:    { name: 'Leaf', file: 'leaf_apple', scale: 1, shape: 'cyl', a: 17, b: 8, h: 1.2, rgbu: [0.55, 0.42, 0.08, 0.03], walk: true },
  leaf_oak:      { name: 'Leaf', file: 'leaf_oak', scale: 1, shape: 'cyl', a: 17, b: 12, h: 1.5, rgbu: [0.25, 0.12, 0.04, 0.03], walk: true },
  leaf_maple:    { name: 'Leaf', file: 'leaf_maple', scale: 1, shape: 'cyl', a: 12, b: 13, h: 1.5, rgbu: [0.6, 0.15, 0.04, 0.03], walk: true },
  twig:          { name: 'Twig', file: 'twig', scale: 1, shape: 'cyl', a: 30, b: 1.6, h: 2.6, rgbu: [0.16, 0.12, 0.08, 0.04], walk: true },
  pebble_a:      { name: 'Pebble', file: 'pebble_a', scale: 1.6, shape: 'dome', a: 3.9, b: 3.3, h: 4.6, rgbu: [0.3, 0.28, 0.26, 0.06], walk: true },
  pebble_b:      { name: 'Pebble', file: 'pebble_b', scale: 1.8, shape: 'dome', a: 3.3, b: 2.8, h: 3.7, rgbu: [0.45, 0.35, 0.22, 0.06], walk: true },
  pebble_c:      { name: 'Pebble', file: 'pebble_c', scale: 1.4, shape: 'dome', a: 5.4, b: 4.8, h: 5.8, rgbu: [0.1, 0.1, 0.11, 0.04], walk: true },
};

// ---------------------------------------------------------------- scenes
// Props and the lab dish are true size; fruit is shrunk to about half (plum 27 mm tall, melon slice 40 mm) so a
// scene fits on an 18 x 13 cm table. The page says so.
export const SCENES = {
  glass:   { name: 'Glass container', width: 160, height: 120, ground: 'glass', fly: [0, -35],
             foods: [['banana', -45, 30], ['apple', 45, 30], ['vinegar', 0, 42], ['orange', -50, -15], ['moldy_fruit', 50, -15]] },
  kitchen: { name: 'Kitchen counter', width: 180, height: 130, ground: 'kitchen_wood', fly: [-4, -18],
             props: [['cutting_board', -42, 24, 0.2], ['ceramic_bowl', 52, 32, 0]],
             foods: [['strawberry', -50, 26, 1.1], ['plum', -58, -36, 0], ['melon_slice', 6, -44, 0.3], ['cider_puddle', 34, -10, 0.6],
                     ['crumbs', 66, -40, 0.4], ['water_drop', 20, 16, 0], ['big_drop', -30, -14, 0], ['banana', -18, 34, 0.4]] },
  orchard: { name: 'Orchard floor', width: 180, height: 130, ground: 'orchard_soil', fly: [10, -18],
             props: [['leaf_apple', -40, 25, 0.4], ['leaf_oak', 22, 34, 2.2], ['leaf_maple', 50, -22, 1], ['leaf_apple', -2, -42, 3.5],
                     ['twig', -30, -12, 0.5], ['pebble_a', 32, 6, 0], ['pebble_b', 37, 11, 1], ['pebble_c', -62, -42, 2], ['pebble_a', -14, 46, 3], ['pebble_c', 70, 44, 1]],
             foods: [['apple_half', -55, -28, 0.8, { age: 1.7 }], ['plum', 62, 22, 0, { age: 1.3 }], ['raspberry', 6, 16, 0], ['mushroom', -66, 36, 0], ['apple', 30, -46, 0, { age: 2.4 }]] },
  lab:     { name: 'Lab dish', width: 180, height: 130, ground: 'lab_bench', fly: [30, -36],
             props: [['petri_dish', -32, 4, 0]],
             foods: [['sugar_agar', -32, 4, 0], ['water_drop', 38, 22, 0], ['small_drop', 50, 10, 0], ['big_drop', 32, -16, 0], ['water_drop', -26, 16, 0],
                     ['small_drop', -42, -10, 0], ['banana', 58, -40, 0.3], ['vinegar', 60, 42, 0]] },
  picnic:  { name: 'Picnic', width: 180, height: 130, ground: 'picnic_gingham', fly: [12, -20],
             props: [['plate', -32, 6, 0], ['ceramic_bowl', 56, 34, 0]],
             foods: [['strawberry', -38, 14, 0.5], ['blueberry', -20, -6, 0], ['blueberry', -26, -2, 0], ['raspberry', -44, -12, 0],
                     ['melon_slice', 46, -36, 2.6], ['crumbs', 12, 44, 0], ['small_drop', 30, 2, 0], ['apple_half', -66, 44, 0.4]] },
};
const GROUNDS = {          // fly-vision reflectance of the table top (manifest ground rgbu)
  glass: TABLE, kitchen_wood: [0.62, 0.48, 0.34, 0.08], orchard_soil: [0.12, 0.09, 0.06, 0.03],
  lab_bench: [0.33, 0.34, 0.36, 0.12], picnic_gingham: [0.55, 0.22, 0.2, 0.08],
};
const GINGHAM = { period: 8, white: [0.78, 0.76, 0.72, 0.1], red: [0.55, 0.08, 0.08, 0.05] };

let nextId = 1;

function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export class ContainerWorld {
  constructor(chemistry, { width = 160, height = 120, scene = null } = {}) {
    this.chem = chemistry;
    this.width = width; this.height = height;
    this.time = 0;
    this.wind = { speed: 150, angle: -Math.PI / 2 };
    this.windBase = { ...this.wind };
    this.gusts = false;
    this._gustPhase = [Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28];
    this.fruits = new Map();
    this.props = [];
    this.scene = 'glass';
    this.ground = TABLE;
    this.groundKind = 'glass';
    this.decayRate = 0;
    this.lamp = { x: -40, y: -8, z: 45, power: 0 };
    this.daylight = 1;
    this.looming = null;
    this._odor = new Float32Array(chemistry.chemicals.length);
    this._ci = Object.fromEntries(chemistry.chemicals.map((c, i) => [c, i]));
    if (scene) this.loadScene(scene);
    else for (const [t, x, y] of SCENES.glass.foods) this.addFruit(t, x, y);
  }

  // ---------------------------------------------------------------- scenes, props, food
  /** Replace the table, props and food with a preset. shuffle: scatter them randomly instead of the layout. */
  loadScene(name, { shuffle = false, seed = (Math.random() * 1e9) >>> 0 } = {}) {
    const S = SCENES[name] || SCENES.glass;
    this.scene = SCENES[name] ? name : 'glass';
    this.width = S.width; this.height = S.height;
    this.groundKind = S.ground; this.ground = GROUNDS[S.ground] || TABLE;
    this.props = []; this.fruits.clear();
    for (const [t, x, y, yaw = 0] of S.props || []) this.addProp(t, x, y, yaw);
    for (const [t, x, y, yaw = 0, o = {}] of S.foods) this.addFruit(t, x, y, { yaw, ...o });
    this.flyStart = S.fly.slice();
    if (shuffle) this.shuffle(seed);
    return this;
  }

  /** Scatter props and food at random (no overlaps; food may land on boards, plates and dishes). */
  shuffle(seed = (Math.random() * 1e9) >>> 0, avoid = null) {
    const r = rng(seed), W = this.width / 2, H = this.height / 2;
    const big = this.props.slice().sort((p, q) => Math.max(q.a, q.b) - Math.max(p.a, p.b));
    const placed = [];
    const free = (x, y, R, list) => list.every((o) => Math.hypot(x - o.x, y - o.y) > R + o.R + 2) && (!avoid || Math.hypot(x - avoid[0], y - avoid[1]) > R + 8);
    for (const p of big) {
      const R = Math.max(p.a, p.b) * (p.shape === 'box' ? 1.15 : 1);
      for (let k = 0; k < 200; k++) {
        const x = (r() * 2 - 1) * (W - R - 2), y = (r() * 2 - 1) * (H - R - 2);
        if (free(x, y, R, placed) || k === 199) { this._place(p, x, y, r() * 6.283); placed.push({ x, y, R }); break; }
      }
    }
    const solid = placed.filter((_, i) => !big[i].walk), foods = [...this.fruits.values()];
    const attached = foods.filter((f) => f.type === 'sugar_agar');
    for (const f of attached) { const d = this.props.find((p) => p.type === 'petri_dish'); if (d) this.moveFruit(f.id, d.x, d.y); }
    const taken = [];
    for (const f of foods) {
      if (attached.includes(f)) continue;
      const R = Math.max(f.a, f.b);
      for (let k = 0; k < 300; k++) {
        const x = (r() * 2 - 1) * (W - R - 3), y = (r() * 2 - 1) * (H - R - 3);
        if ((free(x, y, R, solid) && free(x, y, R, taken)) || k === 299) {
          f.yaw = r() * 6.283; f.cos = Math.cos(f.yaw); f.sin = Math.sin(f.yaw);
          this.moveFruit(f.id, x, y); taken.push({ x, y, R }); break;
        }
      }
    }
  }

  _shape(o, def) {
    o.shape = def.shape; o.a = def.a; o.b = def.b; o.h = def.h;
    o.cos = Math.cos(o.yaw || 0); o.sin = Math.sin(o.yaw || 0);
    o.R = Math.hypot(o.shape === 'box' ? Math.hypot(o.a, o.b) : Math.max(o.a, o.b), o.h / 2);   // bounding sphere around (x, y, z0 + h/2)
  }

  addProp(type, x, y, yaw = 0) {
    const def = PROPS[type];
    const p = { id: `p${nextId++}`, type, ...def, x, y, yaw, z0: 0 };
    this._shape(p, def);
    p.z0 = this.supportHeight(x, y, p);
    this.props.push(p);
    return p;
  }
  _place(p, x, y, yaw) { p.x = x; p.y = y; p.yaw = yaw; p.cos = Math.cos(yaw); p.sin = Math.sin(yaw); }

  addFruit(type, x, y, { yaw = 0, age = 1, z0 = null } = {}) {
    let f;
    const legacy = this.chem.fruits[type] && FRUIT_MODELS[type];
    if (legacy) {
      const prof = this.chem.fruits[type], look = FRUIT_MODELS[type];
      f = { id: `f${nextId++}`, type, x, y, name: prof.name, sugar: prof.sugar, toxicity: prof.toxicity, water: 0.4,
            volatiles: Float32Array.from(prof.volatiles), ...look, phase: Math.random() * 6.28, eaten: 0, amount: 1,
            ages: type !== 'vinegar' && type !== 'moldy_fruit' };
      f.shape = 'dome'; f.a = f.b = look.radius; f.h = look.height * look.radius; f.gh = 0.55 * look.radius;
    } else {
      const d = FOODS[type];
      if (!d) throw new Error(`unknown food ${type}`);
      const vol = new Float32Array(this.chem.chemicals.length);
      for (const [k, v] of Object.entries(d.vol)) if (k in this._ci) vol[this._ci[k]] = v;
      f = { id: `f${nextId++}`, type, x, y, name: d.name, sugar: d.sugar, toxicity: d.bitter, water: d.water, volatiles: vol,
            rgbu: d.rgbu.slice(), phase: Math.random() * 6.28, eaten: 0, amount: 1, ages: d.ages, file: d.file, kenney: d.kenney, scale: d.scale };
      f.shape = d.shape;
      if (d.kenney) { f.model = d.kenney; f.a = f.b = d.radius; f.h = d.heightK * d.radius; f.height = d.heightK; }
      else { f.a = d.a; f.b = d.b; f.h = d.h; }
      f.radius = d.radius || Math.sqrt(f.a * f.b);
      f.gh = f.shape === 'dome' ? f.h : 0;
    }
    f.yaw = yaw; f.cos = Math.cos(yaw); f.sin = Math.sin(yaw);
    f.R = Math.hypot(Math.max(f.a, f.b), f.h / 2);
    f.base = { sugar: f.sugar, water: f.water, bitter: f.toxicity, volatiles: Float32Array.from(f.volatiles), rgbu: f.rgbu.slice() };
    f.age = f.ages ? age : 1;
    f.z0 = z0 ?? this.supportHeight(x, y, f);
    this.fruits.set(f.id, f);
    if (f.age !== 1) this._applyAge(f);
    return f;
  }
  removeFruit(id) { this.fruits.delete(id); }
  moveFruit(id, x, y) {
    const f = this.fruits.get(id); if (!f) return;
    f.x = Math.max(-this.width / 2, Math.min(this.width / 2, x)); f.y = Math.max(-this.height / 2, Math.min(this.height / 2, y));
    f.z0 = this.supportHeight(f.x, f.y, f);
  }

  /** Recompute a fruit's taste, smell and colour from its age (0 fresh .. 3 mouldy). */
  _applyAge(f) {
    const t = f.age, B = f.base, ci = this._ci, v = f.volatiles;
    f.sugar = B.sugar * lerp4(DECAY.sugar, t);
    f.water = B.water * lerp4(DECAY.water, t);
    f.toxicity = Math.min(1, B.bitter + lerp4(DECAY.bitterAdd, t));
    const es = lerp4(DECAY.ester, t), gr = lerp4(DECAY.green, t), te = lerp4(DECAY.terpene, t);
    for (let k = 0; k < v.length; k++) v[k] = B.volatiles[k];
    for (const c of ['isoamyl_acetate', 'ethyl_butyrate', 'ethyl_hexanoate']) if (c in ci) v[ci[c]] *= es;
    if ('hexanol' in ci) v[ci.hexanol] *= gr;
    for (const c of ['limonene', 'citral']) if (c in ci) v[ci[c]] *= te;
    if ('ethanol' in ci) v[ci.ethanol] += B.sugar * lerp4(DECAY.ethanolPerSugar, t);
    if ('acetic_acid' in ci) v[ci.acetic_acid] += B.sugar * lerp4(DECAY.aceticPerSugar, t);
    if ('geosmin' in ci) v[ci.geosmin] += lerp4(DECAY.geosmin, t);
    if ('octenol_1_3' in ci) v[ci.octenol_1_3] += lerp4(DECAY.octenol, t);
    const m = lerp4(DECAY.vision, t);
    for (let c = 0; c < 4; c++) f.rgbu[c] = Math.min(1, B.rgbu[c] * m[c]);
  }
  setAge(id, age) { const f = this.fruits.get(id); if (f && f.ages) { f.age = Math.min(3, Math.max(0, age)); this._applyAge(f); } }

  setWind(speed, angle) { this.windBase = { speed, angle }; if (!this.gusts) this.wind = { speed, angle }; }

  // ---------------------------------------------------------------- shape helpers
  /** Local footprint coords of a point: [lx/a, ly/b] (unit ellipse or box). */
  _local(o, px, py) {
    const dx = px - o.x, dy = py - o.y;
    return [(dx * o.cos + dy * o.sin) / o.a, (-dx * o.sin + dy * o.cos) / o.b];
  }
  /** Height of an object's top at (px, py), or -1 outside its footprint. */
  _topAt(o, px, py) {
    const dx = px - o.x, dy = py - o.y, R = Math.max(o.a, o.b) * 1.42;
    if (dx * dx + dy * dy > R * R) return -1;
    const [u, v] = this._local(o, px, py);
    if (o.shape === 'box') return Math.abs(u) <= 1 && Math.abs(v) <= 1 ? o.z0 + o.h : -1;
    const q = u * u + v * v;
    if (q >= 1) return -1;
    if (o.shape === 'dome') return o.z0 + (o.gh ?? o.h) * Math.sqrt(1 - q);
    if (o.shape === 'dish') { const r = Math.sqrt(q); return o.z0 + (r < o.rimIn ? o.floor : o.floor + (o.h - o.floor) * (r - o.rimIn) / (1 - o.rimIn)); }
    return o.z0 + o.h;
  }
  /** Where something set down at (x, y) rests: top of a board, a plate floor, a dish floor, or the table. */
  supportHeight(x, y, self = null) {
    let h = 0;
    for (const p of this.props) {
      if (p === self || !p.walk) continue;
      if (p.shape === 'dish') { const [u, v] = this._local(p, x, y); if (u * u + v * v < 1) h = Math.max(h, p.z0 + p.floor); }
      else if (p.shape !== 'dome') h = Math.max(h, this._topAt(p, x, y));
    }
    if (self && self.type !== 'sugar_agar') for (const f of this.fruits.values()) if (f !== self && f.type === 'sugar_agar') h = Math.max(h, this._topAt(f, x, y));
    return h;
  }

  // ---------------------------------------------------------------- odor
  concentration(f, px, py) {
    const wx = Math.cos(this.wind.angle), wy = Math.sin(this.wind.angle);
    const dx = px - f.x, dy = py - f.y, down = dx * wx + dy * wy, cross = -dx * wy + dy * wx;
    const r = Math.hypot(dx, dy);
    if (r < f.radius) return this._flicker(f, px, py);
    const halo = 0.6 * Math.exp(-Math.max(r - f.radius, 0) / 4);
    let plume = 0;
    if (down > 0 && this.wind.speed > 1) {
      const sigma = 1.5 + 0.18 * down;
      plume = 0.6 * Math.exp(-down / (25 + 0.1 * this.wind.speed)) * Math.exp(-cross * cross / (2 * sigma * sigma));
    }
    return Math.max(halo, plume) * this._flicker(f, px, py);
  }
  _flicker(f, px, py) { return 0.75 + 0.25 * Math.sin(0.9 * px + 0.7 * py - 6 * this.time + f.phase); }

  odorAt(px, py) {
    const o = this._odor; o.fill(0);
    for (const f of this.fruits.values()) {
      const c = this.concentration(f, px, py) * f.amount;
      if (c > 1e-4) for (let k = 0; k < o.length; k++) o[k] += f.volatiles[k] * c;
    }
    return o;
  }

  odorField(nx = 64) {
    const ny = Math.round(nx * this.height / this.width), grid = new Float32Array(nx * ny);
    const fr = [...this.fruits.values()].map((f) => { let v = 0; for (const c of f.volatiles) v += c; return [f, v]; }).filter(([, v]) => v > 0);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = -this.width / 2 + i * this.width / (nx - 1), y = -this.height / 2 + j * this.height / (ny - 1);
      let s = 0;
      for (const [f, v] of fr) s += v * this.concentration(f, x, y) * f.amount;
      grid[j * nx + i] = s;
    }
    return { nx, ny, grid };
  }

  // ---------------------------------------------------------------- contact
  fruitUnder(px, py) {
    let best = null, bz = -1;
    for (const f of this.fruits.values()) {
      if (f.amount <= 0) continue;
      const [u, v] = this._local(f, px, py);
      if (u * u + v * v < 1 && f.z0 > bz) { best = f; bz = f.z0; }
    }
    return best;
  }
  tasteAt(px, py) {
    const f = this.fruitUnder(px, py);
    if (f) return { sugar: f.sugar, water: f.water ?? 0.4, bitter: f.toxicity, name: f.name, fruit: f };
    for (const p of this.props) if (p.taste && this._topAt(p, px, py) >= 0) return { ...p.taste, name: p.name };
    return null;
  }
  groundHeight(px, py) {
    let h = 0;
    for (const f of this.fruits.values()) h = Math.max(h, this._topAt(f, px, py));
    for (const p of this.props) if (p.walk) h = Math.max(h, this._topAt(p, px, py));
    return h;
  }
  wallContact(px, py) {
    let c = Math.max(Math.abs(px) - this.width / 2, Math.abs(py) - this.height / 2, 0);
    for (const p of this.props) {
      const dx = px - p.x, dy = py - p.y, R = Math.max(p.a, p.b) * 1.42 + 1.5;
      if (dx * dx + dy * dy > R * R) continue;
      const [u, v] = this._local(p, px, py), m = Math.min(p.a, p.b);
      if (p.solid) {                                         // a wall: how far the point is pushed into it (+ a 0.3 mm feel zone)
        const d = (1 - Math.sqrt(u * u + v * v)) * m + 0.3;
        if (d > 0) c = Math.max(c, d);
      } else if (p.walk && p.h >= 3) {                       // the edge of a step the legs bump while climbing
        const d = p.shape === 'box' ? Math.min(p.a * (1 - Math.abs(u)), p.b * (1 - Math.abs(v))) : (1 - Math.sqrt(u * u + v * v)) * m;
        if (d > 0 && d < 0.8) c = Math.max(c, d);
      }
    }
    return c;
  }
  clamp(x, y) {
    x = Math.max(-this.width / 2 + 1.5, Math.min(this.width / 2 - 1.5, x));
    y = Math.max(-this.height / 2 + 1.5, Math.min(this.height / 2 - 1.5, y));
    for (const p of this.props) {
      if (!p.solid) continue;
      const dx = x - p.x, dy = y - p.y, a = p.a + 1, b = p.b + 1;
      const u = (dx * p.cos + dy * p.sin) / a, v = (-dx * p.sin + dy * p.cos) / b, q = Math.sqrt(u * u + v * v);
      if (q >= 1) continue;
      const k = q > 1e-6 ? 1 / q : 0, uu = q > 1e-6 ? u * k : 1, vv = v * k;
      x = p.x + uu * a * p.cos - vv * b * p.sin; y = p.y + uu * a * p.sin + vv * b * p.cos;
    }
    return [x, y];
  }

  // ---------------------------------------------------------------- light (fly vision)
  /** Light falling on a point: daylight from the sky (dimmed under the waved hand) + the lamp (shadowed by objects). */
  _illum(px, py, pz, shadowCheck) {
    const day = NIGHT + (1 - NIGHT) * this.daylight;
    let sky = day;
    const D = this.looming;
    if (D && pz < D.z) { const dx = px - D.x, dy = py - D.y; if (dx * dx + dy * dy < D.r * D.r) sky *= 0.45; }
    const L = this.lamp;
    if (!(L.power > 0)) return sky;
    const lx = L.x - px, ly = L.y - py, lz = L.z - pz;
    if (lz <= 0) return sky;
    const d2 = lx * lx + ly * ly + lz * lz;
    let lamp = L.power * 1.6 * (3600 / d2) * (lz / Math.sqrt(d2));
    if (shadowCheck) {
      const sh = this._shadows;
      for (let k = 0; k < sh.length; k += 4) {
        if (sh[k + 3] <= pz) continue;
        const ex = px - sh[k], ey = py - sh[k + 1];
        if (ex * ex + ey * ey < sh[k + 2] * sh[k + 2]) { lamp *= 0.12; break; }
      }
    }
    return Math.min(1.6, sky + lamp);
  }

  render(origin, dirs, out) {
    const [ox, oy, oz] = origin, n = dirs.length / 3, W = this.width / 2, H = this.height / 2;
    const day = NIGHT + (1 - NIGHT) * this.daylight;
    const G = this.ground, gingham = this.groundKind === 'picnic_gingham';
    // objects: props + food, with a bounding cone seen from the eye for a one-dot early out per ray
    const objs = this._objs || (this._objs = []);
    objs.length = 0;
    for (const p of this.props) objs.push(p);
    for (const f of this.fruits.values()) objs.push(f);
    const nO = objs.length, cone = this._cone && this._cone.length >= nO * 4 ? this._cone : (this._cone = new Float32Array(Math.max(64, nO * 8)));
    for (let k = 0; k < nO; k++) {
      const o = objs[k], vx = o.x - ox, vy = o.y - oy, vz = o.z0 + o.h / 2 - oz, d = Math.hypot(vx, vy, vz);
      if (d <= o.R) { cone[k * 4 + 3] = -2; continue; }        // eye inside the bounding sphere: always test
      cone[k * 4] = vx / d; cone[k * 4 + 1] = vy / d; cone[k * 4 + 2] = vz / d; cone[k * 4 + 3] = Math.sqrt(1 - (o.R / d) ** 2);
    }
    // lamp shadows: each object (and the waved hand) as a disc projected from the lamp onto the table
    const L = this.lamp, sh = this._shadows || (this._shadows = []);
    sh.length = 0;
    if (L.power > 0) {
      const add = (x, y, z, r, top) => { if (L.z > z + 1) { const s = L.z / (L.z - z); sh.push(L.x + (x - L.x) * s, L.y + (y - L.y) * s, r * s, top); } };
      for (const o of objs) if (o.h > 2.5 && !o.glass && !(o.walk && o.shape !== 'dome')) add(o.x, o.y, o.z0 + o.h * 0.55, Math.min(o.a, o.b) * 0.9, o.z0 + o.h);
      if (this.looming) add(this.looming.x, this.looming.y, this.looming.z, this.looming.r, this.looming.z);
    }
    let lampDir = null;
    if (L.power > 0) {
      const lx = L.x - ox, ly = L.y - oy, lz = L.z - oz, d = Math.hypot(lx, ly, lz);
      lampDir = [lx / d, ly / d, lz / d, Math.cos(Math.atan(4 / d)), Math.cos(Math.atan(14 / d)), d, Math.min(1.25, 0.35 + L.power)];
    }
    const D = this.looming;
    const glassT = this._glassT || (this._glassT = new Float32Array(16));

    for (let i = 0; i < n; i++) {
      const dx = dirs[i * 3], dy = dirs[i * 3 + 1], dz = dirs[i * 3 + 2];
      let tHit = Infinity, r, g, b, u, nGlass = 0, sky = false;
      if (dz < -1e-6) {
        const t = -oz / dz, hx = ox + t * dx, hy = oy + t * dy;
        if (Math.abs(hx) < W && Math.abs(hy) < H) {
          const cell = Math.floor(hx / 1.5) * 73856093 + Math.floor(hy / 1.5) * 19349663;
          const grain = 0.8 + 0.4 * ((Math.abs(Math.sin(cell)) * 43758.5453) % 1);
          let c0 = G[0], c1 = G[1], c2 = G[2], c3 = G[3];
          if (gingham) {
            const P = GINGHAM.period, m = ((Math.floor(hx / P) & 1) + (Math.floor(hy / P) & 1)) / 2, Wc = GINGHAM.white, Rc = GINGHAM.red;
            c0 = Wc[0] + (Rc[0] - Wc[0]) * m; c1 = Wc[1] + (Rc[1] - Wc[1]) * m; c2 = Wc[2] + (Rc[2] - Wc[2]) * m; c3 = Wc[3] + (Rc[3] - Wc[3]) * m;
          }
          const li = this._illum(hx, hy, 0, true) * grain;
          r = c0 * li; g = c1 * li; b = c2 * li; u = c3 * li;
        } else { r = ROOM_FLOOR[0] * day; g = ROOM_FLOOR[1] * day; b = ROOM_FLOOR[2] * day; u = ROOM_FLOOR[3] * day; }
        tHit = t;
      } else {
        const up = Math.sqrt(Math.max(dz, 0));
        r = (SKY_H[0] + (SKY_Z[0] - SKY_H[0]) * up) * day; g = (SKY_H[1] + (SKY_Z[1] - SKY_H[1]) * up) * day;
        b = (SKY_H[2] + (SKY_Z[2] - SKY_H[2]) * up) * day; u = (SKY_H[3] + (SKY_Z[3] - SKY_H[3]) * up) * day;
        sky = true;
      }
      // props and food
      for (let k = 0; k < nO; k++) {
        const cl = cone[k * 4 + 3];
        if (cl > -1 && dx * cone[k * 4] + dy * cone[k * 4 + 1] + dz * cone[k * 4 + 2] < cl) continue;
        const o = objs[k], c = o.cos, s = o.sin;
        const px = ox - o.x, py = oy - o.y;
        const lx = (px * c + py * s) / o.a, ly = (-px * s + py * c) / o.b, lz = (oz - o.z0) / o.h;
        const ex = (dx * c + dy * s) / o.a, ey = (-dx * s + dy * c) / o.b, ez = dz / o.h;
        let tt = Infinity, shade = 1, top = false;
        if (o.shape === 'dome') {
          const A = ex * ex + ey * ey + ez * ez, B = 2 * (lx * ex + ly * ey + lz * ez), C = lx * lx + ly * ly + lz * lz - 1;
          const disc = B * B - 4 * A * C;
          if (disc <= 0) continue;
          const t1 = (-B - Math.sqrt(disc)) / (2 * A);
          if (t1 <= 0 || t1 >= tHit) continue;
          const z = lz + t1 * ez;
          if (z < -0.05) continue;
          tt = t1; shade = 0.35 + 0.65 * Math.max(0, Math.min(1, z));
        } else if (o.shape === 'box') {
          let t0 = -Infinity, t1 = Infinity, ax = 2;
          if (Math.abs(ex) < 1e-12) { if (Math.abs(lx) > 1) continue; } else { let a1 = (-1 - lx) / ex, a2 = (1 - lx) / ex; if (a1 > a2) [a1, a2] = [a2, a1]; if (a1 > t0) { t0 = a1; ax = 0; } t1 = Math.min(t1, a2); }
          if (Math.abs(ey) < 1e-12) { if (Math.abs(ly) > 1) continue; } else { let a1 = (-1 - ly) / ey, a2 = (1 - ly) / ey; if (a1 > a2) [a1, a2] = [a2, a1]; if (a1 > t0) { t0 = a1; ax = 1; } t1 = Math.min(t1, a2); }
          if (Math.abs(ez) < 1e-12) { if (lz < 0 || lz > 1) continue; } else { let a1 = (0 - lz) / ez, a2 = (1 - lz) / ez; if (a1 > a2) [a1, a2] = [a2, a1]; if (a1 > t0) { t0 = a1; ax = 2; } t1 = Math.min(t1, a2); }
          if (t1 < t0 || t0 <= 0 || t0 >= tHit) continue;
          tt = t0; top = ax === 2; shade = top ? 1 : 0.6;
        } else {                                              // cyl (solid, with a top) or dish (open wall + floor)
          const A = ex * ex + ey * ey, B = 2 * (lx * ex + ly * ey), C = lx * lx + ly * ly - 1;
          let tw = Infinity;
          if (A > 1e-12) {
            const disc = B * B - 4 * A * C;
            if (disc > 0) {
              const sq = Math.sqrt(disc), t1 = (-B - sq) / (2 * A), t2 = (-B + sq) / (2 * A);
              if (t1 > 0) { const z = lz + t1 * ez; if (z >= 0 && z <= 1) tw = t1; }
              if (tw === Infinity && t2 > 0 && o.shape === 'dish') { const z = lz + t2 * ez; if (z >= 0 && z <= 1) tw = t2; }
            }
          }
          const capZ = o.shape === 'dish' ? o.floor / o.h : 1;
          let tc = Infinity;
          if (Math.abs(ez) > 1e-12) {
            const t = (capZ - lz) / ez;
            if (t > 0) { const qx = lx + t * ex, qy = ly + t * ey; if (qx * qx + qy * qy < 1) tc = t; }
          }
          if (o.glass) {                                      // glass dish: wall and floor only tint what is behind
            if (tw < tHit && nGlass < 16) glassT[nGlass++] = tw;
            if (tc < tHit && nGlass < 16) glassT[nGlass++] = tc;
            continue;
          }
          if (tw < tc) { tt = tw; shade = 0.6; } else { tt = tc; top = true; shade = 1; }
          if (tt >= tHit) continue;
        }
        const hx = ox + tt * dx, hy = oy + tt * dy, hz = oz + tt * dz;
        const col = top && o.top ? o.top : o.rgbu, li = shade * this._illum(hx, hy, hz, top);
        r = col[0] * li; g = col[1] * li; b = col[2] * li; u = col[3] * li;
        tHit = tt; sky = false;
      }
      // the lamp bulb and its glow, when nothing is in front of it
      if (lampDir && lampDir[5] < tHit) {
        const cd = dx * lampDir[0] + dy * lampDir[1] + dz * lampDir[2];
        if (cd > lampDir[3]) { const e = lampDir[6]; r = LAMP_RGBU[0] * e; g = LAMP_RGBU[1] * e; b = LAMP_RGBU[2] * e; u = LAMP_RGBU[3] * e; }
        else if (cd > lampDir[4] && sky) { const w = 0.35 * L.power * (cd - lampDir[4]) / (lampDir[3] - lampDir[4]); r += LAMP_RGBU[0] * w; g += LAMP_RGBU[1] * w; b += LAMP_RGBU[2] * w; u += LAMP_RGBU[3] * w; }
      }
      // the waved hand: a dark disc in the sky
      if (D && dz > 1e-6) {
        const t = (D.z - oz) / dz;
        if (t > 0 && t < tHit) { const qx = ox + t * dx - D.x, qy = oy + t * dy - D.y; if (qx * qx + qy * qy < D.r * D.r) { r = LOOM_RGBU[0]; g = LOOM_RGBU[1]; b = LOOM_RGBU[2]; u = LOOM_RGBU[3]; tHit = t; } }
      }
      // glass walls (and glass dishes) tint what is seen through them
      for (let k = 0; k < nGlass; k++) if (glassT[k] < tHit) { r = 0.6 * r + 0.4 * GLASS[0] * day; g = 0.6 * g + 0.4 * GLASS[1] * day; b = 0.6 * b + 0.4 * GLASS[2] * day; u = 0.6 * u + 0.4 * GLASS[3] * day; }
      if (dx > 1e-9 || dx < -1e-9) {
        for (const pos of [W, -W]) {
          const tw = (pos - ox) / dx;
          if (tw <= 0 || tw >= tHit) continue;
          if (oz + tw * dz < WALL_HEIGHT && Math.abs(oy + tw * dy) <= H) { r = 0.6 * r + 0.4 * GLASS[0] * day; g = 0.6 * g + 0.4 * GLASS[1] * day; b = 0.6 * b + 0.4 * GLASS[2] * day; u = 0.6 * u + 0.4 * GLASS[3] * day; }
        }
      }
      if (dy > 1e-9 || dy < -1e-9) {
        for (const pos of [H, -H]) {
          const tw = (pos - oy) / dy;
          if (tw <= 0 || tw >= tHit) continue;
          if (oz + tw * dz < WALL_HEIGHT && Math.abs(ox + tw * dx) <= W) { r = 0.6 * r + 0.4 * GLASS[0] * day; g = 0.6 * g + 0.4 * GLASS[1] * day; b = 0.6 * b + 0.4 * GLASS[2] * day; u = 0.6 * u + 0.4 * GLASS[3] * day; }
        }
      }
      out[i * 4] = r; out[i * 4 + 1] = g; out[i * 4 + 2] = b; out[i * 4 + 3] = u;
    }
  }

  step(dt) {
    this.time += dt;
    if (this.decayRate > 0) for (const f of this.fruits.values()) if (f.ages && f.age < 3) { f.age = Math.min(3, f.age + this.decayRate * dt); this._applyAge(f); }
    if (this.gusts) {
      const t = this.time, p = this._gustPhase, B = this.windBase;
      const n1 = (Math.sin(0.31 * t + p[0]) + 0.6 * Math.sin(0.73 * t + p[1]) + 0.3 * Math.sin(1.9 * t + p[2])) / 1.9;
      const n2 = (Math.sin(0.17 * t + p[3]) + 0.5 * Math.sin(0.53 * t + p[1] * 1.3)) / 1.5;
      this.wind = { speed: Math.max(0, B.speed + Math.max(B.speed, 80) * 0.6 * n1), angle: B.angle + 0.55 * n2 };
    }
  }
}
