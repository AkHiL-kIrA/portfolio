// Phone world (Brain feed page): a fly sits in a chair in a quiet room and holds a phone in front of its face.
// The world only decides what reaches the senses: the eyes see the phone screen (the current video frame) at its
// real angular size in the frontal field, and the room everywhere else. No smell, taste, wind or wall contact.
// The chair holds the body still (walking commands move nothing). Nothing here reads the brain except the swipe
// readout below, which is the page's one hand-made motor mapping.
//
// Several flies can share the world: fly i sits at x = i * SPACING, each with its own phone and feed.
// A phone can be switched off (screen dark): that is the page's control condition.

export const SPACING = 200;                  // mm between chairs, so flies never see each other's phone

/** Phone geometry in the head frame (mm, degrees). The fly is 2.5 mm long; it holds the phone with its forelegs. */
export const PHONE = {
  distance: 0.85,          // eye to screen centre
  elevation: -18,          // screen centre below the horizon (it looks slightly down at the phone)
  width: 0.51, height: 0.905, // screen size (9:16), about 33 x 56 degrees of the frontal field
  bezel: 0.04,             // dark frame around the screen
  gain: 0.9,               // screen white in the same light units as the room (a lit wall ~0.15)
};
PHONE.angW = 2 * Math.atan(PHONE.width / 2 / PHONE.distance) * 180 / Math.PI;
PHONE.angH = 2 * Math.atan(PHONE.height / 2 / PHONE.distance) * 180 / Math.PI;

// room light (red, green, blue, UV), same units as the other worlds: warm walls, a pale ceiling, a dark floor
const WALL = [0.16, 0.15, 0.13, 0.03], CEIL = [0.34, 0.33, 0.30, 0.05], FLOOR = [0.07, 0.055, 0.04, 0.01];
const BEZEL = [0.015, 0.015, 0.018, 0.0], OFF = [0.02, 0.022, 0.026, 0.0];

const srgbToLin = new Float32Array(256).map((_, v) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });

export class Phone {
  constructor(eyeW, eyeH, fps) {
    this.W = eyeW; this.H = eyeH; this.fps = fps;
    this.on = true;
    this.frames = null;          // Uint8Array rgb24 frames of the current clip
    this.nFrames = 0;
    this.t = 0;                  // seconds into the current clip
    this.duration = 0;
    this._k = -1;
    this.lin = new Float32Array(eyeW * eyeH * 3);       // current frame, linear light, slightly blurred
    this.tmp = new Float32Array(eyeW * eyeH * 3);
  }

  load(frames, duration) { this.frames = frames; this.nFrames = frames ? frames.length / (this.W * this.H * 3) : 0; this.t = 0; this.duration = duration; this._k = -1; }

  /** Linear-light frame for the current time (3x3 box blur ~ one ommatidium's acceptance angle at this distance). */
  frame() {
    if (!this.frames || !this.nFrames) return null;
    const k = Math.min(this.nFrames - 1, Math.floor(this.t * this.fps));
    if (k === this._k) return this.lin;
    this._k = k;
    const { W, H } = this, n = W * H * 3, src = this.frames, off = k * n, tmp = this.tmp, out = this.lin;
    for (let i = 0; i < n; i++) tmp[i] = srgbToLin[src[off + i]];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) {
      let s = 0, m = 0;
      for (let dy = -1; dy <= 1; dy++) { const yy = y + dy; if (yy < 0 || yy >= H) continue;
        for (let dx = -1; dx <= 1; dx++) { const xx = x + dx; if (xx < 0 || xx >= W) continue; s += tmp[(yy * W + xx) * 3 + c]; m++; } }
      out[(y * W + x) * 3 + c] = s / m;
    }
    return out;
  }
}

export class PhoneWorld {
  constructor(chemistry, { flies = 1, eye = { w: 18, h: 32, fps: 25 } } = {}) {
    this.nChem = chemistry.chemicals.length;
    this._odor = new Float32Array(this.nChem);
    this.wind = { speed: 0, angle: 0 };
    this.phones = Array.from({ length: flies }, () => new Phone(eye.w, eye.h, eye.fps));
    this.time = 0;
  }

