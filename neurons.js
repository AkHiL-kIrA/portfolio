/* neurons.js: the Specimen theme's effect on the home screen.
 *
 * A fixed wiring diagram of neurons. Click or tap one and it fires: the body
 * glows and the glow runs outward along every dendrite while a spike travels
 * down the axon to every neuron it touches (each may fire or just glow). Three neurons carry the names of the projects and
 * link to them. Plain canvas 2D, no library.
 *
 * theme.js loads this file only for the Specimen theme and calls start(ctx)
 * and stop(). To turn the effect off, set `script: null` for specimen in
 * theme.js. The page works without it.
 *
 * Two stacked canvases: the first holds the resting network (drawn once, and
 * again only on resize or a light/dark switch); the second, on top, holds
 * only the moving parts (spikes, their fading traces, firing cell bodies).
 */
(function () {
  "use strict";
  if (!window.Fx || !window.matchMedia) return;

  /* ---------- Settings ---------- */
  var SEED = 1735;            // fixed seed: the same "specimen" on every visit
  var SPIKE_SPEED = 300;      // px per second along an axon
  var SPIKE_LEN = 40;         // px, streak length including the fading tail
  var HEAD_R = 3;             // px, radius of the bright spike head
  var TRACE_ALPHA = 0.35;     // the axon a spike has travelled stays lit...
  var TRACE_MS = 600;         // ...then fades out over this long
  var REFRACTORY_MS = 800;    // a neuron cannot fire again for this long (= the firing sequence)
  var P_PROPAGATE = 0.7;      // chance that a spike fires the next neuron (phone: 0.5, see pProp)
  var HOPS_FREE = 3;          // (phone: 2, see hopsFree) after this many hops the chance starts to fall...
  var HOP_DECAY = 0.7;        // ...by this factor per further hop
  var LOAD_DELAY_MS = 600;    // the one cascade on page load
  var LOAD_BOOST = 8;         // first hops of the load cascade always propagate
  var REDUCED_HOLD_MS = 1500; // reduced motion: how long a lit path stays lit
  var MAX_SPIKES = 90;        // safety cap
  var DPR_CAP = 2;
  var STEP = 2;               // px between resampled path points
  var QUIET_PAD = 24;         // px around the hero text that stays quiet
  var QUIET_ALPHA = 0.3;      // branches inside the quiet zone

  // The firing pulse (ms): the soma glows up in T_DEPOL, the glow runs outward
  // along every dendrite (OUT_MS) while the spike leaves along the axon, then
  // everything fades over the refractory period.
  var T_DEPOL = 90;
  var K_PEAK = 1.07;                   // small swell at full glow (the glow carries the moment)
  var BLOOM = 2.3;                     // bloom radius beyond the body, in body radii
  var BAND = 14;                       // px, bright head of the travelling glow
  var HILLOCK_T = 90;                  // the spike leaves the axon hillock now
  var CHARGE_MS = 600;                 // idle neurons charge up for this long, then fire
  var CHARGE_G = 0.45;                 // charge-up and near miss never pass this soma glow
  var MISS_MS = 500;                   // a spike that does not fire its target: partial glow, then it fades
  var OUT_MS = 260;                    // the glow runs from the body out to the dendrite tips
  var OUT_START = 40;                  // ...starting just after the body lights
  var PARTIAL = 0.4;                   // charge-up and near miss: the glow reaches this far (0 to 1)
  var HUB_SCALE = 1.3;                 // labelled neurons are this much bigger
  var HUB_SPOTS = [[0.84, 0.2], [0.9, 0.55], [0.12, 0.2]];   // top right, right middle, top left
  var EDGE_PAD = 24;                   // labels stay this far from the edge

  var reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  var coarseMQ = matchMedia("(hover: none) and (pointer: coarse)");
  var darkMQ = matchMedia("(prefers-color-scheme: dark)");
  var phoneMQ = matchMedia("(max-width: 640px)");

  /* ---------- State (reset on every start) ---------- */
  var api, signal, slot, hero, copy, nameEl;
  var canvas, fxCanvas, ctx, fx;
  var W, H, dpr, phone, signature, reduced;
  var neurons, paths, quiet, linked, spikes, traces, pending, hubDefs;
  var colors = { faded: "#5E5682", stain: "#B4ABD6", spike: "#D6246E", soma: "#8A7DC2", nucleus: "#E2DFEF" };
  var spikeRGB = [214, 36, 110], hotRGB = [234, 145, 182];   // Spike color, and a paler one for the glow centre
  var litList = [], flashes = [], cascN = 0;   // cascN: id of the latest cascade
  function pProp() { return phone ? 0.5 : P_PROPAGATE; }
  function hopsFree() { return phone ? 2 : HOPS_FREE; }
  var raf, last, heroVisible, pageVisible;
  var idleTimer, resetTimer, loadTimer, resizeTimer, navTimer;
  var loadPending, loadArmed, ready, settled, started, running = false;
  var io, ro;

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
  function angDiff(a, b) {
    var d = ((a - b + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    return Math.abs(d);
  }
  function easeOut(u) { return 1 - (1 - u) * (1 - u); }
  function easeInOut(u) { return u * u * (3 - 2 * u); }
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    ["stain", "spike", "soma", "nucleus", "faded"].forEach(function (k) {
      colors[k] = cs.getPropertyValue("--" + k).trim() || colors[k];
    });
    var rgb = parseRGB(colors.spike);
    if (rgb) { spikeRGB = rgb; hotRGB = rgb.map(function (v) { return Math.round(v + (255 - v) * 0.5); }); }
  }
  function parseRGB(str) {
    var m = /^#([0-9a-f]{6})$/i.exec(str);
    if (m) return [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4), 16)];
    m = /^#([0-9a-f]{3})$/i.exec(str);
    if (m) return m[1].split("").map(function (h) { return parseInt(h + h, 16); });
    m = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/i.exec(str);
    return m ? [+m[1], +m[2], +m[3]] : null;
  }
  function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  function listen(mq, fn) { mq.addEventListener("change", fn, { signal: signal }); }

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

  // The three labelled neurons take their names from the project rows.
  function readHubs() {
    var out = [], rows = document.querySelectorAll(".row h3");
    for (var i = 0; i < rows.length && out.length < HUB_SPOTS.length; i++) {
      var h = rows[i].cloneNode(true), soon = h.querySelector(".soon");
      if (soon) soon.remove();
      var name = h.textContent.replace(/\s+/g, " ").trim();
      var sec = rows[i].closest("section");
      if (name && sec && sec.id) out.push({ name: name, href: "#" + sec.id });
    }
    return out;
  }

  function generate() {
    var R = mulberry32(SEED);
    var s = phone ? 0.75 : 1;              // morphology scale
    var margin = 14 * s;
    var reach = 30 * s;                    // keep somas this far outside the quiet zone
    neurons = []; paths = [];

    var count = phone ? 24 : clamp(Math.round((W * H) / 27000), 22, 50);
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
        x: x, y: y, r: (6 + R() * 3.5) * s,
        segs: [], tips: [], out: [], dends: [],
        hang: null, hub: null, path: null, pts: null,
        lastFire: -1e9, casc: 0, missT: -1e9,
        chargeEnd: 0, pendUntil: 0, inflow: null,
        D: 0, stamp: 0, g0: 0, p0: 0
      });
    }

    // Labelled hub neurons (desktop only): the neuron nearest to each free spot.
    if (!phone) {
      hubDefs.forEach(function (h, i) {
        var sx = HUB_SPOTS[i][0] * W, sy = HUB_SPOTS[i][1] * H, best = null, bd = Infinity;
        neurons.forEach(function (n) {
          if (n.hub || n.x < 48 || n.x > W - 48 || n.y < 40 || n.y > H - 40) return;
          var d = (n.x - sx) * (n.x - sx) + (n.y - sy) * (n.y - sy);
          if (d < bd) { bd = d; best = n; }
        });
        if (best) { best.hub = { name: h.name, href: h.href }; best.r *= HUB_SCALE; }
      });
    }

    // Dendrites: 3 to 5, branching 2 to 3 times, tapering 1.5px to 0.5px.
    // They start at the tip of a shoulder of the cell body. About 1 neuron
    // in 3 gets one thick main dendrite (apical), which gives a teardrop body.
    neurons.forEach(function (n) {
      var nd = 3 + Math.floor(R() * 3);
      var a0 = R() * Math.PI * 2;
      var apical = R() < 0.34;
      for (var d = 0; d < nd; d++) {
        var ang = a0 + (d / nd) * Math.PI * 2 + (R() - 0.5) * 0.9;
        var maxDepth = R() < 0.5 ? 2 : 3;
        var thick = apical && d === 0;
        n.dends.push({ ang: ang, apical: thick });
        var startR = n.r * (thick ? 1.8 : 1.5);
        grow(n, n.x + Math.cos(ang) * startR, n.y + Math.sin(ang) * startR,
             ang, (11 + R() * 9) * s * (phone ? 0.85 : 1) * (thick ? 1.3 : 1), thick ? 2.6 : 1.5, 0, maxDepth, R, null);
      }
    });

    // Axons: each neuron sends one axon to a dendrite tip of another neuron
    // (and, via findContacts, also reaches every neuron the axon runs through).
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

    neurons.forEach(function (n) { buildShape(n, R); });
    findContacts();
    placeLabels();
  }

  // Make the wiring match what the eye sees: wherever an axon visibly runs
  // through another neuron's body or dendrites, that neuron is a real target
  // too. The spike reaches it at that spot (p.passes, sorted by distance).
  function findContacts() {
    neurons.forEach(function (n) {
      n.samp = []; n.sampSeg = [];
      n.segs.forEach(function (g) {
        [0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1].forEach(function (t) {
          var u = 1 - t;
          n.samp.push(u * u * g.x0 + 2 * u * t * g.cx + t * t * g.x1, u * u * g.y0 + 2 * u * t * g.cy + t * t * g.y1);
          n.sampSeg.push(g);
        });
      });
      n.reach = n.r * 2.2 + n.D + 8;
    });
    paths.forEach(function (p) {
      p.passes = [];
      var seen = {}, last = p.pts.length / 2 - 1;
      for (var i = p.drawFrom || 0; i <= last; i++) {
        var x = p.pts[i * 2], y = p.pts[i * 2 + 1];
        for (var j = 0; j < neurons.length; j++) {
          var m = neurons[j];
          if (j === p.from || j === p.to || seen[j]) continue;
          var dx = x - m.x, dy = y - m.y;
          if (dx * dx + dy * dy > m.reach * m.reach) continue;
          var hit = false, seg = null;
          if (dx * dx + dy * dy < m.r * m.r * 2.25) hit = true;
          else {
            for (var k = 0; k < m.samp.length; k += 2) {
              var ex = x - m.samp[k], ey = y - m.samp[k + 1];
              if (ex * ex + ey * ey < 16) { hit = true; seg = m.sampSeg[k / 2]; break; }
            }
          }
          if (hit) { seen[j] = true; p.passes.push({ n: j, d: i * STEP, x: x, y: y, tip: seg ? { seg: seg } : null }); }
        }
      }
    });
  }

  function grow(n, x, y, ang, len, w, depth, maxDepth, R, parent) {
    var x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
    var bend = (R() - 0.5) * 0.5 * len;
    var seg = {
      x0: x, y0: y, x1: x1, y1: y1, w: w, parent: parent,
      cx: (x + x1) / 2 - Math.sin(ang) * bend,
      cy: (y + y1) / 2 + Math.cos(ang) * bend
    };
    // Length (close to the curve's) and distance from the soma, for the travelling glow.
    seg.len = (Math.hypot(x1 - x, y1 - y) + Math.hypot(seg.cx - x, seg.cy - y) + Math.hypot(x1 - seg.cx, y1 - seg.cy)) / 2 || 1;
    seg.d0 = parent ? parent.d1 : 0;
    seg.d1 = seg.d0 + seg.len;
    seg.hot = 0;
    n.segs.push(seg);
    if (depth >= maxDepth) { n.tips.push({ x: x1, y: y1, seg: seg }); if (seg.d1 > n.D) n.D = seg.d1; return; }
    var w1 = Math.max(0.5, w * 0.62);
    var l1 = len * (0.62 + R() * 0.2);
    if (depth > 0 && R() < 0.25) {        // sometimes just carry on
      grow(n, x1, y1, ang + (R() - 0.5) * 0.5, l1, w1, depth + 1, maxDepth, R, seg);
      return;
    }
    var spread = 0.3 + R() * 0.35;
    grow(n, x1, y1, ang - spread, l1, w1, depth + 1, maxDepth, R, seg);
    grow(n, x1, y1, ang + spread, l1 * (0.8 + R() * 0.3), w1, depth + 1, maxDepth, R, seg);
  }

  function pickTarget(i, exclude, minA, maxA, flow, inDeg, R) {
    var a = neurons[i], total = 0, cands = [], nearest = -1, nd = Infinity;
    for (var j = 0; j < neurons.length; j++) {
      if (j === i || j === exclude) continue;
      // Avoid picking a direct two-way pair. findContacts can still create
      // them; the once-per-cascade rule (casc) is what stops ping-pong.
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
  // It leaves from the tip of the axon hillock. A collateral starts with the
  // first part of the main axon (prefix).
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
      a.hang = ang;
      sx = a.x + Math.cos(ang) * a.r * 1.8; sy = a.y + Math.sin(ang) * a.r * 1.8;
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
    return { pts: pts, len: (pts.length / 2 - 1) * STEP, bx: ex, by: ey, tip: tip };
  }

  /* ---------- The cell body ----------
   * A rounded, slightly uneven outline (about 28 points) with a tapered
   * shoulder where each dendrite leaves, and a longer, pointier axon
   * hillock. Built once per neuron as a Path2D around (0, 0), so the firing
   * animation can reuse it, scaled. */
  function buildShape(n, R) {
    var r = n.r, N = 28, TAU = Math.PI * 2;
    var ph1 = R() * TAU, ph2 = R() * TAU, a1 = 0.05 + R() * 0.05, a2 = 0.03 + R() * 0.04;
    var feats = n.dends.map(function (d) {
      return { ang: d.ang, len: d.apical ? 0.95 : 0.45, half: d.apical ? 0.75 : 0.6 };
    });
    if (n.hang !== null) feats.push({ ang: n.hang, len: 0.9, half: 0.3 });

    function radius(th) {
      var rad = r * (1 + a1 * Math.sin(2 * th + ph1) + a2 * Math.sin(3 * th + ph2)), extra = 0;
      for (var i = 0; i < feats.length; i++) {
        var f = feats[i], d = angDiff(th, f.ang);
        if (d < f.half) extra = Math.max(extra, f.len * 1.12 * r * (0.5 + 0.5 * Math.cos(Math.PI * d / f.half)));
      }
      return rad + extra;
    }

    var angles = [];
    for (var i = 0; i < N; i++) angles.push((i / N) * TAU);
    feats.forEach(function (f) {
      [0, 0.35, -0.35, 0.7, -0.7, 1, -1].forEach(function (m) {
        angles.push((((f.ang + m * f.half) % TAU) + TAU) % TAU);
      });
    });
    angles.sort(function (a, b) { return a - b; });
    var pts = [];
    angles.forEach(function (th) { var rr = radius(th); pts.push(Math.cos(th) * rr, Math.sin(th) * rr); });
    n.pts = pts;
    n.path = typeof Path2D === "function" ? outlineTo(new Path2D(), pts) : null;

    // Nucleus: a little off-center, away from the hillock.
    var away = n.hang !== null ? n.hang + Math.PI : R() * TAU;
    n.nx = Math.cos(away) * r * 0.18; n.ny = Math.sin(away) * r * 0.18;
    n.hasNucleus = r >= (dpr >= 2 ? 3 : 4.5);
    if (n.hang !== null) { n.hx = Math.cos(n.hang) * r * 1.8; n.hy = Math.sin(n.hang) * r * 1.8; }
  }

  // Smooth closed curve through the points: quadratics between midpoints.
  function outlineTo(p, pts) {
    var n = pts.length / 2;
    p.moveTo((pts[n * 2 - 2] + pts[0]) / 2, (pts[n * 2 - 1] + pts[1]) / 2);
    for (var i = 0; i < n; i++) {
      var j = (i + 1) % n;
      p.quadraticCurveTo(pts[i * 2], pts[i * 2 + 1], (pts[i * 2] + pts[j * 2]) / 2, (pts[i * 2 + 1] + pts[j * 2 + 1]) / 2);
    }
    p.closePath();
    return p;
  }
  // Fill, clip or stroke the body, on a canvas already moved to the soma.
  function bodyFill(c, n) { if (n.path) c.fill(n.path); else { c.beginPath(); outlineTo(c, n.pts); c.fill(); } }
  function bodyClip(c, n) { if (n.path) c.clip(n.path); else { c.beginPath(); outlineTo(c, n.pts); c.clip(); } }
  function bodyStroke(c, n) { if (n.path) c.stroke(n.path); else { c.beginPath(); outlineTo(c, n.pts); c.stroke(); } }

  function drawNucleus(c, n, k) {
    if (!n.hasNucleus) return;
    c.save();
    c.translate(n.x, n.y);
    c.scale(k, k);
    c.fillStyle = colors.nucleus;
    c.beginPath(); c.arc(n.nx, n.ny, n.r * 0.45, 0, Math.PI * 2); c.fill();
    c.fillStyle = colors.soma;
    c.beginPath(); c.arc(n.nx, n.ny, 0.75, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  /* ---------- Labels for the three project neurons (desktop) ---------- */
  function clearLabels() {
    var old = slot.querySelectorAll(".hub");
    for (var i = 0; i < old.length; i++) old[i].remove();
  }

  function placeLabels() {
    clearLabels();
    if (phone) return;
    neurons.forEach(function (n) {
      if (!n.hub) return;
      var a = document.createElement("a");
      a.className = "hub";
      a.href = n.hub.href;
      a.tabIndex = -1;
      a.setAttribute("aria-hidden", "true");
      a.textContent = n.hub.name;
      a.style.visibility = "hidden";
      slot.appendChild(a);
      var w = a.offsetWidth, h = a.offsetHeight;
      var right = n.x < W / 2;
      var dirs = right
        ? [[0.8, -0.6], [0.8, 0.6], [-0.8, -0.6], [-0.8, 0.6], [1, 0], [-1, 0]]
        : [[-0.8, -0.6], [-0.8, 0.6], [0.8, -0.6], [0.8, 0.6], [-1, 0], [1, 0]];
      // Try every direction and length; take the first spot that touches no
      // branch, else the spot that touches the fewest.
      var best = null;
      for (var di = 0; di < dirs.length && !(best && best.hits === 0); di++) {
        for (var li = 0, lens = [32, 24, 40, 52]; li < lens.length && !(best && best.hits === 0); li++) {
          var dx = dirs[di][0], dy = dirs[di][1], norm = Math.sqrt(dx * dx + dy * dy);
          dx /= norm; dy /= norm;
          var sx = n.x + dx * n.r * 1.05, sy = n.y + dy * n.r * 1.05;
          var ex = sx + dx * lens[li], ey = sy + dy * lens[li];
          var x0 = dx >= 0 ? ex : ex - w, y0 = ey - h / 2;
          if (x0 < EDGE_PAD || x0 + w > W - EDGE_PAD || y0 < EDGE_PAD || y0 + h > H - EDGE_PAD) continue;
          var bad = false;
          quiet.forEach(function (q) {
            if (x0 < q.x + q.w && x0 + w > q.x && y0 < q.y + q.h && y0 + h > q.y) bad = true;
          });
          neurons.forEach(function (m) {
            if (m === n) return;
            var cx = clamp(m.x, x0, x0 + w), cy = clamp(m.y, y0, y0 + h);
            if ((m.x - cx) * (m.x - cx) + (m.y - cy) * (m.y - cy) < Math.pow(m.r * 1.9 + 4, 2)) bad = true;
          });
          if (bad) continue;
          var hits = 0;
          for (var mi = 0; mi < neurons.length; mi++) {
            var sg = neurons[mi].segs;
            for (var si = 0; si < sg.length; si++) {
              var g = sg[si], gp = [g.x0, g.y0, g.x1, g.y1, g.cx, g.cy];
              for (var pi = 0; pi < 6; pi += 2) {
                if (gp[pi] > x0 - 4 && gp[pi] < x0 + w + 4 && gp[pi + 1] > y0 - 4 && gp[pi + 1] < y0 + h + 4) hits++;
              }
            }
          }
          if (!best || hits < best.hits) best = { hits: hits, sx: sx, sy: sy, ex: ex, ey: ey, dx: dx };
        }
      }
      if (best) {
        n.hub.leader = [best.sx, best.sy, best.ex, best.ey];
        a.style.left = best.ex + "px";
        a.style.top = best.ey + "px";
        if (best.dx < 0) a.classList.add("left");
        a.style.visibility = "";
      } else a.remove();
    });
  }

  function hubFor(el) {
    var h = el.closest ? el.closest(".hub") : null;
    if (!h) return null;
    for (var i = 0; i < neurons.length; i++) {
      if (neurons[i].hub && neurons[i].hub.name === h.textContent) return { n: neurons[i], el: h };
    }
    return null;
  }

  function onSlotClick(e) {
    var hit = hubFor(e.target);
    if (!hit) return;
    e.preventDefault();
    var href = hit.el.getAttribute("href");
    if (reduced) lightPath(hit.n);
    else { trigger(hit.n, 0, performance.now(), 0, null, ++cascN); kick(); }
    clearTimeout(navTimer);
    navTimer = setTimeout(function () {
      var target = document.querySelector(href);
      if (target) target.scrollIntoView();     // smooth unless reduced motion (see style.css)
    }, reduced ? 0 : 250);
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
    // Leader lines from the labelled neurons: on top of the branches, in
    // Faded, ending 3px short of the label.
    c.strokeStyle = colors.faded;
    c.lineWidth = 1;
    neurons.forEach(function (n) {
      if (!n.hub || !n.hub.leader) return;
      var l = n.hub.leader, ll = Math.sqrt(Math.pow(l[2] - l[0], 2) + Math.pow(l[3] - l[1], 2)) || 1;
      c.beginPath(); c.moveTo(l[0], l[1]);
      c.lineTo(l[2] - (l[2] - l[0]) / ll * 3, l[3] - (l[3] - l[1]) / ll * 3);
      c.stroke();
    });
    // Cell bodies on top of their branches: Soma color, with a pale nucleus.
    c.fillStyle = colors.soma;
    neurons.forEach(function (n) {
      c.save();
      c.translate(n.x, n.y);
      bodyFill(c, n);
      c.restore();
    });
    neurons.forEach(function (n) { drawNucleus(c, n, 1); });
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
  // The pulse through a whole neuron, from the centre out: the body glows,
  // then the glow runs outward along all dendrites while the spike leaves
  // along the axon. Lit branches and the body fade back over the refractory period.
  function markChain(n, tip) {
    n.stamp++;
    if (!tip) return;
    for (var g = tip.seg; g; g = g.parent) g.hot = n.stamp;
  }

  // Fire a neuron now. tip = the dendrite a spike arrived on (that branch
  // is lit a little brighter); null for a click or load.
  function trigger(n, boost, now, hop, tip, casc) {
    if (now - n.lastFire < REFRACTORY_MS) return;
    markChain(n, tip);
    fire(n, boost, now, hop, casc);
  }

  function fire(n, boost, now, hop, casc) {
    if (now - n.lastFire < REFRACTORY_MS) return;   // refractory period
    n.lastFire = now;
    n.casc = casc;
    var charged = n.chargeEnd > now - 50;
    n.g0 = charged ? CHARGE_G : 0;                  // a charged cell carries its glow into the firing
    n.p0 = charged ? PARTIAL : 0;
    n.chargeEnd = 0;
    for (var i = 0; i < n.out.length; i++) {
      if (spikes.length >= MAX_SPIKES) break;
      var p = paths[n.out[i]];
      // The spike leaves the hillock when the depolarization ends, so it
      // starts a little behind the axon's first point.
      spikes.push({ p: p, d: -SPIKE_SPEED * (HILLOCK_T / 1000), boost: p.main ? boost : 0, hop: hop || 0, pi: 0, casc: casc });
    }
  }

  // A spike reaches a neuron (its end point or a spot where it runs through).
  // Every target receives it; the receiver decides: fire, or a near miss.
  function arrive(s, target, tip, x, y, now) {
    if (target.casc === s.casc || now - target.lastFire < REFRACTORY_MS || target.pendUntil > now) {
      flashes.push({ x: x, y: y, t: now });          // still receives it: a brief flash, no firing
      return;
    }
    // After a few hops a cascade gets steadily less likely to go on, so the
    // network always settles back to rest instead of circling forever.
    var decay = s.hop < hopsFree() ? 1 : Math.pow(HOP_DECAY, s.hop - hopsFree() + 1);
    var go = s.boost > 0 || Math.random() < pProp() * decay;
    if (!go) {                                       // input too weak: a partial glow that never reaches full
      target.missT = now;
      markChain(target, tip);
      return;
    }
    trigger(target, s.boost > 0 ? s.boost - 1 : 0, now, s.hop + 1, tip, s.casc);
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
      var ps = s.p.passes;
      while (ps && s.pi < ps.length && s.d >= ps[s.pi].d) {      // runs through another neuron
        var pz = ps[s.pi++];
        arrived.push({ s: s, t: neurons[pz.n], tip: pz.tip, x: pz.x, y: pz.y });
      }
      if (s.d - SPIKE_LEN >= s.p.len) { spikes.splice(i, 1); traces.push({ p: s.p, t: now }); }
      else if (!s.done && s.d >= s.p.len) { s.done = true; arrived.push({ s: s, t: neurons[s.p.to], tip: s.p.tip, x: s.p.bx, y: s.p.by }); }
    }
    for (var a = 0; a < arrived.length; a++) { var ar = arrived[a]; arrive(ar.s, ar.t, ar.tip, ar.x, ar.y, now); }
    for (var fi = flashes.length - 1; fi >= 0; fi--) if (now - flashes[fi].t >= 220) flashes.splice(fi, 1);
    for (var q = pending.length - 1; q >= 0; q--) {
      var pd = pending[q];
      if (now >= pd.at) { pending.splice(q, 1); fire(pd.n, pd.boost, now, pd.hop, pd.casc); }
    }
    for (var r = traces.length - 1; r >= 0; r--) {
      if (now - traces[r].t >= TRACE_MS) traces.splice(r, 1);
    }

    clearFx();
    var busy = spikes.length > 0 || traces.length > 0 || pending.length > 0 || flashes.length > 0;

    // Only the neurons that are doing something get lit branches and a glowing body.
    litList.length = 0;
    for (var k = 0; k < neurons.length; k++) {
      var st = litState(neurons[k], now);
      if (st) { litList.push(st); busy = true; }
    }

    withQuiet(fx, function (c, qk) {
      // Traces: the stretch of axon a spike has travelled, faint, then fading.
      if (spikes.length || traces.length) {
        c.strokeStyle = colors.spike;
        c.lineWidth = 1.6;
        c.lineCap = "round";
        c.lineJoin = "round";
        c.globalAlpha = TRACE_ALPHA * qk;
        for (var j = 0; j < spikes.length; j++) {
          strokeUpTo(c, spikes[j].p, spikes[j].p.drawFrom, spikes[j].d);
        }
        for (var t = 0; t < traces.length; t++) {
          var tr = traces[t];
          c.globalAlpha = TRACE_ALPHA * qk * Math.max(0, 1 - (now - tr.t) / TRACE_MS);
          strokeUpTo(c, tr.p, tr.p.drawFrom, tr.p.len);
        }
      }
      for (var l = 0; l < litList.length; l++) drawLit(c, litList[l], qk);
      c.globalAlpha = 1;
    });

    // A spike reaching a cell that cannot fire: a brief flash at the contact.
    for (var f2 = 0; f2 < flashes.length; f2++) {
      var fl = flashes[f2], fu = (now - fl.t) / 220;
      if (inQuiet(fl.x, fl.y)) continue;
      fx.globalAlpha = 0.9 * (1 - fu);
      fx.fillStyle = colors.spike;
      fx.beginPath(); fx.arc(fl.x, fl.y, 2 + 3 * fu, 0, Math.PI * 2); fx.fill();
    }
    fx.globalAlpha = 1;

    // One frame of light at the tip of the hillock as the spike leaves.
    for (var h = 0; h < litList.length; h++) {
      var ln = litList[h].n, ag = now - ln.lastFire;
      if (litList[h].firing && ag >= HILLOCK_T && ag < HILLOCK_T + 22 && ln.hang !== null && !inQuiet(ln.x + ln.hx, ln.y + ln.hy)) {
        fx.fillStyle = colors.spike;
        fx.beginPath(); fx.arc(ln.x + ln.hx, ln.y + ln.hy, 2, 0, Math.PI * 2); fx.fill();
      }
    }

    // Spikes: a streak with a fading tail and a bright head.
    fx.strokeStyle = colors.spike;
    fx.lineCap = "round";
    for (var j2 = 0; j2 < spikes.length; j2++) drawSpike(spikes[j2]);
    fx.globalAlpha = 1;

    if (busy) {
      if (idleTimer) { clearTimeout(idleTimer); idleTimer = 0; }
      kick();
    } else if (!idleTimer) scheduleIdle();   // the idle wait starts once the network is at rest
  }

  // Fade shape that stays luminous: opacity has a floor until the last moment
  // (so Spike pink never turns into a muddy maroon), and thinness carries the fade.
  function fadeA(base, f) { return f < 0.07 ? 0 : Math.max(0.2, base * f); }
  function fadeW(f) { return 0.45 + 0.55 * f; }

  // What a neuron looks like right now, or null if it is at rest.
  //   prog  how far the glow has travelled along the dendrites (0 to 1)
  //   da    dendrite opacity, wf dendrite width factor, g soma glow (0 to 1)
  function litState(n, now) {
    var age = now - n.lastFire, m = now - n.missT, st;
    if (age >= 0 && age < REFRACTORY_MS) {
      var u = age < T_DEPOL ? easeOut(age / T_DEPOL) : 1;
      var g = n.g0 + (1 - n.g0) * u;
      var fs = clamp((age - 250) / (REFRACTORY_MS - 250), 0, 1);    // 0 = holding, 1 = at rest
      if (age >= T_DEPOL) g = Math.max(0, 1 - (age - T_DEPOL) / (REFRACTORY_MS - T_DEPOL));
      st = { n: n, prog: n.p0 + (1 - n.p0) * clamp((age - OUT_START) / OUT_MS, 0, 1), firing: true, g: g, da: fadeA(0.85, 1 - fs), wf: fadeW(1 - fs) };
      return st;
    }
    if (n.chargeEnd > now) {
      var c = clamp(1 - (n.chargeEnd - now) / CHARGE_MS, 0, 1);
      return { n: n, prog: PARTIAL * easeInOut(c), g: CHARGE_G * easeInOut(c), da: 0.6, wf: 1 };
    }
    if (m >= 0 && m < MISS_MS) {        // near miss: a partial glow from the body outward, fades; never full brightness
      var f = m < 250 ? 1 : 1 - (m - 250) / (MISS_MS - 250);
      var gm = CHARGE_G * 0.7 * easeOut(Math.min(1, m / 100)) * f;
      return { n: n, prog: PARTIAL * easeOut(Math.min(1, m / 250)), g: gm, da: fadeA(0.45, f), wf: fadeW(f), miss: true };
    }
    return null;
  }

  // One lit neuron: dendrite glow, then bloom and body.
  function drawLit(c, st, qk) {
    var n = st.n, k = 1 + (K_PEAK - 1) * st.g;
    if (st.da > 0 && st.prog > 0) drawDendrites(c, st, qk);
    if (st.g <= 0.01) return;
    var cx = n.x + n.nx * k, cy = n.y + n.ny * k, G = st.g;
    // Bloom: soft light beyond the membrane. It shrinks as it fades.
    var R = n.r * (1.3 + (BLOOM - 1.3) * (0.4 + 0.6 * G)) + 4 * G;
    var gr = c.createRadialGradient(cx, cy, n.r * 0.7, cx, cy, R);
    gr.addColorStop(0, rgba(spikeRGB, 0.55 * G * qk));
    gr.addColorStop(0.5, rgba(spikeRGB, 0.2 * G * qk));
    gr.addColorStop(1, rgba(spikeRGB, 0));
    c.globalAlpha = 1;
    c.fillStyle = gr;
    c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.fill();
    // Body: radial light from the nucleus outward.
    c.save();
    c.translate(n.x, n.y);
    c.scale(k, k);
    c.globalAlpha = qk;
    c.fillStyle = colors.soma;
    bodyFill(c, n);
    bodyClip(c, n);
    var rr = n.r * 2.1;
    var gb = c.createRadialGradient(n.nx, n.ny, 0, n.nx, n.ny, rr);
    gb.addColorStop(0, rgba(hotRGB, G));
    gb.addColorStop(0.45, rgba(spikeRGB, G));
    gb.addColorStop(1, rgba(spikeRGB, G * 0.85));
    c.fillStyle = gb;
    c.fillRect(-rr, -rr, rr * 2, rr * 2);
    c.restore();
    c.globalAlpha = qk;
    drawNucleus(c, n, k);
  }

  // Lit dendrites: each branch is drawn from the body outward as far as the
  // glow has travelled (a dashed stroke, so a partial branch is cheap), plus a
  // brighter head just behind the front while the glow is still moving.
  function drawDendrites(c, st, qk) {
    var n = st.n, segs = n.segs, P = n.D * st.prog, moving = st.prog < 1, L, i, g;
    c.lineCap = "round";
    c.strokeStyle = colors.spike;
    for (var pass = 0; pass < 3; pass++) {
      if (pass === 0 && phone) continue;               // phone: no wide halo, keep it light
      if (pass === 2 && !moving) break;
      for (i = 0; i < segs.length; i++) {
        g = segs[i];
        L = clamp(P - g.d0, 0, g.len);
        if (L <= 0) continue;
        var hot = g.hot === n.stamp && n.stamp > 0, a = st.da * (hot ? (st.miss && !darkMQ.matches ? 0.8 : 1) : 0.7) * qk;
        if (pass === 0) { c.globalAlpha = a * 0.25; c.lineWidth = (g.w + 3) * st.wf; c.setLineDash(L >= g.len ? [] : [L, 4000]); c.lineDashOffset = 0; }
        else if (pass === 1) { c.globalAlpha = a; c.lineWidth = (g.w + 0.6) * st.wf; c.setLineDash(L >= g.len ? [] : [L, 4000]); c.lineDashOffset = 0; }
        else {
          var bs = clamp(P - BAND - g.d0, 0, g.len), bl = L - bs;
          if (bl <= 0.5) continue;
          c.globalAlpha = Math.min(1, a * 1.15); c.lineWidth = g.w + 1.6;
          c.setLineDash([bl, 4000]); c.lineDashOffset = -bs;
        }
        c.beginPath();
        c.moveTo(g.x0, g.y0);                           // body end first: the dash grows outward
        c.quadraticCurveTo(g.cx, g.cy, g.x1, g.y1);
        c.stroke();
      }
    }
    c.setLineDash([]);
    c.lineDashOffset = 0;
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
    if (s.d <= 0) return;                         // still inside the cell body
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

  function active() { return running && ready && heroVisible && pageVisible; }

  function kick() {
    if (raf || !active() || reduced) return;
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
        litP.push(p);                                  // every axon and collateral lights
        var tg = [p.to].concat(p.passes.map(function (z) { return z.n; }));
        tg.forEach(function (ti) {
          if (seen[ti]) return;
          if (Math.random() >= pProp() && item[1] > 0) return;   // the receiver may not fire
          seen[ti] = true;
          litN.push(neurons[ti]);
          queue.push([neurons[ti], item[1] + 1]);
        });
      });
    }
    clearFx();
    withQuiet(fx, function (c, qk) {
      c.strokeStyle = colors.spike; c.fillStyle = colors.spike;
      c.lineWidth = 1.5; c.lineCap = "round"; c.lineJoin = "round";
      c.globalAlpha = qk;
      litP.forEach(function (p) { strokePath(c, p, 0); });
      // The whole pulse, shown at once: dendrites lit, body glowing.
      litN.forEach(function (n) {
        n.stamp++;
        drawLit(c, { n: n, prog: 1, g: 1, da: 0.85, wf: 1 }, qk);
      });
      c.globalAlpha = 1;
    });
    clearTimeout(resetTimer);
    resetTimer = setTimeout(clearFx, REDUCED_HOLD_MS);
  }

  /* ---------- Idle firing and the page-load moment ---------- */
  function scheduleIdle() {
    clearTimeout(idleTimer);
    idleTimer = 0;
    if (!active() || reduced || !neurons.length) return;
    var wait = phone ? 5000 + Math.random() * 2000 : 3000 + Math.random() * 2000;
    idleTimer = setTimeout(function () {
      idleTimer = 0;
      if (!active()) return;
      // Charge up first (integrate), then fire.
      var n = neurons[Math.floor(Math.random() * neurons.length)], now = performance.now();
      if (now - n.lastFire >= REFRACTORY_MS && !n.chargeEnd) {
        n.chargeEnd = now + CHARGE_MS;
        markChain(n, null);
        n.pendUntil = n.chargeEnd;
        pending.push({ n: n, at: n.chargeEnd, boost: 0, casc: ++cascN });
        kick();
      } else scheduleIdle();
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
      if (reduced || !nameEl) return;
      var cr = canvas.getBoundingClientRect(), nr = nameEl.getBoundingClientRect();
      var n = phone ? nearest(cr.width * 0.1, cr.height * 0.1)
                    : nearest(nr.left - cr.left + nr.width * 0.6, nr.top - cr.top + nr.height / 2);
      if (n) { trigger(n, phone ? 5 : LOAD_BOOST, performance.now(), 0, null, ++cascN); kick(); }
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
      pending = [];                        // do not fire stale charges on return
      neurons.forEach(function (n) { n.chargeEnd = 0; n.pendUntil = 0; });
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
    spikes = []; traces = []; pending = []; flashes = [];
    clearTimeout(resetTimer);
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    drawStatic();
    clearFx();
  }

  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { if (running) setup(false); }, 150);
  }

  function watchDpr() {
    var mq = matchMedia("(resolution: " + (window.devicePixelRatio || 1) + "dppx)");
    mq.addEventListener("change", function () { onResize(); watchDpr(); }, { signal: signal, once: true });
  }

  function setHint() {
    api.hint(coarseMQ.matches ? "Tap a neuron to make it fire." : "Click a neuron to make it fire.");
  }

  /* ---------- Start and stop (called by theme.js) ---------- */
  function init(c) {
    api = c; signal = c.signal; slot = c.heroSlot; reduced = c.reduced;
    hero = document.getElementById("home");
    if (!slot || !hero) throw new Error("neurons.js: hero not found");
    copy = hero.querySelector(".hero-copy");
    nameEl = hero.querySelector("h1");

    neurons = []; paths = []; quiet = []; linked = {}; spikes = []; traces = []; pending = []; flashes = [];
    hubDefs = readHubs();
    signature = ""; raf = 0; last = 0;
    heroVisible = true; pageVisible = !document.hidden;
    idleTimer = resetTimer = loadTimer = resizeTimer = navTimer = 0;
    loadPending = true; loadArmed = false; ready = false; settled = false; started = false;
    running = true;

    canvas = document.createElement("canvas");
    fxCanvas = document.createElement("canvas");
    slot.appendChild(canvas);
    slot.appendChild(fxCanvas);
    ctx = canvas.getContext("2d");
    fx = fxCanvas.getContext("2d");
    if (!ctx || !fx) throw new Error("neurons.js: no canvas 2D");

    setup(true);
    ready = true;
    setHint();

    // "click", not "pointerdown": on phones a scroll that starts on the
    // network must not fire a neuron, and click only fires on a real tap.
    fxCanvas.style.cursor = "pointer";
    fxCanvas.addEventListener("click", function (e) {
      var cr = fxCanvas.getBoundingClientRect();
      var n = nearest(e.clientX - cr.left, e.clientY - cr.top);
      if (!n) return;
      if (reduced) { lightPath(n); return; }
      trigger(n, 0, performance.now(), 0, null, ++cascN);
      kick();
    }, { signal: signal });
    slot.addEventListener("click", onSlotClick, { signal: signal });

    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (entries) {
        heroVisible = entries[entries.length - 1].isIntersecting;
        onActivity();
      });
      io.observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      pageVisible = !document.hidden;
      onActivity();
    }, { signal: signal });

    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(onResize);
      ro.observe(canvas);
      if (copy) ro.observe(copy);          // the web font can change the text size
    }
    window.addEventListener("resize", onResize, { signal: signal });
    watchDpr();

    listen(darkMQ, function () { readColors(); drawStatic(); });
    listen(coarseMQ, setHint);

    // theme.js has already waited for the heading font, so the quiet zone
    // was measured on the final text. A later change is handled by setup().
    started = true;
    settled = true;                        // now the load cascade may run
    api.ready();
    if (reduced) { /* still image: nothing more to do */ }
    onActivity();
  }

  function cleanup() {
    running = false;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    clearTimeout(idleTimer); clearTimeout(resetTimer); clearTimeout(loadTimer);
    clearTimeout(resizeTimer); clearTimeout(navTimer);
    if (io) { io.disconnect(); io = null; }
    if (ro) { ro.disconnect(); ro = null; }
    spikes = []; traces = []; pending = []; flashes = [];
    if (slot) {
      if (canvas && canvas.parentNode) canvas.remove();
      if (fxCanvas && fxCanvas.parentNode) fxCanvas.remove();
      clearLabels();
    }
    canvas = fxCanvas = ctx = fx = null;
  }

  Fx.register("specimen", {
    start: function (c) {
      try {
        init(c);
      } catch (err) {
        // If anything goes wrong, hide the effect; the text still works.
        cleanup();
        if (window.console) console.error(err);
      }
    },
    stop: cleanup
  });
})();
