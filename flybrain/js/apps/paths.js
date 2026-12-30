// Find a path: the visitor draws bridges of light between two glass slides over a dark void;
// a fly driven only by its connectome tries to cross to a banana. Attempts are counted, never coached.
import { boot, ready, toast } from '../view/boot.js';
import { THREE, createStage, toThree, loadGLB, fitModel, FlyModel, Trail, labelSprite } from '../view/stage.js';
import { MotorPanel, EyeView, panel, readout } from '../view/hud.js';
import { Simulation } from '../fly/sim.js';
import { colors, rgba } from '../view/theme.js';
import { Trials, ARENA, START, GOAL, LIMIT_S, SETTLE_S, BREEZE, defaultPath } from '../fly/pathworld.js';
import { ScentedPathWorld, SCENTS, PUNISH, REWARD, Reinforcer, createLearningSim, compLabel, twoPathLayout, trainingLayout, TRAIN, forkLayout } from './paths-learning.js';

const $ = (id) => document.getElementById(id);
const C = colors();                                              // theme tokens (css/lab.css)
const FAST_N = 8, SENSES = { groundContactHz: 40 }, VIS = 6;      // VIS: glass texture px per mm

const data = await boot('Find a path', 'Draw a bridge of light from one glass slide to another. A fruit fly, driven only by its full connectome, tries to cross to a banana.');
const world = new ScentedPathWorld(data.meta.chemistry);
world.addPath(defaultPath(), 8);
const trials = new Trials(world);
const seed = () => (Math.random() * 1e9) >>> 0;
const sims = { watch: await Simulation.create(data, world, { flies: 1, seed: seed(), senses: SENSES }), fast: null };
let mode = 'watch', sim = sims.watch, playing = true, learning = false, forkArr = -1;
sim.onTick = (s) => trials.update(s);
const reinforcer = new Reinforcer();
trials.onRecord = (rec, fly) => { if (learning) reinforcer.record(sim, rec, fly, world); };

// ---------------------------------------------------------------- scene
const portrait = innerWidth < innerHeight;
// portrait (phones): look along the arena from behind the start slide, aimed so the scene sits above the bottom panel
const VIEW = portrait ? { pos: [-250, 175, 0.01], target: [-66, -20, 0] } : { pos: [0, 128, 118], target: [0, -6, 4] };
const TOP = portrait ? { pos: [-70.01, 380, 0], target: [-70, 0, 0] } : { pos: [0, 205, 0.01], target: [0, 0, 0] };
const stage = createStage($('stage'), { background: C.hex.slide, camera: VIEW.pos, fog: [240, 560] });
const { scene } = stage;
stage.controls.target.set(...VIEW.target);

// the void: a faint bench far below, lost in fog
const floor = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshStandardMaterial({ color: C.hex.well, roughness: 1 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -70; scene.add(floor);
const grid = new THREE.GridHelper(800, 80, C.hex.gridHi, C.hex.grid);
grid.position.y = -69.8; grid.material.transparent = true; grid.material.opacity = 0.55; scene.add(grid);

// glass slides (thickness; their tops are painted by the glass texture)
const slideMat = new THREE.MeshStandardMaterial({ color: C.hex.soma, roughness: 0.2, transparent: true, opacity: 0.5 });
const edgeMat = new THREE.LineBasicMaterial({ color: C.hex.tubeHi, transparent: true, opacity: 0.55 });
const slideMeshes = [START, GOAL].map((s) => {
  const geo = new THREE.BoxGeometry(s.w, 1.6, s.h), m = new THREE.Mesh(geo, slideMat);
  m.position.set(s.x, -0.8, -s.y); m.receiveShadow = true; scene.add(m);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat); e.position.copy(m.position); scene.add(e);
  return [m, e];
});
const startLabel = labelSprite('start'); startLabel.position.copy(toThree(START.x, START.y + START.h / 2 + 3, 4)); scene.add(startLabel);

// walkable glass: one texture painted from the same shapes the physics uses
const vis = document.createElement('canvas'); vis.width = ARENA.width * VIS; vis.height = ARENA.height * VIS;
const glassTex = new THREE.CanvasTexture(vis); glassTex.colorSpace = THREE.SRGBColorSpace; glassTex.anisotropy = 4;
const glass = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.width, ARENA.height), new THREE.MeshStandardMaterial({
  map: glassTex, transparent: true, depthWrite: false, roughness: 0.3, emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.2 }));
glass.rotation.x = -Math.PI / 2; glass.position.y = 0.02; glass.receiveShadow = true; scene.add(glass);
let preview = null;          // stroke being drawn: { pts, width }

