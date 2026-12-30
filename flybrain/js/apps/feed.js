// Brain feed: a fruit fly in an armchair scrolls a feed of short videos on a phone.
// The phone screen (the current video frame) reaches the fly's eyes at its real angular size in the frontal field,
// through the same photoreceptor + completed-eye path as every other page. The fly swipes only when its right
// foreleg motor neurons pass one hand-made threshold (js/fly/phoneworld.js SwipeReadout); the rule never sees the
// video. A twin brain sits in a second chair with the same feed and its phone screen off: the built-in control.
import { boot, ready, toast, assetUrl } from '../view/boot.js';
import { THREE, createStage } from '../view/stage.js';
import { EyeView } from '../view/hud.js';
import { colors, rgba } from '../view/theme.js';
import { Simulation, TICK_S } from '../fly/sim.js';
import { PhoneWorld, ReelSession, loadClips, PHONE, SWIPE } from '../fly/phoneworld.js';
import { buildRoom, SittingFly } from './feed-fly.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const C = colors();
const Q = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEG = Math.PI / 180;

// keep the panels clear of the transport bar, whatever its height (it wraps on phones)
new ResizeObserver(([e]) => document.documentElement.style.setProperty('--tb-h', `${Math.ceil(e.target.offsetHeight)}px`)).observe($('transport'));

const data = await boot('Brain feed', 'A fruit fly sits in a chair and scrolls short videos. Its whole brain runs live in your browser, and only its own motor neurons decide when to swipe.');
const step = document.querySelector('.boot .step'), bar = document.querySelector('.boot .progress > i');
if (step) step.textContent = 'Loading 18 short videos as the fly will see them';
const meta = await loadClips(assetUrl('assets/feed'), (f) => { if (bar) bar.style.width = `${Math.round(f * 100)}%`; });
const CLIPS = meta.clips, CATS = [...new Set(CLIPS.map((c) => c.category))];

const seed = Q.has('seed') ? +Q.get('seed') : (Math.random() * 1e9) >>> 0;
const world = new PhoneWorld(data.meta.chemistry, { flies: 2, eye: meta.eye });
world.phones[1].on = false;                                     // the twin: same brain, same feed, screen off
const sim = await Simulation.create(data, world, { flies: 2, seed, pipeline: Q.get('pipeline') !== '0' });
sim.flies.forEach((f, i) => { [f.body.x, f.body.y] = world.seat(i); });
if (Q.get('eye') === '0' && sim.lamina) sim.lamina.enabled = false;

// ---------------------------------------------------------------- session and its log
const HIST = 1200;                                              // 12 s of readout per fly, one value per tick
const trace = [new Float32Array(HIST), new Float32Array(HIST)], swipeTicks = [[], []];
let head = 0, ticks = 0;
const swipeAnim = { t0: -1 };
let viewFly = 0;
const session = new ReelSession(world, CLIPS, { seed, onEnd: (e) => {
  if (!e.full) swipeTicks[e.fly].push(ticks);
  if (e.fly === viewFly) { showVerdict(e); if (!e.full) swipeAnim.t0 = performance.now(); }
  statsDirty = true;
} });
sim.onTick = () => {
  session.tick(sim, TICK_S);
  for (let i = 0; i < 2; i++) trace[i][head] = session.feeds[i].readout.excess;
  head = (head + 1) % HIST; ticks++;
};

