// Closed loop for one or more flies sharing a GPU brain (one brain instance per fly):
// world -> senses -> whole-CNS connectome -> motor neurons -> body -> world.
// Nothing here decides what a fly does.

import { GPUBrain } from '../brain/engine.js';
import { Senses } from './senses.js';
import { Motor, FlyBody, READOUT } from './motor.js';

export const TICK_S = 0.01;

/** Internal state that changes how strongly senses respond. Only effects measured in flies:
 *  starvation raises sugar-receptor and food-odor sensitivity and lowers bitter sensitivity
 *  (Inagaki et al. 2014 Neuron 84:806; Root et al. 2011 Cell 145:133); feeding sates. */
export class Hunger {
  constructor(level = 0.5) { this.level = level; this.risePerS = 1 / 600; this.satePerS = 0.08; this.eatenS = 0; }
  update(dt, feeding, sugar) {
    this.level = Math.min(1, this.level + this.risePerS * dt);
    if (feeding) { this.level = Math.max(0, this.level - this.satePerS * sugar * dt); this.eatenS += dt; }
  }
  gains() {
    const h = this.level;
    return { sugar: 0.6 + 0.8 * h, water: 1, bitter: 1.2 - 0.6 * h, smell: 0.7 + 0.6 * h };
  }
}

/** A string tied to the fly: the body cannot go further than `length` from the anchor. */
export class Leash {
  constructor(x, y, length = 25) { this.x = x; this.y = y; this.length = length; this.tension = 0; }
  constrain(x, y) {
    const dx = x - this.x, dy = y - this.y, d = Math.hypot(dx, dy);
    this.tension = Math.max(0, d - this.length);
    if (d <= this.length) return [x, y];
    return [this.x + dx / d * this.length, this.y + dy / d * this.length];
  }
}

export class Fly {
  constructor(sim, index, { body, size = 1, hunger = null, leash = null, motorGains = {}, label = 'fly' } = {}) {
    this.sim = sim; this.index = index; this.label = label;
    this.body = body || new FlyBody(0, -35, 90, size);
    this.motor = new Motor(sim.data.meta.groups.motor, motorGains);
    this.hunger = hunger; this.leash = leash;
    this.counts = null;
    this.regionRates = {};
    this.fed = 0;
    this.alive = true;
  }
}

export class Simulation {
  /** data: loadBrain() result; world: a scene (see senses.js); flies: number of brains.
   *  pipeline: faster mode, see `pipeline` below (default off). */
  static async create(data, world, { flies = 1, seed = 1, senses = {}, pipeline = false } = {}) {
    const brain = await GPUBrain.create(data, { instances: flies, seed });
    const sim = new Simulation(data, world, brain, flies, senses);
    sim.pipeline = pipeline;
    return sim;
  }

  constructor(data, world, brain, n, sensesOpts) {
    this.data = data; this.world = world; this.brain = brain;
    this.senses = new Senses(data, brain, sensesOpts);
    brain.setDriven(this.senses.driven);
    const g = data.meta.groups, groups = {};
    for (const k of READOUT) groups[k] = g.motor[k];
    for (const [k, v] of Object.entries(g.regions)) groups[`region:${k}`] = v;
    brain.setGroups(groups);
    this.regionSizes = Object.fromEntries(Object.entries(g.regions).map(([k, v]) => [k, v.length]));
    this.flies = Array.from({ length: n }, (_, i) => new Fly(this, i));
    this._sensors = this.flies.map(() => new Senses(data, { setBias() {} }, sensesOpts));   // per-fly adaptation state
    // completed eye (senses option completeEye, default on; model assumption, see lamina.js). Switch with
    // sim.lamina.enabled = true / false. null with an older data export.
    this.lamina = this.senses.lamina;
    this._sensors.forEach((s, i) => s.attachLamina(this.lamina, i));
    this.time = 0;
    this.running = true;
    this.speed = 1;                 // sim seconds per wall second (capped by what the GPU can do)
    this.wallRatio = 0;
    this.onTick = null;
    // Faster mode (default off): the GPU runs brain tick k while the CPU moves the bodies with the
    // motor output of tick k-1 and computes the next senses, so GPU and CPU work overlap. Costs one
    // extra tick (10 ms) of sensorimotor delay, which changes behaviour slightly: results are not
    // identical to the default mode. Can be switched at any tick.
    this.pipeline = false;
    this._pending = null;
    // wall-clock milliseconds per tick (moving averages): senses (CPU), wait for the brain
    // (GPU + read-back, minus overlap), motor+world (CPU), whole tick
    this.stats = { senseMs: 0, brainWaitMs: 0, motorMs: 0, tickMs: 0, ticks: 0 };
  }

