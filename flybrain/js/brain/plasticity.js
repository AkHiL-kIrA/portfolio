// Mushroom-body learning for GPUBrain: the MB variant (makes Kenyon cells respond sparsely) and
// dopamine-gated plasticity at Kenyon cell (KC) -> MBON synapses, one set of weights per brain instance.
// Python reference: flybrain/wholebrain/mb.py (same sets, same rule). Data: data/learning.json
// (scripts/export_learning.py).
//
// MB variant (opt-in, see webapp/LEARNING.md):
//   alFix         drop chemical synapses of cholinergic antennal-lobe local neurons onto PNs/ORNs
//                 (in flies that excitation is mainly electrical, Yaksi & Wilson 2010) and switch off
//                 short-term depression on uniglomerular PN outputs
//   kcThresholds  each KC's rest-to-threshold gap from N(21.5, 5.6) mV (Turner et al. 2008)
// Rule, per synapse KC i -> MBON j taught by DAN type c, once per tick dt:
//   e_i <- e_i + (rate_i - e_i) dt / tau_e            KC eligibility (Hz)
//   D_c  = max(0, fast_c - slow_c)                     phasic DAN rate above its own recent mean (Hz)
//   w   <- w - eta D_c e_i w dt + (w0 - w) dt / tau_rec,  0 <= w <= w0
// Driving DANs (setDan) stands in for shock / sugar, like optogenetic activation in experiments.

const WG = 64;
const K_SHIFT = 28;
const SCALE = 1000;

export async function loadLearning(data, base = './data') {
  if (data.learning) return data.learning;
  const L = await (await fetch(`${base}/learning.json`)).json();
  data.learning = L;
  return L;
}

/** Edge position of pre -> post in the CSR, or -1. */
function edgeAt(data, pre, post) {
  for (let j = data.indptr[pre], end = data.indptr[pre + 1]; j < end; j++) if (data.indices[j] === post) return j;
  return -1;
}

/** CPU part of the MB variant and plasticity: modified synapse counts, STD exemptions, base bias,
 *  and the plastic synapse tables. Called by GPUBrain's constructor. */
/** MBON groups from the connectome types in learning.json. Valence groups follow optogenetic activation in
 *  Aso et al. 2014 eLife 3:e04580 (Fig. 2-3): glutamatergic MBONs drove avoidance (MB011B: MBON-γ5β′2a,
 *  β′2mp, β′2mp_bilateral = MBON01, 03, 04; MB434B: MBON-γ4>γ1γ2, β1>α = MBON05, 06); GABAergic MBON-γ1pedc>α/β
 *  (MB112C = MBON11) and cholinergic MBON-γ2α′1 (MB077B = MBON12) drove attraction. */
export const MBON_VALENCE = { avoid: ['MBON01', 'MBON03', 'MBON04', 'MBON05', 'MBON06'], attract: ['MBON11', 'MBON12'] };
export function mbonSets(data) {
  const T = data.learning.mbon_type, all = Object.keys(T).map(Number).sort((a, b) => a - b);
  const of = (types) => all.filter((i) => types.includes(T[i]));
  return { all, avoid: of(MBON_VALENCE.avoid), attract: of(MBON_VALENCE.attract), type: T };
}

