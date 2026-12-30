// "Same brain, other bodies": a terrarium where every creature runs its own copy of the same male fly
// connectome. Only the body differs (size, walking gain, colour, smell, bitterness).
// Physics only: bodies collide, smell, look and taste the way the chemistry and geometry say.
// Nothing here steers a creature.
import { ContainerWorld } from './container.js';
import { Motor, FlyBody } from './motor.js';

export const TERRARIUM_WALL = 16;          // glass height (mm)

/** Bodies. size: body length / 2.5 mm. width, height: as fractions of length. legs: walking speed per
 *  leg-motor-neuron Hz relative to the male fly (our assumption: roughly leg length). turn: turning gain. */
export const SPECIES = {
  male: {
    name: 'Male fruit fly', short: 'Male fly', latin: 'Drosophila melanogaster ♂', ui: '#ff6fa3',
    size: 1, width: 0.40, height: 0.34, legs: 1, turn: 1, model: 'fly', tint: null,
    rgbu: [0.42, 0.32, 0.22, 0.05],
    glom: { DA1: { amount: 1.0, range: 2.0 } }, cuticle: { male: 1 },
    smell: 'cVA (11-cis-vaccenyl acetate) → Or67d neurons → glomerulus DA1. Low volatility, so it only reaches a few mm here. On contact: 7-tricosene on his cuticle, tasted by ppk23 leg neurons.',
    look: 'Tan body. The reference: the body this brain was wired for.',
  },
  male2: {
    name: 'Male fruit fly #2', short: 'Male #2', latin: 'Drosophila melanogaster ♂ (control)', ui: '#ffb4d0',
    size: 1, width: 0.40, height: 0.34, legs: 1, turn: 1, model: 'fly', tint: '#ffd9e8',
    rgbu: [0.42, 0.32, 0.22, 0.05],
    glom: { DA1: { amount: 1.0, range: 2.0 } }, cuticle: { male: 1 },
    smell: 'Same as the first male (cVA → DA1; 7-tricosene on contact).',
    look: 'Identical body. The control: how different are two identical flies?',
  },
  female: {
    name: 'Female fruit fly', short: 'Female fly', latin: 'Drosophila melanogaster ♀ body, male brain', ui: '#a9bcd6',
    size: 1.15, width: 0.44, height: 0.36, legs: 1.08, turn: 1, model: 'fly', tint: '#f3e3b8',
    rgbu: [0.55, 0.45, 0.30, 0.05],
    glom: {}, cuticle: { female: 1 },
    smell: 'A virgin: no cVA (mated females carry some from the male; we chose virgin). Her sex pheromone 7(Z),11(Z)-heptacosadiene is a contact cue: a male tastes it when his forelegs touch her (ppk23 + ppk25 leg neurons).',
    look: 'About 15% longer, paler, rounder abdomen.',
  },
  bee: {
    name: 'Honeybee worker', short: 'Honeybee', latin: 'Apis mellifera', ui: '#f2b84b',
    size: 5.0, width: 0.38, height: 0.36, legs: 2.6, turn: 1, model: 'bee', fit: 1.2,
    rgbu: [0.78, 0.55, 0.18, 0.10],
    glom: {}, chem: { isoamyl_acetate: { amount: 0.5, range: 6 } },
    smell: 'Isoamyl acetate, the main alarm-pheromone ester from the sting. Flies smell it as a banana ester. Here she gives off a faint steady amount (real bees release it when alarmed).',
    look: 'Amber and brown stripes. Five times a fly’s length.',
  },
  ant: {
    name: 'Wood ant worker', short: 'Wood ant', latin: 'Formica sp.', ui: '#ff8a7a',
    size: 2.6, width: 0.30, height: 0.26, legs: 3.0, turn: 1, model: 'ant', fit: 1.24,
    rgbu: [0.24, 0.10, 0.06, 0.02],
    glom: { DC4: { amount: 0.9, range: 4 }, DP1m: { amount: 0.35, range: 4 } },
    smell: 'Formic acid (formicine ants spray it). Fly acid sensing: Ir64a neurons, acid-specific glomerulus DC4 plus broader DP1m (Ai et al. 2010).',
    look: 'Black and red-brown, with long legs.',
  },
  ladybird: {
    name: 'Seven-spot ladybird', short: 'Ladybird', latin: 'Coccinella septempunctata', ui: '#8fe3c0',
    size: 2.8, width: 0.82, height: 0.52, legs: 1.4, turn: 1, model: 'ladybird', fit: 1.07,
    rgbu: [0.80, 0.10, 0.07, 0.03],
    glom: {}, bitter: 0.9,
    smell: 'Smells of methoxypyrazines (IPMP). Which fly receptor detects them is unknown, so it is left out.',
    look: 'Red dome with black spots. Bitter to taste: its reflex blood carries the alkaloid coccinelline (model assumption: fly bitter neurons respond).',
  },
  housefly: {
    name: 'Housefly', short: 'Housefly', latin: 'Musca domestica', ui: '#7fc8f8',
    size: 2.7, width: 0.42, height: 0.34, legs: 2.4, turn: 1, model: 'fly', tint: '#4b4d55',
    rgbu: [0.22, 0.22, 0.24, 0.05],
    glom: {},
    smell: 'Muscalure ((Z)-9-tricosene). No known fruit-fly receptor, so it is left out.',
    look: 'Grey. The same body plan as a fruit fly, just bigger.',
  },
};

