// Chess: the visitor plays a fruit fly, or watches two copies of the fly's brain play each other.
// The board is only the fly's arena. A touch-move referee turns where the fly walked into a legal move;
// nothing steers the fly, picks for it, or makes any square more attractive.
import { boot, ready, toast } from '../view/boot.js';
import { THREE, createStage, toThree, FlyModel, Trail, labelSprite } from '../view/stage.js';
import { MotorPanel, BrainCloud, EyeView, panel } from '../view/hud.js';
import { Simulation, Leash } from '../fly/sim.js';
import { ChessboardWorld, TouchMove, piecesFromGame, squareAt, centerOf, SQ, HALF, INNER, WALL_H, WALL_T, PIECE_NAMES, PIECE_GLYPHS } from '../fly/chessboard.js';
import { pieceGeometries, pieceMaterials } from './chess-pieces.js';
import { Chess } from 'chess.js';

const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const MODE = q.get('mode') === 'ff' ? 'ff' : 'you';
let youColor = q.get('you') === 'b' ? 'b' : 'w';
const COLOR_NAME = { w: 'White', b: 'Black' };

const data = await boot('Chess', MODE === 'ff'
  ? 'Two copies of the fruit fly’s whole brain take turns walking on a tiny chess board. Where they walk becomes their moves.'
  : 'Play chess against a fruit fly. Its whole brain runs live in your browser; where it walks on the board becomes its move.');
const world = new ChessboardWorld(data.meta.chemistry);
const sim = await Simulation.create(data, world, { flies: MODE === 'ff' ? 2 : 1, seed: (Math.random() * 1e9) >>> 0 });

// waiting spot: on top of the rim, in the middle of the player's own edge, facing the board
const HOME = { w: { x: 0, y: -(INNER + WALL_T / 2), heading: Math.PI / 2 }, b: { x: 0, y: INNER + WALL_T / 2, heading: -Math.PI / 2 } };
let flyOf = {};                                     // colour -> Fly
function assignFlies() {
  flyOf = MODE === 'ff' ? { w: sim.flies[0], b: sim.flies[1] } : { [youColor === 'w' ? 'b' : 'w']: sim.flies[0] };
}
const colorOfFly = (f) => Object.keys(flyOf).find((c) => flyOf[c] === f);
assignFlies();

// ---------------------------------------------------------------- scene
const small = innerWidth < 640;
const stage = createStage($('stage'), { camera: small ? [0, 228, 165] : [0, 112, 98], fog: [320, 800] });
const { scene } = stage;
stage.controls.target.set(0, 0, small ? 22 : 6);
stage.controls.maxDistance = 400;
const maxAniso = stage.renderer.capabilities.getMaxAnisotropy();
// tighter shadow frustum for a 100 mm board (sharper, no acne on the grazing far rows)
Object.assign(stage.sun.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80 });
stage.sun.shadow.camera.updateProjectionMatrix();
stage.sun.shadow.normalBias = 0.04;

