// Whole-CNS leaky integrate-and-fire network on WebGPU.
//
// Same model as flybrain/wholebrain/lif_torch.py (Shiu et al. 2024 parameters plus
// spike-frequency adaptation and short-term depression). Several independent brains
// ("instances") can run at once: they share one copy of the wiring and each has its own
// membrane state, so a fly can play itself or several bodies can share the connectome.
//
// Steps are 0.5 ms. A spike reaches its targets D steps later (synaptic delay, D = 4 here),
// so up to F = D consecutive steps never see each other's spikes. The GPU therefore works
// in blocks of F steps (all on the GPU, no CPU round trip):
//   membrane  each thread loads one neuron once, integrates F steps in registers (reading
//             that step's arrivals from the ring), appends every spike to a list, stores once
//   mkargs    turns the spike count into indirect-dispatch arguments, advances the clock
//   deliver   one workgroup per spike adds its weighted synapses into the ring slot of its
//             arrival step (spike step + D); fixed-point i32 atomics (WGSL has no float atomics)
// Integer sums do not depend on order, so any F (and any spike order) gives bit-identical
// results to stepping one by one. The ring has R = D + F slots.
// Per tick (several blocks) the CPU writes sensory rates and reads back group counts.
//
// Structure (for extensions such as plasticity): WGSL is split into sections below; each
// entry point gets a pipeline in this.pipes and bind groups in this.groups; encodeSteps()
// records the step loop into a compute pass; submit() = one tick (encode, submit, read back).
//
// Optional mushroom-body learning (js/brain/plasticity.js, default off; with both options absent the
// GPU work is exactly as before): `variant` changes the wiring/parameters once at creation (MB fix),
// `plasticity` adds per-instance KC->MBON weights with hooks before the steps, after each deliver,
// and after the steps of every tick.
import { prepareVariant, Plasticity } from './plasticity.js';

const SCALE = 1000;          // fixed point: 1 unit = 1 microvolt
const WG = 64;
const MAX_FUSE = 8;          // most steps per membrane dispatch (local arrays are this long)
const K_SHIFT = 28;          // spike list entry: global neuron index | (step within block << 28)

const WGSL_COMMON = /* wgsl */`
struct Params {
  N: u32, total: u32, R: u32, D: u32,
  v_rest: f32, v_reset: f32, v_th: f32, g_decay: f32,
  v_factor: f32, a_decay: f32, rec_factor: f32, t_ref: f32,
  dt: f32, adapt_b: f32, w_scale: f32, seed: u32,
};
@group(0) @binding(0) var<uniform> P: Params;

fn pcg(x: u32) -> u32 {
  let s = x * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
`;