function paintGlass() {
  const g = vis.getContext('2d'), r = VIS;
  const X = (x) => (x + ARENA.width / 2) * r, Y = (y) => (ARENA.height / 2 - y) * r;
  g.clearRect(0, 0, vis.width, vis.height);
  const shapes = (inset, color) => {
    g.fillStyle = g.strokeStyle = color; g.lineCap = g.lineJoin = 'round';
    for (const s of [world.start, world.goal]) g.fillRect(X(s.x - s.w / 2) + inset * r, Y(s.y + s.h / 2) + inset * r, (s.w - 2 * inset) * r, (s.h - 2 * inset) * r);
    for (const p of world.paths) {
      g.lineWidth = Math.max(0.5, p.width - 2 * inset) * r;
      g.beginPath(); g.moveTo(X(p.pts[0][0]), Y(p.pts[0][1]));
      for (const [x, y] of p.pts) g.lineTo(X(x), Y(y));
      g.stroke();
    }
  };
  g.save(); g.shadowColor = rgba(C.tubeHi, 0.55); g.shadowBlur = 18; shapes(0, C.ink); g.restore();   // halo + bright rim
  shapes(0.45, C.tubeHi);                                                                                   // glass body
  if (world.scented) for (const p of world.paths) {                                                          // scent tint
    g.strokeStyle = rgba(C[SCENTS[world.scentOf(p)].color], 0.55); g.lineWidth = Math.max(0.5, p.width - 0.9) * r; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(X(p.pts[0][0]), Y(p.pts[0][1]));
    for (const [x, y] of p.pts) g.lineTo(X(x), Y(y));
    g.stroke();
  }
  g.globalCompositeOperation = 'source-atop';                                                                // etched 5 mm grid
  g.strokeStyle = rgba(C.tube, 0.4); g.lineWidth = 1.2;
  g.beginPath();
  for (let x = -ARENA.width / 2; x <= ARENA.width / 2; x += 5) { g.moveTo(X(x), 0); g.lineTo(X(x), vis.height); }
  for (let y = -ARENA.height / 2; y <= ARENA.height / 2; y += 5) { g.moveTo(0, Y(y)); g.lineTo(vis.width, Y(y)); }
  g.stroke();
  g.globalCompositeOperation = 'source-over';
  if (preview && preview.pts.length) {
    g.strokeStyle = rgba(C.spike, 0.75); g.lineWidth = preview.width * r; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.moveTo(X(preview.pts[0][0]), Y(preview.pts[0][1]));
    for (const [x, y] of preview.pts) g.lineTo(X(x) + 0.01, Y(y));
    g.stroke();
  }
  glassTex.needsUpdate = true;
}

// path letters floating above each path
const pathLabels = new THREE.Group(); scene.add(pathLabels);
function syncPathLabels() {
  for (const s of pathLabels.children) { s.material.map.dispose(); s.material.dispose(); }
  pathLabels.clear();
  for (const p of world.paths) {
    const [x, y] = p.pts[Math.floor(p.pts.length / 2)];
    const s = labelSprite(`path ${p.label}`, { width: 30 }); s.position.copy(toThree(x, y, 4)); pathLabels.add(s);
  }
}

// banana on the goal slide
const banana = world.banana;
let bananaView = null;
loadGLB('assets/food/banana.glb').then((proto) => {
  const { model, height } = fitModel(proto, 2 * banana.radius);
  const label = labelSprite('goal · ripe banana', { width: 40 });
  bananaView = { model, label, height, base: model.position.clone() };
  scene.add(model); scene.add(label); placeGoal();
});
/** Goal slide, banana and its label follow world.goal (the training layout moves the goal slide). */
function placeGoal() {
  for (const o of slideMeshes[1]) o.position.set(world.goal.x, -0.8, -world.goal.y);
  if (bananaView) {
    bananaView.model.position.copy(bananaView.base).add(toThree(banana.x, banana.y));
    bananaView.label.position.copy(toThree(banana.x, banana.y, bananaView.height + 6));
  }
}

// odor overlay (amber smell channel), as on the container page
const odorTex = new THREE.DataTexture(new Uint8Array(64 * 38 * 4), 64, 38);
odorTex.magFilter = odorTex.minFilter = THREE.LinearFilter;
const odorPlane = new THREE.Mesh(new THREE.PlaneGeometry(ARENA.width, ARENA.height), new THREE.MeshBasicMaterial({ map: odorTex, transparent: true, depthWrite: false }));
odorPlane.rotation.x = -Math.PI / 2; odorPlane.position.y = 0.15; odorPlane.renderOrder = 2; scene.add(odorPlane);
let showOdor = true;
function refreshOdor() {
  if (!showOdor) return;
  const f = world.odorField(64), img = odorTex.image;
  if (img.width !== f.nx || img.height !== f.ny) { img.width = f.nx; img.height = f.ny; img.data = new Uint8Array(f.nx * f.ny * 4); }
  for (let j = 0; j < f.ny; j++) for (let i = 0; i < f.nx; i++) {
    const v = Math.min(1, f.grid[j * f.nx + i] / 1.2), k = ((f.ny - 1 - j) * f.nx + i) * 4;
    img.data[k] = 242; img.data[k + 1] = 150 + 34 * v; img.data[k + 2] = 75 - 40 * v;
    img.data[k + 3] = Math.min(150, 255 * Math.sqrt(v) * 0.55);
  }
  odorTex.needsUpdate = true;
}
setInterval(refreshOdor, 1500);

