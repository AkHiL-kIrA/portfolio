// Brain feed: the 3D scene. A stylised fruit fly sits in an armchair, hind legs crossed, holding a phone in its
// forelegs. Built from three.js primitives (no download): faceted body like the lab's other fly model, red compound
// eyes, six legs posed with two-bone IK each frame so the right foreleg can swipe.
// Units are millimetres, fly scale (body 2.5 mm). y up, the fly faces +z. Its right side is -x.
// The pose is animation. Only two inputs come from the brain (see feed.js): `swipe` (a swipe fired by the hand-made
// readout) and `lift` (how close that readout is to its threshold).
import { THREE } from '../view/stage.js';
import { PHONE } from '../fly/phoneworld.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

// ---------------------------------------------------------------- materials (object colours, like a model's own)
const M = {
  body: new THREE.MeshStandardMaterial({ color: 0x1d2b24, roughness: 0.42, metalness: 0.35, flatShading: true }),
  thorax: new THREE.MeshStandardMaterial({ color: 0x3a4142, roughness: 0.6, metalness: 0.15, flatShading: true }),
  leg: new THREE.MeshStandardMaterial({ color: 0x15191b, roughness: 0.55, metalness: 0.2, flatShading: true }),
  eye: new THREE.MeshStandardMaterial({ color: 0xa8231c, roughness: 0.3, metalness: 0.1, flatShading: true, emissive: 0x2a0503 }),
  face: new THREE.MeshStandardMaterial({ color: 0x8d8a80, roughness: 0.5, metalness: 0.4, flatShading: true }),
  phone: new THREE.MeshStandardMaterial({ color: 0x23272e, roughness: 0.3, metalness: 0.7 }),
  fabric: new THREE.MeshStandardMaterial({ color: 0x45566e, roughness: 0.95 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x5a3b26, roughness: 0.6 }),
};

function wingTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(220,232,240,0.30)'; g.fillRect(0, 0, 128, 256);
  g.strokeStyle = 'rgba(40,40,36,0.85)'; g.lineWidth = 2.2;
  const vein = (pts) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.stroke(); };
  vein([[64, 0], [30, 120], [22, 250]]); vein([[64, 0], [56, 140], [52, 256]]); vein([[64, 0], [80, 130], [86, 256]]);
  vein([[64, 0], [104, 110], [110, 220]]); g.lineWidth = 1.4; vein([[44, 150], [72, 160]]); vein([[60, 200], [96, 186]]);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function bandTexture() {
  const c = document.createElement('canvas'); c.width = 8; c.height = 128;
  const g = c.getContext('2d');
  for (let y = 0; y < 128; y++) { const band = Math.sin(y / 128 * Math.PI * 9) > 0.55; g.fillStyle = band ? '#0e1612' : '#2b3d33'; g.fillRect(0, y, 8, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function ellipsoid(r, mat, seg = [14, 10]) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, seg[0], seg[1]), mat);
  m.scale.set(...r); m.castShadow = true; m.receiveShadow = true;
  return m;
}

/** Rounded box from an extruded rounded rectangle (width x height, depth along z). */
function roundedBox(w, h, d, r, mat) {
  const s = new THREE.Shape(), x = -w / 2 + r, y = -h / 2 + r, W = w - 2 * r, H = h - 2 * r;
  s.moveTo(x, y - r); s.lineTo(x + W, y - r); s.quadraticCurveTo(x + W + r, y - r, x + W + r, y); s.lineTo(x + W + r, y + H);
  s.quadraticCurveTo(x + W + r, y + H + r, x + W, y + H + r); s.lineTo(x, y + H + r); s.quadraticCurveTo(x - r, y + H + r, x - r, y + H);
  s.lineTo(x - r, y); s.quadraticCurveTo(x - r, y - r, x, y - r);
  const b = Math.min(r, d / 2) * 0.8;
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.9, bevelSegments: 3, curveSegments: 6 });
  g.translate(0, 0, -(d - 2 * b) / 2);
  const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true;
  return m;
}

