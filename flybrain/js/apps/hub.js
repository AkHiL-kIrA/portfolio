// Lab hub: the real connectome as a point cloud in a microscope field of view.
// Stage 1 (3.4 MB): neuron positions only, drawn as a static cloud.
// Stage 2 (27 MB, WebGPU only): the full brain runs one fly in the container world, out of view,
// and every neuron flashes when it really spikes. Nothing here is animated by script except the slow turn.
import * as THREE from 'three';
import { colors } from '../view/theme.js';

const $ = (id) => document.getElementById(id);
const BASE = new URL('../../data', import.meta.url).href;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// region colours come from the theme tokens (--r-* in lab.css), like js/view/hud.js REGION_COLORS
const C = colors();
const REGIONS = Object.fromEntries(Object.entries(C.regions).map(([k, v]) => [k, parseInt(v.slice(1), 16)]));
const REGION_TEXT = {
  sensory: 'Sensory neurons: smell, taste, sight, hearing, touch',
  'central brain': 'Central brain',
  'optic lobes': 'Optic lobes: visual processing',
  descending: 'Descending neurons: commands from brain to body',
  ascending: 'Ascending neurons: reports from body to brain',
  'nerve cord': 'Nerve cord: the fly’s spinal cord',
  motor: 'Motor neurons: they move legs, wings and mouthparts',
};

// which neurons each experiment exercises (groups from brain.json)
const flat = (o) => Object.values(o).flat();
const EXPERIMENTS = {
  container: { text: 'The container uses every sense: smell, taste, wind, vision and touch, then descending and motor neurons to walk.',
    sets: (g) => [g.orn_all, flat(g.grn), flat(g.jo), flat(g.touch), g.photo, g.regions.descending, g.regions.motor] },
  feed: { text: 'Brain feed shows a phone to the eyes and reads the right front leg’s motor neurons: photoreceptors, the optic lobes, motor neurons.',
    sets: (g) => [g.photo, g.regions['optic lobes'], g.motor.fl_R] },
  chess: { text: 'Chess leans on sight: photoreceptors, the optic lobes and the central brain.',
    sets: (g) => [g.photo, g.regions['optic lobes'], g.regions['central brain']] },
  paths: { text: 'Find a path needs touch from the legs, the eyes, and the nerve cord that runs the legs.',
    sets: (g) => [g.touch.front_leg_L, g.touch.front_leg_R, g.touch.mid_leg_L, g.touch.mid_leg_R, g.photo, g.regions['nerve cord'], g.regions.descending, g.regions.motor] },
  creatures: { text: 'Other bodies keep the same brain and change what it moves: descending, ascending, nerve cord and motor neurons.',
    sets: (g) => [g.regions.descending, g.regions.ascending, g.regions['nerve cord'], g.regions.motor] },
};

// ---------------------------------------------------------------- legend (no data needed)
const legend = $('legend');
for (const [name, c] of Object.entries(REGIONS)) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = name; b.dataset.region = name;
  b.style.setProperty('--c', `#${c.toString(16).padStart(6, '0')}`);
  legend.appendChild(b);
}