// flies: one in Watch mode, eight in Fast mode
const ringGeo = new THREE.RingGeometry(1.8, 2.2, 40);
function makeFly(color) {
  const model = new FlyModel(stage);
  const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; scene.add(ring);
  return { model, ring, trial: null };
}
const watchFly = makeFly(C.hex.spike);
const fastFlies = Array.from({ length: FAST_N }, (_, i) => makeFly(i === 0 ? C.hex.spike : C.hex.tubeHi));
const trail = new Trail(stage, C.hex.spike, 1500);

function showFly(v, fly, dt, t, isWatch) {
  if (v.trial !== fly.trial) { v.trial = fly.trial; v.model.snap(); if (isWatch) trail.clear(); }
  v.model.update(fly.body, dt, t);
  const g = v.model.group, st = fly.trial;
  let fall = 0;
  if (st?.ended === 'fall') fall = Math.min(1.8, (performance.now() - st.wall) / 1000);
  g.position.y -= 34 * fall * fall;
  v.model.inner.rotation.set(fall * 5, 0, fall * 3.2);
  v.ring.visible = !fall && !(isWatch && follow);
  v.ring.position.set(g.position.x, 0.2, g.position.z);
  v.ring.scale.setScalar(Math.max(1, stage.camera.position.distanceTo(g.position) / (isWatch ? 70 : 110)));
  v.ring.material.opacity = 0.35 + 0.25 * Math.sin(t * 4);
  if (isWatch && !fall) trail.push(fly.body.x, fly.body.y, 0.12);
}

// ---------------------------------------------------------------- panels (right rail: one fly's senses)
const right = $('right');
const attemptPanel = panel(right, 'This attempt', 'var(--spike)');
attemptPanel.insertAdjacentHTML('beforeend', `<div class="attempt"><div class="state" id="a-state">settling</div><span class="num" id="a-n"></span></div>`);
const timeSet = readout(attemptPanel, 'time', 'var(--spike)');
attemptPanel.insertAdjacentHTML('beforeend', `<div class="flies" id="a-flies" hidden></div><p class="note" id="a-note"></p>`);
const flyChips = Array.from({ length: FAST_N }, (_, i) => { const s = document.createElement('span'); s.textContent = `fly ${i + 1}`; $('a-flies').appendChild(s); return s; });

const legPanel = panel(right, 'Legs: feeling the ground', 'var(--touch)');
legPanel.insertAdjacentHTML('beforeend', `<div class="leg">${['front_leg_L', 'front_leg_R', 'mid_leg_L', 'mid_leg_R'].map((k) =>
  `<span id="leg-${k}">${k.replace('_leg_', ' ').replace('mid', 'middle').replace('_L', ' L').replace(' L', ' left').replace(' R', ' right')}</span>`).join('')}</div>
  <p class="note">Green: the leg stands on glass (bristles fire 40 Hz). Red: it is over the edge and its bristles are silent.</p>`);

const smell = panel(right, 'Smell: antenna glomeruli', 'var(--smell)');
smell.insertAdjacentHTML('beforeend', '<div class="colhead"><span></span><span>left</span><span>right</span></div>');
const glom = data.meta.chemistry.glomeruli.map((gname) => {
  const row = document.createElement('div');
  row.className = 'readout pair'; row.style.setProperty('--ch', 'var(--smell)');
  row.innerHTML = `<span class="label">${gname}</span><div class="bar"><i></i></div><div class="bar"><i></i></div>`;
  smell.appendChild(row);
  return row.querySelectorAll('i');
});
const scentRows = Object.entries(SCENTS).map(([k, sc]) => {
  const row = document.createElement('div');
  row.className = 'readout pair'; row.style.setProperty('--ch', `var(--${sc.color})`); row.hidden = true;
  row.title = `${sc.name}: glomeruli ${sc.glomeruli.join(', ')} (${sc.receptors})`;
  row.innerHTML = `<span class="label">path ${k}</span><div class="bar"><i></i></div><div class="bar"><i></i></div>`;
  smell.appendChild(row);
  return { k, row, bars: row.querySelectorAll('i'), g: sc.glomeruli[0] };
});
smell.insertAdjacentHTML('beforeend', '<p class="note">DM1, DM2 and DM4 respond most to banana esters.</p>');
const eyePanel = panel(right, 'Vision: what the fly sees', 'var(--vision)');
const eye = new EyeView(eyePanel);
const motorPanel = new MotorPanel(right, { regions: false });

// ---------------------------------------------------------------- left rail: paths + results
let drawWidth = 8, drawing = false, follow = false;

