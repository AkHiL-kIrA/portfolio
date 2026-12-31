// Opt-in graded optic lobe (flyvis 5-model ensemble + LPi, exported by scripts/export_graded_ol.py).
// Runs on WebGPU alongside GPUBrain without modifying engine.js or the default spiking model.
// Each 10 ms tick runs 5 substeps (dt = 2 ms) of the graded optic lobe and relays output rates
// into the spiking brain's aux buffer (Poisson rate + -10 mV clamp on graded cells).

const WG = 64;

function f16ToF32(u16) {
  const out = new Float32Array(u16.length);
  for (let i = 0; i < u16.length; i++) {
    const h = u16[i];
    const s = (h & 0x8000) ? -1 : 1;
    const e = (h >> 10) & 0x1f;
    const m = h & 0x03ff;
    if (e === 0) out[i] = s * Math.pow(2, -14) * (m / 1024);
    else if (e === 31) out[i] = m ? NaN : s * Infinity;
    else out[i] = s * Math.pow(2, e - 15) * (1 + m / 1024);
  }
  return out;
}

export async function loadGradedOL(base = './data') {
  const meta = await (await fetch(`${base}/graded_ol.json`)).json();
  const res = await fetch(`${base}/graded_ol.bin.gz`);
  if (!res.ok) throw new Error(`graded_ol.bin.gz: ${res.status}`);
  const buf = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const s = meta.sizes;
  let off = 0;
  const takeU32 = (n) => { const a = new Uint32Array(buf, off, n); off += n * 4; return a; };
  const takeU16 = (n) => { const a = new Uint16Array(buf, off, n); off += n * 2; return a; };
  const takeF32 = (n) => {
    // Copy if misaligned (possible after odd number of uint16s)
    const slice = (off % 4 === 0) ? new Float32Array(buf, off, n) : new Float32Array(buf.slice(off, off + n * 4));
    off += n * 4;
    return slice;
  };
  const indptr = takeU32(s.indptr);
  const pre = takeU32(s.pre);
  const w = f16ToF32(takeU16(s.w));
  const tau = takeF32(s.tau);
  const vrest = takeF32(s.vrest);
  const ref = takeF32(s.ref);
  const realIdx = takeU32(s.realIdx);
  const photoIdx = takeU32(s.photoIdx);
  const origBias = takeF32(s.origBias);
  const usedCols = takeU32(s.usedCols);
  return { meta, indptr, pre, w, tau, vrest, ref, realIdx, photoIdx, origBias, usedCols };
}

const WGSL_GRADED = /* wgsl */`
struct GParams {
  nT: u32, nReal: u32, B: u32, N_lif: u32,
  dtMs: f32, gainHz: f32, rMaxHz: f32, clampMv: f32,
  dtLifS: f32, enabled: u32, pad0: u32, pad1: u32,
};
@group(0) @binding(0) var<uniform> GP: GParams;
@group(0) @binding(1) var<storage, read> indptr: array<u32>;
@group(0) @binding(2) var<storage, read> pre: array<u32>;
@group(0) @binding(3) var<storage, read> w: array<f32>;
@group(0) @binding(4) var<storage, read> tau: array<f32>;
@group(0) @binding(5) var<storage, read> vrest: array<f32>;
@group(0) @binding(6) var<storage, read> xIn: array<f32>;
@group(0) @binding(7) var<storage, read> vSrc: array<f32>;
@group(0) @binding(8) var<storage, read_write> vDst: array<f32>;

@compute @workgroup_size(${WG}) fn stepGraded(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) nw: vec3u) {
  let gi = id.x + id.y * nw.x * ${WG}u;
  if (gi >= GP.nT * GP.B) { return; }
  let b = gi / GP.nT;
  let u = gi - b * GP.nT;
  let base = b * GP.nT;
  let e0 = indptr[u];
  let e1 = indptr[u + 1u];
  var acc = 0.0;
  for (var e = e0; e < e1; e = e + 1u) {
    let vj = vSrc[base + pre[e]];
    if (vj > 0.0) { acc = acc + w[e] * vj; }
  }
  let vi = vSrc[gi];
  vDst[gi] = vi + (GP.dtMs / tau[u]) * (-vi + vrest[u] + acc + xIn[gi]);
}

@group(1) @binding(0) var<storage, read_write> lifAux: array<vec4f>;
@group(1) @binding(1) var<storage, read> realIdx: array<u32>;
@group(1) @binding(2) var<storage, read> refOut: array<f32>;
@group(1) @binding(3) var<storage, read> origBias: array<f32>;

@compute @workgroup_size(${WG}) fn applyGraded(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) nw: vec3u) {
  let gi = id.x + id.y * nw.x * ${WG}u;
  if (gi >= GP.nReal * GP.B) { return; }
  let b = gi / GP.nReal;
  let k = gi - b * GP.nReal;
  let li = b * GP.N_lif + realIdx[k];
  var ax = lifAux[li];
  if (GP.enabled != 0u) {
    let outV = max(0.0, vSrc[b * GP.nT + k]);
    let rate = min(GP.rMaxHz, GP.gainHz * max(0.0, outV - refOut[k]));
    ax.y = GP.clampMv;
    ax.z = rate * GP.dtLifS;
  } else {
    ax.y = origBias[k];
    ax.z = 0.0;
  }
  lifAux[li] = ax;
}
`;

