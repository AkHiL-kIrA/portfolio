// Download and decode the exported connectome (see scripts/export_web.py).

async function gunzip(url, onBytes) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const reader = res.body.getReader();
  const counted = new ReadableStream({
    async pull(ctrl) {
      const { value, done: end } = await reader.read();
      if (end) return ctrl.close();
      onBytes?.(value.byteLength);
      ctrl.enqueue(value);
    },
  });
  return new Response(counted.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

export async function loadBrain(base = './data', onProgress) {
  const meta = await (await fetch(`${base}/brain.json`)).json();
  const total = Object.values(meta.files).reduce((a, b) => a + b, 0);
  let got = 0;
  const tick = (n) => { got += n; onProgress?.(got / total); };
  const [indptrBuf, targetBuf, weightBuf, neuronBuf, eyeBuf] = await Promise.all(
    ['indptr', 'targets', 'weights', 'neurons', 'eyes'].map((f) => gunzip(`${base}/${f}.bin.gz`, tick)));

  const indptr = new Uint32Array(indptrBuf);
  const N = meta.N, nnz = meta.nnz;
  const bytes = new Uint8Array(targetBuf);
  const indices = new Uint32Array(nnz);   // varint gaps within each row; a row's first entry is absolute
  let p = 0;
  for (let r = 0; r < N; r++) {
    let prev = 0;
    for (let j = indptr[r], end = indptr[r + 1]; j < end; j++) {
      let b = bytes[p++], v = b & 0x7f;
      if (b & 0x80) { b = bytes[p++]; v |= (b & 0x7f) << 7; if (b & 0x80) { b = bytes[p++]; v |= (b & 0x7f) << 14; } }
      prev = j === indptr[r] ? v : prev + v;
      indices[j] = prev;
    }
  }
  const counts = new Int16Array(weightBuf);

  const nv = new DataView(neuronBuf), REC = 16;
  const typeId = new Uint16Array(N), superId = new Uint8Array(N), sensory = new Uint8Array(N), xyz = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const o = i * REC;
    typeId[i] = nv.getUint16(o, true); superId[i] = nv.getUint8(o + 2); sensory[i] = nv.getUint8(o + 3);
    xyz[i * 3] = nv.getFloat32(o + 4, true); xyz[i * 3 + 1] = nv.getFloat32(o + 8, true); xyz[i * 3 + 2] = nv.getFloat32(o + 12, true);
  }
  const eyes = new Float32Array(eyeBuf);   // per photoreceptor: az, el, 4 spectral weights
  return { meta, N, nnz, indptr, indices, counts, typeId, superId, sensory, xyz, eyes };
}