// ---------------------------------------------------------------- stage 1: positions
async function gunzipFetch(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
const [meta, neuronBuf] = await Promise.all([fetch(`${BASE}/brain.json`).then((r) => r.json()), gunzipFetch(`${BASE}/neurons.bin.gz`)]);
const N = meta.N, groups = meta.groups, nv = new DataView(neuronBuf);

const regionOf = new Uint8Array(N).fill(255), names = Object.keys(REGIONS);
names.forEach((name, ri) => { for (const i of groups.regions[name] || []) regionOf[i] = ri; });
const pointOf = new Int32Array(N).fill(-1), pos = [], col = [];
// specimen pose: brain face-on, nerve cord below (dataset y points down), tipped a little toward the viewer
const TILT = 24 * Math.PI / 180, TC = Math.cos(TILT), TS = Math.sin(TILT);
const tmp = new THREE.Color();
const REGION_GAIN = names.map((n) => ({ 'optic lobes': 0.75, 'nerve cord': 2.6, sensory: 1.6, motor: 1.8 }[n] ?? 1.3));
for (let i = 0; i < N; i++) {
  const o = i * 16, x = nv.getFloat32(o + 4, true), y = nv.getFloat32(o + 8, true), z = nv.getFloat32(o + 12, true);
  if (!Number.isFinite(x)) continue;
  pointOf[i] = pos.length / 3;
  pos.push(x, -y * TC - z * TS, -z * TC + y * TS);
  tmp.setHex(regionOf[i] < 255 ? REGIONS[names[regionOf[i]]] : C.hex.rOther);
  const gain = REGION_GAIN[regionOf[i]] ?? 1.4;          // even out density: optic lobes are 60% of all points
  col.push(tmp.r * gain, tmp.g * gain, tmp.b * gain);
}
const P = pos.length / 3;
{ // centre the specimen in the field of view
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (let k = 0; k < pos.length; k++) { const a = k % 3; if (pos[k] < lo[a]) lo[a] = pos[k]; if (pos[k] > hi[a]) hi[a] = pos[k]; }
  for (let k = 0; k < pos.length; k++) { const a = k % 3; pos[k] -= (lo[a] + hi[a]) / 2; }
}
const glow = new Float32Array(P), sel = new Float32Array(P).fill(1), selTarget = new Float32Array(P).fill(1);
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
const glowAttr = new THREE.BufferAttribute(glow, 1).setUsage(THREE.DynamicDrawUsage);
const selAttr = new THREE.BufferAttribute(sel, 1).setUsage(THREE.DynamicDrawUsage);
geo.setAttribute('glow', glowAttr); geo.setAttribute('sel', selAttr);

const canvas = $('cloud');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'low-power' });
const dpr = Math.min(devicePixelRatio, 2);
renderer.setPixelRatio(dpr);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 20);
camera.position.set(0, 0, 2.9);
const material = new THREE.ShaderMaterial({
  uniforms: { uSize: { value: 1.7 * dpr }, uFocus: { value: 0 } },
  vertexShader: `
    attribute vec3 color; attribute float glow; attribute float sel;
    uniform float uSize, uFocus;
    varying vec3 vC;
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      float lit = mix(1.0, mix(0.2, 2.6, sel), uFocus);
      vC = color * (0.075 + 0.75 * glow) * lit;
      gl_PointSize = uSize * (1.0 + 0.6 * glow) * mix(1.0, mix(0.8, 1.7, sel), uFocus);
    }`,
  fragmentShader: `
    varying vec3 vC;
    void main() {
      vec2 d = gl_PointCoord - 0.5; float r = dot(d, d);
      if (r > 0.25) discard;
      vec3 c = vC * (1.0 - r * 2.8);
      gl_FragColor = vec4(c, clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0));   // premultiplied: dark points add nothing
    }`,
  blending: THREE.AdditiveBlending, premultipliedAlpha: true, depthWrite: false, transparent: true,
});
const root = new THREE.Group();
root.add(new THREE.Points(geo, material));
root.rotation.set(0.1, 0, 0);
scene.add(root);
$('fov').classList.add('has-cloud');

// drag to turn the specimen
let drag = null, idleSpin = !reduceMotion, yaw = 0, swayT = 0;
canvas.addEventListener('pointerdown', (e) => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', (e) => {
  if (!drag) return;
  root.rotation.y += (e.clientX - drag[0]) * 0.008;
  yaw = root.rotation.y - 0.55 * Math.sin(swayT * 0.16);
  root.rotation.x = Math.max(-0.7, Math.min(0.7, root.rotation.x + (e.clientY - drag[1]) * 0.006));
  drag = [e.clientX, e.clientY];
});
canvas.addEventListener('pointerup', () => { drag = null; });
canvas.addEventListener('pointercancel', () => { drag = null; });

// ---------------------------------------------------------------- highlight on point / focus
const setCache = {};
function targetFor(key) {
  if (setCache[key]) return setCache[key];
  const t = new Float32Array(P);
  const lists = key.startsWith('region:') ? [groups.regions[key.slice(7)]] : EXPERIMENTS[key].sets(groups);
  for (const list of lists) for (const i of list || []) { const p = pointOf[i]; if (p >= 0) t[p] = 1; }
  return (setCache[key] = t);
}
let focusKey = null, focusWant = 0, selMoving = 0;
const focusEl = $('focus');
function focus(key, text) {
  focusKey = key;
  if (key) { selTarget.set(targetFor(key)); focusWant = 1; focusEl.textContent = text; }
  else { focusWant = 0; focusEl.textContent = ''; }
  selMoving = 40;
}
for (const a of document.querySelectorAll('.exp')) {
  const key = a.dataset.exp, on = () => focus(key, EXPERIMENTS[key].text), off = () => { if (focusKey === key) focus(null); };
  a.addEventListener('pointerenter', on); a.addEventListener('pointerleave', off);
  a.addEventListener('focus', on); a.addEventListener('blur', off);
}
for (const b of legend.querySelectorAll('button')) {
  const key = `region:${b.dataset.region}`, n = (groups.regions[b.dataset.region] || []).length;
  const on = () => focus(key, `${REGION_TEXT[b.dataset.region]}. ${n.toLocaleString()} neurons.`), off = () => { if (focusKey === key) focus(null); };
  b.addEventListener('pointerenter', on); b.addEventListener('pointerleave', off);
  b.addEventListener('focus', on); b.addEventListener('blur', off);
}

