// Brain feed: a fruit fly in an armchair scrolls short videos (or your shared screen / video).
// The phone screen reaches the fly's eyes at its real angular size in the frontal field.
import { boot, ready, toast, assetUrl } from '../view/boot.js';
import { THREE, createStage } from '../view/stage.js';
import { EyeView } from '../view/hud.js';
import { colors, rgba } from '../view/theme.js';
import { Simulation, TICK_S } from '../fly/sim.js';
import { PhoneWorld, ReelSession, loadClips, PHONE, SWIPE } from '../fly/phoneworld.js';
import { loadGradedOL, GradedOpticLobe } from '../brain/graded.js';
import { buildRoom, SittingFly } from './feed-fly.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const C = colors();
const Q = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const DEG = Math.PI / 180;

new ResizeObserver(([e]) => document.documentElement.style.setProperty('--tb-h', `${Math.ceil(e.target.offsetHeight)}px`)).observe($('transport'));

const data = await boot('Brain feed', 'A fruit fly sits in a chair and scrolls short videos. Its whole brain runs live in your browser, and only its own motor neurons decide when to swipe.');
const step = document.querySelector('.boot .step'), bar = document.querySelector('.boot .progress > i');
if (step) step.textContent = 'Loading short videos as the fly will see them';
const meta = await loadClips(assetUrl('assets/feed'), (f) => { if (bar) bar.style.width = `${Math.round(f * 100)}%`; });
const CLIPS = meta.clips, CATS = [...new Set(CLIPS.map((c) => c.category))];
if (step) step.textContent = `Loaded ${CLIPS.length} clips`;

const seed = Q.has('seed') ? +Q.get('seed') : (Math.random() * 1e9) >>> 0;
const world = new PhoneWorld(data.meta.chemistry, { flies: 2, eye: meta.eye });
world.phones[1].on = false;
const sim = await Simulation.create(data, world, { flies: 2, seed, pipeline: Q.get('pipeline') !== '0' });
sim.flies.forEach((f, i) => { [f.body.x, f.body.y] = world.seat(i); });
if (Q.get('eye') === '0' && sim.lamina) sim.lamina.enabled = false;

// ---------------------------------------------------------------- session & custom source state
const HIST = 1200;
const trace = [new Float32Array(HIST), new Float32Array(HIST)], swipeTicks = [[], []];
let head = 0, ticks = 0;
const swipeAnim = { t0: -1 };
let viewFly = 0;
let likeCount = 0, clipLiked = false, mn9Above = 0, likeArmed = true, likePopTimer = 0;
let liveMode = null; // null | 'screen' | 'file'
let liveStream = null;
let liveFileUrl = null;
const eyeW = meta.eye.w, eyeH = meta.eye.h;
const eyeCanvas = document.createElement('canvas');
eyeCanvas.width = eyeW; eyeCanvas.height = eyeH;
const eyeCtx = eyeCanvas.getContext('2d', { willReadFrequently: true });
const liveRgb = new Uint8Array(eyeW * eyeH * 3);

// Populate source picker
const srcPick = $('src-pick');
for (const cat of CATS) {
  const opt = document.createElement('option');
  opt.value = `cat:${cat}`;
  opt.textContent = `Category: ${cat}`;
  srcPick.appendChild(opt);
}
const grp = document.createElement('optgroup');
grp.label = 'Specific clips';
for (const c of CLIPS) {
  const opt = document.createElement('option');
  opt.value = `clip:${c.id}`;
  opt.textContent = `${c.category}: ${c.title}`;
  grp.appendChild(opt);
}
srcPick.appendChild(grp);

// Algorithmic feed weights + opt-in shortcut cues
const algoWeights = Object.fromEntries(CATS.map((c) => [c, 1.0]));
let cuesOn = false;
let gradedOL = null, gradedLoading = false;
const origSubmit = sim.brain.submit.bind(sim.brain);
sim.brain.submit = (ms) => { gradedOL?.flush(sim); return origSubmit(ms); };

