/* themes/party.js: the Party theme's effect. Canvas 2D, no library.
 *
 * The hero is a dubbing "rythmo band": hand-lettered lines scroll right to left
 * past a fixed sync bar, one band per player. Click or tap a band to say the word
 * at the bar (a short synthesized voice blip, a flipped word, and a tick that
 * scrolls away with the text). Sound is ON by default, starts on the first click,
 * tap or key press, and has a visible mute in the header (saved as localStorage.sound).
 *
 * TO REWRITE THE SCENE: edit SCRIPT below. Each entry is [player, "line"].
 * Players: 0 coral, 1 mint, 2 sky, 3 pink, 4 lemon.
 *
 * Remove this theme: delete this file, its line in theme.js, its <option> and
 * font in index.html, and its block in style.css.
 */
(function () {
  "use strict";

  var INK = "#1B1340", PAPER = "#FBF7FF";
  var PLAYERS = [
    { c: "#FF7A66", f: 150 },   // coral
    { c: "#3FD9B0", f: 185 },   // mint
    { c: "#72B7FF", f: 220 },   // sky
    { c: "#FF8CC6", f: 260 },   // pink
    { c: "#FFD84D", f: 310 }    // lemon
  ];
  var SCRIPT = [
    [0, "Captain, the fly found the fruit."],
    [1, "Impossible. It only has a hundred and forty thousand neurons."],
    [0, "That's all it needed."],
    [2, "Meanwhile, car seven crashed again."],
    [3, "Then we breed car eight."],
    [4, "Wait, is that my voice in the movie?"],
    [1, "Everyone's voice is in the movie."],
    [0, "Does the fly know it is being filmed?"],
    [1, "It knows about fruit. Mostly fruit."],
    [3, "Car eight is going very well."],
    [2, "Car eight has just hit a wall."],
    [3, "Then we breed car nine."],
    [4, "Sai says it sounds better with headphones."],
    [0, "Noted. Roll the next take."],
    [4, "Is it still rolling? It is still rolling."],
    [3, "I was told there would be snacks."],
    [4, "There are snacks. They are fruit."],
    [2, "Take twelve. Everybody look busy."],
    [1, "Quiet on the set, please."],
    [2, "The projects are just below."]
  ];
  var SYL_EXC = { being: 2, going: 2, meanwhile: 2, everyone: 3, "everyone's": 3 };
  var ICON_ON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.4 6.6a7.5 7.5 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var ICON_OFF = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function syl(word) {
    var w = word.toLowerCase().replace(/[^a-z']/g, "");
    if (SYL_EXC[w]) return SYL_EXC[w];
    w = w.replace(/'/g, "").replace(/(?:[^laeiouy]es|[^tdlaeiouy]ed|[^laeiouy]e)$/, "").replace(/([aeiouy]l)e$/, "$1").replace(/^y/, "");
    var m = w.match(/[aeiouy]{1,2}/g);
    return Math.max(1, m ? m.length : 1);
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  var cleanup = null;

  function start(ctx) {
    var dead = false, raf = 0, last = 0, onscreen = true, pos = 0;
    var timers = [], ro = null, io = null;
    var reduced = ctx.reduced;
    var coarse = ctx.phone || (window.matchMedia && matchMedia("(pointer: coarse)").matches);
    var sig = ctx.signal;
    var slot = ctx.heroSlot;

    function later(fn, ms) {
      var id = setTimeout(function () {
        var i = timers.indexOf(id); if (i >= 0) timers.splice(i, 1);
        if (!dead) fn();
      }, ms);
      timers.push(id);
      return id;
    }

    /* ---------------- sound ---------------- */
    var AC = window.AudioContext || window.webkitAudioContext;
    var snd = { muted: false, ac: null, master: null, active: 0 };
    try { snd.muted = localStorage.getItem("sound") === "off"; } catch (e) {}
    var host = document.querySelector("header.top");
    var takeBtn = document.createElement("button");
    takeBtn.type = "button"; takeBtn.className = "party-take"; takeBtn.textContent = "Say the line";
    var hintEl = document.getElementById("fx-hint");
    if (hintEl && hintEl.parentNode) hintEl.parentNode.insertBefore(takeBtn, hintEl);
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "party-snd";
    btn.innerHTML = '<span class="party-snd-ico"></span><span class="party-snd-txt"></span>';
    function paint() {
      btn.setAttribute("aria-pressed", snd.muted ? "true" : "false");
      btn.firstChild.innerHTML = snd.muted ? ICON_OFF : ICON_ON;
      btn.lastChild.textContent = snd.muted ? "Sound off" : "Sound on";
      btn.title = snd.muted ? "Turn the sound on" : "Mute the sound";
    }
    paint();
    if (host) host.insertBefore(btn, host.querySelector(".theme-pick"));

    function ensureAudio() {
      if (dead || !AC) return;
      if (!snd.ac) {
        try { snd.ac = new AC(); } catch (e) { snd.ac = null; return; }
        var c = snd.ac;
        var comp = c.createDynamicsCompressor();
        snd.master = c.createGain();
        snd.master.gain.value = snd.muted ? 0 : 1;
        snd.master.connect(comp); comp.connect(c.destination);
      }
      if (snd.ac.state === "suspended" && !document.hidden) { try { snd.ac.resume(); } catch (e) {} }
    }
    // One voice blip: a sawtooth gliding down 15%, through two vowel formants.
    function voice(f, t) {
      var c = snd.ac;
      var o = c.createOscillator(), env = c.createGain(), a = c.createBiquadFilter(), b = c.createBiquadFilter(), out = c.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.85, t + 0.16);
      a.type = "bandpass"; a.frequency.value = 800; a.Q.value = 8;
      b.type = "bandpass"; b.frequency.value = 1200; b.Q.value = 10;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.12, t + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      out.gain.value = 6;                       // makes up for the narrow filters
      o.connect(env); env.connect(a); env.connect(b); a.connect(out); b.connect(out); out.connect(snd.master);
      snd.active++;
      o.onended = function () { snd.active--; try { o.disconnect(); env.disconnect(); a.disconnect(); b.disconnect(); out.disconnect(); } catch (e) {} };
      o.start(t); o.stop(t + 0.22);
    }
    function say(player, n) {
      if (snd.muted || !snd.ac || snd.ac.state === "closed" || snd.active > 24) return;
      var t = snd.ac.currentTime + 0.01;
      for (var i = 0; i < Math.min(n, 6); i++) voice(PLAYERS[player].f, t + i * 0.09);
    }
    btn.addEventListener("click", function () {
      snd.muted = !snd.muted;
      try { localStorage.setItem("sound", snd.muted ? "off" : "on"); } catch (e) {}
      paint(); ensureAudio();
      if (snd.master) snd.master.gain.setTargetAtTime(snd.muted ? 0 : 1, snd.ac.currentTime, 0.05);
      if (!snd.muted) say(2, 1);
    }, { signal: sig });
    ["pointerdown", "keydown", "touchend"].forEach(function (n) {
      window.addEventListener(n, ensureAudio, { signal: sig, passive: true, capture: true });
    });

    /* ---------------- drawing ---------------- */
    var canvas = document.createElement("canvas");
    var g = canvas.getContext("2d");
    var W = 0, H = 0, D = 1, G = null, barX = 0, fs = 25, FONT = "";
    var lines = [], bandInfo = [], cuts = [], ticks = [], bandLines = [], cur = [], marks = [], takeN = 0;
    var BASE = 0.72, RULE = 0.8;

    function bandY(b) { return G.top + b * (G.h + G.gap); }

    function layout() {
      W = slot.clientWidth; H = slot.clientHeight;
      if (!W || !H) return false;
      D = Math.min(window.devicePixelRatio || 1, 2);
      var ph = W <= 640;
      G = ph ? { n: 3, h: 48, gap: 8, top: 14, speed: 85, bar: 0.22 }
             : { n: 5, h: 64, gap: 10, top: 24, speed: 120, bar: 0.28 };
      canvas.width = Math.round(W * D); canvas.height = Math.round(H * D);
      g.setTransform(D, 0, 0, D, 0, 0);
      barX = Math.round(W * G.bar);
      fs = Math.round(G.h * 0.62);
      FONT = '600 ' + fs + 'px "Shantell Sans", "Segoe Print", "Comic Sans MS", cursive';
      g.font = FONT;

      lines = []; bandLines = []; ticks = []; marks = []; bandInfo = [];
      for (var b = 0; b < G.n; b++) bandLines.push([]);
      SCRIPT.forEach(function (s) {
        var toks = s[1].split(" "), words = [], x = 0;
        toks.forEach(function (t, j) {
          var sy = syl(t), dur = sy * 0.21 * (j === toks.length - 1 ? 1.4 : 1);
          var nat = g.measureText(t).width || 1;
          var w = Math.max(dur * G.speed, nat * 0.85);       // a word's slot is how long it is spoken
          if (j) x += 0.08 * G.speed;
          var sx = clamp(w / nat, 0.85, 1.3);
          words.push({ t: t, sy: sy, x: x, w: w, sx: sx, gw: nat * sx });   // spare time becomes gap after the word
          x += w;
        });
        var ln = { p: s[0], band: s[0] % G.n, words: words, w: Math.ceil(x) + 4, start: 0 };
        ln.cv = paintLine(ln);
        lines.push(ln); bandLines[ln.band].push(ln);
      });
      // every band has its own queue, so all five carry lettering at the bar at once
      var minL = W * 1.2 + barX;
      for (b = 0; b < G.n; b++) {
        var list = bandLines[b], sum = 0, cursor = 0;
        list.forEach(function (ln) { sum += ln.w; });
        var gp = Math.max(0.5 * G.speed, (minL - sum) / list.length);
        list.forEach(function (ln) { ln.start = cursor; cursor += ln.w + gp; });
        bandInfo.push({ L: cursor, off: (b * 0.37 % 1) * cursor });
      }
      cuts = [];
      var seq = [15, 13, 17, 12, 18, 14], acc = 0, i = 0, cl = bandInfo[0].L;
      while ((acc += seq[i++ % 6] * G.speed) < cl - 4 * G.speed) cuts.push(acc);
      cur = []; for (b = 0; b < G.n; b++) cur.push(0);
      return true;
    }

    // Each line is lettered once to its own small canvas.
    function paintLine(ln) {
      var cv = document.createElement("canvas");
      cv.width = Math.ceil(ln.w * D); cv.height = Math.ceil(G.h * D);
      var c = cv.getContext("2d");
      c.scale(D, D); c.font = FONT;
      ln.words.forEach(function (w) {
        c.fillStyle = "rgba(27,19,64,.12)"; c.fillRect(w.x + 2, Math.round(G.h * RULE), w.w, 1);   // the ruled baseline
        c.fillStyle = INK;
        c.save(); c.translate(w.x + 2, Math.round(G.h * BASE)); c.scale(w.sx, 1); c.fillText(w.t, 0, 0); c.restore();
        if (w.w - w.gw > G.h * 0.35) { c.fillStyle = INK; c.fillRect(w.x + 2 + w.gw + 3, Math.round(G.h * BASE) - 3, w.w - w.gw - 6, 2); }   // held sound
      });
      return cv;
    }

    function bp(b) { return pos + bandInfo[b].off; }
    function cyc(b, start, w) { var L = bandInfo[b].L; return Math.ceil((-w - 8 - (barX + start - bp(b))) / L); }
    function snap(x) { return Math.round(x * D) / D; }

    // Word 'w' flipped: an Ink block behind it, lettering in the band colour.
    function drawFlip(w, x, y, colour, alpha) {
      g.globalAlpha = alpha;
      g.fillStyle = INK; g.fillRect(snap(x - 3), y, w.gw + 6, G.h);
      g.fillStyle = colour;
      g.save(); g.translate(snap(x), y + Math.round(G.h * BASE)); g.scale(w.sx, 1); g.fillText(w.t, 0, 0); g.restore();
      g.globalAlpha = 1;
    }

    function drawBands() {
      g.clearRect(0, 0, W, H);
      for (var b = 0; b < G.n; b++) { g.fillStyle = PLAYERS[b].c; g.fillRect(0, bandY(b), W, G.h); }
    }
    function drawBar() {
      g.fillStyle = PAPER;
      g.fillRect(barX - 1, G.top - 10, 2, bandY(G.n - 1) + G.h + 10 - (G.top - 10));
    }

    function draw(now) {
      drawBands();
      g.font = FONT;
      var i, k, x;
      for (i = 0; i < lines.length; i++) {
        var ln = lines[i], y = bandY(ln.band), L = bandInfo[ln.band].L, pb = bp(ln.band);
        for (k = cyc(ln.band, ln.start, ln.w); ; k++) {
          x = barX + ln.start + k * L - pb;
          if (x > W) break;
          g.drawImage(ln.cv, snap(x), y, ln.cv.width / D, ln.cv.height / D);
        }
      }
      // scene cuts
      g.fillStyle = "rgba(251,247,255,.4)";
      var top = G.top, hgt = bandY(G.n - 1) + G.h - top;
      for (i = 0; i < cuts.length; i++) {
        for (k = Math.ceil((-9 - (barX + cuts[i] - pos)) / bandInfo[0].L); ; k++) {
          x = barX + cuts[i] + k * bandInfo[0].L - pos;
          if (x > W) break;
          g.fillRect(Math.round(x * D) / D, top, 1, hgt);
        }
      }
      // takes: flipped word, and the tick that travels with the text
      for (i = ticks.length - 1; i >= 0; i--) {
        var t = ticks[i];
        x = barX + t.x0 - pos;
        if (x + t.w < -10 || (!t.word && now - t.born > 4000)) { ticks.splice(i, 1); continue; }
        var age = now - t.born;
        if (age < 700 && t.word) drawFlip(t.word, x, bandY(t.band), PLAYERS[t.band].c, age < 500 ? 1 : 1 - (age - 500) / 200);
        g.fillStyle = PAPER; g.fillRect(snap(x), bandY(t.band) - 10, 2, 8);
      }
      drawBar();
    }

    function drawStill(now) {
      drawBands();
      g.font = FONT;
      for (var b = 0; b < G.n; b++) {
        var list = bandLines[b]; if (!list.length) continue;
        var ln = list[cur[b] % list.length], wi = Math.min(1, ln.words.length - 1), w = ln.words[wi];
        var x = barX - (w.x + 2 + w.gw / 2), y = bandY(b);
        g.drawImage(ln.cv, snap(x), y, ln.cv.width / D, ln.cv.height / D);
        if (marks[b] && marks[b] > now) drawFlip(w, x + w.x + 2, y, PLAYERS[b].c, 1);
      }
      drawBar();
    }

    /* ---------------- frame loop ---------------- */
    function frame(ts) {
      raf = 0;
      if (dead) return;
      var dt = last ? Math.min(0.1, (ts - last) / 1000) : 0;
      last = ts;
      pos += dt * G.speed;
      draw(ts);
      sched();
    }
    function sched() {
      if (dead || raf) return;
      if (!reduced && onscreen && !document.hidden) raf = requestAnimationFrame(frame);
      else last = 0;
    }

    /* ---------------- interaction ---------------- */
    function bandAt(y) {
      for (var b = 0; b < G.n; b++) { var by = bandY(b); if (y >= by && y <= by + G.h) return b; }
      return -1;
    }
    // The word nearest the sync bar on a band, if within 60px.
    function nearBar(band) {
      var best = null, bd = 61, L = bandInfo[band].L, pb = bp(band);
      bandLines[band].forEach(function (ln) {
        for (var k = cyc(band, ln.start, ln.w); k < cyc(band, ln.start, ln.w) + 2; k++) {
          var lx = barX + ln.start + k * L - pb;
          ln.words.forEach(function (w) {
            var a = lx + 2 + w.x, b = a + w.gw;
            var d = barX < a ? a - barX : barX > b ? barX - b : 0;
            if (d < bd) { bd = d; best = { ln: ln, w: w, d: d, x0: a - barX + pos }; }
          });
        }
      });
      return best;
    }
    // Say the word at the bar on band b. A miss still answers: a blip and a tick at the bar.
    function take(b) {
      var now = performance.now();
      if (reduced) {
        var list = bandLines[b];
        cur[b] = (cur[b] + 1) % list.length;
        var ln = list[cur[b]], w = ln.words[Math.min(1, ln.words.length - 1)];
        marks[b] = now + 1000;
        drawStill(now);
        later(function () { drawStill(performance.now()); }, 1020);
        say(b, w.sy);
        return;
      }
      var hit = nearBar(b);
      if (!hit) {
        ticks.push({ band: b, x0: pos, w: 2, word: null, born: now });
        say(b, 1);
      } else {
        ticks.push({ band: b, x0: hit.x0, w: hit.w.gw, word: hit.w, born: now });
        say(b, hit.w.sy);
      }
      if (ticks.length > 40) ticks.shift();
    }
    canvas.addEventListener("click", function (e) {
      if (!G) return;
      var r = canvas.getBoundingClientRect();
      var b = bandAt(e.clientY - r.top);
      if (b >= 0) take(b);
    }, { signal: sig });
    // Keyboard path: the band with a word closest to the bar (or, still, the next band in turn).
    takeBtn.addEventListener("click", function () {
      if (!G) return;
      var best = takeN++ % G.n, bd = 1e9;
      if (!reduced) for (var b = 0; b < G.n; b++) { var h = nearBar(b); if (h && h.d < bd) { bd = h.d; best = b; } }
      take(best);
    }, { signal: sig });
    canvas.addEventListener("pointermove", function (e) {
      if (!G) return;
      var r = canvas.getBoundingClientRect();
      canvas.style.cursor = bandAt(e.clientY - r.top) >= 0 ? "pointer" : "";
    }, { signal: sig });

    /* ---------------- start and stop ---------------- */
    document.addEventListener("visibilitychange", function () {
      if (snd.ac) { try { document.hidden ? snd.ac.suspend() : snd.ac.resume(); } catch (e) {} }
      if (!document.hidden) sched();
    }, { signal: sig });

    function relayout() {
      if (!layout()) return;
      if (reduced) drawStill(performance.now()); else draw(performance.now());
      sched();
    }

    cleanup = function () {
      dead = true;
      if (raf) cancelAnimationFrame(raf); raf = 0;
      timers.forEach(clearTimeout); timers = [];
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      if (btn.parentNode) btn.parentNode.removeChild(btn);
      if (takeBtn.parentNode) takeBtn.parentNode.removeChild(takeBtn);
      var c = snd.ac; snd.ac = null; snd.master = null;
      if (c) { try { c.close(); } catch (e) {} }
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };

    var fontP = document.fonts && document.fonts.load
      ? Promise.race([document.fonts.load('600 25px "Shantell Sans"', "Aa"), new Promise(function (r) { later(r, 2000); })])
      : Promise.resolve();
    return fontP.catch(function () {}).then(function () {
      if (dead) return;
      slot.appendChild(canvas);
      if (!layout()) { slot.removeChild(canvas); throw new Error("Party: hero has no size"); }
      ctx.hint(coarse ? "Or tap a band." : "Or click a band.");
      if (reduced) drawStill(performance.now()); else draw(performance.now());
      ctx.ready();
      if (window.ResizeObserver) {
        var timer = 0;
        ro = new ResizeObserver(function () { clearTimeout(timer); timer = later(relayout, 120); });
        ro.observe(slot);
      }
      if (window.IntersectionObserver) {
        io = new IntersectionObserver(function (en) { onscreen = en[0].isIntersecting; sched(); });
        io.observe(slot);
      }
      sched();
    });
  }

  window.Fx.register("party", {
    sound: true,
    start: start,
    stop: function () { if (cleanup) { cleanup(); cleanup = null; } }
  });
})();
