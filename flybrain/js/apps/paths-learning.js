// "Find a path" learning mode: scented paths, dopamine as reward / punishment, the mushroom-body fix
// and per-fly plastic KC->MBON synapses (js/brain/plasticity.js). Nothing here steers a fly or
// scores its choices: the only thing the page adds is dopamine-neuron firing after a fall or a success.
import { GPUBrain } from '../brain/engine.js';
import { loadLearning } from '../brain/plasticity.js';
import { Simulation } from '../fly/sim.js';
import { PathWorld, START, goalXForGap, straightPath } from '../fly/pathworld.js';

// Model scents: glomerulus sets (both antennae). Disjoint from each other and from the banana's
// DM1/DM2/DM4, and from channels with known innate valence (DA2 geosmin, DA1 cVA, V CO2).
// Simplified: real odorants excite these receptors among others; these are not measured odor profiles.
export const SCENTS = {
  A: { name: 'green-leaf scent', glomeruli: ['DL5', 'VC3', 'DM6', 'VA3'], receptors: 'Or7a, Or35a, Or67a, Or67b', color: 'smell' },
  B: { name: 'aromatic scent', glomeruli: ['DL1', 'DA4l', 'VA5', 'VM3', 'DC2'], receptors: 'Or10a, Or43a, Or49b, Or9a, Or13a', color: 'wind' },
};
export const SCENT_PEAK = 0.5;          // glomerulus activation on the path (ORNs ~100 Hz)
export const SCENT_FALLOFF = 2;         // mm: smell fades this fast beyond the path's edge
export const PUNISH = { hz: 50, s: 1 }; // PPL1 dopamine neurons after a fall (stands in for electric shock)
export const REWARD = { hz: 30, s: 1 }; // PAM dopamine neurons at the goal (stands in for sugar)
export const MB_VARIANT = { alFix: true, kcThresholds: true };
// Output boost (model assumption, tests only): MBON -> rest-of-brain synapses x gain, GPUBrain variant.mbonGain.
// Not offered on the page: no gain from 1 to 64 made driving avoidance vs attraction MBONs give the published sign
// (Aso et al. 2014) in tests/mbon_valence.html (LEARNING.md section 9).

function segDist(px, py, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / L)) : 0;
  return Math.hypot(a[0] + t * dx - px, a[1] + t * dy - py);
}

/** PathWorld whose drawn paths can carry scents (A, B, A, ... in drawing order). The start slide,
 *  the goal slide and the void have no scent of their own. */
export class ScentedPathWorld extends PathWorld {
  constructor(chemistry) { super(chemistry); this.scented = false; this.rewardedScent = null; }
  scentOf(path) { return path.scent || (this.paths.indexOf(path) % 2 === 0 ? 'A' : 'B'); }
  /** Replace all paths: [{ pts, width, scent? }]. rewardedScent: the scent of the branch that leads to the goal (fork). */
  setLayout(paths, rewardedScent = null) {
    this.paths = [];
    for (const p of paths) { const q = this.addPath(p.pts, p.width); if (p.scent) { q.scent = p.scent; q.label = p.scent; } }
    this.rewardedScent = rewardedScent;
    this.rebuild();
  }
  extraOdorAt(x, y) {
    if (!this.scented || this.onStart(x, y)) return null;
    const level = { A: 0, B: 0 };
    for (const p of this.paths) {
      let d = Infinity;
      for (let i = 0; i + 1 < p.pts.length; i++) d = Math.min(d, segDist(x, y, p.pts[i], p.pts[i + 1]));
      if (p.pts.length === 1) d = Math.hypot(x - p.pts[0][0], y - p.pts[0][1]);
      const a = SCENT_PEAK * Math.exp(-Math.max(0, d - p.width / 2) / SCENT_FALLOFF);
      const k = this.scentOf(p);
      level[k] = Math.max(level[k], a);
    }
    const out = {};
    for (const k of ['A', 'B']) if (level[k] > 0.005) for (const g of SCENTS[k].glomeruli) out[g] = level[k];
    return Object.keys(out).length ? out : null;
  }
}

/** A Simulation whose brains have the MB fix and plastic KC->MBON synapses. learners[i] = false
 *  freezes fly i's synapses (control fly: same scents, same dopamine, no plasticity). */
export async function createLearningSim(data, world, { flies, seed, senses, pipeline = false, learners, mbonGain = 1 }) {
  await loadLearning(data);
  const variant = mbonGain !== 1 ? { ...MB_VARIANT, mbonGain } : MB_VARIANT;
  const brain = await GPUBrain.create(data, { instances: flies, seed, variant, plasticity: { enabled: learners } });
  const sim = new Simulation(data, world, brain, flies, senses);
  sim.pipeline = pipeline;
  sim.learners = learners;
  return sim;
}

/** Dopamine after each attempt and the learning record. Call update(sim) every tick. */
export class Reinforcer {
  constructor() { this.records = []; this.pulses = []; this.punish = true; this.reward = true; }
  reset() { this.records = []; }