// Hook world smell/taste for opt-in Shortcut Cues (only active when b-cues is ON)
const CHEMS = data.meta.chemistry.chemicals;
const chemIdx = Object.fromEntries(CHEMS.map((c, i) => [c, i]));
const cueOdor = new Float32Array(CHEMS.length);
const origOdorAt = world.odorAt.bind(world);
const origTasteAt = world.tasteAt.bind(world);
function setChem(name, v) { const i = chemIdx[name]; if (i !== undefined) cueOdor[i] = v; }
world.odorAt = (x, y) => {
  if (!cuesOn || Math.round(x / 200) !== 0) return origOdorAt(x, y);
  cueOdor.fill(0);
  const cat = session.feeds[0]?.clip?.category || '';
  if (cat === 'ripe fruit' || cat === 'food') { setChem('ethyl acetate', 0.55); setChem('isoamyl acetate', 0.45); }
  else if (cat === 'rotting fruit') { setChem('ethyl butyrate', 0.5); setChem('acetic acid', 0.4); }
  else if (cat === 'flowers') { setChem('linalool', 0.45); }
  return cueOdor;
};
world.extraOdorAt = (x, y) => {
  if (!cuesOn || Math.round(x / 200) !== 0) return null;
  const cat = session.feeds[0]?.clip?.category || '';
  return cat === 'insects' ? { DA1: 0.55 } : null;
};
world.tasteAt = (x, y) => {
  if (!cuesOn || Math.round(x / 200) !== 0) return origTasteAt(x, y);
  const cat = session.feeds[0]?.clip?.category || '';
  if (cat === 'ripe fruit') return { sugar: 0.5, water: 0.3, bitter: 0, name: 'fruit cue' };
  if (cat === 'food') return { sugar: 0.42, water: 0.3, bitter: 0, name: 'food cue' };
  if (cat === 'rotting fruit' || cat === 'flowers') return { sugar: 0.3, water: 0.2, bitter: 0, name: 'nectar cue' };
  if (cat === 'looming & fast' || cat === 'night') return { sugar: 0, water: 0, bitter: 0.35, name: 'threat cue' };
  return null;
};

function pickAlgoClip() {
  if (Math.random() < 0.15) return CLIPS[Math.floor(Math.random() * CLIPS.length)];
  const total = CATS.reduce((s, c) => s + algoWeights[c], 0);
  let r = Math.random() * total, chosenCat = CATS[0];
  for (const c of CATS) { r -= algoWeights[c]; if (r <= 0) { chosenCat = c; break; } }
  const pool = CLIPS.filter((c) => c.category === chosenCat);
  return pool[Math.floor(Math.random() * pool.length)] || CLIPS[0];
}

const session = new ReelSession(world, CLIPS, { seed, onEnd: (e) => {
  if (!e.full) swipeTicks[e.fly].push(ticks);
  if (e.fly === 0 && !liveMode) {
    const curW = algoWeights[e.category] || 1;
    if (e.full || clipLiked) algoWeights[e.category] = Math.min(8, curW * 1.45);
    else if (e.frac < 0.45) algoWeights[e.category] = Math.max(0.2, curW * 0.72);
    if (srcPick.value === 'algo') {
      const nextClip = pickAlgoClip();
      for (let i = 0; i < 2; i++) {
        session.feeds[i].clip = nextClip;
        world.phones[i].load(nextClip.eyeFrames, nextClip.duration);
      }
      shownKey = '';
    }
  }
  if (e.fly === viewFly && !liveMode) {
    if (e.full && !clipLiked) triggerLike('Watched fully');
    showVerdict(e);
    if (!e.full) swipeAnim.t0 = performance.now();
  }
  if (e.fly === viewFly) { clipLiked = false; $('b-like').classList.remove('liked'); }
  statsDirty = true;
} });