function pathsChanged(msg) {
  trials.reset(); reinforcer.reset();
  placeGoal(); refreshOdor(); paintGlass(); syncPathLabels(); listPaths(); drawResults(true);
  if (msg) toast(msg);
}
function listPaths() {
  const ul = $('pathlist');
  ul.innerHTML = world.paths.length
    ? world.paths.map((p) => `<li><b>${p.label}</b>${p.width} mm wide${world.scented ? ` · <span style="color: var(--${SCENTS[world.scentOf(p)].color})">${SCENTS[world.scentOf(p)].name}</span>` : ''}</li>`).join('')
    : '<li class="empty">No paths: the slides are islands</li>';
  const link = $('link');
  link.textContent = world.connected ? 'Start and goal are connected' : 'Not connected: every attempt must end in a fall or time out';
  link.style.setProperty('--c', world.connected ? 'var(--touch)' : 'var(--danger)');
  $('b-undo').disabled = $('b-clear').disabled = !world.paths.length;
}

function setDrawing(on) {
  drawing = on;
  $('b-draw').classList.toggle('on', on); $('b-draw').classList.toggle('primary', !on);
  $('b-draw').textContent = on ? 'Drawing: drag on the scene' : 'Draw a path';
  document.body.classList.toggle('drawing', on);
  stage.controls.mouseButtons.LEFT = on ? null : THREE.MOUSE.ROTATE;
  stage.controls.mouseButtons.RIGHT = on ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN;
  stage.controls.touches.ONE = on ? null : THREE.TOUCH.ROTATE;
  if (on) toast('Drag from the start slide to the goal slide');
}
$('b-draw').onclick = () => setDrawing(!drawing);
$('b-undo').onclick = () => { world.removeLastPath(); pathsChanged('Last path removed; results reset'); };
$('b-clear').onclick = () => { world.clearPaths(); pathsChanged('Paths cleared; results reset'); };
document.querySelectorAll('#width button').forEach((b) => b.onclick = () => {
  drawWidth = +b.dataset.w;
  document.querySelectorAll('#width button').forEach((x) => x.classList.toggle('on', x === b));
  if (!drawing) setDrawing(true);
});

const el = stage.renderer.domElement;
let paintQueued = false;
const queuePaint = () => { if (!paintQueued) { paintQueued = true; requestAnimationFrame(() => { paintQueued = false; paintGlass(); }); } };
el.addEventListener('pointerdown', (e) => {
  if (!drawing || e.button !== 0) return;
  const p = stage.groundPoint(e); if (!p) return;
  preview = { pts: [[p.x, p.y]], width: drawWidth };
  el.setPointerCapture(e.pointerId); queuePaint();
});
el.addEventListener('pointermove', (e) => {
  if (!preview) return;
  const p = stage.groundPoint(e); if (!p) return;
  const last = preview.pts[preview.pts.length - 1];
  if (Math.hypot(p.x - last[0], p.y - last[1]) > 0.8) { preview.pts.push([p.x, p.y]); queuePaint(); }
});
function finishStroke() {
  if (!preview) return;
  const pts = preview.pts; preview = null;
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  if (len < 4) { paintGlass(); toast('Too short: drag a longer line'); return; }
  const p = world.addPath(pts, drawWidth);
  setDrawing(false);
  pathsChanged(world.connected ? `Path ${p.label} added; results reset` : `Path ${p.label} added, but start and goal are not connected yet`);
}
el.addEventListener('pointerup', finishStroke);
el.addEventListener('pointercancel', finishStroke);

// results
const fmtS = (s) => `${s.toFixed(1)} s`;
let shownRecords = -1;
function drawResults(force = false) {
  const R = trials.records;
  if (!force && R.length === shownRecords) return;
  shownRecords = R.length;
  const s = trials.summary();
  $('s-att').textContent = s.attempts; $('s-goal').textContent = s.goals; $('s-fall').textContent = s.falls; $('s-time').textContent = s.timeouts;
  $('s-rate').textContent = s.attempts ? `${Math.round(100 * s.rate)}%` : '–';
  $('s-ttg').textContent = s.medianTime != null ? fmtS(s.medianTime) : '–';
  const paths = Object.entries(s.byPath);
  $('s-path').innerHTML = paths.length ? 'Successes by path: ' + paths.map(([k, v]) => `<b>${k === '–' ? 'no path' : k}</b> ${v}`).join(' · ')
    : s.attempts ? 'No successes yet.' : 'Attempts appear here as they end.';
  drawChart();
}