  odorAt() { return this._odor; }
  tasteAt() { return null; }
  wallContact() { return 0; }
  groundHeight() { return 0; }
  seat(i) { return [i * SPACING, 0]; }

  /** The chair: every fly stays in its seat, facing its phone (+y). Phones play on. */
  step(dt, sim) {
    this.time += dt;
    sim.flies.forEach((f, i) => {
      const b = f.body;
      [b.x, b.y] = this.seat(i); b.heading = Math.PI / 2; b.speed = 0; b.turnRate = 0;
    });
    for (const p of this.phones) p.t += dt;
  }

  /** Vision. Which fly is looking follows from the eye position (each sits in its own seat). */
  render(origin, dirs, out) {
    const [ox, oy, oz] = origin, n = dirs.length / 3;
    const p = this.phones[Math.max(0, Math.min(this.phones.length - 1, Math.round(ox / SPACING)))];
    const img = p.on ? p.frame() : null, W = p.W, H = p.H;
    const e = PHONE.elevation * Math.PI / 180, ce = Math.cos(e), se = Math.sin(e);
    // forward f = (0, ce, se), screen right u = (1, 0, 0) (the fly's right), screen up = (0, -se, ce)
    const cx = ox, cy = oy + PHONE.distance * ce, cz = oz + PHONE.distance * se;
    const hw = PHONE.width / 2, hh = PHONE.height / 2, bw = hw + PHONE.bezel, bh = hh + PHONE.bezel, g = PHONE.gain;
    for (let i = 0; i < n; i++) {
      const dx = dirs[i * 3], dy = dirs[i * 3 + 1], dz = dirs[i * 3 + 2], o = i * 4;
      const df = dy * ce + dz * se;
      if (df > 1e-4) {
        const t = PHONE.distance / df;                          // plane through the screen centre, normal f
        const px = ox + t * dx - cx, py = oy + t * dy - cy, pz = oz + t * dz - cz;
        const u = px, v = -py * se + pz * ce;
        if (Math.abs(u) < bw && Math.abs(v) < bh) {
          if (Math.abs(u) < hw && Math.abs(v) < hh) {
            if (!img) { out[o] = OFF[0]; out[o + 1] = OFF[1]; out[o + 2] = OFF[2]; out[o + 3] = OFF[3]; continue; }
            // bilinear sample, image x left->right = fly's left->right, y top->bottom
            const fx = Math.min(W - 1.001, Math.max(0, (u / PHONE.width + 0.5) * W - 0.5));
            const fy = Math.min(H - 1.001, Math.max(0, (0.5 - v / PHONE.height) * H - 0.5));
            const x0 = fx | 0, y0 = fy | 0, ax = fx - x0, ay = fy - y0;
            const k00 = (y0 * W + x0) * 3, k10 = k00 + 3, k01 = k00 + W * 3, k11 = k01 + 3;
            for (let c = 0; c < 3; c++) {
              const a = img[k00 + c] + (img[k10 + c] - img[k00 + c]) * ax, b = img[k01 + c] + (img[k11 + c] - img[k01 + c]) * ax;
              out[o + c] = g * (a + (b - a) * ay);
            }
            out[o + 3] = 0;                                     // screens give off no UV
            continue;
          }
          out[o] = BEZEL[0]; out[o + 1] = BEZEL[1]; out[o + 2] = BEZEL[2]; out[o + 3] = BEZEL[3];
          continue;
        }
      }
      const L = dz < -0.25 ? FLOOR : dz > 0.55 ? CEIL : WALL;
      const shade = dz < -0.25 ? 1 : dz > 0.55 ? 0.8 + 0.2 * dz : 0.85 + 0.25 * Math.max(0, dz);
      out[o] = L[0] * shade; out[o + 1] = L[1] * shade; out[o + 2] = L[2] * shade; out[o + 3] = L[3] * shade;
    }
  }
}

/** THE HAND-MADE SWIPE MAPPING (the only place the page turns brain output into a choice).
 *  Signal: firing rate of the right foreleg's motor neurons (group fl_R, 67 cells; Hz per cell, smoothed 0.2 s by
 *  Motor), minus its own slow baseline (20 s), exactly like the body controller treats MDN for backing up.
 *  A swipe happens when that excess stays above THRESHOLD_HZ for HOLD_S. It re-arms when the excess falls back below
 *  the threshold. The clip, its pixels and its properties are never read here. */