// ---------------------------------------------------------------- render loop
let visible = true, last = performance.now(), live = null;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (!visible || document.hidden) return;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w) return;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  const u = material.uniforms.uFocus;
  u.value += (focusWant - u.value) * (1 - Math.exp(-dt * 9));
  if (selMoving > 0 && focusWant) {
    const k = 1 - Math.exp(-dt * 12);
    for (let p = 0; p < P; p++) sel[p] += (selTarget[p] - sel[p]) * k;
    if (--selMoving === 0) sel.set(selTarget);
    selAttr.needsUpdate = true;
  }
  if (live) {
    const decay = Math.pow(0.8, dt * 60);
    for (let p = 0; p < P; p++) { const g = glow[p]; glow[p] = g > 0.02 ? g * decay : 0; }
    glowAttr.needsUpdate = true;
  }
  // the specimen sways gently, like a slide being tilted under the objective
  if (idleSpin && !drag && (!live || live.sim.running)) { swayT += dt; root.rotation.y = yaw + 0.55 * Math.sin(swayT * 0.16); }
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);

// ---------------------------------------------------------------- stage 2: the live brain
const liveEl = $('live'), liveText = $('live-text'), runBtn = $('b-run');
const say = (html) => { liveText.innerHTML = html; };

async function wake() {
  runBtn.hidden = true;
  say('Waking the brain: downloading the connectome');
  try {
    const [{ loadBrain }, { Simulation, Hunger }, { ContainerWorld }] = await Promise.all([
      import('../brain/loader.js'), import('../fly/sim.js'), import('../fly/container.js')]);
    const data = await loadBrain(BASE, (f) => say(`Waking the brain: <b>${Math.round(f * 27)}</b> of 27 MB`));
    say(`Wiring ${data.nnz.toLocaleString()} connections on your GPU`);
    const world = new ContainerWorld(data.meta.chemistry);
    const sim = await Simulation.create(data, world, { flies: 1, seed: (Math.random() * 1e9) >>> 0 });
    sim.flies[0].hunger = new Hunger(0.6);
    sim.start();
    live = { sim, lastT: 0 };
    liveEl.classList.add('on');
    runBtn.textContent = 'Pause'; runBtn.hidden = false;
    runBtn.onclick = () => {
      sim.running = !sim.running; live.userPaused = !sim.running;
      runBtn.textContent = sim.running ? 'Pause' : 'Resume';
      liveEl.classList.toggle('on', sim.running);
      if (!sim.running) say('Paused. The brain holds its state until you resume.');
    };
    document.addEventListener('visibilitychange', () => { if (!live.userPaused) sim.running = !document.hidden; });
    say('Live. Neurons light up as they spike.');
    poll();
  } catch (e) {
    console.warn('live brain did not start:', e);
    say(`The live brain did not start (${e.message}). The positions shown are still real.`);
  }
}

async function poll() {
  const { sim } = live;
  if (sim.running && visible) {
    try {
      const counts = await sim.brain.fired(0);
      if (counts && sim.running) {
        let n = 0;
        for (let i = 0; i < counts.length; i++) if (counts[i]) { n++; const p = pointOf[i]; if (p >= 0) glow[p] = 1; }
        const span = sim.time - live.lastT; live.lastT = sim.time;
        if (span > 0 && sim.time > 2) say(`<b>${n.toLocaleString()}</b> neurons fired in the last ${span.toFixed(2)} s, while the brain walks a fly around a table with fruit, out of view.`);
        else if (sim.time <= 2) say('Live. The brain is settling.');
      }
    } catch { /* GPU busy */ }
  }
  setTimeout(poll, 140);
}

const adapter = navigator.gpu ? await navigator.gpu.requestAdapter().catch(() => null) : null;
if (!adapter) {
  say('Static view: this browser has no WebGPU, so the brain is not running here. Each dot is one neuron, at its real position.');
} else {
  const roomy = matchMedia('(min-width: 961px) and (pointer: fine)').matches;
  const saveData = navigator.connection?.saveData;
  if (roomy && !reduceMotion && !saveData) wake();
  else {
    runBtn.textContent = 'Start the live brain (27 MB)';
    runBtn.hidden = false;
    runBtn.onclick = wake;
  }
}