const OUTCOME = { goal: ['var(--touch)', 'reached the goal'], fall: ['var(--danger)', 'fell'], timeout: ['var(--dim)', 'timed out'] };
const svg = $('chart-svg'), tip = $('chart-tip');
let chartGeom = null;
function drawChart() {
  const R = trials.records, n = R.length, W = svg.clientWidth || 240, H = 132;
  const L = 30, Rp = 6, T = 6, plotH = 84, stripY = T + plotH + 7, stripH = 8, x0 = L, x1 = W - Rp;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const y = (v) => T + plotH * (1 - v);
  const x = (i) => n <= 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (n - 1);
  let h = '';
  for (const v of [0, 0.5, 1]) h += `<line class="grid" x1="${x0}" x2="${x1}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 5}" y="${y(v) + 3.5}" text-anchor="end">${v * 100}%</text>`;
  if (!n) h += `<text x="${(x0 + x1) / 2}" y="${T + plotH / 2 + 4}" text-anchor="middle">no attempts yet</text>`;
  else {
    let goals = 0, d = '';
    R.forEach((r, i) => { goals += r.outcome === 'goal'; d += `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(goals / (i + 1)).toFixed(1)}`; });
    if (n === 1) d += `L${(x(0) + 0.1).toFixed(1)},${y(goals).toFixed(1)}`;
    h += `<path class="rate" d="${d}"/>`;
    const step = n <= 1 ? 8 : (x1 - x0) / (n - 1), bw = Math.max(1, Math.min(8, step - 2));
    R.forEach((r, i) => { h += `<rect x="${(x(i) - bw / 2).toFixed(1)}" y="${stripY}" width="${bw.toFixed(1)}" height="${stripH}" rx="${Math.min(2, bw / 2)}" style="fill:${OUTCOME[r.outcome][0]}"/>`; });
    h += `<text x="${x0}" y="${H - 4}">1</text><text x="${(x0 + x1) / 2}" y="${H - 4}" text-anchor="middle">attempt</text><text x="${x1}" y="${H - 4}" text-anchor="end">${n}</text>`;
    h += `<line class="cross" id="cross" x1="0" x2="0" y1="${T}" y2="${stripY + stripH}" visibility="hidden"/>`;
  }
  h += `<rect x="${x0 - 6}" y="0" width="${x1 - x0 + 12}" height="${H}" fill="transparent" id="hit"/>`;
  svg.innerHTML = h;
  chartGeom = { x, n, x0, x1 };
}
svg.addEventListener('pointermove', (e) => {
  const g = chartGeom; if (!g || !g.n) return;
  const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * (svg.viewBox.baseVal.width / r.width);
  const i = g.n <= 1 ? 0 : Math.max(0, Math.min(g.n - 1, Math.round((px - g.x0) / (g.x1 - g.x0) * (g.n - 1))));
  const rec = trials.records[i], goals = trials.records.slice(0, i + 1).filter((q) => q.outcome === 'goal').length;
  const cross = $('cross'); cross.setAttribute('x1', g.x(i)); cross.setAttribute('x2', g.x(i)); cross.setAttribute('visibility', 'visible');
  tip.hidden = false;
  tip.innerHTML = `<b>Attempt ${rec.n}</b>: ${OUTCOME[rec.outcome][1]} at ${fmtS(rec.t)}${rec.path ? ` via path ${rec.path}` : ''}<br>success rate so far <b>${Math.round(100 * goals / (i + 1))}%</b>`;
  tip.style.left = `${Math.max(90, Math.min(r.width - 90, g.x(i) * r.width / svg.viewBox.baseVal.width))}px`;
});
svg.addEventListener('pointerleave', () => { tip.hidden = true; $('cross')?.setAttribute('visibility', 'hidden'); });
addEventListener('resize', () => drawChart());

// ---------------------------------------------------------------- learning mode panel
function showLearning() {
  $('learn-off').hidden = learning; $('learn-on').hidden = !learning;
  $('weights').innerHTML = ''; weightRows = null;
  drawLearning(true);
}
$('b-two').onclick = () => {
  world.clearPaths(); world.setGoalX(); world.rewardedScent = null; forkArr = -1;
  for (const p of twoPathLayout()) world.addPath(p.pts, p.width);
  pathsChanged('Two paths: A is narrow and wavy, B is wide and straight. Results reset; memories kept.');
};
$('b-train').onclick = () => {
  world.clearPaths(); world.rewardedScent = null; forkArr = -1;
  for (const p of trainingLayout(world)) world.addPath(p.pts, p.width);
  pathsChanged(`Training path: ${TRAIN.width} mm wide, ${TRAIN.gap} mm gap. Easy on purpose, so the reward can happen. Results reset; memories kept.`);
};
function useFork(arr) {
  forkArr = arr % 4;
  const L = forkLayout(world, forkArr);
  world.setLayout(L.paths, L.rewardedScent);
  pathsChanged(`Fork ${forkArr + 1}/4: ${L.label}. Press again for the next arrangement. Results reset; memories kept.`);
}
$('b-fork').onclick = () => useFork(forkArr + 1);
$('b-forget').onclick = () => {
  sim.brain.plastic?.resetMemory();
  reinforcer.reset(); trials.reset(); drawResults(true); drawLearning(true);
  toast('Memory reset: every synapse is back to its connectome weight.');
};