export const ROSTER = ['male', 'male2', 'female', 'bee', 'ant', 'ladybird', 'housefly'];

const SOIL = [0.30, 0.22, 0.14, 0.03], MOSS = [0.20, 0.34, 0.11, 0.03], ROOM = [0.14, 0.16, 0.18, 0.03];
const SKY_Z = [0.90, 0.95, 1.00, 1.00], SKY_H = [0.25, 0.27, 0.30, 0.20], GLASS = [0.55, 0.62, 0.70, 0.35];

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

/** Smooth 0..1 moss amount at a ground point (shared by fly vision and the drawn texture). */
export function mossAt(x, y) {
  const v = Math.sin(x * 0.11 + 1.3) * Math.cos(y * 0.13 - 0.4) + 0.6 * Math.sin(x * 0.047 - y * 0.061 + 2.1) + 0.35 * Math.sin(x * 0.29 + y * 0.23);
  return Math.max(0, Math.min(1, (v - 0.55) * 1.6));
}

export class CreatureWorld extends ContainerWorld {
  constructor(chemistry, { width = 150, height = 110, seed = 7 } = {}) {
    super(chemistry, { width, height });
    this.wind = { speed: 60, angle: -Math.PI / 2 };
    this.fruits.clear();
    for (const [t, x, y] of [['banana', -44, 28], ['apple', 46, -24], ['orange', 40, 32]]) this.addFruit(t, x, y);
    this.creatures = [];          // { key, sp, half, rc, hs, hz }
    this.self = -1;               // index of the creature whose senses are being computed
    this.iaa = chemistry.chemicals.indexOf('isoamyl_acetate');
    // fallen leaves: flat ellipses on the soil (seen by the flies and drawn by the page)
    const r = rng(seed);
    this.leaves = [];
    for (let i = 0; i < 16; i++) {
      const x = (r() - 0.5) * (width - 16), y = (r() - 0.5) * (height - 16);
      if ([...this.fruits.values()].some((f) => Math.hypot(f.x - x, f.y - y) < f.radius + 6)) continue;
      const green = r() < 0.6;
      this.leaves.push({ x, y, angle: r() * Math.PI * 2, len: 9 + r() * 9, w: 0.32 + r() * 0.12,
        rgbu: green ? [0.20 + r() * 0.1, 0.42 + r() * 0.12, 0.12, 0.03] : [0.48 + r() * 0.1, 0.32, 0.12, 0.03] });
    }
    this._ex = {};
  }

