// Motor readout and body. Port of flybrain/embodied/motor.py and the body part of world.py.
// The body never looks at the world: it turns motor-neuron firing into movement.

export const MOTOR = {
  SPEED_MM_S_PER_HZ: 4.0,        // leg motor neuron rate -> walking speed
  BACKWARD_MM_S_PER_HZ: 2.0,     // MDN excess -> backward speed
  MDN_BACKING_THRESHOLD_HZ: 6.0,
  LEG_TURN_RAD_S_PER_HZ: 2.5,
  DNA_TURN_RAD_S_PER_HZ: 0.08,
  MN9_DEADZONE_HZ: 2.0,
  MN9_FULL_EXTENSION_HZ: 8.0,
  RATE_TAU_S: 0.2,
  BASELINE_TAU_S: 20.0,
  WARMUP_S: 2.0,
};

/** Groups the motor readout needs (from brain.json groups.motor). */
export const READOUT = ['legs_L', 'legs_R', 'DNa_L', 'DNa_R', 'MDN', 'P9', 'MN9', 'GF', 'fl_L', 'fl_R', 'ml_L', 'ml_R', 'hl_L', 'hl_R'];

export class Motor {
  constructor(groups, gains = {}) {
    this.k = { ...MOTOR, ...gains };
    this.sizes = {};
    for (const name of READOUT) this.sizes[name] = Math.max(groups[name].length, 1);
    this.rates = Object.fromEntries(READOUT.map((n) => [n, 0]));
    this.baseline = { turn_legs: 0, turn_dna: 0, MDN: 0, MN9: 0 };
    this.signals = { ...this.baseline };
    this.t = 0;
    this.state = {};
  }

  update(counts, dt) {
    const K = this.k, a = 1 - Math.exp(-dt / K.RATE_TAU_S);
    for (const n of READOUT) this.rates[n] += a * ((counts[n] || 0) / this.sizes[n] / dt - this.rates[n]);
    const r = this.rates;
    this.signals = { turn_legs: r.legs_R - r.legs_L, turn_dna: r.DNa_L - r.DNa_R, MDN: r.MDN, MN9: r.MN9 };
    const b = 1 - Math.exp(-dt / (this.t < K.WARMUP_S ? 0.3 : K.BASELINE_TAU_S));
    for (const [k, v] of Object.entries(this.signals)) this.baseline[k] += b * (v - this.baseline[k]);
    this.t += dt;
  }

  commands() {
    const K = this.k, r = this.rates, s = this.signals, base = this.baseline;
    const vigor = (r.legs_L + r.legs_R) / 2;
    const mdnExcess = s.MDN - base.MDN;
    const backing = mdnExcess > K.MDN_BACKING_THRESHOLD_HZ;
    let speed = backing ? -K.BACKWARD_MM_S_PER_HZ * mdnExcess : K.SPEED_MM_S_PER_HZ * vigor;
    let turn = K.LEG_TURN_RAD_S_PER_HZ * (s.turn_legs - base.turn_legs) + K.DNA_TURN_RAD_S_PER_HZ * (s.turn_dna - base.turn_dna);
    const proboscis = Math.min(1, Math.max(0, (s.MN9 - base.MN9 - K.MN9_DEADZONE_HZ) / (K.MN9_FULL_EXTENSION_HZ - K.MN9_DEADZONE_HZ)));
    if (this.t < K.WARMUP_S) { speed = 0; turn = 0; }       // body holds still while the brain settles
    this.state = { speed, turn, proboscis, vigor, mdnExcess, backing };
    return [Math.min(35, Math.max(-12, speed)), Math.min(8, Math.max(-8, turn)), proboscis];
  }
}

export class FlyBody {
  constructor(x = 0, y = -35, headingDeg = 90, size = 1) {
    this.x = x; this.y = y; this.z = 0; this.heading = headingDeg * Math.PI / 180;
    this.speed = 0; this.turnRate = 0; this.proboscis = 0;
    this.size = size;                                     // scales body geometry (1 = male fly, 2.5 mm)
    this.length = 2.5 * size;
    this.antennaForward = 1.2 * size; this.antennaSpread = 0.25 * size; this.labellumForward = 1.4 * size;
  }

  point(forward, left) {
    const c = Math.cos(this.heading), s = Math.sin(this.heading);
    return [this.x + forward * c - left * s, this.y + forward * s + left * c];
  }

  /** Move by the motor commands. `constrain(x, y)` returns the allowed position (walls, leash). */
  step(dt, speed, turn, proboscis, constrain) {
    this.speed = speed; this.turnRate = turn; this.proboscis = proboscis;
    this.heading = ((this.heading + turn * dt + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    let nx = this.x + speed * Math.cos(this.heading) * dt, ny = this.y + speed * Math.sin(this.heading) * dt;
    if (constrain) [nx, ny] = constrain(nx, ny);
    this.x = nx; this.y = ny;
  }
}