function triggerLike(reason) {
  clipLiked = true;
  likeCount++;
  $('r-likes').textContent = likeCount;
  const btn = $('b-like');
  btn.classList.add('liked', 'pop');
  clearTimeout(likePopTimer);
  likePopTimer = setTimeout(() => btn.classList.remove('pop'), 350);
  if (reason) showVerdict({ full: true, liked: true, reason });
}
$('b-like').onclick = () => triggerLike('Manual like');

// Filter-aware next clip helper (when user picks a category or clip)
function applySourceFilter() {
  const v = srcPick.value;
  if (liveMode) return;
  let pool = CLIPS;
  if (v === 'algo') pool = [pickAlgoClip()];
  else if (v.startsWith('cat:')) pool = CLIPS.filter((c) => c.category === v.slice(4));
  else if (v.startsWith('clip:')) pool = CLIPS.filter((c) => c.id === v.slice(5));
  const pick = pool[Math.floor(Math.random() * pool.length)] || CLIPS[0];
  for (let i = 0; i < 2; i++) {
    session.feeds[i].clip = pick;
    world.phones[i].load(pick.eyeFrames, pick.duration);
  }
  shownKey = '';
}
srcPick.onchange = () => { if (liveMode) stopLiveSource(); applySourceFilter(); statsDirty = true; };
$('b-next').onclick = () => {
  if (liveMode) stopLiveSource();
  if (srcPick.value === 'all') {
    session.next(0); session.next(1);
    session.feeds[1].clip = session.feeds[0].clip;
    world.phones[1].load(session.feeds[0].clip.eyeFrames, session.feeds[0].clip.duration);
  } else {
    applySourceFilter();
  }
  shownKey = '';
};

const liveReadout = session.feeds[0].readout;
sim.onTick = () => {
  if (liveMode) {
    world.step(TICK_S, sim);
    if (liveReadout.update(sim.flies[0].motor, TICK_S)) {
      swipeTicks[0].push(ticks);
      if (viewFly === 0) {
        swipeAnim.t0 = performance.now();
        showVerdict({ full: false, watched: world.phones[0].t, duration: 0, live: true });
      }
    }
  } else {
    session.tick(sim, TICK_S);
  }
  // Biological like signal: MN9 (proboscis/feeding motor) rising +1.5 Hz above its 20 s baseline
  const m0 = sim.flies[0].motor;
  const mn9Ex = (m0.signals?.MN9 || 0) - (m0.baseline?.MN9 || 0);
  if (m0.t >= 3 && mn9Ex > 1.5) {
    mn9Above += TICK_S;
    if (likeArmed && mn9Above >= 0.1 && viewFly === 0) {
      likeArmed = false;
      if (!clipLiked || liveMode) triggerLike('MN9 proboscis +1.5 Hz');
    }
  } else { mn9Above = 0; likeArmed = true; }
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
  if (narrow) camera.setViewOffset(w, h, -w * 0.25, 0, w, h); else camera.clearViewOffset();
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
frameCamera();
addEventListener('resize', () => requestAnimationFrame(frameCamera));

// ---------------------------------------------------------------- phone video & live screen-share / file
const vids = [$('vid-a'), $('vid-b')];
const vidLive = $('vid-live');
const texs = vids.map((v) => { const t = new THREE.VideoTexture(v); t.colorSpace = THREE.SRGBColorSpace; return t; });
const liveTex = new THREE.VideoTexture(vidLive); liveTex.colorSpace = THREE.SRGBColorSpace;
let cur = 0, shownKey = '', preKey = '', screenTex = undefined;
vids[1].classList.add('next', 'snap');

function clipFor(fly, k) { return session.feeds[fly].clip || CLIPS[session.playlist.at(k)]; }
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
  setTimeout(() => {
    vout.pause(); vout.classList.add('snap'); vout.classList.remove('gone'); vout.classList.add('next');
    const nxt = CLIPS[session.playlist.at(k + 1)]; vout.src = nxt.video; preKey = nxt.id; vout.load();
  }, anim ? 460 : 0);
  $('r-cat').textContent = clip.category;
  $('r-title').textContent = clip.title;
  const cr = $('r-credit'); cr.textContent = `${clip.author} · ${clip.license}`; cr.href = clip.source;
  cr.setAttribute('aria-label', `Video by ${clip.author}, ${clip.license}, on Wikimedia Commons`);
  $('r-dur').textContent = clip.duration.toFixed(1);
}