  // ---------------------------------------------------------------- creatures
  /** Give each brain of `sim` a body. keys: species keys in brain order. */
  attach(sim, keys, seed = 1) {
    const groups = sim.data.meta.groups.motor, r = rng(seed);
    const n = keys.length, a0 = r() * Math.PI * 2;
    this.creatures = keys.map((key, i) => {
      const sp = SPECIES[key], len = 2.5 * sp.size, half = len / 2, rc = half * sp.width;
      const ang = a0 + (i / n) * Math.PI * 2, rad = 22 + r() * 6;
      const f = sim.flies[i];
      f.label = sp.short;
      f.body = new FlyBody(Math.cos(ang) * rad, Math.sin(ang) * rad * 0.8 - 4, r() * 360, sp.size);
      f.motor = new Motor(groups, {
        SPEED_MM_S_PER_HZ: 4.0 * sp.legs, BACKWARD_MM_S_PER_HZ: 2.0 * sp.legs,
        LEG_TURN_RAD_S_PER_HZ: 2.5 * sp.turn, DNA_TURN_RAD_S_PER_HZ: 0.08 * sp.turn,
      });
      // tell the world whose senses are being computed, so a creature never feels, sees or smells itself
      const s = sim.sensesOf(i), sense = s.sense.bind(s);
      s.sense = (scene, body, rates, dt) => { scene.self = i; try { sense(scene, body, rates, dt); } finally { scene.self = -1; } };
      return { key, sp, half, rc: Math.min(rc, half), hs: Math.max(0, half - rc), hz: len * sp.height / 2, body: f.body };
    });
    this.sim = sim;
    this.stats = keys.map(() => this._blankStats());
    this._touchNow = keys.map(() => false);
  }

  _blankStats() {
    return { t: 0, dist: 0, drive: 0, left: 0, right: 0, near: 0, touches: 0, touchT: 0, feed: 0, contact: false, lastContact: -9, bitter: 0, touchedBy: {} };
  }
  resetStats() { this.stats = this.creatures.map(() => this._blankStats()); }

  /** mm the point (px, py) is inside creature j (negative = outside). */
  inside(j, px, py) {
    const c = this.creatures[j], b = c.body, co = Math.cos(b.heading), si = Math.sin(b.heading);
    const dx = px - b.x, dy = py - b.y, u = dx * co + dy * si, v = -dx * si + dy * co;
    const uc = Math.max(-c.hs, Math.min(c.hs, u));
    return c.rc - Math.hypot(u - uc, v);
  }

  /** A sensing point of the current creature, moved out to its body scale (touch points are given for a 2.5 mm fly). */
  _scaled(px, py) {
    const c = this.creatures[this.self];
    if (!c || c.sp.size === 1) return [px, py];
    const b = c.body, s = c.sp.size;
    return [b.x + (px - b.x) * s, b.y + (py - b.y) * s];
  }

  // ---------------------------------------------------------------- touch
  wallContact(px, py) {
    const [qx, qy] = this.self >= 0 ? this._scaled(px, py) : [px, py];
    let d = Math.max(Math.abs(qx) - this.width / 2, Math.abs(qy) - this.height / 2, 0);
    for (let j = 0; j < this.creatures.length; j++) {
      if (j === this.self) continue;
      const pen = this.inside(j, qx, qy);
      if (pen > 0) {
        d = Math.max(d, pen);
        if (this.self >= 0) { this._touchNow[this.self] = true; this._lastToucher = j; }
      }
    }
    return d;
  }

  // ---------------------------------------------------------------- taste
  tasteAt(px, py) {
    for (let j = 0; j < this.creatures.length; j++) {
      if (j === this.self || !this.creatures[j].sp.bitter) continue;
      if (this.inside(j, px, py) > -0.15) return { sugar: 0, water: 0, bitter: this.creatures[j].sp.bitter, name: `a ${this.creatures[j].sp.short.toLowerCase()}`, creature: j };
    }
    return super.tasteAt(px, py);
  }

