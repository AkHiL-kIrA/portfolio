// Instrument panels shared by the experiments: senses, motor neurons, brain regions,
// live whole-CNS spikes, and what the fly sees.
import { THREE } from './stage.js';
import { colors, rgba } from './theme.js';

const $ = (sel, root = document) => root.querySelector(sel);

export function panel(parent, title, channel = 'var(--soma)') {
  const el = document.createElement('section');
  el.className = 'panel';
  el.style.setProperty('--ch', channel);
  el.innerHTML = `<h2>${title}</h2>`;
  parent.appendChild(el);
  return el;
}

/** A row with label, bar and value. Returns set(value, fraction, text?). */
export function readout(parent, label, channel) {
  const row = document.createElement('div');
  row.className = 'readout';
  if (channel) row.style.setProperty('--ch', channel);
  row.innerHTML = `<span class="label"></span><div class="bar"><i></i></div><span class="val num">0</span>`;
  $('.label', row).textContent = label;
  parent.appendChild(row);
  const bar = $('i', row), val = $('.val', row);
  return (value, frac, text) => {
    bar.style.width = `${Math.max(0, Math.min(1, frac)) * 100}%`;
    val.textContent = text ?? (Math.abs(value) >= 10 ? value.toFixed(0) : value.toFixed(1));
  };
}

const GLOM_NAMES = { DM1: 'DM1 esters', DM2: 'DM2 banana', DM4: 'DM4 ferment', DP1m: 'DP1m vinegar', DL5: 'DL5 green', VA1v: 'VA1v citrus', DA2: 'DA2 geosmin', DC3: 'DC3 decay' };

/** What one fly senses. */
export class SensesPanel {
  constructor(parent, glomeruli) {
    const smell = panel(parent, 'Smell: antenna glomeruli', 'var(--smell)');
    smell.insertAdjacentHTML('beforeend', '<div class="colhead"><span></span><span>left</span><span>right</span></div>');
    this.glom = glomeruli.map((g) => {
      const row = document.createElement('div');
      row.className = 'readout pair'; row.style.setProperty('--ch', 'var(--smell)');
      row.innerHTML = `<span class="label" title="${GLOM_NAMES[g] || g}">${g}</span><div class="bar"><i></i></div><div class="bar"><i></i></div>`;
      smell.appendChild(row);
      return row.querySelectorAll('i');
    });
    const taste = panel(parent, 'Taste: labellum', 'var(--taste)');
    this.taste = { sugar: readout(taste, 'sugar', 'var(--taste)'), water: readout(taste, 'water', 'var(--wind)'), bitter: readout(taste, 'bitter', 'var(--danger)') };
    this.tasting = document.createElement('p'); this.tasting.className = 'note'; taste.appendChild(this.tasting);
    const wind = panel(parent, 'Wind: Johnston’s organ', 'var(--wind)');
    this.wind = { L: readout(wind, 'left arista', 'var(--wind)'), R: readout(wind, 'right arista', 'var(--wind)') };
    const touch = panel(parent, 'Touch: bristles', 'var(--touch)');
    const T = { front_leg_L: 'front leg L', front_leg_R: 'front leg R', mid_leg_L: 'middle leg L', mid_leg_R: 'middle leg R', head_L: 'head L', head_R: 'head R' };
    this.touch = Object.fromEntries(Object.entries(T).map(([k, l]) => [k, readout(touch, l, 'var(--touch)')]));
    const eye = panel(parent, 'Vision: what the fly sees', 'var(--vision)');
    this.eye = new EyeView(eye);
  }

  update(fly, senses) {
    const s = fly.sensed;
    if (!s) return;
    this.glom.forEach((bars, i) => { bars[0].style.width = `${s.ornL[i] * 100}%`; bars[1].style.width = `${s.ornR[i] * 100}%`; });
    for (const k of ['sugar', 'water', 'bitter']) this.taste[k](s.taste[k], s.taste[k], s.taste[k].toFixed(2));
    this.tasting.textContent = s.touching ? `Tasting ${s.touching}` : 'Not touching food';
    for (const k of ['L', 'R']) this.wind[k](s.deflect[k], Math.abs(s.deflect[k]) / 300, s.deflect[k].toFixed(0));
    for (const [k, set] of Object.entries(this.touch)) set(s.touch[k], s.touch[k], s.touch[k].toFixed(2));
    this.eye.draw(senses.eyeView());
  }
}

