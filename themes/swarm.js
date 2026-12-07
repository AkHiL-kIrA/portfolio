/* themes/swarm.js: the Swarm theme's effect. Canvas 2D, no library.
 *
 * Fruit flies (up to 24, or 10 on a phone) sit on the "glass" of the screen, so the page
 * scrolls under them. Each fly is drawn once to a small sprite (body, wings, shadow).
 * They pause, groom, walk in short bouts, and fly in straight saccadic legs. They
 * smell the pointer, scatter if you wave fast, and swarm fruit you click or tap.
 * A fly's shadow sits further away the higher it is. A fly that ends up over text
 * (you scrolled) walks to the nearest clear spot.
 *
 * Four flies are there at the start; the rest fly in one at a time and land near each other.
 *
 * Reduced motion: a few flies rest still in the side margins; a tap drops a still fruit.
 *
 * Remove this theme: delete this file, its line in theme.js, its <option> and font in
 * index.html, and its block at the end of style.css.
 */
(function () {
  "use strict";

  var TAU = Math.PI * 2, PI = Math.PI;
  var PALS = {
    light: {
      thorax: ["#A9794A", "#6E4B2E", "#3F2A1B"], abd: ["#8C5E37", "#5B3D25", "#34231A"],
      band: "rgba(22,13,8,.86)", eye: ["#EE6A58", "#A3271E", "#52100B"], face: "#8A6A4A",
      wing: "rgba(150,165,170,.30)", vein: "rgba(50,40,32,.5)", leg: "#3B281B",
      shadow: "rgb(31,42,35)", sh0: 0.34, sh1: 0.15, light: 42
    },
    dark: {
      thorax: ["#B4895A", "#8A6540", "#5A3F27"], abd: ["#A47A4E", "#7C5A38", "#4F3622"],
      band: "rgba(26,16,9,.8)", eye: ["#EE6A58", "#A3271E", "#52100B"], face: "#8A6A4A",
      wing: "rgba(205,218,222,.24)", vein: "rgba(235,235,225,.42)", leg: "#A58C68", rim: "rgba(255,240,220,.35)",
      shadow: "rgb(0,0,0)", sh0: 0.6, sh1: 0.28, light: 68
    }
  };

  /* Fly states */
  var PAUSE = 0, WALK = 1, PRE = 2, FLY = 3, LAND = 4, FEED = 5;
  var SEL_TEXT = ".logo,nav a,.hero-copy h1,.hero-copy .lead,.hero-copy .links,.hero-copy .hint,h2,.row h3,.swarm-sub,.row-body p,.empty,footer p";
  var SEL_BOX = ".theme-pick,.video";
  var LEGS = [[3.0, 1.4, 7.0, 3.6], [1.5, 1.7, 1.0, 6.4], [0.2, 1.5, -4.8, 5.0]];

  // Feeding slots for one fruit: a loose, uneven huddle (5 to 9 flies, 1 or 2 standing on the slice).
  function huddle() {
    var n = 5 + (Math.random() * 5 | 0), o = rnd(0, TAU), out = [], i, a, on = 1 + (Math.random() * 2 | 0);
    for (i = 0; i < n; i++) {
      a = o + (i - on) * TAU / (n - on) + rnd(-0.35, 0.35);
      if (i < on) out.push({ a: rnd(0, TAU), r: rnd(0, 5), fa: rnd(0, TAU) });
      else { var r = 16.5 * rnd(0.7, 1.55); out.push({ a: a, r: r, fa: a + PI + rnd(-0.7, 0.7) }); }
    }
    return out;
  }

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function angDiff(to, from) { var d = (to - from) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; }
  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function start(ctx) {
    var dead = false, raf = 0, idleT = 0, last = 0, lastDraw = 0, vis = !document.hidden;
    var timers = [], ro = null, sig = ctx.signal, reduced = ctx.reduced, phone = ctx.phone;
    var coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;
    var dmq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
    var P = PALS[dmq && dmq.matches ? "dark" : "light"];
    var slot = ctx.pageSlot;
    var cv = document.createElement("canvas");
    var g = cv.getContext("2d");
    if (!g) throw new Error("Canvas 2D is not available");
    slot.appendChild(cv);

    var W = 0, H = 0, dpr = 1, SC = 2, K = phone ? 0.78 : 1.2, sY = 0;
    var flies = [], fruits = [], rects = [];
    var ptr = { x: -999, y: -999, t: -1e9, on: false, mouse: false, lx: 0, ly: 0, lt: 0 };
    var spr = null, WS = {};
    var rng = mulberry(11), staticHome = false, relocT = 0, drawQueued = false;

    function later(fn, ms) {
      var id = setTimeout(function () {
        var i = timers.indexOf(id); if (i >= 0) timers.splice(i, 1);
        if (!dead) fn();
      }, ms);
      timers.push(id);
      return id;
    }

    /* ---------------- sprites ---------------- */
    function mk(w, h) {
      var c = document.createElement("canvas");
      c.width = Math.ceil(w * SC); c.height = Math.ceil(h * SC);
      var x = c.getContext("2d");
      x.scale(SC, SC); x.translate(w / 2, h / 2);
      return { c: c, g: x, w: w, h: h };
    }
    function abdPath(x) {
      x.beginPath(); x.moveTo(-0.4, -2.2);
      x.bezierCurveTo(-3, -3.4, -6.6, -3.1, -8.3, -0.9); x.bezierCurveTo(-8.8, -0.3, -8.8, 0.3, -8.3, 0.9);
      x.bezierCurveTo(-6.6, 3.1, -3, 3.4, -0.4, 2.2); x.closePath();
    }
    function rg(x, cx, cy, r, st) {
      var gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      gr.addColorStop(0, st[0]); gr.addColorStop(0.55, st[1]); gr.addColorStop(1, st[2]);
      return gr;
    }
    function wingShape(x, L, w) {
      x.beginPath(); x.moveTo(0, 0);
      x.bezierCurveTo(L * 0.25, -w * 0.55, L * 0.7, -w * 0.62, L * 0.97, -w * 0.22);
      x.bezierCurveTo(L * 1.03, -w * 0.08, L * 1.03, w * 0.12, L * 0.96, w * 0.28);
      x.bezierCurveTo(L * 0.7, w * 0.95, L * 0.3, w * 0.75, 0, 0);
    }
    function wing(x, sd, phi, L, w, al, edge) {
      x.save(); x.translate(1.0, sd * 1.1);
      if (sd < 0) { x.rotate(PI + phi); x.scale(1, -1); } else x.rotate(PI - phi);
      x.globalAlpha = al;
      wingShape(x, L, w); x.fillStyle = P.wing; x.fill();
      var gr = x.createLinearGradient(0, 0, L, 0);
      gr.addColorStop(0, "rgba(255,255,255,.28)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = gr; x.fill();
      x.strokeStyle = P.vein; x.lineWidth = 0.3; x.lineCap = "round";
      x.beginPath(); x.moveTo(L * 0.1, -w * 0.12); x.quadraticCurveTo(L * 0.5, -w * 0.4, L * 0.93, -w * 0.18);
      x.moveTo(L * 0.1, 0); x.quadraticCurveTo(L * 0.5, w * 0.04, L * 0.94, w * 0.04);
      x.moveTo(L * 0.1, w * 0.1); x.quadraticCurveTo(L * 0.5, w * 0.4, L * 0.85, w * 0.45);
      x.globalAlpha = al * 0.45; x.stroke();
      x.globalAlpha = al; x.lineWidth = 0.45; x.strokeStyle = P.vein;
      x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(L * 0.25, -w * 0.55, L * 0.7, -w * 0.62, L * 0.97, -w * 0.22); x.stroke();
      wingShape(x, L, w); x.lineWidth = 0.42; x.strokeStyle = edge; x.stroke();
      x.restore();
    }
    function buildBody() {
      var s = mk(22, 14), x = s.g;
      // abdomen with four bands, darker tip
      abdPath(x); x.fillStyle = rg(x, -3, -0.8, 6, P.abd); x.fill();
      if (P.rim) { x.strokeStyle = P.rim; x.lineWidth = 0.4; x.stroke(); }
      x.save(); abdPath(x); x.clip();
      x.fillStyle = P.band;
      [-1.9, -3.5, -5.1, -6.7].forEach(function (xk, i) {
        var bw = 1.15 + i * 0.1;
        x.beginPath(); x.moveTo(xk, -4); x.quadraticCurveTo(xk - 0.9, 0, xk, 4);
        x.lineTo(xk - bw, 4); x.quadraticCurveTo(xk - bw - 0.9, 0, xk - bw, -4); x.closePath(); x.fill();
      });
      x.beginPath(); x.moveTo(-7.6, -4); x.quadraticCurveTo(-8.4, 0, -7.6, 4); x.lineTo(-10, 4); x.lineTo(-10, -4); x.fill();
      var hl = x.createLinearGradient(0, -3.2, 0, 3.2);
      hl.addColorStop(0, "rgba(255,240,210,.22)"); hl.addColorStop(0.45, "rgba(255,240,210,0)"); hl.addColorStop(1, "rgba(0,0,0,.18)");
      x.fillStyle = hl; x.fillRect(-10, -4, 10, 8);
      x.restore();
      // thorax, with two faint stripes and the scutellum
      x.beginPath(); x.ellipse(1.7, 0, 3.1, 2.7, 0, 0, TAU); x.fillStyle = rg(x, 1.0, -0.9, 3.8, P.thorax); x.fill();
      if (P.rim) { x.strokeStyle = P.rim; x.lineWidth = 0.4; x.stroke(); }
      x.strokeStyle = "rgba(20,12,6,.32)"; x.lineWidth = 0.35; x.lineCap = "round";
      x.beginPath(); x.moveTo(-0.3, -0.95); x.lineTo(3.3, -0.95); x.moveTo(-0.3, 0.95); x.lineTo(3.3, 0.95); x.stroke();
      x.beginPath(); x.ellipse(-1.3, 0, 0.95, 1.2, 0, 0, TAU); x.fillStyle = "rgba(255,235,200,.22)"; x.fill();
      // head: face, two red eyes, ocelli, antennae
      x.beginPath(); x.ellipse(5.3, 0, 1.5, 2.3, 0, 0, TAU); x.fillStyle = P.face; x.fill();
      [-1, 1].forEach(function (sd) {
        x.beginPath(); x.ellipse(5.55, sd * 1.7, 1.35, 1.5, sd * 0.12, 0, TAU);
        x.fillStyle = rg(x, 5.9, sd * 1.35, 2, P.eye); x.fill();
        x.beginPath(); x.ellipse(5.95, sd * 1.25, 0.32, 0.22, 0, 0, TAU); x.fillStyle = "rgba(255,255,255,.6)"; x.fill();
        x.beginPath(); x.arc(7, sd * 0.55, 0.28, 0, TAU); x.fillStyle = "rgba(25,15,8,.8)"; x.fill();
      });
      x.fillStyle = "rgba(25,15,8,.7)";
      [[4.7, 0], [5.0, -0.5], [5.0, 0.5]].forEach(function (o) { x.beginPath(); x.arc(o[0], o[1], 0.17, 0, TAU); x.fill(); });
      // a few bristles on the abdomen tip
      x.strokeStyle = "rgba(20,12,6,.55)"; x.lineWidth = 0.18;
      x.beginPath(); [[-8.5, -0.6, -9.5, -1], [-8.6, 0.6, -9.5, 1], [-7.8, -2, -8.6, -2.8], [-7.8, 2, -8.6, 2.8]].forEach(function (b) { x.moveTo(b[0], b[1]); x.lineTo(b[2], b[3]); });
      x.stroke();
      return s;
    }
    function buildShadow(blur) {
      var s = mk(32, 24), x = s.g;
      x.shadowColor = P.shadow; x.shadowBlur = blur * SC; x.fillStyle = P.shadow;
      // draw the silhouette far off the canvas, so only the soft shadow lands on it
      var off = 400;
      x.save(); x.translate(-off, 0); x.shadowOffsetX = off * SC;
      abdPath(x); x.fill();
      x.beginPath(); x.ellipse(1.7, 0, 3.1, 2.7, 0, 0, TAU); x.ellipse(5.3, 0, 2.2, 2.3, 0, 0, TAU); x.fill();
      x.restore();
      return s;
    }
    function buildFruit() {
      var R = 8, s = mk(22, 22), x = s.g, i;
      function pent(r, k) { x.beginPath(); for (i = 0; i <= 40; i++) { var t = i / 40 * TAU, rr = r * (1 + k * Math.cos(5 * t)); x[i ? "lineTo" : "moveTo"](Math.cos(t) * rr, Math.sin(t) * rr); } x.closePath(); }
      pent(R, 0.045); x.fillStyle = "#E6C25A"; x.fill();
      x.strokeStyle = "rgba(120,86,28,.45)"; x.lineWidth = 0.4; x.stroke();
      pent(6.8, 0.055);
      var gr = x.createRadialGradient(-1.6, -2, 0.5, 0, 0, 7);
      gr.addColorStop(0, "#FDF2C8"); gr.addColorStop(0.6, "#F7E3A1"); gr.addColorStop(1, "#EBD083");
      x.fillStyle = gr; x.fill();
      x.strokeStyle = "rgba(201,164,69,.5)"; x.lineWidth = 0.35;
      x.beginPath(); for (i = 0; i < 3; i++) { x.moveTo(0, 0); x.lineTo(Math.cos(i * TAU / 3 + 0.5) * 4.2, Math.sin(i * TAU / 3 + 0.5) * 4.2); } x.stroke();
      x.fillStyle = "#6B4A2B";
      for (i = 0; i < 5; i++) {
        var a = i * TAU / 5 + 0.3;
        x.save(); x.translate(Math.cos(a) * 3, Math.sin(a) * 3); x.rotate(a + PI / 2);
        x.beginPath(); x.ellipse(0, 0, 0.9, 0.55, 0, 0, TAU); x.fill(); x.restore();
      }
      x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.7; x.lineCap = "round";
      x.beginPath(); x.arc(0, 0, 5.8, PI * 1.08, PI * 1.45); x.stroke();
      var sh = mk(26, 26), y = sh.g;
      y.shadowColor = P.shadow; y.shadowBlur = 2.2 * SC; y.fillStyle = P.shadow;
      y.save(); y.translate(-400, 0); y.shadowOffsetX = 400 * SC; y.beginPath(); y.arc(0, 0, 8, 0, TAU); y.fill(); y.restore();
      return { top: s, shadow: sh };
    }
    function buildSprites() {
      SC = Math.max(2, dpr * 1.5); WS = {};
      spr = { body: buildBody(), shN: buildShadow(1.1), shF: buildShadow(3.2), fruit: buildFruit() };
    }
    function wingSprite(kind, b) {
      var key = kind * 8 + b;
      if (WS[key]) return WS[key];
      var s = mk(34, 34), x = s.g, hue = (b * 45 + 30) % 360;
      var edge = "hsla(" + hue + ",55%," + P.light + "%,.34)";
      if (kind === 0) { wing(x, -1, 0.16, 10, 3.3, 1, edge); wing(x, 1, 0.16, 10, 3.3, 1, edge); }
      else {
        var a1 = kind === 1 ? 1.0 : 1.22, a2 = a1 + 0.3;
        [-1, 1].forEach(function (sd) {
          wing(x, sd, a2, 10.5, 3.2, 0.35, edge); wing(x, sd, a1, 10.5, 3.2, 0.7, edge);
        });
      }
      WS[key] = s;
      return s;
    }

    /* ---------------- text rectangles (page coordinates) ---------------- */
    function measure() {
      var sy = window.scrollY || window.pageYOffset || 0, out = [], r, i;
      function add(b, pad) { if (b.width > 1 && b.height > 1) out.push({ l: b.left - pad, t: b.top + sy - pad, r: b.right + pad, b: b.bottom + sy + pad }); }
      var els = document.querySelectorAll(SEL_TEXT);
      for (i = 0; i < els.length; i++) {
        if (!els[i].getClientRects().length) continue;
        r = document.createRange(); r.selectNodeContents(els[i]); add(r.getBoundingClientRect(), 8);
      }
      els = document.querySelectorAll(SEL_BOX);
      for (i = 0; i < els.length; i++) add(els[i].getBoundingClientRect(), 8);
      rects = out;
      if (staticHome) queueDraw();
    }
    function inText(x, y, pad) {
      var py = y + sY;
      for (var i = 0; i < rects.length; i++) {
        var q = rects[i];
        if (x > q.l - pad && x < q.r + pad && py > q.t - pad && py < q.b + pad) return true;
      }
      return false;
    }
    function inView(x, y, m) { return x > m && x < W - m && y > m && y < H - m; }
    function crowded(x, y, me) {
      for (var i = 0; i < flies.length; i++) {
        var o = flies[i];
        if (o !== me && o.alt < 0.5 && Math.abs(o.x - x) < 13 && Math.abs(o.y - y) < 13) return true;
      }
      return false;
    }
    function clearPt(x, y, me) { return inView(x, y, 12) && !inText(x, y, 5) && !crowded(x, y, me); }
    function randomClear(me, rf) {
      var f = rf || Math.random;
      for (var i = 0; i < 60; i++) {
        var x = 14 + f() * (W - 28), y = 14 + f() * (H - 28);
        if (clearPt(x, y, me)) return { x: x, y: y };
      }
      return null;
    }
    function nearestClear(x, y, me) {
      for (var r = 14; r <= 320; r += 14) {
        var o = Math.random() * TAU;
        for (var i = 0; i < 16; i++) {
          var a = o + i * TAU / 16, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
          if (clearPt(px, py, me)) return { x: px, y: py };
        }
      }
      return null;
    }

    /* ---------------- flies ---------------- */
    function mkFly() {
      return { x: 0, y: 0, a: rnd(0, TAU), alt: 0, st: PAUSE, t: rnd(0.3, 3), v: 0, ph: rnd(0, TAU), cv: 0,
        sc: rnd(0.93, 1.07), tl: 0, tr: 0, goal: null, fr: null, sl: -1, g0: 0, legs: 0, dist: 0, at: 0,
        op: 1, seek: null, jx: 0, jy: 0, ot: 0, vL: 0, hx: 0, hy: 0, hid: false };
    }
    function enterPause(f, t) {
      f.st = PAUSE; f.v = 0; f.goal = null; f.t = t || rnd(1, 4);
      f.g0 = Math.random() < 0.25 && f.t > 0.9 ? rnd(0.8, f.t) : 0;
      if (f.seek) { f.t = rnd(0.05, 0.4); f.g0 = 0; }
    }
    function startWalk(f) { f.st = WALK; f.t = rnd(0.4, 1.2); f.v = 30; f.cv = rnd(-0.9, 0.9); f.goal = null; }
    function planLeg(f, a0, last) {
      for (var i = 0; i < 10; i++) {
        var a = a0 + (i ? rnd(-1.6, 1.6) * (i > 4 ? 2 : 1) : 0), len = rnd(150, 500);
        var ex = f.x + Math.cos(a) * len, ey = f.y + Math.sin(a) * len;
        if (inView(ex, ey, 14) && (!last || clearPt(ex, ey, f))) { f.at = a; f.dist = last ? Math.max(40, len - 33) : len; return; }
      }
      var p = last ? randomClear(f) : null;
      if (p) { f.at = Math.atan2(p.y - f.y, p.x - f.x); f.dist = Math.max(40, Math.hypot(p.x - f.x, p.y - f.y) - 33); }
      else { f.at = Math.atan2(H / 2 - f.y, W / 2 - f.x); f.dist = 160; }
    }
    function takeoff(f, preT) {
      f.st = PRE; f.t = preT; f.v = 0; f.tl = angDiff(f.at, f.a); f.tr = f.tl / preT;
    }
    function startFlight(f, legs, a0, preT) {
      f.legs = legs; f.goal = null;
      planLeg(f, a0 === undefined ? rnd(0, TAU) : a0, legs === 1);
      takeoff(f, preT || rnd(0.12, 0.25));
    }
    function flyTo(f, goal, preT) {
      f.goal = goal; f.legs = 1;
      if (f.st === FLY || f.st === PRE) return;
      f.at = Math.atan2(goal.y - f.y, goal.x - f.x);
      takeoff(f, preT || rnd(0.08, 0.2));
    }
    function startle(f, ax, ay) {
      startFlight(f, Math.random() < 0.5 ? 2 : 1, Math.atan2(f.y - ay, f.x - ax) + rnd(-0.4, 0.4), 0.04);
    }
    function slotPos(fr, i) {
      var s = fr.slots[i], k = 0.7 + 0.3 * fr.k;
      return { x: fr.x + Math.cos(s.a) * s.r * k, y: fr.y + Math.sin(s.a) * s.r * k, a: s.fa };
    }
    function seekGoal(f) {
      var fr = f.fr, p = slotPos(fr, f.sl), d = Math.hypot(p.x - f.x, p.y - f.y);
      f.seek = null;
      if (d > 130 || f.st === FLY || f.st === PRE) flyTo(f, { x: p.x, y: p.y, fr: true });
      else { f.goal = { x: p.x, y: p.y, fr: true }; f.st = WALK; f.v = 55; f.t = 99; }
    }
    function decide(f) {
      if (f.seek) { seekGoal(f); return; }
      if (Math.random() < 0.1) startFlight(f, 1 + (Math.random() * 3 | 0), undefined, undefined);
      else startWalk(f);
    }
    function walkOut(f) {
      var p = nearestClear(f.x, f.y, f);
      f.ot = 0;
      if (!p) { startFlight(f, 1); return; }
      var d = Math.hypot(p.x - f.x, p.y - f.y), goal = { x: p.x, y: p.y, out: true };
      if (d > 170) flyTo(f, goal);
      else { f.goal = goal; f.st = WALK; f.v = 70; f.t = 99; }
    }
    function arrive(f) {
      var gl = f.goal;
      f.x = gl.x; f.y = gl.y; f.v = 0; f.goal = null;
      if (gl.fr && f.fr && !f.fr.dead) { f.st = FEED; f.alt = Math.min(f.alt, 0.5); }
      else enterPause(f, rnd(0.5, 2));
    }
    function releaseFeeders(fr) {
      fr.dead = true;
      flies.forEach(function (f) {
        if (f.fr !== fr) return;
        f.fr = null; f.sl = -1; f.seek = null;
        if (f.goal && f.goal.fr) f.goal = null;
        if (f.st === FEED || f.st === WALK) {
          if (Math.random() < 0.4) startFlight(f, 1); else enterPause(f, rnd(0.3, 1.5));
        } else if (f.st === PAUSE) f.t = Math.min(f.t, rnd(0.2, 1));
      });
    }

    function updateFly(f, dt, now) {
      var c, s, d, sp;
      if (f.tl) {
        d = f.tr * dt;
        if (Math.abs(d) >= Math.abs(f.tl)) { d = f.tl; f.tl = 0; } else f.tl -= d;
        f.a += d;
      }
      var altT = (f.st === FLY || f.st === PRE) ? 1 : 0;
      f.alt += Math.max(-1, Math.min(1, altT - f.alt)) * Math.min(1, dt * 7);
      if (Math.abs(altT - f.alt) < 0.01) f.alt = altT;
      f.jx = f.jy = 0;
      switch (f.st) {
        case PAUSE:
          f.t -= dt;
          if (f.g0 && f.t < f.g0 && f.t > f.g0 - 0.8) { f.jx = Math.sin(now * 0.055) * 0.55; f.jy = Math.cos(now * 0.047) * 0.55; }
          if (ptr.on && ptr.mouse && !f.seek && ptr.x > -900 && now - ptr.t < 5000) {
            var dx = ptr.x - f.x, dy = ptr.y - f.y, dd = dx * dx + dy * dy;
            if (dd < 240 * 240 && dd > 40 * 40 && Math.random() < dt * 0.9 && !inText(ptr.x, ptr.y - sY, 0)) startWalk(f);
          }
          if (f.t <= 0) decide(f);
          break;
        case WALK: walk(f, dt, now); break;
        case PRE:
          f.t -= dt;
          if (f.t <= 0) { f.a += f.tl; f.tl = 0; f.st = FLY; f.v = 0; }
          break;
        case FLY: fly(f, dt); break;
        case LAND:
          f.t -= dt;
          sp = f.vL * Math.max(0, f.t / 0.25) * Math.max(0, f.t / 0.25);
          f.x += Math.cos(f.a) * sp * dt; f.y += Math.sin(f.a) * sp * dt; f.v = sp;
          if (f.t <= 0) enterPause(f, rnd(1, 3));
          break;
        case FEED:
          if (!f.fr || f.fr.dead) { enterPause(f, 0.5); break; }
          var p = slotPos(f.fr, f.sl);
          f.x = p.x; f.y = p.y; f.a += angDiff(p.a, f.a) * Math.min(1, dt * 8);
          var bob = Math.max(0, Math.sin(now * 0.0063 + f.ph * 3)) * 0.55;
          f.jx = Math.cos(f.a) * bob; f.jy = Math.sin(f.a) * bob;
          break;
      }
      // over text and landed: walk to a clear spot after a short wait
      if ((f.st === PAUSE || (f.st === WALK && !f.goal)) && rects.length) {
        if (inText(f.x, f.y, 2)) { f.ot += dt; if (f.ot > 0.3) walkOut(f); } else f.ot = 0;
      }
      // fade a little while flying over text
      var tgt = (f.alt > 0.5 && inText(f.x, f.y, 0)) ? 0.55 : 1;
      f.op += (tgt - f.op) * Math.min(1, dt * 8);
    }
    function walk(f, dt, now) {
      var gl = f.goal, c, s, nx, ny, sp = f.v;
      f.ph += dt * TAU * 5 * (sp / 30);
      if (gl) {
        var dx = gl.x - f.x, dy = gl.y - f.y, dist = Math.hypot(dx, dy);
        if (dist < 1.5 + sp * dt) { arrive(f); return; }
        f.a += Math.max(-4 * dt, Math.min(4 * dt, angDiff(Math.atan2(dy, dx), f.a)));
      } else {
        f.t -= dt;
        var steer = false;
        if (ptr.on && ptr.mouse && !f.seek && now - ptr.t < 5000) {
          var px = ptr.x - f.x, py = ptr.y - f.y, pd = Math.hypot(px, py);
          if (pd < 240 && !inText(ptr.x, ptr.y - sY, 0)) {
            if (pd < 28) { enterPause(f, rnd(1, 2.5)); return; }
            f.a += Math.max(-1.05 * dt, Math.min(1.05 * dt, angDiff(Math.atan2(py, px), f.a))); steer = true;
          }
        }
        if (!steer) f.a += f.cv * dt;
        if (f.t <= 0) { enterPause(f); return; }
      }
      c = Math.cos(f.a); s = Math.sin(f.a);
      nx = f.x + c * sp * dt; ny = f.y + s * sp * dt;
      if (!gl && (!inView(nx, ny, 8) || (inText(nx, ny, 2) && !inText(f.x, f.y, 2)))) {
        f.a += PI * rnd(0.6, 1.4); enterPause(f, rnd(0.4, 1.4)); return;
      }
      f.x = nx; f.y = ny;
    }
    function fly(f, dt) {
      var gl = f.goal;
      f.v += (400 - f.v) * Math.min(1, dt * 14);
      if (gl) {
        var dx = gl.x - f.x, dy = gl.y - f.y, rem = Math.hypot(dx, dy);
        f.a += Math.max(-12 * dt, Math.min(12 * dt, angDiff(Math.atan2(dy, dx), f.a)));
        var sp = Math.min(f.v, 30 + rem * 3.9);
        if (rem <= Math.max(1.5, sp * dt)) { arrive(f); return; }
        f.x += Math.cos(f.a) * sp * dt; f.y += Math.sin(f.a) * sp * dt;
        return;
      }
      var step = f.v * dt;
      f.x += Math.cos(f.a) * step; f.y += Math.sin(f.a) * step; f.dist -= step;
      if (f.dist > 0) return;
      if (f.seek && f.fr && !f.fr.dead) { seekGoal(f); return; }
      if (f.legs > 1) {
        f.legs--;
        var dlt = rnd(0.52, 1.57) * (Math.random() < 0.5 ? -1 : 1);
        planLeg(f, f.a + dlt, f.legs === 1);
        f.tl = angDiff(f.at, f.a); f.tr = f.tl / 0.05;
      } else { f.st = LAND; f.t = 0.25; f.vL = f.v; }
    }

    function dropFruit(x, y) {
      var fr = { x: x, y: y, age: 0, dead: false, k: 1, rot: rnd(0, TAU), occ: [], al: 0, slots: huddle() }, i;
      fruits.push(fr);
      if (fruits.length > 3) releaseFeeders(fruits.shift());
      if (reduced) { staticFruit(fr); return; }
      var near = [];
      flies.forEach(function (f) {
        var d = Math.hypot(f.x - x, f.y - y);
        if (d < 40 && (f.st === PAUSE || f.st === WALK)) { startle(f, x, y); f.legs = 1; }
        if (d < 400 && f.st !== FEED && !(f.goal && f.goal.fr)) near.push({ f: f, d: d });
      });
      near.sort(function (a, b) { return a.d - b.d; });
      for (i = 0; i < near.length; i++) {
        var f = near[i].f, best = -1, bd = 1e9, ang = Math.atan2(f.y - y, f.x - x);
        for (var j = 0; j < fr.slots.length; j++) {
          if (fr.occ[j]) continue;
          var dd = Math.abs(angDiff(fr.slots[j].a, ang)) + (fr.slots[j].r < 6 ? 0.6 : 0);
          if (dd < bd) { bd = dd; best = j; }
        }
        if (best < 0) break;
        fr.occ[best] = f; f.fr = fr; f.sl = best; f.seek = true;
        if (f.st === PAUSE) f.t = Math.min(f.t, rnd(0.05, 0.7));
        else if (f.st === WALK) { f.goal = null; f.t = Math.min(f.t, 0.15); }
      }
    }

    /* ---------------- drawing ---------------- */
    function drawLegs(f, now) {
      var walking = f.st === WALK, flying = f.alt > 0.3, groom = f.st === PAUSE && f.g0 && f.t < f.g0 && f.t > f.g0 - 0.8;
      g.beginPath();
      for (var i = 0; i < 3; i++) {
        var L = LEGS[i];
        for (var sd = -1; sd <= 1; sd += 2) {
          var ax = L[0], ay = sd * L[1], fx = L[2], fy = sd * L[3], kx, ky, sw = 0;
          if (flying) { fx = ax - 1.4; fy = sd * (L[1] + 1.3); kx = ax - 0.5; ky = sd * (L[1] + 1.1); }
          else {
            if (groom && i === 0) { fx = 5.7; fy = sd * (1.7 + Math.sin(now * 0.045 + (sd > 0 ? 1.5 : 0)) * 0.7); }
            else if (walking) {
              var arg = f.ph + (((i + (sd > 0 ? 1 : 0)) & 1) ? PI : 0);
              fx += Math.sin(arg) * (i ? 1.5 : 1.9); sw = Math.max(0, Math.cos(arg));
            }
            kx = (ax + fx) / 2 + (i === 2 ? -0.8 : i === 0 ? 0.6 : 0.2); ky = (ay + fy) / 2 + sd * (1.5 + sw * 1.1);
          }
          g.moveTo(ax, ay); g.lineTo(kx, ky); g.lineTo(fx, fy);
        }
      }
      g.strokeStyle = P.leg; g.lineWidth = 0.55; g.lineCap = "round"; g.lineJoin = "round"; g.stroke();
    }
    function drawShadow(f) {
      if (f.hid) return;
      var al = f.alt, a = f.op * (P.sh0 + (P.sh1 - P.sh0) * al), k = K * f.sc * (1 + 0.1 * al);
      var c = Math.cos(f.a), s = Math.sin(f.a), sx = f.x + 1.0 + al * 10, sy = f.y + 1.5 + al * 15;
      g.setTransform(c * k * dpr, s * k * dpr, -s * k * dpr, c * k * dpr, sx * dpr, sy * dpr);
      if (al < 1) { g.globalAlpha = a * (1 - al); g.drawImage(spr.shN.c, -16, -12, 32, 24); }
      if (al > 0) { g.globalAlpha = a * al; g.drawImage(spr.shF.c, -16, -12, 32, 24); }
    }
    function drawFly(f, now) {
      if (f.hid) return;
      var k = K * f.sc * (1 + 0.3 * f.alt), c = Math.cos(f.a), s = Math.sin(f.a);
      g.setTransform(c * k * dpr, s * k * dpr, -s * k * dpr, c * k * dpr, (f.x + f.jx) * dpr, (f.y + f.jy) * dpr);
      g.globalAlpha = f.op;
      drawLegs(f, now);
      g.drawImage(spr.body.c, -11, -7, 22, 14);
      var b = Math.floor(((f.a % TAU + TAU) % TAU) / TAU * 8) & 7;
      var kind = (f.alt > 0.35 || f.st === FLY) ? 1 + ((now * 0.06 | 0) & 1) : 0;
      g.drawImage(wingSprite(kind, b).c, -17, -17, 34, 34);
    }
    function fruitState(fr) {
      var du = Math.min(1, fr.age / 0.22), alt = (1 - du) * (1 - du);
      return { alt: reduced ? 0 : alt, sc: (1 + 0.35 * alt) * fr.k };
    }
    function drawFruitShadow(fr) {
      var st = fruitState(fr), k = fr.k;
      g.setTransform(dpr, 0, 0, dpr, (fr.x + 1.2 + st.alt * 10) * dpr, (fr.y + 2 + st.alt * 15) * dpr);
      g.globalAlpha = fr.al * (P.sh0 * 0.8 - st.alt * 0.12);
      g.scale(st.sc, st.sc); g.drawImage(spr.fruit.shadow.c, -13, -13, 26, 26);
    }
    function drawFruit(fr) {
      var st = fruitState(fr);
      g.setTransform(dpr, 0, 0, dpr, (fr.x + 0.3) * dpr, (fr.y + 1.3 * st.sc) * dpr);
      g.globalAlpha = fr.al; g.scale(st.sc, st.sc);
      g.beginPath(); g.arc(0, 0, 8, 0, TAU); g.fillStyle = "#C9A445"; g.fill();
      g.setTransform(Math.cos(fr.rot) * st.sc * dpr, Math.sin(fr.rot) * st.sc * dpr, -Math.sin(fr.rot) * st.sc * dpr, Math.cos(fr.rot) * st.sc * dpr, fr.x * dpr, (fr.y - 0.2) * dpr);
      g.drawImage(spr.fruit.top.c, -11, -11, 22, 22);
    }
    function draw(now) {
      var i, f;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      for (i = 0; i < fruits.length; i++) drawFruitShadow(fruits[i]);
      for (i = 0; i < flies.length; i++) drawShadow(flies[i]);
      for (i = 0; i < fruits.length; i++) drawFruit(fruits[i]);
      for (var pass = 0; pass < 2; pass++) for (i = 0; i < flies.length; i++) { f = flies[i]; if ((f.alt >= 0.4) === !!pass) drawFly(f, now); }
      g.globalAlpha = 1;
    }

    /* ---------------- the loop (motion) ---------------- */
    function anyFlying() { for (var i = 0; i < flies.length; i++) if (flies[i].alt > 0.05) return true; return false; }
    function tick(now) {
      raf = 0;
      if (dead || !vis) return;
      var minDt = phone ? 30 : 15.5;
      if (now - lastDraw < minDt) { raf = requestAnimationFrame(tick); return; }
      var dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now; lastDraw = now;
      sY = window.scrollY || window.pageYOffset || 0;
      var i;
      for (i = fruits.length - 1; i >= 0; i--) {
        var fr = fruits[i];
        fr.age += dt; fr.k = 1 - 0.5 * Math.min(1, fr.age / 8); fr.al = Math.min(1, fr.age / 0.08) * Math.min(1, (8.6 - fr.age) / 0.6);
        if (fr.age > 8.6) { releaseFeeders(fr); fruits.splice(i, 1); }
      }
      for (i = 0; i < flies.length; i++) updateFly(flies[i], dt, now);
      draw(now);
      if (anyFlying() || now - ptr.t < 2000 || fruits.length > 0) raf = requestAnimationFrame(tick);
      else idleT = later(function () { idleT = 0; if (!raf && vis) raf = requestAnimationFrame(tick); }, 50);   // idle: about 20fps
    }
    function kick() {
      if (idleT) { clearTimeout(idleT); idleT = 0; }
      if (!raf && !dead && vis && !reduced) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }

    /* ---------------- reduced motion: a still scene ---------------- */
    function placeStatic() {
      var n = phone ? 6 : 12, i, f, margin = (W - 1040) / 2;
      rng = mulberry(11);
      flies = [];
      for (i = 0; i < n; i++) {
        f = mkFly(); f.alt = 0; f.op = 1;
        var p = null;
        if (!phone && margin >= 44) {
          for (var t = 0; t < 30 && !p; t++) {
            var x = (i & 1) ? W - 14 - rng() * (margin - 30) : 14 + rng() * (margin - 30), y = 24 + rng() * (H - 48);
            if (!crowded(x, y, f)) p = { x: x, y: y };
          }
        } else p = randomClear(f, rng);
        if (!p) p = { x: -50, y: -50 };
        f.x = f.hx = p.x; f.y = f.hy = p.y; f.a = rng() * TAU; f.sc = 0.93 + rng() * 0.14;
        flies.push(f);
        // all flies are landed and still; crowded() needs them in the list
      }
    }
    function staticFruit(fr) {
      fr.age = 8; fr.k = 1; fr.al = 1;
      fruits.slice(0, -1).forEach(function (o) { o.dead = true; });
      fruits = [fr];
      flies.forEach(function (f) { f.x = f.hx; f.y = f.hy; });
      var order = flies.slice().sort(function (a, b) { return Math.hypot(a.x - fr.x, a.y - fr.y) - Math.hypot(b.x - fr.x, b.y - fr.y); });
      for (var i = 0; i < Math.min(fr.slots.length, 6, order.length); i++) {
        var p = slotPos(fr, i), f = order[i];
        f.x = p.x; f.y = p.y; f.a = p.a; f.hid = false;
      }
      queueDraw();
    }
    function queueDraw() {
      if (drawQueued || dead) return;
      drawQueued = true;
      requestAnimationFrame(function () { drawQueued = false; if (!dead) { sY = window.scrollY || 0; staticDraw(); } });
    }
    function staticDraw() {
      flies.forEach(function (f) { f.hid = inText(f.x, f.y, 4) && !(f.fr); });
      draw(performance.now());
      clearTimeout(relocT);
      relocT = later(function () {
        var moved = false;
        flies.forEach(function (f) {
          if (f.hid) { var p = randomClear(f); if (p) { f.x = f.hx = p.x; f.y = f.hy = p.y; f.hid = false; moved = true; } }
        });
        if (moved) queueDraw();
      }, 180);
    }

    /* ---------------- events ---------------- */
    function resize() {
      W = slot.clientWidth || innerWidth; H = slot.clientHeight || innerHeight;
      var nd = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(W * nd); cv.height = Math.round(H * nd);
      if (nd !== dpr || !spr) { dpr = nd; buildSprites(); }
      dpr = nd;
      for (var i = 0; i < flies.length; i++) {
        var f = flies[i];
        f.x = Math.max(10, Math.min(W - 10, f.x)); f.y = Math.max(10, Math.min(H - 10, f.y));
      }
      measure();
      if (reduced) { if (!fruits.length) placeStatic(); queueDraw(); }
    }
    function onMove(e) {
      var now = performance.now(), dt = now - ptr.lt;
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.on = true; ptr.mouse = e.pointerType === "mouse"; ptr.t = now;
      if (!ptr.mouse || reduced) return;
      if (dt >= 8) {
        var sp = Math.hypot(ptr.x - ptr.lx, ptr.y - ptr.ly) / dt * 1000;
        ptr.lx = ptr.x; ptr.ly = ptr.y; ptr.lt = now;
        if (sp > 1500) {
          for (var i = 0; i < flies.length; i++) {
            var f = flies[i];
            if ((f.st === PAUSE || f.st === WALK) && !f.fr && Math.hypot(f.x - ptr.x, f.y - ptr.y) < 140) { f.seek = null; startle(f, ptr.x, ptr.y); }
          }
          kick();
        }
      }
      kick();
    }
    function onClick(e) {
      var t = e.target;
      if (t && t.closest && t.closest("a,button,select,input,textarea,label,summary,video,iframe")) return;
      if (e.button) return;
      sY = window.scrollY || 0;
      dropFruit(e.clientX, e.clientY);
      kick();
    }

    /* ---------------- go ---------------- */
    var subs = [];
    [["FlyBrain", "Drosophila melanogaster, 140,000 neurons"], ["Self-driving cars", "Genetic algorithm, small neural networks"], ["Dub Party", "Voice dubbing, best with headphones"]].forEach(function (d) {
      Array.prototype.forEach.call(document.querySelectorAll(".row h3"), function (h) {
        if (h.textContent.trim().indexOf(d[0]) !== 0) return;
        var el = document.createElement("p"); el.className = "swarm-sub"; el.textContent = d[1];
        h.parentNode.insertBefore(el, h.nextSibling); subs.push(el);
      });
    });
    resize();
    if (!reduced) {
      var i, f, cap = phone ? 10 : 24;
      for (i = 0; i < 4; i++) {
        f = mkFly();
        var p = randomClear(f) || { x: rnd(20, W - 20), y: rnd(20, H - 20) };
        f.x = p.x; f.y = p.y;
        flies.push(f);
      }
      startFlight(flies[0], 1 + (Math.random() * 3 | 0));
      later(function () { if (!dead && W) { if (phone) { var hb = document.querySelector(".hint"); dropFruit(W * 0.72, hb ? hb.getBoundingClientRect().bottom + 70 - cv.getBoundingClientRect().top : H * 0.36); } else dropFruit(W * 0.68, H * 0.36); } }, 600);   // an opening scene: fruit, and flies come to feed
      // the rest come in one at a time from a screen edge, landing near flies that are already down
      var arrive1 = function () {
        if (flies.length >= cap) return;
        if (vis && W) {
          var fl = mkFly(), best = null, bs = 1e9, e = Math.random() * 4 | 0, c;
          for (var t = 0; t < 6; t++) {
            c = randomClear(fl); if (!c) continue;
            var nn = 1e9;
            flies.forEach(function (o) { nn = Math.min(nn, Math.hypot(o.x - c.x, o.y - c.y)); });
            var sc = nn + 0.25 * Math.hypot(c.x - W / 2, c.y - H * 0.4);
            if (sc < bs) { bs = sc; best = c; }
          }
          if (best) {
            fl.x = e < 2 ? (e ? W + 24 : -24) : rnd(0, W); fl.y = e < 2 ? rnd(0, H) : (e === 2 ? -24 : H + 24);
            fl.a = Math.atan2(best.y - fl.y, best.x - fl.x); fl.alt = 1; fl.st = FLY; fl.goal = { x: best.x, y: best.y }; fl.legs = 1;
            flies.push(fl); kick();
          }
        }
        later(arrive1, rnd(600, 1500));
      };
      later(arrive1, 900);
      cv.style.opacity = "0";
      requestAnimationFrame(function () { cv.style.opacity = "1"; });
    } else {
      staticHome = true; cv.style.transition = "none";
    }
    window.addEventListener("resize", resize, { signal: sig, passive: true });
    window.addEventListener("pointermove", onMove, { signal: sig, passive: true });
    document.addEventListener("mouseout", function (e) { if (!e.relatedTarget) ptr.on = false; }, { signal: sig });
    window.addEventListener("click", onClick, { signal: sig });
    window.addEventListener("scroll", function () { if (reduced) queueDraw(); }, { signal: sig, passive: true });
    document.addEventListener("visibilitychange", function () {
      vis = !document.hidden;
      if (vis) { if (reduced) queueDraw(); else kick(); }
      else { if (raf) cancelAnimationFrame(raf); raf = 0; if (idleT) clearTimeout(idleT); idleT = 0; }
    }, { signal: sig });
    if (dmq) dmq.addEventListener("change", function () {
      P = PALS[dmq.matches ? "dark" : "light"]; buildSprites(); if (reduced) queueDraw();
    }, { signal: sig });
    if (window.ResizeObserver) { ro = new ResizeObserver(function () { if (!dead) measure(); }); ro.observe(document.body); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!dead) measure(); });
    window.addEventListener("load", measure, { signal: sig });

    ctx.hint(coarse ? "Tap to drop some fruit." : "Click to drop some fruit. Wave fast to shoo the flies.");
    ctx.ready();
    if (reduced) queueDraw(); else kick();

    cleanup = function () {
      dead = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      timers.forEach(clearTimeout); timers.length = 0;
      if (ro) ro.disconnect();
      subs.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      ro = null; flies = []; fruits = []; spr = null; WS = {};
      if (cv.parentNode) cv.parentNode.removeChild(cv);
    };
  }

  var cleanup = null;
  Fx.register("swarm", {
    start: start,
    stop: function () { if (cleanup) { cleanup(); cleanup = null; } }
  });
})();