function feedLiveFrameToEye() {
  if (vidLive.readyState < 2 || !vidLive.videoWidth) return;
  eyeCtx.drawImage(vidLive, 0, 0, eyeW, eyeH);
  const rgbaData = eyeCtx.getImageData(0, 0, eyeW, eyeH).data;
  for (let i = 0, j = 0; i < rgbaData.length; i += 4, j += 3) {
    liveRgb[j] = rgbaData[i];
    liveRgb[j + 1] = rgbaData[i + 1];
    liveRgb[j + 2] = rgbaData[i + 2];
  }
  const p = world.phones[0];
  p.frames = liveRgb; p.nFrames = 1; p._k = -1;
}

function stopLiveSource() {
  if (liveStream) { liveStream.getTracks().forEach((t) => t.stop()); liveStream = null; }
  if (liveFileUrl) { URL.revokeObjectURL(liveFileUrl); liveFileUrl = null; }
  vidLive.srcObject = null; vidLive.removeAttribute('src'); vidLive.hidden = true;
  vidLive.classList.remove('live-fit');
  vids.forEach((v) => { v.hidden = false; });
  liveMode = null;
  $('b-share').classList.remove('on'); $('b-share').textContent = 'Share screen';
  $('b-file').classList.remove('on');
  const f = session.feeds[viewFly];
  world.phones[0].load(f.clip.eyeFrames, f.clip.duration);
  shownKey = '';
}

$('b-share').onclick = async () => {
  if (liveMode === 'screen') { stopLiveSource(); return; }
  if (!navigator.mediaDevices?.getDisplayMedia) { toast('Screen sharing is not supported in this browser'); return; }
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 25 }, audio: false });
    stopLiveSource();
    liveStream = stream; liveMode = 'screen';
    stream.getVideoTracks()[0].addEventListener('ended', () => { if (liveMode === 'screen') stopLiveSource(); });
    vids.forEach((v) => { v.pause(); v.hidden = true; });
    vidLive.hidden = false; vidLive.classList.add('live-fit');
    vidLive.srcObject = stream; await vidLive.play().catch(() => {});
    $('b-share').classList.add('on'); $('b-share').textContent = 'Stop sharing';
    $('r-cat').textContent = 'live screen';
    $('r-title').textContent = 'Your shared screen';
    $('r-credit').textContent = 'Live feed to fly photoreceptors'; $('r-credit').removeAttribute('href');
    $('r-dur').textContent = 'live';
    if (viewFly === 1) { viewFly = 0; $('b-twin').classList.remove('on'); $('b-twin').textContent = "Show twin's phone"; }
    toast('Sharing screen with the fly — watch its brain mood and swipe urge react');
  } catch (e) {
    if (e?.name !== 'NotAllowedError') toast('Could not start screen share');
  }
};

$('b-file').onclick = () => $('f-vid').click();
$('f-vid').onchange = async (e) => {
  const file = e.target.files?.[0]; e.target.value = '';
  if (!file) return;
  stopLiveSource();
  liveFileUrl = URL.createObjectURL(file); liveMode = 'file';
  vids.forEach((v) => { v.pause(); v.hidden = true; });
  vidLive.hidden = false; vidLive.loop = true;
  vidLive.src = liveFileUrl; await vidLive.play().catch(() => {});
  $('b-file').classList.add('on');
  $('r-cat').textContent = 'your video';
  $('r-title').textContent = file.name.replace(/\.[^.]+$/, '');
  $('r-credit').textContent = 'Local video file'; $('r-credit').removeAttribute('href');
  $('r-dur').textContent = 'loop';
  if (viewFly === 1) { viewFly = 0; $('b-twin').classList.remove('on'); $('b-twin').textContent = "Show twin's phone"; }
};