export function prepareVariant(data, variant = {}, plastic = false) {
  const L = data.learning;
  if (!L) throw new Error('MB variant needs loadLearning(data) first');
  const V = L.variant, N = data.N;
  const counts = new Int16Array(data.counts);          // copy: the shared data stays untouched
  const out = { counts, stdOff: [], baseBias: null, plastic: null };
  if (variant.alFix) {
    const tgt = new Uint8Array(N); for (const i of V.eln_targets) tgt[i] = 1;
    let n = 0;
    for (const i of V.eln) for (let j = data.indptr[i], end = data.indptr[i + 1]; j < end; j++) if (tgt[data.indices[j]]) { counts[j] = 0; n++; }
    out.stdOff = V.upn;
    out.droppedEdges = n;
  }
  if (variant.kcThresholds) {
    const gap0 = data.meta.params.v_th - data.meta.params.v_rest;
    out.baseBias = new Float32Array(N);
    V.kc.forEach((i, k) => { out.baseBias[i] = -(V.kc_gap_mv[k] - gap0); });
  }
  if (variant.mbonGain && variant.mbonGain !== 1) {
    // Output boost (model assumption): MBON -> rest-of-brain synapses x gain. Synapses onto KCs, DANs and other
    // MBONs (the mushroom-body circuit itself) are left alone. See mbonSets() and LEARNING.md section 9.
    const g = variant.mbonGain, inMB = new Uint8Array(N), S = mbonSets(data);
    for (const i of V.kc) inMB[i] = 1;
    for (const d of L.dans) for (const i of d.idx) inMB[i] = 1;
    for (const i of S.all) inMB[i] = 1;
    let edges = 0, syn = 0;
    for (const i of S.all) for (let j = data.indptr[i], end = data.indptr[i + 1]; j < end; j++) {
      if (inMB[data.indices[j]] || !counts[j]) continue;
      syn += Math.abs(counts[j]); edges++;
      counts[j] = Math.max(-32768, Math.min(32767, Math.round(counts[j] * g)));
    }
    out.boost = { gain: g, edges, synapses: syn, mbons: S.all.length };
  }
  if (plastic) {
    // synapses sorted by compartment (contiguous ranges for the summary), KC rows for delivery
    const S0 = L.syn.pre.length, order = Array.from({ length: S0 }, (_, s) => s).sort((a, b) => L.syn.comp[a] - L.syn.comp[b]);
    const kcSlot = new Uint32Array(N).fill(0xffffffff), kcs = [...new Set(L.syn.pre)].sort((a, b) => a - b);
    kcs.forEach((i, k) => { kcSlot[i] = k; });
    const S = S0, C = L.dans.length;
    const post = new Uint32Array(S), w0 = new Float32Array(S), comp = new Uint32Array(S), preSlot = new Uint32Array(S);
    const cptr = new Uint32Array(C + 1), rows = kcs.map(() => []);
    order.forEach((s, k) => {
      const pre = L.syn.pre[s], j = edgeAt(data, pre, L.syn.post[s]);
      if (j < 0) throw new Error(`plastic synapse ${pre}->${L.syn.post[s]} not in the wiring`);
      post[k] = L.syn.post[s]; w0[k] = counts[j]; comp[k] = L.syn.comp[s]; preSlot[k] = kcSlot[pre];
      counts[j] = 0;                                  // delivered per instance by the plastic kernel instead
      rows[kcSlot[pre]].push(k);
      cptr[comp[k] + 1]++;
    });
    for (let c = 0; c < C; c++) cptr[c + 1] += cptr[c];
    const kptr = new Uint32Array(kcs.length + 1);
    rows.forEach((r, k) => { kptr[k + 1] = kptr[k] + r.length; });
    const ksyn = Uint32Array.from(rows.flat());
    const dptr = new Uint32Array(C + 1), dlist = [];
    L.dans.forEach((d, c) => { dlist.push(...d.idx); dptr[c + 1] = dlist.length; });
    out.plastic = { S, C, K: kcs.length, kcs: Uint32Array.from(kcs), kcSlot, post, w0, comp, preSlot, cptr, kptr, ksyn,
                    dptr, dlist: Uint32Array.from(dlist), dans: L.dans };
  }
  return out;
}