  // ---------------------------------------------------------------- contact pheromones (foreleg taste)
  /** Cuticular hydrocarbons under a foreleg tip of the current creature: { female, male } 0..1, or null.
   *  Fruit flies taste them only on contact (tapping), with ppk23/ppk25 neurons in the foreleg taste hairs.
   *  female: 7(Z),11(Z)-heptacosadiene, made by female oenocytes (Billeter et al. 2009 Nature 461:987).
   *  male: 7(Z)-tricosene (Wang et al. 2011 Nat Neurosci 14:757; Thistle et al. 2012 Cell 149:1140).
   *  Housefly muscalure, (Z)-9-tricosene, has no known fruit-fly receptor, so it is left out. */
  legTasteAt(px, py) {
    const [qx, qy] = this.self >= 0 ? this._scaled(px, py) : [px, py];
    for (let j = 0; j < this.creatures.length; j++) {
      const cu = this.creatures[j].sp.cuticle;
      if (j === this.self || !cu) continue;
      if (this.inside(j, qx, qy) > -0.15) return { female: cu.female || 0, male: cu.male || 0, from: j };
    }
    return null;
  }

  /** Angle (degrees) creature j fills in the view of creature i: horizontal width seen from i's head. Bodies are
   *  drawn at their true size in render(), so a nearing body really fills a growing part of the eye (looming). */
  angularSize(i, j) {
    const a = this.creatures[i], o = this.creatures[j], b = a.body, ob = o.body;
    const hx = b.x + Math.cos(b.heading) * a.half * 0.7, hy = b.y + Math.sin(b.heading) * a.half * 0.7;
    const dx = ob.x - hx, dy = ob.y - hy, d = Math.hypot(dx, dy);
    const side = Math.abs(Math.sin(ob.heading - Math.atan2(dy, dx)));      // 1 = broadside
    const r = Math.max(o.rc + o.hs * side, o.hz);
    return d <= r ? 180 : 2 * Math.asin(Math.min(1, r / d)) * 180 / Math.PI;
  }

  // ---------------------------------------------------------------- smell
  /** 0..1 concentration of something given off by a body at (sx, sy): a halo plus a plume downwind. */
  plume(sx, sy, radius, range, px, py) {
    const wx = Math.cos(this.wind.angle), wy = Math.sin(this.wind.angle);
    const dx = px - sx, dy = py - sy, r = Math.hypot(dx, dy);
    const halo = Math.exp(-Math.max(r - radius, 0) / range);
    let pl = 0;
    const down = dx * wx + dy * wy;
    if (down > 0 && this.wind.speed > 1) {
      const cross = -dx * wy + dy * wx, sigma = 1 + 0.2 * down;
      pl = 0.7 * Math.exp(-down / (range * 3 + 0.05 * this.wind.speed)) * Math.exp(-cross * cross / (2 * sigma * sigma));
    }
    return Math.max(halo, pl);
  }

  odorAt(px, py) {
    const o = super.odorAt(px, py);
    if (this.iaa >= 0) this.creatures.forEach((c, j) => {
      const e = c.sp.chem?.isoamyl_acetate;
      if (e && j !== this.self) o[this.iaa] += e.amount * this.plume(c.body.x, c.body.y, c.half, e.range, px, py);
    });
    return o;
  }

  extraOdorAt(px, py) {
    const ex = this._ex;
    for (const k in ex) delete ex[k];
    let any = false;
    this.creatures.forEach((c, j) => {
      if (j === this.self) return;
      for (const [g, e] of Object.entries(c.sp.glom)) {
        const v = e.amount * this.plume(c.body.x, c.body.y, c.half, e.range, px, py);
        if (v > 1e-3) { ex[g] = (ex[g] || 0) + v; any = true; }
      }
    });
    if (!any) return null;
    for (const k in ex) ex[k] = 1 - Math.exp(-2 * ex[k]);       // receptor saturation
    return ex;
  }