// One thread per neuron (all instances), F steps. Only this thread touches its neuron's
// state, ring entries of the slots being read, and counts, so plain loads/stores suffice.
// clock is read-only here (a plain load; an atomicLoad becomes a contended RMW on D3D12).
const WGSL_MEMBRANE = /* wgsl */`
override F: u32 = 1u;
@group(1) @binding(0) var<storage, read_write> state: array<vec4f>;   // v, g, refractory left, adaptation
@group(1) @binding(1) var<storage, read_write> aux: array<vec4f>;     // resources (STD), bias mV, input prob/step, std_u
@group(1) @binding(2) var<storage, read_write> ring: array<i32>;      // [R][total] arriving input, fixed point
@group(1) @binding(3) var<storage, read_write> spikes: array<u32>;    // pairs: index | k << 28, resources at spike (bits)
@group(1) @binding(4) var<storage, read_write> ctrl: array<atomic<u32>>; // 0 spike count
@group(1) @binding(5) var<storage, read_write> counts: array<u32>;    // spikes per neuron since harvest
@group(1) @binding(6) var<storage, read> clock: array<u32>;           // 0 first step of this block

@compute @workgroup_size(${WG}) fn membrane(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) nw: vec3u) {
  let gi = id.x + id.y * nw.x * ${WG}u;
  if (gi >= P.total) { return; }
  let step0 = clock[0];
  var st = state[gi];
  var ax = aux[gi];
  var fk: array<u32, ${MAX_FUSE}>;
  var fres: array<f32, ${MAX_FUSE}>;
  var nf = 0u;
  for (var k = 0u; k < F; k = k + 1u) {
    let step = step0 + k;
    let ri = (step % P.R) * P.total + gi;
    let arriving = f32(ring[ri]) / ${SCALE}.0;
    ring[ri] = 0;
    st.y = st.y * P.g_decay + arriving;
    let awake = st.z <= 0.0;
    st.w = st.w * P.a_decay;
    if (awake) { st.x = st.x + (P.v_rest - st.x + st.y - st.w + ax.y) * P.v_factor; }
    st.z = st.z - P.dt;
    let r = f32(pcg(gi ^ pcg(step * 2654435761u + P.seed))) / 4294967296.0;
    let fired = awake && (st.x > P.v_th || r < ax.z);
    ax.x = ax.x + (1.0 - ax.x) * P.rec_factor;
    if (fired) {
      fk[nf] = k; fres[nf] = ax.x; nf = nf + 1u;
      ax.x = ax.x - ax.x * ax.w;
      st.x = P.v_reset;
      st.z = P.t_ref;
      st.w = st.w + P.adapt_b;
    }
  }
  state[gi] = st;
  aux[gi] = ax;
  if (nf > 0u) {
    counts[gi] = counts[gi] + nf;
    let at = atomicAdd(&ctrl[0], nf);
    for (var j = 0u; j < nf; j = j + 1u) {
      spikes[2u * (at + j)] = gi | (fk[j] << ${K_SHIFT}u);
      spikes[2u * (at + j) + 1u] = bitcast<u32>(fres[j]);
    }
  }
}
`;

const WGSL_MKARGS = /* wgsl */`
override F: u32 = 1u;
@group(0) @binding(1) var<storage, read_write> ctrl2: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> args: array<u32, 3>;
@group(0) @binding(3) var<storage, read_write> clock2: array<u32>;    // 0 next block's first step, 1 last count, 2 last block's first step

@compute @workgroup_size(1) fn mkargs() {
  let c = atomicExchange(&ctrl2[0], 0u);
  let s = clock2[0];
  clock2[1] = c;
  clock2[2] = s;
  clock2[0] = s + F;
  args[0] = min(c, 65535u);
  args[1] = (c + 65534u) / 65535u;
  args[2] = 1u;
}
`;

const WGSL_DELIVER = /* wgsl */`
@group(1) @binding(0) var<storage, read> indptr: array<u32>;
@group(1) @binding(1) var<storage, read> indices: array<u32>;
@group(1) @binding(2) var<storage, read> weights: array<u32>;          // two int16 synapse counts per word
@group(1) @binding(3) var<storage, read_write> ring2: array<atomic<i32>>;
@group(1) @binding(4) var<storage, read> spikes2: array<u32>;
@group(1) @binding(5) var<storage, read> clock3: array<u32>;

@compute @workgroup_size(${WG}) fn deliver(@builtin(workgroup_id) wg: vec3u, @builtin(local_invocation_index) li: u32) {
  let k = wg.x + wg.y * 65535u;
  if (k >= clock3[1]) { return; }
  let e = spikes2[2u * k];
  let gi = e & ${(1 << K_SHIFT) - 1}u;
  let res_at = bitcast<f32>(spikes2[2u * k + 1u]);
  let b = gi / P.N;
  let i = gi - b * P.N;
  let base = ((clock3[2] + (e >> ${K_SHIFT}u) + P.D) % P.R) * P.total + b * P.N;
  let scale = P.w_scale * res_at * ${SCALE}.0;
  let end = indptr[i + 1u];
  for (var j = indptr[i] + li; j < end; j = j + ${WG}u) {
    let word = weights[j >> 1u];
    let w16 = select(i32(word << 16u) >> 16u, i32(word) >> 16u, (j & 1u) == 1u);
    atomicAdd(&ring2[base + indices[j]], i32(round(f32(w16) * scale)));
  }
}
`;

