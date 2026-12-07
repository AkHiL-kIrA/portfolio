/* themes/generations.js: the Generations theme.
 *
 * Scrolling trains lookalike self-driving cars (a genetic algorithm). Each
 * generation's trails stay on the screen, shifting from blue to gold, so the
 * page builds a long-exposure picture. Scrolling up rewinds it.
 *
 * Loaded by theme.js only when Generations is picked, after GSAP and Lenis.
 * No ScrollTrigger: the scroll position is read directly. Everything is
 * deterministic (seeded), so the same scroll always gives the same picture.
 * stop() removes the ticker, Lenis, the GSAP context, timers and DOM.
 */
(function () {
  "use strict";

  var GENS = 20, RUN_GAP = 0.06, WAIT = 0.6, FIRST_WAIT = 0.7;

  /* ---------- Small helpers ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rng(seed) {
    return function () {
      seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hexRgb(h) {
    h = (h || "").trim();
    return /^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }) : [128, 128, 128];
  }
  function toLab(c) {
    var r = c.map(function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    var l = Math.cbrt(0.4122214708 * r[0] + 0.5363325363 * r[1] + 0.0514459929 * r[2]);
    var m = Math.cbrt(0.2119034982 * r[0] + 0.6806995451 * r[1] + 0.1073969566 * r[2]);
    var s = Math.cbrt(0.0883024619 * r[0] + 0.2817188376 * r[1] + 0.6299787005 * r[2]);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  function fromLab(L) {
    var l = L[0] + 0.3963377774 * L[1] + 0.2158037573 * L[2];
    var m = L[0] - 0.1055613458 * L[1] - 0.0638541728 * L[2];
    var s = L[0] - 0.0894841775 * L[1] - 1.291485548 * L[2];
    l = l * l * l; m = m * m * m; s = s * s * s;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(function (v) {
      v = clamp(v, 0, 1);
      return Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055));
    });
  }

  /* ---------- The track: a closed loop, resampled every ~4px ----------
   * Desktop: a rounded rectangle 40px in from the viewport edge with two
   * chicanes that bulge inward. Phone: a small oval docked at the bottom.
   * Lateral offset is measured along n, which points to the infield. */
  function buildTrack(W, H, phone) {
    var px = [], py = [], marks = [], i;
    function line(x0, y0, x1, y1) {
      var n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3));
      for (var j = 1; j <= n; j++) { px.push(x0 + (x1 - x0) * j / n); py.push(y0 + (y1 - y0) * j / n); }
    }
    function arc(cx, cy, R, a0, a1) {
      var n = Math.max(4, Math.ceil(Math.abs(a1 - a0) * R / 3));
      for (var j = 1; j <= n; j++) { var a = a0 + (a1 - a0) * j / n; px.push(cx + R * Math.cos(a)); py.push(cy + R * Math.sin(a)); }
    }
    var PI = Math.PI, lane = phone ? 18 : 40, amp = phone ? 0 : W < 1240 ? 24 : 40;
    if (phone) {
      var r = 33, cy = H / 2, xa = 25 + r, xb = W - 25 - r, xs = (xa + xb) / 2;
      px.push(xs); py.push(cy + r);
      line(xs, cy + r, xb, cy + r); arc(xb, cy, r, PI / 2, -PI / 2);
      line(xb, cy - r, xa, cy - r); arc(xa, cy, r, -PI / 2, -1.5 * PI);
      line(xa, cy + r, xs, cy + r);
    } else {
      var m = 40, xl = m, xr = W - m, yt = m, yb = H - m;
      var R = Math.max(20, Math.min(90, (W - 2 * m) / 2 - 2, (H - 2 * m) / 2 - 2));
      var x0 = Math.round(W * 0.55), s0;
      px.push(x0); py.push(yb);
      line(x0, yb, xr - R, yb); arc(xr - R, yb - R, R, PI / 2, 0);
      s0 = px.length; line(xr, yb - R, xr, yt + R); marks.push((s0 + px.length) >> 1);
      arc(xr - R, yt + R, R, 0, -PI / 2);
      line(xr - R, yt, xl + R, yt); arc(xl + R, yt + R, R, -PI / 2, -PI);
      line(xl, yt + R, xl, yb - R); arc(xl + R, yb - R, R, PI, PI / 2);
      s0 = px.length; line(xl + R, yb, x0, yb);
      var fr = clamp((W * 0.25 - (xl + R)) / (x0 - (xl + R)), 0.2, 0.5);
      marks.push(s0 + Math.floor((px.length - s0) * fr));
    }
    px.pop(); py.pop();                                   // last point repeats the first
    var n = px.length, u = new Float32Array(n);
    for (i = 1; i < n; i++) u[i] = u[i - 1] + Math.hypot(px[i] - px[i - 1], py[i] - py[i - 1]);
    var ox = px.slice(), oy = py.slice();
    if (amp) marks.forEach(function (mi) {
      for (var j = 0; j < n; j++) {
        var z = (u[j] - u[mi]) / 70;
        if (Math.abs(z) > 4) continue;
        var a = (j + n - 1) % n, b = (j + 1) % n, tx = px[b] - px[a], ty = py[b] - py[a], l = Math.hypot(tx, ty) || 1;
        var d = amp * Math.exp(-0.5 * z * z);
        ox[j] += ty / l * d; oy[j] += -tx / l * d;
      }
    });
    var cum = [0];
    for (i = 1; i <= n; i++) cum[i] = cum[i - 1] + Math.hypot(ox[i % n] - ox[i - 1], oy[i % n] - oy[i - 1]);
    var Lt = cum[n], M = Math.round(Lt / 4), ds = Lt / M, p = 0;
    var X = new Float32Array(M), Y = new Float32Array(M), TX = new Float32Array(M), TY = new Float32Array(M);
    for (i = 0; i < M; i++) {
      var s = i * ds;
      while (cum[p + 1] < s) p++;
      var f = (s - cum[p]) / (cum[p + 1] - cum[p]), a2 = p, b2 = (p + 1) % n;
      X[i] = ox[a2] + (ox[b2] - ox[a2]) * f; Y[i] = oy[a2] + (oy[b2] - oy[a2]) * f;
    }
    for (i = 0; i < M; i++) {
      var tx = X[(i + 1) % M] - X[(i + M - 1) % M], ty = Y[(i + 1) % M] - Y[(i + M - 1) % M], l2 = Math.hypot(tx, ty) || 1;
      TX[i] = tx / l2; TY[i] = ty / l2;
    }
    var NX = new Float32Array(M), NY = new Float32Array(M), bend = new Uint8Array(M), side = new Int8Array(M), bno = new Uint8Array(M);
    for (i = 0; i < M; i++) {
      NX[i] = TY[i]; NY[i] = -TX[i];
      var a3 = (i + M - 8) % M, b3 = (i + 8) % M;
      var cr = TX[a3] * TY[b3] - TY[a3] * TX[b3], dt = TX[a3] * TX[b3] + TY[a3] * TY[b3];
      bend[i] = Math.abs(Math.atan2(cr, dt)) > 0.25 ? 1 : 0;
      side[i] = cr < 0 ? -1 : 1;                          // outside of the turn is side * n
    }
    for (i = 1; i < M; i++) bno[i] = bno[i - 1] + (bend[i] && !bend[i - 1] ? 1 : 0);
    var firstBend = 0; while (firstBend < M && !bend[firstBend]) firstBend++; while (firstBend < M && bend[firstBend]) firstBend++; firstBend *= ds;
    return { N: M, ds: ds, L: M * ds, X: X, Y: Y, TX: TX, TY: TY, NX: NX, NY: NY, bend: bend, side: side,
             lane: lane, half: lane / 2, cache: {}, firstBend: firstBend, bno: bno };
  }

  var cur = null;                                         // teardown of the running effect

  Fx.register("generations", {
    start: function (ctx) {
      var gsap = window.gsap, Lenis = window.Lenis;
      if (!gsap) throw new Error("GSAP did not load");
      var root = document.documentElement, reduced = ctx.reduced, signal = ctx.signal;
      var darkMQ = matchMedia("(prefers-color-scheme: dark)");

      var cvs = document.createElement("canvas");
      var c = cvs.getContext("2d");
      if (!c) throw new Error("Canvas is not available");
      ctx.pageSlot.appendChild(cvs);
      var hist = document.createElement("canvas"), hc = hist.getContext("2d");
      var label = document.createElement("div"), lb = document.createElement("b"), ls = document.createElement("span");
      label.className = "gen-label";
      label.append(lb, " ", ls);
      var topEl = document.querySelector(".top"), gantry = false;
      function placeLabel() {                             // desktop: a gantry sign on the bridge; phone: in the oval
        var want = window.innerWidth > 640 && !!topEl;
        if (want === gantry && label.parentNode) return;
        gantry = want;
        if (want) topEl.insertBefore(label, topEl.querySelector("nav")); else ctx.hud.appendChild(label);
      }
      placeLabel();

      var cars = [];
      for (var ci = 0; ci < 24; ci++) {
        var rr = rng(1000 + ci * 77), cp = { bias: (rr() < 0.5 ? -1 : 1) * (0.6 + 0.4 * rr()), v: 1 + (rr() - 0.5) * 0.06, f: [], a: [], p: [], an: 0 };
        for (var j = 0; j < 3; j++) { cp.f.push(2 + Math.floor(rr() * 7)); cp.a.push(0.5 + rr() * 0.5); cp.p.push(rr() * 6.283); cp.an += cp.a[j]; }
        cars.push(cp);
      }

      var W, H, dpr, phone, N, CW, CH, GAP, T, dark, col = {}, ramp = [];
      var maxS = 1, curK = 1, drawn = 0, lastHist = -1e9, runT = -FIRST_WAIT, idle = 0, parked = false, tickOn = false, acc = 0;
      var S = { g: 1 }, lastTg = -1, lenis = null, qTo = null, gctx = null, timer = 0, rzTimer = 0;
      var pos = { x: 0, y: 0, tx: 1, ty: 0, nx: 0, ny: -1 };

      /* ---------- Layout and colours ---------- */
      function readColors() {
        var cs = getComputedStyle(root), g = function (n) { return cs.getPropertyValue(n).trim(); };
        col = { slide: g("--slide"), road: g("--road"), ink: g("--ink"), faded: g("--faded"), car: g("--spike"), leader: g("--leader"), kerb: g("--kerb") };
        // Straight OKLab blend from Car to Leader: blue, a quiet slate, then gold (no olive)
        var a = toLab(hexRgb(col.car)), b = toLab(hexRgb(col.leader));
        for (var k = 1; k <= GENS; k++) {
          var t = (k - 1) / (GENS - 1);
          ramp[k] = fromLab([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]);
        }
        dark = darkMQ.matches;
      }
      function layout() {
        phone = window.innerWidth <= 640;
        placeLabel();
        N = phone ? 12 : 24; CW = phone ? 6 : 9; CH = phone ? 3 : 4.5; GAP = phone ? 7 : 11;
        W = window.innerWidth; H = phone ? 100 : window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, phone ? 2 : 1.5);
        [cvs, hist].forEach(function (e) { e.width = Math.round(W * dpr); e.height = Math.round(H * dpr); });
        T = buildTrack(W, H, phone);
        readColors();
        drawn = 0;
        updateMax();
      }
      function updateMax() { maxS = Math.max(1, root.scrollHeight - window.innerHeight); }

      /* ---------- The cars: seeded lookalikes ---------- */
      function rawOff(g, i, s) {                          // car i of generation g (src: whose noise it carries)
        var sr = g.src[i], cr = cars[sr.c], nz = 0, amp = g.amp;
        for (var j = 0; j < 3; j++) nz += cr.a[j] * Math.sin(6.2832 * cr.f[j] * s / T.L + cr.p[j] + sr.ph * 0.25 * (j + 1));
        nz /= cr.an;
        return T.half * 4.5 * amp * (0.5 * cr.bias + 0.5 * nz) * clamp(s / 80, 0, 1);
      }
      function vis(raw) { var h = T.half * 0.9; return h * Math.tanh(raw / h); }
      function at(s) {                                    // centreline at arc length s, interpolated
        var u = (s / T.ds) % T.N; if (u < 0) u += T.N;
        var i = Math.floor(u), f = u - i, j = (i + 1) % T.N;
        pos.x = T.X[i] + (T.X[j] - T.X[i]) * f; pos.y = T.Y[i] + (T.Y[j] - T.Y[i]) * f;
        pos.tx = T.TX[i] + (T.TX[j] - T.TX[i]) * f; pos.ty = T.TY[i] + (T.TY[j] - T.TY[i]) * f;
        pos.nx = pos.ty; pos.ny = -pos.tx;
        return pos;
      }
      function crashPose(g, i, e, o) {                    // e: 0..1 how far the slide has gone
        at(g.sc[i]);
        var sd = T.side[Math.min(T.N - 1, Math.floor(g.sc[i] / T.ds))], off = vis(g.raw[i]), d = 22 * e;
        o.x = pos.x + pos.nx * off + d * (0.82 * pos.tx + 0.57 * sd * pos.nx);
        o.y = pos.y + pos.ny * off + d * (0.82 * pos.ty + 0.57 * sd * pos.ny);
        o.h = Math.atan2(pos.ty, pos.tx) - sd * 0.9 * e;
      }
      function gen(k) {                                   // all of generation k, computed once per layout
        if (T.cache[k]) return T.cache[k];
        var q = (k - 1) / (GENS - 1), amp = 0.9 * Math.pow(1 - q, 1.6) + 0.04, V = T.L / (4.5 - 1.5 * q);
        var g = { k: k, amp: amp, V: V, sc: [], raw: [], paths: [], tcr: [], fin: 0, best: 0, leader: 0, tEnd: 0, src: [] }, bestP = -1, bestT = 1e9, o = { x: 0, y: 0, h: 0 };
        for (var si = 0; si < N; si++) g.src.push({ c: si, ph: k });
        if (k > 1) {                                      // elitism: car 0 repeats last generation's leader, so the best never gets worse
          var pg = gen(k - 1);
          g.src[0] = pg.src[pg.leader];
        }
        for (var i = 0; i < N; i++) {
          var pts = [], sc = Infinity, raw = 0, idx;
          for (idx = 0; idx < T.N; idx++) {
            var s = idx * T.ds; raw = rawOff(g, i, s);
            if (T.bend[idx] && Math.abs(raw) * (1 + 0.12 * T.bno[idx]) > T.half) { sc = s; break; }
            if (!(idx & 1)) { var of = vis(raw); pts.push(T.X[idx] + T.NX[idx] * of, T.Y[idx] + T.NY[idx] * of); }
          }
          g.sc.push(sc); g.raw.push(raw);
          if (sc < Infinity) { crashPose(g, i, 1, o); pts.push(o.x, o.y); } else g.fin++;
          g.paths.push(new Float32Array(pts));
          var done = (Math.min(sc, T.L) + GAP * i) / (V * cars[i].v) + RUN_GAP * i;
          g.tcr.push(done); g.tEnd = Math.max(g.tEnd, done);
          var p = Math.min(sc, T.L) / T.L;
          if (p > bestP + 1e-6 || (Math.abs(p - bestP) <= 1e-6 && done < bestT)) { bestP = p; bestT = done; g.leader = i; }
        }
        g.best = bestP;
        return (T.cache[k] = g);
      }
      function carState(g, i, t, o) {
        var cr = cars[i], s = -GAP * i + g.V * cr.v * Math.max(0, t - RUN_GAP * i);
        if (s >= g.sc[i]) {
          var e = t - g.tcr[i];
          o.a = 1 - 0.7 * clamp(e / 0.3, 0, 1);
          var z = clamp(e / 0.5, 0, 1);
          crashPose(g, i, 1 - (1 - z) * (1 - z), o);
        } else {
          var off = vis(rawOff(g, i, s));
          at(s);
          o.x = pos.x + pos.nx * off; o.y = pos.y + pos.ny * off; o.h = Math.atan2(pos.ty, pos.tx); o.a = 1;
        }
      }

      /* ---------- The long-exposure history (offscreen) ---------- */
      function tracePath(g, off, a, b) {
        g.beginPath();
        for (var i = a; i <= b; i++) { var x = T.X[i] + T.NX[i] * off, y = T.Y[i] + T.NY[i] * off; i === a ? g.moveTo(x, y) : g.lineTo(x, y); }
      }
      function paintBase() {
        hc.setTransform(1, 0, 0, 1, 0, 0); hc.clearRect(0, 0, hist.width, hist.height);
        hc.setTransform(dpr, 0, 0, dpr, 0, 0); hc.globalCompositeOperation = "source-over";
        if (phone) {
          hc.fillStyle = col.slide; hc.fillRect(0, 0, W, H);
          hc.globalAlpha = 0.45; hc.fillStyle = col.faded; hc.fillRect(0, 0, W, 1); hc.globalAlpha = 1;
        }
        hc.lineJoin = "round"; hc.lineCap = "butt";
        if (!phone) {                                     // the track sits above the page: Concrete everywhere outside the road
          hc.beginPath(); hc.rect(0, 0, W, H);
          for (var q = 0; q < T.N; q++) { var fx = T.X[q] + T.NX[q] * T.half, fy = T.Y[q] + T.NY[q] * T.half; q ? hc.lineTo(fx, fy) : hc.moveTo(fx, fy); }
          hc.closePath(); hc.fillStyle = col.slide; hc.fill("evenodd");
        }
        tracePath(hc, 0, 0, T.N - 1); hc.closePath();
        hc.lineWidth = T.lane; hc.strokeStyle = col.road; hc.stroke();
        hc.lineWidth = 1; hc.globalAlpha = 0.35; hc.strokeStyle = col.faded;
        [-T.half, T.half].forEach(function (o) { tracePath(hc, o, 0, T.N - 1); hc.closePath(); hc.stroke(); });
        hc.globalAlpha = 1;
        var kw = phone ? 4 : 5;                           // kerbs: outside of each bend only, white underlay with red dashes
        for (var i = 0; i < T.N; i++) {
          if (!T.bend[i]) continue;
          var e = i, sd = T.side[i]; while (e + 1 < T.N && T.bend[e + 1] && T.side[e + 1] === sd) e++;
          var ko = sd * (T.half - kw / 2);
          hc.lineWidth = kw; hc.strokeStyle = dark ? "#D5DAE0" : "#FFFFFF"; hc.setLineDash([]); tracePath(hc, ko, i, e); hc.stroke();
          hc.strokeStyle = col.kerb; hc.setLineDash([8, 8]); tracePath(hc, ko, i, e); hc.stroke();
          i = e;
        }
        hc.setLineDash([]);
        at(0); hc.strokeStyle = col.ink; hc.globalAlpha = 0.6; hc.lineWidth = 2.5;     // start line
        hc.beginPath(); hc.moveTo(pos.x - pos.nx * T.half, pos.y - pos.ny * T.half); hc.lineTo(pos.x + pos.nx * T.half, pos.y + pos.ny * T.half); hc.stroke();
        hc.globalAlpha = 1;
      }
      function paintGen(k) {
        var g = gen(k), rgb = ramp[k], i;
        hc.globalCompositeOperation = dark ? "lighter" : "source-over";
        hc.lineJoin = "round";
        function poly(p) { hc.moveTo(p[0], p[1]); for (var m = 2; m < p.length; m += 2) hc.lineTo(p[m], p[m + 1]); }
        hc.strokeStyle = "rgba(" + rgb + "," + (dark ? 0.045 : 0.14) + ")"; hc.lineWidth = 1;
        hc.beginPath();
        for (i = 0; i < N; i++) if (i !== g.leader) poly(g.paths[i]);
        hc.stroke();
        hc.strokeStyle = "rgba(" + rgb + "," + (dark ? 0.3 : 0.45) + ")"; hc.lineWidth = 1.5;
        hc.beginPath(); poly(g.paths[g.leader]); hc.stroke();
        hc.globalCompositeOperation = "source-over";
      }
      function paintHist(k) {
        if (drawn > 0 && k > drawn) { for (var a = drawn + 1; a <= k; a++) paintGen(a); }
        else { paintBase(); for (var b = 1; b <= k; b++) paintGen(b); }
        drawn = k;
      }

      /* ---------- Label: plain race notes from the run ---------- */
      function setLabel(k) {
        var g = gen(k), note, pct = Math.round(g.best * 100);
        g.k = k;
        if (phone) note = g.fin === 0 ? "None finished." : g.fin === N ? "All " + N + " finished." : g.fin + " of " + N + " finished.";
        else if (g.fin === 0) note = k === 1 && g.best * T.L <= T.firstBend ? "Every car crashed at the first bend." : "No car finished. The best got " + pct + "% of the way round.";
        else if (g.fin === N) note = "Every car finished the lap.";
        else note = g.fin + " of " + N + " cars finished the lap.";
        lb.textContent = "Generation " + k; ls.textContent = note;
      }

      /* ---------- Drawing the cars ---------- */
      var st = { x: 0, y: 0, h: 0, a: 1 };
      function drawCar(o, color) {
        var cs = Math.cos(o.h) * dpr, sn = Math.sin(o.h) * dpr;
        c.setTransform(cs, sn, -sn, cs, o.x * dpr, o.y * dpr);
        c.globalAlpha = o.a; c.fillStyle = color;
        if (c.roundRect) { c.beginPath(); c.roundRect(-CW / 2, -CH / 2, CW, CH, 1.2); c.fill(); } else c.fillRect(-CW / 2, -CH / 2, CW, CH);
        c.globalAlpha = o.a * 0.7; c.fillStyle = col.road; c.fillRect(CW * 0.1, -CH * 0.32, CW * 0.2, CH * 0.64);
      }
      function frame() {
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, cvs.width, cvs.height);
        c.drawImage(hist, 0, 0);
        var g = gen(curK), i, pass;
        for (pass = 0; pass < 3; pass++) for (i = 0; i < N; i++) {
          var lead = i === g.leader;
          if (pass === 2 ? !lead : lead) continue;
          carState(g, i, runT, st);
          if (pass === 2 || (pass === 0) === (st.a < 1)) drawCar(st, lead ? col.leader : col.car);
        }
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
      }
      function still(k) {                                 // reduced motion: each car where its run ended
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, cvs.width, cvs.height);
        c.drawImage(hist, 0, 0);
        var g = gen(k), o = { x: 0, y: 0, h: 0, a: 1 }, nf = 0, i;
        g.k = k;
        for (i = 0; i < N; i++) {
          if (g.sc[i] < Infinity) { crashPose(g, i, 1, o); o.a = 0.3; }
          else { at(T.L - GAP * (nf++ + 1)); o.x = pos.x; o.y = pos.y; o.h = Math.atan2(pos.ty, pos.tx); o.a = 1; }
          drawCar(o, i === g.leader ? col.leader : col.car);
        }
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
      }

      /* ---------- The loop (one GSAP ticker listener) ---------- */
      function gotoK(k) { curK = k; runT = 0; idle = 0; setLabel(k); }
      function tick(time, dtms) {
        if (lenis) lenis.raf(time * 1000);
        var dt = Math.min(0.05, (dtms || 16) / 1000);
        if (phone) { acc += dt; if (acc < 0.03) return; dt = acc; acc = 0; }
        var tg = 1 + (GENS - 1) * clamp(window.scrollY / maxS, 0, 1);
        if (tg !== lastTg) { lastTg = tg; idle = 0; qTo(tg); }
        var k = clamp(Math.round(S.g), 1, GENS);
        if (k !== curK) gotoK(k);
        var now = performance.now();
        if (drawn !== curK && now - lastHist >= 120) { paintHist(curK); lastHist = now; }
        runT += dt;
        var g = gen(curK);
        if (runT > g.tEnd + WAIT) {
          idle++; runT = 0;
          if (idle >= 3 && drawn === curK && Math.abs(S.g - lastTg) < 0.02) {
            parked = true; runT = -1; frame(); setTick(false); return;
          }
        }
        frame();
      }
      function setTick(on) {
        if (on === tickOn) return;
        tickOn = on;
        if (on) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
      }
      function wake() {
        idle = 0;
        if (parked) { parked = false; runT = 0; }
        if (!parked && !document.hidden) setTick(true);
      }

      /* ---------- Start ---------- */
      layout();
      var tg0 = 1 + (GENS - 1) * clamp(window.scrollY / maxS, 0, 1);
      S.g = lastTg = tg0;
      curK = clamp(Math.round(tg0), 1, GENS);
      setLabel(curK);
      paintHist(curK); lastHist = performance.now();

      function onScrollStill() {                          // reduced motion: draw 120ms after scrolling stops
        clearTimeout(timer);
        timer = setTimeout(function () {
          updateMax();
          var k = clamp(Math.round(1 + (GENS - 1) * clamp(window.scrollY / maxS, 0, 1)), 1, GENS);
          setLabel(k); paintHist(k); still(k); curK = k;
        }, 120);
      }
      function onResize() {
        clearTimeout(rzTimer);
        rzTimer = setTimeout(function () {
          layout();
          setLabel(curK); paintHist(curK); lastHist = performance.now();
          if (reduced) still(curK); else frame();
        }, 150);
      }
      window.addEventListener("resize", onResize, { signal: signal });
      darkMQ.addEventListener("change", onResize, { signal: signal });

      if (reduced) {
        window.addEventListener("scroll", onScrollStill, { passive: true, signal: signal });
        still(curK);
        ctx.hint("Scroll to see later generations.");
      } else {
        if (Lenis && !phone && matchMedia("(pointer: fine)").matches) {
          lenis = new Lenis({ autoRaf: false, lerp: 0.1, anchors: { offset: -((topEl ? topEl.offsetHeight : 72) + 8) } });
        }
        gctx = gsap.context(function () { qTo = gsap.quickTo(S, "g", { duration: 0.8, ease: "power2.out" }); });
        ["scroll", "wheel", "click", "keydown", "touchmove"].forEach(function (n) {
          window.addEventListener(n, n === "scroll" ? function () { updateMax(); wake(); } : wake, { passive: true, signal: signal });
        });
        document.addEventListener("visibilitychange", function () {
          if (document.hidden) setTick(false); else if (!parked) setTick(true);
        }, { signal: signal });
        if (!document.hidden) setTick(true);
        frame();
        ctx.hint("Scroll to train the cars.");
      }
      ctx.ready();
      if (window.__GEN_DEBUG) window.__GEN = { gen: gen, state: function () { return { k: curK, drawn: drawn, parked: parked, tickOn: tickOn, runT: runT, N: N, lenis: !!lenis, T: T.L }; } };

      cur = function () {
        clearTimeout(timer); clearTimeout(rzTimer);
        setTick(false);
        if (lenis) { lenis.destroy(); lenis = null; }
        if (gctx) gctx.revert();
        gsap.killTweensOf(S);
        cvs.remove(); label.remove();
        hist.width = hist.height = 1;
        if (window.__GEN) delete window.__GEN;
      };
    },
    stop: function () { if (cur) { var f = cur; cur = null; f(); } }
  });
})();