// ---------------------------------------------------------------- stage
const stage = createStage($('stage'), { camera: [-4.6, 2.7, 4.6], fog: [14, 40] });
const { scene, camera, controls } = stage;
controls.target.set(0, 1.45, 0.3); controls.minDistance = 3; controls.maxDistance = 14; controls.enablePan = false;
controls.maxPolarAngle = Math.PI * 0.47;
camera.fov = 32;
stage.sun.position.set(-3, 7, 5); stage.sun.intensity = 1.6;
Object.assign(stage.sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 }); stage.sun.shadow.camera.updateProjectionMatrix();
const hemi = scene.children.find((o) => o.isHemisphereLight); if (hemi) hemi.intensity = 1.4;
const room = buildRoom(scene, C);
const fly3d = new SittingFly(scene, { armTop: room.armTop });
function frameCamera() {
  const el = $('stage'), w = el.clientWidth, h = el.clientHeight, narrow = innerWidth <= 820;
  const dist = narrow ? 9.8 : (w / h < 1.3 ? 11.5 : 9.6);
  const dir = new THREE.Vector3(-4.6, 1.25, 4.3).normalize();
  camera.position.copy(controls.target).addScaledVector(dir, dist);
  // narrow: the phone sits over the stage's lower left, so push the fly right of centre
  if (narrow) camera.setViewOffset(w, h, -w * 0.25, 0, w, h); else camera.clearViewOffset();
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
frameCamera();
addEventListener('resize', () => requestAnimationFrame(frameCamera));

// ---------------------------------------------------------------- the phone on the left (real video, synced to sim time)
const vids = [$('vid-a'), $('vid-b')];
const texs = vids.map((v) => { const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; return t; });
let cur = 0, shownKey = '', preKey = '', screenTex = undefined;
vids[1].classList.add('next', 'snap');
function clipFor(fly, k) { return CLIPS[session.playlist.at(k)]; }
function swapTo(fly, k, animate) {
  const clip = clipFor(fly, k), inc = cur ^ 1, vin = vids[inc], vout = vids[cur];
  if (preKey !== `${clip.id}`) { vin.src = clip.video; }
  vin.classList.add('snap', 'next'); vin.classList.remove('gone');
  vin.currentTime = 0;
  void vin.offsetWidth;
  const anim = animate && !reduced;
  vin.classList.toggle('snap', !anim); vout.classList.toggle('snap', !anim);
  vin.classList.remove('next'); vout.classList.add('gone');
  vin.play().catch(() => {});
  cur = inc;
  setTimeout(() => {           // the old one goes back under the screen, preloading the clip after this one
    vout.pause(); vout.classList.add('snap'); vout.classList.remove('gone'); vout.classList.add('next');
    const nxt = clipFor(fly, k + 1); vout.src = nxt.video; preKey = nxt.id; vout.load();
  }, anim ? 460 : 0);
  // caption
  $('r-cat').textContent = clip.category;
  $('r-title').textContent = clip.title;
  const cr = $('r-credit'); cr.textContent = `${clip.author} · ${clip.license}`; cr.href = clip.source;
  cr.setAttribute('aria-label', `Video by ${clip.author}, ${clip.license}, on Wikimedia Commons`);
  $('r-dur').textContent = clip.duration.toFixed(1);
}
function syncVideo() {
  const f = session.feeds[viewFly], key = `${viewFly}:${f.k}`;
  if (key !== shownKey) { swapTo(viewFly, f.k, shownKey.startsWith(`${viewFly}:`)); shownKey = key; }
  const v = vids[cur], p = world.phones[viewFly];
  const tex = p.on && v.readyState >= 2 ? texs[cur] : null;     // a VideoTexture with no frame yet warns in WebGL
  if (tex !== screenTex) { screenTex = tex; fly3d.setScreen(tex); }
  if (!sim.running) { if (!v.paused) v.pause(); return; }
  const rate = Math.max(0.25, Math.min(4, sim.wallRatio || 1));
  if (Math.abs(v.playbackRate - rate) > 0.05) v.playbackRate = rate;
  if (v.paused) v.play().catch(() => {});
  if (v.readyState >= 2 && Math.abs(v.currentTime - p.t) > 0.3 && p.t < v.duration - 0.05) v.currentTime = p.t;
}
let verdictTimer = 0;
function showVerdict(e) {
  const el = $('verdict');
  el.className = `verdict show${e.full ? '' : ' swiped'}`;
  el.innerHTML = e.full ? `Watched fully<small>${e.duration.toFixed(1)} s</small>` : `Swiped at ${e.watched.toFixed(1)} s<small>of ${e.duration.toFixed(1)} s</small>`;
  clearTimeout(verdictTimer); verdictTimer = setTimeout(() => el.classList.remove('show'), 1500);
}

// ---------------------------------------------------------------- where the picture goes: who looks at the screen
const g = data.meta.groups, L = data.meta.lamina, TYPES = data.meta.types;
const e0 = PHONE.elevation * DEG, ce0 = Math.cos(e0), se0 = Math.sin(e0);
function onScreen(az, el) {                                     // head frame: az + left, el up; the phone straight ahead
  const d0 = Math.cos(el) * Math.sin(-az), d1 = Math.cos(el) * Math.cos(az), d2 = Math.sin(el);
  const df = d1 * ce0 + d2 * se0; if (df <= 1e-4) return false;
  const t = PHONE.distance / df, u = t * d0, py = t * d1 - PHONE.distance * ce0, pz = t * d2 - PHONE.distance * se0;
  return Math.abs(u) < PHONE.width / 2 && Math.abs(-py * se0 + pz * ce0) < PHONE.height / 2;
}
const s0 = sim.sensesOf(0);
const photoOn = g.photo.filter((_, k) => onScreen(s0.photoDir[k * 2], s0.photoDir[k * 2 + 1]));
const lamOn = L ? L.neurons.filter((_, j) => onScreen(L.col_az[L.col[j]], L.col_el[L.col[j]])) : [];
const colsOn = L ? new Set(L.neurons.map((_, j) => L.col[j]).filter((c) => onScreen(L.col_az[c], L.col_el[c]))).size : 0;
const medRe = /^(Tm1|Tm2|Tm3|Tm4|Tm9|Tm20|Mi1|Mi4|Mi9|T4[a-d]|T5[a-d])$/;
const medulla = []; for (let i = 0; i < data.N; i++) if (medRe.test(TYPES[data.typeId[i]] || '')) medulla.push(i);
$('eye-cover').textContent = `The phone fills ${PHONE.angW.toFixed(0)} × ${PHONE.angH.toFixed(0)}° straight ahead, ${PHONE.elevation < 0 ? 'a little below the horizon' : ''}. `
  + `${photoOn.length} traced photoreceptors and ${colsOn} completed lamina columns look at it; the rest of the eye sees the room.`;
const PATH = [
  ['photoreceptors on the screen', photoOn], ['lamina cells on the screen', lamOn], ['medulla Tm, Mi, T4, T5', medulla],
  ['central brain', 'region'], ['right front leg motor', 'motor'],
];
$('path').innerHTML = PATH.map(([label, ids], r) => `<div class="prow"><span class="label">${esc(label)}${Array.isArray(ids) ? ` <small>${ids.length.toLocaleString('en-US')}</small>` : ''}</span><span class="v" data-p="${r}-0">–</span><span class="v" data-p="${r}-1">–</span></div>`).join('');
const pathCells = PATH.map((_, r) => [0, 1].map((i) => document.querySelector(`[data-p="${r}-${i}"]`)));
const lastPoll = [sim.time, sim.time];
async function pollPath() {
  try {
    for (let i = 0; i < 2; i++) {
      const c = await sim.brain.fired(i), dt = sim.time - lastPoll[i];
      lastPoll[i] = sim.time;
      if (!c || dt < 0.05) continue;
      if (i === 0) { let n = 0; for (let k = 0; k < c.length; k++) if (c[k]) n++; $('t-spk').textContent = n.toLocaleString('en-US'); }
      PATH.forEach(([, ids], r) => {
        let hz;
        if (ids === 'region') hz = sim.flies[i].regionRates['central brain'] || 0;
        else if (ids === 'motor') hz = sim.flies[i].motor.rates.fl_R;
        else { let s = 0; for (const n of ids) s += c[n]; hz = ids.length ? s / ids.length / dt : 0; }
        const el = pathCells[r][i]; el.textContent = hz >= 10 ? hz.toFixed(0) : hz.toFixed(hz < 0.1 ? 2 : 1); el.classList.toggle('hot', hz >= 1);
      });
    }
  } catch (e) { /* device busy */ }
  setTimeout(pollPath, 500);
}

// ---------------------------------------------------------------- attention stats
const mean = (a) => a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN;
function pearson(x, y) {
  if (x.length < 3) return NaN;
  const mx = mean(x), my = mean(y); let a = 0, b = 0, c = 0;
  for (let i = 0; i < x.length; i++) { a += (x[i] - mx) * (y[i] - my); b += (x[i] - mx) ** 2; c += (y[i] - my) ** 2; }
  return b && c ? a / Math.sqrt(b * c) : NaN;
}
function permP(a, b, n = 2000) {
  if (a.length < 2 || b.length < 2) return NaN;
  const obs = Math.abs(mean(a) - mean(b)), all = [...a, ...b]; let hit = 0;
  for (let k = 0; k < n; k++) {
    for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
    let s = 0; for (let i = 0; i < a.length; i++) s += all[i];
    let t = 0; for (let i = a.length; i < all.length; i++) t += all[i];
    if (Math.abs(s / a.length - t / b.length) >= obs - 1e-12) hit++;
  }
  return (hit + 1) / (n + 1);
}
const byId = Object.fromEntries(CLIPS.map((c) => [c.id, c]));
$('cats').innerHTML = CATS.map((c, k) => `<div class="cat" data-c="${k}"><span class="label">${esc(c)}</span><div class="track"><i class="on"></i><i class="off"></i></div><span class="val num">–</span></div>`).join('');
const catEls = CATS.map((_, k) => document.querySelector(`[data-c="${k}"]`));
let statsDirty = true;
const fmtR = (r) => Number.isFinite(r) ? (r >= 0 ? '+' : '−') + Math.abs(r).toFixed(2) : '–';
function renderStats() {
  if (!statsDirty) return; statsDirty = false;
  const [on, off] = session.feeds.map((f) => f.log);
  CATS.forEach((cat, k) => {
    const a = on.filter((x) => x.category === cat), b = off.filter((x) => x.category === cat), el = catEls[k];
    const ma = mean(a.map((x) => x.frac)), mb = mean(b.map((x) => x.frac));
    el.querySelector('.on').style.width = `${(Number.isFinite(ma) ? ma : 0) * 100}%`;
    el.querySelector('.off').style.left = `calc(${(Number.isFinite(mb) ? mb : 0) * 100}% - 1px)`;
    el.querySelector('.off').style.opacity = b.length ? 1 : 0;
    el.querySelector('.val').innerHTML = a.length ? `${Math.round(ma * 100)}% <small>n${a.length}</small>` : '<small>–</small>';
    el.title = `${cat}: video ${a.length ? Math.round(ma * 100) + '%' : '–'} of each clip (${a.length} clips), screen off ${b.length ? Math.round(mb * 100) + '%' : '–'} (${b.length})`;
  });
  const fa = on.map((x) => x.frac), fb = off.map((x) => x.frac), p = permP(fa, fb);
  const r = (log, key) => pearson(log.map((x) => x.frac), log.map((x) => byId[x.id][key]));
  const row = (k, a, b) => `<dt>${k}</dt><dd>${a}</dd><dd>${b}</dd>`;
  $('facts').innerHTML = `<dt class="h"></dt><dd class="h">video</dd><dd class="h">off</dd>`
    + row('clips seen', on.length, off.length)
    + row('mean watch', on.length ? `${mean(on.map((x) => x.watched)).toFixed(1)} s` : '–', off.length ? `${mean(off.map((x) => x.watched)).toFixed(1)} s` : '–')
    + row('watched fully', on.length ? `${Math.round(mean(on.map((x) => +x.full)) * 100)}%` : '–', off.length ? `${Math.round(mean(off.map((x) => +x.full)) * 100)}%` : '–')
    + row('r with brightness', fmtR(r(on, 'brightness')), fmtR(r(off, 'brightness')))
    + row('r with motion', fmtR(r(on, 'motion')), fmtR(r(off, 'motion')));
  const n = Math.min(on.length, off.length), d = mean(fa) - mean(fb);
  $('verdict-note').textContent = n < 20
    ? `Needs about 20 clips per fly before the comparison means much (now ${n}). r: correlation of the share watched with the clip's brightness or motion.`
    : `${Number.isFinite(p) && p < 0.05 ? 'Differs from' : 'No clear difference from'} the screen-off twin: ${d >= 0 ? '+' : '−'}${Math.abs(d * 100).toFixed(0)} points of each clip watched, permutation p = ${p.toFixed(2)}. r: correlation of the share watched with brightness or motion.`;
  const hist = session.feeds[viewFly].log.slice(-8);
  $('history').innerHTML = hist.map((x) => `<li class="${x.full ? 'full' : 'swiped'}" title="${esc(byId[x.id].title)}: ${x.full ? 'watched fully' : `swiped at ${x.watched.toFixed(1)} s`}" aria-label="${esc(byId[x.id].title)}, ${x.full ? 'watched fully' : `swiped at ${x.watched.toFixed(1)} seconds`}"><i style="height:${Math.max(6, x.frac * 100)}%"></i><span>${x.watched.toFixed(0)}s</span></li>`).join('');
}

// ---------------------------------------------------------------- readout plot
const plot = $('x-plot');
$('x-thr').textContent = `+${SWIPE.THRESHOLD_HZ} Hz`; $('x-rule').textContent = `${SWIPE.THRESHOLD_HZ} Hz`; $('x-hold').textContent = `${Math.round(SWIPE.HOLD_S * 1000)}`;
function drawPlot() {
  const w = plot.clientWidth, h = plot.clientHeight; if (!w) return;
  const D = Math.min(2, devicePixelRatio || 1), W = Math.round(w * D), H = Math.round(h * D);
  if (plot.width !== W || plot.height !== H) { plot.width = W; plot.height = H; }
  const gx = plot.getContext('2d'); gx.setTransform(D, 0, 0, D, 0, 0);
  gx.fillStyle = C.well; gx.fillRect(0, 0, w, h);
  const lo = -2, hi = Math.max(3, SWIPE.THRESHOLD_HZ * 1.8), y = (v) => h - 6 - (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo) * (h - 12);
  gx.strokeStyle = rgba(C.tube, 0.7); gx.lineWidth = 1; gx.beginPath(); gx.moveTo(0, y(0)); gx.lineTo(w, y(0)); gx.stroke();
  gx.setLineDash([4, 4]); gx.strokeStyle = C.spike; gx.beginPath(); gx.moveTo(0, y(SWIPE.THRESHOLD_HZ)); gx.lineTo(w, y(SWIPE.THRESHOLD_HZ)); gx.stroke(); gx.setLineDash([]);
  const n = Math.min(ticks, HIST);
  for (const i of [viewFly ^ 1, viewFly]) {
    const tr = trace[i];
    gx.strokeStyle = i === viewFly ? C.ink : rgba(C.soma, 0.6); gx.lineWidth = i === viewFly ? 1.4 : 1;
    gx.beginPath();
    for (let k = 0; k < n; k += 2) { const v = tr[(head - n + k + HIST) % HIST], x = (HIST - n + k) / HIST * w; k ? gx.lineTo(x, y(v)) : gx.moveTo(x, y(v)); }
    gx.stroke();
  }
  gx.fillStyle = C.spike;
  for (const t of swipeTicks[viewFly]) { const age = ticks - t; if (age < HIST) gx.fillRect(w - age / HIST * w - 1, 0, 2, 7); }
  gx.font = `500 10.5px ${getComputedStyle(document.body).fontFamily}`; gx.fillStyle = C.dim; gx.textAlign = 'right'; gx.textBaseline = 'top';
  gx.fillText('12 s', w - 4, h - 15);
}

// ---------------------------------------------------------------- eyes
const eyeView = new EyeView($('eye'));

// ---------------------------------------------------------------- frame loop
let lastUi = 0, lastPlot = 0, lastEye = 0;
const glowRGB = [1, 1, 1];
stage.onFrame((dt, t) => {
  syncVideo();
  const now = performance.now(), f = session.feeds[viewFly], p = world.phones[viewFly];
  let ph = -1;
  if (swipeAnim.t0 >= 0) { const a = (now - swipeAnim.t0) / (reduced ? 400 : 560); if (a >= 1) swipeAnim.t0 = -1; else ph = reduced ? 0.45 : a; }
  const lift = Math.max(0, Math.min(1, f.readout.excess / SWIPE.THRESHOLD_HZ));
  fly3d.update(dt, t, { swipe: ph, lift, lean: Math.min(1, p.t / 8), still: reduced });
  if (now - lastUi > 100) {
    lastUi = now;
    const img = p.on ? p.lin : null;
    if (img) { let r = 0, gg = 0, b = 0; const m = img.length / 3; for (let k = 0; k < img.length; k += 3) { r += img[k]; gg += img[k + 1]; b += img[k + 2]; }
      const lum = (0.2126 * r + 0.7152 * gg + 0.0722 * b) / m, mx = Math.max(r, gg, b, 1e-6);
      glowRGB[0] = r / mx; glowRGB[1] = gg / mx; glowRGB[2] = b / mx; fly3d.setGlow(glowRGB, 0.4 + 5 * lum);
    } else fly3d.setGlow(glowRGB, 0);
    $('r-t').textContent = Math.min(p.t, f.clip.duration).toFixed(1);
    $('r-bar').style.width = `${Math.min(1, p.t / f.clip.duration) * 100}%`;
    $('dark').hidden = p.on;
    $('x-now').textContent = (f.readout.excess >= 0 ? '+' : '−') + Math.abs(f.readout.excess).toFixed(1);
    $('t-sim').textContent = sim.time.toFixed(1);
    $('t-rt').textContent = sim.wallRatio ? sim.wallRatio.toFixed(2) : '–';
    $('r-pace').textContent = sim.wallRatio && Math.abs(sim.wallRatio - 1) > 0.08 ? `· plays at the brain's pace, ${sim.wallRatio.toFixed(2)}×` : '';
    renderStats();
  }
  if (now - lastPlot > 33) { lastPlot = now; drawPlot(); }
  if (now - lastEye > 160) { lastEye = now; eyeView.draw(sim.sensesOf(viewFly).eyeView()); }
});
// ---------------------------------------------------------------- controls
const press = (id, on) => { $(id).classList.toggle('on', on); $(id).setAttribute('aria-pressed', on); };
$('b-play').onclick = () => { sim.running = !sim.running; $('b-play').textContent = sim.running ? 'Pause' : 'Play'; };
$('speed').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  sim.speed = +b.dataset.speed;
  $('speed').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
});
if (!sim.lamina) $('b-eye').hidden = true;
else {
  press('b-eye', sim.lamina.enabled);
  $('b-eye').onclick = () => {
    sim.lamina.enabled = !sim.lamina.enabled; press('b-eye', sim.lamina.enabled);
    toast(sim.lamina.enabled ? 'Complete eye on: untraced lamina columns get the image (model assumption)' : 'Complete eye off: traced photoreceptors only');
  };
}
$('b-twin').onclick = () => {
  viewFly ^= 1; press('b-twin', viewFly === 1);
  $('b-twin').textContent = viewFly ? "Show the video fly" : "Show twin's phone";
  $('reel').setAttribute('aria-label', viewFly ? "The twin's phone (screen off)" : "The fly's phone");
  shownKey = ''; statsDirty = true;
  toast(viewFly ? 'The twin: same brain, same feed, phone screen off. Its swipes are the chance level.' : 'Back to the fly watching the videos');
};

sim.start();
pollPath();
ready();
