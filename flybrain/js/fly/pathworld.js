// "Find a path" world: a start slide and a goal slide (with a ripe banana) floating over empty space,
// joined only by the paths the visitor draws. Physics and senses only; nothing here steers the fly.
//
// Walkable ground = start slide ∪ goal slide ∪ drawn paths (rasterised at RES px/mm so vision, leg
// contact and falling all use exactly the same ground). Smell and taste come from ContainerWorld's
// fruit chemistry (odor halo + plume carried by a breeze).

import { ContainerWorld } from './container.js';
import { Motor } from './motor.js';
import { TICK_S } from './sim.js';

export const ARENA = { width: 200, height: 120 };
export const START = { x: -55, y: 0, w: 30, h: 24 };
export const GOAL = { x: 55, y: 0, w: 34, h: 26 };
export const LIMIT_S = 90;          // an attempt times out after this much sim time
export const SETTLE_S = 2;          // Motor warm-up: the body holds still while the brain settles
export const RES = 4;               // walkable raster, px per mm
export const BREEZE = 120;          // mm/s, blowing from the goal toward the start

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const GLASS = [0.80, 0.82, 0.92, 0.30], VOID = [0.025, 0.022, 0.045, 0.01];
const SKY_H = [0.14, 0.13, 0.20, 0.06], SKY_Z = [0.50, 0.50, 0.58, 0.30];

const inSlide = (s, x, y) => Math.abs(x - s.x) <= s.w / 2 && Math.abs(y - s.y) <= s.h / 2;

function segDist2(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / L)) : 0;
  const qx = ax + t * dx - px, qy = ay + t * dy - py;
  return qx * qx + qy * qy;
}

export class PathWorld extends ContainerWorld {
  constructor(chemistry) {
    super(chemistry, ARENA);
    this.fruits.clear();
    this.wind = { speed: BREEZE, angle: Math.PI };
    this.start = START; this.goal = { ...GOAL };
    this.banana = this.addFruit('banana', GOAL.x + 4, GOAL.y);
    this.nx = ARENA.width * RES; this.ny = ARENA.height * RES;
    this.walk = new Uint8Array(this.nx * this.ny);
    this.paths = [];
    this.version = 0;
    this.connected = false;
    this._canvas = document.createElement('canvas');
    this._canvas.width = this.nx; this._canvas.height = this.ny;
    this.rebuild();
  }

  // ---------------------------------------------------------------- paths
  /** pts: [[x, y], ...] in mm; width in mm. */
  addPath(pts, width) {
    const W = ARENA.width / 2, H = ARENA.height / 2;
    const clean = pts.map(([x, y]) => [Math.max(-W, Math.min(W, x)), Math.max(-H, Math.min(H, y))]);
    const used = new Set(this.paths.map((p) => p.label));
    const label = [...LETTERS].find((l) => !used.has(l)) || '?';
    const p = { label, width, pts: clean };
    this.paths.push(p);
    this.rebuild();
    return p;
  }
  removeLastPath() { this.paths.pop(); this.rebuild(); }
  clearPaths() { this.paths = []; this.rebuild(); }

  /** Raster of walkable ground; also checks whether start and goal are connected. */
  rebuild() {
    const g = this._canvas.getContext('2d', { willReadFrequently: true }), r = RES;
    g.clearRect(0, 0, this.nx, this.ny);
    g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
    const X = (x) => (x + ARENA.width / 2) * r, Y = (y) => (ARENA.height / 2 - y) * r;
    for (const s of [this.start, this.goal]) g.fillRect(X(s.x - s.w / 2), Y(s.y + s.h / 2), s.w * r, s.h * r);
    for (const p of this.paths) {
      g.lineWidth = p.width * r;
      g.beginPath(); g.moveTo(X(p.pts[0][0]), Y(p.pts[0][1]));
      for (const [x, y] of p.pts.slice(1)) g.lineTo(X(x), Y(y));
      if (p.pts.length === 1) g.lineTo(X(p.pts[0][0]) + 0.01, Y(p.pts[0][1]));
      g.stroke();
    }
    const img = g.getImageData(0, 0, this.nx, this.ny).data;
    for (let k = 0; k < this.walk.length; k++) this.walk[k] = img[k * 4 + 3] >= 128 ? 1 : 0;
    this.connected = this._flood();
    this.version++;
  }

  _cell(x, y) {
    const c = Math.floor((x + ARENA.width / 2) * RES), r = Math.floor((ARENA.height / 2 - y) * RES);
    return c < 0 || r < 0 || c >= this.nx || r >= this.ny ? -1 : r * this.nx + c;
  }