/** A tapered limb segment drawn between two points each frame. */
class Segment {
  constructor(parent, r0, r1, mat = M.leg) {
    const g = new THREE.CylinderGeometry(r1, r0, 1, 7, 1); g.translate(0, 0.5, 0);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.castShadow = true;
    parent.add(this.mesh);
  }
  set(a, b) {
    const d = b.clone().sub(a), L = d.length();
    this.mesh.position.copy(a);
    this.mesh.quaternion.setFromUnitVectors(UP, d.divideScalar(L || 1));
    this.mesh.scale.set(1, L, 1);
  }
}

/** Two-bone IK (femur, tibia) to the ankle, then a tarsus to the foot. Points in the parent's space. */
class Leg {
  constructor(parent, [femur, tibia, tarsus], r = 0.045) {
    this.a = femur; this.b = tibia; this.c = tarsus;
    this.coxa = new Segment(parent, r * 1.5, r * 1.25);
    this.fem = new Segment(parent, r * 1.25, r);
    this.tib = new Segment(parent, r, r * 0.8);
    this.tar1 = new Segment(parent, r * 0.75, r * 0.6);
    this.tar2 = new Segment(parent, r * 0.6, r * 0.45);
    const jg = new THREE.SphereGeometry(r * 1.15, 7, 5);
    this.knee = new THREE.Mesh(jg, M.leg); this.ankle = new THREE.Mesh(jg, M.leg);
    parent.add(this.knee, this.ankle);
  }
  /** base: where the coxa leaves the body; root: hip joint; foot: tarsus tip; tdir: tarsus direction (ankle -> foot);
   *  pole: the side the knee bends toward. */
  /** Same, with the knee placed by hand (no length constraint): for resting poses. */
  place(base, root, knee, foot, tdir) {
    const ank = foot.clone().addScaledVector(tdir.clone().normalize(), -this.c);
    const mid = ank.clone().lerp(foot, 0.5).add(V(0, 0.03, 0));
    this.coxa.set(base, root); this.fem.set(root, knee); this.tib.set(knee, ank);
    this.tar1.set(ank, mid); this.tar2.set(mid, foot);
    this.knee.position.copy(knee); this.ankle.position.copy(ank);
  }
  pose(base, root, foot, tdir, pole) {
    const ankle = foot.clone().addScaledVector(tdir.clone().normalize(), -this.c);
    const d = ankle.clone().sub(root), dist = Math.min(d.length(), (this.a + this.b) * 0.999), dir = d.normalize();
    const cosA = (this.a * this.a + dist * dist - this.b * this.b) / (2 * this.a * dist);
    const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
    const side = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
    const knee = root.clone().addScaledVector(dir, this.a * cosA).addScaledVector(side, this.a * sinA);
    const ank = root.clone().addScaledVector(dir, dist);
    const mid = ank.clone().lerp(foot, 0.5).addScaledVector(pole.clone().normalize(), 0.03);
    this.coxa.set(base, root); this.fem.set(root, knee); this.tib.set(knee, ank);
    this.tar1.set(ank, mid); this.tar2.set(mid, foot);
    this.knee.position.copy(knee); this.ankle.position.copy(ank);
    return { knee, ankle: ank };
  }
}

