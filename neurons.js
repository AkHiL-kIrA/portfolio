/* neurons.js: the neuron effect on the home screen.
 *
 * A fixed wiring diagram of neurons. Click or tap one and it fires: a spike
 * travels down its axon and may fire the neurons it connects to.
 * Plain canvas 2D, no library. To turn the effect off, delete the
 * <script src="neurons.js"> line in index.html. The page works without it.
 *
 * Two stacked canvases: #neurons holds the resting network (drawn once, and
 * again only on resize or a light/dark switch); #neurons-fx on top holds
 * only the moving parts (spikes, their fading traces, soma flashes).
 */
(function () {
  "use strict";

  var canvas = document.getElementById("neurons");      // resting network
  var fxCanvas = document.getElementById("neurons-fx"); // moving signals
  var hero = document.getElementById("home");
  if (!canvas || !fxCanvas || !hero || !canvas.getContext || !window.matchMedia) return;
  var ctx = canvas.getContext("2d");
  var fx = fxCanvas.getContext("2d");
  if (!ctx || !fx) return;

  var copy = hero.querySelector(".hero-copy");
  var nameEl = hero.querySelector("h1");
  var hint = document.getElementById("neuron-hint");

  /* ---------- Settings ---------- */
  var SEED = 1735;            // fixed seed: the same "specimen" on every visit
  var SPIKE_SPEED = 300;      // px per second along an axon
  var SPIKE_LEN = 40;         // px, streak length including the fading tail
  var HEAD_R = 3;             // px, radius of the bright spike head
  var FLASH_MS = 400;         // soma flash and halo fade
  var HALO_ALPHA = 0.35;      // soma halo strength at the moment of firing
  var TRACE_ALPHA = 0.35;     // the axon a spike has travelled stays lit...
  var TRACE_MS = 600;         // ...then fades out over this long
  var REFRACTORY_MS = 800;    // a neuron cannot fire again for this long
  var P_PROPAGATE = 0.7;      // chance that a spike fires the next neuron
  var LOAD_DELAY_MS = 600;    // the one cascade on page load
  var LOAD_BOOST = 8;         // first hops of the load cascade always propagate
  var REDUCED_HOLD_MS = 1500; // reduced motion: how long a lit path stays lit
  var MAX_SPIKES = 90;        // safety cap
  var DPR_CAP = 2;
  var STEP = 2;               // px between resampled path points
  var QUIET_PAD = 24;         // px around the hero text that stays quiet
  var QUIET_ALPHA = 0.3;      // branches inside the quiet zone

  var reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  var coarseMQ = matchMedia("(hover: none) and (pointer: coarse)");
  var darkMQ = matchMedia("(prefers-color-scheme: dark)");
  var phoneMQ = matchMedia("(max-width: 640px)");

  /* ---------- State ---------- */
  var W = 0, H = 0, dpr = 1, phone = false, signature = "";
  var neurons = [], paths = [], quiet = [], linked = {};
  var colors = { stain: "#B4ABD6", spike: "#D6246E" };
  var spikes = [], traces = [];
  var raf = 0, last = 0;
  var heroVisible = true, pageVisible = !document.hidden;
  var idleTimer = 0, resetTimer = 0, loadTimer = 0, resizeTimer = 0;
  var loadPending = true, loadArmed = false, ready = false, settled = false, started = false;

  /* ---------- Small helpers ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function inRect(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }
  function inQuiet(x, y) {
    for (var i = 0; i < quiet.length; i++) if (inRect(x, y, quiet[i])) return true;
    return false;
  }
  function segHitsRect(ax, ay, bx, by, r) {
    for (var t = 0; t <= 1; t += 0.1) {
      if (inRect(ax + (bx - ax) * t, ay + (by - ay) * t, r)) return true;
    }
    return false;
  }
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    colors.stain = cs.getPropertyValue("--stain").trim() || colors.stain;
    colors.spike = cs.getPropertyValue("--spike").trim() || colors.spike;
  }

  /* ---------- Build the specimen ---------- */
  function measure() {
    var cr = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(cr.width));
    H = Math.max(1, Math.round(cr.height));
    dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    phone = phoneMQ.matches;
    quiet = [];
    if (copy) {
      var tr = copy.getBoundingClientRect();
      var q = {
        x: tr.left - cr.left - QUIET_PAD, y: tr.top - cr.top - QUIET_PAD,
        w: tr.width + QUIET_PAD * 2, h: tr.height + QUIET_PAD * 2
      };
      // Only a quiet zone if the text actually sits on top of the canvas.
      if (q.x < W && q.y < H && q.x + q.w > 0 && q.y + q.h > 0) quiet.push(q);
    }
    return [W, H, dpr, quiet.map(function (q) {
      return [Math.round(q.x), Math.round(q.y), Math.round(q.w), Math.round(q.h)].join(",");
    }).join(";")].join("|");
  }

  function generate() {
    var R = mulberry32(SEED);
    var s = phone ? 0.75 : 1;              // morphology scale
    var margin = 14 * s;
    var reach = 30 * s;                    // keep somas this far outside the quiet zone
    neurons = []; paths = [];

    var count = phone ? 24 : clamp(Math.round((W * H) / 22000), 24, 60);
    var freeArea = W * H;
    quiet.forEach(function (q) { freeArea -= q.w * q.h; });
    var minDist = Math.sqrt(Math.max(freeArea, W * H * 0.3) / count) * 0.72;

    // Somas: spaced out, never inside the quiet zone.
    var fails = 0;
    for (var tries = 0; neurons.length < count && tries < 6000; tries++) {
      var x = margin + R() * (W - margin * 2);
      var y = margin + R() * (H - margin * 2);
      var ok = true;
      for (var qi = 0; qi < quiet.length && ok; qi++) {
        var q = quiet[qi];
        if (x > q.x - reach && x < q.x + q.w + reach && y > q.y - reach && y < q.y + q.h + reach) ok = false;
      }
      for (var k = 0; k < neurons.length && ok; k++) {
        var dx = neurons[k].x - x, dy = neurons[k].y - y;
        if (dx * dx + dy * dy < minDist * minDist) ok = false;
      }
      if (!ok) { if (++fails > 300) { minDist *= 0.9; fails = 0; } continue; }
      fails = 0;
      neurons.push({
        x: x, y: y, r: (3 + R() * 3) * s,
        segs: [], tips: [], out: [],
        lastFire: -1e9, flashT: -1e9
      });
    }

    // Dendrites: 3 to 5, branching 2 to 3 times, tapering 1.5px to 0.5px.
    neurons.forEach(function (n) {
      var nd = 3 + Math.floor(R() * 3);
      var a0 = R() * Math.PI * 2;
      for (var d = 0; d < nd; d++) {
        var ang = a0 + (d / nd) * Math.PI * 2 + (R() - 0.5) * 0.9;
        var maxDepth = R() < 0.5 ? 2 : 3;
        grow(n, n.x + Math.cos(ang) * n.r * 0.8, n.y + Math.sin(ang) * n.r * 0.8,
             ang, (11 + R() * 9) * s, 1.5, 0, maxDepth, R);
      }
    });

    // Axons: each neuron sends one axon to a dendrite tip of another neuron.
    // Some axons split once (a collateral) so cascades can spread.
    var flow = { x: 0.94, y: -0.34 };     // loose left-to-right drift
    var inDeg = neurons.map(function () { return 0; });
    linked = {};
    var minA = (phone ? 45 : 70), maxA = (phone ? 170 : 260);
    neurons.forEach(function (n, i) {
      var t1 = pickTarget(i, -1, minA, maxA, flow, inDeg, R);
      if (t1 < 0) return;
      inDeg[t1]++; linked[i + ">" + t1] = true;
      var main = makeAxon(n, neurons[t1], null, R);
      main.from = i; main.to = t1; main.main = true; main.drawFrom = 0;
      n.out.push(paths.length); paths.push(main);

      if (R() < 0.4) {
        var t2 = pickTarget(i, t1, minA, maxA, flow, inDeg, R);
        if (t2 >= 0) {
          inDeg[t2]++; linked[i + ">" + t2] = true;
          // Branch point roughly halfway along the main axon (an even index).
          var cut = Math.max(4, Math.floor(main.pts.length / 2 * (0.8 + R() * 0.4)) & ~1);
          var col = makeAxon(n, neurons[t2], main.pts.slice(0, cut), R);
          col.from = i; col.to = t2; col.main = false; col.drawFrom = cut / 2 - 1;
          n.out.push(paths.length); paths.push(col);
        }
      }
    });
  }

  function grow(n, x, y, ang, len, w, depth, maxDepth, R) {
    var x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
    var bend = (R() - 0.5) * 0.5 * len;
    n.segs.push({
      x0: x, y0: y, x1: x1, y1: y1, w: w,
      cx: (x + x1) / 2 - Math.sin(ang) * bend,
      cy: (y + y1) / 2 + Math.cos(ang) * bend
    });
    if (depth >= maxDepth) { n.tips.push({ x: x1, y: y1 }); return; }
    var w1 = Math.max(0.5, w * 0.62);
    var l1 = len * (0.62 + R() * 0.2);
    if (depth > 0 && R() < 0.25) {        // sometimes just carry on
      grow(n, x1, y1, ang + (R() - 0.5) * 0.5, l1, w1, depth + 1, maxDepth, R);
      return;
    }
    var spread = 0.3 + R() * 0.35;
    grow(n, x1, y1, ang - spread, l1, w1, depth + 1, maxDepth, R);
    grow(n, x1, y1, ang + spread, l1 * (0.8 + R() * 0.3), w1, depth + 1, maxDepth, R);
  }

  function pickTarget(i, exclude, minA, maxA, flow, inDeg, R) {
    var a = neurons[i], total = 0, cands = [], nearest = -1, nd = Infinity;
    for (var j = 0; j < neurons.length; j++) {
      if (j === i || j === exclude) continue;
      // No two neurons wired to each other: a signal would bounce between
      // them instead of travelling on across the slide.
      if (linked[j + ">" + i]) continue;
      var b = neurons[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy);
      if (d < nd) { nd = d; nearest = j; }
      if (d < minA || d > maxA) continue;
      var w = (1 + 0.8 * (dx * flow.x + dy * flow.y) / d) + 0.05;
      w /= (1 + inDeg[j] * 1.5);
      for (var q = 0; q < quiet.length; q++) if (segHitsRect(a.x, a.y, b.x, b.y, quiet[q])) w *= 0.12;
      cands.push([j, w]); total += w;
    }
    if (!cands.length) return nearest;
    var r = R() * total;
    for (var c = 0; c < cands.length; c++) { r -= cands[c][1]; if (r <= 0) return cands[c][0]; }
    return cands[cands.length - 1][0];
  }

  // An axon is a cubic curve, resampled to evenly spaced points (STEP px apart).
  // A collateral starts with the first part of the main axon (prefix).
  function makeAxon(a, b, prefix, R) {
    var sx, sy;
    if (prefix) { sx = prefix[prefix.length - 2]; sy = prefix[prefix.length - 1]; }
    var tip = b.tips[0], bd = Infinity;
    var ox = prefix ? sx : a.x, oy = prefix ? sy : a.y;
    b.tips.forEach(function (t) {
      var d = (t.x - ox) * (t.x - ox) + (t.y - oy) * (t.y - oy);
      if (d < bd) { bd = d; tip = t; }
    });
    if (!prefix) {
      var ang = Math.atan2(tip.y - a.y, tip.x - a.x);
      sx = a.x + Math.cos(ang) * a.r; sy = a.y + Math.sin(ang) * a.r;
    }
    var ex = tip.x, ey = tip.y, dx = ex - sx, dy = ey - sy;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = -dy / len, py = dx / len;
    var k1 = (R() - 0.5) * 0.5 * len, k2 = k1 * (0.2 + R() * 0.6) * (R() < 0.3 ? -1 : 1);
    var c1x = sx + dx * 0.33 + px * k1, c1y = sy + dy * 0.33 + py * k1;
    var c2x = sx + dx * 0.66 + px * k2, c2y = sy + dy * 0.66 + py * k2;

    var dense = [], n = Math.max(16, Math.ceil(len / 2));
    for (var i = 0; i <= n; i++) {
      var t = i / n, u = 1 - t;
      dense.push(u * u * u * sx + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * ex,
                 u * u * u * sy + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * ey);
    }
    var pts = prefix ? prefix.slice(0, prefix.length - 2) : [];
    pts.push(dense[0], dense[1]);
    var carry = 0;
    for (var j = 2; j < dense.length; j += 2) {
      var x0 = dense[j - 2], y0 = dense[j - 1], x1 = dense[j], y1 = dense[j + 1];
      var seg = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
      var pos = STEP - carry;
      while (pos <= seg) {
        var f = pos / seg;
        pts.push(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f);
        pos += STEP;
      }
      carry = seg - (pos - STEP);
    }
    pts.push(ex, ey);
    return { pts: pts, len: (pts.length / 2 - 1) * STEP, bx: ex, by: ey };
  }

  /* ---------- Draw the resting network (bottom canvas) ---------- */
  function drawNetwork(c) {
    c.lineCap = "round";
    c.lineJoin = "round";
    c.strokeStyle = colors.stain;
    c.fillStyle = colors.stain;
    neurons.forEach(function (n) {
      n.segs.forEach(function (g) {
        c.lineWidth = g.w;
        c.beginPath();
        c.moveTo(g.x0, g.y0);
        c.quadraticCurveTo(g.cx, g.cy, g.x1, g.y1);
        c.stroke();
      });
    });
    c.lineWidth = 0.9;
    paths.forEach(function (p) { strokePath(c, p, p.drawFrom); });
    paths.forEach(function (p) {
      c.beginPath(); c.arc(p.bx, p.by, 1.5, 0, Math.PI * 2); c.fill();
    });
    neurons.forEach(function (n) {
      c.beginPath(); c.arc(n.x, n.y, n.r, 0, Math.PI * 2); c.fill();
    });
  }

  function strokePath(c, p, from) {
    var pts = p.pts;
    c.beginPath();
    c.moveTo(pts[from * 2], pts[from * 2 + 1]);
    for (var i = from * 2 + 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.stroke();
  }

  // Stroke a path from point index `from` to distance `to` (px) along it.
  function strokeUpTo(c, p, from, to) {
    var pts = p.pts, end = clamp(to, 0, p.len) / STEP;
    if (end <= from) return;
    c.beginPath();
    c.moveTo(pts[from * 2], pts[from * 2 + 1]);
    for (var i = from + 1; i <= end; i++) c.lineTo(pts[i * 2], pts[i * 2 + 1]);
    var h = pointAt(p, to);
    c.lineTo(h[0], h[1]);
    c.stroke();
  }

  // Draw something at full strength outside the quiet zone and faint inside it.
  // drawFn(c, k) gets k = 1 outside and k = QUIET_ALPHA inside, for drawings
  // that set their own globalAlpha.
  function withQuiet(c, drawFn) {
    if (!quiet.length) { drawFn(c, 1); return; }
    c.save();
    c.beginPath();
    c.rect(0, 0, W, H);
    quiet.forEach(function (q) { c.rect(q.x, q.y, q.w, q.h); });
    c.clip("evenodd");
    drawFn(c, 1);
    c.restore();
    c.save();
    c.beginPath();
    quiet.forEach(function (q) { c.rect(q.x, q.y, q.w, q.h); });
    c.clip();
    c.globalAlpha = QUIET_ALPHA;
    drawFn(c, QUIET_ALPHA);
    c.restore();
  }

  // The resting network goes on the bottom canvas: on setup, resize and
  // light/dark switch only. Nothing redraws it per frame.
  function drawStatic() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    withQuiet(ctx, drawNetwork);
  }

  // Wipe the top canvas (the moving signals).
  function clearFx() {
    fx.setTransform(1, 0, 0, 1, 0, 0);
    fx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ---------- Firing ---------- */
  function fire(n, boost, now) {
    if (now - n.lastFire < REFRACTORY_MS) return;   // refractory period
    n.lastFire = now;
    n.flashT = now;
    for (var i = 0; i < n.out.length; i++) {
      if (spikes.length >= MAX_SPIKES) break;
      var p = paths[n.out[i]];
      spikes.push({ p: p, d: 0, boost: p.main ? boost : 0 });
    }
  }

  function arrive(s, now) {
    var target = neurons[s.p.to];
    if (s.boost > 0) fire(target, s.boost - 1, now);
    else if (Math.random() < P_PROPAGATE) fire(target, 0, now);
  }

  function frame(now) {
    raf = 0;
    var dt = Math.min(50, Math.max(0, now - last)) / 1000;
    last = now;

    // Move spikes; a spike that reaches its synapse may fire the next neuron.
    // A finished spike leaves its axon lit for a moment (a fading trace).
    var arrived = [];
    for (var i = spikes.length - 1; i >= 0; i--) {
      var s = spikes[i];
      s.d += SPIKE_SPEED * dt;
      if (s.d - SPIKE_LEN >= s.p.len) { spikes.splice(i, 1); traces.push({ p: s.p, t: now }); }
      else if (!s.done && s.d >= s.p.len) { s.done = true; arrived.push(s); }
    }
    for (var a = 0; a < arrived.length; a++) arrive(arrived[a], now);
    for (var r = traces.length - 1; r >= 0; r--) {
      if (now - traces[r].t >= TRACE_MS) traces.splice(r, 1);
    }

    clearFx();
    var busy = spikes.length > 0 || traces.length > 0;

    // Traces: the stretch of axon a spike has travelled, faint, then fading.
    if (busy) {
      withQuiet(fx, function (c, q) {
        c.strokeStyle = colors.spike;
        c.lineWidth = 1.6;
        c.lineCap = "round";
        c.lineJoin = "round";
        c.globalAlpha = TRACE_ALPHA * q;
        for (var j = 0; j < spikes.length; j++) {
          strokeUpTo(c, spikes[j].p, spikes[j].p.drawFrom, spikes[j].d);
        }
        for (var t = 0; t < traces.length; t++) {
          var tr = traces[t];
          c.globalAlpha = TRACE_ALPHA * q * Math.max(0, 1 - (now - tr.t) / TRACE_MS);
          strokeUpTo(c, tr.p, tr.p.drawFrom, tr.p.len);
        }
      });
    }

    // Soma flash: Spike color, then a soft halo that fades like a calcium signal.
    fx.fillStyle = colors.spike;
    for (var k = 0; k < neurons.length; k++) {
      var n = neurons[k], age = now - n.flashT;
      if (age < 0 || age >= FLASH_MS) continue;
      busy = true;
      var f = 1 - age / FLASH_MS;
      fx.globalAlpha = HALO_ALPHA * f;
      fx.beginPath(); fx.arc(n.x, n.y, n.r + 4 + 14 * (1 - f), 0, Math.PI * 2); fx.fill();
      fx.globalAlpha = f;
      fx.beginPath(); fx.arc(n.x, n.y, n.r, 0, Math.PI * 2); fx.fill();
    }

    // Spikes: a streak with a fading tail and a bright head.
    fx.strokeStyle = colors.spike;
    fx.lineCap = "round";
    for (var j = 0; j < spikes.length; j++) drawSpike(spikes[j]);
    fx.globalAlpha = 1;

    if (busy) kick();
  }

  function pointAt(p, d) {
    var f = clamp(d, 0, p.len) / STEP, i = Math.floor(f), t = f - i, pts = p.pts;
    var last = pts.length / 2 - 1;
    if (i >= last) return [pts[last * 2], pts[last * 2 + 1]];
    return [pts[i * 2] + (pts[i * 2 + 2] - pts[i * 2]) * t,
            pts[i * 2 + 1] + (pts[i * 2 + 3] - pts[i * 2 + 1]) * t];
  }

  function drawSpike(s) {
    var parts = 6, head = Math.min(s.d, s.p.len);
    var prev = pointAt(s.p, s.d - SPIKE_LEN);
    for (var i = 1; i <= parts; i++) {
      var d = s.d - SPIKE_LEN + (SPIKE_LEN * i) / parts;
      if (d <= 0) { prev = pointAt(s.p, d); continue; }
      var pt = pointAt(s.p, d);
      var dim = inQuiet(pt[0], pt[1]) ? QUIET_ALPHA : 1;
      fx.globalAlpha = (i / parts) * dim;
      fx.lineWidth = 1 + 1.8 * (i / parts);
      fx.beginPath(); fx.moveTo(prev[0], prev[1]); fx.lineTo(pt[0], pt[1]); fx.stroke();
      prev = pt;
    }
    if (s.d <= s.p.len) {
      var h = pointAt(s.p, head);
      fx.globalAlpha = inQuiet(h[0], h[1]) ? QUIET_ALPHA : 1;
      fx.beginPath(); fx.arc(h[0], h[1], HEAD_R, 0, Math.PI * 2); fx.fillStyle = colors.spike; fx.fill();
    }
  }

  function active() { return ready && heroVisible && pageVisible; }

  function kick() {
    if (raf || !active() || reduceMQ.matches) return;
    if (!last || performance.now() - last > 100) last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  /* ---------- Reduced motion: light the path at once, then rest ---------- */
  function lightPath(start) {
    var litN = [start], litP = [], seen = {};
    seen[neurons.indexOf(start)] = true;
    var queue = [[start, 0]];
    while (queue.length) {
      var item = queue.shift(), n = item[0];
      if (item[1] >= 6) continue;
      n.out.forEach(function (pi) {
        var p = paths[pi];
        if (item[1] > 0 && Math.random() >= P_PROPAGATE) return;
        litP.push(p);
        if (!seen[p.to]) {
          seen[p.to] = true;
          var t = neurons[p.to];
          litN.push(t);
          queue.push([t, item[1] + 1]);
        }
      });
    }
    clearFx();
    withQuiet(fx, function (c) {
      c.strokeStyle = colors.spike; c.fillStyle = colors.spike;
      c.lineWidth = 1.5; c.lineCap = "round"; c.lineJoin = "round";
      litP.forEach(function (p) { strokePath(c, p, 0); });
      litN.forEach(function (n) { c.beginPath(); c.arc(n.x, n.y, n.r, 0, Math.PI * 2); c.fill(); });
    });
    clearTimeout(resetTimer);
    resetTimer = setTimeout(clearFx, REDUCED_HOLD_MS);
  }

  /* ---------- Idle firing and the page-load moment ---------- */
  function scheduleIdle() {
    clearTimeout(idleTimer);
    idleTimer = 0;
    if (!active() || reduceMQ.matches || !neurons.length) return;
    var wait = phone ? 5000 + Math.random() * 2000 : 3000 + Math.random() * 2000;
    idleTimer = setTimeout(function () {
      idleTimer = 0;
      if (!active()) return;
      fire(neurons[Math.floor(Math.random() * neurons.length)], 0, performance.now());
      kick();
      scheduleIdle();
    }, wait);
  }

  function nearest(x, y) {
    var best = null, bd = Infinity;
    neurons.forEach(function (n) {
      var d = (n.x - x) * (n.x - x) + (n.y - y) * (n.y - y);
      if (d < bd) { bd = d; best = n; }
    });
    return best;
  }

  function armLoad() {
    if (!settled || !loadPending || loadArmed || !active()) return;
    loadArmed = true;
    loadTimer = setTimeout(function () {
      loadArmed = false;
      if (!active()) return;               // try again when the hero is back
      loadPending = false;
      if (reduceMQ.matches || !nameEl) return;
      var cr = canvas.getBoundingClientRect(), nr = nameEl.getBoundingClientRect();
      var n = nearest(nr.left - cr.left + nr.width * 0.6, nr.top - cr.top + nr.height / 2);
      if (n) { fire(n, LOAD_BOOST, performance.now()); kick(); }
    }, LOAD_DELAY_MS);
  }

  /* ---------- Pause when off screen or the tab is hidden ---------- */
  function onActivity() {
    if (active()) {
      kick();
      scheduleIdle();
      armLoad();
    } else {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      clearTimeout(idleTimer); idleTimer = 0;
      clearTimeout(loadTimer); loadArmed = false;
      last = 0;
    }
  }

  /* ---------- Setup, resize and devicePixelRatio ---------- */
  function setup(force) {
    var prevBase = signature.split("|").slice(0, 3).join("|");
    var sig = measure();
    if (!force && sig === signature) return;
    // After start, a late font swap that only moves the text box must not
    // reshuffle the network or wipe a cascade: keep the layout and redraw,
    // unless a soma would now sit under the text.
    if (!force && started && sig.split("|").slice(0, 3).join("|") === prevBase) {
      var clash = false;
      for (var i = 0; i < neurons.length && !clash; i++) clash = inQuiet(neurons[i].x, neurons[i].y);
      if (!clash) {
        signature = sig;
        drawStatic();
        return;
      }
    }
    signature = sig;
    canvas.width = fxCanvas.width = Math.round(W * dpr);
    canvas.height = fxCanvas.height = Math.round(H * dpr);
    readColors();
    generate();
    spikes = []; traces = [];
    clearTimeout(resetTimer);
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    drawStatic();
    clearFx();
  }

  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { setup(false); }, 150);
  }

  function watchDpr() {
    var mq = matchMedia("(resolution: " + (window.devicePixelRatio || 1) + "dppx)");
    var handler = function () {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      onResize();
      watchDpr();
    };
    if (mq.addEventListener) mq.addEventListener("change", handler);
  }

  function listen(mq, fn) {
    if (mq.addEventListener) mq.addEventListener("change", fn);
    else if (mq.addListener) mq.addListener(fn);
  }

  function setHint() {
    if (!hint) return;
    hint.textContent = coarseMQ.matches ? "Tap a neuron to make it fire." : "Click a neuron to make it fire.";
    hint.hidden = false;
  }

  function init() {
    setup(true);                           // hidden preview; start() redoes it
    ready = true;
    setHint();

    // "click", not "pointerdown": on phones a scroll that starts on the
    // network must not fire a neuron, and click only fires on a real tap.
    fxCanvas.style.cursor = "pointer";
    fxCanvas.addEventListener("click", function (e) {
      var cr = fxCanvas.getBoundingClientRect();
      var n = nearest(e.clientX - cr.left, e.clientY - cr.top);
      if (!n) return;
      if (reduceMQ.matches) { lightPath(n); return; }
      fire(n, 0, performance.now());
      kick();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[entries.length - 1].isIntersecting;
        onActivity();
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      pageVisible = !document.hidden;
      onActivity();
    });

    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(onResize);
      ro.observe(canvas);
      if (copy) ro.observe(copy);          // the web font can change the text size
    }
    window.addEventListener("resize", onResize);
    watchDpr();

    listen(darkMQ, function () { readColors(); drawStatic(); });
    listen(coarseMQ, setHint);
    listen(reduceMQ, function () {
      spikes = []; traces = [];
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      clearTimeout(resetTimer);
      clearFx();
      onActivity();
    });

    // Wait for the heading font so the quiet zone is measured on final text.
    // The canvases stay hidden until then (see style.css).
    var start = function () {
      if (started) return;
      started = true;
      setup(true);
      canvas.style.visibility = fxCanvas.style.visibility = "visible";
      settled = true;                      // now the load cascade may run
      onActivity();
    };
    if (document.fonts && document.fonts.load) {
      try { document.fonts.load('800 72px "Recursive"').then(start, start); }
      catch (e) { start(); }
    } else {
      start();
    }
    setTimeout(start, 2500);
  }

  try {
    init();
  } catch (err) {
    // If anything goes wrong, hide the effect; the text still works.
    canvas.style.display = "none";
    fxCanvas.style.display = "none";
    if (hint) hint.hidden = true;
    if (window.console) console.error(err);
  }
})();