const MOTOR_LABELS = { legs_L: 'legs left', legs_R: 'legs right', DNa_L: 'DNa01/02 L', DNa_R: 'DNa01/02 R', MDN: 'MDN backward', P9: 'DNp09 forward', MN9: 'MN9 proboscis', GF: 'giant fiber' };

/** What one fly does: behaviour state, commands, motor neurons, brain regions. */
export class MotorPanel {
  constructor(parent, { regions = true } = {}) {
    const beh = panel(parent, 'Behaviour', 'var(--motor)');
    this.state = document.createElement('div'); this.state.className = 'state'; beh.appendChild(this.state);
    const cmd = document.createElement('div'); cmd.style.marginTop = '8px'; beh.appendChild(cmd);
    this.speed = readout(cmd, 'speed mm/s', 'var(--motor)');
    this.turn = readout(cmd, 'turning °/s', 'var(--motor)');
    this.prob = readout(cmd, 'proboscis', 'var(--taste)');
    const hm = document.createElement('details'); hm.className = 'note';
    hm.innerHTML = '<summary>Body controller: hand-made</summary>The brain is the real wiring, but the step from motor-neuron spikes to walking speed, turning and proboscis is a simple mapping we wrote (leg motor neurons set speed, steering neurons DNa01/02 set turning, MDN backs up, MN9 extends the proboscis). Other embodied fly models do the same.';
    beh.appendChild(hm);
    const mn = panel(parent, 'Motor neurons (Hz)', 'var(--motor)');
    this.neurons = Object.fromEntries(Object.entries(MOTOR_LABELS).map(([k, l]) => [k, readout(mn, l, 'var(--motor)')]));
    if (regions) {
      const rg = panel(parent, 'Brain regions (mean Hz)', 'var(--soma)');
      this.regionEl = rg; this.regions = {};
    }
  }

  update(fly, time) {
    const m = fly.motor.state, b = fly.body;
    let label = 'walking', color = 'var(--touch)';
    if (time < 2) { label = 'brain settling'; color = 'var(--dim)'; }
    else if (!fly.alive) { label = 'fell'; color = 'var(--danger)'; }
    else if (m.backing) { label = 'backing up (MDN)'; color = 'var(--danger)'; }
    else if (fly.feeding) { label = 'feeding'; color = 'var(--taste)'; }
    else if (Math.abs(b.speed) < 1) { label = 'standing'; color = 'var(--dim)'; }
    this.state.textContent = label; this.state.style.setProperty('--st', color);
    this.speed(b.speed, Math.abs(b.speed) / 25, b.speed.toFixed(1));
    this.turn(b.turnRate, Math.abs(b.turnRate) / 4, (b.turnRate * 57.3).toFixed(0));
    this.prob(b.proboscis, b.proboscis, `${(b.proboscis * 100).toFixed(0)}%`);
    for (const [k, set] of Object.entries(this.neurons)) { const v = fly.motor.rates[k]; set(v, v / 20); }
    if (this.regions) for (const [k, v] of Object.entries(fly.regionRates)) {
      this.regions[k] ??= readout(this.regionEl, k, 'var(--soma)');
      this.regions[k](v, v / 8, v.toFixed(2));
    }
  }
}

/** Every R1-R6 photoreceptor drawn at its connectome-derived viewing direction. */
export class EyeView {
  constructor(parent) {
    this.canvas = document.createElement('canvas'); this.canvas.className = 'eye';
    parent.appendChild(this.canvas);
    const note = document.createElement('p'); note.className = 'note';
    note.textContent = 'Left eye on the left, front in the middle. Each dot is one photoreceptor.';
    parent.appendChild(note);
    this.note = note; this.noteCols = null;
    this.ctx = this.canvas.getContext('2d');
  }
  /** cols (optional, completed eye): { light, dirs } of lamina columns fed by the model, drawn as hollow squares. */
  draw({ r16, light, dirs, cols = null }) {
    const c = this.canvas, W = c.width = c.clientWidth * devicePixelRatio, H = c.height = c.clientHeight * devicePixelRatio;
    if (!W) return;
    const g = this.ctx;
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
    const r = Math.max(1.5, W / 110);
    if (!!cols !== this.noteCols) {
      this.noteCols = !!cols;
      this.note.textContent = cols
        ? 'Left eye on the left, front in the middle. Filled: traced photoreceptor. Hollow: completed lamina column (model assumption).'
        : 'Left eye on the left, front in the middle. Each dot is one photoreceptor.';
    }
    if (cols) {
      g.lineWidth = Math.max(1, devicePixelRatio * 0.8);
      for (let k = 0; k < cols.light.length; k++) {
        const v = Math.min(255, cols.light[k] * 255) | 0;
        const x = W / 2 - cols.dirs[k * 2] / Math.PI * (W / 2), y = H / 2 - cols.dirs[k * 2 + 1] / (Math.PI / 2) * (H / 2);
        g.strokeStyle = `rgb(${v * 0.92 | 0},${v * 0.96 | 0},${v})`;
        g.strokeRect(x - r / 2, y - r / 2, r, r);
      }
    }
    for (const k of r16) {
      const v = Math.min(255, light[k] * 255) | 0;
      const x = W / 2 - dirs[k * 2] / Math.PI * (W / 2), y = H / 2 - dirs[k * 2 + 1] / (Math.PI / 2) * (H / 2);
      g.fillStyle = `rgb(${v * 0.92 | 0},${v * 0.96 | 0},${v})`;
      g.fillRect(x - r / 2, y - r / 2, r, r);
    }
    g.strokeStyle = rgba(colors().tubeHi, 0.3); g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke();
  }
}

