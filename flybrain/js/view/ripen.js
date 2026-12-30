// Ripening look for fruit models: fresh (t = 0) -> ripe (1) -> bruised / fermenting (2) -> mouldy (3).
// Visual only (no smell or taste change). Taste / vision numbers per stage are in assets/container/manifest.json.
//
//   import { makeRipenable } from '../view/ripen.js';
//   const r = makeRipenable(model);   // clones the model's materials (each fruit ripens on its own)
//   r.set(2.4);                       // any t in 0..3, cheap to call every frame
//
// How it works: each material is tinted by a role multiplier (from the material name: skin, flesh, rind, seed,
// leaf, stem; anything else uses "skin"), then brown bruise patches and pale mould patches grow over the surface.
// The patches follow a mask = authored "_SPOT" vertex attribute (container fruit: where it touched the ground,
// the tip, ...) plus 3D value noise in object space. Models without _SPOT (e.g. the Kenney food kit) use noise only.
// Works with MeshStandardMaterial and MeshPhysicalMaterial (WebGLRenderer, onBeforeCompile).
import * as THREE from 'three';

export const STAGES = ['fresh', 'ripe', 'fermenting', 'mouldy'];

// linear-RGB multipliers on the authored (ripe) colour, one per stage
const ROLES = {
  skin:  [[1.08, 1.10, 1.02], [1, 1, 1], [0.62, 0.48, 0.40], [0.52, 0.48, 0.44]],
  flesh: [[1.02, 1.04, 1.00], [1, 1, 1], [0.80, 0.60, 0.40], [0.60, 0.54, 0.42]],
  rind:  [[1.00, 1.06, 1.00], [1, 1, 1], [0.76, 0.64, 0.48], [0.58, 0.56, 0.48]],
  seed:  [[1.00, 1.00, 1.00], [1, 1, 1], [0.72, 0.60, 0.48], [0.60, 0.55, 0.50]],
  leaf:  [[0.95, 1.08, 0.95], [1, 1, 1], [0.85, 0.68, 0.42], [0.52, 0.48, 0.38]],
};
ROLES.stem = ROLES.leaf;
const ROUGH = [1.0, 1.0, 0.7, 1.0];            // fermenting fruit looks wet
const BRUISE = new THREE.Color(0.11, 0.045, 0.02), MOULD = new THREE.Color(0.86, 0.88, 0.83), MOULD_CORE = new THREE.Color(0.42, 0.56, 0.47);

export function roleOf(material) {
  const n = (material.name || '').toLowerCase();
  return Object.keys(ROLES).find((r) => n.includes(r)) || 'skin';
}

/** Interpolate a 4-entry per-stage array (numbers or arrays) at t in 0..3. */
export function lerpStages(arr, t) {
  t = Math.min(3, Math.max(0, t));
  const i = Math.min(2, Math.floor(t)), f = t - i, a = arr[i], b = arr[i + 1];
  return Array.isArray(a) ? a.map((v, k) => v + (b[k] - v) * f) : a + (b - a) * f;
}

/** Stage tint for a role (linear rgb multipliers), e.g. to scale the fly-vision colour of a fruit. */
export function ripenTint(t, role = 'skin') { return lerpStages(ROLES[role] || ROLES.skin, t); }

const smooth = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

const VERT_HEAD = /* glsl */`
#ifdef RIPEN_SPOT
attribute float _spot;
#endif
uniform mat4 uRipeMat;
varying float vRipeSpot;
varying vec3 vRipePos;
`;
const FRAG_HEAD = /* glsl */`
uniform vec3 uTint, uBruiseCol, uMouldCol, uMouldCore;
uniform float uBruise, uMould, uRoughMul;
varying float vRipeSpot;
varying vec3 vRipePos;
float rHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(rHash(i), rHash(i + vec3(1, 0, 0)), f.x), mix(rHash(i + vec3(0, 1, 0)), rHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(rHash(i + vec3(0, 0, 1)), rHash(i + vec3(1, 0, 1)), f.x), mix(rHash(i + vec3(0, 1, 1)), rHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`;