// all scene colours in one place ("Dive" palette: cool greys + spike pink). Swap for theme.js colors() when it lands.
const PAL = {
  light: '#a9bcd6', dark: '#3a4a63', rim: '#1a232e', line: '#2a3648', label: '#a3aebd', bench: 0x0c1016,
  blotchLight: 'rgba(124,141,168,0.14)', blotchDark: 'rgba(12,16,22,0.20)', grain: '163,174,189',
  spike: 0xff6fa3, flyOptions: 0x7fc8f8, lastMove: 0xf2b84b, check: 0xff8a7a, flyW: 0xe9eef5, flyB: 0x3a4a63,
};
const STAIN = PAL;
const PX = 16, OUT = INNER + WALL_T;                 // texture pixels per mm; outer half-size of the tray
function canvasTex(size, paint) {
  const c = document.createElement('canvas'); c.width = c.height = size * PX;
  const g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  const draw = () => { g.clearRect(0, 0, c.width, c.height); paint(g, c); tex.needsUpdate = true; };
  draw();
  document.fonts?.load(`600 ${3.4 * PX}px Recursive`).then(draw).catch(() => {});
  return tex;
}
// the 64 squares in two stain tones, with soft blotches like a stained tissue section
const boardTex = canvasTex(2 * HALF, (g) => {
  for (let f = 0; f < 8; f++) for (let r = 0; r < 8; r++) {
    const light = (f + r) % 2 === 1, x0 = f * SQ * PX, y0 = (7 - r) * SQ * PX, s = SQ * PX;
    g.fillStyle = light ? STAIN.light : STAIN.dark; g.fillRect(x0, y0, s, s);
    for (let i = 0; i < 26; i++) {
      const bx = x0 + Math.random() * s, by = y0 + Math.random() * s, br = 6 + Math.random() * 26;
      const grd = g.createRadialGradient(bx, by, 0, bx, by, br);
      grd.addColorStop(0, light ? PAL.blotchLight : PAL.blotchDark); grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd; g.fillRect(bx - br, by - br, br * 2, br * 2);
    }
  }
});
// the rim's top face: a frame carrying the file and rank letters
const rimTex = canvasTex(2 * OUT, (g, c) => {
  const mm = (v) => (v + OUT) * PX, w = WALL_T * PX;
  g.fillStyle = STAIN.rim; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < 4000; i++) {
    g.fillStyle = `rgba(${PAL.grain},${0.02 + Math.random() * 0.04})`;
    g.fillRect(Math.random() * c.width, Math.random() * c.height, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  g.clearRect(w, w, c.width - 2 * w, c.height - 2 * w);
  g.strokeStyle = STAIN.line; g.lineWidth = 0.35 * PX; g.strokeRect(w - 0.4 * PX, w - 0.4 * PX, c.width - 2 * w + 0.8 * PX, c.height - 2 * w + 0.8 * PX);
  g.fillStyle = STAIN.label; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `600 ${3.4 * PX}px Recursive, system-ui, sans-serif`;
  const e = HALF + WALL_T / 2;
  for (let i = 0; i < 8; i++) {
    const v = -HALF + (i + 0.5) * SQ;
    g.fillText('abcdefgh'[i], mm(v), mm(e)); g.fillText('abcdefgh'[i], mm(v), mm(-e));
    g.fillText(String(i + 1), mm(-e), mm(-v)); g.fillText(String(i + 1), mm(e), mm(-v));
  }
});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * HALF, 2 * HALF), new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.78 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
{
  const wallMat = new THREE.MeshStandardMaterial({ color: PAL.rim, roughness: 0.55 });
  const L = 2 * OUT, o = INNER + WALL_T / 2;
  for (const [sx, sz, px, pz] of [[L, WALL_T, 0, -o], [L, WALL_T, 0, o], [WALL_T, 2 * INNER, -o, 0], [WALL_T, 2 * INNER, o, 0]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sx, WALL_H + 0.5, sz), wallMat);
    m.position.set(px, (WALL_H - 0.5) / 2, pz); m.castShadow = m.receiveShadow = true; scene.add(m);
  }
  const rim = new THREE.Mesh(new THREE.PlaneGeometry(L, L), new THREE.MeshStandardMaterial({ map: rimTex, roughness: 0.6, alphaTest: 0.5 }));
  rim.rotation.x = -Math.PI / 2; rim.position.y = WALL_H + 0.01; rim.receiveShadow = true; scene.add(rim);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(L, 1.6, L), wallMat);
  slab.position.y = -1.3; slab.receiveShadow = true; scene.add(slab);
  const bench = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), new THREE.MeshStandardMaterial({ color: PAL.bench, roughness: 1 }));
  bench.rotation.x = -Math.PI / 2; bench.position.y = -2.1; bench.receiveShadow = true; scene.add(bench);
}

// ---------------------------------------------------------------- pieces
const GEO = pieceGeometries(), MAT = pieceMaterials();
const pieceGroup = new THREE.Group(); scene.add(pieceGroup);
let objs = [];                                      // { type, color, square | null, mesh, anim, off: [x, y] }
const objAt = (sq) => objs.find((o) => o.square === sq);

