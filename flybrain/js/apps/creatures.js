// Same brain, other bodies: 2-5 animals share a terrarium. Each runs its own copy of the same male fruit-fly
// connectome with the same senses; only the body differs. The comparison sheet asks: do they act the same?
import { boot, ready, toast } from '../view/boot.js';
import { THREE, createStage, toThree, loadGLB, fitModel, FlyModel, Trail, labelSprite } from '../view/stage.js';
import { MotorPanel, BrainCloud, EyeView, panel, readout } from '../view/hud.js';
import { CreatureWorld, SPECIES, ROSTER, TERRARIUM_WALL, mossAt } from '../fly/creatureworld.js';
import { Simulation } from '../fly/sim.js';
import { READOUT } from '../fly/motor.js';
import { colors } from '../view/theme.js';
import { CIRCUITS, GROUP_NAMES, PRESETS, PHASES, EXP_END, loadCircuits, countCircuits, CircuitTracker, EventLog, Experiment,
  loadResults, saveResult, vab3Excites } from './creatures-circuits.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// keep the panels clear of the transport bar, whatever its height (it wraps on phones)
new ResizeObserver(([e]) => document.documentElement.style.setProperty('--tb-h', `${Math.ceil(e.target.offsetHeight)}px`)).observe($('transport'));

// ---------------------------------------------------------------- roster
function speedGuess(n) { return n ? (1.5 / n) : 0; }

function pickRoster(initial) {
  return new Promise((resolve) => {
    const chosen = new Set(initial);
    const el = document.createElement('div');
    el.className = 'picker';
    const maxLen = Math.max(...ROSTER.map((k) => SPECIES[k].size));
    el.innerHTML = `<div class="card">
      <h1>Same brain, other bodies</h1>
      <p class="lede">Each animal you pick gets its own copy of the same brain: the whole male fruit-fly connectome,
        165,733 neurons, with a fly’s senses. Only the body changes. Put them in one terrarium and watch whether they act the same.</p>
      <div class="roster">${ROSTER.map((k) => {
        const s = SPECIES[k];
        return `<button class="pick" data-k="${k}" style="--c:${s.ui}" aria-pressed="${chosen.has(k)}">
          <span class="nm">${esc(s.name)}</span><span class="lt">${esc(s.latin)}</span>
          <span class="scale"><i style="width:${Math.round(14 + 120 * s.size / maxLen)}px"></i>${(2.5 * s.size).toFixed(1)} mm</span>
          <span class="sm">${esc(s.look)}</span></button>`;
      }).join('')}</div>
      <div class="go"><button class="primary" id="p-go">Start</button><span class="cost" id="p-cost"></span></div>
      <div class="presets"><b>Or run a set experiment</b> (two animals, 15 s, the brain’s courtship and threat circuits measured against a control):
        ${Object.entries(PRESETS).map(([k, p]) => `<a class="btn" href="${withV(`?exp=${k}`)}">${esc(p.title)}</a>`).join('')}</div></div>`;
    document.body.appendChild(el);
    const cost = el.querySelector('#p-cost'), go = el.querySelector('#p-go');
    const refresh = () => {
      const n = chosen.size;
      go.disabled = n < 2 || n > 5;
      cost.innerHTML = n < 2 ? 'Pick at least 2 animals.' : n > 5 ? 'Pick at most 5.' :
        `<b>${n} brains</b> of 165,733 neurons each. More animals run slower: about <b>${speedGuess(n).toFixed(1)}×</b> real time on a laptop RTX 4050, slower on built-in graphics.`;
    };
    el.querySelectorAll('.pick').forEach((b) => b.onclick = () => {
      const k = b.dataset.k;
      if (chosen.has(k)) chosen.delete(k); else if (chosen.size < 5) chosen.add(k); else toast('Five is the most. Remove one first.');
      b.setAttribute('aria-pressed', chosen.has(k)); refresh();
    });
    go.onclick = () => { el.remove(); resolve(ROSTER.filter((k) => chosen.has(k))); };
    refresh();
  });
}

const q = new URLSearchParams(location.search);
const EXP = PRESETS[q.get('exp')] ? q.get('exp') : null, TEST = q.has('test');
const VAB3 = q.get('vab3') !== '0', VARIANT = VAB3 ? 'vab3+' : 'model';     // labelled exception, default on
const withV = (url) => (VAB3 ? url : `${url}&vab3=0`);
let keys = [...new Set((q.get('c') || '').split(',').filter((k) => SPECIES[k]))].slice(0, 5);
if (EXP) keys = ['male', PRESETS[EXP].partner];
else if (keys.length < 2 || q.has('pick')) keys = await pickRoster(keys.length >= 2 ? keys : ['male', 'female', 'bee', 'ant']);
history.replaceState(null, '', withV(EXP ? `?exp=${EXP}${TEST ? '&test' : ''}` : `?c=${keys.join(',')}`));
const SP = keys.map((k) => SPECIES[k]);

// ---------------------------------------------------------------- brain + world
const data = await boot(EXP ? PRESETS[EXP].title : 'Same brain, other bodies',
  EXP ? PRESETS[EXP].blurb : `${keys.length} animals, one brain design: each gets its own copy of the male fruit-fly connectome.`);
const circ = await loadCircuits(data);
const flipped = VAB3 ? vab3Excites(data, circ.circuits.vAB3) : 0;
const world = new CreatureWorld(data.meta.chemistry);
const seed = (Math.random() * 1e9) >>> 0;
// legTaste: the foreleg ppk23/ppk25 taste neurons fire when a foreleg tip touches a body with a contact pheromone
const sim = await Simulation.create(data, world, { flies: keys.length, seed, senses: { legTaste: circ.leg_taste } });
world.attach(sim, keys, seed);
const sizes = countCircuits(sim, circ.circuits, READOUT);
const tracker = new CircuitTracker(keys.length, sizes);
const exp = EXP ? new Experiment(EXP, sim, world, tracker) : null;
$('t-n').textContent = keys.length;

