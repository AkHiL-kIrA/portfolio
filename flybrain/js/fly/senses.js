// Sensory transduction: world -> firing rates of the fly's real sensory neurons.
// Port of flybrain/embodied/senses.py; constants come from the export (brain.json).
//
// A "scene" (world) provides:
//   odorAt(x, y)            -> Float32Array of chemical concentrations (chemistry.chemicals order)
//   extraOdorAt?(x, y)      -> { <glomerulus>: activation 0..1 } for odors outside the fruit chemistry (pheromones)
//   tasteAt(x, y)           -> { sugar, water, bitter } 0..1, or null if the labellum touches nothing
//   render(origin, dirs, out) fills out[i*4..] with red, green, blue, UV light for unit directions dirs[i*3..]
//   wallContact(x, y)       -> mm the point pushes into a wall (0 = free)
//   groundAt?(x, y)         -> true if there is ground under the point (false = empty space)
//   legTasteAt?(x, y, leg)  -> { female, male } 0..1 contact pheromone under a foreleg tip, or null. Only used when
//                              options.legTaste lists the leg taste neurons (see the Senses constructor).
//   wind                    -> { speed (mm/s), angle (rad, direction it blows toward) }

import { laminaModel, LaminaStream } from './lamina.js';

export const TOUCH_POINTS = {
  front_leg_L: [1.7, 0.9], front_leg_R: [1.7, -0.9],
  mid_leg_L: [0.0, 1.4], mid_leg_R: [0.0, -1.4],
  head_L: [1.3, 0.3], head_R: [1.3, -0.3],
};

// R1-R6 spectral weights on (red, green, blue, UV), normalised as in flybrain/embodied/senses.py
const SPECTRAL_R16 = [0.25, 0.55, 0.20, 0.30].map((v) => v / 1.3);