const WGSL = /* wgsl */`
struct LP { B: u32, S: u32, K: u32, C: u32, dt: f32, eta: f32, ke: f32, kf: f32, ks: f32, kr: f32, _a: u32, _b: u32 };

// ---- delivery of KC spikes through the per-instance plastic weights (same arithmetic as deliver)
@group(1) @binding(0) var<uniform> L: LP;
@group(1) @binding(1) var<storage, read> kslot: array<u32>;
@group(1) @binding(2) var<storage, read> kptr: array<u32>;
@group(1) @binding(3) var<storage, read> ksyn: array<u32>;
@group(1) @binding(4) var<storage, read> spost: array<u32>;
@group(1) @binding(5) var<storage, read> pw: array<f32>;
@group(1) @binding(6) var<storage, read_write> ring: array<atomic<i32>>;
@group(1) @binding(7) var<storage, read> spikes: array<u32>;
@group(1) @binding(8) var<storage, read> clock: array<u32>;

@compute @workgroup_size(${WG}) fn pdeliver(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let k = wg.x + wg.y * 65535u;
  if (k >= clock[1]) { return; }
  let e = spikes[2u * k];
  let gi = e & ${(1 << K_SHIFT) - 1}u;
  let b = gi / P.N;
  let i = gi - b * P.N;
  let ks = kslot[i];
  if (ks == 0xffffffffu) { return; }
  let res_at = bitcast<f32>(spikes[2u * k + 1u]);
  let base = ((clock[2] + (e >> ${K_SHIFT}u) + P.D) % P.R) * P.total + b * P.N;
  let scale = P.w_scale * res_at * ${SCALE}.0;
  let end = kptr[ks + 1u];
  for (var j = kptr[ks] + li; j < end; j = j + ${WG}u) {
    let s = ksyn[j];
    atomicAdd(&ring[base + spost[s]], i32(round(pw[b * L.S + s] * scale)));
  }
}
`;

const WGSL_RULE = /* wgsl */`
struct LP { B: u32, S: u32, K: u32, C: u32, dt: f32, eta: f32, ke: f32, kf: f32, ks: f32, kr: f32, _a: u32, _b: u32 };
@group(1) @binding(0) var<uniform> L: LP;
@group(1) @binding(1) var<storage, read> counts: array<u32>;
@group(1) @binding(2) var<storage, read> kcs: array<u32>;
@group(1) @binding(3) var<storage, read_write> elig: array<f32>;      // [B][K]
@group(1) @binding(4) var<storage, read> dptr: array<u32>;
@group(1) @binding(5) var<storage, read> dlist: array<u32>;
@group(1) @binding(6) var<storage, read_write> dstate: array<vec4f>;  // [B][C] fast, slow, D, last rate

@compute @workgroup_size(${WG}) fn eligibility(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= L.B * L.K) { return; }
  let b = id.x / L.K;
  let ks = id.x - b * L.K;
  let rate = f32(counts[b * P.N + kcs[ks]]) / L.dt;
  elig[id.x] = elig[id.x] + (rate - elig[id.x]) * L.ke;
}

@compute @workgroup_size(${WG}) fn dopamine(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= L.B * L.C) { return; }
  let b = id.x / L.C;
  let c = id.x - b * L.C;
  var n = 0u;
  for (var j = dptr[c]; j < dptr[c + 1u]; j = j + 1u) { n = n + counts[b * P.N + dlist[j]]; }
  let r = f32(n) / f32(max(1u, dptr[c + 1u] - dptr[c])) / L.dt;
  var d = dstate[id.x];
  d.x = d.x + (r - d.x) * L.kf;
  d.y = d.y + (r - d.y) * L.ks;
  d.z = max(0.0, d.x - d.y);
  d.w = r;
  dstate[id.x] = d;
}
`;