// ---------------------------------------------------------------- room + chair
export function buildRoom(scene, C) {
  const room = new THREE.Group(); scene.add(room);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: C.hex.floor, roughness: 1 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; room.add(floor);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(3.1, 48), new THREE.MeshStandardMaterial({ color: C.hex.far, roughness: 1 }));
  rug.rotation.x = -Math.PI / 2; rug.position.y = 0.005; rug.receiveShadow = true; room.add(rug);

  const chair = new THREE.Group(); room.add(chair);
  const seat = roundedBox(2.3, 1.85, 0.36, 0.14, M.fabric); seat.rotation.x = -Math.PI / 2; seat.position.set(0, 0.58, 0.05); chair.add(seat);
  const cushion = roundedBox(1.9, 1.6, 0.16, 0.08, M.fabric); cushion.rotation.x = -Math.PI / 2; cushion.position.set(0, 0.81, 0.12); chair.add(cushion);
  const back = roundedBox(2.3, 2.1, 0.34, 0.15, M.fabric); back.position.set(0, 1.55, -0.86); back.rotation.x = -0.14; chair.add(back);
  for (const s of [-1, 1]) {
    const arm = roundedBox(0.34, 0.8, 1.8, 0.12, M.fabric); arm.position.set(s * 1.2, 0.98, 0.0); chair.add(arm);
    for (const z of [-0.75, 0.75]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.42, 8), M.wood);
      leg.position.set(s * 1.0, 0.21, z); leg.rotation.z = s * 0.12; leg.castShadow = true; chair.add(leg);
    }
  }
  // floor lamp behind, warm bulb (room light the fly's eyes also get, as the room in the brain's world)
  const lamp = new THREE.Group(); lamp.position.set(-0.3, 0, -2.7); room.add(lamp);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.5, 8), M.phone); pole.position.y = 1.75; lamp.add(pole);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.06, 20), M.phone); base.position.y = 0.03; lamp.add(base);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.7, 0.75, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xe9dcc4, roughness: 0.9, side: THREE.DoubleSide, emissive: 0x6b5a3c }));
  shade.position.y = 3.45; lamp.add(shade);
  const bulb = new THREE.PointLight(0xffd6a0, 18, 14, 1.6); bulb.position.y = 3.25; bulb.castShadow = false; lamp.add(bulb);
  return { room, chair, armTop: 1.38 };
}