  _flood() {
    const nx = this.nx, ny = this.ny, seen = new Uint8Array(nx * ny), q = new Int32Array(nx * ny);
    const s = this._cell(this.start.x, this.start.y), goal = this._cell(this.goal.x, this.goal.y);
    let head = 0, tail = 0; q[tail++] = s; seen[s] = 1;
    while (head < tail) {
      const k = q[head++];
      if (k === goal) return true;
      const c = k % nx;
      for (const n of [k - nx, k + nx, c > 0 ? k - 1 : -1, c < nx - 1 ? k + 1 : -1]) {
        if (n >= 0 && n < nx * ny && !seen[n] && this.walk[n]) { seen[n] = 1; q[tail++] = n; }
      }
    }
    return false;
  }

  walkable(x, y) { const k = this._cell(x, y); return k >= 0 && this.walk[k] === 1; }
  onStart(x, y) { return inSlide(START, x, y); }
  onGoal(x, y) { return inSlide(this.goal, x, y); }

  /** Move the goal slide (and its banana) along x; default GOAL.x. Paths are kept. */
  setGoalX(x = GOAL.x) { this.setGoal(x, GOAL.y); }
  /** Move the goal slide (and its banana) anywhere; setGoal() puts it back. */
  setGoal(x = GOAL.x, y = GOAL.y) {
    this.goal = { ...GOAL, x, y };
    this.rebuild();
    this.moveFruit(this.banana.id, x + 4, y);
  }
  /** Gap in mm between the start slide's right edge and the goal slide's left edge. */
  get gap() { return (this.goal.x - this.goal.w / 2) - (this.start.x + this.start.w / 2); }

  /** The drawn path under a point (closest centre line within its half width), or null. */
  pathAt(x, y) {
    let best = null, bd = Infinity;
    for (const p of this.paths) {
      const lim = (p.width / 2) ** 2;
      for (let i = 0; i < p.pts.length; i++) {
        const a = p.pts[i], b = p.pts[Math.min(i + 1, p.pts.length - 1)];
        const d = segDist2(x, y, a[0], a[1], b[0], b[1]);
        if (d <= lim && d < bd) { bd = d; best = p; }
      }
    }
    return best;
  }

  // ---------------------------------------------------------------- scene interface (senses.js)
  groundAt(x, y) { return this.walkable(x, y); }
  wallContact() { return 0; }
  clamp(x, y) { return [x, y]; }

  render(origin, dirs, out) {
    const [ox, oy, oz] = origin, n = dirs.length / 3, f = this.banana;
    for (let i = 0; i < n; i++) {
      const dx = dirs[i * 3], dy = dirs[i * 3 + 1], dz = dirs[i * 3 + 2];
      let tHit = Infinity, col;
      if (dz < -1e-6) {
        const t = -oz / dz, hx = ox + t * dx, hy = oy + t * dy;
        if (this.walkable(hx, hy)) {
          // lit glass: faint etched 5 mm grid, as on a counting slide
          const etch = (Math.abs(((hx % 5) + 5) % 5 - 2.5) > 2.35 || Math.abs(((hy % 5) + 5) % 5 - 2.5) > 2.35) ? 0.82 : 1;
          col = [GLASS[0] * etch, GLASS[1] * etch, GLASS[2] * etch, GLASS[3] * etch];
        } else col = VOID.slice();          // nothing there: the ray falls into the dark below
        tHit = t;
      } else {
        const up = Math.sqrt(Math.max(dz, 0));
        col = [0, 1, 2, 3].map((c) => SKY_H[c] + (SKY_Z[c] - SKY_H[c]) * up);
      }
      // banana: ellipsoid lit from above (same model as ContainerWorld)
      const r = f.radius, hz = f.height * r;
      const px = ox - f.x, py = oy - f.y, pz = oz / hz * r, qz = dz / hz * r;
      const a = dx * dx + dy * dy + qz * qz, b = 2 * (px * dx + py * dy + pz * qz), c = px * px + py * py + pz * pz - r * r;
      const disc = b * b - 4 * a * c;
      if (disc > 0) {
        const tf = (-b - Math.sqrt(disc)) / (2 * a);
        if (tf > 0 && tf < tHit) {
          const shade = 0.35 + 0.65 * Math.max(0, Math.min(1, (pz + tf * qz) / r));
          col = [f.rgbu[0] * shade, f.rgbu[1] * shade, f.rgbu[2] * shade, f.rgbu[3] * shade];
        }
      }
      out[i * 4] = col[0]; out[i * 4 + 1] = col[1]; out[i * 4 + 2] = col[2]; out[i * 4 + 3] = col[3];
    }
  }
}

