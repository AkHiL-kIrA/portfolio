// three.js stage: renderer, camera, lights, orbit controls, model loading, fly model.
// World coordinates are millimetres; world (x, y) maps to three (x, height, -y).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { assetUrl } from './boot.js';
import { colors, rgba } from './theme.js';

export { THREE };
export const toThree = (x, y, h = 0) => new THREE.Vector3(x, h, -y);

export function createStage(container, { background = colors().hex.scene, camera = [0, 140, 130], fog = [260, 560] } = {}) {
  const C = colors();
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  if (fog) scene.fog = new THREE.Fog(background, fog[0], fog[1]);
  const cam = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 3000);
  cam.position.set(...camera);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = 4;
  controls.maxDistance = 500;

  scene.add(new THREE.HemisphereLight(C.hex.lightSky, C.hex.lightGround, 0.85));
  const sun = new THREE.DirectionalLight(C.hex.lightSun, 2.3);
  sun.position.set(-60, 160, 70);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -120, right: 120, top: 120, bottom: -120, near: 10, far: 450 });
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const frameFns = new Set();
  const clock = new THREE.Clock();
  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.1);
    for (const fn of frameFns) fn(dt, clock.elapsedTime);
    controls.update();
    renderer.render(scene, cam);
  }
  addEventListener('resize', () => {
    renderer.setSize(container.clientWidth, container.clientHeight);
    cam.aspect = container.clientWidth / container.clientHeight; cam.updateProjectionMatrix();
  });
  requestAnimationFrame(loop);

  // picking helpers
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, cam);
    return raycaster;
  }
  function groundPoint(e, height = 0) {
    ground.constant = -height;
    const p = new THREE.Vector3();
    return pick(e).ray.intersectPlane(ground, p) ? { x: p.x, y: -p.z, v: p } : null;
  }
  return { renderer, scene, camera: cam, controls, sun, onFrame: (fn) => frameFns.add(fn), offFrame: (fn) => frameFns.delete(fn), pick, groundPoint };
}

const loader = new GLTFLoader();
const cache = {};
export function loadGLB(path) {
  return cache[path] ??= new Promise((res, rej) => loader.load(assetUrl(path), (g) => res(g.scene), undefined, rej));
}

/** Fit a model to a footprint diameter (mm) standing on the ground. */
export function fitModel(proto, diameter, { lengthAxis = null } = {}) {
  const model = proto.clone(true);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const span = lengthAxis ? size[lengthAxis] : Math.max(size.x, size.z);
  const s = diameter / span;
  model.scale.setScalar(s);
  model.position.y = -box.min.y * s;
  model.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
  return { model, height: size.y * s, scale: s, box };
}

/** The fly: model scaled to body length, proboscis driven by MN9, gait bob, smooth follow. */
export class FlyModel {
  constructor(stage, { length = 2.5, tint = null } = {}) {
    this.group = new THREE.Group();
    this.inner = new THREE.Group();
    this.group.add(this.inner);
    stage.scene.add(this.group);
    this.length = length;
    this.shown = null;
    this.ready = loadGLB('assets/fly.glb').then((proto) => {
      const { model, box, scale } = fitModel(proto, length, { lengthAxis: 'z' });
      if (tint) model.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(new THREE.Color(tint), 0.45); } });
      this.inner.add(model);
      this.proboscis = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * length / 2.5, 0.07 * length / 2.5, 0.6 * length / 2.5, 8),
        new THREE.MeshStandardMaterial({ color: 0x5a3b2a }));
      this.proboscis.geometry.translate(0, -0.3 * length / 2.5, 0);
      this.proboscis.position.set(0, (-box.min.y + 6) * scale, box.max.z * scale * 0.62);
      this.proboscis.rotation.x = 0.5;
      this.proboscis.visible = false;
      this.inner.add(this.proboscis);
      this.group.traverse((o) => { o.userData.isFly = true; });
    });
  }

  /** Smoothly follow a FlyBody (x, y, z, heading, speed, proboscis). */
  update(body, dt, t) {
    if (!this.shown) this.shown = { x: body.x, y: body.y, heading: body.heading };
    const k = 1 - Math.exp(-dt * 14), s = this.shown;
    s.x += (body.x - s.x) * k; s.y += (body.y - s.y) * k;
    const dh = Math.atan2(Math.sin(body.heading - s.heading), Math.cos(body.heading - s.heading));
    s.heading += dh * k;
    this.group.position.set(s.x, body.z || 0, -s.y);
    this.group.rotation.y = s.heading + Math.PI / 2;
    this.inner.position.y = Math.abs(Math.sin(t * 28)) * Math.min(Math.abs(body.speed || 0), 20) * 0.003 * this.length / 2.5;
    if (this.proboscis) { const e = body.proboscis || 0; this.proboscis.visible = e > 0.05; this.proboscis.scale.y = 0.2 + e; }
  }

  snap() { this.shown = null; }
}

/** Faint trail of where a fly walked. */
export class Trail {
  constructor(stage, color = colors().hex.spike, max = 800) {
    this.max = max; this.n = 0;
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(max * 3), 3));
    this.line = new THREE.Line(this.geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.5 }));
    this.line.frustumCulled = false;
    stage.scene.add(this.line);
    this.pts = [];
  }
  push(x, y, h = 0.08) {
    const last = this.pts[this.pts.length - 1];
    if (last && Math.hypot(last[0] - x, last[1] - y) < 0.4) return;
    this.pts.push([x, y, h]);
    if (this.pts.length > this.max) this.pts.shift();
    const a = this.geo.attributes.position.array;
    this.pts.forEach((p, i) => { a[i * 3] = p[0]; a[i * 3 + 1] = p[2]; a[i * 3 + 2] = -p[1]; });
    this.geo.setDrawRange(0, this.pts.length);
    this.geo.attributes.position.needsUpdate = true;
  }
  clear() { this.pts = []; this.geo.setDrawRange(0, 0); }
}

/** Text label that floats above an object. */
export function labelSprite(text, { width = 32 } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 64;
  const g = c.getContext('2d');
  g.font = '600 27px Recursive, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.min(500, g.measureText(text).width + 28);
  const C = colors();
  g.fillStyle = rgba(C.slide, 0.8); g.beginPath(); g.roundRect(256 - w / 2, 12, w, 40, 20); g.fill();
  g.fillStyle = C.ink; g.fillText(text, 256, 33);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
  s.scale.set(width, width / 8, 1);
  s.raycast = () => {};
  return s;
}