function makeObj(type, color, square) {
  const mesh = new THREE.Mesh(GEO[type], MAT[color]);
  mesh.castShadow = mesh.receiveShadow = true;
  // pieces face the opponent; knights turn their heads a little toward the middle of the board so you see their profile
  mesh.rotation.y = (color === 'w' ? Math.PI : 0) + (type === 'n' ? (square < 'e' ? 1 : -1) * (color === 'w' ? -1 : 1) * 1.2 : 0);
  const o = { type, color, square, mesh, anim: null, off: null };
  mesh.userData.obj = o;
  const [x, y] = centerOf(square);
  mesh.position.copy(toThree(x, y));
  pieceGroup.add(mesh);
  return o;
}
function rebuildPieces() {
  for (const o of objs) pieceGroup.remove(o.mesh);
  objs = piecesFromGame(game).map((p) => makeObj(p.type, p.color, p.square));
}
function animateTo(o, x, y, hop) {
  o.anim = { from: o.mesh.position.clone(), to: toThree(x, y), t: 0, hop };
}
function offSlot(color) {                           // captured pieces stand on the bench outside the tray
  const i = objs.filter((o) => !o.square && o.color === color).length;
  const row = Math.floor(i / 8), col = i % 8, y = INNER + WALL_T + 7 + row * 8;
  return color === 'b' ? [-35 + col * 10, -y] : [35 - col * 10, y];
}
function syncWorld() {
  world.setPieces(piecesFromGame(game), objs.filter((o) => !o.square).map((o) => ({ type: o.type, color: o.color, x: o.off[0], y: o.off[1] })));
}

// ---------------------------------------------------------------- highlights (for the visitor only; not in the fly's vision)
const hl = new THREE.Group(); scene.add(hl);
const flat = (geo, color, opacity, y = 0.03) => {
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
  m.rotation.x = -Math.PI / 2; m.position.y = y; m.visible = false; m.renderOrder = 2; hl.add(m); return m;
};
const lastHl = [flat(new THREE.PlaneGeometry(SQ, SQ), PAL.lastMove, 0.3, 0.02), flat(new THREE.PlaneGeometry(SQ, SQ), PAL.lastMove, 0.3, 0.02)];
const checkHl = flat(new THREE.PlaneGeometry(SQ, SQ), PAL.check, 0.45, 0.025);
const selRing = flat(new THREE.RingGeometry(3.9, 4.6, 48), PAL.spike, 0.95, 0.05);
const dots = Array.from({ length: 28 }, () => flat(new THREE.CircleGeometry(1.25, 28), PAL.spike, 0.7, 0.04));
const capRings = Array.from({ length: 8 }, () => flat(new THREE.RingGeometry(4.0, 4.8, 40), PAL.spike, 0.7, 0.04));
const place = (m, sq) => { const [x, y] = centerOf(sq); m.position.x = x; m.position.z = -y; m.visible = true; };

let selected = null;                                // visitor's selected square
function updateHighlights() {
  hl.children.forEach((m) => { m.visible = false; });
  if (last) { place(lastHl[0], last.from); place(lastHl[1], last.to); }
  if (game.inCheck()) {
    const k = objs.find((o) => o.square && o.type === 'k' && o.color === game.turn());
    if (k) place(checkHl, k.square);
  }
  const fromSq = referee?.picked || selected;
  if (!fromSq) return;
  const forFly = !!referee?.picked, color = forFly ? PAL.flyOptions : PAL.spike;
  place(selRing, fromSq); selRing.material.color.setHex(color);
  const moves = forFly ? [...referee.dests.values()] : game.moves({ square: selected, verbose: true }).filter((m) => !m.promotion || m.promotion === 'q');
  let d = 0, r = 0;
  for (const m of moves) {
    const mk = m.captured ? capRings[r++] : dots[d++];
    if (!mk) continue;
    mk.material.color.setHex(color); place(mk, m.to);
  }
}

// ---------------------------------------------------------------- flies
const TINT = MODE === 'ff' ? { w: PAL.flyW, b: PAL.flyB } : {};
const models = sim.flies.map((f) => new FlyModel(stage, { tint: TINT[colorOfFly(f)] ?? null }));
const trails = sim.flies.map(() => new Trail(stage, PAL.spike, 1500));
const tags = sim.flies.map((f) => {
  if (MODE !== 'ff') return null;
  const s = labelSprite(`${COLOR_NAME[colorOfFly(f)].toLowerCase()}’s fly`, { width: 16 }); scene.add(s); return s;
});
const ring = new THREE.Mesh(new THREE.RingGeometry(1.8, 2.2, 40), new THREE.MeshBasicMaterial({ color: PAL.spike, transparent: true, opacity: 0.6, depthWrite: false }));
ring.rotation.x = -Math.PI / 2; scene.add(ring);