function syncVideo() {
  if (liveMode) {
    feedLiveFrameToEye();
    const p = world.phones[0];
    const tex = p.on && vidLive.readyState >= 2 ? liveTex : null;
    if (tex !== screenTex) { screenTex = tex; fly3d.setScreen(tex); }
    return;
  }
  const f = session.feeds[viewFly], key = `${viewFly}:${f.k}:${f.clip.id}`;
  if (key !== shownKey) { swapTo(viewFly, f.k, shownKey.startsWith(`${viewFly}:`)); shownKey = key; }
  const v = vids[cur], p = world.phones[viewFly];
  const tex = p.on && v.readyState >= 2 ? texs[cur] : null;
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
  el.className = `verdict show${e.full && !e.liked ? '' : ' swiped'}`;
  el.innerHTML = e.liked
    ? `♥ Liked!<small>${esc(e.reason || 'Satisfied')}</small>`
    : (e.live
      ? `Swiped!<small>motor urge triggered</small>`
      : (e.full ? `Watched fully<small>${e.duration.toFixed(1)} s</small>` : `Swiped at ${e.watched.toFixed(1)} s<small>of ${e.duration.toFixed(1)} s</small>`));
  clearTimeout(verdictTimer); verdictTimer = setTimeout(() => el.classList.remove('show'), 1400);
}

