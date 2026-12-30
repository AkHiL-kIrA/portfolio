// The container: a fly roams a table with food, smelling, tasting, seeing and feeling its way.
// Scenes (glass box, kitchen, orchard, lab dish, picnic), ageing fruit, a lamp and day/night, a waved shadow,
// gusty wind, a string the visitor holds, and hunger. The world only does physics and decides what reaches the
// senses; every movement comes from the connectome's motor neurons.
import { boot, ready, toast } from '../view/boot.js';
import { THREE, createStage, toThree, loadGLB, fitModel, FlyModel, Trail, labelSprite } from '../view/stage.js';
import { SensesPanel, MotorPanel, BrainCloud, readout } from '../view/hud.js';
import { colors, rgba } from '../view/theme.js';
import { makeRipenable } from '../view/ripen.js';
import { assetUrl } from '../view/boot.js';
import { ContainerWorld, SCENES, PROPS, AGE_STAGES, WALL_HEIGHT } from '../fly/container.js';
import { Simulation, Hunger, Leash } from '../fly/sim.js';

const $ = (id) => document.getElementById(id);
const C = colors();
const Q = new URLSearchParams(location.search);
const DECAY_RATES = { 0: 0, slow: 1 / 90, fast: 1 / 12 };          // ripeness stages per sim second
const SCENE_NOTES = {
  glass: 'A 16 × 12 cm glass box with toy-size fruit (the apple is 16 mm across).',
  kitchen: 'An 18 × 13 cm patch of counter inside a low glass fence. Board and bowl are true size; fruit is shrunk to about half so it all fits.',
  orchard: 'Fallen leaves, a twig and pebbles at true size; fruit shrunk to about half. Some of it has been lying there a while.',
  lab: 'A true-size 90 mm petri dish of sugar agar, water drops, and two smelly baits. The agar itself has no smell here.',
  picnic: 'Gingham cloth, a plate of berries, a bowl and crumbs. Plate and bowl true size; fruit shrunk to about half.',
};

const data = await boot('The container', 'A fruit fly on a table with food. Its whole brain runs live in your browser, and nothing tells it where to go.');
const startScene = SCENES[Q.get('scene')] ? Q.get('scene') : 'glass';
const world = new ContainerWorld(data.meta.chemistry, { scene: startScene });
world.lamp.power = (Q.has('lamp') ? +Q.get('lamp') : 40) / 100;
world.daylight = (Q.has('day') ? +Q.get('day') : 100) / 100;
const sim = await Simulation.create(data, world, { flies: 1, seed: (Math.random() * 1e9) >>> 0 });
const fly = sim.flies[0];
fly.hunger = new Hunger(0.55);
[fly.body.x, fly.body.y] = world.flyStart;

// ---------------------------------------------------------------- stage
const stage = createStage($('stage'));
const { scene } = stage;
const hemi = scene.children.find((o) => o.isHemisphereLight);
const baseLights = { hemi: hemi?.intensity ?? 0.85, sun: stage.sun.intensity };
const bgDay = new THREE.Color(C.hex.scene), bgNight = new THREE.Color(C.hex.well);

function fitCamera() {
  const k = world.width / 160, dir = new THREE.Vector3(0, 140, 130);
  let dist = dir.length() * k;
  stage.controls.target.set(0, 0, 0);
  const aspect = innerWidth / innerHeight;
  if (aspect < 1.25) {                 // narrow screens: back off until the whole table fits across, lift it above the panels
    const half = Math.atan(Math.tan(Math.PI / 8) * aspect);
    dist = Math.min(520, (world.width / 2 + 8) / Math.tan(half));
  }
  stage.camera.position.copy(dir.normalize().multiplyScalar(dist));
  if (aspect < 0.8) { stage.controls.target.set(0, 0, dist * 0.18); stage.camera.position.z += dist * 0.18; }
  if (scene.fog) { scene.fog.near = Math.max(260 * k, dist * 1.1); scene.fog.far = Math.max(560 * k, dist * 2.4); }
}

// ---------------------------------------------------------------- table, walls, props (rebuilt per scene)
const texLoader = new THREE.TextureLoader();
const groundMats = {};
function glassTableTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#d9cdb8'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 9000; i++) {
    const v = 190 + Math.random() * 40 | 0;
    g.fillStyle = `rgba(${v},${v - 12},${v - 30},0.10)`;
    g.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 3); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const GROUND_FILES = {   // tile size and how many times it repeats across 180 mm (for visible, plausible detail)
  kitchen_wood: { rep: 0.9 }, orchard_soil: { rep: 0.8 }, lab_bench: { rep: 1.4 }, picnic_gingham: { rep: 2.4 },
};
function groundMaterial(kind) {
  if (groundMats[kind]) return groundMats[kind];
  if (kind === 'glass') return (groundMats[kind] = new THREE.MeshStandardMaterial({ map: glassTableTexture(), roughness: 0.95 }));
  const rep = GROUND_FILES[kind].rep, ar = world.height / world.width;
  const tex = (suffix, srgb) => {
    const t = texLoader.load(assetUrl(`assets/container/ground/${kind}_${suffix}.webp`));
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep * ar); t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const arm = tex('arm');
  const m = new THREE.MeshStandardMaterial({ map: tex('color', true), normalMap: tex('normal'), roughnessMap: arm, aoMap: arm, metalness: 0,
    color: kind === 'lab_bench' ? 0xb4b4b4 : 0xffffff });     // the bench texture is near white; ACES blows it out otherwise
  return (groundMats[kind] = m);
}

