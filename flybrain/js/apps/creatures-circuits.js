// creatures.html: read out the brain circuits for courtship, threat and steering in every animal, notice when they
// move away from that animal's own baseline, log contact and looming events, and run the three preset experiments.
// Nothing here moves an animal by its brain's choice. The presets only place, hold and carry bodies, like an
// experimenter's hand, and the page says so.
// Neuron groups: data/creature_circuits.json, made by scripts/export_creature_circuits.py from the male CNS v1.0
// annotations (sources are listed in that script).
import { TICK_S } from '../fly/sim.js';

/** Circuits shown per animal. group: courtship | threat | steer. */
export const CIRCUITS = [
  { key: 'ppk23_fore', group: 'courtship', label: 'Foreleg pheromone taste', sub: 'ppk23 (LgLG1a, 6, 7)', short: 'foreleg ppk23 neurons' },
  { key: 'ppk25_fore', group: 'courtship', label: 'Foreleg ppk25 taste', sub: 'LgLG1b, 5, 8 · transmitter unknown', short: 'foreleg ppk25 neurons' },
  { key: 'vAB3', group: 'courtship', label: 'vAB3 relay', sub: 'AN09B017e–g', short: 'vAB3' },
  { key: 'PPN1', group: 'courtship', label: 'PPN1 relay', sub: 'AN05B102a', short: 'PPN1' },
  { key: 'mAL', group: 'courtship', label: 'mAL inhibitory', sub: 'GABA, inhibits P1', short: 'mAL' },
  { key: 'P1', group: 'courtship', label: 'P1 courtship hub', sub: 'male pC1 cluster, 148', short: 'P1' },
  { key: 'pIP10', group: 'courtship', label: 'pIP10 song command', sub: 'descending', short: 'pIP10' },
  { key: 'vPR6', group: 'courtship', label: 'vPR6 song circuit', sub: 'nerve cord', short: 'vPR6' },
  { key: 'DA1', group: 'courtship', label: 'cVA smell', sub: 'Or67d → DA1', short: 'cVA neurons (DA1)' },
  { key: 'LC4', group: 'threat', label: 'LC4 looming', sub: 'optic lobe, 126', short: 'LC4' },
  { key: 'LPLC2', group: 'threat', label: 'LPLC2 looming', sub: 'optic lobe, 185', short: 'LPLC2' },
  { key: 'GF', group: 'threat', label: 'Giant fiber escape', sub: 'DNp01', short: 'giant fiber' },
  { key: 'DNa02_L', group: 'steer', label: 'Steering left', sub: 'DNa02 L', short: 'DNa02 L' },
  { key: 'DNa02_R', group: 'steer', label: 'Steering right', sub: 'DNa02 R', short: 'DNa02 R' },
];
export const GROUP_NAMES = { courtship: 'Courtship', threat: 'Threat and escape', steer: 'Steering' };

export async function loadCircuits(data) {
  const res = await fetch('data/creature_circuits.json');
  if (!res.ok) throw new Error(`creature_circuits.json: HTTP ${res.status}`);
  const c = await res.json(), meta = data.meta;
  const g = meta.groups.orn_every;
  c.circuits.DA1 = [...(g.DA1_L || []), ...(g.DA1_R || [])];
  // mAL: GABAergic, fed by vAB3, inhibits P1 (Clowney et al. 2015 Neuron 87:1036)
  const mal = new Set(meta.types.flatMap((t, k) => (t.startsWith('mAL') ? [k] : [])));
  c.circuits.mAL = [];
  for (let i = 0; i < data.N; i++) if (mal.has(data.typeId[i])) c.circuits.mAL.push(i);
  return c;
}

/** Labelled exception (owner-approved): make vAB3's outgoing synapses excitatory. The dataset predicts vAB3
 *  (AN09B017e/f/g) releases glutamate, which this model (Shiu et al. 2024 sign rule) counts as inhibitory, but in
 *  flies vAB3 excites P1 (Clowney et al. 2015 Neuron 87:1036). Edits this page's copy of the weights before the
 *  brain is built, so engine.js and the data files are untouched. Returns the number of synapse entries changed. */