let shownLearn = -1;
function drawLearning(force = false) {
  if (!learning) return;
  const n = reinforcer.records.length;
  if (!force && n === shownLearn) return;
  shownLearn = n;
  const B = reinforcer.blocks(5), svgL = $('lchart-svg'), W = svgL.clientWidth || 240, H = 132;
  const L0 = 30, x1 = W - 6, T = 6, plotH = 96;
  svgL.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const nb = Math.max(B.learner.length, B.control.length, 2);
  const x = (i) => L0 + (x1 - L0) * i / (nb - 1), y = (v) => T + plotH * (1 - v);
  let h = '';
  for (const v of [0, 0.5, 1]) h += `<line class="grid" x1="${L0}" x2="${x1}" y1="${y(v)}" y2="${y(v)}"/><text x="${L0 - 5}" y="${y(v) + 3.5}" text-anchor="end">${v * 100}%</text>`;
  const line = (arr, key, cls) => {
    const pts = arr.map((b, i) => b[key] == null ? null : `${x(i).toFixed(1)},${y(b[key]).toFixed(1)}`).filter(Boolean);
    if (pts.length === 1) pts.push(pts[0].replace(/^([\d.]+)/, (m) => (+m + 0.5).toFixed(1)));
    return pts.length ? `<polyline class="${cls}" points="${pts.join(' ')}"/>` : '';
  };
  const ck = world.rewardedScent ? 'choiceR' : 'choiceA';
  h += line(B.learner, 'success', 'lrn') + line(B.learner, ck, 'chA');
  const fastL = mode === 'fast';
  if (fastL) h += line(B.control, 'success', 'ctrl') + line(B.control, ck, 'chAc');
  if (!B.learner.length) h += `<text x="${(L0 + x1) / 2}" y="${T + plotH / 2 + 4}" text-anchor="middle">first point after 5 attempts${fastL ? ' per group' : ''}</text>`;
  h += `<text x="${L0}" y="${H - 4}">block 1</text><text x="${x1}" y="${H - 4}" text-anchor="end">${nb}</text>`;
  svgL.innerHTML = h;
  $('lchart-key').innerHTML = `<span style="--c: var(--spike)">success${fastL ? ', learners' : ''}</span><span style="--c: var(--smell)">${world.rewardedScent ? 'chose the rewarded branch' : 'chose path A'}</span>` +
    (fastL ? `<span style="--c: var(--dim)">dashed: controls</span>` : '');
}

let weightRows = null;
async function updateWeights() {
  const P = sim.brain.plastic;
  if (!learning || !P) return;
  const all = await P.summary(); if (!all) return;
  const S = all[0], comps = P.comps;
  if (!weightRows) {
    const box = $('weights'); box.innerHTML = '';
    weightRows = [];
    for (const val of ['punishment', 'reward']) {
      box.insertAdjacentHTML('beforeend', `<div class="grp">${val === 'punishment' ? 'PPL1 compartments (punishment)' : 'PAM compartments (reward)'}</div>`);
      comps.forEach((c, k) => {
        if (c.valence !== val || c.n < 50) return;
        const row = document.createElement('div');
        row.className = 'w'; row.style.setProperty('--c', val === 'punishment' ? 'var(--danger)' : 'var(--touch)');
        row.title = `${c.type}: ${c.n} plastic synapses`;
        row.innerHTML = `<span>${compLabel(c.comp)}</span><div class="bar"><i></i></div><span class="num"></span><span class="da"></span>`;
        box.appendChild(row);
        weightRows.push({ k, bar: row.querySelector('i'), num: row.querySelector('.num'), da: row.querySelector('.da') });
      });
    }
  }
  const maxW = Math.max(0.05, ...weightRows.map((r) => S.weakened[r.k]));
  for (const r of weightRows) {
    r.bar.style.width = `${100 * S.weakened[r.k] / maxW}%`;
    r.num.textContent = `${(100 * S.weakened[r.k]).toFixed(1)}%`;
    r.da.classList.toggle('on', S.dopamine[r.k] > 5);
  }
  const pulse = reinforcer.active(sim, 0);
  $('w-state').textContent = pulse === 'punishment' ? '· PPL1 firing (punishment)' : pulse === 'reward' ? '· PAM firing (reward)' : sim.learners && !sim.learners[0] ? '' : '';
}

// ---------------------------------------------------------------- transport
function setPlaying(on) { playing = on; sim.running = on; $('b-play').textContent = on ? 'Pause' : 'Play'; }
$('b-play').onclick = () => setPlaying(!playing);
let watchSpeed = 1;
document.querySelectorAll('#speed button').forEach((b) => b.onclick = () => {
  watchSpeed = +b.dataset.speed;
  if (mode === 'watch') sim.speed = watchSpeed;
  document.querySelectorAll('#speed button').forEach((x) => x.classList.toggle('on', x === b));
});