const WGSL_INPUTS = /* wgsl */`
@group(1) @binding(0) var<storage, read_write> aux2: array<vec4f>;
@group(1) @binding(1) var<storage, read> drive_idx: array<u32>;
@group(1) @binding(2) var<storage, read> drive_val: array<f32>;      // Hz (prob) or mV (bias)
@group(1) @binding(3) var<uniform> drive_n: vec4u;                     // count, field (2 prob, 1 bias)

@compute @workgroup_size(${WG}) fn scatter(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= drive_n.x) { return; }
  let gi = drive_idx[id.x];
  if (drive_n.y == 2u) { aux2[gi].z = drive_val[id.x] * P.dt / 1000.0; } else { aux2[gi].y = drive_val[id.x]; }
}
`;

const WGSL_READOUT = /* wgsl */`
@group(0) @binding(1) var<storage, read> counts3: array<u32>;
@group(0) @binding(2) var<storage, read> members: array<u32>;
@group(0) @binding(3) var<storage, read> member_gid: array<u32>;
@group(0) @binding(4) var<storage, read_write> gcount: array<atomic<u32>>;
@group(0) @binding(5) var<uniform> n_members: vec4u;
@group(1) @binding(0) var<storage, read_write> counts2: array<u32>;
@group(1) @binding(4) var<storage, read_write> viz: array<u32>;

@compute @workgroup_size(${WG}) fn groupsum(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) nw: vec3u) {
  let m = id.x + id.y * nw.x * ${WG}u;
  if (m >= n_members.x) { return; }
  let c = counts3[members[m]];
  if (c > 0u) { atomicAdd(&gcount[member_gid[m]], c); }
}

@compute @workgroup_size(${WG}) fn harvest(@builtin(global_invocation_id) id: vec3u, @builtin(num_workgroups) nw: vec3u) {
  let gi = id.x + id.y * nw.x * ${WG}u;
  if (gi >= P.total) { return; }
  let c = counts2[gi];
  if (c > 0u) { viz[gi] = viz[gi] + c; counts2[gi] = 0u; }
}
`;

const SHADERS = { membrane: WGSL_MEMBRANE, mkargs: WGSL_MKARGS, deliver: WGSL_DELIVER, scatter: WGSL_INPUTS,
                  groupsum: WGSL_READOUT, harvest: WGSL_READOUT };

function grid(n) {               // workgroup counts for n threads (2D past the 65535 limit)
  const groups = Math.ceil(n / WG);
  return groups <= 65535 ? [groups, 1] : [65535, Math.ceil(groups / 65535)];
}

export class GPUBrain {
  /** variant: { alFix, kcThresholds } MB fix; plasticity: true or { rule, enabled: [per instance] }.
   *  Both need loadLearning(data) (plasticity.js) first. Default: neither (unchanged model). */
  static async create(data, { instances = 1, seed = 1, adapter = null, variant = null, plasticity = null } = {}) {
    if (!navigator.gpu) throw new Error('This browser has no WebGPU');
    adapter = adapter || await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
    if (!adapter) throw new Error('No WebGPU adapter');
    const need = Math.max(data.nnz * 4, data.N * instances * 8 * 4 + 64);
    const L = adapter.limits;
    if (L.maxStorageBufferBindingSize < need) throw new Error('GPU buffers too small for the connectome');
    const device = await adapter.requestDevice({
      requiredLimits: { maxStorageBufferBindingSize: Math.min(L.maxStorageBufferBindingSize, 2 ** 31 - 4),
                        maxBufferSize: Math.min(L.maxBufferSize, 2 ** 31) },
    });
    const brain = new GPUBrain(device, adapter, data, instances, seed, { variant, plasticity });
    await brain.ready;
    return brain;
  }