export function vab3Excites(data, vab3) {
  let n = 0;
  for (const i of vab3) for (let j = data.indptr[i], e = data.indptr[i + 1]; j < e; j++) {
    if (data.counts[j] < 0) { data.counts[j] = -data.counts[j]; n++; }
  }
  return n;
}

/** Add the circuit groups to what the brain counts each tick (sim.js counts motor + regions; we keep those). */
export function countCircuits(sim, circuits, readout) {
  const g = sim.data.meta.groups, groups = {};
  for (const k of readout) groups[k] = g.motor[k];
  for (const [k, v] of Object.entries(g.regions)) groups[`region:${k}`] = v;
  for (const c of CIRCUITS) groups[`c:${c.key}`] = circuits[c.key];
  sim.brain.setGroups(groups);
  return Object.fromEntries(CIRCUITS.map((c) => [c.key, Math.max(1, circuits[c.key].length)]));
}

/** Live rates per animal: fast (0.3 s), and a slow baseline learned only while the animal is alone and untouched. */
export class CircuitTracker {
  constructor(n, sizes) {
    this.sizes = sizes; this.n = n;
    const z = () => Object.fromEntries(CIRCUITS.map((c) => [c.key, 0]));
    this.fast = Array.from({ length: n }, z);
    this.base = Array.from({ length: n }, z);
    this.vari = Array.from({ length: n }, () => Object.fromEntries(CIRCUITS.map((c) => [c.key, 1])));
    this.raw = Array.from({ length: n }, z);
    this.t = 0;
  }

  update(sim, calm) {
    const af = 1 - Math.exp(-TICK_S / 0.3);
    this.t = sim.time;
    sim.flies.forEach((f, i) => {
      if (!f.counts) return;
      const early = sim.time < 4, tau = sim.time < 1.5 ? 0.3 : early ? 1.5 : 20;
      const ab = 1 - Math.exp(-TICK_S / tau), learn = early || calm[i];
      for (const c of CIRCUITS) {
        const hz = (f.counts[`c:${c.key}`] || 0) / this.sizes[c.key] / TICK_S;
        this.raw[i][c.key] = hz;
        const F = (this.fast[i][c.key] += af * (hz - this.fast[i][c.key]));
        if (learn) {
          this.base[i][c.key] += ab * (F - this.base[i][c.key]);
          const d = F - this.base[i][c.key];
          this.vari[i][c.key] += ab * (d * d - this.vari[i][c.key]);
        }
      }
    });
  }

  delta(i, k) { return this.fast[i][k] - this.base[i][k]; }
  /** True when the 0.3 s rate is clearly above this animal's own baseline. */
  notices(i, k) {
    const d = this.delta(i, k);
    return this.t > 4 && d > 1 && d > 3 * Math.sqrt(this.vari[i][k]) + 0.5;
  }
}

/** Contact and looming events, each summarised once its window ends. */
export class EventLog {
  constructor(world, tracker, names, onEvent) {
    this.world = world; this.tracker = tracker; this.names = names; this.onEvent = onEvent;
    this.open = []; this.last = new Map(); this.prevAngle = new Map(); this.touching = new Set();
  }

  _start(e, key, cooldown) {
    if (this.open.some((o) => o.key === key) || this.tracker.t - (this.last.get(key) ?? -99) < cooldown) return;
    const tr = this.tracker;
    e.key = key; e.base = { ...tr.base[e.i] }; e.sum = Object.fromEntries(CIRCUITS.map((c) => [c.key, 0])); e.ticks = 0;
    this.open.push(e);
  }