let switching = false;
async function setMode(m, learn = learning) {
  if ((m === mode && learn === learning) || switching) return;
  switching = true;
  document.querySelectorAll('#mode button').forEach((x) => { x.classList.toggle('on', x.dataset.mode === m); x.disabled = true; });
  $('b-learn').disabled = true;
  trials.abandon(sim); sim.running = false;
  const key = learn ? `${m}-L` : m;
  if (!sims[key]) {
    const n = m === 'fast' ? FAST_N : 1;
    toast(learn ? `Wiring ${n === 1 ? 'a brain' : `${n} brains`} with plastic mushroom-body synapses…` : `Wiring ${n} brains on the GPU…`);
    await new Promise((r) => setTimeout(r, 30));
    if (learn) {
      // Fast ×8: flies 1–4 learn, flies 5–8 are controls (same scents and dopamine, synapses frozen)
      sims[key] = await createLearningSim(data, world, { flies: n, seed: seed(), senses: SENSES, pipeline: m === 'fast',
        learners: n === 1 ? [true] : Array.from({ length: n }, (_, i) => i < n / 2) });
      sims[key].onTick = (s) => { trials.update(s); reinforcer.update(s); };
    } else {
      sims[key] = await Simulation.create(data, world, { flies: FAST_N, seed: seed(), senses: SENSES, pipeline: true });
      sims[key].onTick = (s) => trials.update(s);
    }
  }
  if (learn !== learning) { trials.reset(); reinforcer.reset(); }
  mode = m; learning = learn; sim = sims[key];
  world.scented = learn; world.version++;
  paintGlass(); listPaths(); drawResults(true); showLearning();
  sim.speed = m === 'fast' ? 64 : watchSpeed;
  trials.fallPause = learn ? 1.4 : m === 'fast' ? 0.4 : 1.2; trials.endPause = learn ? 1.4 : m === 'fast' ? 0.3 : 1.0;
  sim.running = playing; sim.start();
  $('speed').hidden = m === 'fast';
  watchFly.model.group.visible = watchFly.ring.visible = m === 'watch';
  for (const v of fastFlies) v.model.group.visible = v.ring.visible = m === 'fast';
  trail.line.visible = m === 'watch';
  $('a-flies').hidden = m !== 'fast';
  attemptPanel.querySelector('h2').lastChild.textContent = m === 'fast' ? `${FAST_N} flies at once` : 'This attempt';
  document.querySelectorAll('#mode button').forEach((x) => { x.disabled = false; });
  $('b-learn').disabled = false; $('b-learn').classList.toggle('on', learn);
  if (learn) toast(m === 'fast' ? 'Learning on. Flies 1–4 can learn; flies 5–8 are controls with frozen synapses.' : 'Learning on: scented paths, dopamine after a fall or a success.');
  else if (m === 'fast') toast(`${FAST_N} independent brains, each on its own attempt. Panels show fly 1. Fast mode overlaps brain and body work, adding 10 ms of reaction delay.`);
  switching = false;
}
document.querySelectorAll('#mode button').forEach((b) => b.onclick = () => setMode(b.dataset.mode));
$('b-learn').onclick = () => setMode(mode, !learning);
for (const v of fastFlies) v.model.group.visible = v.ring.visible = false;

// camera: top view toggle with a short glide
let topView = false, glide = null;
function glideTo(view) { glide = { pos: new THREE.Vector3(...view.pos), target: new THREE.Vector3(...view.target), t: 0 }; }
$('b-top').onclick = () => { topView = !topView; follow = false; $('b-follow').classList.remove('on'); $('b-top').classList.toggle('on', topView); glideTo(topView ? TOP : VIEW); };
$('b-follow').onclick = () => {
  follow = !follow; $('b-follow').classList.toggle('on', follow);
  if (!follow) glideTo(topView ? TOP : VIEW);
};
$('b-odor').onclick = () => { showOdor = !showOdor; odorPlane.visible = showOdor; $('b-odor').classList.toggle('on', showOdor); refreshOdor(); };
$('b-breeze').onclick = () => {
  world.wind.speed = world.wind.speed ? 0 : BREEZE;
  $('b-breeze').classList.toggle('on', !!world.wind.speed);
  world.version++; trials.reset(); drawResults(true); refreshOdor();
  toast(world.wind.speed ? 'Breeze on: the banana smell drifts toward the start. Results reset.' : 'Breeze off: only a faint halo of smell near the banana. Results reset.');
};
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  if (e.key === ' ' && e.target === document.body) { e.preventDefault(); $('b-play').click(); }
  if (e.key === 'Escape' && drawing) setDrawing(false);
  if ((e.ctrlKey || e.metaKey) && e.key === 'z' && world.paths.length) { e.preventDefault(); $('b-undo').click(); }
});
// keep the left rail clear of a wrapped transport bar on phones
new ResizeObserver(() => document.documentElement.style.setProperty('--tb', `${$('transport').offsetHeight}px`)).observe($('transport'));

