// Staunton-style chess pieces built from lathe profiles (plus an extruded knight head),
// sized in millimetres to match PIECE_DIMS in js/fly/chessboard.js.
import { THREE } from '../view/stage.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Profile builder: points (radius, height) from the bottom centre up to the top centre. */
class Prof {
  constructor() { this.p = [new THREE.Vector2(0, 0)]; }
  l(r, y) { this.p.push(new THREE.Vector2(r, y)); return this; }
  /** Arc around (0, cy) of radius rad, from angle a0 to a1 (degrees, 0 = outward, 90 = up). */
  ball(cy, rad, a0, a1 = 90, n = 14) {
    for (let i = 0; i <= n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      this.p.push(new THREE.Vector2(Math.max(0, Math.cos(a) * rad), cy + Math.sin(a) * rad));
    }
    return this;
  }
  /** Rounded bead: half-torus bulge at height y, outer radius r. */
  bead(r, y, h, n = 8) {
    for (let i = 0; i <= n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n;
      this.p.push(new THREE.Vector2(r - h / 2 + Math.cos(a) * h / 2, y + Math.sin(a) * h / 2));
    }
    return this;
  }
  geo(seg = 40) {
    const g = new THREE.LatheGeometry(this.p, seg);
    return g.toNonIndexed();
  }
}

/** Shared foot of every piece: a wide plinth with two beads. Returns the builder at height ~1.2. */
function foot(rb) {
  return new Prof().l(rb, 0).l(rb, 0.35).bead(rb, 0.55, 0.42).l(rb - 0.35, 0.8).bead(rb - 0.25, 1.0, 0.36).l(rb - 0.55, 1.22);
}

function finish(parts) {
  const g = mergeGeometries(parts.map((p) => (p.index ? p.toNonIndexed() : p)));
  g.computeBoundingBox(); g.computeBoundingSphere();
  return g;
}

function pawn() {
  return finish([foot(3.0)
    .l(2.0, 1.55).l(1.55, 2.15).l(1.22, 2.9).l(1.05, 3.55)
    .l(1.7, 3.7).bead(1.78, 3.86, 0.3).l(1.0, 4.08)
    .ball(5.12, 1.36, -46, 90, 18).geo()]);
}

function rook() {
  const body = foot(3.2)
    .l(2.25, 1.6).l(1.85, 2.4).l(1.7, 3.6).l(1.72, 4.9).l(1.9, 5.5)
    .l(2.15, 5.65).bead(2.25, 5.85, 0.35).l(2.05, 6.05).l(2.2, 6.25).l(2.25, 6.85)
    .l(1.55, 6.85).l(1.55, 6.55).l(0, 6.55).geo();
  const parts = [body];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.BoxGeometry(0.95, 0.75, 0.62);
    const a = i * Math.PI / 3;
    m.rotateY(-a + Math.PI / 2);
    m.translate(Math.cos(a) * 1.92, 7.2, Math.sin(a) * 1.92);
    parts.push(m);
  }
  return finish(parts);
}

function bishop() {
  const body = foot(3.2)
    .l(2.2, 1.6).l(1.6, 2.3).l(1.2, 3.4).l(0.98, 4.7)
    .l(1.75, 4.9).bead(1.85, 5.08, 0.32).l(1.62, 5.28).l(1.05, 5.42)
    .l(1.25, 5.8).l(1.48, 6.4).l(1.5, 6.9).l(1.35, 7.45).l(1.05, 7.95).l(0.65, 8.3).l(0.28, 8.48)
    .ball(8.74, 0.36, -45, 90, 10).geo();
  // the mitre's slot, a thin dark wedge is implied by a small groove ring
  const groove = new THREE.TorusGeometry(1.46, 0.07, 6, 40); groove.rotateX(Math.PI / 2); groove.rotateZ(0.5); groove.translate(0, 6.8, 0);
  return finish([body, groove]);
}

function queen() {
  const body = foot(3.35)
    .l(2.35, 1.6).l(1.6, 2.6).l(1.2, 4.0).l(1.1, 5.6).l(1.18, 6.35)
    .l(1.95, 6.55).bead(2.05, 6.75, 0.36).l(1.85, 6.95).l(1.25, 7.1)
    .l(1.45, 7.6).l(1.85, 8.3).l(2.15, 8.85).l(2.18, 9.05)
    .l(1.55, 9.1).l(1.1, 9.35).l(0.55, 9.5).l(0.3, 9.6)
    .ball(9.98, 0.42, -50, 90, 10).geo();
  const parts = [body];
  for (let i = 0; i < 9; i++) {
    const s = new THREE.SphereGeometry(0.3, 10, 8), a = i * Math.PI * 2 / 9;
    s.translate(Math.cos(a) * 2.02, 9.18, Math.sin(a) * 2.02);
    parts.push(s);
  }
  return finish(parts);
}

function king() {
  const body = foot(3.4)
    .l(2.45, 1.6).l(1.7, 2.6).l(1.25, 4.2).l(1.16, 6.0).l(1.22, 6.85)
    .l(2.0, 7.05).bead(2.1, 7.25, 0.36).l(1.9, 7.45).l(1.3, 7.6)
    .l(1.5, 8.1).l(1.9, 8.7).l(2.1, 9.1).l(2.12, 9.3)
    .l(1.5, 9.38).l(0.95, 9.6).l(0.5, 9.75).l(0, 9.8).geo();
  const v = new THREE.BoxGeometry(0.5, 1.75, 0.5); v.translate(0, 10.55, 0);
  const h = new THREE.BoxGeometry(1.35, 0.46, 0.5); h.translate(0, 10.75, 0);
  return finish([body, v, h]);
}

function knight() {
  const base = foot(3.2).l(2.3, 1.55).l(2.05, 1.9).l(0, 1.9).geo();
  // side silhouette (z forward, y up) of the horse's head and neck
  const pts = [[-1.85, 1.8], [-2.0, 3.0], [-1.8, 4.5], [-1.35, 6.1], [-0.8, 7.35], [-0.25, 8.05], [-0.05, 8.4], [0.25, 7.95],
    [0.5, 8.3], [0.85, 7.7], [1.4, 7.1], [2.0, 6.4], [2.55, 5.75], [2.6, 5.3], [2.35, 5.0], [1.85, 4.95], [1.2, 5.2],
    [0.75, 4.75], [0.95, 3.8], [1.5, 2.8], [1.85, 1.8]];
  const shape = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  const head = new THREE.ExtrudeGeometry(shape, { depth: 1.9, bevelEnabled: true, bevelThickness: 0.38, bevelSize: 0.32, bevelSegments: 4, curveSegments: 6 });
  head.translate(0, 0, -0.95);
  head.rotateY(-Math.PI / 2);            // shape forward (x) -> +z
  head.computeVertexNormals();
  return finish([base, head]);
}

let cache = null;
/** Geometries for every piece type (built once). */
export function pieceGeometries() {
  return cache ??= { p: pawn(), r: rook(), n: knight(), b: bishop(), q: queen(), k: king() };
}

/** Lacquered ivory and blue-black ebony materials. */
export function pieceMaterials() {
  return {
    w: new THREE.MeshPhysicalMaterial({ color: 0xeee4d0, roughness: 0.42, clearcoat: 0.6, clearcoatRoughness: 0.3, sheen: 0.3, sheenColor: 0xffe8d0 }),
    b: new THREE.MeshPhysicalMaterial({ color: 0x1c2430, roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.18, sheen: 0.4, sheenColor: 0x7c8da8 }),
  };
}