// ---------------------------------------------------------------- scene
const C = colors();                                   // theme tokens (css/lab.css), visuals only
const stage = createStage($('stage'), { camera: [0, 150, 150] });
const { scene } = stage;
// aim below the middle of the terrarium so it sits in the space above the comparison sheet
function frameView() {
  const phone = innerWidth < 760;
  if (EXP) {                         // presets: look at the held male and the partner's path
    stage.controls.target.set(-6, 0, phone ? 30 : 18);
    stage.camera.position.set(-6, phone ? 150 : 62, phone ? 110 : 66);
    return;
  }
  stage.controls.target.set(0, 0, phone ? 80 : 40);
  stage.camera.position.set(0, phone ? 360 : 150, phone ? 215 : 150);
}
frameView();

function soilTexture() {
  const W = 900, H = Math.round(W * world.height / world.width), c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d'), img = g.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const x = -world.width / 2 + (i + 0.5) * world.width / W, y = world.height / 2 - (j + 0.5) * world.height / H;
    const m = mossAt(x, y), n = 0.78 + 0.44 * Math.random(), k = (j * W + i) * 4;
    img.data[k] = (96 * (1 - m) + 62 * m) * n; img.data[k + 1] = (70 * (1 - m) + 104 * m) * n; img.data[k + 2] = (46 * (1 - m) + 38 * m) * n; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  for (let i = 0; i < 700; i++) {                    // grit and tiny pebbles
    const v = 120 + Math.random() * 90 | 0;
    g.fillStyle = `rgba(${v},${v - 10},${v - 25},${0.25 + Math.random() * 0.4})`;
    g.beginPath(); g.arc(Math.random() * W, Math.random() * H, 0.6 + Math.random() * 1.8, 0, 7); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const soil = new THREE.Mesh(new THREE.PlaneGeometry(world.width, world.height), new THREE.MeshStandardMaterial({ map: soilTexture(), roughness: 1 }));
soil.rotation.x = -Math.PI / 2; soil.receiveShadow = true; scene.add(soil);
const bench = new THREE.Mesh(new THREE.PlaneGeometry(1200, 1200), new THREE.MeshStandardMaterial({ color: C.hex.floor, roughness: 1 }));
bench.rotation.x = -Math.PI / 2; bench.position.y = -0.6; bench.receiveShadow = true; scene.add(bench);
{
  // glass box with a dark frame and a soil base
  const w = world.width, h = world.height, T = 0.6, Hh = TERRARIUM_WALL;
  const glass = new THREE.MeshPhysicalMaterial({ color: C.hex.glassTint, transparent: true, opacity: 0.12, roughness: 0.04, depthWrite: false });
  const frame = new THREE.MeshStandardMaterial({ color: C.hex.stain, roughness: 0.55, metalness: 0.3 });
  const base = new THREE.MeshStandardMaterial({ color: 0x3b2a1c, roughness: 1 });
  for (const [sx, sz, px, pz] of [[w + T, T, 0, -h / 2], [w + T, T, 0, h / 2], [T, h, -w / 2, 0], [T, h, w / 2, 0]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, Hh, sz), glass); m.position.set(px, Hh / 2, pz); m.renderOrder = 2; scene.add(m);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(sx + 0.8, 0.9, sz + 0.8), frame); rim.position.set(px, Hh, pz); rim.castShadow = true; scene.add(rim);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(sx + 1, 0.6, sz + 1), base); foot.position.set(px, -0.3, pz); scene.add(foot);
  }
  for (const [px, pz] of [[-w / 2, -h / 2], [w / 2, -h / 2], [-w / 2, h / 2], [w / 2, h / 2]]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(1.4, Hh + 0.9, 1.4), frame); post.position.set(px, (Hh + 0.9) / 2 - 0.45, pz); post.castShadow = true; scene.add(post);
  }
  const side = new THREE.Mesh(new THREE.BoxGeometry(w, 4, h), base); side.position.y = -2.05; scene.add(side);
}
// fallen leaves (the same ellipses the animals see)
function leafGeometry(len, wFrac) {
  const s = new THREE.Shape(), L = len / 2, W = len * wFrac / 2;
  s.moveTo(-L, 0);
  s.bezierCurveTo(-L * 0.4, W * 1.25, L * 0.45, W * 1.05, L, 0);
  s.bezierCurveTo(L * 0.45, -W * 1.05, -L * 0.4, -W * 1.25, -L, 0);
  const g = new THREE.ShapeGeometry(s, 18);
  const p = g.attributes.position;                     // a gentle curl along the midrib
  for (let i = 0; i < p.count; i++) p.setZ(i, 0.12 * len * (p.getY(i) / (W || 1)) ** 2 * 0.25 + 0.05 * len * (p.getX(i) / L) ** 2 * 0.3);
  g.computeVertexNormals();
  return g;
}
for (const l of world.leaves) {
  const col = new THREE.Color().setRGB(l.rgbu[0] * 1.15, l.rgbu[1] * 1.15, l.rgbu[2] * 1.15, THREE.SRGBColorSpace);
  const m = new THREE.Mesh(leafGeometry(l.len, l.w), new THREE.MeshStandardMaterial({ color: col, roughness: 0.75, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = l.angle; m.position.set(l.x, 0.04, -l.y); m.receiveShadow = true; scene.add(m);
  const rib = new THREE.Mesh(new THREE.BoxGeometry(l.len * 0.92, 0.12, 0.06), new THREE.MeshStandardMaterial({ color: col.clone().multiplyScalar(0.7), roughness: 0.8 }));
  rib.position.copy(m.position).add(new THREE.Vector3(0, 0.1, 0)); rib.rotation.y = l.angle; scene.add(rib);
}

// smell map overlay: fruit volatiles, cVA, bee alarm ester, formic acid
const MAP_N = 72, MAP_NY = Math.round(MAP_N * world.height / world.width);     // same grid as world.signalField
const mapTex = new THREE.DataTexture(new Uint8Array(MAP_N * MAP_NY * 4), MAP_N, MAP_NY);
mapTex.magFilter = mapTex.minFilter = THREE.LinearFilter;
const mapPlane = new THREE.Mesh(new THREE.PlaneGeometry(world.width, world.height), new THREE.MeshBasicMaterial({ map: mapTex, transparent: true, depthWrite: false }));
mapPlane.rotation.x = -Math.PI / 2; mapPlane.position.y = 0.25; scene.add(mapPlane);
const MAP_COLORS = { fruit: C.rgb.smell, cva: C.rgb.spike, alarm: [255, 236, 120], acid: C.rgb.wind };
let showMap = true;
function refreshMap() {
  if (!showMap) return;
  const f = world.signalField(MAP_N), d = mapTex.image.data;
  for (let j = 0; j < f.ny; j++) for (let i = 0; i < f.nx; i++) {
    const s = j * f.nx + i, k = ((f.ny - 1 - j) * f.nx + i) * 4;
    const w = { fruit: Math.min(1, f.fruit[s] / 1.4), cva: Math.min(1, f.cva[s] * 1.6), alarm: Math.min(1, f.alarm[s] * 1.4), acid: Math.min(1, f.acid[s] * 1.4) };
    let tot = 0, r = 0, g = 0, b = 0, mx = 0;
    for (const [ch, v] of Object.entries(w)) { const c = MAP_COLORS[ch]; r += c[0] * v; g += c[1] * v; b += c[2] * v; tot += v; mx = Math.max(mx, v); }
    if (tot > 0) { r /= tot; g /= tot; b /= tot; }
    d[k] = r; d[k + 1] = g; d[k + 2] = b; d[k + 3] = Math.min(170, 255 * Math.sqrt(mx) * 0.62);
  }
  mapTex.needsUpdate = true;
}
setInterval(refreshMap, 500);

// fruit
const fruitGroup = new THREE.Group(); scene.add(fruitGroup);
for (const f of world.fruits.values()) {
  loadGLB(`assets/food/${f.model}.glb`).then((proto) => {
    const { model, height } = fitModel(proto, 2 * f.radius);
    const g = new THREE.Group(); g.add(model);
    const label = labelSprite(f.name, { width: 22 }); label.position.y = height + 4; g.add(label);
    g.position.copy(toThree(f.x, f.y)); fruitGroup.add(g);
  });
}

// ---------------------------------------------------------------- creature models
const LEG_RE = /^leg_([LR])(\d)$/;
class CreatureModel {
  constructor(sp, index) {
    this.sp = sp; this.length = 2.5 * sp.size; this.phase = Math.random() * 6;
    if (sp.model === 'fly') {
      this.fly = new FlyModel(stage, { length: this.length, tint: sp.tint });
      this.group = this.fly.group; this.ready = this.fly.ready;
    } else {
      this.group = new THREE.Group(); this.inner = new THREE.Group(); this.group.add(this.inner); scene.add(this.group);
      this.legs = [];
      this.ready = loadGLB(`assets/creatures/${sp.model}.glb`).then((proto) => {
        const { model } = fitModel(proto, this.length * (sp.fit || 1), { lengthAxis: 'z' });
        model.traverse((o) => {
          const m = LEG_RE.exec(o.name);
          if (m && !LEG_RE.test(o.parent?.name || '')) this.legs.push({ o, base: o.rotation.y, phase: (m[1] === 'L') === (+m[2] % 2 === 0) ? 0 : Math.PI, side: m[1] === 'L' ? 1 : -1 });
          if (o.isMesh && o.material?.transparent) o.castShadow = false;
        });
        this.inner.add(model);
      });
    }
    this.ready.then(() => this.group.traverse((o) => { o.userData.creature = index; }));
  }
  update(body, dt, t) {
    if (this.fly) { this.fly.update(body, dt, t); return; }
    if (!this.shown) this.shown = { x: body.x, y: body.y, heading: body.heading };
    const k = 1 - Math.exp(-dt * 14), s = this.shown;
    s.x += (body.x - s.x) * k; s.y += (body.y - s.y) * k;
    s.heading += Math.atan2(Math.sin(body.heading - s.heading), Math.cos(body.heading - s.heading)) * k;
    this.group.position.set(s.x, body.z || 0, -s.y);
    this.group.rotation.y = s.heading + Math.PI / 2;
    // tripod gait: legs swing at a rate set by speed over stride length
    const v = Math.abs(body.speed || 0), turn = body.turnRate || 0;
    this.phase += dt * Math.min(30, 2 * Math.PI * (v / (0.55 * this.length) + Math.abs(turn) * 0.4));
    const amp = Math.min(0.42, 0.1 + v / this.length * 0.08) * (v > 0.5 || Math.abs(turn) > 0.3 ? 1 : 0);
    for (const L of this.legs) L.o.rotation.y = L.base + amp * Math.sin(this.phase + L.phase) * (body.speed < 0 ? -1 : 1);
    this.inner.position.y = Math.abs(Math.sin(this.phase)) * Math.min(v, 30) * 0.002 * this.length / 2.5;
  }
  snap() { this.shown = null; this.fly?.snap(); }
}

const models = SP.map((sp, i) => new CreatureModel(sp, i));
const trails = SP.map((sp) => new Trail(stage, new THREE.Color(sp.ui).getHex(), 500));
const rings = SP.map((sp, i) => {
  const r = new THREE.Mesh(new THREE.RingGeometry(1, 1.16, 48), new THREE.MeshBasicMaterial({ color: sp.ui, transparent: true, opacity: 0.5, depthWrite: false }));
  r.rotation.x = -Math.PI / 2; r.scale.setScalar(world.creatures[i].half * 1.45 + 0.8); scene.add(r); return r;
});
const labels = SP.map((sp) => { const l = labelSprite(sp.short, { width: 22 }); scene.add(l); return l; });

// ---------------------------------------------------------------- panels
let sel = 0;
const left = $('left'), right = $('right');
const intro = panel(left, 'The experiment', 'var(--spike)');
intro.insertAdjacentHTML('beforeend', `<p style="margin:0">Every animal here runs its own copy of one brain: the male fruit-fly connectome.
  Same neurons, same senses. Only the body differs: its size, how far a burst of leg-motor spikes carries it,
  and how it looks, smells and tastes to the others. Nothing tells any of them what to do.</p>
  <details class="assume"><summary>What is assumed here</summary><ul>
  <li>Walking speed per spike of the leg motor neurons scales roughly with leg length (our numbers). Turning gain is the same for every body.</li>
  <li>A fly’s touch bristles and eyes are scaled up to each body.</li>
  <li>A real female fly has a female brain, with different wiring. Here she gets the male brain: that is the experiment.</li>
  <li>Contact pheromones: touching a female with a foreleg drives that leg’s ppk23 and ppk25 taste neurons, touching a male
    drives only ppk23 (Thistle et al. 2012). The dataset marks these receptors as “putative”. It does not split ppk23
    neurons into female-tuned and male-tuned cells, so a female and a male drive the same ppk23 neurons here. The
    ppk25-marked neurons have no known transmitter, so in this model they send nothing on.</li>
  <li>One labelled exception (on unless you switch it off in Experiments): vAB3 relay neurons are made excitatory. The dataset
    predicts they release glutamate, which this model counts as inhibitory, but in real flies vAB3 excites P1 (Clowney et al. 2015).</li>
  <li>Eyes: only part of each eye is traced in this connectome, and most of what is traced looks upwards. A body on the ground may hit few eye facets.</li>
  <li>A bee, ant or beetle brain is nothing like a fly’s. This only asks what a fly brain does inside their bodies.</li>
  <li>The wiring never changes, so nobody learns anything.</li></ul></details>`);
const sigPanel = panel(left, 'What each body gives off', 'var(--smell)');
sigPanel.insertAdjacentHTML('beforeend', `<div class="signals">${SP.map((sp) => `<div class="sig" style="--c:${sp.ui}"><b>${esc(sp.short)}</b><span>${esc(sp.smell)}</span></div>`).join('')}</div>
  <div class="maplegend"><span style="--c:var(--smell)">fruit</span><span style="--c:var(--spike)">cVA</span><span style="--c:rgb(255,236,120)">alarm ester</span><span style="--c:var(--wind)">formic acid</span></div>`);
const sensePanel = panel(left, 'What it senses now', 'var(--touch)');
sensePanel.insertAdjacentHTML('beforeend', '<div class="who" id="s-who"></div>');
const sense = {
  cva: readout(sensePanel, 'cVA (DA1)', 'var(--spike)'),
  ester: readout(sensePanel, 'esters (DM2)', 'var(--smell)'),
  acid: readout(sensePanel, 'acid (DC4)', 'var(--wind)'),
  touchL: readout(sensePanel, 'touch left', 'var(--touch)'),
  touchR: readout(sensePanel, 'touch right', 'var(--touch)'),
  bitter: readout(sensePanel, 'bitter taste', 'var(--danger)'),
  phF: readout(sensePanel, 'female pheromone, legs', 'var(--spike)'),
  phM: readout(sensePanel, 'male pheromone, legs', 'var(--taste)'),
};
const eyePanel = panel(left, 'What it sees', 'var(--vision)');
const eye = new EyeView(eyePanel);

const selPanel = panel(right, 'Selected animal', 'var(--spike)');
selPanel.insertAdjacentHTML('beforeend', '<div class="who" id="r-who"></div><p id="r-what"></p>');
const motorPanel = new MotorPanel(right, { regions: false });
const brainPanel = panel(right, 'Its brain: live spikes, whole CNS', 'var(--spike)');
const cloud = new BrainCloud(brainPanel, data, sim.brain, 0, { height: 200 });

// ---------------------------------------------------------------- comparison sheet (the hero)
const METRICS = [
  { label: 'distance walked', val: (s) => s.dist, fmt: (v) => `${v.toFixed(0)} mm` },
  { label: 'mean speed', val: (s) => s.dist / s.t, fmt: (v) => `${v.toFixed(1)} mm/s` },
  { label: 'leg drive', sub: 'brain output, Hz', val: (s) => s.drive / s.t, fmt: (v) => `${v.toFixed(2)} Hz` },
  { label: 'turning', sub: 'left / right', turn: true },
  { label: 'near others', sub: 'within 5 mm', val: (s) => s.near / s.t, fmt: (v) => `${(v * 100).toFixed(0)}%` },
  { label: 'touched another', val: (s) => s.touches, fmt: (v) => `${v}×` },
  { label: 'feeding', sub: 'on fruit', val: (s) => s.feed, fmt: (v) => `${v.toFixed(1)} s` },
];
const cmp = $('compare');
cmp.style.setProperty('--ch', 'var(--spike)');
const chipRow = () => '<div></div>' + SP.map((sp, i) => `<button class="chip" data-i="${i}" style="--c:${sp.ui}"><b>${esc(sp.short)}</b><span>${(2.5 * sp.size).toFixed(1)} mm, legs ×${sp.legs}</span></button>`).join('');
cmp.innerHTML = `<div class="tabs" role="tablist">
    <button role="tab" data-tab="brain" class="on"><span class="long">What the brains notice</span><span class="short">Brains</span></button>
    <button role="tab" data-tab="exp">Experiments</button>
    <button role="tab" data-tab="body"><span class="long">What the bodies do</span><span class="short">Bodies</span></button></div>
  <div class="tab" id="tab-brain">
    <div class="exp-strip" id="exp-strip" hidden></div>
    <p class="verdict" id="notice">The brains are settling.</p>
    <div class="brainwrap"><div class="sheet brain" id="bsheet" style="--n:${SP.length}">${chipRow()}</div>
      <div class="events"><h3>Events</h3><ol id="events"><li class="empty">Nothing yet. A foreleg touching another animal, or a body looming in an animal’s view, shows up here with what its brain did.</li></ol></div></div>
    <p class="sheet-foot">Live firing (Hz per neuron, 0.3 s average) and change from each animal’s own baseline (learned while it is alone and untouched).
      <b class="hot-key">Pink</b> = clearly above its baseline. A circuit can respond while the body does nothing: the readouts are the point.</p>
  </div>
  <div class="tab" id="tab-exp" hidden>
    <label class="vab3"><input type="checkbox" id="vab3" ${VAB3 ? 'checked' : ''}> <span><b>vAB3 excites P1</b> (Clowney et al. 2015); the model would otherwise treat its glutamate as inhibitory.
      <em>A labelled exception to the dataset: ${VAB3 ? `on, ${flipped} vAB3 synapse entries made excitatory` : 'off, dataset signs as they are'}. Changing it restarts the page.</em></span></label>
    <div class="presetbar">${Object.entries(PRESETS).map(([k, p]) => `<a class="btn${k === EXP ? ' on' : ''}" href="${withV(`?exp=${k}`)}">${esc(p.title)}</a>`).join('')}
      <div class="seg" id="phase-seg"><button data-ph="approach">During approach</button><button data-ph="contact" class="on">During contact</button></div></div>
    <div id="results"></div>
    <p class="sheet-foot">Each run: the male is held still (like a fly on a ball in a lab) while his brain runs freely. 2–5 s baseline. 5–6.25 s the partner is carried
      broadside towards him from 40 mm away (a looming body). 6.25–12.25 s it is held against his forelegs. Then both go free. The hand that carries is ours;
      nothing steers the male, and the partner’s legs do not drive it while carried. Numbers are the male’s change from his baseline (Hz per neuron);
      <b>bold</b> = more than 3 standard errors from baseline. “vs control” subtracts the same number from “Male meets male”. Results stay in this browser.</p>
    <p class="sheet-foot">What our own test runs found: touching her drives his foreleg taste neurons (3 → ~110 Hz) and the relays PPN1 and vAB3, but the
      P1 courtship hub and the song neurons stay silent, the same as with a male, with or without the vAB3 exception. Making vAB3 excitatory
      only nudges mAL (from slightly below baseline to baseline): its sibling types AN09B017a–d, also fed by the foreleg taste neurons and also
      predicted glutamatergic (not labelled vAB3, so left as they are), still inhibit the same targets. The looming detectors LC4 and
      LPLC2 stay at 0 Hz even when the bee fills his frontal eye: with the completed eye the image reaches the lamina, but the medulla after it stays silent, so it goes no deeper. We chose not to tune the medulla or flip AN09B017a–d without published evidence, so in this model courtship stops before P1. Steering
      neurons (DNa02) rise with any contact, bee included, so that part is touch, not pheromone.</p>
  </div>
  <div class="tab" id="tab-body" hidden>
    <p class="verdict" id="verdict">The brains are settling.</p>
    <div class="sheet" id="sheet" style="--n:${SP.length}"></div>
    <p class="sheet-foot">Leg drive is the mean firing of the leg motor neurons before a body turns it into steps. Distance and speed also carry
    our walking-gain assumption. Every brain has its own random noise, so even two identical flies differ: add “Male fruit fly #2” to see how much.</p>
  </div>`;
cmp.querySelectorAll('[data-tab]').forEach((b) => b.onclick = () => showTab(b.dataset.tab));
$('vab3').onchange = (e) => {
  const u = new URLSearchParams(location.search);
  if (e.target.checked) u.delete('vab3'); else u.set('vab3', '0');
  location.search = u.toString();
};
function showTab(name) {
  cmp.querySelectorAll('[data-tab]').forEach((x) => x.classList.toggle('on', x.dataset.tab === name));
  for (const t of ['brain', 'exp', 'body']) $(`tab-${t}`).hidden = t !== name;
  if (name === 'exp') renderResults();
}
const sheet = $('sheet');
const cells = [];
sheet.insertAdjacentHTML('beforeend', chipRow());
for (const m of METRICS) {
  sheet.insertAdjacentHTML('beforeend', `<div class="mlabel">${m.label}${m.sub ? `<em>${m.sub}</em>` : ''}</div>`);
  cells.push(SP.map((sp, i) => {
    const c = document.createElement('div'); c.className = 'cell'; c.style.setProperty('--c', sp.ui); c.dataset.i = i;
    c.innerHTML = m.turn ? '<span class="v">–</span><div class="split"><i class="l"></i><i class="r"></i></div>' : '<span class="v">–</span><div class="bar"><i></i></div>';
    sheet.appendChild(c);
    return { v: c.querySelector('.v'), bar: c.querySelector('.bar > i'), l: c.querySelector('i.l'), r: c.querySelector('i.r'), el: c };
  }));
}

// brain sheet: one row per circuit, one column per animal
const bsheet = $('bsheet'), bcells = {};
let lastGroup = null;
for (const c of CIRCUITS) {
  if (c.group !== lastGroup) { bsheet.insertAdjacentHTML('beforeend', `<div class="ghead">${GROUP_NAMES[c.group]}</div>`); lastGroup = c.group; }
  bsheet.insertAdjacentHTML('beforeend', `<div class="mlabel">${c.label}<em>${c.sub}</em></div>`);
  bcells[c.key] = SP.map((sp, i) => {
    const el = document.createElement('div'); el.className = 'cell bc'; el.style.setProperty('--c', sp.ui); el.dataset.i = i;
    el.innerHTML = '<span class="v">–</span><span class="d"></span>';
    bsheet.appendChild(el);
    return { el, v: el.querySelector('.v'), d: el.querySelector('.d') };
  });
}
function fmtHz(v) { return Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(1); }
const fmtHzRaw = fmtHz;
function updateBrainSheet() {
  for (const c of CIRCUITS) bcells[c.key].forEach((cell, i) => {
    const now = tracker.fast[i][c.key], d = tracker.delta(i, c.key), hot = tracker.notices(i, c.key);
    cell.v.textContent = fmtHz(now);
    cell.d.textContent = sim.time < 4 ? '' : `${d >= 0 ? '+' : '−'}${fmtHz(Math.abs(d))}`;
    cell.el.classList.toggle('hot', hot);
  });
  if (sim.time < 4) return;
  const lines = SP.map((sp, i) => {
    const on = CIRCUITS.filter((c) => tracker.notices(i, c.key));
    return on.length ? `<span style="--c:${sp.ui}" class="who-dot">${esc(sp.short)}</span>: ${on.map((c) => `${esc(c.short)} +${fmtHz(tracker.delta(i, c.key))} Hz`).join(', ')}` : null;
  }).filter(Boolean);
  $('notice').innerHTML = lines.length ? `Brain notices something<small>${lines.join('<br>')}</small>`
    : 'No circuit is clearly above its own baseline right now.<small>Each brain is compared with itself. Watch for pink cells when animals touch or come close.</small>';
}

// event log
const NAMES = SP.map((sp) => sp.short);
const events = new EventLog(world, tracker, NAMES, (e) => {
  const { head, body } = events.describe(e), li = document.createElement('li');
  li.style.setProperty('--c', SP[e.i].ui);
  li.innerHTML = `<span class="t num">${e.t0.toFixed(1)} s</span><b>${esc(head)}</b><span>${esc(body)}</span>`;
  const ol = $('events'); ol.querySelector('.empty')?.remove(); ol.prepend(li);
  while (ol.children.length > 12) ol.lastChild.remove();
});

// experiments: progress strip and the results table (male's change from his own baseline, vs the male-male control)
let resPhase = 'contact';
$('phase-seg').querySelectorAll('button').forEach((b) => b.onclick = () => {
  resPhase = b.dataset.ph; $('phase-seg').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); renderResults();
});
function renderResults() {
  const all = loadResults(VARIANT), cols = Object.keys(PRESETS).filter((k) => all[k]), ctl = all.male;
  if (!cols.length) { $('results').innerHTML = '<p class="note">No runs yet. Pick an experiment above: each takes 15 s of simulated time.</p>'; return; }
  const rows = [...CIRCUITS.map((c) => ({ key: c.key, label: c.label, sub: c.sub })), { key: 'legDrive', label: 'Leg motor drive', sub: 'mean leg motor neurons' },
    { key: 'eyeFront', label: 'Light on the front of his eyes', sub: 'input, not a neuron (0–1)', fine: true }];
  const cell = (k, r) => {
    const o = all[k].circuits[r.key]; if (!o) return '<td>–</td>';
    const d = o[`d_${resPhase}`], z = o[`z_${resPhase}`], strong = Math.abs(z) > 3, fmtHz = r.fine ? (v) => v.toFixed(3) : fmtHzRaw;
    const vs = k !== 'male' && ctl?.circuits[r.key] ? d - ctl.circuits[r.key][`d_${resPhase}`] : null;
    return `<td class="${strong ? 'strong' : ''}"><span class="num">${d >= 0 ? '+' : '−'}${fmtHz(Math.abs(d))}</span>${vs != null ? `<em>vs control ${vs >= 0 ? '+' : '−'}${fmtHz(Math.abs(vs))}</em>` : ''}</td>`;
  };
  $('results').innerHTML = `<table class="results"><thead><tr><th>Male’s circuit <em>baseline Hz</em></th>${cols.map((k) => `<th>${esc(PRESETS[k].title)}${k === 'male' ? ' <em>control</em>' : ''}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r) => `<tr><th>${esc(r.label)}<em>${esc(r.sub)} · ${(r.fine ? (v) => v.toFixed(2) : fmtHz)(all[cols[0]].circuits[r.key]?.base ?? 0)}</em></th>${cols.map((k) => cell(k, r)).join('')}</tr>`).join('')}</tbody></table>`;
}
function updateStrip() {
  if (!exp) return;
  const st = $('exp-strip'); st.hidden = false;
  const t = Math.min(sim.time, EXP_END), ph = exp.phase();
  const PH = { settle: 'settling', baseline: 'measuring his baseline', approach: 'partner approaching (looming)', contact: 'partner held against his forelegs', free: 'both free', after: 'done: results in Experiments' };
  st.innerHTML = `<b>${esc(PRESETS[EXP].title)}</b><span>${PH[ph] || ph}</span><span class="num">${t.toFixed(1)} / ${EXP_END} s</span>
    <div class="bar"><i style="width:${(t / EXP_END) * 100}%"></i></div>`;
}

cmp.querySelectorAll('.chip').forEach((b) => b.onclick = () => select(+b.dataset.i));

function updateSheet() {
  const S = world.stats;
  if (sim.time < 2.5) return;
  METRICS.forEach((m, mi) => {
    if (m.turn) {
      S.forEach((s, i) => {
        const t = Math.max(s.t, 1e-6), L = s.left / t, R = s.right / t, c = cells[mi][i];
        c.v.textContent = `L ${(L * 100).toFixed(0)}%  R ${(R * 100).toFixed(0)}%`;
        c.l.style.width = `${L * 100}%`; c.r.style.width = `${R * 100}%`;
      });
      return;
    }
    const vals = S.map((s) => m.val({ ...s, t: Math.max(s.t, 1e-6) })), mx = Math.max(...vals, 1e-9);
    vals.forEach((v, i) => { cells[mi][i].v.textContent = m.fmt(v); cells[mi][i].bar.style.width = `${(v / mx) * 100}%`; });
  });
  // verdict: compare the brain's own output with what the bodies did
  const t = S.map((s) => Math.max(s.t, 1e-6));
  const drive = S.map((s, i) => s.drive / t[i]), dist = S.map((s) => s.dist);
  const ratio = (a) => { const lo = Math.min(...a), hi = Math.max(...a); return lo > 1e-6 ? hi / lo : Infinity; };
  const who = (a, f) => SP[a.indexOf(f(...a))].short;
  const rd = ratio(drive), rdist = ratio(dist);
  const fx = (r) => (Number.isFinite(r) ? `${r.toFixed(1)}×` : 'hugely');
  $('verdict').innerHTML = `Same brain: leg drive differs ${fx(rd)} between them. Distance walked differs ${fx(rdist)}.` +
    `<small>${esc(who(dist, Math.max))} has walked furthest, ${esc(who(dist, Math.min))} least. ` +
    `${S.some((s) => s.touches) ? `Most contact: ${esc(who(S.map((s) => s.touches), Math.max))}.` : 'No one has touched anyone yet.'}</small>`;
}

function select(i) {
  sel = i;
  cloud.instance = i;
  const sp = SP[i];
  for (const id of ['s-who', 'r-who']) { $(id).style.setProperty('--c', sp.ui); $(id).innerHTML = `<b>${esc(sp.name)}</b>`; }
  $('r-what').textContent = `${sp.latin.replace(/\.$/, '')}. ${(2.5 * sp.size).toFixed(1)} mm long. ${sp.look}`;
  $('r-what').className = 'note';
  cmp.querySelectorAll('.chip').forEach((b) => b.classList.toggle('sel', +b.dataset.i === i));
  cmp.querySelectorAll('.cell').forEach((c) => c.classList.toggle('sel', +c.dataset.i === i));
  for (const t of trails) t.line.material.opacity = 0.25;
  trails[i].line.material.opacity = 0.7;
}
select(0);

// ---------------------------------------------------------------- controls
$('b-play').onclick = () => { sim.running = !sim.running; $('b-play').textContent = sim.running ? 'Pause' : 'Play'; };
document.querySelectorAll('#speed button').forEach((b) => b.onclick = () => {
  sim.speed = +b.dataset.speed;
  document.querySelectorAll('#speed button').forEach((x) => x.classList.toggle('on', x === b));
});
let follow = false;
$('b-follow').onclick = () => { follow = !follow; $('b-follow').classList.toggle('on', follow); };
$('b-map').onclick = () => { showMap = !showMap; mapPlane.visible = showMap; $('b-map').classList.toggle('on', showMap); refreshMap(); };
$('b-reset').onclick = () => { world.resetStats(); trails.forEach((t) => t.clear()); toast('Counts reset'); };
$('wind').oninput = (e) => { world.wind.speed = +e.target.value; $('wind-v').textContent = e.target.value; refreshMap(); };
$('b-roster').onclick = () => { location.href = `?c=${keys.join(',')}&pick=1`; };

// click an animal to select it, drag it to move it
let dragging = null;
const el = stage.renderer.domElement;
const hitCreature = (e) => {
  for (const h of stage.pick(e).intersectObjects(models.map((m) => m.group), true)) {
    let o = h.object; while (o && o.userData.creature === undefined) o = o.parent;
    if (o) return o.userData.creature;
  }
  return -1;
};
el.addEventListener('pointerdown', (e) => {
  const i = hitCreature(e);
  if (i < 0) return;
  select(i); dragging = i; stage.controls.enabled = false;
});
el.addEventListener('pointermove', (e) => {
  if (dragging === null) return;
  const p = stage.groundPoint(e); if (!p) return;
  const b = sim.flies[dragging].body;
  [b.x, b.y] = world.clamp(p.x, p.y); models[dragging].snap(); trails[dragging].clear();
});
addEventListener('pointerup', () => { dragging = null; stage.controls.enabled = true; });
addEventListener('keydown', (e) => {
  if (e.key === ' ' && e.target === document.body) { e.preventDefault(); $('b-play').click(); }
  if (/^[1-5]$/.test(e.key) && +e.key <= SP.length) select(+e.key - 1);
});

// ---------------------------------------------------------------- loops
const camOffset = new THREE.Vector3();
stage.onFrame((dt, t) => {
  const camD = stage.camera.position.distanceTo(stage.controls.target);
  sim.flies.forEach((f, i) => {
    const m = models[i];
    m.update(f.body, dt, t);
    trails[i].push(f.body.x, f.body.y, (f.body.z || 0) + 0.1);
    const p = m.group.position, c = world.creatures[i];
    rings[i].position.set(p.x, p.y + 0.12, p.z);
    rings[i].material.opacity = i === sel ? 0.55 + 0.3 * Math.sin(t * 4) : 0.35;
    const ls = Math.max(0.35, Math.min(1.4, camD / 150));
    labels[i].scale.set(22 * ls, 22 * ls / 8, 1);
    labels[i].position.set(p.x, p.y + c.hz * 2 + 3 + 4 * ls, p.z);
    labels[i].visible = !follow || i !== sel;
  });
  if (follow) {
    const m = models[sel], h = (m.shown || m.fly?.shown)?.heading ?? 0, k = Math.pow(SP[sel].size, 0.75);
    camOffset.set(-Math.cos(h) * 12 * k, 8 * k, Math.sin(h) * 12 * k);
    const want = m.group.position.clone().add(camOffset);
    stage.camera.position.lerp(want, 1 - Math.exp(-dt * 4));
    // look at a point between camera and animal, so the animal sits above the comparison sheet
    const aim = m.group.position.clone().add(new THREE.Vector3(camOffset.x * 0.22, 0, camOffset.z * 0.22));
    stage.controls.target.lerp(aim, 1 - Math.exp(-dt * 6));
  }
  cloud.frame();
});

setInterval(() => {
  $('t-sim').textContent = sim.time.toFixed(1);
  $('t-rt').textContent = sim.wallRatio ? sim.wallRatio.toFixed(2) : '–';
  const f = sim.flies[sel], s = f.sensed;
  motorPanel.update(f, sim.time);
  if (exp && !f.alive && sim.time >= 2) motorPanel.state.textContent = 'held by the experimenter (brain running)';
  if (s) {
    const ex = s.extra || {}, gi = data.meta.chemistry.glomeruli.indexOf('DM2');
    const pair = (g) => Math.max(ex[`${g}_L`] || 0, ex[`${g}_R`] || 0);
    sense.cva(pair('DA1'), pair('DA1'), pair('DA1').toFixed(2));
    const est = Math.max(s.ornL[gi], s.ornR[gi]); sense.ester(est, est, est.toFixed(2));
    sense.acid(pair('DC4'), pair('DC4'), pair('DC4').toFixed(2));
    const tL = Math.max(s.touch.front_leg_L, s.touch.mid_leg_L, s.touch.head_L), tR = Math.max(s.touch.front_leg_R, s.touch.mid_leg_R, s.touch.head_R);
    sense.touchL(tL, tL, tL.toFixed(2)); sense.touchR(tR, tR, tR.toFixed(2));
    sense.bitter(s.taste.bitter, s.taste.bitter, s.taste.bitter.toFixed(2));
    const lt = Object.values(s.legTaste || {}), phF = Math.max(0, ...lt.map((v) => v.female)), phM = Math.max(0, ...lt.map((v) => v.male));
    sense.phF(phF, phF, phF.toFixed(2)); sense.phM(phM, phM, phM.toFixed(2));
    eye.draw(sim.sensesOf(sel).eyeView());
  }
}, 120);
setInterval(updateSheet, 400);
setInterval(() => { updateBrainSheet(); updateStrip(); }, 250);

// every tick: experiment hand (placing, carrying, holding), circuit rates and baselines, events
const calm = keys.map(() => true);
let reported = false;
sim.onTick = () => {
  exp?.step();
  world.creatures.forEach((c, i) => {
    const b = c.body, lt = sim.flies[i].sensed?.legTaste;
    let gap = Infinity;
    world.creatures.forEach((o, j) => { if (j !== i) gap = Math.min(gap, Math.hypot(o.body.x - b.x, o.body.y - b.y) - o.half - c.half); });
    calm[i] = gap > 8 && !(lt && (lt.front_leg_L || lt.front_leg_R)) && !world.stats[i]?.contact;
  });
  tracker.update(sim, calm);
  events.update(sim);
  if (exp?.done && !reported) {
    reported = true;
    saveResult(exp.result, VARIANT);
    toast(`${PRESETS[EXP].title}: done. Results are in the Experiments tab.`);
    showTab('exp');
    if (TEST) {
      const out = document.getElementById('out') || Object.assign(document.body.appendChild(document.createElement('pre')), { id: 'out', className: 'test-out' });
      const r = exp.result.circuits, f = (v) => (v >= 0 ? '+' : '') + v.toFixed(2);
      out.textContent = `variant ${VARIANT} (${flipped} vAB3 entries flipped)\n` + Object.entries(r).map(([k, o]) => `${k.padEnd(11)} base ${o.base.toFixed(2).padStart(7)}  approach ${f(o.d_approach).padStart(8)} (z ${o.z_approach.toFixed(1)})  contact ${f(o.d_contact).padStart(8)} (z ${o.z_contact.toFixed(1)})`).join('\n') +
        `\nevents: ${[...$('events').querySelectorAll('li:not(.empty)')].map((li) => li.textContent).join(' | ')}\nDONE`;
    }
  }
};
if (exp) { select(0); sim.speed = 8; document.querySelectorAll('#speed button').forEach((x) => x.classList.toggle('on', x.dataset.speed === '8')); }

refreshMap();
sim.start();
ready();
