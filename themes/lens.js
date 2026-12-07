/* themes/lens.js: the Lens theme's effect. Canvas 2D, no library.
 *
 * A dark room, a microscope lamp, and a fruit-fly brain stained Brainbow style
 * (each cell its own dye) hiding under the page. The pointer is the lamp. When it
 * rests over a part of the brain it names it. The lamp sweeps once on load, and a
 * click floods the whole brain with light.
 *
 * The brain is drawn once to a canvas (seeded, so it is the same every visit) in
 * a few frames. Moving the lamp only changes three CSS variables that drive a
 * radial mask on that canvas; the rAF loop sleeps when the lamp has settled.
 * The brain is drawn in code from the layout of a real fly brain; it is not data.
 *
 * Desktop: the canvas is fixed behind the page (#page-fx), right of the text.
 * Phone: the brain sits in the hero (#hero-fx). Touch: tap or drag the lamp, tap
 * twice to light it all, and the lamp sweeps by itself now and then.
 * Reduced motion: no sweep, no glide, no growth; the brain is softly lit.
 *
 * Remove this theme: delete this file, its line in theme.js, its <option> and font
 * in index.html, and its block at the end of style.css.
 */
(function () {
  "use strict";

  var PI = Math.PI, TAU = PI * 2;
  // [r, g, b, weight]: the six dyes
  var DYES = [[79, 224, 255, .22], [255, 79, 216, .22], [255, 228, 92, .18], [255, 159, 67, .14], [166, 255, 92, .12], [156, 140, 255, .12]];
  // Parts of the brain the lamp can name. u, v in brain units (see build), mirrored left and right.
  var REGIONS = [
    { n: "Optic lobe", t: "what it sees.", u: .62, v: 0, rx: .27, ry: .36 },
    { n: "Mushroom body", t: "learning and memory.", u: .185, v: -.27, rx: .09, ry: .08 },
    { n: "Mushroom body", t: "learning and memory.", u: .125, v: -.12, rx: .06, ry: .2 },
    { n: "Mushroom body", t: "learning and memory.", u: .06, v: .055, rx: .1, ry: .045 },
    { n: "Antennal lobe", t: "smell.", u: .09, v: .3, rx: .075, ry: .075 },
    { n: "Lateral horn", t: "instinct about smells.", u: .28, v: -.12, rx: .06, ry: .07 },
    { n: "Central complex", t: "steering.", u: 0, v: .03, rx: .13, ry: .17 }
  ];

  function mulberry(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function el(tag, cls) { var e = document.createElement(tag); e.className = cls; return e; }
  function easeIO(p) { return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; }
  function easeO(p) { return 1 - Math.pow(1 - p, 3); }
  function bez(a, b, c, d, t) {
    var m = 1 - t, w0 = m * m * m, w1 = 3 * m * m * t, w2 = 3 * m * t * t, w3 = t * t * t;
    return [w0 * a[0] + w1 * b[0] + w2 * c[0] + w3 * d[0], w0 * a[1] + w1 * b[1] + w2 * c[1] + w3 * d[1]];
  }

  function start(ctx) {
    var sig = ctx.signal, reduced = ctx.reduced, dead = false, raf = 0, vis = !document.hidden, onscr = true;
    var phoneMQ = matchMedia("(max-width: 640px)");
    var coarse = matchMedia("(pointer: coarse)").matches;
    var wrap = el("div", "lens-wrap"), cv = el("canvas", "lens-canvas"), glow = el("div", "lens-glow"), veil = el("div", "lens-veil"), veil2 = el("div", "lens-veil2"), pt = el("i", "lens-pt");
    var label = el("div", "lens-label"), lb = el("b", ""), lt = el("span", ""), credit = el("p", "lens-credit");
    label.appendChild(pt); label.appendChild(lb); label.appendChild(lt);
    credit.textContent = "Fly brain drawn in code, not real data.";
    wrap.appendChild(cv); wrap.appendChild(glow); wrap.appendChild(veil); wrap.appendChild(veil2);
    var g = cv.getContext("2d");
    if (!g) throw new Error("Canvas 2D is not available");

    var phone = false, W = 0, H = 0, Wb = 0, Hb = 0, cx0 = 0, cy0 = 0, dpr = 1;
    var builtW = 0, jobs = [], ji = 0, drawing = false, swept = false;
    var x = 0, y = 0, tx = 0, ty = 0, r = 0, base = 190, last = 0, lastMove = -1e9, speed = 0, lastEv = 0;
    var sweep = null, flood = null, curReg = null, lw = 0, lh = 0, lastTap = null, lastType = "mouse", pointerSeen = false;
    var resT = 0, autoT = 0, floodT = 0, io = null, scT = 0, regIdx = 0, firstH2 = null, heroCopy = document.querySelector(".hero-copy");

    /* ---------- Layout ---------- */
    function layout() {
      phone = phoneMQ.matches;
      var slot = phone ? ctx.heroSlot : ctx.pageSlot, lslot = phone ? wrap : ctx.hud;
      if (!slot) return;
      if (wrap.parentNode !== slot) slot.appendChild(wrap);
      if (label.parentNode !== lslot) lslot.appendChild(label);
      if (credit.parentNode !== lslot) lslot.appendChild(credit);
      W = slot.clientWidth || innerWidth; H = phone ? (slot.clientHeight || 260) : innerHeight;
      if (phone) { Wb = W; cx0 = 0; cy0 = (H - Wb / 2) / 2; }
      else { Wb = Math.min(.64 * W, 1000); cx0 = .64 * W - Wb / 2; cy0 = .30 * H - Wb / 4; }
      Hb = Wb / 2;
      cv.style.left = cx0 + "px"; cv.style.top = cy0 + "px";
      cv.style.width = Wb + "px"; cv.style.height = Hb + "px";
      glow.style.left = cx0 + "px"; glow.style.top = cy0 + "px"; glow.style.width = Wb + "px"; glow.style.height = Hb + "px";
      glow.style.setProperty("--ox", cx0 + "px"); glow.style.setProperty("--oy", cy0 + "px");
      cv.style.setProperty("--ox", cx0 + "px"); cv.style.setProperty("--oy", cy0 + "px");
      base = phone ? Math.max(70, Wb * .24) : Math.max(120, Math.min(190, Wb * .19));
      var d = Math.min(window.devicePixelRatio || 1, 1.5);
      if (Math.abs(Wb - builtW) > 2 || d !== dpr) { dpr = d; rebuild(); }
      if (!sweep && !pointerSeen && !swept && !drawing) { tx = x; ty = y; }
      if (reduced && !pointerSeen) { tx = x = cx0 + Wb * .5; ty = y = cy0 + Hb * .5; }
      kick();
    }

    /* ---------- The brain: build a list of small drawing jobs ---------- */
    function rebuild() {
      builtW = Wb;
      cv.classList.remove("on");
      cv.width = Math.round(Wb * dpr); cv.height = Math.round(Hb * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.globalCompositeOperation = "lighter";
      g.lineCap = "round";
      jobs = build(Wb, Hb); ji = 0; drawing = true;
    }

    function build(Wb, Hb) {
      var S = Wb / 2, OX = S, OY = Hb / 2, sc = Math.max(.5, S / 500), rand = mulberry(20241207), J = [];
      function P(u, v) { return [OX + u * S, OY + v * S]; }
      function pick() { var q = rand(), i = 0, a = DYES[0][3]; while (q > a && i < 5) a += DYES[++i][3]; return DYES[i]; }
      function pickFrom(pal) { return DYES[pal[rand() * pal.length | 0]]; }
      // Patches: runs of neighbours share a dye, drawn from a small palette (2 or 3 dyes) per region.
      function clonal(pal, lo, hi) {
        var left = 0, d; lo = lo || 2; hi = hi || 6;
        return function () { if (left <= 0) { left = lo + (rand() * hi | 0); d = pal ? pickFrom(pal) : pick(); } left--; return d; };
      }
      var OPT = [0, 5, 4], CEN = [1, 2, 3], SMELL = [4, 0, 2];
      function duo(a, b) { return function (f) { return (f / 6 | 0) % 3 === 2 ? b : a; }; }
      var A = Math.min(1, .45 + sc * .55), WS = Math.max(.65, Math.min(1, sc * 1.3));
      function col(d, a) { return "rgba(" + d[0] + "," + d[1] + "," + d[2] + "," + (a * A).toFixed(3) + ")"; }
      function seg(d, a, w, p, q) { g.strokeStyle = col(d, a); g.lineWidth = w * WS; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); }
      function curve(d, a, w, p0, p1, p2, p3) { g.strokeStyle = col(d, a); g.lineWidth = w * WS; g.beginPath(); g.moveTo(p0[0], p0[1]); g.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]); g.stroke(); }
      function dot(d, a, rad, p) { g.fillStyle = col(d, a); g.beginPath(); g.arc(p[0], p[1], rad, 0, TAU); g.fill(); }
      function ring(d, a, w, p, rad) { g.strokeStyle = col(d, a); g.lineWidth = w; g.beginPath(); g.arc(p[0], p[1], rad, 0, TAU); g.stroke(); }
      // A bundle of fibres following one bezier, side by side.
      function bundle(a, b, c, e, n, spread, alpha, w, dyeFn) {
        for (var f = 0; f < n; f++) {
          var off = n > 1 ? (f / (n - 1) - .5) * 2 * spread * S : 0, d = dyeFn(f);
          g.strokeStyle = col(d, alpha * (.8 + rand() * .4)); g.lineWidth = w; g.beginPath();
          for (var i = 0; i <= 16; i++) {
            var t = i / 16, p = bez(a, b, c, e, t), q = bez(a, b, c, e, Math.min(1, t + .02)), o = bez(a, b, c, e, Math.max(0, t - .02));
            var dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
            var wob = Math.sin(t * 5 + f) * .004 * S;
            var px = p[0] - dy / l * (off + wob), py = p[1] + dx / l * (off + wob);
            if (i) g.lineTo(px, py); else g.moveTo(px, py);
          }
          g.stroke();
        }
      }

      /* Optic lobes: nested crescents around Co = (+-0.5, 0), faces outward. */
      var OLX = .47, OLY = .42;
      function OL(sg, k, th) { return P(sg * (.34 + Math.cos(th) * k * OLX), Math.sin(th) * k * OLY); }
      function ringFill(sg, k0, k1, th, fill) {
        g.fillStyle = fill; g.beginPath();
        var i, n = 36;
        for (i = 0; i <= n; i++) { var p = OL(sg, k1, -th + 2 * th * i / n); if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
        for (i = n; i >= 0; i--) { var q = OL(sg, k0, -th + 2 * th * i / n); g.lineTo(q[0], q[1]); }
        g.closePath(); g.fill();
      }
      // Tissue first: soft neuropil so the brain reads as a shape, not as loose lines.
      J.push(function () {
        [-1, 1].forEach(function (sg) {
          ringFill(sg, .965, 1, 1.08, "rgba(120,150,255,.10)");
          ringFill(sg, .55, .9, 1.15, "rgba(100,130,255,.1)");
          ringFill(sg, .35, .52, .98, "rgba(110,120,255,.075)");
          ringFill(sg, .2, .34, .75, "rgba(140,110,255,.09)");
        });
        var c = P(0, 0), gr = g.createRadialGradient(c[0], c[1], 0, c[0], c[1], .42 * S);
        gr.addColorStop(0, "rgba(100,130,255,.07)"); gr.addColorStop(1, "rgba(100,130,255,.025)");
        g.fillStyle = gr; g.beginPath(); g.ellipse(c[0], c[1], .40 * S, .36 * S, 0, 0, TAU); g.fill();
        g.strokeStyle = "rgba(150,175,255,.16)"; g.lineWidth = 1; g.beginPath(); g.ellipse(c[0], c[1], .395 * S, .355 * S, 0, 0, TAU); g.stroke();
      });

      [-1, 1].forEach(function (sg) {
        var TM = 1.1, n, i, c;
        // Medulla: radial columns, three layer ticks each.
        n = 260; c = clonal(OPT, 9, 18);
        for (var k0 = 0; k0 < n; k0 += 44) (function (a0) {
          J.push(function () {
            for (var i = a0; i < Math.min(n, a0 + 44); i++) {
              var th = -TM + 2 * TM * (i + rand() * .6) / n + (rand() - .5) * .012, d = c(), j = (rand() - .5) * .03;
              seg(d, .62, .9, OL(sg, .55, th), OL(sg, .9, th + j));
              [.64, .72, .8].forEach(function (kk) { seg(d, .18, .9, OL(sg, kk, th - .009), OL(sg, kk, th + .009)); });
            }
          });
        })(k0);
        // Lamina cartridges and the fibres that cross over to the medulla.
        J.push(function () {
          var c2 = clonal(OPT, 8, 14), i, th, d;
          for (i = 0; i < 170; i++) { th = -1.02 + 2.04 * (i + rand() * .5) / 170; d = c2(); seg(d, .6, 1, OL(sg, .965, th), OL(sg, 1, th)); }
          for (i = 0; i < 80; i++) {
            th = -1 + 2 * i / 79; d = c2(); var th2 = th * .88 + .08 * Math.sin(th * 11);
            curve(d, .34, .8, OL(sg, .965, th), OL(sg, .93, th), OL(sg, .9, th2), OL(sg, .87, th2));
          }
        });
        // Lobula, lobula plate, and the links between the layers.
        J.push(function () {
          var c3 = clonal(OPT, 8, 14), i, th, d;
          for (i = 0; i < 90; i++) {
            th = -.95 + 1.9 * (i + rand() * .6) / 90; d = c3();
            seg(d, .62, .9, OL(sg, .36, th), OL(sg, .52, th + (rand() - .5) * .04));
            [.41, .47].forEach(function (kk) { seg(d, .4, .9, OL(sg, kk, th - .012), OL(sg, kk, th + .012)); });
          }
          for (i = 0; i < 46; i++) {
            th = -.7 + 1.4 * (i + rand() * .5) / 46; d = c3();
            seg(d, .7, 1.3, OL(sg, .22, th), OL(sg, .33, th));
          }
          for (i = 0; i < 56; i++) {
            th = -.9 + 1.8 * i / 55; d = c3();
            curve(d, .3, .8, OL(sg, .55, th), OL(sg, .54, th), OL(sg, .53, th * .93 + .05 * Math.sin(th * 9)), OL(sg, .52, th * .93 + .05 * Math.sin(th * 9)));
          }
        });
        // Tracts from the lobula plate in to the central brain.
        J.push(function () {
          var c4 = clonal(OPT, 2, 3), tg = [[.28, -.12], [.22, .02], [.06, .08], [.2, -.24], [.12, .18]], i, d, t, th;
          for (i = 0; i < 40; i++) {
            if (i % 8 === 0) { d = c4(); t = tg[rand() * tg.length | 0]; }
            th = (rand() - .5) * 1.2; var a = OL(sg, .22 + rand() * .12, th), b = P(sg * t[0] + (rand() - .5) * .03, t[1] + (rand() - .5) * .08);
            curve(d, .45, .9, a, [a[0] - sg * .1 * S, a[1] + (b[1] - a[1]) * .2], [b[0] + sg * .08 * S, b[1] - (b[1] - a[1]) * .1], b);
          }
        });
        // Cell bodies on the outer rind of the lobe.
        J.push(function () {
          var c5 = clonal(OPT, 8, 14), i, d;
          for (i = 0; i < 110; i++) { d = c5(); dot(d, .9, Math.max(1, 1.5 * sc), OL(sg, 1.035 + rand() * .02, -1.05 + 2.1 * (i + rand() * .5) / 110)); }
        });
      });

      /* Central brain: clonal neurons from the rind to a target region, with twigs. */
      var TG = [[.18, -.27, 3], [0, .08, 2], [.09, .3, 1.5], [.3, -.12, 2], [.12, -.2, 1.5], [0, 0, .8]], TW = 0, ti;
      TG.forEach(function (t) { TW += t[2]; });
      var N = sc < .7 ? 190 : 320, cn = clonal(CEN, 2, 4), curD, curT = null, left = 0;
      for (var s0 = 0; s0 < N; s0 += 40) (function (s1) {
        J.push(function () {
          for (var i = s1; i < Math.min(N, s1 + 40); i++) {
            var a = (i + rand() * .6) / N * TAU, sx = Math.cos(a), so = P(sx * .395 * (.97 + rand() * .05), Math.sin(a) * .355 * (.97 + rand() * .05));
            if (left <= 0) {
              left = 3 + (rand() * 6 | 0); curD = cn();
              var q = rand() * TW; ti = 0; while (q > TG[ti][2] && ti < TG.length - 1) q -= TG[ti++][2];
              curT = [TG[ti][0], TG[ti][1], ti];
            }
            left--;
            var side = sx < 0 ? -1 : 1, tu = curT[0] ? side * curT[0] : (rand() - .5) * .08;
            var tp = P(tu + (rand() - .5) * .05, curT[1] + (rand() - .5) * .05), mid = P(0, .02);
            var nx = -(tp[1] - so[1]), ny = tp[0] - so[0], nl = Math.hypot(nx, ny) || 1, wv = (rand() - .5) * .14 * S;
            curve(curD, .42, .8, so, [so[0] + (mid[0] - so[0]) * .45 + nx / nl * wv, so[1] + (mid[1] - so[1]) * .45 + ny / nl * wv],
              [tp[0] + (so[0] - tp[0]) * .3 - nx / nl * wv, tp[1] + (so[1] - tp[1]) * .3 - ny / nl * wv], tp);
            dot(curD, .9, Math.max(1, 1.6 * sc), so);
            var tn = 4 + (rand() * 5 | 0);
            for (var k = 0; k < tn; k++) {
              var ang = rand() * TAU, len = (6 + rand() * 8) * sc, ex = tp[0] + Math.cos(ang) * len, ey = tp[1] + Math.sin(ang) * len;
              seg(curD, .36, .7, tp, [ex, ey]);
            }
          }
        });
      })(s0);

      /* Mushroom bodies: calyx, peduncle, then the vertical and horizontal lobes. */
      [-1, 1].forEach(function (sg) {
        J.push(function () {
          var c = clonal([1, 2], 6, 10), i, d, ca = P(sg * .18, -.28), mbd = duo(DYES[sg > 0 ? 2 : 1], DYES[sg > 0 ? 5 : 0]);
          for (i = 0; i < 60; i++) {
            var rr = .055 * Math.sqrt((i + .5) / 60), an = i * 2.39996;
            d = c(); var p = [ca[0] + Math.cos(an) * rr * S, ca[1] + Math.sin(an) * rr * S];
            dot(d, .08, 3 * sc + 1, p); ring(d, .28, .9, p, Math.max(1.8, (2 + rand() * 2.2) * sc));
          }
          var p0 = P(sg * .2, -.235), p1 = P(sg * .235, -.12), p2 = P(sg * .19, .02), p3 = P(sg * .11, .05);

          bundle(p0, p1, p2, p3, 32, .016, .2, .9, mbd);
        });
        J.push(function () {
          var B = P(sg * .11, .05), mb1 = duo(DYES[sg > 0 ? 1 : 3], DYES[4]), mb2 = duo(DYES[sg > 0 ? 3 : 2], DYES[5]);
          // vertical lobe (alpha) and horizontal lobe (beta)
          bundle(B, P(sg * .09, -.05), P(sg * .11, -.2), P(sg * .14, -.325), 22, .014, .2, .9, mb1);
          bundle(B, P(sg * .08, .085), P(sg * .05, .085), P(sg * .015, .06), 22, .011, .2, .9, mb2);
          [[sg * .14, -.325], [sg * .015, .06]].forEach(function (t, i) {
            var p = P(t[0], t[1]), d = DYES[(i + (sg > 0 ? 2 : 0)) % 6];
            g.fillStyle = col(d, .5); g.beginPath(); g.ellipse(p[0], p[1], .014 * S, .014 * S, 0, 0, TAU); g.fill();
          });
        });
      });

      /* Central complex: ellipsoid body (16 wedges), fan-shaped body (24 arcs), bridge, noduli. */
      J.push(function () {
        var c = clonal(CEN, 2, 3), i, d, e = P(0, .085), R0 = .028 * S, R1 = .052 * S, step = TAU / 16;
        for (i = 0; i < 16; i++) {
          d = c(); var a0 = i * step + .03, a1 = a0 + step - .06;
          g.beginPath(); g.arc(e[0], e[1], R1, a0, a1); g.arc(e[0], e[1], R0, a1, a0, true); g.closePath();
          g.fillStyle = col(d, .32); g.fill(); g.strokeStyle = col(d, .85); g.lineWidth = 1; g.stroke();
        }
        var f = P(0, 0), c2 = clonal(CEN, 4, 6);
        for (i = 0; i < 24; i++) {
          d = c2(); g.strokeStyle = col(d, .65); g.lineWidth = 1.1;
          for (var q = 0; q < 9; q++) { var qa = 1.14 + q * .08; g.beginPath(); g.arc(f[0], f[1], (.06 + i * .0022) * S, (qa + .01) * PI, (qa + .065) * PI); g.stroke(); }
        }
        for (i = 0; i < 18; i++) {
          d = pickFrom(CEN); var u = (i - 8.5) * .0115, p = P(u, -.158 + Math.abs(u) * .22);
          dot(d, .18, 3 * sc + .5, p); ring(d, .42, .9, p, Math.max(1.6, 3 * sc));
        }
        [-1, 1].forEach(function (sg) { var p = P(sg * .032, .165); d = pickFrom(CEN); dot(d, .15, 4 * sc, p); ring(d, .4, .9, p, Math.max(2, 4 * sc)); });
      });

      /* Antennal lobes, the glomeruli, their projection neurons and the antennal nerve. */
      [-1, 1].forEach(function (sg) {
        J.push(function () {
          var al = P(sg * .09, .3), i, d;
          for (i = 0; i < 26; i++) {
            var rr = .052 * Math.sqrt((i + .5) / 26), an = i * 2.39996 + sg;
            d = pickFrom(SMELL); var p = [al[0] + Math.cos(an) * rr * S, al[1] + Math.sin(an) * rr * S], gr = Math.max(2, (3 + rand() * 3) * sc);
            dot(d, .25, gr, p); ring(d, .45, .9, p, gr);
          }
          var c = clonal([4, 0], 4, 6);
          for (i = 0; i < 24; i++) {
            var d2 = c(), a = [al[0] + (rand() - .5) * .05 * S, al[1] - .04 * S], toCalyx = i < 12;
            var b = toCalyx ? P(sg * (.18 + (rand() - .5) * .05), -.26 + (rand() - .5) * .04) : P(sg * (.28 + (rand() - .5) * .04), -.12 + (rand() - .5) * .04);
            curve(d2, .55, .9, a, [a[0] + sg * .1 * S, a[1] - .1 * S], [b[0] + sg * (toCalyx ? .02 : .09) * S, b[1] + .16 * S], b);
            for (var k = 0; k < 4; k++) { var an2 = rand() * TAU, ln = (6 + rand() * 8) * sc; seg(d2, .55, .8, b, [b[0] + Math.cos(an2) * ln, b[1] + Math.sin(an2) * ln]); }
          }
          var c2 = clonal([4, 2], 4, 6);
          for (i = 0; i < 22; i++) {
            var d3 = c2(), a3 = [al[0] + (rand() - .5) * .06 * S, al[1] + .04 * S], b3 = P(sg * (.1 + (rand() - .5) * .07), .40 + rand() * .06);
            var q1 = [a3[0], a3[1] + .06 * S], q2 = [b3[0] - sg * .02 * S, b3[1] - .06 * S];
            // two segments: the last third is thinner and fainter, so the ends do not line up
            [[0, .7, .5], [.7, 1, .25]].forEach(function (sp) {
              g.strokeStyle = col(d3, sp[2]); g.lineWidth = .9 * WS; g.beginPath();
              for (var m = 0; m <= 8; m++) { var pp = bez(a3, q1, q2, b3, sp[0] + (sp[1] - sp[0]) * m / 8); if (m) g.lineTo(pp[0], pp[1]); else g.moveTo(pp[0], pp[1]); }
              g.stroke();
            });
          }
        });
      });

      /* Glow: add a blurred copy of the whole brain on top, so the dyes bloom like fluorescence. */
      J.push(function () {
        var w = cv.width, h = cv.height, t = document.createElement("canvas"), tg = t.getContext("2d");
        [[4, .26], [10, .32]].forEach(function (z) {
          t.width = Math.max(8, w / z[0] | 0); t.height = Math.max(4, h / z[0] | 0);
          tg.imageSmoothingQuality = "high"; tg.drawImage(cv, 0, 0, t.width, t.height);
          g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingQuality = "high"; g.globalAlpha = z[1] * A;
          g.drawImage(t, 0, 0, t.width, t.height, 0, 0, w, h); g.restore();
        });
      });
      return J;
    }

    function finishDraw() {
      drawing = false; jobs = [];
      cv.classList.add("on");
      if (!swept) {
        swept = true;
        if (reduced) { r = base * 1.37; } else startSweep(true);
      }
    }

    /* ---------- The lamp ---------- */
    var SWEEP_PTS = [[.1, .5], [.36, .3], [.5, .55], [.64, .3], [.9, .5]];
    function startSweep(isFirst) {
      if (reduced || sweep || flood) return;
      var first = !!isFirst;
      if (first && !phone) {
        sweep = { t0: performance.now(), dur: 1600, first: true };
        if (!pointerSeen) { tx = cx0 + Wb * .94; ty = cy0 + Hb * .5; }
      } else {
        // hop from region to region: from where the lamp is now, never from zero
        var pts = first ? SWEEP_PTS.slice() : [SWEEP_PTS[regIdx++ % SWEEP_PTS.length]];
        pts = pts.map(function (q) { return [cx0 + Wb * q[0], cy0 + Hb * q[1]]; });
        if (first) { x = pts[0][0]; y = pts[0][1]; r = 0; }
        pts.unshift([x, y]);
        sweep = { t0: performance.now(), dur: first ? 3400 : 2200, pts: pts, r0: r, first: first };
        tx = pts[pts.length - 1][0]; ty = pts[pts.length - 1][1];
      }
      kick();
    }
    function nextAuto() {
      clearTimeout(autoT);
      if (reduced || !(phone || coarse)) return;
      autoT = setTimeout(function () {
        if (dead) return;
        if (vis && onscr && !flood) startSweep();
        nextAuto();
      }, 9000);
    }
    function lightAll(preview) {
      if (flood || sweep || drawing) return;
      var d = reduced ? [1, 1500, 1] : preview === true ? [300, 350, 700] : [350, 1100, 500];
      flood = { t0: performance.now(), r0: Math.max(r, 60), open: d[0], hold: d[1], close: d[2] };
      kick();
    }
    function region() {
      var u = (x - cx0 - Wb / 2) / (Wb / 2), v = (y - cy0 - Hb / 2) / (Wb / 2), best = null, bd = 1;
      REGIONS.forEach(function (q) {
        [-1, 1].forEach(function (sg) {
          var d = Math.hypot((u - sg * q.u) / q.rx, (v - q.v) / q.ry);
          if (d < bd) { bd = d; best = q; }
        });
      });
      return best;
    }
    function showLabel(q) {
      if (q === curReg) return;
      curReg = q;
      if (!q) { label.classList.remove("on"); return; }
      lb.textContent = q.n + ": "; lt.textContent = q.t;
      lw = label.offsetWidth; lh = label.offsetHeight;
      avoid = phone ? [] : [].map.call(document.querySelectorAll(".hero-copy, h2, .row, .top, .video, .empty"), function (n) { return n.getBoundingClientRect(); });
      place(); label.classList.add("on");
    }
    var avoid = [];
    function place() {
      var pw = phone ? W : innerWidth, ph = phone ? H : innerHeight, o = (r + 20) * .7071;
      var pb = phone ? credit.offsetHeight + 10 : 8, ci = 0;
      var C = [[1, 1], [1, -1], [-1, 1], [-1, -1]], i, ax, ay, ok, j, a, bx = 0, by = 0;
      for (i = 0; i < 4; i++) {
        ax = C[i][0] > 0 ? x + o : x - o - lw; ay = C[i][1] > 0 ? y + o : y - o - lh;
        ok = ax >= 8 && ay >= 8 && ax + lw <= pw - 8 && ay + lh <= ph - pb;
        for (j = 0; ok && j < avoid.length; j++) { a = avoid[j]; if (ax < a.right && ax + lw > a.left && ay < a.bottom && ay + lh > a.top) ok = false; }
        if (i === 0) { bx = ax; by = ay; }
        if (ok) { ci = i; break; }
      }
      if (!ok) { ax = bx; ay = by; }
      ax = Math.max(8, Math.min(pw - lw - 8, ax)); ay = Math.max(8, Math.min(ph - lh - pb, ay));
      // hairline from the label corner toward the lamp edge
      var cxp = x < ax + lw / 2 ? 0 : lw, cyp = y < ay + lh / 2 ? 0 : lh;
      var dx = x - (ax + cxp), dy = y - (ay + cyp), ang = Math.atan2(dy, dx) * 180 / PI;
      var len = Math.max(0, Math.min(24, Math.hypot(dx, dy) - r * .55));
      pt.style.cssText = "left:" + cxp + "px;top:" + cyp + "px;width:" + len.toFixed(0) + "px;transform:rotate(" + ang.toFixed(0) + "deg)";
      label.style.transform = "translate(" + ax.toFixed(1) + "px," + ay.toFixed(1) + "px)";
    }

    /* ---------- The one loop (sleeps when the lamp has settled) ---------- */
    function kick() { if (!raf && !dead && vis && onscr) raf = requestAnimationFrame(frame); }
    function frame(t) {
      raf = 0; if (dead) return;
      if (drawing) {
        var t0 = performance.now();
        while (ji < jobs.length && performance.now() - t0 < 7) jobs[ji++]();
        if (ji >= jobs.length) finishDraw();
      }
      var dt = last ? Math.min(.05, Math.max(.001, (t - last) / 1000)) : .016; last = t;
      var settled = false, still;
      if (sweep) {
        var p = Math.max(0, (t - sweep.t0) / sweep.dur);
        if (p >= 1) {
          var wasFirst = sweep.first; sweep = null; x = tx; y = ty; lastMove = t;
          if (wasFirst && !reduced) lightAll(true);   // one short flood after the first sweep: show the whole brain once
        } else if (sweep.pts) {
          var n = sweep.pts.length - 1, sp = p * n, si = Math.min(n - 1, sp | 0), se = easeIO(sp - si), A0 = sweep.pts[si], B0 = sweep.pts[si + 1];
          x = A0[0] + (B0[0] - A0[0]) * se; y = A0[1] + (B0[1] - A0[1]) * se;
          r = sweep.r0 + (base - sweep.r0) * easeO(Math.min(1, p * 4));
        } else {
          var e = easeIO(p), ex = cx0 + Wb * (.16 + .78 * e);
          x = ex; y = cy0 + Hb * .5 - Math.sin(e * PI) * Hb * .2;
          r = base * easeO(Math.min(1, p * 6));
        }
      }
      if (!sweep) {
        var k = reduced ? 1 : 1 - Math.pow(.78, dt * 60);
        x += (tx - x) * k; y += (ty - y) * k;
        if (Math.abs(tx - x) < .3 && Math.abs(ty - y) < .3) { x = tx; y = ty; }
        var age = t - lastMove, rt = base;
        if (t - lastEv > 120) speed = 0;
        if (reduced) rt = base * (phone ? 1 : 1.37);
        else if (speed > 1200) rt = base * .84;
        else if (age > 600) rt = base * (1 + .37 * Math.min(1, (age - 600) / 900));
        if (flood) {
          var el2 = t - flood.t0, BIG = 1.5 * Math.max(innerWidth, innerHeight);
          if (el2 < flood.open) r = flood.r0 * Math.pow(BIG / flood.r0, easeO(el2 / flood.open));
          else if (el2 < flood.open + flood.hold) r = BIG;
          else if (el2 < flood.open + flood.hold + flood.close) r = BIG * Math.pow(rt / BIG, easeIO((el2 - flood.open - flood.hold) / flood.close));
          else { flood = null; r = rt; }
        } else r += (rt - r) * (reduced ? 1 : 1 - Math.pow(.9, dt * 60));
        still = !flood && Math.abs(tx - x) < 1 && Math.abs(ty - y) < 1;
        settled = still && !flood && Math.abs(rt - r) < .4 && age > 1700;
        if (reduced && flood) settled = false;
        showLabel(still && age > 250 && drawing === false && r > 20 ? region() : null);
      } else showLabel(null);
      wrap.style.setProperty("--lx", x.toFixed(1) + "px");
      wrap.style.setProperty("--ly", y.toFixed(1) + "px");
      wrap.style.setProperty("--r", Math.max(r, 1).toFixed(1) + "px");
      if (curReg) place();
      if (!settled || drawing) kick();
    }

    /* ---------- Input ---------- */
    function inWrap(e) {
      var rc = wrap.getBoundingClientRect();
      var lx = e.clientX - rc.left, ly = e.clientY - rc.top;
      return phone ? (lx >= 0 && ly >= 0 && lx <= rc.width && ly <= rc.height ? [lx, ly] : null) : [lx, ly];
    }
    function follow(e) {
      var p = inWrap(e); if (!p) return false;
      var now = e.timeStamp || performance.now();
      if (pointerSeen && lastEv) { var dd = Math.hypot(p[0] - tx, p[1] - ty), dtm = Math.max(4, now - lastEv); speed = speed * .6 + (dd / dtm * 1000) * .4; }
      pointerSeen = true; tx = p[0]; ty = p[1]; lastEv = now; lastMove = now;
      kick(); nextAuto();
      return true;
    }
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch" && phone) return;       // phone touch is handled on pointerdown and drag below
      follow(e);
    }, { signal: sig, passive: true });
    window.addEventListener("pointerdown", function (e) {
      lastType = e.pointerType;
      if (e.pointerType !== "touch") return;
      if (!follow(e)) return;
      var now = performance.now();
      if (lastTap && now - lastTap.t < 380 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40) { lightAll(); lastTap = null; }
      else lastTap = { t: now, x: e.clientX, y: e.clientY };
    }, { signal: sig, passive: true });
    window.addEventListener("pointerup", function () { lastEv = 0; }, { signal: sig, passive: true });
    document.addEventListener("click", function (e) {
      if (lastType === "touch") return;                    // touch uses the double tap above
      if (e.target.closest && e.target.closest("a, button, select, input, textarea, label, video, iframe, summary")) return;
      var s = window.getSelection && window.getSelection();
      if (s && String(s).length) return;
      lightAll();
    }, { signal: sig });
    document.addEventListener("visibilitychange", function () {
      vis = !document.hidden;
      if (vis) { last = 0; kick(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }, { signal: sig });
    window.addEventListener("resize", function () {
      clearTimeout(resT); resT = setTimeout(function () { if (!dead) layout(); }, 250);
    }, { signal: sig });
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (en) {
        onscr = en[en.length - 1].isIntersecting;
        if (onscr) { last = 0; kick(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; }
      });
      io.observe(cv);
    }

    function onScroll() {
      if (scT || !heroCopy) return;
      scT = requestAnimationFrame(function () {
        scT = 0; if (dead) return;
        var rc = heroCopy.getBoundingClientRect();
        var h2 = firstH2 || (firstH2 = document.querySelector("h2")), hy = h2 ? h2.getBoundingClientRect().top : 1e9;
        // second veil as soon as the first section scrolls into view (the rows sit over the brain)
        wrap.classList.toggle("past-hero", rc.bottom < 0 || hy < innerHeight * .9);
        wrap.style.setProperty("--tt", Math.max(0, rc.top).toFixed(0) + "px");
      });
    }
    window.addEventListener("scroll", onScroll, { signal: sig, passive: true });
    onScroll();
    layout();
    if (reduced) { x = tx = cx0 + Wb * .5; y = ty = cy0 + Hb * .5; r = base * (phone ? 1 : 1.37); }
    ctx.hint(coarse || phone ? "Tap the brain to move the lamp. Tap twice to light it all." : "Move your pointer to look under the page. Click to light it all.");
    ctx.ready();
    nextAuto();
    kick();

    return function cleanup() {
      dead = true;
      if (raf) cancelAnimationFrame(raf); raf = 0;
      if (scT) cancelAnimationFrame(scT); scT = 0;
      clearTimeout(resT); clearTimeout(autoT); clearTimeout(floodT);
      if (io) io.disconnect();
      [wrap, label, credit].forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      jobs = [];
    };
  }

  var cleanup = null;
  Fx.register("lens", {
    start: function (ctx) { if (cleanup) cleanup(); cleanup = start(ctx); },
    stop: function () { if (cleanup) { cleanup(); cleanup = null; } }
  });
})();