  /** From Trials.onRecord: rec = { outcome, t, fly }, fly.trial.onPath = seconds per path label. */
  record(sim, rec, fly, world) {
    let path = null, most = 0;
    for (const [k, v] of Object.entries(fly.trial?.onPath || {})) if (v > most) { most = v; path = k; }
    const p = world.paths.find((q) => q.label === path);
    const scent = p ? world.scentOf(p) : null;
    const learner = sim.learners ? !!sim.learners[fly.index] : true;
    const rewarded = scent && world.rewardedScent ? scent === world.rewardedScent : null;
    this.records.push({ n: this.records.length + 1, outcome: rec.outcome, t: rec.t, fly: fly.index, path, scent, learner, rewarded });
    const P = sim.brain.plastic;
    if (!P) return;
    if (rec.outcome === 'fall' && this.punish) this._pulse(sim, fly.index, 'punishment', PUNISH);
    if (rec.outcome === 'goal' && this.reward) this._pulse(sim, fly.index, 'reward', REWARD);
  }

  _pulse(sim, i, valence, { hz, s }) {
    sim.brain.plastic.setDan(i, valence, hz);
    this.pulses.push({ sim, i, valence, until: sim.time + s });
  }

  update(sim) {
    this.pulses = this.pulses.filter((p) => {
      if (p.sim !== sim || sim.time < p.until) return true;
      sim.brain.plastic.setDan(p.i, p.valence, 0);
      return false;
    });
  }

  /** Active dopamine pulse of a fly, for the panel ('punishment' / 'reward' / null). */
  active(sim, i) { return this.pulses.find((p) => p.sim === sim && p.i === i)?.valence || null; }

  /** Blocks of `size` attempts: success rate and share of path-A choices, for learners and controls. */
  blocks(size = 5) {
    const out = { learner: [], control: [] };
    for (const g of ['learner', 'control']) {
      const R = this.records.filter((r) => r.learner === (g === 'learner'));
      for (let k = 0; k + size <= R.length; k += size) {
        const b = R.slice(k, k + size), chose = b.filter((r) => r.scent);
        out[g].push({ success: b.filter((r) => r.outcome === 'goal').length / size,
                      choiceA: chose.length ? chose.filter((r) => r.scent === 'A').length / chose.length : null,
                      choiceR: chose.some((r) => r.rewarded != null) ? chose.filter((r) => r.rewarded).length / chose.length : null,
                      falls: { A: b.filter((r) => r.outcome === 'fall' && r.scent === 'A').length, B: b.filter((r) => r.outcome === 'fall' && r.scent === 'B').length } });
      }
    }
    return out;
  }
}

/** Compartment label from the connectome instance name, e.g. "y1ped" -> "γ1ped", "B'2a" -> "β′2a". */
export function compLabel(c) {
  return (c || '?').replace(/y/g, 'γ').replace(/B/g, 'β').replace(/a(?=['\d])/g, 'α').replace(/'/g, '′');
}

/** Two-path test layout: path A narrow and wavy (falls are likely), path B wide and straight. */
export function twoPathLayout() {
  const x0 = START.x + START.w / 2 - 4, x1 = 55 - 34 / 2 + 4;
  const A = [], B = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40, x = x0 + u * (x1 - x0);
    A.push([x, 6 + 9 * Math.sin(u * Math.PI * 3) * Math.sin(u * Math.PI)]);
    B.push([x, -7 - 3 * Math.sin(u * Math.PI)]);
  }
  return [{ pts: A, width: 4 }, { pts: B, width: 9 }];
}

/** Training layout (easy on purpose, so a random-walking fly reaches the goal often enough for the
 *  reward to happen): the goal slide moves close to the start and one short, wide, straight path joins them.
 *  Gap and width were chosen from measured goal rates before learning (tests/train_layout.html, LEARNING.md). */
export const TRAIN = { gap: 3, width: 24 };   // 22.9 % goals before learning (gap 3-30 mm × width 12-24 mm measured)
export function trainingLayout(world, { gap = TRAIN.gap, width = TRAIN.width } = {}) {
  world.setGoalX(goalXForGap(gap));
  return [{ pts: straightPath(world, 0), width }];
}

/** Fork layout. The choice is made at the start slide: a short bridge leaves its top edge and another its bottom
 *  edge, each with its own scent. One bridge lands on the goal slide (reward), the other ends over the void (fall,
 *  punishment). arrangement 0-3 counterbalances the rewarded side (bit 0: 0 top, 1 bottom) and the rewarded scent
 *  (bit 1: 0 A, 1 B). Bridge width and gap were chosen from measured choice and goal rates (LEARNING.md section 9). */
export const FORK = { width: 30, gap: 3 };
export function forkLayout(world, arrangement = 0, { width = FORK.width, gap = FORK.gap } = {}) {
  const s = world.start, edge = s.y + s.h / 2, x = s.x;
  const goalTop = (arrangement & 1) === 0, goodScent = (arrangement & 2) ? 'B' : 'A', badScent = goodScent === 'A' ? 'B' : 'A';
  const sg = goalTop ? 1 : -1, gh = world.goal.h;
  world.setGoal(x, sg * (edge + gap + gh / 2));
  // bridge centre line from 4 mm inside the start slide to 4 mm onto the goal slide (round caps add width/2)
  const bridge = (sign) => [[x, sign * (edge - 4)], [x, sign * (edge + gap + 4)]];
  const good = { pts: bridge(sg), width, scent: goodScent }, bad = { pts: bridge(-sg), width, scent: badScent };
  return { paths: goalTop ? [good, bad] : [bad, good], rewardedScent: goodScent,
           label: `goal above the ${goalTop ? 'top' : 'bottom'} edge, rewarded scent ${goodScent}` };
}