  /** The Senses object of one fly (its eye view, last sensed values). */
  sensesOf(i) { return this._sensors[i]; }

  /** One closed-loop tick for every fly: advances sim time by TICK_S. (In pipeline mode the very
   *  first call only starts the brain and does not advance time.) */
  async tick() {
    const w = this.world, t0 = performance.now();
    if (this._pending && !this.pipeline) {             // pipeline switched off: apply the tick in flight
      const counts = await this._pending; this._pending = null;
      const t1 = performance.now();
      this._act(counts);
      return this._stat(t0, t0, t1);
    }
    this.flies.forEach((f, i) => {
      const s = this._sensors[i];
      s.silenced = this.senses.silenced;
      if (f.hunger) s.gain = f.hunger.gains();
      s.sense(w, f.body, this.brain.rates(i), TICK_S);
      f.sensed = s.last;
    });
    const tSense = performance.now();
    this.lamina?.flush();
    const next = this.brain.submit(TICK_S * 1000);
    let counts;
    if (this.pipeline) {
      const prev = this._pending; this._pending = next;
      if (!prev) return this._stat(t0, tSense, performance.now());
      counts = await prev;
    } else counts = await next;
    const tBrain = performance.now();
    this._act(counts);
    this._stat(t0, tSense, tBrain);
  }

  /** Motor neurons -> bodies, feeding, hunger, region rates; then the world and the clock. */
  _act(counts) {
    const w = this.world;
    const a = 1 - Math.exp(-TICK_S / 0.2);
    this.flies.forEach((f, i) => {
      const c = counts[i];
      f.counts = c;
      f.motor.update(c, TICK_S);
      const [speed, turn, prob] = f.motor.commands();
      const constrain = (x, y) => {
        let p = w.clamp ? w.clamp(x, y) : [x, y];
        if (f.leash) p = f.leash.constrain(p[0], p[1]);
        return p;
      };
      if (f.alive) f.body.step(TICK_S, speed, turn, prob, constrain);
      f.body.z = w.groundHeight ? w.groundHeight(f.body.x, f.body.y) : 0;
      const food = f.sensed?.taste && f.sensed.touching ? w.tasteAt(...f.body.point(f.body.labellumForward, 0)) : null;
      const feeding = !!food && prob > 0.5;
      if (feeding) { f.fed += TICK_S; if (food.fruit) food.fruit.eaten += TICK_S; }
      if (f.hunger) f.hunger.update(TICK_S, feeding, food ? food.sugar : 0);
      f.feeding = feeding;
      for (const [k, n] of Object.entries(this.regionSizes)) {
        const hz = c[`region:${k}`] / Math.max(n, 1) / TICK_S;
        f.regionRates[k] = (f.regionRates[k] || 0) + a * (hz - (f.regionRates[k] || 0));
      }
    });
    w.step?.(TICK_S, this);
    this.time += TICK_S;
    this.onTick?.(this);
  }

  _stat(t0, tSense, tBrain) {
    const t3 = performance.now(), S = this.stats, k = S.ticks < 20 ? 1 / (S.ticks + 1) : 0.05;
    S.senseMs += k * (tSense - t0 - S.senseMs);
    S.brainWaitMs += k * (tBrain - tSense - S.brainWaitMs);
    S.motorMs += k * (t3 - tBrain - S.motorMs);
    S.tickMs += k * (t3 - t0 - S.tickMs);
    S.ticks++;
  }

  /** Run in the background, paced to `speed` x real time. */
  start() {
    if (this._loop) return;
    this._loop = true;
    let t0 = performance.now(), sim0 = this.time;
    const run = async () => {
      while (this._loop) {
        if (!this.running) { await new Promise((r) => setTimeout(r, 50)); t0 = performance.now(); sim0 = this.time; continue; }
        await this.tick();
        const elapsed = (performance.now() - t0) / 1000, sim = this.time - sim0;
        if (elapsed > 0.5) { this.wallRatio = sim / elapsed; t0 = performance.now(); sim0 = this.time; }
        const ahead = sim / this.speed - elapsed;
        if (ahead > 0.002) await new Promise((r) => setTimeout(r, ahead * 1000));
        else if (Math.random() < 0.05) await new Promise((r) => setTimeout(r, 0));    // let the page breathe
      }
    };
    run();
  }

  stop() { this._loop = false; }

  resetBrains() {
    this._pending = null;           // a tick in flight belongs to the old brain state: drop it
    this.brain.reset();
    for (const f of this.flies) { f.motor = new Motor(this.data.meta.groups.motor, f.motor.k); }
  }
}