  /** Grids for the page's smell map: fruit volatiles, cVA, alarm ester (bee), formic acid. */
  signalField(nx = 64) {
    const ny = Math.round(nx * this.height / this.width), fruit = super.odorField(nx).grid;
    const ch = { cva: new Float32Array(nx * ny), alarm: new Float32Array(nx * ny), acid: new Float32Array(nx * ny) };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const x = -this.width / 2 + i * this.width / (nx - 1), y = -this.height / 2 + j * this.height / (ny - 1), k = j * nx + i;
      for (const c of this.creatures) {
        const b = c.body;
        if (c.sp.glom.DA1) ch.cva[k] += c.sp.glom.DA1.amount * this.plume(b.x, b.y, c.half, c.sp.glom.DA1.range, x, y);
        if (c.sp.glom.DC4) ch.acid[k] += c.sp.glom.DC4.amount * this.plume(b.x, b.y, c.half, c.sp.glom.DC4.range, x, y);
        if (c.sp.chem?.isoamyl_acetate) { const e = c.sp.chem.isoamyl_acetate; ch.alarm[k] += e.amount * this.plume(b.x, b.y, c.half, e.range, x, y); }
      }
    }
    return { nx, ny, fruit, ...ch };
  }

  // ---------------------------------------------------------------- vision
  groundColor(hx, hy) {
    for (const l of this.leaves) {
      const dx = hx - l.x, dy = hy - l.y, c = Math.cos(l.angle), s = Math.sin(l.angle);
      const u = (dx * c + dy * s) / (l.len / 2), v = (-dx * s + dy * c) / (l.len * l.w / 2);
      if (u * u + v * v < 1) return l.rgbu;
    }
    const cell = Math.floor(hx / 1.2) * 73856093 + Math.floor(hy / 1.2) * 19349663;
    const grain = 0.75 + 0.5 * ((Math.abs(Math.sin(cell)) * 43758.5453) % 1), m = mossAt(hx, hy);
    return [0, 1, 2, 3].map((k) => (SOIL[k] * (1 - m) + MOSS[k] * m) * grain);
  }

  render(origin, dirs, out) {
    let [ox, oy, oz] = origin;
    const me = this.creatures[this.self];
    if (me && me.sp.size !== 1) {            // eyes sit further forward and higher on a bigger head
      [ox, oy] = this._scaled(ox, oy);
      oz += (me.sp.size - 1) * 0.6;
    }
    const n = dirs.length / 3, W = this.width / 2, H = this.height / 2;
    const fruits = [...this.fruits.values()];
    const others = this.creatures.map((c, j) => ({ c, j })).filter(({ j }) => j !== this.self).map(({ c }) => ({
      x: c.body.x, y: c.body.y, z: (c.body.z || 0) + c.hz, co: Math.cos(c.body.heading), si: Math.sin(c.body.heading),
      a: c.half, b: c.rc, h: c.hz, rgbu: c.sp.rgbu,
    }));
    for (let i = 0; i < n; i++) {
      const dx = dirs[i * 3], dy = dirs[i * 3 + 1], dz = dirs[i * 3 + 2];
      let tHit = Infinity, col;
      const up = Math.sqrt(Math.max(dz, 0));
      col = [0, 1, 2, 3].map((k) => SKY_H[k] + (SKY_Z[k] - SKY_H[k]) * up);
      if (dz < -1e-6) {
        const t = -oz / dz, hx = ox + t * dx, hy = oy + t * dy;
        col = Math.abs(hx) < W && Math.abs(hy) < H ? this.groundColor(hx, hy).slice() : ROOM.slice();
        tHit = t;
      }
      for (const [ax, pos] of [[0, W], [0, -W], [1, H], [1, -H]]) {
        const o = ax === 0 ? ox : oy, d = ax === 0 ? dx : dy;
        if (Math.abs(d) < 1e-9) continue;
        const tw = (pos - o) / d;
        if (tw <= 0 || tw >= tHit) continue;
        const zw = oz + tw * dz, other = ax === 0 ? oy + tw * dy : ox + tw * dx;
        if (zw < TERRARIUM_WALL && Math.abs(other) <= (ax === 0 ? H : W)) for (let c = 0; c < 4; c++) col[c] = 0.6 * col[c] + 0.4 * GLASS[c];
      }
      for (const f of fruits) {
        const r = f.radius, hz = f.height * r;
        const px = ox - f.x, py = oy - f.y, pz = oz / hz * r, qz = dz / hz * r;
        const a = dx * dx + dy * dy + qz * qz, b = 2 * (px * dx + py * dy + pz * qz), c = px * px + py * py + pz * pz - r * r;
        const disc = b * b - 4 * a * c;
        if (disc <= 0) continue;
        const tf = (-b - Math.sqrt(disc)) / (2 * a);
        if (tf > 0 && tf < tHit) {
          const shade = 0.35 + 0.65 * Math.max(0, Math.min(1, (pz + tf * qz) / r));
          col = [f.rgbu[0] * shade, f.rgbu[1] * shade, f.rgbu[2] * shade, f.rgbu[3] * shade];
          tHit = tf;
        }
      }
      // other creatures: ellipsoids along their heading, lit from above
      for (const e of others) {
        const rx = ox - e.x, ry = oy - e.y;
        const pu = (rx * e.co + ry * e.si) / e.a, pv = (-rx * e.si + ry * e.co) / e.b, pw = (oz - e.z) / e.h;
        const du = (dx * e.co + dy * e.si) / e.a, dv = (-dx * e.si + dy * e.co) / e.b, dw = dz / e.h;
        const a = du * du + dv * dv + dw * dw, b = 2 * (pu * du + pv * dv + pw * dw), c = pu * pu + pv * pv + pw * pw - 1;
        const disc = b * b - 4 * a * c;
        if (disc <= 0) continue;
        const te = (-b - Math.sqrt(disc)) / (2 * a);
        if (te > 0 && te < tHit) {
          const shade = 0.35 + 0.65 * Math.max(0, Math.min(1, pw + te * dw));
          col = [e.rgbu[0] * shade, e.rgbu[1] * shade, e.rgbu[2] * shade, e.rgbu[3] * shade];
          tHit = te;
        }
      }
      out[i * 4] = col[0]; out[i * 4 + 1] = col[1]; out[i * 4 + 2] = col[2]; out[i * 4 + 3] = col[3];
    }
  }

  // ---------------------------------------------------------------- physics + bookkeeping
  clamp(x, y) {
    return [Math.max(-this.width / 2 + 1, Math.min(this.width / 2 - 1, x)), Math.max(-this.height / 2 + 1, Math.min(this.height / 2 - 1, y))];
  }

  _segment(c) {
    const b = c.body, co = Math.cos(b.heading), si = Math.sin(b.heading);
    return [b.x - co * c.hs, b.y - si * c.hs, b.x + co * c.hs, b.y + si * c.hs];
  }

  /** Bodies cannot overlap each other or the glass: push them apart (heavier bodies move less). */
  _separate() {
    const C = this.creatures, n = C.length;
    this._bodyContact = C.map(() => false);
    for (let it = 0; it < 3; it++) {
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const [ax0, ay0, ax1, ay1] = this._segment(C[i]), [bx0, by0, bx1, by1] = this._segment(C[j]);
        const [p, q] = closestSegSeg(ax0, ay0, ax1, ay1, bx0, by0, bx1, by1);
        let nx = q[0] - p[0], ny = q[1] - p[1], d = Math.hypot(nx, ny);
        const overlap = C[i].rc + C[j].rc - d;
        if (overlap > -0.15) { this._bodyContact[i] = this._bodyContact[j] = true; }
        if (overlap <= 0) continue;
        if (d < 1e-6) { nx = C[j].body.x - C[i].body.x || 1e-3; ny = C[j].body.y - C[i].body.y; d = Math.hypot(nx, ny); }
        nx /= d; ny /= d;
        const mi = C[i].sp.size ** 3, mj = C[j].sp.size ** 3, wi = mj / (mi + mj), wj = mi / (mi + mj);
        C[i].body.x -= nx * overlap * wi; C[i].body.y -= ny * overlap * wi;
        C[j].body.x += nx * overlap * wj; C[j].body.y += ny * overlap * wj;
      }
      for (const c of C) {
        const b = c.body, ex = Math.abs(Math.cos(b.heading)) * c.hs + c.rc, ey = Math.abs(Math.sin(b.heading)) * c.hs + c.rc;
        b.x = Math.max(-this.width / 2 + ex, Math.min(this.width / 2 - ex, b.x));
        b.y = Math.max(-this.height / 2 + ey, Math.min(this.height / 2 - ey, b.y));
      }
    }
  }

  step(dt, sim) {
    super.step(dt);
    if (!sim || !this.creatures.length) return;
    this._separate();
    const settle = sim.time < 2;
    sim.flies.forEach((f, i) => {
      const st = this.stats[i], b = f.body, c = this.creatures[i];
      b.z = this.groundHeight(b.x, b.y);
      const contact = this._touchNow[i] || this._bodyContact[i];
      this._touchNow[i] = false;
      if (settle) return;
      st.t += dt;
      st.dist += Math.abs(b.speed) * dt;
      st.drive += (f.motor.state.vigor || 0) * dt;
      if (b.turnRate > 0.3) st.left += dt; else if (b.turnRate < -0.3) st.right += dt;
      let gap = Infinity;
      this.creatures.forEach((o, j) => {
        if (j === i) return;
        gap = Math.min(gap, Math.hypot(o.body.x - b.x, o.body.y - b.y) - o.half - c.half);
      });
      if (gap < 5) st.near += dt;
      if (contact) {
        if (!st.contact) st.touches++;
        st.contact = true; st.lastContact = sim.time; st.touchT += dt;
      } else if (sim.time - st.lastContact > 0.3) st.contact = false;
      if (f.feeding && this.fruitUnder(...b.point(b.labellumForward, 0))) st.feed += dt;
      if (f.sensed?.taste?.bitter > 0.5 && f.sensed.touching?.startsWith('a ')) st.bitter += dt;
    });
  }
}