/** Attempt bookkeeping for any Simulation running in a PathWorld: puts each fly on the start slide,
 *  ends the attempt on a fall, on reaching the goal slide, or at the time limit, and records it.
 *  It never moves a fly except to lift it back to the start between attempts. */
export class Trials {
  constructor(world, { limit = LIMIT_S, fallPause = 1.2, endPause = 1.0 } = {}) {
    this.world = world; this.limit = limit; this.fallPause = fallPause; this.endPause = endPause;
    this.records = [];
    this.onRecord = null;
  }

  reset() { this.records = []; }

  /** Forget attempts in progress (they are not counted). */
  abandon(sim) { for (const f of sim.flies) f.trial = null; }

  begin(sim, fly) {
    const b = fly.body, s = START;
    b.x = s.x + (Math.random() - 0.5) * (s.w - 10);
    b.y = s.y + (Math.random() - 0.5) * (s.h - 10);
    b.heading = (Math.random() * 2 - 1) * Math.PI;
    b.speed = 0; b.turnRate = 0; b.proboscis = 0; b.z = 0;
    fly.alive = true;
    fly.motor = new Motor(sim.data.meta.groups.motor, fly.motor.k);    // fresh readout, 2 s settle
    sim.sensesOf(fly.index).adapted = null;                              // eyes re-adapt
    fly.trial = { t0: sim.time, onPath: {}, ended: null, endAt: 0, version: this.world.version };
  }

  update(sim) {
    const w = this.world;
    for (const fly of sim.flies) {
      const st = fly.trial;
      if (!st || st.version !== w.version) { this.begin(sim, fly); continue; }
      if (st.ended) { if (sim.time >= st.endAt) this.begin(sim, fly); continue; }
      const b = fly.body, t = sim.time - st.t0;
      if (w.onGoal(b.x, b.y)) this.end(sim, fly, 'goal', t);
      else if (!w.walkable(b.x, b.y)) this.end(sim, fly, 'fall', t);
      else if (t >= this.limit) this.end(sim, fly, 'timeout', t);
      else if (!w.onStart(b.x, b.y)) {
        const p = w.pathAt(b.x, b.y);
        if (p) st.onPath[p.label] = (st.onPath[p.label] || 0) + TICK_S;
      }
    }
  }

  end(sim, fly, outcome, t) {
    const st = fly.trial;
    let path = null, most = 0;
    for (const [k, v] of Object.entries(st.onPath)) if (v > most) { most = v; path = k; }
    st.ended = outcome; st.wall = performance.now();
    st.endAt = sim.time + (outcome === 'fall' ? this.fallPause : this.endPause);
    if (outcome === 'fall') fly.alive = false;           // the body stops: it is falling
    const rec = { n: this.records.length + 1, outcome, t, path: outcome === 'goal' ? path : null, fly: fly.index };
    this.records.push(rec);
    this.onRecord?.(rec, fly);
  }

  summary() {
    const R = this.records, goals = R.filter((r) => r.outcome === 'goal');
    const times = goals.map((r) => r.t).sort((a, b) => a - b);
    const byPath = {};
    for (const r of goals) byPath[r.path || '–'] = (byPath[r.path || '–'] || 0) + 1;
    return {
      attempts: R.length, goals: goals.length,
      falls: R.filter((r) => r.outcome === 'fall').length,
      timeouts: R.filter((r) => r.outcome === 'timeout').length,
      rate: R.length ? goals.length / R.length : 0,
      medianTime: times.length ? times[Math.floor((times.length - 1) / 2)] : null,
      meanAttemptS: R.length ? R.reduce((s, r) => s + r.t, 0) / R.length : 0,
      byPath,
    };
  }
}

/** A gentle S-curve from the start slide to the goal slide, used as the first path. */
export function defaultPath() {
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40, x = START.x + START.w / 2 - 4 + u * (GOAL.x - GOAL.w / 2 - START.x - START.w / 2 + 8);
    pts.push([x, 12 * Math.sin(u * Math.PI * 2) * Math.sin(u * Math.PI)]);
  }
  return pts;
}

/** Goal x for a given gap (mm) between the slides. */
export const goalXForGap = (gap) => START.x + START.w / 2 + gap + GOAL.w / 2;

/** A straight path across the gap, overlapping both slides by 4 mm (training layout). */
export function straightPath(world, y = 0) {
  return [[world.start.x + world.start.w / 2 - 4, y], [world.goal.x - world.goal.w / 2 + 4, y]];
}