const WGSL_UPDATE = /* wgsl */`
struct LP { B: u32, S: u32, K: u32, C: u32, dt: f32, eta: f32, ke: f32, kf: f32, ks: f32, kr: f32, _a: u32, _b: u32 };
@group(1) @binding(0) var<uniform> L: LP;
@group(1) @binding(1) var<storage, read_write> pw: array<f32>;
@group(1) @binding(2) var<storage, read> w0: array<f32>;
@group(1) @binding(3) var<storage, read> scomp: array<u32>;
@group(1) @binding(4) var<storage, read> spre: array<u32>;
@group(1) @binding(5) var<storage, read> elig: array<f32>;
@group(1) @binding(6) var<storage, read> dstate: array<vec4f>;
@group(1) @binding(7) var<storage, read> enabled: array<u32>;         // [B] 1 = learning on

@compute @workgroup_size(${WG}) fn update(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) nw: vec3u) {
  let x = id.x + id.y * nw.x * ${WG}u;
  if (x >= L.B * L.S || P.N == 0u) { return; }
  let b = x / L.S;
  let s = x - b * L.S;
  if (enabled[b] == 0u) { return; }
  let D = dstate[b * L.C + scomp[s]].z;
  let e = elig[b * L.K + spre[s]];
  var w = pw[x];
  let w0s = w0[s];
  w = w - L.eta * D * e * w * L.dt + (w0s - w) * L.kr;
  pw[x] = clamp(w, 0.0, w0s);
}

@group(1) @binding(8) var<storage, read> cptr: array<u32>;
@group(1) @binding(9) var<storage, read_write> summary: array<f32>;  // [B][C][2] sum w / sum w0, share weakened > 10 %

@compute @workgroup_size(${WG}) fn summarize(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= L.B * L.C || P.N == 0u) { return; }
  let b = id.x / L.C;
  let c = id.x - b * L.C;
  var a = 0.0; var z = 0.0; var weak = 0u;
  for (var s = cptr[c]; s < cptr[c + 1u]; s = s + 1u) {
    let w = pw[b * L.S + s];
    a = a + w; z = z + w0[s];
    if (w < 0.9 * w0[s]) { weak = weak + 1u; }
  }
  summary[2u * id.x] = select(1.0, a / z, z > 0.0);
  summary[2u * id.x + 1u] = f32(weak) / f32(max(1u, cptr[c + 1u] - cptr[c]));
}
`;

const DEFAULT_RULE = { eta: 1.0e-3, tau_e: 2.0, tau_fast: 0.3, tau_slow: 30.0, tau_rec: 600.0 };

/** Per-instance KC->MBON plasticity. Created by GPUBrain when `plasticity` is given. */
export class Plasticity {
  constructor(brain, tables, opts = {}) {
    this.brain = brain; this.T = tables;
    this.rule = { ...DEFAULT_RULE, ...(brain.data.learning.rule || {}), ...(opts.rule || {}) };
    this.B = brain.B;
    this.ticks = 0;
    this.danHz = new Float32Array(this.B * tables.dlist.length);
    this._danDirty = true;
    this.enabled = new Uint32Array(this.B).fill(1);
    if (opts.enabled) opts.enabled.forEach((on, b) => { this.enabled[b] = on ? 1 : 0; });
    this.comps = tables.dans.map((d, c) => ({ type: d.type, comp: d.comp, valence: d.valence, n: tables.cptr[c + 1] - tables.cptr[c] }));
  }

