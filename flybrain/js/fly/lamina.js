// Completed eye: virtual R1-R6 input to lamina columns whose photoreceptors are not traced.
// A MODEL ASSUMPTION derived from the connectome (see flybrain/wholebrain/lamina.py and the README):
//   male CNS v1.0 traces only 1,394 R1-R6 photoreceptors (mostly looking up), but the lamina behind them is nearly
//   complete: 1,770 columns of L1, L2, L3. A column whose L-cells get fewer traced R1-R6 synapses than a fully
//   traced column (median L1 262, L2 278, L3 74.5) gets the missing part as a virtual photoreceptor input:
//     input current (mV) = - missing synapses x w_syn x rate x tau_syn
//   = the mean of the histamine (inhibitory) conductance that many synapses from photoreceptors firing at `rate`
//   would give (photoreceptors have no short-term depression in this model). `rate` is the same photoreceptor
//   model senses.js uses (sustained + transient, 0.3 s adaptation), with light sampled along the column's viewing
//   direction (same hex -> direction mapping as the traced photoreceptors) through R1-R6 spectral weights.
//   It is written as a per-cell resting bias (plus the TARGET_BIAS_MV every photoreceptor target gets).
// Approximations: one mean current instead of Poisson spikes; one direction per column (the 6 photoreceptors of
// a cartridge look the same way under neural superposition, so this is agnostic to which ommatidia they come from);
// R7/R8 (medulla) and amacrine / Lai inputs are not completed.

/** Parsed lamina export (data.meta.lamina) or null for an older export. Shared by every Senses of a page. */
export function laminaModel(data) {
  const L = data.meta.lamina;
  if (!L) return null;
  if (data._lamina) return data._lamina;
  const nCell = L.neurons.length, used = new Map();
  const cellCol = new Int32Array(nCell);
  for (let j = 0; j < nCell; j++) {
    const c = L.col[j];
    if (!used.has(c)) used.set(c, used.size);
    cellCol[j] = used.get(c);
  }
  const cols = [...used.keys()], nC = cols.length;
  const dir = new Float32Array(nC * 2), traced = new Float32Array(nC);
  cols.forEach((c, k) => { dir[k * 2] = L.col_az[c]; dir[k * 2 + 1] = L.col_el[c]; traced[k] = L.col_traced[c]; });
  const p = data.meta.params, perHz = new Float32Array(nCell);         // mV of inhibition per Hz of virtual rate
  for (let j = 0; j < nCell; j++) perHz[j] = L.missing[j] * p.w_syn * p.tau_syn / 1000;
  const targets = new Set(data.meta.groups.photo_targets);
  const bias = data.meta.senses.TARGET_BIAS_MV;
  const off = Float32Array.from(L.neurons, (i) => (targets.has(i) ? bias : 0));   // values without the option
  data._lamina = { neurons: Int32Array.from(L.neurons), cellCol, perHz, dir, traced, nCols: nC, off, stats: L.stats,
                   all: { az: Float32Array.from(L.col_az), el: Float32Array.from(L.col_el), traced: Float32Array.from(L.col_traced) } };
  return data._lamina;
}

/** Per-cell resting bias for every brain instance, written to the GPU once per tick (before the brain tick).
 *  Uses the engine's own `scatter` kernel on its `aux` buffer (field 1 = bias), the same way GPUBrain.setBias
 *  does, but with persistent buffers and one value per cell and instance. enabled = false restores the plain
 *  connectome values (TARGET_BIAS_MV on traced photoreceptor targets, 0 elsewhere). */
export class LaminaStream {
  constructor(brain, model, enabled = true, restBias = 9) {
    const d = brain.device, B = brain.B, N = brain.N, n = model.neurons.length;
    this.brain = brain; this.n = n; this.B = B; this.enabled = enabled;
    const idx = new Uint32Array(n * B);
    this.vals = new Float32Array(n * B).fill(restBias);       // dark until the first sense()
    this.off = new Float32Array(n * B);
    for (let b = 0; b < B; b++) for (let k = 0; k < n; k++) { idx[b * n + k] = b * N + model.neurons[k]; this.off[b * n + k] = model.off[k]; }
    this.valBuf = brain._mk(idx.byteLength);
    const nBuf = d.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    d.queue.writeBuffer(nBuf, 0, new Uint32Array([n * B, 1, 0, 0]));
    this.bind = [brain._bg(brain.pipes.scatter, 0, [brain.params]),
                 brain._bg(brain.pipes.scatter, 1, [brain.aux, brain._upload(idx), this.valBuf, nBuf])];
    this._applied = null;
  }

  values(instance) { return this.vals.subarray(instance * this.n, (instance + 1) * this.n); }

  /** Upload this tick's values (or, once, the plain values after switching off). Call before brain.submit(). */
  flush() {
    if (!this.enabled && this._applied === false) return;
    const d = this.brain.device;
    d.queue.writeBuffer(this.valBuf, 0, this.enabled ? this.vals : this.off);
    const enc = d.createCommandEncoder(), pass = enc.beginComputePass();
    this.brain._dispatch(pass, 'scatter', this.bind, Math.ceil(this.n * this.B / 64));   // 64 = engine WG
    pass.end(); d.queue.submit([enc.finish()]);
    this._applied = this.enabled;
  }
}