function putHome(color, hold) {
  const f = flyOf[color]; if (!f) return;
  const h = HOME[color], i = sim.flies.indexOf(f);
  f.body.x = h.x; f.body.y = h.y; f.body.heading = h.heading;
  f.leash = hold ? new Leash(h.x, h.y, 0) : null;
  models[i].snap(); trails[i].clear();
}

// ---------------------------------------------------------------- game
let game, last, hist, referee, turnStart = 0, walked = 0, lastPos = null, over = false;
const isFly = (c) => !!flyOf[c];
let activeColor = 'w';
const activeFly = () => flyOf[activeColor] || sim.flies[0];

function newGame() {
  game = new Chess(); last = null; hist = []; selected = null; over = false;
  rebuildPieces(); syncWorld();
  for (const c of Object.keys(flyOf)) putHome(c, MODE === 'ff' && c !== 'w');
  $('g-result').hidden = true;
  renderMoves();
  beginTurn();
}

function beginTurn() {
  referee = null; selected = null;
  const c = game.turn();
  if (game.isGameOver()) { over = true; showResult(); updateHighlights(); updateCard(); return; }
  if (isFly(c)) {
    activeColor = c;
    referee = new TouchMove(game, c);
    const f = flyOf[c];
    if (MODE === 'ff') { putHome(c === 'w' ? 'b' : 'w', true); f.leash = null; }
    trails[sim.flies.indexOf(f)].clear();
    turnStart = sim.time; walked = 0; lastPos = [f.body.x, f.body.y];
    cloud.instance = sim.flies.indexOf(f);
  }
  updateHighlights(); updateCard();
}

function applyMove(m, byFly) {
  let res;
  try { res = game.move({ from: m.from, to: m.to, promotion: m.promotion || 'q' }); } catch (e) { return false; }
  if (res.captured) {
    const capSq = res.flags.includes('e') ? res.to[0] + res.from[1] : res.to;
    const cap = objAt(capSq);
    if (cap) { cap.off = offSlot(cap.color); cap.square = null; animateTo(cap, cap.off[0], cap.off[1], 9); }
  }
  const o = objAt(res.from);
  if (o) { o.square = res.to; const [x, y] = centerOf(res.to); animateTo(o, x, y, o.type === 'n' ? 6 : 2.5); }
  if (res.flags.includes('k') || res.flags.includes('q')) {
    const r = res.color === 'w' ? '1' : '8', [rf, rt] = res.flags.includes('k') ? ['h', 'f'] : ['a', 'd'];
    const rook = objAt(rf + r);
    if (rook) { rook.square = rt + r; const [x, y] = centerOf(rook.square); animateTo(rook, x, y, 4); }
  }
  if (res.promotion && o) { o.type = res.promotion; o.mesh.geometry = GEO[res.promotion]; }
  hist.push({ san: res.san, fly: byFly, color: res.color, think: byFly ? sim.time - turnStart : null });
  last = { from: res.from, to: res.to };
  syncWorld(); renderMoves();
  if (byFly) toast(`${COLOR_NAME[res.color]}’s fly played ${res.san} after ${(sim.time - turnStart).toFixed(1)} s of walking`);
  beginTurn();
  return true;
}

function showResult() {
  let text;
  const loserTurn = game.turn(), winner = loserTurn === 'w' ? 'b' : 'w';
  const who = (c) => (MODE === 'ff' ? `${COLOR_NAME[c]}’s fly` : isFly(c) ? 'The fly' : 'You');
  if (game.isCheckmate()) text = `Checkmate. ${who(winner)} ${who(winner) === 'You' ? 'win' : 'wins'}.`;
  else if (game.isStalemate()) text = 'Stalemate: a draw.';
  else if (game.isInsufficientMaterial()) text = 'Draw: not enough pieces left to mate.';
  else if (game.isThreefoldRepetition()) text = 'Draw by threefold repetition.';
  else text = 'Draw (50-move rule).';
  $('g-result').textContent = text; $('g-result').hidden = false;
  toast(text);
}

function renderMoves() {
  const el = $('g-moves');
  if (!hist.length) { el.innerHTML = '<span class="empty">No moves yet.</span>'; return; }
  let html = '';
  for (let i = 0; i < hist.length; i += 2) {
    const cell = (h, k) => (h ? `<span class="m${h.fly ? ' fly' : ''}${k === hist.length - 1 ? ' last' : ''}" title="${h.fly ? `fly walked ${h.think.toFixed(1)} s` : 'you'}">${h.san}</span>` : '<span></span>');
    html += `<span class="n">${i / 2 + 1}.</span>${cell(hist[i], i)}${cell(hist[i + 1], i + 1)}`;
  }
  el.innerHTML = html; el.scrollTop = el.scrollHeight;
}