// ---------------------------------------------------------------- the fly
export class SittingFly {
  constructor(scene, { armTop = 1.38 } = {}) {
    this.group = new THREE.Group(); scene.add(this.group);
    const torso = this.torso = new THREE.Group();
    torso.position.set(0, 0.95, -0.42);                   // pivot at the hips, so it leans in from the seat
    this.group.add(torso);
    const T = (x, y, z) => V(x, y - 0.95, z + 0.42);       // torso space from group space at rest

    const abdomen = ellipsoid([0.47, 0.68, 0.45], new THREE.MeshStandardMaterial({ map: bandTexture(), roughness: 0.45, metalness: 0.3, flatShading: true }));
    abdomen.position.copy(T(0, 1.28, -0.5)); abdomen.rotation.x = 0.35; torso.add(abdomen);
    this.abdomen = abdomen;
    const thorax = ellipsoid([0.43, 0.47, 0.45], M.thorax); thorax.position.copy(T(0, 1.92, -0.22)); thorax.rotation.x = -0.15; torso.add(thorax);
    const scut = ellipsoid([0.2, 0.12, 0.16], M.thorax); scut.position.copy(T(0, 2.22, -0.55)); torso.add(scut);
    for (const s of [-1, 1]) {                             // dark thorax stripes
      const st = ellipsoid([0.05, 0.38, 0.3], M.body, [8, 6]); st.position.copy(T(s * 0.13, 2.02, -0.18)); st.rotation.x = -0.25; torso.add(st);
    }

    // head looks down at the phone
    const head = this.head = new THREE.Group(); head.position.copy(T(0, 2.45, 0.05)); torso.add(head);
    const skull = ellipsoid([0.36, 0.3, 0.28], M.body); head.add(skull);
    const face = ellipsoid([0.13, 0.2, 0.08], M.face, [10, 8]); face.position.set(0, -0.06, 0.23); head.add(face);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.IcosahedronGeometry(0.27, 2), M.eye);
      eye.scale.set(0.66, 1, 0.9); eye.position.set(s * 0.23, 0.04, 0.09); eye.rotation.y = s * 0.35; eye.castShadow = true; head.add(eye);
      const ant = new THREE.Group(); ant.position.set(s * 0.06, 0.06, 0.29); head.add(ant);
      const a1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.16, 6), M.thorax); a1.position.y = -0.07; a1.rotation.x = 0.4; ant.add(a1);
      const ar = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.008, 0.24, 4), M.leg); ar.position.set(s * 0.06, 0.0, 0.08); ar.rotation.set(0.9, 0, -s * 0.7); ant.add(ar);
      (this.antennae ??= []).push(ant);
    }
    const prob = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.06, 0.2, 7), M.thorax);
    prob.position.set(0, -0.26, 0.14); prob.rotation.x = 0.5; head.add(prob);

    // wings folded back over the abdomen, splayed a little
    const wingMat = new THREE.MeshStandardMaterial({ map: wingTexture(), transparent: true, side: THREE.DoubleSide, roughness: 0.2, depthWrite: false });
    const ws = new THREE.Shape(); ws.moveTo(0, 0); ws.bezierCurveTo(0.28, -0.25, 0.34, -1.1, 0.06, -1.45); ws.bezierCurveTo(-0.16, -1.2, -0.2, -0.4, 0, 0);
    const wg = new THREE.ShapeGeometry(ws, 16);
    { const p = wg.attributes.position, uv = wg.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + 0.25) / 0.6, 1 + p.getY(i) / 1.45); }
    this.wings = [-1, 1].map((s) => {
      const w = new THREE.Mesh(wg, wingMat); w.position.copy(T(s * 0.16, 2.2, -0.5));
      w.rotation.set(-0.55, s * 0.5, s * 0.45); w.renderOrder = 2; torso.add(w); return w;
    });

    // phone: fixed in the head's frame at the brain world's distance, angle and size (PHONE)
    this.phone = new THREE.Group();
    const eyePt = T(0, 2.45, 0.08), e = PHONE.elevation * Math.PI / 180;
    this.phone.position.copy(eyePt).add(V(0, Math.sin(e), Math.cos(e)).multiplyScalar(PHONE.distance));
    this.phone.lookAt(this.torso.localToWorld(eyePt.clone()));
    torso.add(this.phone);
    this.phone.lookAt(eyePt.clone().add(torso.position));
    const bw = PHONE.width + 2 * PHONE.bezel, bh = PHONE.height + 2 * PHONE.bezel;
    const body = roundedBox(bw, bh, 0.06, 0.07, M.phone); body.position.z = -0.03; this.phone.add(body);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 16), M.leg); lens.rotation.x = Math.PI / 2;
    lens.position.set(bw / 2 - 0.1, bh / 2 - 0.1, -0.065); this.phone.add(lens);
    this.screenMat = new THREE.MeshBasicMaterial({ color: 0x111418, toneMapped: false });
    this.screen = new THREE.Mesh(new THREE.PlaneGeometry(PHONE.width, PHONE.height), this.screenMat); this.screen.position.z = 0.002; this.phone.add(this.screen);
    this.glow = new THREE.PointLight(0xffffff, 0, 2.2, 1.5); this.glow.position.set(0, 0, 0.35); this.phone.add(this.glow);

    // legs
    this.legs = {
      fL: new Leg(this.group, [0.72, 0.7, 0.42]), fR: new Leg(this.group, [0.72, 0.7, 0.42]),
      mL: new Leg(this.group, [0.78, 0.8, 0.45]), mR: new Leg(this.group, [0.78, 0.8, 0.45]),
      hL: new Leg(this.group, [1.1, 1.1, 0.5], 0.05), hR: new Leg(this.group, [1.1, 1.1, 0.5], 0.05),
    };
    this.bases = {   // torso-space coxa bases and hip joints, fly's left = +x
      fL: [T(0.12, 1.72, 0.12), T(0.2, 1.62, 0.22)], fR: [T(-0.12, 1.72, 0.12), T(-0.2, 1.62, 0.22)],
      mL: [T(0.2, 1.68, -0.15), T(0.34, 1.58, -0.1)], mR: [T(-0.2, 1.68, -0.15), T(-0.34, 1.58, -0.1)],
      hL: [T(0.15, 1.55, -0.3), T(0.24, 1.42, -0.14)], hR: [T(-0.15, 1.55, -0.3), T(-0.24, 1.42, -0.14)],
    };
    this.armTop = armTop;
    this.state = { lean: 0, lift: 0, swipe: -1, t: 0 };
    this.group.traverse((o) => { if (o.isMesh && o !== this.screen) o.castShadow = true; });
  }

  /** Show a video (THREE.VideoTexture) or a colour on the phone screen; glow tints the face. */
  setScreen(tex) { this.screenMat.map = tex || null; this.screenMat.color.set(tex ? 0xffffff : 0x111418); this.screenMat.needsUpdate = true; }
  setGlow(rgb, level) { this.glow.color.setRGB(rgb[0], rgb[1], rgb[2]); this.glow.intensity = level; }

  _w(v) { return this.torso.localToWorld(v.clone()); }        // torso space -> group space (group is at the origin)
  _p(x, y, z = 0) { return this.phone.localToWorld(V(x, y, z)); }

  /** dt s, t s; swipe: phase 0..1 while a swipe plays, else -1; lift 0..1; lean 0..1; still: reduced motion. */
  update(dt, t, { swipe = -1, lift = 0, lean = 0, still = false } = {}) {
    const S = this.state, k = still ? 1 : 1 - Math.exp(-dt * 6);
    S.lean += (lean - S.lean) * (still ? 1 : 1 - Math.exp(-dt * 1.2));
    S.lift += (lift - S.lift) * k;
    const breathe = still ? 0 : Math.sin(t * 2.1);
    this.torso.rotation.x = 0.1 * S.lean + 0.006 * breathe;
    this.abdomen.scale.set(0.47 * (1 + 0.012 * breathe), 0.68 * (1 + 0.02 * breathe), 0.45);
    this.head.rotation.set(0.38 + (still ? 0 : 0.03 * Math.sin(t * 0.7)), still ? 0 : 0.05 * Math.sin(t * 0.43), 0);
    if (!still) this.antennae.forEach((a, i) => { a.rotation.x = 0.08 * Math.sin(t * 3.1 + i * 1.7); });
    if (!still) this.wings.forEach((w, i) => { w.rotation.z = (i ? 0.45 : -0.45) + 0.02 * Math.sin(t * 1.3 + i); });
    this.torso.updateMatrixWorld(true);

    const B = (k2) => [this._w(this.bases[k2][0]), this._w(this.bases[k2][1])];
    const hw = PHONE.width / 2 + PHONE.bezel;
    // left foreleg grips the phone's left edge (phone local -x is the fly's left)
    this.legs.fL.pose(...B('fL'), this._p(-hw + 0.04, -0.12, 0.04), this._p(-hw - 0.4, -0.2, 0.15).sub(this._p(-hw, -0.12, 0)).negate(), V(0.8, -0.6, 0));
    // right foreleg: grip -> hover over the screen (lift) -> swipe up the screen
    const grip = this._p(hw - 0.04, -0.14, 0.04), hover = this._p(0.14, -0.42, 0.14);
    let foot = grip.clone().lerp(hover, Math.min(1, S.lift) * 0.55), ph = S.swipe = swipe;
    if (swipe >= 0) {
      const bottom = this._p(0.12, -0.45, 0.03), top = this._p(0.06, 0.4, 0.03), e2 = (x) => x * x * (3 - 2 * x);
      if (swipe < 0.22) foot = grip.clone().lerp(bottom, e2(swipe / 0.22));
      else if (swipe < 0.68) foot = bottom.clone().lerp(top, e2((swipe - 0.22) / 0.46));
      else foot = top.clone().lerp(grip, e2((swipe - 0.68) / 0.32));
    }
    const fwdIn = this._p(0, 0, -1).sub(this._p(0, 0, 0));        // into the screen
    const tdirR = foot.distanceTo(grip) < 0.05 ? this._p(hw + 0.4, -0.2, 0.15).sub(this._p(hw, -0.12, 0)).negate() : fwdIn.clone().add(V(0, -0.6, 0)).add(V(0.4, 0, 0));
    this.legs.fR.pose(...B('fR'), foot, tdirR, V(-0.8, -0.6, 0));
    // middle legs rest on the armrests
    for (const [key, s] of [['mL', 1], ['mR', -1]]) this.legs[key].pose(...B(key), V(s * 1.12, this.armTop, 0.42), V(0.1 * s, -0.5, 1), V(s * 0.5, 1, -0.2));
    // hind legs: left foot on the floor, right leg crossed over the left knee, its foot bobbing
    this.legs.hL.place(...B('hL'), V(0.36, 1.1, 0.8), V(0.46, 0.02, 1.28), V(0.1, -0.25, 1));
    const bob = still ? 0 : 0.045 * Math.sin(t * 1.6);
    this.legs.hR.place(...B('hR'), V(0.1, 1.36, 0.92), V(0.86, 0.5 + bob, 1.36 + bob * 0.3), V(0.45, -0.7, 0.35));
  }
}