/** Closest points between segments p0-p1 and q0-q1 (2D). */
function closestSegSeg(p0x, p0y, p1x, p1y, q0x, q0y, q1x, q1y) {
  const ux = p1x - p0x, uy = p1y - p0y, vx = q1x - q0x, vy = q1y - q0y, wx = p0x - q0x, wy = p0y - q0y;
  const a = ux * ux + uy * uy, b = ux * vx + uy * vy, c = vx * vx + vy * vy, d = ux * wx + uy * wy, e = vx * wx + vy * wy;
  const D = a * c - b * b;
  let s, t;
  if (a < 1e-9 && c < 1e-9) { s = 0; t = 0; }
  else if (a < 1e-9) { s = 0; t = Math.max(0, Math.min(1, e / c)); }
  else if (c < 1e-9) { t = 0; s = Math.max(0, Math.min(1, -d / a)); }
  else {
    s = D > 1e-9 ? Math.max(0, Math.min(1, (b * e - c * d) / D)) : 0;
    t = (b * s + e) / c;
    if (t < 0) { t = 0; s = Math.max(0, Math.min(1, -d / a)); }
    else if (t > 1) { t = 1; s = Math.max(0, Math.min(1, (b - d) / a)); }
  }
  return [[p0x + ux * s, p0y + uy * s], [q0x + vx * t, q0y + vy * t]];
}