function updateCard() {
  const c = game.turn(), fly = isFly(c);
  $('g-turn').textContent = over ? 'Game over' : `${COLOR_NAME[c]} to move`;
  $('g-turn').style.setProperty('--st', over ? 'var(--dim)' : fly ? 'var(--touch)' : 'var(--spike)');
  $('g-who').textContent = over ? '' : fly ? (MODE === 'ff' ? `${COLOR_NAME[c].toLowerCase()}’s fly is walking` : 'the fly is walking') : 'your move';
  const sq = referee?.picked || selected, p = sq && game.get(sq);
  const glyph = $('g-glyph');
  if (p) {
    glyph.textContent = PIECE_GLYPHS[p.color][p.type]; glyph.classList.remove('empty');
    const n = referee?.picked ? referee.dests.size : game.moves({ square: sq, verbose: true }).filter((m) => !m.promotion || m.promotion === 'q').length;
    $('g-picked').textContent = `${referee?.picked ? 'Fly picked' : 'You picked'} the ${PIECE_NAMES[p.type]} on ${sq}`;
    $('g-picked-note').textContent = referee?.picked ? `Touch-move: it must move this piece. ${n} legal square${n > 1 ? 's' : ''} (blue).` : `${n} legal square${n > 1 ? 's' : ''}. Click one to move.`;
  } else {
    glyph.textContent = '·'; glyph.classList.add('empty');
    $('g-picked').textContent = over ? 'No piece picked' : 'No piece picked yet';
    $('g-picked-note').textContent = over ? 'Start a new game to play again.' : fly ? 'Waiting for the fly to touch one of its pieces that can move' : 'Click one of your pieces, then a square';
  }
}

// the referee watches the active fly after every 10 ms tick
sim.onTick = () => {
  if (!referee || over) return;
  const f = flyOf[referee.color], b = f.body;
  walked += Math.hypot(b.x - lastPos[0], b.y - lastPos[1]); lastPos = [b.x, b.y];
  const ev = referee.update(b);
  if (!ev) return;
  if (ev.type === 'pick') { updateHighlights(); updateCard(); }
  else applyMove(ev.move, true);
};

// ---------------------------------------------------------------- panels
const motorPanel = new MotorPanel($('right'), { regions: false });
const eyePanel = panel($('right'), 'Vision: what the active fly sees', 'var(--vision)');
const eye = new EyeView(eyePanel);
const brainPanel = panel($('right'), 'Live spikes: active fly’s CNS', 'var(--spike)');
const cloud = new BrainCloud(brainPanel, data, sim.brain, 0, { height: 200 });

// ---------------------------------------------------------------- controls
$('g-mode').textContent = MODE === 'ff' ? 'Fly vs fly' : 'You vs fly';
$('ff-note').hidden = MODE !== 'ff';
document.querySelectorAll('#mode button').forEach((b) => {
  b.classList.toggle('on', b.dataset.mode === MODE);
  b.onclick = () => { if (b.dataset.mode !== MODE) location.search = b.dataset.mode === 'ff' ? '?mode=ff' : `?you=${youColor}`; };
});
$('side').value = youColor; $('side').hidden = MODE === 'ff';
$('side').onchange = (e) => {
  youColor = e.target.value; assignFlies();
  history.replaceState(null, '', `?you=${youColor}`);
  newGame(); toast(`You play ${COLOR_NAME[youColor].toLowerCase()}; the fly plays ${COLOR_NAME[youColor === 'w' ? 'b' : 'w'].toLowerCase()}`);
};
$('b-new').onclick = () => { newGame(); toast('New game'); };
$('b-play').onclick = () => { sim.running = !sim.running; $('b-play').textContent = sim.running ? 'Pause' : 'Play'; };
document.querySelectorAll('#speed button').forEach((b) => b.onclick = () => {
  sim.speed = +b.dataset.speed;
  document.querySelectorAll('#speed button').forEach((x) => x.classList.toggle('on', x === b));
});
let follow = false;
$('b-follow').onclick = () => { follow = !follow; $('b-follow').classList.toggle('on', follow); };
addEventListener('keydown', (e) => {
  if (e.key === ' ' && e.target === document.body) { e.preventDefault(); $('b-play').click(); }
  if (e.key === 'Escape') { selected = null; updateHighlights(); updateCard(); }
});