export class Senses {
  /** data: loadBrain() result. brain: GPUBrain. options.groundContactHz: leg bristles fire at this
   *  rate while the leg stands on ground and fall silent over empty space (0 = off).
   *  options.legTaste (optional): { front_leg_L: { ppk23: [neuron], ppk25: [neuron] }, front_leg_R: ... } foreleg
   *  pheromone taste neurons. With scene.legTasteAt they fire on contact: ppk25 cells for female pheromone,
   *  ppk23 cells for female or male pheromone (F cells carry ppk23 + ppk25, M cells ppk23 only;
   *  Thistle et al. 2012 Cell 149:1140). Without it nothing changes. */
  constructor(data, brain, options = {}) {
    const m = data.meta, g = m.groups;
    this.S = m.senses; this.chem = m.chemistry; this.data = data; this.brain = brain;
    this.groundContactHz = options.groundContactHz || 0;
    this.silenced = new Set();
    this.gain = { sugar: 1, water: 1, bitter: 1, smell: 1 };   // set by internal state (hunger)

    // driven neurons: every sense plus the tonic background (awake sensory, photoreceptors)
    const all = new Set([...g.awake, ...g.photoreceptors_all, ...g.orn_all, ...g.photo]);
    for (const k of ['grn', 'jo', 'touch']) for (const v of Object.values(g[k])) v.forEach((i) => all.add(i));
    for (const v of Object.values(g.orn_every)) v.forEach((i) => all.add(i));
    for (const leg of Object.values(options.legTaste || {})) for (const v of Object.values(leg)) v.forEach((i) => all.add(i));
    this.driven = Int32Array.from([...all].sort((a, b) => a - b));
    this.slot = new Map();
    this.driven.forEach((n, k) => this.slot.set(n, k));
    const slots = (idx) => Int32Array.from(idx, (i) => this.slot.get(i));
    this.base = new Float32Array(this.driven.length);
    for (const i of g.awake) this.base[this.slot.get(i)] = m.background_hz;
    for (const i of g.photoreceptors_all) this.base[this.slot.get(i)] = m.photoreceptor_hz;

    this.ornAll = slots(g.orn_all);
    this.orn = {};
    for (const [k, v] of Object.entries(g.orn)) this.orn[k] = slots(v);
    this.ornEvery = {};
    for (const [k, v] of Object.entries(g.orn_every)) this.ornEvery[k] = slots(v);
    this.grn = {};
    for (const [k, v] of Object.entries(g.grn)) this.grn[k] = slots(v);
    this.jo = {};
    for (const [k, v] of Object.entries(g.jo)) this.jo[k] = slots(v);
    this.touch = {};
    for (const [k, v] of Object.entries(g.touch)) this.touch[k] = slots(v);
    this.organs = { smell: [this.ornAll], taste: Object.values(this.grn), wind: Object.values(this.jo),
                    vision: [], touch: Object.values(this.touch) };
    this.legTaste = Object.entries(options.legTaste || {}).map(([leg, c]) => ({ leg, ppk23: slots(c.ppk23 || []), ppk25: slots(c.ppk25 || []) }));
    for (const l of this.legTaste) this.organs.taste.push(l.ppk23, l.ppk25);

    // eyes
    const nP = g.photo.length, E = data.eyes;
    this.photo = slots(g.photo);
    this.organs.vision = [this.photo];
    this.photoDir = new Float32Array(nP * 2);           // azimuth (+ left), elevation
    this.spectral = new Float32Array(nP * 4);
    for (let k = 0; k < nP; k++) {
      this.photoDir[k * 2] = E[k * 6]; this.photoDir[k * 2 + 1] = E[k * 6 + 1];
      for (let c = 0; c < 4; c++) this.spectral[k * 4 + c] = E[k * 6 + 2 + c];
    }
    this.r16 = Int32Array.from(g.photo_r16);
    this.dirs = new Float32Array(nP * 3);
    this.lightRGBU = new Float32Array(nP * 4);
    this.light = new Float32Array(nP);
    this.adapted = null;
    this.ticks = 0;
    brain.setBias(g.photo_targets, this.S.TARGET_BIAS_MV);

    // completed eye (options.completeEye, default on; a model assumption, see lamina.js): lamina columns whose
    // R1-R6 photoreceptors are not traced get a virtual photoreceptor input. The Simulation shares one
    // LaminaStream (this.lamina, made here when `brain` is a real GPUBrain) and attaches each fly's Senses to it.
    this.lam = laminaModel(data);
    this.lamina = null; this.laminaOut = null;
    if (this.lam) {
      const nC = this.lam.nCols;
      this.colDirs = new Float32Array(nC * 3);
      this.colRGBU = new Float32Array(nC * 4);
      this.colLight = new Float32Array(nC);
      this.colAdapted = null;
      this.colRate = new Float32Array(nC);
      this.r16Spectral = Float32Array.from(SPECTRAL_R16);
      if (brain.pipes && brain.device) this.lamina = new LaminaStream(brain, this.lam, options.completeEye ?? true, this.S.TARGET_BIAS_MV);
    }

    const nG = this.chem.glomeruli.length, nC = this.chem.chemicals.length;
    this.aff = this.chem.affinity.flat();
    this.act = { L: new Float32Array(nG), R: new Float32Array(nG) };
    this.nG = nG; this.nC = nC;
    this.last = {};
  }

  glomerulusActivation(chem, out) {
    const [n, K] = this.chem.hill, Kn = Math.pow(K, n);
    for (let gi = 0; gi < this.nG; gi++) {
      let b = 0;
      for (let c = 0; c < this.nC; c++) b += this.aff[gi * this.nC + c] * chem[c];
      b = Math.pow(Math.max(b, 0), n);
      out[gi] = b / (Kn + b);
    }
    return out;
  }