  constructor(device, adapter, data, instances, seed, { variant = null, plasticity = null } = {}) {
    this.device = device; this.adapter = adapter; this.data = data;
    this.B = instances; this.N = data.N; this.total = data.N * instances;
    if (this.total >= 2 ** K_SHIFT) throw new Error('Too many brain instances for one GPUBrain');
    this.errors = [];
    device.addEventListener('uncapturederror', (e) => { this.errors.push(e.error.message); console.error(e.error.message); });
    const p = data.meta.params;
    this.p = p;
    this.D = Math.max(1, Math.round(p.delay / p.dt));
    this.F = Math.min(this.D, MAX_FUSE);              // steps per membrane dispatch (see top)
    this.R = this.D + this.F;                          // ring slots
    this.timeMs = 0;
    this.stepMs = p.dt;

    const S = GPUBufferUsage.STORAGE, CD = GPUBufferUsage.COPY_DST, CS = GPUBufferUsage.COPY_SRC;
    const mk = (size, usage = S | CD) => device.createBuffer({ size: Math.max(16, Math.ceil(size / 4) * 4), usage });
    const upload = (arr, usage = S | CD) => { const b = mk(arr.byteLength, usage); device.queue.writeBuffer(b, 0, arr); return b; };
    this._mk = mk; this._upload = upload;

    // MB learning options (plasticity.js): modified counts, STD exemptions, KC thresholds, plastic tables
    this.commonWGSL = WGSL_COMMON;
    this.mb = (variant || plasticity) ? prepareVariant(data, variant || {}, !!plasticity) : null;

    // wiring (shared)
    this.indptr = upload(data.indptr);
    this.indices = upload(data.indices);
    const packed = new Uint32Array(Math.ceil(data.nnz / 2));
    new Int16Array(packed.buffer).set(this.mb ? this.mb.counts : data.counts);
    this.weights = upload(packed);

    // state per instance
    // a neuron fires at most once per (refractory steps + 1), so a block of F steps lists at most
    // ceil(F / that) spikes per neuron
    const gap = Math.max(1, Math.floor(p.t_ref / p.dt)) + 1;
    this.state = mk(this.total * 16);
    this.aux = mk(this.total * 16);
    this.ring = mk(this.R * this.total * 4);
    this.spikes = mk(this.total * Math.ceil(this.F / gap) * 8);
    this.ctrl = mk(16, S | CD | CS);                   // 0 spike count (atomic)
    this.clock = mk(16, S | CD | CS);                  // 0 next step, 1 last spike count, 2 last block's first step
    this.counts = mk(this.total * 4);
    this.viz = mk(this.total * 4, S | CD | CS);
    this.args = mk(12, S | GPUBufferUsage.INDIRECT | CD);

    const params = new ArrayBuffer(64), u = new Uint32Array(params), f = new Float32Array(params);
    u[0] = this.N; u[1] = this.total; u[2] = this.R; u[3] = this.D;
    f[4] = p.v_rest; f[5] = p.v_reset; f[6] = p.v_th; f[7] = Math.exp(-p.dt / p.tau_syn);
    f[8] = p.dt / p.tau_m; f[9] = Math.exp(-p.dt / p.tau_adapt); f[10] = 1 - Math.exp(-p.dt / p.tau_rec); f[11] = p.t_ref;
    f[12] = p.dt; f[13] = p.adapt_b; f[14] = p.w_syn; u[15] = seed >>> 0;
    this.params = device.createBuffer({ size: 64, usage: GPUBufferUsage.UNIFORM | CD });
    device.queue.writeBuffer(this.params, 0, params);

    this.stdU = new Float32Array(this.N);
    for (let i = 0; i < this.N; i++) this.stdU[i] = data.sensory[i] ? 0 : p.std_u;   // no STD on sensory afferents
    if (this.mb) for (const i of this.mb.stdOff) this.stdU[i] = 0;
    this.plastic = this.mb?.plastic ? new Plasticity(this, this.mb.plastic, plasticity === true ? {} : plasticity) : null;
    this.reset();

    const byCode = new Map();
    for (const code of new Set(Object.values(SHADERS))) byCode.set(code, device.createShaderModule({ code: WGSL_COMMON + code }));
    this.modules = Object.fromEntries(Object.entries(SHADERS).map(([entry, code]) => [entry, byCode.get(code)]));
    this.ready = Promise.all([...byCode.values()].map((m) => m.getCompilationInfo())).then((infos) => {
      const errs = infos.flatMap((info) => info.messages.filter((m) => m.type === 'error'));
      if (errs.length) throw new Error('WGSL: ' + errs.map((m) => `${m.lineNum}: ${m.message}`).join('; '));
      this._pipelines();
    });
    this.groupNames = [];
    this.drive = null;
    this._readPool = [];
  }