const room = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshStandardMaterial({ color: C.hex.floor, roughness: 1 }));
room.rotation.x = -Math.PI / 2; room.position.y = -0.6; room.receiveShadow = true; scene.add(room);
const table = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), groundMaterial('glass'));
table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
const wallGroup = new THREE.Group(); scene.add(wallGroup);
const wallMat = new THREE.MeshPhysicalMaterial({ color: C.hex.glassTint, transparent: true, opacity: 0.14, roughness: 0.05 });
const propGroup = new THREE.Group(); scene.add(propGroup);

/** Water and thin glass: a dark refracting rim and a brighter core, so drops read on a pale bench. */
function glassify(model, { rim = 0.18, alpha = 0.85 } = {}) {
  model.traverse((o) => {
    if (!o.isMesh || !o.material.transparent) return;
    const m = o.material = o.material.clone();
    const rimCol = m.color.clone().multiplyScalar(rim);
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uRimCol = { value: rimCol };
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uRimCol;')
        .replace('#include <opaque_fragment>', `float rimF = 1.0 - abs(dot(normalize(normal), normalize(vViewPosition)));
          outgoingLight = mix(outgoingLight, uRimCol, smoothstep(0.3, 0.95, rimF) * 0.85);
          diffuseColor.a = max(diffuseColor.a, smoothstep(0.35, 1.0, rimF) * ${alpha.toFixed(2)});
          #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => `glassify${rim}${alpha}`;
    o.castShadow = false;
  });
}

let propGen = 0;
async function makeProp(p, gen) {
  const proto = await loadGLB(`assets/container/${p.file}.glb`);
  if (gen !== propGen) return;
  const m = proto.clone(true);
  m.scale.setScalar(p.scale);
  m.traverse((o) => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });
  if (p.glass) glassify(m, { rim: 0.35, alpha: 0.6 });
  m.position.copy(toThree(p.x, p.y, p.z0)); m.rotation.y = p.yaw;
  m.userData.prop = p;
  propGroup.add(m);
}
function buildScene() {
  const W = world.width, H = world.height;
  table.geometry.dispose(); table.geometry = new THREE.PlaneGeometry(W, H);
  table.material = groundMaterial(world.groundKind);
  wallGroup.clear();
  const T = 0.6;
  for (const [sx, sz, px, pz] of [[W + T, T, 0, -H / 2], [W + T, T, 0, H / 2], [T, H, -W / 2, 0], [T, H, W / 2, 0]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, WALL_HEIGHT, sz), wallMat);
    m.position.set(px, WALL_HEIGHT / 2, pz); wallGroup.add(m);
  }
  odorPlane.geometry.dispose(); odorPlane.geometry = new THREE.PlaneGeometry(W, H);
  rebuildProps();
  $('h-scene').textContent = SCENES[world.scene].name;
  $('scene-note').textContent = SCENE_NOTES[world.scene];
  $('scene').value = world.scene;
}
function rebuildProps() {
  propGroup.clear();
  const gen = ++propGen;
  for (const p of world.props) makeProp(p, gen);
}

// ---------------------------------------------------------------- odor map overlay
const odorTex = new THREE.DataTexture(new Uint8Array(64 * 48 * 4), 64, 48);
odorTex.magFilter = odorTex.minFilter = THREE.LinearFilter;
const odorPlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: odorTex, transparent: true, depthWrite: false }));
odorPlane.rotation.x = -Math.PI / 2; odorPlane.position.y = 0.12; odorPlane.renderOrder = 1; scene.add(odorPlane);
let showOdor = true;
const [sr, sg, sb] = C.rgb.smell;
function refreshOdor() {
  if (!showOdor) return;
  const f = world.odorField(64);
  let img = odorTex.image;
  if (img.width !== f.nx || img.height !== f.ny) {        // a new texture: GPU textures cannot be resized in place
    odorTex.dispose();
    odorTex.image = img = { data: new Uint8Array(f.nx * f.ny * 4), width: f.nx, height: f.ny };
  }
  for (let j = 0; j < f.ny; j++) for (let i = 0; i < f.nx; i++) {
    const v = Math.min(1, f.grid[j * f.nx + i] / 1.2), k = ((f.ny - 1 - j) * f.nx + i) * 4;
    img.data[k] = sr; img.data[k + 1] = sg * (0.75 + 0.25 * v); img.data[k + 2] = sb * (1 - 0.6 * v);      // amber smell channel
    img.data[k + 3] = Math.min(180, 255 * Math.sqrt(v) * 0.65);
  }
  odorTex.needsUpdate = true;
}
setInterval(refreshOdor, 1200);

// ---------------------------------------------------------------- wind particles
const WIND_N = 500, windPos = new Float32Array(WIND_N * 3);
const windGeo = new THREE.BufferGeometry(); windGeo.setAttribute('position', new THREE.BufferAttribute(windPos, 3));
const windPts = new THREE.Points(windGeo, new THREE.PointsMaterial({ color: C.hex.wind, size: 0.5, transparent: true, opacity: 0.45, depthWrite: false }));
scene.add(windPts);
const respawn = (i) => { windPos[i * 3] = (Math.random() - 0.5) * world.width; windPos[i * 3 + 1] = 0.5 + Math.random() * 6; windPos[i * 3 + 2] = (Math.random() - 0.5) * world.height; };
for (let i = 0; i < WIND_N; i++) respawn(i);

// ---------------------------------------------------------------- food
const fruitObjs = new Map();
const fruitGroup = new THREE.Group(); scene.add(fruitGroup);
const stageOf = (f) => AGE_STAGES[Math.min(3, Math.max(0, Math.round(f.age)))];
const labelText = (f) => f.ages && stageOf(f) !== 'ripe' ? `${f.name.replace(/^(Fresh|Ripe|Citrus) /, '')} · ${stageOf(f)}` : f.name;
const isTiny = (f) => f.type.includes('drop') || f.type === 'crumbs' || f.type === 'sugar_agar' || f.type === 'cider_puddle';
function setLabel(g, f) {
  if (g.userData.label) { g.remove(g.userData.label); g.userData.label.material.map.dispose(); g.userData.label.material.dispose(); }
  const label = labelSprite(labelText(f), { width: 30 });
  label.position.y = g.userData.height + 4.5; label.visible = !isTiny(f);
  g.add(label); g.userData.label = label; g.userData.labelText = labelText(f);
}
async function makeFruit(f) {
  let model, height;
  if (f.file) {
    model = (await loadGLB(`assets/container/${f.file}.glb`)).clone(true);
    model.scale.setScalar(f.scale);
    model.traverse((o) => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });
    height = f.h;
    if (f.type.includes('drop')) glassify(model);
  } else {
    ({ model, height } = fitModel(await loadGLB(`assets/food/${f.model}.glb`), 2 * f.radius));
  }
  if (!world.fruits.has(f.id)) return;
  if (f.type === 'moldy_fruit') model.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color = new THREE.Color(0x9fb39a); } });
  const g = new THREE.Group(), body = new THREE.Group();
  body.add(model); g.add(body);
  if (f.type === 'moldy_fruit') {
    const moldMat = new THREE.MeshStandardMaterial({ color: 0xdfe8d8, roughness: 1 });
    for (let i = 0; i < 26; i++) {
      const r = Math.random() * f.radius * 0.8, a = Math.random() * Math.PI * 2;
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.4 + Math.random() * 0.9, 10, 8), moldMat);
      m.position.set(Math.cos(a) * r, height * (0.55 + Math.random() * 0.4), Math.sin(a) * r); body.add(m);
    }
  }
  if (f.type.includes('drop')) {             // a dark contact ring and a bright caustic: drops read on any table
    const ring = new THREE.Mesh(new THREE.RingGeometry(f.a * 0.86, f.a * 1.06, 32), new THREE.MeshBasicMaterial({ color: C.hex.well, transparent: true, opacity: 0.45, depthWrite: false }));
    const spot = new THREE.Mesh(new THREE.CircleGeometry(f.a * 0.38, 24), new THREE.MeshBasicMaterial({ color: C.hex.calcium, transparent: true, opacity: 0.55, depthWrite: false }));
    for (const m of [ring, spot]) { m.rotation.x = -Math.PI / 2; m.position.y = 0.03; body.add(m); }
  }
  g.userData.ripen = f.ages ? makeRipenable(model, { stage: f.age }) : null;
  g.userData.height = height;
  setLabel(g, f);
  g.traverse((o) => { o.userData.fruitId = f.id; });
  g.userData.body = body;
  g.position.copy(toThree(f.x, f.y, f.z0)); g.rotation.y = f.yaw;
  fruitGroup.add(g); fruitObjs.set(f.id, g);
}
function syncFruit() {
  for (const [id, obj] of fruitObjs) if (!world.fruits.has(id)) { fruitGroup.remove(obj); fruitObjs.delete(id); }
  for (const f of world.fruits.values()) {
    const obj = fruitObjs.get(f.id);
    if (!obj) { if (!f._loading) { f._loading = true; makeFruit(f); } continue; }
    obj.position.copy(toThree(f.x, f.y, f.z0)); obj.rotation.y = f.yaw;
    f.amount = Math.max(0.25, 1 - f.eaten / 90);                 // food shrinks as the fly eats it
    obj.userData.body.scale.setScalar(0.55 + 0.45 * f.amount);
    const r = obj.userData.ripen;
    if (r && Math.abs(r.t - f.age) > 0.01) r.set(f.age);
    if (obj.userData.labelText !== labelText(f)) setLabel(obj, f);
    if (obj.userData.label) obj.userData.label.visible = hoverId === f.id || (!isTiny(f) && labelsOn);
  }
}
let hoverId = null, labelsOn = true;

// ---------------------------------------------------------------- fly, trail, marker
const flyModel = new FlyModel(stage);
const trail = new Trail(stage);
// marker ring drawn on top of everything, so the fly stays findable behind bowls and fruit
const ring = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.2, 40), new THREE.MeshBasicMaterial({ color: C.hex.spike, transparent: true, opacity: 0.6, depthWrite: false, depthTest: false }));
ring.rotation.x = -Math.PI / 2; ring.renderOrder = 10; scene.add(ring);
const pinTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); g.fillStyle = C.spike;
  g.beginPath(); g.moveTo(14, 18); g.lineTo(50, 18); g.lineTo(32, 46); g.closePath(); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const flyPin = new THREE.Sprite(new THREE.SpriteMaterial({ map: pinTex, depthTest: false, depthWrite: false, transparent: true, opacity: 0.85 }));
flyPin.renderOrder = 11; flyPin.raycast = () => {}; scene.add(flyPin);

// ---------------------------------------------------------------- lamp
const lampGroup = new THREE.Group(); scene.add(lampGroup);
const bulbMat = new THREE.MeshStandardMaterial({ color: C.hex.calcium, emissive: C.hex.calcium, emissiveIntensity: 1 });
const bulb = new THREE.Mesh(new THREE.SphereGeometry(2.6, 24, 16), bulbMat);
const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, rgba(C.calcium, 0.9)); gr.addColorStop(0.25, rgba(C.calcium, 0.35)); gr.addColorStop(1, rgba(C.calcium, 0));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
glow.raycast = () => {};
const grip = new THREE.Mesh(new THREE.SphereGeometry(6, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));   // a bigger target to grab
const cordGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 2.6, 0), new THREE.Vector3(0, 420, 0)]);
const cord = new THREE.Line(cordGeo, new THREE.LineBasicMaterial({ color: C.hex.soma, transparent: true, opacity: 0.5 }));
cord.raycast = () => {};
lampGroup.add(bulb, glow, grip, cord);
const spot = new THREE.SpotLight(C.hex.calcium, 0, 0, 0.8, 1, 0);
spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.camera.near = 2; spot.shadow.camera.far = 300; spot.shadow.bias = -0.0008;
scene.add(spot, spot.target);
function syncLight() {
  const L = world.lamp, d = world.daylight;
  lampGroup.position.set(L.x, L.z, -L.y);
  spot.position.set(L.x, L.z - 1, -L.y); spot.target.position.set(L.x, 0, -L.y);
  spot.intensity = 4.5 * L.power; spot.visible = L.power > 0.001;
  bulbMat.emissiveIntensity = 0.15 + 2.2 * L.power;
  glow.scale.setScalar(4 + 26 * L.power); glow.material.opacity = Math.min(1, 0.2 + L.power);
  if (hemi) hemi.intensity = baseLights.hemi * (0.1 + 0.9 * d);
  stage.sun.intensity = baseLights.sun * (0.04 + 0.96 * d);
  scene.background.copy(bgNight).lerp(bgDay, d);
  if (scene.fog) scene.fog.color.copy(scene.background);
}

// ---------------------------------------------------------------- waved shadow (a dark disc that swoops over the fly)
const loomMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: C.hex.well, roughness: 0.9, side: THREE.DoubleSide, transparent: true }));
loomMesh.rotation.x = -Math.PI / 2; loomMesh.castShadow = true; loomMesh.visible = false; loomMesh.userData.isLoom = true; scene.add(loomMesh);
let loom = null;                       // { t0 (sim s), x0, y0, held }
const LOOM = { approach: 0.45, hold: 0.9, end: 1.5, high: 70, low: 9 };
function startLoom() {
  loom = { t0: sim.time, x0: fly.body.x, y0: fly.body.y, held: false };
  gf.hidden = false; gfPeak = 0; gfShownUntil = Infinity;
  const before = gfHist.slice(-20); $('gf-base').textContent = (before.reduce((a, b) => a + b, 0) / Math.max(1, before.length)).toFixed(1);
}
sim.onTick = () => {
  if (!loom) return;
  if (loom.held) return;
  if (Q.has('loomhold') && sim.time - loom.t0 > LOOM.approach) loom.held = true;     // test hook: keep the hand over the fly
  const t = sim.time - loom.t0, L = LOOM;
  let z, r, sweep;
  if (t < L.approach) { const u = t / L.approach, e = u * u; z = L.high + (L.low - L.high) * e; r = 5 + 5 * e; sweep = 1 - e; }
  else if (t < L.hold) { z = L.low; r = 10; sweep = 0; }
  else if (t < L.end) { const u = (t - L.hold) / (L.end - L.hold); z = L.low + (L.high - L.low) * u; r = 10 - 4 * u; sweep = -u; }
  else { world.looming = null; loom = null; gfShownUntil = sim.time + 5; return; }
  world.looming = { x: loom.x0 - 28 * sweep, y: loom.y0, z, r };
};

// ---------------------------------------------------------------- leash: a handle the visitor drags, and a string to the fly
const leashGroup = new THREE.Group(); leashGroup.visible = false; scene.add(leashGroup);
const handle = new THREE.Mesh(new THREE.SphereGeometry(1.6, 20, 14), new THREE.MeshStandardMaterial({ color: C.hex.spike, roughness: 0.4, emissive: 0x3a0f22 }));
handle.position.y = 12; handle.userData.isHandle = true; leashGroup.add(handle);
const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 12, 8), new THREE.MeshStandardMaterial({ color: C.hex.soma }));
pin.position.y = 6; pin.userData.isHandle = true; leashGroup.add(pin);
const STRING_N = 32;
const stringGeo = new THREE.BufferGeometry(); stringGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(STRING_N * 3), 3));
const string = new THREE.Line(stringGeo, new THREE.LineBasicMaterial({ color: C.hex.ink }));
string.frustumCulled = false; leashGroup.add(string);
function isTaut() { const L = fly.leash; return !!L && (L.tension > 0.05 || Math.hypot(fly.body.x - L.x, fly.body.y - L.y) > L.length - 0.4); }
function drawString() {
  const L = fly.leash; if (!L) return;
  const a = new THREE.Vector3(L.x, 12, -L.y), b = new THREE.Vector3(flyModel.group.position.x, (fly.body.z || 0) + 0.6, flyModel.group.position.z);
  const d = a.distanceTo(b), sag = Math.sqrt(Math.max(0, Math.hypot(L.length, 12) ** 2 - d * d)) * 0.45;
  const mid = a.clone().lerp(b, 0.5); mid.y = Math.max(0.2, mid.y - sag);
  const arr = stringGeo.attributes.position.array;
  for (let i = 0; i < STRING_N; i++) {
    const t = i / (STRING_N - 1), u = 1 - t;
    arr[i * 3] = u * u * a.x + 2 * u * t * mid.x + t * t * b.x;
    arr[i * 3 + 1] = u * u * a.y + 2 * u * t * mid.y + t * t * b.y;
    arr[i * 3 + 2] = u * u * a.z + 2 * u * t * mid.z + t * t * b.z;
  }
  stringGeo.attributes.position.needsUpdate = true;
  handle.position.set(L.x, 12, -L.y); pin.position.set(L.x, 6, -L.y);
  string.material.color.set(isTaut() ? C.hex.spike : C.hex.ink);
}

// ---------------------------------------------------------------- panels
const hungerCtl = $('hunger-ctl');
const hungerSet = readout(hungerCtl, 'hunger', 'var(--taste)');
const fedSet = readout(hungerCtl, 'eaten', 'var(--touch)');
{ const rows = hungerCtl.querySelectorAll('.readout'); hungerCtl.prepend(...rows); }
const tensionSet = readout($('leash-ctl'), 'string used', 'var(--spike)');
const sensesPanel = new SensesPanel($('left'), data.meta.chemistry.glomeruli);
const motorPanel = new MotorPanel($('right'));
const brainPanel = document.createElement('section'); brainPanel.className = 'panel'; brainPanel.style.setProperty('--ch', 'var(--spike)');
brainPanel.innerHTML = '<h2>Live spikes: whole CNS</h2>'; $('right').appendChild(brainPanel);
const cloud = new BrainCloud(brainPanel, data, sim.brain, 0);
const gf = $('gf');
let gfPeak = 0, gfShownUntil = 0;
const gfHist = [];

// phones: start with only the Scene group open, the panel is short there
if (innerWidth <= 640) document.querySelectorAll('#world details').forEach((d, i) => { d.open = i === 0; });
for (const name of (Q.get('open') || '').split(',')) {
  const d = [...document.querySelectorAll('#world details')].find((x) => x.querySelector('summary').textContent.trim().toLowerCase().startsWith(name));
  if (d) d.open = true;
}

$('b-starve').onclick = () => { fly.hunger.level = 1; toast('Starved: hunger set to full'); };
$('b-sate').onclick = () => { fly.hunger.level = 0; toast('Sated: hunger set to zero'); };
$('leash-len').oninput = (e) => { if (fly.leash) fly.leash.length = +e.target.value; $('leash-len-v').textContent = e.target.value; };
const press = (id, on) => { $(id).classList.toggle('on', on); $(id).setAttribute('aria-pressed', on); };

// ---------------------------------------------------------------- controls
$('b-play').onclick = () => { sim.running = !sim.running; $('b-play').textContent = sim.running ? 'Pause' : 'Play'; };
document.querySelectorAll('#speed button').forEach((b) => b.onclick = () => {
  sim.speed = +b.dataset.speed;
  document.querySelectorAll('#speed button').forEach((x) => x.classList.toggle('on', x === b));
});
let follow = Q.get('follow') === '1';
press('b-follow', follow);
$('b-follow').onclick = () => { follow = !follow; press('b-follow', follow); if (!follow) fitCamera(); };
$('b-odor').onclick = () => { showOdor = !showOdor; odorPlane.visible = showOdor; press('b-odor', showOdor); refreshOdor(); };
$('b-leash').onclick = () => {
  if (fly.leash) { fly.leash = null; leashGroup.visible = false; $('b-leash').textContent = 'Tie a string'; press('b-leash', false); $('h-string').textContent = 'not tied'; return; }
  const [ax, ay] = world.clamp(fly.body.x - 10, fly.body.y - 10);
  fly.leash = new Leash(ax, ay, +$('leash-len').value);
  leashGroup.visible = true;
  $('b-leash').textContent = 'Untie'; press('b-leash', true);
  toast('String tied. Drag the pink handle to pull the fly.');
};
const COMPASS = ['east', 'northeast', 'north', 'northwest', 'west', 'southwest', 'south', 'southeast'];
function sendWind() {
  const speed = +$('wind-speed').value, from = +$('wind-dir').value;
  world.setWind(speed, (from + 180) * Math.PI / 180);
  $('wind-v').textContent = speed; $('wind-d').textContent = COMPASS[((Math.round(from / 45) % 8) + 8) % 8];
  refreshOdor();
}
$('wind-speed').oninput = sendWind; $('wind-dir').oninput = sendWind;
$('b-gust').onclick = () => { world.gusts = !world.gusts; if (!world.gusts) world.wind = { ...world.windBase }; press('b-gust', world.gusts); };

function setDecay(rate) {
  world.decayRate = DECAY_RATES[rate] ?? 0;
  document.querySelectorAll('#decay button').forEach((x) => x.classList.toggle('on', x.dataset.rate === String(rate)));
}
document.querySelectorAll('#decay button').forEach((b) => b.onclick = () => setDecay(b.dataset.rate));
function sendLight() {
  world.daylight = +$('day').value / 100; world.lamp.power = +$('lamp').value / 100;
  $('day-v').textContent = `${$('day').value}%`; $('lamp-v').textContent = `${$('lamp').value}%`;
  syncLight();
}
$('day').oninput = sendLight; $('lamp').oninput = sendLight;
$('b-loom').onclick = () => { startLoom(); };
// completed eye (senses option, a labelled model assumption; ?eye=0 starts with it off)
if (!sim.lamina) $('b-eye').hidden = true;
else {
  if (Q.get('eye') === '0') sim.lamina.enabled = false;
  press('b-eye', sim.lamina.enabled);
  $('b-eye').onclick = () => {
    sim.lamina.enabled = !sim.lamina.enabled; press('b-eye', sim.lamina.enabled);
    toast(sim.lamina.enabled ? 'Complete eye on: untraced lamina columns get the image (model assumption)' : 'Complete eye off: traced photoreceptors only');
  };
}

function placeFly() {
  [fly.body.x, fly.body.y] = world.clamp(...world.flyStart);
  if (fly.leash) { [fly.leash.x, fly.leash.y] = world.clamp(fly.body.x - 10, fly.body.y - 10); }
  flyModel.snap(); trail.clear();
}
function setScene(name, { shuffle = false } = {}) {
  world.loadScene(name);
  if (shuffle) world.shuffle(undefined, [fly.body.x, fly.body.y]);
  // keep the lamp over the new table
  world.lamp.x = Math.max(-world.width / 2, Math.min(world.width / 2, world.lamp.x));
  world.lamp.y = Math.max(-world.height / 2, Math.min(world.height / 2, world.lamp.y));
  buildScene(); placeFly(); fitCamera(); refreshOdor(); syncLight();
  for (let i = 0; i < WIND_N; i++) respawn(i);
}
$('scene').onchange = (e) => { setScene(e.target.value); toast(`${SCENES[e.target.value].name}`); };
$('b-shuffle').onclick = () => {
  world.shuffle(undefined, [fly.body.x, fly.body.y]);
  [fly.body.x, fly.body.y] = world.clamp(fly.body.x, fly.body.y);
  rebuildProps(); refreshOdor();
};

let placing = null;
$('add').onchange = (e) => { placing = e.target.value || null; if (placing) toast('Click on the table to place it'); };

// ---------------------------------------------------------------- pointer: drag food, fly, handle, lamp, shadow
let dragging = null, downAt = null;
const el = stage.renderer.domElement;
el.addEventListener('pointerdown', (e) => {
  downAt = [e.clientX, e.clientY];
  const ray = stage.pick(e);
  const grab = (d) => { dragging = d; stage.controls.enabled = false; };
  if (fly.leash && ray.intersectObjects([handle, pin])[0]) return grab({ handle: true });
  if (ray.intersectObjects([bulb, grip])[0]) return grab({ lamp: true });
  if (loom && world.looming && ray.intersectObject(loomMesh)[0]) { loom.held = true; return grab({ loom: true, z: world.looming.z }); }
  if (ray.intersectObject(flyModel.group, true)[0]) return grab({ fly: true });
  const hit = ray.intersectObjects(fruitGroup.children, true)[0];
  if (hit) grab({ id: hit.object.userData.fruitId });
});
let hoverAt = 0;
el.addEventListener('pointermove', (e) => {
  if (!dragging) {
    if (performance.now() - hoverAt > 80) {
      hoverAt = performance.now();
      const ray = stage.pick(e);
      hoverId = ray.intersectObjects(fruitGroup.children, true)[0]?.object.userData.fruitId ?? null;
      el.style.cursor = hoverId || ray.intersectObjects([bulb, grip])[0] ? 'grab' : '';
    }
    return;
  }
  const h = dragging.handle ? 12 : dragging.lamp ? world.lamp.z : dragging.loom ? dragging.z : 0;
  const p = stage.groundPoint(e, h); if (!p) return;
  const W = world.width / 2, H = world.height / 2;
  if (dragging.handle) { fly.leash.x = p.x; fly.leash.y = p.y; }
  else if (dragging.lamp) { world.lamp.x = Math.max(-W - 20, Math.min(W + 20, p.x)); world.lamp.y = Math.max(-H - 20, Math.min(H + 20, p.y)); syncLight(); }
  else if (dragging.loom) { if (world.looming) { world.looming.x = p.x; world.looming.y = p.y; } }
  else if (dragging.fly) { [fly.body.x, fly.body.y] = world.clamp(p.x, p.y); flyModel.snap(); trail.clear(); }
  else world.moveFruit(dragging.id, p.x, p.y);
});
el.addEventListener('pointerup', (e) => {
  if (!dragging && placing && downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 5) {
    const p = stage.groundPoint(e);
    if (p && Math.abs(p.x) < world.width / 2 && Math.abs(p.y) < world.height / 2) world.addFruit(placing, p.x, p.y, { yaw: Math.random() * 6.28 });
    placing = null; $('add').value = '';
  }
  if (dragging?.loom && loom) { loom.held = false; loom.t0 = sim.time - LOOM.hold; }     // let go: the hand lifts away
  dragging = null; stage.controls.enabled = true;
});
el.addEventListener('dblclick', (e) => {
  const hit = stage.pick(e).intersectObjects(fruitGroup.children, true)[0];
  if (hit) world.removeFruit(hit.object.userData.fruitId);
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') { placing = null; $('add').value = ''; } if (e.key === ' ' && e.target === document.body) { e.preventDefault(); $('b-play').click(); } });
addEventListener('resize', () => { if (!follow) fitCamera(); });

// ---------------------------------------------------------------- loops
const camOffset = new THREE.Vector3();
stage.onFrame((dt, t) => {
  syncFruit();
  flyModel.update(fly.body, dt, t);
  trail.push(fly.body.x, fly.body.y, (fly.body.z || 0) + 0.08);
  ring.position.set(flyModel.group.position.x, flyModel.group.position.y + 0.05, flyModel.group.position.z);
  ring.visible = !follow;
  ring.scale.setScalar(Math.max(1, stage.camera.position.distanceTo(flyModel.group.position) / 45));
  ring.material.opacity = 0.35 + 0.25 * Math.sin(t * 4);
  {   // a small pin over the fly, only when the camera is far enough that the fly is a speck
    const d = stage.camera.position.distanceTo(flyModel.group.position), k = d / 45;
    flyPin.visible = !follow && d > 60;
    flyPin.scale.setScalar(1.9 * k);
    flyPin.position.set(flyModel.group.position.x, flyModel.group.position.y + 2.2 * k + 0.6 * Math.sin(t * 3) * k, flyModel.group.position.z);
  }
  if (fly.leash) drawString();
  const D = world.looming;
  loomMesh.visible = !!D;
  if (D) { loomMesh.position.set(D.x, D.z, -D.y); loomMesh.scale.setScalar(D.r); loomMesh.material.opacity = Math.min(1, 0.4 + (LOOM.high - D.z) / 30); }
  if (follow) {
    const h = flyModel.shown?.heading ?? 0;
    camOffset.set(-Math.cos(h) * 9, 5, Math.sin(h) * 9);
    const want = flyModel.group.position.clone().add(camOffset);
    want.y = Math.max(want.y, world.groundHeight(want.x, -want.z) + 3);
    stage.camera.position.lerp(want, 1 - Math.exp(-dt * 3));
    stage.controls.target.lerp(flyModel.group.position, 1 - Math.exp(-dt * 6));
  }
  const a = world.wind.angle, v = world.wind.speed * 0.25;
  for (let i = 0; i < WIND_N; i++) {
    windPos[i * 3] += Math.cos(a) * v * dt; windPos[i * 3 + 2] -= Math.sin(a) * v * dt;
    if (Math.abs(windPos[i * 3]) > world.width / 2 || Math.abs(windPos[i * 3 + 2]) > world.height / 2) respawn(i);
  }
  windGeo.attributes.position.needsUpdate = true; windPts.visible = world.wind.speed > 5;
  cloud.frame();
});

function drawGF() {
  const c = $('gf-plot'), W = c.width = c.clientWidth * devicePixelRatio, H = c.height = c.clientHeight * devicePixelRatio;
  if (!W) return;
  const g = c.getContext('2d'), max = Math.max(20, ...gfHist);
  g.clearRect(0, 0, W, H);
  if (world.looming || loom) { g.fillStyle = rgba(C.spike, 0.12); g.fillRect(W * 0.86, 0, W * 0.14, H); }
  g.strokeStyle = C.spike; g.lineWidth = 1.5 * devicePixelRatio; g.beginPath();
  gfHist.forEach((v, i) => { const x = i / 59 * W, y = H - 3 - v / max * (H - 8); i ? g.lineTo(x, y) : g.moveTo(x, y); });
  g.stroke();
}

let food0 = '';
setInterval(() => {
  $('t-sim').textContent = sim.time.toFixed(1);
  $('t-rt').textContent = sim.wallRatio ? sim.wallRatio.toFixed(2) : '–';
  $('t-spk').textContent = cloud.spiking.toLocaleString();
  sensesPanel.update(fly, sim.sensesOf(0));
  motorPanel.update(fly, sim.time);
  hungerSet(fly.hunger.level, fly.hunger.level, `${Math.round(fly.hunger.level * 100)}%`);
  fedSet(fly.hunger.eatenS, Math.min(1, fly.hunger.eatenS / 30), `${fly.hunger.eatenS.toFixed(1)} s`);
  $('h-hunger').textContent = `${Math.round(fly.hunger.level * 100)}%`;
  if (fly.leash) {
    const d = Math.hypot(fly.body.x - fly.leash.x, fly.body.y - fly.leash.y);
    tensionSet(d, Math.min(1, d / fly.leash.length), isTaut() ? 'taut' : 'slack');
    $('h-string').textContent = isTaut() ? 'taut' : 'slack';
  } else tensionSet(0, 0, '–');
  $('h-light').textContent = `${world.daylight >= 0.5 ? 'day' : 'night'} · lamp ${Math.round(world.lamp.power * 100)}%`;
  $('h-air').textContent = `${Math.round(world.wind.speed)} mm/s${world.gusts ? ' · gusty' : ''}`;
  const foods = world.fruits.size, rate = world.decayRate ? (world.decayRate > 0.05 ? "fast decay" : "slow decay") : "";
  const fh = `${foods} items${rate ? " · " + rate : ""}`;
  if (fh !== food0) { $('h-food').textContent = fh; food0 = fh; }
  // giant fiber card
  const v = fly.motor.rates.GF || 0;
  gfHist.push(v); if (gfHist.length > 60) gfHist.shift();
  if (!gf.hidden) {
    gfPeak = Math.max(gfPeak, v);
    $('gf-v').textContent = v.toFixed(1); $('gf-peak').textContent = gfPeak.toFixed(1);
    drawGF();
    if (!loom && sim.time > gfShownUntil) gf.hidden = true;
  }
}, 100);

// ---------------------------------------------------------------- start
if (Q.has('decay')) setDecay(Q.get('decay'));
if (Q.has('age')) for (const f of world.fruits.values()) world.setAge(f.id, +Q.get('age'));
$('day').value = Math.round(world.daylight * 100); $('lamp').value = Math.round(world.lamp.power * 100);
sendLight();
sendWind();
buildScene(); fitCamera(); placeFly();
if (Q.has('loom')) { const at = +Q.get('loom'); const iv = setInterval(() => { if (sim.time >= at) { clearInterval(iv); startLoom(); } }, 50); }
refreshOdor();
sim.start();
ready();

// handle for tests and the browser console (read-only use; nothing drives the fly through it)
globalThis.lab = { sim, world, fly, stage, cloud, string, THREE, setScene, startLoom, setDecay };