  update(sim) {
    const W = this.world, tr = this.tracker, t = sim.time;
    if (t < 4) return;
    sim.flies.forEach((f, i) => {
      // foreleg contact with a body that carries a pheromone
      const lt = f.sensed?.legTaste || {}, hit = lt.front_leg_L || lt.front_leg_R;
      // (one event per contact: a new one needs the foreleg to have let go first)
      for (const k of [...this.touching]) if (k.startsWith(`touch:${i}:`) && (!hit || k !== `touch:${i}:${hit.from}`)) this.touching.delete(k);
      if (hit && hit.from != null && !this.touching.has(`touch:${i}:${hit.from}`)) {
        this._start({ type: 'touch', i, j: hit.from, t0: t, dur: 1.5, female: hit.female, male: hit.male }, `touch:${i}:${hit.from}`, 1);
        this.touching.add(`touch:${i}:${hit.from}`);
      }
      // looming: another body filling a growing part of the view
      W.creatures.forEach((_, j) => {
        if (j === i) return;
        const k = `${i}:${j}`, a = W.angularSize(i, j), p = this.prevAngle.get(k) ?? a;
        const rate = (a - p) / TICK_S;
        this.prevAngle.set(k, p + (a - p) * 0.25);           // light smoothing
        if (a > 20 && rate > 60) this._start({ type: 'loom', i, j, t0: t, dur: 1.0, a0: a, a1: a }, `loom:${k}`, 4);
        for (const e of this.open) if (e.type === 'loom' && e.i === i && e.j === j) e.a1 = Math.max(e.a1, a);
      });
    });
    for (const e of this.open) {
      e.ticks++;
      for (const c of CIRCUITS) e.sum[c.key] += tr.raw[e.i][c.key];
    }
    const done = this.open.filter((e) => t - e.t0 >= e.dur);
    this.open = this.open.filter((e) => t - e.t0 < e.dur);
    for (const e of done) {
      this.last.set(e.key, t);
      e.mean = Object.fromEntries(CIRCUITS.map((c) => [c.key, e.sum[c.key] / Math.max(1, e.ticks)]));
      e.d = Object.fromEntries(CIRCUITS.map((c) => [c.key, e.mean[c.key] - e.base[c.key]]));
      this.onEvent(e);
    }
  }

