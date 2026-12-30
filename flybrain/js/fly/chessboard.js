// The chessboard world: a fly-scale chess board (8 x 8 squares of 10 mm) inside a low-walled tray.
// Physics only: the floor pattern, the tray walls and the pieces are what the fly can see and bump into.
// There is no odor, no taste and no wind. Nothing here pulls the fly anywhere.
//
// TouchMove is the referee for one fly turn (the chess "touch-move" rule):
//   the first of the fly's own pieces with a legal move that the fly touches is picked;
//   the first legal destination square of that piece that the fly then walks onto is its move.
// It only watches where the fly's own motor neurons took its body.

export const SQ = 10;                 // mm per square
export const HALF = 4 * SQ;           // board half-size (40 mm)
export const INNER = HALF;            // tray walls stand right at the board edge (flies follow walls, so no margin)
export const WALL_H = 3.5;            // tray wall height (mm)
export const WALL_T = 7;              // the rim: a 7 mm wide frame (a waiting fly is held on top of it)
const BODY_CLEAR = 1.2;               // body centre stays this far outside a piece base

// h: height, rb: base radius, rn: body radius used for the fly's eyes (mm)
export const PIECE_DIMS = {
  p: { h: 6.5, rb: 3.0, rn: 1.35 },
  r: { h: 7.6, rb: 3.2, rn: 1.85 },
  n: { h: 8.4, rb: 3.2, rn: 1.6 },
  b: { h: 9.1, rb: 3.2, rn: 1.4 },
  q: { h: 10.5, rb: 3.35, rn: 1.6 },
  k: { h: 11.4, rb: 3.4, rn: 1.6 },
};
export const PIECE_NAMES = { p: 'pawn', r: 'rook', n: 'knight', b: 'bishop', q: 'queen', k: 'king' };
export const PIECE_GLYPHS = { w: { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' }, b: { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' } };

// light seen by the fly: red, green, blue, UV
const SQ_LIGHT = [0.66, 0.74, 0.84, 0.08], SQ_DARK = [0.23, 0.29, 0.39, 0.06];
const RIM_TOP = [0.16, 0.21, 0.27, 0.04], WALL = [0.10, 0.14, 0.18, 0.03], ROOM_FLOOR = [0.05, 0.06, 0.09, 0.02];
const IVORY = [0.93, 0.89, 0.82, 0.10], EBONY = [0.11, 0.14, 0.19, 0.04];
const SKY_Z = [0.90, 0.95, 1.00, 1.00], SKY_H = [0.25, 0.27, 0.30, 0.20];
const SUN = [-0.65, -0.76];           // horizontal direction toward the key light (matches the stage's sun)

const FILES = 'abcdefgh';

/** Square name under a point, or null outside the 64 squares. */
export function squareAt(x, y) {
  if (Math.abs(x) >= HALF || Math.abs(y) >= HALF) return null;
  return FILES[Math.floor((x + HALF) / SQ)] + (Math.floor((y + HALF) / SQ) + 1);
}
export function centerOf(sq) {
  return [(FILES.indexOf(sq[0]) + 0.5) * SQ - HALF, (+sq[1] - 0.5) * SQ - HALF];
}
const isLight = (sq) => (FILES.indexOf(sq[0]) + +sq[1]) % 2 === 1;

/** Pieces on the board of a chess.js game, as world objects. */
export function piecesFromGame(game) {
  const out = [];
  for (const row of game.board()) for (const p of row) if (p) {
    const [x, y] = centerOf(p.square);
    out.push({ square: p.square, type: p.type, color: p.color, x, y });
  }
  return out;
}

export class ChessboardWorld {
  constructor(chemistry) {
    this._odor = new Float32Array(chemistry ? chemistry.chemicals.length : 1);
    this.wind = { speed: 0, angle: 0 };        // still air
    this.time = 0;
    this.pieces = [];                          // on the board: obstacles and landmarks
    this.offBoard = [];                        // captured pieces standing outside the tray (seen, not touched)
    this._solids = [];
  }