function patch(material, hasSpot, ripeMat) {
  const m = material.clone();
  const u = {
    uTint: { value: new THREE.Vector3(1, 1, 1) }, uBruise: { value: 0 }, uMould: { value: 0 }, uRoughMul: { value: 1 },
    uBruiseCol: { value: BRUISE }, uMouldCol: { value: MOULD }, uMouldCore: { value: MOULD_CORE },
    uRipeMat: { value: ripeMat },
  };
  if (hasSpot) m.defines = { ...(m.defines || {}), RIPEN_SPOT: '' };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_HEAD).replace('#include <begin_vertex>', `#include <begin_vertex>
      vRipePos = (uRipeMat * vec4(position, 1.0)).xyz;
      #ifdef RIPEN_SPOT
        vRipeSpot = _spot;
      #else
        vRipeSpot = 0.45;
      #endif`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_HEAD).replace('#include <color_fragment>', `#include <color_fragment>
      float rN = smoothstep(0.15, 0.85, rNoise(vRipePos) * 0.65 + rNoise(vRipePos * 2.7) * 0.35);
      float rMask = 0.5 * vRipeSpot + 0.5 * rN;
      diffuseColor.rgb *= uTint;
      float rB = smoothstep(1.0 - uBruise, 1.0 - uBruise + 0.12, rMask) * smoothstep(0.0, 0.04, uBruise);
      diffuseColor.rgb = mix(diffuseColor.rgb, uBruiseCol, rB * 0.85);
      float rFine = rNoise(vRipePos * 14.0);
      float rM = smoothstep(1.0 - uMould, 1.0 - uMould + 0.13, rMask + 0.2 * (rFine - 0.5)) * smoothstep(0.0, 0.04, uMould);
      vec3 rMc = mix(uMouldCol, uMouldCore, smoothstep(0.12, 0.3, rMask - (1.0 - uMould)) * 0.8);
      diffuseColor.rgb = mix(diffuseColor.rgb, rMc * (0.82 + 0.3 * rFine), rM * 0.92);`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      roughnessFactor = mix(clamp(roughnessFactor * uRoughMul, 0.04, 1.0), 1.0, rM);`);
  };
  m.customProgramCacheKey = () => 'ripen' + (hasSpot ? 1 : 0);
  return { m, u, role: roleOf(material) };
}

/** Clone every mesh material under root with the ripening patch. Returns { set(t), t, materials }. */
export function makeRipenable(root, { stage = 1 } = {}) {
  // noise lives in the model's own space (each glTF mesh may be quantized with its own node transform)
  const mats = [], meshes = [], box = new THREE.Box3();
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert();
  root.traverse((o) => {
    if (!o.isMesh) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const rel = inv.clone().multiply(o.matrixWorld);
    box.union(o.geometry.boundingBox.clone().applyMatrix4(rel));
    meshes.push([o, rel]);
  });
  const scale = 4.5 / Math.max(box.getSize(new THREE.Vector3()).length() / 2, 1e-6);   // ~3 noise cells across
  for (const [o, rel] of meshes) {
    const g = o.geometry, ripeMat = new THREE.Matrix4().makeScale(scale, scale, scale).multiply(rel);
    const hasSpot = !!g.attributes._spot;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    const patched = list.map((mt) => { const p = patch(mt, hasSpot, ripeMat); mats.push(p); return p.m; });
    o.material = Array.isArray(o.material) ? patched : patched[0];
  }
  const ctl = {
    t: stage, materials: mats.map((p) => p.m),
    set(t) {
      ctl.t = t = Math.min(3, Math.max(0, t));
      const bruise = 0.42 * smooth(1, 2.2, t), mould = 0.44 * smooth(2, 3, t), rough = lerpStages(ROUGH, t);
      for (const p of mats) {
        p.u.uTint.value.fromArray(lerpStages(ROLES[p.role], t));
        p.u.uBruise.value = bruise; p.u.uMould.value = mould; p.u.uRoughMul.value = rough;
      }
      return ctl;
    },
  };
  root.userData.ripen = ctl;
  return ctl.set(stage);
}