  /** Called by GPUBrain after its pipelines exist. */
  init() {
    const b = this.brain, d = b.device, T = this.T, B = this.B, up = b._upload, mk = b._mk;
    const S = GPUBufferUsage.STORAGE, CD = GPUBufferUsage.COPY_DST, CS = GPUBufferUsage.COPY_SRC;
    this.buf = {
      lp: d.createBuffer({ size: 48, usage: GPUBufferUsage.UNIFORM | CD }),
      kslot: up(T.kcSlot), kptr: up(T.kptr), ksyn: up(T.ksyn), post: up(T.post), w0: up(T.w0), comp: up(T.comp),
      pre: up(T.preSlot), cptr: up(T.cptr), kcs: up(T.kcs), dptr: up(T.dptr), dlist: up(T.dlist),
      pw: mk(B * T.S * 4, S | CD | CS), elig: mk(B * T.K * 4), dstate: mk(B * T.C * 16, S | CD | CS),
      enabled: up(this.enabled), summary: mk(B * T.C * 8, S | CD | CS),
    };
    const danIdx = new Uint32Array(B * T.dlist.length);
    for (let i = 0; i < B; i++) for (let k = 0; k < T.dlist.length; k++) danIdx[i * T.dlist.length + k] = i * b.N + T.dlist[k];
    this.buf.danIdx = up(danIdx); this.buf.danVal = mk(danIdx.byteLength);
    this.buf.danN = d.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | CD });
    d.queue.writeBuffer(this.buf.danN, 0, new Uint32Array([danIdx.length, 2, 0, 0]));
    this.resetMemory();
    const mod = (code) => d.createShaderModule({ code: b.commonWGSL + code });
    const m1 = mod(WGSL), m2 = mod(WGSL_RULE), m3 = mod(WGSL_UPDATE);
    const pipe = (m, e) => d.createComputePipeline({ layout: 'auto', compute: { module: m, entryPoint: e } });
    this.p = { deliver: pipe(m1, 'pdeliver'), elig: pipe(m2, 'eligibility'), dop: pipe(m2, 'dopamine'), update: pipe(m3, 'update'), sum: pipe(m3, 'summarize') };
    const U = this.buf, bg = (p, g, list) => b._bg(p, g, list);
    this.g = {
      deliver: [bg(this.p.deliver, 0, [b.params]), bg(this.p.deliver, 1, [U.lp, U.kslot, U.kptr, U.ksyn, U.post, U.pw, b.ring, b.spikes, b.clock])],
      elig: [bg(this.p.elig, 0, [b.params]), bg(this.p.elig, 1, [U.lp, b.counts, U.kcs, U.elig])],
      dop: [bg(this.p.dop, 0, [b.params]), bg(this.p.dop, 1, [U.lp, b.counts, null, null, U.dptr, U.dlist, U.dstate])],
      update: [bg(this.p.update, 0, [b.params]), bg(this.p.update, 1, [U.lp, U.pw, U.w0, U.comp, U.pre, U.elig, U.dstate, U.enabled])],
      sum: [bg(this.p.sum, 0, [b.params]), bg(this.p.sum, 1, [U.lp, U.pw, U.w0, null, null, null, null, null, U.cptr, U.summary])],
      dan: [bg(b.pipes.scatter, 0, [b.params]), bg(b.pipes.scatter, 1, [b.aux, U.danIdx, U.danVal, U.danN])],
    };
  }

  /** Forget everything learned: weights back to the connectome, traces cleared (all or one instance). */
  resetMemory(instance = null) {
    const q = this.brain.device.queue, T = this.T;
    const list = instance == null ? [...Array(this.B).keys()] : [instance];
    for (const b of list) {
      q.writeBuffer(this.buf.pw, b * T.S * 4, T.w0);
      q.writeBuffer(this.buf.elig, b * T.K * 4, new Float32Array(T.K));
      q.writeBuffer(this.buf.dstate, b * T.C * 16, new Float32Array(T.C * 4));
    }
    if (instance == null) this.ticks = 0;
  }

  /** Learning on/off for one instance (off = weights frozen where they are). */
  setEnabled(instance, on) {
    this.enabled[instance] = on ? 1 : 0;
    this.brain.device.queue.writeBuffer(this.buf.enabled, 0, this.enabled);
  }

  /** Drive the DANs of one valence ('punishment' = PPL1, 'reward' = PAM) of one instance at hz (0 = off). */
  setDan(instance, valence, hz) {
    const T = this.T, n = T.dlist.length;
    T.dans.forEach((d, c) => {
      if (d.valence !== valence) return;
      for (let j = T.dptr[c]; j < T.dptr[c + 1]; j++) this.danHz[instance * n + j] = hz;
    });
    this._danDirty = true;
  }

  /** Before the steps of a tick: upload DAN drive (Poisson rates). */
  encodePre(pass) {
    const b = this.brain;
    if (this._danDirty) { b.device.queue.writeBuffer(this.buf.danVal, 0, this.danHz); this._danDirty = false; }
    b._dispatch(pass, 'scatter', this.g.dan, Math.ceil(this.danHz.length / WG));
  }

  /** Inside the step loop, right after the shared deliver: KC spikes through per-instance weights. */
  encodeDeliver(pass) {
    pass.setPipeline(this.p.deliver); this.g.deliver.forEach((g, i) => pass.setBindGroup(i, g));
    pass.dispatchWorkgroupsIndirect(this.brain.args, 0);
  }

  /** After the steps (spike counts of this tick still in brain.counts): traces and weights. */
  encodePost(pass, ms) {
    const b = this.brain, T = this.T, R = this.rule, dt = ms / 1000, B = this.B;
    this.ticks++;
    const lp = new ArrayBuffer(48), u = new Uint32Array(lp), f = new Float32Array(lp);
    u[0] = B; u[1] = T.S; u[2] = T.K; u[3] = T.C;
    f[4] = dt; f[5] = R.eta; f[6] = 1 - Math.exp(-dt / R.tau_e); f[7] = 1 - Math.exp(-dt / R.tau_fast);
    f[8] = Math.max(1 - Math.exp(-dt / R.tau_slow), 1 / this.ticks);   // running mean until tau_slow is reached
    f[9] = 1 - Math.exp(-dt / R.tau_rec);
    b.device.queue.writeBuffer(this.buf.lp, 0, lp);
    b._dispatch(pass, 'elig', this.g.elig, Math.ceil(B * T.K / WG), 1, this.p.elig);
    b._dispatch(pass, 'dop', this.g.dop, Math.ceil(B * T.C / WG), 1, this.p.dop);
    const n = Math.ceil(B * T.S / WG), gx = Math.min(n, 65535), gy = Math.ceil(n / 65535);
    b._dispatch(pass, 'update', this.g.update, gx, gy, this.p.update);
  }

  /** Current plastic weights of one instance (synapse-count units, order of this.T: post, w0, comp, preSlot). */
  async weights(instance = 0) {
    const d = this.brain.device, T = this.T, bytes = T.S * 4;
    const read = d.createBuffer({ size: bytes, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
    const enc = d.createCommandEncoder();
    enc.copyBufferToBuffer(this.buf.pw, instance * bytes, read, 0, bytes);
    d.queue.submit([enc.finish()]);
    await read.mapAsync(GPUMapMode.READ);
    const w = new Float32Array(read.getMappedRange().slice(0));
    read.unmap(); read.destroy();
    return w;
  }

  /** Summed KC->MBON input per compartment for given per-neuron KC spike counts (e.g. from brain.fired()):
   *  sum over plastic synapses of w * spikes of its KC. */
  drive(weights, kcCounts) {
    const T = this.T, out = new Float64Array(T.C);
    for (let s = 0; s < T.S; s++) out[T.comp[s]] += weights[s] * kcCounts[T.kcs[T.preSlot[s]]];
    return out;
  }

  /** Mean w / w0 per compartment for every instance: [[c0, c1, ...], ...] (one GPU read-back). */
  async summary() {
    const b = this.brain, d = b.device, T = this.T, B = this.B;
    if (this._sumBusy) return this._lastSummary || null;
    this._sumBusy = true;
    const enc = d.createCommandEncoder(), pass = enc.beginComputePass();
    b._dispatch(pass, 'sum', this.g.sum, Math.ceil(B * T.C / WG), 1, this.p.sum);
    pass.end();
    const size = B * T.C * 8 + B * T.C * 16;
    const read = this._sumRead || (this._sumRead = d.createBuffer({ size, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST }));
    enc.copyBufferToBuffer(this.buf.summary, 0, read, 0, B * T.C * 8);
    enc.copyBufferToBuffer(this.buf.dstate, 0, read, B * T.C * 8, B * T.C * 16);
    d.queue.submit([enc.finish()]);
    await read.mapAsync(GPUMapMode.READ);
    const all = new Float32Array(read.getMappedRange().slice(0));
    read.unmap();
    this._sumBusy = false;
    const out = [];
    for (let i = 0; i < B; i++) {
      const o = B * T.C * 2, at = (c, k) => all[o + (i * T.C + c) * 4 + k];
      out.push({
        scale: Array.from({ length: T.C }, (_, c) => all[2 * (i * T.C + c)]),          // mean w / w0
        weakened: Array.from({ length: T.C }, (_, c) => all[2 * (i * T.C + c) + 1]),   // share of synapses below 0.9 w0
        dopamine: Array.from({ length: T.C }, (_, c) => at(c, 2)),                    // phasic DAN rate (Hz), the teaching signal
        danHz: Array.from({ length: T.C }, (_, c) => at(c, 3)),                       // DAN rate in the last tick
      });
    }
    this._lastSummary = out;
    return out;
  }
}