// ---------------------------------------------------------------- brain path & mood (PAM / PPL1 / regions)
const g = data.meta.groups, L = data.meta.lamina, TYPES = data.meta.types;
const e0 = PHONE.elevation * DEG, ce0 = Math.cos(e0), se0 = Math.sin(e0);
function onScreen(az, el) {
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
const pamIds = g.pam || [], ppl1Ids = g.ppl1 || [];

$('eye-cover').textContent = `${PHONE.angW.toFixed(0)}×${PHONE.angH.toFixed(0)}° phone screen · ${photoOn.length} photoreceptors & ${colsOn} lamina columns.`;
const PATH = [
  ['Photoreceptors', photoOn], ['Lamina', lamOn], ['Medulla', medulla], ['Right leg motor', 'motor'],
];
$('path').innerHTML = PATH.map(([label], r) => `<div class="prow"><span class="label">${esc(label)}</span><span class="v" data-p="${r}-0">–</span><span class="v" data-p="${r}-1">–</span></div>`).join('');
const pathCells = PATH.map((_, r) => [0, 1].map((i) => document.querySelector(`[data-p="${r}-${i}"]`)));
const lastPoll = [sim.time, sim.time];

async function pollPath() {
  try {
    for (let i = 0; i < 2; i++) {
      const c = await sim.brain.fired(i), dt = sim.time - lastPoll[i];
      lastPoll[i] = sim.time;
      if (!c || dt < 0.05) continue;
      if (i === 0) {
        let n = 0; for (let k = 0; k < c.length; k++) if (c[k]) n++;
        $('t-spk').textContent = n.toLocaleString('en-US');
        const rateOf = (ids) => { let s = 0; for (const id of ids) s += c[id]; return ids.length ? s / ids.length / dt : 0; };
        const pamHz = rateOf(pamIds), ppl1Hz = rateOf(ppl1Ids);
        const optHz = sim.flies[0].regionRates['optic lobes'] || 0;
        const cenHz = sim.flies[0].regionRates['central brain'] || 0;
        $('v-pam').textContent = `${pamHz.toFixed(1)} Hz`;
        $('v-ppl1').textContent = `${ppl1Hz.toFixed(1)} Hz`;
        $('v-optic').textContent = `${optHz.toFixed(1)} Hz`;
        $('v-central').textContent = `${cenHz.toFixed(1)} Hz`;
        $('m-pam').style.width = `${Math.min(100, pamHz * 12)}%`;
        $('m-ppl1').style.width = `${Math.min(100, ppl1Hz * 12)}%`;
        $('m-optic').style.width = `${Math.min(100, optHz * 10)}%`;
        $('m-central').style.width = `${Math.min(100, cenHz * 12)}%`;
        const ms = $('m-state');
        if (pamHz > ppl1Hz + 1.0 && pamHz > 1.5) { ms.textContent = 'Reward active'; ms.className = 'badge happy'; }
        else if (ppl1Hz > pamHz + 1.0 && ppl1Hz > 1.5) { ms.textContent = 'Alert'; ms.className = 'badge hot'; }
        else { ms.textContent = 'Neutral'; ms.className = 'badge'; }
      }
      PATH.forEach(([, ids], r) => {
        let hz;
        if (ids === 'motor') hz = sim.flies[i].motor.rates.fl_R;
        else { let s = 0; for (const n of ids) s += c[n]; hz = ids.length ? s / ids.length / dt : 0; }
        const el = pathCells[r][i]; el.textContent = hz >= 10 ? hz.toFixed(0) : hz.toFixed(hz < 0.1 ? 2 : 1); el.classList.toggle('hot', hz >= 1);
      });
    }
  } catch (e) { /* device busy */ }
  setTimeout(pollPath, 400);
}

// ---------------------------------------------------------------- attention stats (compact)
const mean = (a) => a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN;
function permP(a, b, n = 1000) {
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
  });
  const fa = on.map((x) => x.frac), fb = off.map((x) => x.frac), p = permP(fa, fb);
  const row = (k, a, b) => `<dt>${k}</dt><dd>${a}</dd><dd>${b}</dd>`;
  $('facts').innerHTML = `<dt class="h"></dt><dd class="h">video</dd><dd class="h">off</dd>`
    + row('Clips seen', on.length, off.length)
    + row('Avg watch', on.length ? `${mean(on.map((x) => x.watched)).toFixed(1)} s` : '–', off.length ? `${mean(off.map((x) => x.watched)).toFixed(1)} s` : '–')
    + row('Watched fully', on.length ? `${Math.round(mean(on.map((x) => +x.full)) * 100)}%` : '–', off.length ? `${Math.round(mean(off.map((x) => +x.full)) * 100)}%` : '–');
  const n = Math.min(on.length, off.length), d = mean(fa) - mean(fb);
  $('verdict-note').textContent = n < 10
    ? `Comparing video vs screen-off twin (${n}/10 clips).`
    : `${Number.isFinite(p) && p < 0.05 ? 'Differs from' : 'Same as'} screen-off twin (${d >= 0 ? '+' : '−'}${Math.abs(d * 100).toFixed(0)}%, p=${p.toFixed(2)}).`;
  const algoEl = $('algo-note');
  if (srcPick.value === 'algo') {
    const top = [...CATS].sort((a, b) => algoWeights[b] - algoWeights[a]).slice(0, 3)
      .map((c) => `${c} (${algoWeights[c].toFixed(1)}×)`).join(', ');
    algoEl.hidden = false;
    algoEl.textContent = `Algorithm top picks: ${top}`;
  } else {
    algoEl.hidden = true;
  }
  const hist = session.feeds[viewFly].log.slice(-8);
  $('history').innerHTML = hist.map((x) => `<li class="${x.full ? 'full' : 'swiped'}" title="${esc(byId[x.id].title)}"><i style="height:${Math.max(6, x.frac * 100)}%"></i><span>${x.watched.toFixed(0)}s</span></li>`).join('');
}