  /** Replace the piece set. pieces: [{ type, color, x, y }], offBoard: same, placed outside the tray. */
  setPieces(pieces, offBoard = []) {
    this.pieces = pieces.map((p) => ({ ...p, ...PIECE_DIMS[p.type] }));
    this.offBoard = offBoard.map((p) => ({ ...p, ...PIECE_DIMS[p.type] }));
    this._solids = [];
    for (const p of [...this.pieces, ...this.offBoard]) {
      const rgbu = p.color === 'w' ? IVORY : EBONY;
      this._solids.push({ x: p.x, y: p.y, r: p.rb, z1: 1.2, rgbu });          // base
      this._solids.push({ x: p.x, y: p.y, r: p.rn, z1: p.h, rgbu });          // body
    }
  }

  odorAt() { return this._odor; }
  tasteAt() { return null; }
  step(dt) { this.time += dt; }

  // ---------------------------------------------------------------- contact
  /** mm pushed into a wall or a piece base. Points well onto the rim top (a fly held there) touch nothing. */
  wallContact(px, py) {
    let d = Math.max(Math.abs(px) - INNER, Math.abs(py) - INNER, 0);
    if (d > 0.6) d = 0;
    for (const p of this.pieces) {
      const r = Math.hypot(px - p.x, py - p.y);
      if (r < p.rb) d = Math.max(d, p.rb - r);
    }
    return d;
  }

  /** Body height: 0 on the board, WALL_H on the rim (only a tethered, waiting fly is ever there). */
  groundHeight(x, y) { return Math.abs(x) > INNER || Math.abs(y) > INNER ? WALL_H : 0; }

  clamp(x, y) {
    const L = INNER - 1.5;
    for (let it = 0; it < 2; it++) {
      x = Math.max(-L, Math.min(L, x)); y = Math.max(-L, Math.min(L, y));
      for (const p of this.pieces) {
        const m = p.rb + BODY_CLEAR, dx = x - p.x, dy = y - p.y, r = Math.hypot(dx, dy);
        if (r < m) {
          if (r < 1e-6) { x = p.x + m; continue; }
          x = p.x + dx / r * m; y = p.y + dy / r * m;
        }
      }
    }
    return [x, y];
  }