// ---------------------------------------------------------------- loops
const camOffset = new THREE.Vector3();
stage.onFrame((dt, t) => {
  if (mode === 'watch') showFly(watchFly, sim.flies[0], dt, t, true);
  else sim.flies.forEach((f, i) => showFly(fastFlies[i], f, dt, t, false));
  const lead = (mode === 'watch' ? watchFly : fastFlies[0]).model;
  if (follow) {
    const h = lead.shown?.heading ?? 0;
    camOffset.set(-Math.cos(h) * 10, 6, Math.sin(h) * 10);
    stage.camera.position.lerp(lead.group.position.clone().add(camOffset).setY(Math.max(4, lead.group.position.y + 6)), 1 - Math.exp(-dt * 3));
    stage.controls.target.lerp(lead.group.position, 1 - Math.exp(-dt * 6));
  } else if (glide) {
    glide.t += dt; const k = 1 - Math.exp(-dt * 5);
    stage.camera.position.lerp(glide.pos, k); stage.controls.target.lerp(glide.target, k);
    if (glide.t > 1.4) glide = null;
  }
});

let learnTick = 0;
const STATE = { goal: ['reached the goal', 'var(--touch)'], fall: ['fell', 'var(--danger)'], timeout: ['time is up', 'var(--dim)'] };
function attemptState(fly) {
  const st = fly.trial;
  if (!st) return ['starting', 'var(--dim)'];
  if (st.ended) return STATE[st.ended];
  if (sim.time - st.t0 < SETTLE_S) return ['settling', 'var(--dim)'];
  return ['walking', 'var(--spike)'];
}
setInterval(() => {
  const fly = sim.flies[0], st = fly.trial, s = fly.sensed;
  $('t-mode').textContent = mode === 'watch' ? `Watch · attempt ${trials.records.length + 1}` : `Fast · ${FAST_N} flies`;
  $('t-sim').textContent = sim.time.toFixed(1);
  $('t-rt').textContent = sim.wallRatio ? sim.wallRatio.toFixed(2) : '–';
  const [label, color] = attemptState(fly);
  $('a-state').textContent = mode === 'fast' ? `fly 1 ${label}` : label; $('a-state').style.setProperty('--st', color);
  const t = st ? (st.ended ? 0 : sim.time - st.t0) : 0;
  timeSet(t, t / LIMIT_S, `${t.toFixed(0)} / ${LIMIT_S} s`);
  $('a-n').textContent = `${trials.records.length} done`;
  $('a-note').textContent = mode === 'fast'
    ? 'Every brain is a separate instance of the same connectome. They do not see or smell each other.'
    : 'One fly at a time, at the speed you choose. Switch to Fast ×8 to collect attempts quickly.';
  if (mode === 'fast') sim.flies.forEach((f, i) => {
    const [l] = attemptState(f), chip = flyChips[i];
    chip.className = f.trial?.ended || ''; chip.title = l;
  });
  if (s) {
    for (const k of ['front_leg_L', 'front_leg_R', 'mid_leg_L', 'mid_leg_R']) {
      const on = s.ground?.[k], node = $(`leg-${k}`);
      node.className = !fly.alive ? '' : on ? 'on' : 'off';
    }
    glom.forEach((bars, i) => { bars[0].style.width = `${s.ornL[i] * 100}%`; bars[1].style.width = `${s.ornR[i] * 100}%`; });
    const b = fly.body, ant = [b.point(b.antennaForward, b.antennaSpread), b.point(b.antennaForward, -b.antennaSpread)].map(([x, y]) => world.extraOdorAt(x, y));
    for (const r of scentRows) {
      r.row.hidden = !learning;
      if (learning) r.bars.forEach((bar, j) => { bar.style.width = `${(ant[j]?.[r.g] || 0) * 100}%`; });
    }
    eye.draw(sim.sensesOf(0).eyeView());
  }
  motorPanel.update(fly, st ? sim.time - st.t0 : 0);
  drawResults();
  if (learning) { drawLearning(); if (++learnTick % 5 === 0) updateWeights(); }
}, 100);

paintGlass(); syncPathLabels(); listPaths(); drawResults(true); refreshOdor();
sim.start();
ready();
{
  const q = new URLSearchParams(location.search);
  if (q.get('learn') === '1') {
    if (q.get('fork')) useFork(Math.max(0, +q.get('fork') - 1));
    else if (q.get('train')) { world.clearPaths(); for (const p of trainingLayout(world)) world.addPath(p.pts, p.width); pathsChanged(); }
    else if (q.get('two') === '1') { world.clearPaths(); for (const p of twoPathLayout()) world.addPath(p.pts, p.width); pathsChanged(); }
    setMode(q.get('mode') === 'fast' ? 'fast' : 'watch', true);
  } else if (q.get('mode') === 'fast') setMode('fast');
}