  _pipelines() {
    const d = this.device;
    const pipe = (entry, constants, layout = 'auto') =>
      d.createComputePipeline({ layout, compute: { module: this.modules[entry], entryPoint: entry, constants } });
    // Variants that differ only in the override F (a shorter last block) share one explicit
    // layout, so the same bind groups fit all of them. (Chromium refuses a 'auto' layout's
    // bind group layouts inside createPipelineLayout.) Binding kinds: u uniform, s storage, r read-only.
    const bgl = (kinds) => d.createBindGroupLayout({ entries: [...kinds].map((k, i) => k !== '-' && { binding: i,
      visibility: GPUShaderStage.COMPUTE, buffer: { type: { u: 'uniform', s: 'storage', r: 'read-only-storage' }[k] } }).filter(Boolean) });
    const variants = (entry, kinds) => {
      const layout = d.createPipelineLayout({ bindGroupLayouts: kinds.map(bgl) });
      const m = new Map();
      const get = (f) => { if (!m.has(f)) m.set(f, pipe(entry, { F: f }, layout)); return m.get(f); };
      get(this.F);
      return get;
    };
    this.pipes = {
      membrane: variants('membrane', ['u', 'ssssssr']), mkargs: variants('mkargs', ['-sss']),
      deliver: pipe('deliver'), scatter: pipe('scatter'), groupsum: pipe('groupsum'), harvest: pipe('harvest'),
    };
    const P = this.pipes, M = P.membrane(this.F), A = P.mkargs(this.F);
    this.groups = {
      membrane: [this._bg(M, 0, [this.params]), this._bg(M, 1, [this.state, this.aux, this.ring, this.spikes, this.ctrl, this.counts, this.clock])],
      mkargs: [this._bg(A, 0, [null, this.ctrl, this.args, this.clock])],
      deliver: [this._bg(P.deliver, 0, [this.params]), this._bg(P.deliver, 1, [this.indptr, this.indices, this.weights, this.ring, this.spikes, this.clock])],
    };
    this.plastic?.init();
  }

  _bg(pipeline, group, buffers) {
    return this.device.createBindGroup({
      layout: pipeline.getBindGroupLayout(group),
      entries: buffers.map((b, i) => b && { binding: i, resource: { buffer: b } }).filter(Boolean),
    });
  }

  _dispatch(pass, name, groups, x, y = 1, pipeline = this.pipes[name]) {
    pass.setPipeline(pipeline);
    groups.forEach((g, i) => pass.setBindGroup(i, g));
    pass.dispatchWorkgroups(x, y);
  }

  /** Zero all membrane state (each instance starts at rest). */
  reset() {
    const q = this.device.queue;
    const aux = new Float32Array(this.total * 4);
    for (let b = 0; b < this.B; b++) for (let i = 0; i < this.N; i++) {
      const o = (b * this.N + i) * 4; aux[o] = 1; aux[o + 3] = this.stdU[i];
      if (this.mb?.baseBias) aux[o + 1] = this.mb.baseBias[i];
    }
    const st = new Float32Array(this.total * 4);
    for (let k = 0; k < this.total; k++) st[k * 4] = this.p.v_rest;
    q.writeBuffer(this.state, 0, st);
    q.writeBuffer(this.aux, 0, aux);
    q.writeBuffer(this.ctrl, 0, new Uint32Array(4));
    q.writeBuffer(this.clock, 0, new Uint32Array(4));
    const zero = this.device.createCommandEncoder();
    zero.clearBuffer(this.ring); zero.clearBuffer(this.counts); zero.clearBuffer(this.viz);
    q.submit([zero.finish()]);
    this.timeMs = 0;
    if (this._biasMv) this._scatterOnce(this._biasIdx, this._biasMv, 1);
  }