export class GradedOpticLobe {
  constructor(brain, gdata, { enabled = false } = {}) {
    this.brain = brain;
    this.meta = gdata.meta;
    this.gdata = gdata;
    this.enabled = enabled;
    this._applied = null;
    const d = brain.device;
    const { nReal, nT, nCols, dtMs, gainHz, rMaxHz, clampMv } = gdata.meta;
    const B = brain.B;

    const mk = (bytes, usage = GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST) => d.createBuffer({ size: Math.max(4, bytes), usage });
    const up = (arr) => {
      const b = mk(arr.byteLength);
      d.queue.writeBuffer(b, 0, arr);
      return b;
    };

    this.pBuf = mk(48, GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST);
    this._writeParams(enabled ? 1 : 0);

    const vInit = new Float32Array(B * nT);
    for (let b = 0; b < B; b++) vInit.set(gdata.vrest, b * nT);
    this.vA = up(vInit);
    this.vB = up(vInit);
    this.xHost = new Float32Array(B * nT);
    this.xBuf = mk(this.xHost.byteLength);

    this.bIndptr = up(gdata.indptr);
    this.bPre = up(gdata.pre);
    this.bW = up(gdata.w);
    this.bTau = up(gdata.tau);
    this.bVrest = up(gdata.vrest);
    this.bRealIdx = up(gdata.realIdx);
    this.bRef = up(gdata.ref);
    this.bOrigBias = up(gdata.origBias);

    const mod = d.createShaderModule({ code: WGSL_GRADED });
    this.stepPipe = d.createComputePipeline({ layout: 'auto', compute: { module: mod, entryPoint: 'stepGraded' } });
    // Explicit layout for applyGraded (it reads group 0 binding 0 & 7 and group 1 binding 0..3)
    const bgl0 = d.createBindGroupLayout({
      entries: [
        { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'uniform' } },
        { binding: 7, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
      ],
    });
    const bgl1 = d.createBindGroupLayout({
      entries: [
        { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'storage' } },
        { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
        { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
        { binding: 3, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
      ],
    });
    this.applyPipe = d.createComputePipeline({
      layout: d.createPipelineLayout({ bindGroupLayouts: [bgl0, bgl1] }),
      compute: { module: mod, entryPoint: 'applyGraded' },
    });

    const mkStepBg = (src, dst) => d.createBindGroup({
      layout: this.stepPipe.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: { buffer: this.pBuf } },
        { binding: 1, resource: { buffer: this.bIndptr } },
        { binding: 2, resource: { buffer: this.bPre } },
        { binding: 3, resource: { buffer: this.bW } },
        { binding: 4, resource: { buffer: this.bTau } },
        { binding: 5, resource: { buffer: this.bVrest } },
        { binding: 6, resource: { buffer: this.xBuf } },
        { binding: 7, resource: { buffer: src } },
        { binding: 8, resource: { buffer: dst } },
      ],
    });
    this.bgStepAB = mkStepBg(this.vA, this.vB);
    this.bgStepBA = mkStepBg(this.vB, this.vA);

    this.bgApply0A = d.createBindGroup({
      layout: bgl0,
      entries: [{ binding: 0, resource: { buffer: this.pBuf } }, { binding: 7, resource: { buffer: this.vA } }],
    });
    this.bgApply0B = d.createBindGroup({
      layout: bgl0,
      entries: [{ binding: 0, resource: { buffer: this.pBuf } }, { binding: 7, resource: { buffer: this.vB } }],
    });
    this.bgApply1 = d.createBindGroup({
      layout: bgl1,
      entries: [
        { binding: 0, resource: { buffer: brain.aux } },
        { binding: 1, resource: { buffer: this.bRealIdx } },
        { binding: 2, resource: { buffer: this.bRef } },
        { binding: 3, resource: { buffer: this.bOrigBias } },
      ],
    });
    this.flip = false; // false -> current state in vA
  }