  /** Compute rates for one fly into `rates` (Float32Array, driven order). dt in seconds. */
  sense(scene, body, rates, dt = 0.01) {
    const S = this.S;
    rates.set(this.base);

    // smell
    for (const k of this.ornAll) rates[k] = S.ORN_SPONT_HZ;
    const extra = {};
    for (const side of ['L', 'R']) {
      const [x, y] = body.point(body.antennaForward, side === 'L' ? body.antennaSpread : -body.antennaSpread);
      this.glomerulusActivation(scene.odorAt(x, y), this.act[side]);
      this.chem.glomeruli.forEach((gl, gi) => {
        const hz = S.ORN_SPONT_HZ + S.ORN_MAX_HZ * this.act[side][gi] * this.gain.smell;
        for (const k of this.orn[`${gl}_${side}`]) rates[k] = hz;
      });
      const ex = scene.extraOdorAt?.(x, y);
      if (ex) for (const [gl, a] of Object.entries(ex)) {
        const ks = this.ornEvery[`${gl}_${side}`];
        if (ks) for (const k of ks) rates[k] = Math.max(rates[k], S.ORN_SPONT_HZ + S.ORN_MAX_HZ * a * this.gain.smell);
        extra[`${gl}_${side}`] = a;
      }
    }

    // taste (labellum)
    const [lx, ly] = body.point(body.labellumForward, 0);
    const food = scene.tasteAt(lx, ly);
    const taste = food ? { sugar: food.sugar, water: food.water ?? 0.4, bitter: food.bitter } : { sugar: 0, water: 0, bitter: 0 };
    for (const [mod, ks] of Object.entries(this.grn)) {
      const hz = S.GRN_SPONT_HZ + S.GRN_MAX_HZ * Math.min(1, taste[mod] * this.gain[mod]);
      for (const k of ks) rates[k] = hz;
    }

    // wind on the aristae, relative to the moving body
    const w = scene.wind || { speed: 0, angle: 0 };
    const c = Math.cos(body.heading), s = Math.sin(body.heading);
    const wx = w.speed * Math.cos(w.angle) - body.speed * c, wy = w.speed * Math.sin(w.angle) - body.speed * s;
    const fwd = wx * c + wy * s, left = -wx * s + wy * c;
    const deflect = { L: 0.7 * -fwd + 0.7 * -left, R: 0.7 * -fwd + 0.7 * left };
    for (const side of ['L', 'R']) {
      const d = deflect[side];
      for (const k of this.jo[`C_${side}`]) rates[k] = S.JO_SPONT_HZ + S.JO_HZ_PER_MM_S * Math.max(d, 0);
      for (const k of this.jo[`E_${side}`]) rates[k] = S.JO_SPONT_HZ + S.JO_HZ_PER_MM_S * Math.max(-d, 0);
    }

    // vision
    if (this.ticks % S.VISION_EVERY === 0 || !this.adapted) this._see(scene, body);
    this.ticks++;
    if (!this.adapted) this.adapted = Float32Array.from(this.light);
    const a = 1 - Math.exp(-dt / S.PHOTO_ADAPT_S);
    for (let k = 0; k < this.light.length; k++) {
      const L = this.light[k], tr = Math.max(L - this.adapted[k], 0);
      this.adapted[k] += a * (L - this.adapted[k]);
      rates[this.photo[k]] = S.PHOTO_BASE_HZ + S.PHOTO_SUSTAINED_HZ * L + S.PHOTO_TRANSIENT_HZ * tr;
    }
    if (this.laminaOn()) {
      if (!this.colAdapted) this._seeColumns(scene, body);       // just switched on: start adapted
      this._laminaInput(a);
    } else this.colAdapted = null;

    // touch: walls, and optionally ground contact under the legs
    const touch = {}, ground = {};
    for (const [name, [f, l]] of Object.entries(TOUCH_POINTS)) {
      const [px, py] = body.point(f, l);
      touch[name] = Math.min(scene.wallContact(px, py) / S.TOUCH_FULL_MM, 1);
      let hz = S.TOUCH_MAX_HZ * touch[name];
      if (this.groundContactHz && name.includes('leg')) {
        ground[name] = scene.groundAt ? scene.groundAt(px, py) : true;
        if (ground[name]) hz = Math.max(hz, this.groundContactHz);
      }
      for (const k of this.touch[name]) rates[k] = hz;
    }

    // contact pheromones tasted by the foreleg tips (optional channel)
    const legTaste = {};
    if (this.legTaste.length && scene.legTasteAt) for (const l of this.legTaste) {
      const [f, lt] = TOUCH_POINTS[l.leg] || [0, 0], [px, py] = body.point(f, lt);
      const c = scene.legTasteAt(px, py, l.leg);
      if (!c) continue;
      const fem = Math.min(1, c.female || 0), mal = Math.min(1, c.male || 0);
      const hz23 = S.GRN_SPONT_HZ + S.GRN_MAX_HZ * Math.max(fem, mal), hz25 = S.GRN_SPONT_HZ + S.GRN_MAX_HZ * fem;
      for (const k of l.ppk23) rates[k] = Math.max(rates[k], hz23);
      for (const k of l.ppk25) rates[k] = Math.max(rates[k], hz25);
      legTaste[l.leg] = { female: fem, male: mal, from: c.from ?? null };
    }

    for (const organ of this.silenced) for (const ks of this.organs[organ]) for (const k of ks) rates[k] = 0;
    let lightL = 0, nL = 0, lightR = 0, nR = 0;
    for (let k = 0; k < this.light.length; k++) {
      if (this.photoDir[k * 2] > 0) { lightL += this.light[k]; nL++; } else { lightR += this.light[k]; nR++; }
    }
    this.last = { ornL: this.act.L, ornR: this.act.R, extra, taste, touching: food?.name || null, deflect, touch, ground, legTaste,
                  light: { L: nL ? lightL / nL : 0, R: nR ? lightR / nR : 0 } };
  }