  _scatterOnce(idx, vals, field) {
    const d = this.device;
    const ib = this._upload(idx), vb = this._upload(vals);
    const nb = d.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    d.queue.writeBuffer(nb, 0, new Uint32Array([idx.length, field, 0, 0]));
    const enc = d.createCommandEncoder(), pass = enc.beginComputePass();
    this._dispatch(pass, 'scatter', [this._bg(this.pipes.scatter, 0, [this.params]), this._bg(this.pipes.scatter, 1, [this.aux, ib, vb, nb])], Math.ceil(idx.length / WG));
    pass.end(); d.queue.submit([enc.finish()]);
  }

  /** Resting depolarization (mV) for neurons of every instance (e.g. photoreceptor targets). */
  setBias(indices, mv) {
    const idx = new Uint32Array(indices.length * this.B), vals = new Float32Array(idx.length);
    for (let b = 0; b < this.B; b++) for (let k = 0; k < indices.length; k++) { idx[b * indices.length + k] = b * this.N + indices[k]; vals[b * indices.length + k] = mv; }
    this._biasIdx = idx; this._biasMv = vals;
    this._scatterOnce(idx, vals, 1);
  }

  /** Declare which neurons the senses drive (same list for every instance). Rates are then
   *  set with rates(instance) -> Float32Array in that order, uploaded once per tick. */
  setDriven(indices) {
    const d = this.device, n = indices.length * this.B;
    const idx = new Uint32Array(n);
    for (let b = 0; b < this.B; b++) for (let k = 0; k < indices.length; k++) idx[b * indices.length + k] = b * this.N + indices[k];
    this.drive = {
      n: indices.length,
      vals: new Float32Array(n),
      idxBuf: this._upload(idx),
      valBuf: this._mk(idx.byteLength),
      nBuf: d.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }),
    };
    d.queue.writeBuffer(this.drive.nBuf, 0, new Uint32Array([n, 2, 0, 0]));
    this.groups.scatter = [this._bg(this.pipes.scatter, 0, [this.params]), this._bg(this.pipes.scatter, 1, [this.aux, this.drive.idxBuf, this.drive.valBuf, this.drive.nBuf])];
  }

  rates(instance = 0) {
    return this.drive.vals.subarray(instance * this.drive.n, (instance + 1) * this.drive.n);
  }

  /** Named neuron groups whose spike counts tick() returns, per instance. */
  setGroups(groups) {
    const d = this.device;
    this.groupNames = Object.keys(groups);
    const G = this.groupNames.length;
    let m = 0;
    for (const name of this.groupNames) m += groups[name].length;
    const members = new Uint32Array(m * this.B), gid = new Uint32Array(m * this.B);
    let k = 0;
    for (let b = 0; b < this.B; b++) this.groupNames.forEach((name, g) => {
      for (const i of groups[name]) { members[k] = b * this.N + i; gid[k] = b * G + g; k++; }
    });
    this.gMembers = members.length;
    this.gcount = this._mk(G * this.B * 4, GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_SRC | GPUBufferUsage.COPY_DST);
    this._readPool = [];                               // read-back buffers sized for this group list
    const nm = d.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    d.queue.writeBuffer(nm, 0, new Uint32Array([members.length, 0, 0, 0]));
    this.groups.groupsum = [this._bg(this.pipes.groupsum, 0, [null, this.counts, this._upload(members), this._upload(gid), this.gcount, nm])];
    this.groups.harvest = [this._bg(this.pipes.harvest, 0, [this.params]), this._bg(this.pipes.harvest, 1, [this.counts, null, null, null, this.viz])];
  }

  /** Record `steps` simulation steps into a compute pass (blocks of F steps, see top). */
  encodeSteps(pass, steps) {
    const [gx, gy] = grid(this.total), G = this.groups;
    for (let s = 0; s < steps; s += this.F) {
      const f = Math.min(this.F, steps - s);
      this._dispatch(pass, 'membrane', G.membrane, gx, gy, this.pipes.membrane(f));
      this._dispatch(pass, 'mkargs', G.mkargs, 1, 1, this.pipes.mkargs(f));
      pass.setPipeline(this.pipes.deliver); G.deliver.forEach((g, i) => pass.setBindGroup(i, g));
      pass.dispatchWorkgroupsIndirect(this.args, 0);
      this.plastic?.encodeDeliver(pass);
    }
  }

  /** Queue `ms` of brain time on the GPU now and return a promise of the per-instance group
   *  counts. Ticks run in submission order, so a caller may queue tick k+1 before awaiting
   *  tick k (pipelining). The sensory rates are copied at the call. */
  submit(ms = 10) {
    const d = this.device, steps = Math.max(1, Math.round(ms / this.p.dt)), G = this.groups;
    const enc = d.createCommandEncoder();
    if (this.drive) d.queue.writeBuffer(this.drive.valBuf, 0, this.drive.vals);
    if (this.gcount) enc.clearBuffer(this.gcount);
    const pass = enc.beginComputePass();
    if (this.drive) this._dispatch(pass, 'scatter', G.scatter, Math.ceil(this.drive.n * this.B / WG));
    this.plastic?.encodePre(pass);
    this.encodeSteps(pass, steps);
    this.plastic?.encodePost(pass, steps * this.p.dt);
    if (this.gcount) {
      const [mx, my] = grid(this.gMembers), [gx, gy] = grid(this.total);
      this._dispatch(pass, 'groupsum', G.groupsum, mx, my);
      this._dispatch(pass, 'harvest', G.harvest, gx, gy);
    }
    pass.end();
    this.timeMs += steps * this.p.dt;
    if (!this.gcount) { d.queue.submit([enc.finish()]); return Promise.resolve(null); }
    const read = this._readPool.pop() || d.createBuffer({ size: this.gcount.size, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
    enc.copyBufferToBuffer(this.gcount, 0, read, 0, read.size);
    d.queue.submit([enc.finish()]);
    const pool = this._readPool;
    return read.mapAsync(GPUMapMode.READ).then(() => {
      const raw = new Uint32Array(read.getMappedRange().slice(0));
      read.unmap();
      if (read.size === this.gcount.size) pool.push(read);
      const names = this.groupNames, Gn = names.length, out = [];
      for (let b = 0; b < this.B; b++) {
        const o = {};
        for (let g = 0; g < Gn; g++) o[names[g]] = raw[b * Gn + g];
        out.push(o);
      }
      return out;
    });
  }

  /** Advance `ms` of brain time. Returns per-instance spike counts of the groups. */
  async tick(ms = 10) {
    return this.submit(ms);
  }

  /** Spike counts of every neuron of one instance since the last call (for visualisation). */
  async fired(instance = 0) {
    const d = this.device, bytes = this.N * 4;
    if (!this._vizRead) this._vizRead = d.createBuffer({ size: bytes, usage: GPUBufferUsage.MAP_READ | GPUBufferUsage.COPY_DST });
    if (this._vizBusy) return null;
    this._vizBusy = true;
    const enc = d.createCommandEncoder();
    enc.copyBufferToBuffer(this.viz, instance * bytes, this._vizRead, 0, bytes);
    enc.clearBuffer(this.viz, instance * bytes, bytes);
    d.queue.submit([enc.finish()]);
    await this._vizRead.mapAsync(GPUMapMode.READ);
    const out = new Uint32Array(this._vizRead.getMappedRange().slice(0));
    this._vizRead.unmap();
    this._vizBusy = false;
    return out;
  }
}