export const SWIPE = { group: 'fl_R', THRESHOLD_HZ: 1.6, HOLD_S: 0.1, BASELINE_TAU_S: 20, WARMUP_S: 3 };

export class SwipeReadout {
  constructor(k = {}) { this.k = { ...SWIPE, ...k }; this.base = null; this.above = 0; this.armed = true; this.t = 0; this.excess = 0; }
  /** fly.motor after its update for this tick. Returns true on the tick a swipe fires. */
  update(motor, dt) {
    const K = this.k, r = motor.rates[K.group] || 0;
    this.t += dt;
    if (this.base == null) this.base = r;
    const tau = this.t < K.WARMUP_S ? 0.3 : K.BASELINE_TAU_S;
    this.base += (1 - Math.exp(-dt / tau)) * (r - this.base);
    this.excess = r - this.base;
    if (this.t < K.WARMUP_S) return false;
    if (this.excess > K.THRESHOLD_HZ) {
      this.above += dt;
      if (this.armed && this.above >= K.HOLD_S) { this.armed = false; return true; }
    } else { this.above = 0; this.armed = true; }
    return false;
  }
}

/** Clip list + eye frames (assets/feed/clips.json, eye/NN.bin.gz). */
export async function loadClips(base, onProgress = () => {}) {
  const meta = await (await fetch(`${base}/clips.json`)).json();
  let done = 0;
  await Promise.all(meta.clips.map(async (c) => {
    const res = await fetch(`${base}/eye/${c.id}.bin.gz`);
    if (!res.ok) throw new Error(`eye frames ${c.id}: ${res.status}`);
    c.eyeFrames = new Uint8Array(await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    c.video = `${base}/clips/${c.id}.mp4`;
    onProgress(++done / meta.clips.length);
  }));
  return meta;
}

/** Seeded shuffle order: every lap plays every clip once, in a new order. Same sequence for every fly. */
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export class Playlist {
  constructor(n, seed = 1) { this.n = n; this.rand = mulberry(seed); this.seq = []; }
  at(k) {
    while (this.seq.length <= k) {
      const lap = [...Array(this.n).keys()];
      for (let i = lap.length - 1; i > 0; i--) { const j = Math.floor(this.rand() * (i + 1)); [lap[i], lap[j]] = [lap[j], lap[i]]; }
      if (this.seq.length && lap[0] === this.seq[this.seq.length - 1]) [lap[0], lap[1]] = [lap[1], lap[0]];
      this.seq.push(...lap);
    }
    return this.seq[k];
  }
}

/** The feed for every fly: plays clips on each fly's phone, asks the swipe readout after every tick, logs watch time.
 *  Call tick(sim, dt) from sim.onTick. A clip ends when the fly swipes, or when it has played to the end
 *  ("watched fully"). The next clip starts at once. */
export class ReelSession {
  constructor(world, clips, { seed = 1, swipe = {}, onEnd = null } = {}) {
    this.world = world; this.clips = clips; this.onEnd = onEnd;
    this.playlist = new Playlist(clips.length, seed);
    this.feeds = world.phones.map((p) => ({ k: -1, clip: null, readout: new SwipeReadout(swipe), log: [] }));
    this.feeds.forEach((_, i) => this.next(i));
  }
  next(i) {
    const f = this.feeds[i];
    f.k++; f.clip = this.clips[this.playlist.at(f.k)];
    this.world.phones[i].load(f.clip.eyeFrames, f.clip.duration);
  }
  tick(sim, dt) {
    sim.flies.forEach((fly, i) => {
      const f = this.feeds[i], p = this.world.phones[i];
      const swiped = f.readout.update(fly.motor, dt);
      if (!swiped && p.t < f.clip.duration) return;
      const watched = Math.min(p.t, f.clip.duration), entry = {
        fly: i, n: f.k, id: f.clip.id, category: f.clip.category, watched, duration: f.clip.duration,
        frac: watched / f.clip.duration, full: !swiped, at: sim.time, screen: p.on,
      };
      f.log.push(entry);
      this.next(i);
      this.onEnd?.(entry);
    });
  }
}