  /** Use the Simulation's shared lamina stream for brain instance `i` (completed eye). */
  attachLamina(stream, i) {
    this.lamina = stream || null;
    this.laminaOut = stream ? stream.values(i) : null;
  }

  /** True while the completed eye is on and this Senses writes its virtual input. */
  laminaOn() { return !!(this.laminaOut && this.lamina.enabled); }

  /** Virtual photoreceptor rate per completed column (same model as the traced ones) -> per-cell bias (mV). */
  _laminaInput(a) {
    const S = this.S, lam = this.lam, nC = lam.nCols, rate = this.colRate;
    if (!this.colAdapted) this.colAdapted = Float32Array.from(this.colLight);
    const dark = this.silenced.has('vision');
    for (let c = 0; c < nC; c++) {
      const L = this.colLight[c], tr = Math.max(L - this.colAdapted[c], 0);
      this.colAdapted[c] += a * (L - this.colAdapted[c]);
      rate[c] = dark ? 0 : S.PHOTO_BASE_HZ + S.PHOTO_SUSTAINED_HZ * L + S.PHOTO_TRANSIENT_HZ * tr;
    }
    const out = this.laminaOut, col = lam.cellCol, per = lam.perHz, rest = S.TARGET_BIAS_MV;
    for (let j = 0; j < out.length; j++) out[j] = rest - per[j] * rate[col[j]];
  }

  _see(scene, body) {
    if (this.laminaOn()) this._seeColumns(scene, body);
    const n = this.light.length, d = this.dirs;
    for (let k = 0; k < n; k++) {
      const ang = body.heading + this.photoDir[k * 2], el = this.photoDir[k * 2 + 1], ce = Math.cos(el);
      d[k * 3] = ce * Math.cos(ang); d[k * 3 + 1] = ce * Math.sin(ang); d[k * 3 + 2] = Math.sin(el);
    }
    const [hx, hy] = body.point(0.9, 0);
    scene.render([hx, hy, body.z + this.S.EYE_HEIGHT_MM], d, this.lightRGBU);
    for (let k = 0; k < n; k++) {
      let v = 0;
      for (let c = 0; c < 4; c++) v += this.lightRGBU[k * 4 + c] * this.spectral[k * 4 + c];
      this.light[k] = v;
    }
  }

  /** Light along each completed lamina column's viewing direction (R1-R6 spectral weights). */
  _seeColumns(scene, body) {
    const lam = this.lam, n = lam.nCols, d = this.colDirs, dir = lam.dir;
    for (let k = 0; k < n; k++) {
      const ang = body.heading + dir[k * 2], el = dir[k * 2 + 1], ce = Math.cos(el);
      d[k * 3] = ce * Math.cos(ang); d[k * 3 + 1] = ce * Math.sin(ang); d[k * 3 + 2] = Math.sin(el);
    }
    const [hx, hy] = body.point(0.9, 0);
    scene.render([hx, hy, body.z + this.S.EYE_HEIGHT_MM], d, this.colRGBU);
    const w = this.r16Spectral, o = this.colRGBU;
    for (let k = 0; k < n; k++) this.colLight[k] = o[k * 4] * w[0] + o[k * 4 + 1] * w[1] + o[k * 4 + 2] * w[2] + o[k * 4 + 3] * w[3];
  }

  /** R1-R6 light levels (0..1) for the eye view, and their directions. With the completed eye on, `cols` adds
   *  the completed lamina columns (light, dirs, traced fraction). */
  eyeView() {
    const cols = this.laminaOn() ? { light: this.colLight, dirs: this.lam.dir, traced: this.lam.traced } : null;
    return { r16: this.r16, light: this.light, dirs: this.photoDir, cols };
  }
}