  describe(e) {
    const N = this.names, sgn = (v) => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(Math.abs(v) < 10 ? 1 : 0)} Hz`;
    const parts = (keys) => keys.map((k) => `${CIRCUITS.find((c) => c.key === k).short} ${sgn(e.d[k])}`).join(' · ');
    if (e.type === 'touch') {
      const what = e.female ? 'her 7,11-heptacosadiene' : '7-tricosene';
      return { head: `${N[e.i]} touched ${N[e.j]} with a foreleg (${what})`,
        body: `foreleg ppk23 neurons ${e.base.ppk23_fore.toFixed(0)} → ${e.mean.ppk23_fore.toFixed(0)} Hz · ${parts(['vAB3', 'PPN1', 'P1', 'pIP10', 'vPR6'])}` };
    }
    const deg = (a) => (a >= 179 ? 'fills the view' : `${a.toFixed(0)}°`);
    return { head: `${N[e.j]} loomed in ${N[e.i]}’s view (${deg(e.a0)} → ${deg(e.a1)})`,
      body: parts(['LC4', 'LPLC2', 'GF', 'DNa02_L', 'DNa02_R']) };
  }
}

// ---------------------------------------------------------------- preset experiments
export const PRESETS = {
  female: { title: 'Male meets female', partner: 'female', blurb: 'A virgin female is carried up to the male and held against his forelegs.' },
  bee: { title: 'Male meets bee', partner: 'bee', blurb: 'A honeybee, five times his length, is carried up to him: a big looming body, then contact.' },
  male: { title: 'Male meets male', partner: 'male2', blurb: 'The control: a second male, same procedure.' },
};
export const PHASES = { baseline: [2, 5], approach: [5, 6.25], contact: [6.25, 12.25], free: [12.25, 15] };
export const EXP_END = 15;
const SUBJECT = [-25, -8];          // where the male is held (mm), facing +x
const START_GAP = 40;               // mm between the bodies before the approach
const BIN = 0.25;                   // s, bins for the noise estimate

/** One preset run: the male (brain 0) is held still like a fly on a ball; the partner (brain 1) is held 40 mm in
 *  front of him, carried broadside up to his forelegs during "approach", held there for "contact", then both go free. */
export class Experiment {
  constructor(kind, sim, world, tracker) {
    this.kind = kind; this.sim = sim; this.world = world; this.tracker = tracker;
    this.bins = {};               // phase -> [{ key: Hz }] per 250 ms bin, subject only
    this.acc = null; this.done = false;
    const m = sim.flies[0].body;
    [m.x, m.y] = SUBJECT; m.heading = 0;
    const me = world.creatures[0], p = world.creatures[1];
    this.dFinal = me.half + p.rc + 0.05;        // partner's flank just inside the male's foreleg tips
    this._place(START_GAP);
    // eye facets that look forward and low, where the partner appears (a check that the looming reaches the eye)
    const dir = sim.sensesOf(0).photoDir;
    this.front = [];
    for (let k = 0; k < dir.length / 2; k++) if (Math.abs(dir[k * 2]) < Math.PI / 3 && dir[k * 2 + 1] < 0.7) this.front.push(k);
  }

  phase(t = this.sim.time) {
    for (const [k, [a, b]] of Object.entries(PHASES)) if (t >= a && t < b) return k;
    return t < PHASES.baseline[0] ? 'settle' : 'after';
  }

  _place(gap) {
    const m = this.sim.flies[0].body, p = this.sim.flies[1].body;
    p.x = m.x + Math.cos(m.heading) * (this.dFinal + gap);
    p.y = m.y + Math.sin(m.heading) * (this.dFinal + gap);
    p.heading = m.heading + Math.PI / 2; p.speed = 0; p.turnRate = 0;
  }

  /** Called after every tick (sim.onTick). */
  step() {
    const sim = this.sim, t = sim.time, ph = this.phase(t);
    const [male, partner] = sim.flies, held = t < PHASES.free[0];
    male.alive = partner.alive = !held;
    if (held) {
      const m = male.body; [m.x, m.y] = SUBJECT; m.heading = 0; m.speed = 0; m.turnRate = 0;
      const [a0, a1] = PHASES.approach;
      this._place(t < a0 ? START_GAP : t < a1 ? START_GAP * (1 - (t - a0) / (a1 - a0)) : 0);
    }
    if (this.done) return;
    // bin the subject's raw rates (plus its motor drive) by phase
    if (!this.acc || this.acc.ph !== ph || t - this.acc.t0 >= BIN - 1e-6) {
      if (this.acc && this.acc.n) (this.bins[this.acc.ph] ||= []).push(Object.fromEntries(Object.entries(this.acc.s).map(([k, v]) => [k, v / this.acc.n])));
      this.acc = { ph, t0: t, n: 0, s: {} };
    }
    const r = this.tracker.raw[0], mo = male.motor.rates;
    const light = sim.sensesOf(0).light;
    let eye = 0;
    for (const k of this.front) eye += light[k];
    const row = { ...r, legDrive: (mo.legs_L + mo.legs_R) / 2, eyeFront: eye / Math.max(1, this.front.length) };
    for (const [k, v] of Object.entries(row)) this.acc.s[k] = (this.acc.s[k] || 0) + v;
    this.acc.n++;
    if (t >= EXP_END) { this.done = true; this.result = this.summary(); }
  }

  /** Mean per phase, and a z score of each phase against the baseline bins. */
  summary() {
    const keys = [...CIRCUITS.map((c) => c.key), 'legDrive', 'eyeFront'];
    const stat = (bins, k) => {
      const v = (bins || []).map((b) => b[k]), n = v.length || 1, m = v.reduce((a, b) => a + b, 0) / n;
      const sd = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, n - 1));
      return { m, sd, n };
    };
    const out = { kind: this.kind, at: Date.now(), circuits: {} };
    for (const k of keys) {
      const b = stat(this.bins.baseline, k), o = { base: b.m };
      for (const ph of ['approach', 'contact']) {
        const w = stat(this.bins[ph], k), se = Math.sqrt(b.sd ** 2 / b.n + w.sd ** 2 / w.n) || 1e-9;
        o[ph] = w.m; o[`d_${ph}`] = w.m - b.m; o[`z_${ph}`] = (w.m - b.m) / se;
      }
      out.circuits[k] = o;
    }
    return out;
  }
}

// results are kept per variant: 'vab3+' (vAB3 excites, default) or 'model' (dataset signs as they are)
const STORE = (v) => `flybrain.creatures.experiments.${v}`;
export function loadResults(v) { try { return JSON.parse(localStorage.getItem(STORE(v))) || {}; } catch { return {}; } }
export function saveResult(r, v) { const all = loadResults(v); all[r.kind] = r; try { localStorage.setItem(STORE(v), JSON.stringify(all)); } catch { /* private mode */ } return all; }