  // ---------------------------------------------------------------- light (fly vision)
  render(origin, dirs, out) {
    const [ox, oy, oz] = origin, n = dirs.length / 3, solids = this._solids, col = [0, 0, 0, 0];
    for (let i = 0; i < n; i++) {
      const dx = dirs[i * 3], dy = dirs[i * 3 + 1], dz = dirs[i * 3 + 2];
      let tHit = Infinity, src = null, shade = 1;
      const up = Math.sqrt(Math.max(dz, 0));
      for (let c = 0; c < 4; c++) col[c] = SKY_H[c] + (SKY_Z[c] - SKY_H[c]) * up;
      // rim top (seen only from a fly standing on the rim), then the floor: squares in two stain tones, the room beyond
      let rimHit = false;
      if (dz < -1e-6 && oz > WALL_H) {
        const t = (WALL_H - oz) / dz, hx = ox + t * dx, hy = oy + t * dy, m = Math.max(Math.abs(hx), Math.abs(hy));
        if (m > INNER && m < INNER + WALL_T) { tHit = t; src = RIM_TOP; rimHit = true; }
      }
      if (dz < -1e-6 && !rimHit) {
        const t = -oz / dz, hx = ox + t * dx, hy = oy + t * dy;
        if (Math.abs(hx) < HALF && Math.abs(hy) < HALF) {
          const fi = Math.floor((hx + HALF) / SQ), ri = Math.floor((hy + HALF) / SQ);
          src = (fi + ri) % 2 === 1 ? SQ_LIGHT : SQ_DARK;
          const cell = Math.floor(hx / 1.2) * 73856093 + Math.floor(hy / 1.2) * 19349663;
          shade = 0.88 + 0.24 * ((Math.abs(Math.sin(cell)) * 43758.5453) % 1);
        } else src = ROOM_FLOOR;
        tHit = t;
      }
      // tray walls (inner faces; the fly is always inside the tray)
      for (let w = 0; w < 4; w++) {
        const ax = w < 2, pos = w % 2 ? -INNER : INNER, o = ax ? ox : oy, d = ax ? dx : dy;
        if (Math.abs(d) < 1e-9) continue;
        const tw = (pos - o) / d;
        if (tw <= 0 || tw >= tHit) continue;
        const zw = oz + tw * dz, other = ax ? oy + tw * dy : ox + tw * dx;
        if (zw >= 0 && zw < WALL_H && Math.abs(other) <= INNER) { tHit = tw; src = WALL; shade = 0.75 + 0.25 * (zw / WALL_H); }
      }
      // pieces: vertical cylinders (base + body), lit from the key light
      const a = dx * dx + dy * dy;
      for (let s = 0; s < solids.length; s++) {
        const S = solids[s], px = ox - S.x, py = oy - S.y;
        const c = px * px + py * py - S.r * S.r;
        if (c < 0) continue;
        if (a > 1e-9) {
          const b = px * dx + py * dy;                 // half of the usual b
          if (b < 0) {
            const disc = b * b - a * c;
            if (disc > 0) {
              const t = (-b - Math.sqrt(disc)) / a;
              if (t > 0 && t < tHit) {
                const z = oz + t * dz;
                if (z >= 0 && z <= S.z1) {
                  const nx = (px + t * dx) / S.r, ny = (py + t * dy) / S.r;
                  tHit = t; src = S.rgbu; shade = 0.5 + 0.5 * Math.max(0, nx * SUN[0] + ny * SUN[1]);
                  continue;
                }
              }
            }
          }
        }
        if (dz < -1e-6 && oz > S.z1) {                 // flat top, seen from above
          const t = (S.z1 - oz) / dz;
          if (t > 0 && t < tHit) {
            const hx = px + t * dx, hy = py + t * dy;
            if (hx * hx + hy * hy < S.r * S.r) { tHit = t; src = S.rgbu; shade = 1; }
          }
        }
      }
      if (src) for (let c = 0; c < 4; c++) col[c] = src[c] * shade;
      out[i * 4] = col[0]; out[i * 4 + 1] = col[1]; out[i * 4 + 2] = col[2]; out[i * 4 + 3] = col[3];
    }
  }
}

/** Referee for one fly turn (touch-move). Call update(body) after every tick. */
export class TouchMove {
  constructor(game, color) {
    this.game = game; this.color = color;
    this.picked = null;          // square of the picked piece
    this.dests = null;           // Map square -> chess.js move (queen promotion)
    this._sq = null;             // body square at the moment of the pick
  }

  _movable(sq) {
    if (!sq) return null;
    const p = this.game.get(sq);
    if (!p || p.color !== this.color) return null;
    const moves = this.game.moves({ square: sq, verbose: true }).filter((m) => !m.promotion || m.promotion === 'q');
    return moves.length ? moves : null;
  }

  /** Returns null, { type: 'pick', square, moves } or { type: 'move', move }. */
  update(body) {
    const here = squareAt(body.x, body.y);
    if (!this.picked) {
      const [lx, ly] = body.point(body.labellumForward, 0);
      for (const sq of [here, squareAt(lx, ly)]) {
        const moves = this._movable(sq);
        if (moves) {
          this.picked = sq; this._sq = here;
          this.dests = new Map(moves.map((m) => [m.to, m]));
          return { type: 'pick', square: sq, moves };
        }
      }
      return null;
    }
    if (here !== this._sq) {                       // the fly walked onto a new square
      this._sq = here;
      const m = here && this.dests.get(here);
      if (m) return { type: 'move', move: m };
    }
    return null;
  }
}