// visitor moves: click a piece, then a square
const el = stage.renderer.domElement;
let downAt = null;
el.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
el.addEventListener('pointerup', (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5) return;
  downAt = null;
  if (MODE !== 'you' || over || game.turn() !== youColor) return;
  const hit = stage.pick(e).intersectObjects(objs.filter((o) => o.square).map((o) => o.mesh), false)[0];
  let sq = hit?.object.userData.obj.square;
  if (!sq) { const p = stage.groundPoint(e); sq = p && squareAt(p.x, p.y); }
  if (!sq) { selected = null; updateHighlights(); updateCard(); return; }
  if (selected) {
    const m = game.moves({ square: selected, verbose: true }).find((x) => x.to === sq && (!x.promotion || x.promotion === 'q'));
    if (m) { applyMove(m, false); return; }
  }
  const p = game.get(sq);
  selected = p && p.color === youColor && game.moves({ square: sq }).length ? sq : null;
  if (p && p.color === youColor && !selected) toast('That piece has no legal move');
  updateHighlights(); updateCard();
});

// ---------------------------------------------------------------- loops
const camOffset = new THREE.Vector3();
stage.onFrame((dt, t) => {
  sim.flies.forEach((f, i) => {
    models[i].update(f.body, dt, t);
    if (f === activeFly() && referee) trails[i].push(f.body.x, f.body.y, 0.06);
    if (tags[i]) tags[i].position.set(models[i].group.position.x, 5.5, models[i].group.position.z);
  });
  for (const o of objs) {
    const a = o.anim; if (!a) continue;
    a.t = Math.min(1, a.t + dt / 0.45);
    const e = a.t < 0.5 ? 2 * a.t * a.t : 1 - (-2 * a.t + 2) ** 2 / 2;
    o.mesh.position.lerpVectors(a.from, a.to, e);
    o.mesh.position.y = Math.sin(Math.PI * a.t) * a.hop;
    if (a.t >= 1) o.anim = null;
  }
  if (referee?.picked) { const o = objAt(referee.picked); if (o && !o.anim) o.mesh.position.y = 0.6 + 0.4 * Math.sin(t * 5); }
  for (const o of objs) if (!o.anim && o.square && o.square !== referee?.picked) o.mesh.position.y = 0;
  const m = models[sim.flies.indexOf(activeFly())];
  ring.position.set(m.group.position.x, 0.05, m.group.position.z);
  ring.visible = !follow && !!referee;
  ring.scale.setScalar(Math.max(1, stage.camera.position.distanceTo(m.group.position) / 45));
  ring.material.opacity = 0.35 + 0.25 * Math.sin(t * 4);
  selRing.scale.setScalar(1 + 0.04 * Math.sin(t * 5));
  if (follow) {
    const h = m.shown?.heading ?? 0;
    camOffset.set(-Math.cos(h) * 22, 16, Math.sin(h) * 22);
    stage.camera.position.lerp(m.group.position.clone().add(camOffset), 1 - Math.exp(-dt * 3));
    stage.controls.target.lerp(m.group.position, 1 - Math.exp(-dt * 6));
  }
  cloud.frame();
});

setInterval(() => {
  const f = activeFly();
  $('t-sim').textContent = sim.time.toFixed(1);
  $('t-rt').textContent = sim.wallRatio ? sim.wallRatio.toFixed(2) : '–';
  $('t-spk').textContent = cloud.spiking.toLocaleString();
  motorPanel.update(f, sim.time);
  eye.draw(sim.sensesOf(sim.flies.indexOf(f)).eyeView());
  if (referee) { $('g-think').textContent = (sim.time - turnStart).toFixed(1); $('g-walk').textContent = walked.toFixed(0); }
}, 100);

// small hook for scripted tests (tools/ and tests/): screen position of a square, and the game state
window.chessLab = {
  sim, world, game: () => game, history: () => hist, picked: () => referee?.picked || null,
  squareToScreen(sq) {
    const [x, y] = centerOf(sq), v = toThree(x, y).project(stage.camera), r = el.getBoundingClientRect();
    return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height];
  },
};

newGame();
sim.start();
ready();