// ---------------------------------------------------------------- clearer swipe readout plot
const plot = $('x-plot');
$('x-thr').textContent = `+${SWIPE.THRESHOLD_HZ} Hz`; $('x-rule').textContent = `${SWIPE.THRESHOLD_HZ} Hz`; $('x-hold').textContent = `${Math.round(SWIPE.HOLD_S * 1000)}`;
function drawPlot() {
  const w = plot.clientWidth, h = plot.clientHeight; if (!w) return;
  const D = Math.min(2, devicePixelRatio || 1), W = Math.round(w * D), H = Math.round(h * D);
  if (plot.width !== W || plot.height !== H) { plot.width = W; plot.height = H; }
  const gx = plot.getContext('2d'); gx.setTransform(D, 0, 0, D, 0, 0);
  gx.fillStyle = C.well; gx.fillRect(0, 0, w, h);
  const lo = -1.5, hi = Math.max(2.6, SWIPE.THRESHOLD_HZ * 1.65);
  const y = (v) => h - 14 - (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo) * (h - 26);

  // Baseline (0 Hz avg)
  gx.strokeStyle = rgba(C.tube, 0.75); gx.lineWidth = 1; gx.beginPath(); gx.moveTo(0, y(0)); gx.lineTo(w, y(0)); gx.stroke();
  // Threshold line
  const yt = y(SWIPE.THRESHOLD_HZ);
  gx.setLineDash([4, 4]); gx.strokeStyle = C.spike; gx.beginPath(); gx.moveTo(0, yt); gx.lineTo(w, yt); gx.stroke(); gx.setLineDash([]);

  // Traces (twin dim, active bright)
  const n = Math.min(ticks, HIST);
  for (const i of [viewFly ^ 1, viewFly]) {
    const tr = trace[i];
    gx.strokeStyle = i === viewFly ? C.ink : rgba(C.soma, 0.55); gx.lineWidth = i === viewFly ? 1.6 : 1;
    gx.beginPath();
    for (let k = 0; k < n; k += 2) { const v = tr[(head - n + k + HIST) % HIST], x = (HIST - n + k) / HIST * w; k ? gx.lineTo(x, y(v)) : gx.moveTo(x, y(v)); }
    gx.stroke();
  }

  // Swipe vertical markers
  const font = `600 10px ${getComputedStyle(document.body).fontFamily}`;
  gx.font = font;
  for (const t of swipeTicks[viewFly]) {
    const age = ticks - t; if (age >= HIST) continue;
    const x = w - age / HIST * w;
    gx.strokeStyle = rgba(C.spike, 0.55); gx.lineWidth = 1.5;
    gx.beginPath(); gx.moveTo(x, 12); gx.lineTo(x, h - 12); gx.stroke();
    gx.fillStyle = C.spike; gx.textAlign = 'center'; gx.textBaseline = 'top';
    gx.fillText('SWIPE', Math.min(w - 20, Math.max(20, x)), 2);
  }

  // Clear inline labels with subtle backing so spikes don't obscure text
  const tag = (text, x, yPos, color, align = 'left') => {
    const tw = gx.measureText(text).width + 8;
    const rx = align === 'right' ? x - tw + 4 : x - 4;
    gx.fillStyle = 'rgba(8, 11, 16, 0.78)';
    gx.fillRect(rx, yPos - 6, tw, 13);
    gx.fillStyle = color; gx.textAlign = align; gx.textBaseline = 'middle';
    gx.fillText(text, x, yPos);
  };
  tag(`Swipe at +${SWIPE.THRESHOLD_HZ} Hz`, 8, yt, C.spike, 'left');
  tag('0 Hz baseline', 8, y(0), C.dim, 'left');
  tag('— video  — twin (12 s)', w - 8, h - 8, C.dim, 'right');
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

    if (liveMode) {
      $('r-t').textContent = vidLive.currentTime.toFixed(1);
      $('r-bar').style.width = liveMode === 'file' && vidLive.duration ? `${(vidLive.currentTime / vidLive.duration) * 100}%` : '100%';
    } else {
      $('r-t').textContent = Math.min(p.t, f.clip.duration).toFixed(1);
      $('r-bar').style.width = `${Math.min(1, p.t / f.clip.duration) * 100}%`;
    }
    $('dark').hidden = p.on;

    const ex = f.readout.excess;
    $('x-now').textContent = (ex >= 0 ? '+' : '−') + Math.abs(ex).toFixed(1);
    const pct = Math.max(0, Math.min(100, (ex / SWIPE.THRESHOLD_HZ) * 100));
    $('x-meter').style.width = `${pct}%`;
    const xs = $('x-state');
    if (swipeAnim.t0 >= 0) { xs.textContent = 'Swiped!'; xs.className = 'badge hot'; }
    else if (ex > SWIPE.THRESHOLD_HZ * 0.55) { xs.textContent = 'Twitching'; xs.className = 'badge hot'; }
    else { xs.textContent = 'Calm'; xs.className = 'badge'; }

    $('t-sim').textContent = sim.time.toFixed(1);
    $('t-rt').textContent = sim.wallRatio ? sim.wallRatio.toFixed(2) : '–';
    $('r-pace').textContent = !liveMode && sim.wallRatio && Math.abs(sim.wallRatio - 1) > 0.08 ? `· ${sim.wallRatio.toFixed(2)}×` : '';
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
    toast(sim.lamina.enabled ? 'Complete eye on' : 'Complete eye off');
  };
}
$('b-twin').onclick = () => {
  if (liveMode) stopLiveSource();
  viewFly ^= 1; press('b-twin', viewFly === 1);
  $('b-twin').textContent = viewFly ? "Show the video fly" : "Show twin's phone";
  $('reel').setAttribute('aria-label', viewFly ? "The twin's phone (screen off)" : "The fly's phone");
  shownKey = ''; statsDirty = true;
  toast(viewFly ? 'Showing screen-off control fly' : 'Showing video fly');
};