/** Region name -> colour number, from the theme tokens (--r-* in lab.css). */
export const REGION_COLORS = Object.fromEntries(Object.entries(colors().regions).map(([k, v]) => [k, parseInt(v.slice(1), 16)]));

/** The whole CNS as a point cloud; neurons flash in their region's colour when they spike. */
export class BrainCloud {
  constructor(parent, data, brain, instance = 0, { height = 230, rotate = true } = {}) {
    this.data = data; this.brain = brain; this.instance = instance; this.rotate = rotate;
    this.canvas = document.createElement('canvas'); this.canvas.className = 'brain'; this.canvas.style.height = `${height}px`;
    parent.appendChild(this.canvas);
    const legend = document.createElement('div'); legend.className = 'legend';
    legend.innerHTML = Object.entries(REGION_COLORS).map(([n, c]) => `<span style="--c:#${c.toString(16).padStart(6, '0')}">${n}</span>`).join('');
    parent.appendChild(legend);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.01, 10);
    this.camera.position.set(0, 0, 3.6);
    this.root = new THREE.Group(); this.scene.add(this.root);

    const N = data.N, region = new Uint8Array(N).fill(255), names = Object.keys(REGION_COLORS);
    names.forEach((name, ri) => { for (const i of data.meta.groups.regions[name] || []) region[i] = ri; });
    this.pointOf = new Int32Array(N).fill(-1);
    const pos = [], col = [];
    for (let i = 0; i < N; i++) {
      const x = data.xyz[i * 3], y = data.xyz[i * 3 + 1], z = data.xyz[i * 3 + 2];
      if (!Number.isFinite(x)) continue;
      this.pointOf[i] = pos.length / 3;
      pos.push(-x * 1.4, -z * 1.4 + 0.35, y * 1.4);
      const c = new THREE.Color(region[i] < 255 ? REGION_COLORS[names[region[i]]] : colors().hex.rOther);
      col.push(c.r, c.g, c.b);
    }
    this.base = new Float32Array(col);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    this.colors = new THREE.Float32BufferAttribute(new Float32Array(col.length), 3);
    geo.setAttribute('color', this.colors);
    this.glow = new Float32Array(pos.length / 3);
    this.root.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 1.3, sizeAttenuation: false, vertexColors: true })));
    this.spiking = 0;
    this._poll();
  }

  async _poll() {
    try {
      const counts = await this.brain.fired(this.instance);
      if (counts) {
        let n = 0;
        for (let i = 0; i < counts.length; i++) if (counts[i]) { n++; const p = this.pointOf[i]; if (p >= 0) this.glow[p] = 1; }
        this.spiking = n;
      }
    } catch (e) { /* device busy */ }
    setTimeout(() => this._poll(), 120);
  }

  frame() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w) return;
    if (this.canvas.width !== Math.round(w * this.renderer.getPixelRatio())) {
      this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    }
    const c = this.colors.array, glow = this.glow, base = this.base;
    for (let p = 0; p < glow.length; p++) {
      const g = glow[p], b = 0.16 + 0.95 * g, k = p * 3;
      c[k] = base[k] * b; c[k + 1] = base[k + 1] * b; c[k + 2] = base[k + 2] * b;
      glow[p] = g > 0.02 ? g * 0.8 : 0;
    }
    this.colors.needsUpdate = true;
    if (this.rotate) this.root.rotation.y += 0.004;
    this.renderer.render(this.scene, this.camera);
  }
}