  _writeParams(enabledInt) {
    const { nReal, nT, dtMs, gainHz, rMaxHz, clampMv } = this.meta;
    const ab = new ArrayBuffer(48), u = new Uint32Array(ab), f = new Float32Array(ab);
    u[0] = nT; u[1] = nReal; u[2] = this.brain.B; u[3] = this.brain.N;
    f[4] = dtMs; f[5] = gainHz; f[6] = rMaxHz; f[7] = clampMv;
    f[8] = this.brain.p.dt / 1000.0; u[9] = enabledInt;
    this.brain.device.queue.writeBuffer(this.pBuf, 0, ab);
  }

  /** Step 10 ms of the graded optic lobe and scatter rates into the spiking brain's aux buffer. */
  flush(sim) {
    if (!this.enabled && this._applied === false) return;
    const d = this.brain.device, { nT, nReal, nCols, spectralSum } = this.meta, B = this.brain.B;
    this._writeParams(this.enabled ? 1 : 0);

    if (this.enabled) {
      const usedCols = this.gdata.usedCols, photoIdx = this.gdata.photoIdx;
      for (let b = 0; b < B; b++) {
        const s = sim.sensesOf(b);
        const colLight = s?.colLight;
        const base = b * nT;
        if (colLight) {
          // Fill all 3 photoreceptor pools (R16, R7, R8) per column
          for (let j = 0; j < usedCols.length; j++) {
            const c = usedCols[j];
            const lum = colLight[j] / spectralSum;
            this.xHost[base + photoIdx[c]] = lum;
            this.xHost[base + photoIdx[nCols + c]] = lum;
            this.xHost[base + photoIdx[2 * nCols + c]] = lum;
          }
        }
      }
      d.queue.writeBuffer(this.xBuf, 0, this.xHost);
    }

    const grid = (count) => {
      const w = Math.ceil(count / WG);
      return w <= 65535 ? [w, 1] : [256, Math.ceil(w / 256)];
    };

    const enc = d.createCommandEncoder();
    const pass = enc.beginComputePass();
    if (this.enabled) {
      const [sx, sy] = grid(nT * B);
      pass.setPipeline(this.stepPipe);
      for (let k = 0; k < 5; k++) {
        pass.setBindGroup(0, this.flip ? this.bgStepBA : this.bgStepAB);
        pass.dispatchWorkgroups(sx, sy);
        this.flip = !this.flip;
      }
    }
    const [ax, ay] = grid(nReal * B);
    pass.setPipeline(this.applyPipe);
    pass.setBindGroup(0, this.flip ? this.bgApply0B : this.bgApply0A);
    pass.setBindGroup(1, this.bgApply1);
    pass.dispatchWorkgroups(ax, ay);
    pass.end();
    d.queue.submit([enc.finish()]);
    this._applied = this.enabled;
  }
}