$('b-graded').onclick = async () => {
  if (gradedLoading) return;
  if (!gradedOL) {
    gradedLoading = true;
    $('b-graded').textContent = 'Loading optic lobe…';
    try {
      const gdata = await loadGradedOL(assetUrl('data'));
      gradedOL = new GradedOpticLobe(sim.brain, gdata, { enabled: true });
      press('b-graded', true);
      $('b-graded').textContent = 'Graded optic lobe';
      $('path-note').textContent = 'Graded flyvis optic lobe ON (model addition): motion & looming cross the medulla.';
      $('path-note').classList.remove('limit');
      toast('Graded flyvis optic lobe ON: visual motion & looming now reach the brain');
    } catch (err) {
      console.error(err);
      $('b-graded').textContent = 'Graded optic lobe';
      toast('Could not load graded optic lobe');
    } finally {
      gradedLoading = false;
    }
    return;
  }
  gradedOL.enabled = !gradedOL.enabled;
  press('b-graded', gradedOL.enabled);
  $('path-note').textContent = gradedOL.enabled
    ? 'Graded flyvis optic lobe ON (model addition): motion & looming cross the medulla.'
    : 'Default spiking model: vision stops at the medulla unless Graded optic lobe is ON.';
  $('path-note').classList.toggle('limit', !gradedOL.enabled);
  toast(gradedOL.enabled ? 'Graded optic lobe ON' : 'Graded optic lobe OFF (default spiking model)');
};

$('b-cues').onclick = () => {
  cuesOn = !cuesOn;
  press('b-cues', cuesOn);
  toast(cuesOn ? 'Shortcut cues ON (model assumption): clip category drives smell & taste' : 'Shortcut cues OFF (vision only)');
};

sim.start();
pollPath();
ready();
