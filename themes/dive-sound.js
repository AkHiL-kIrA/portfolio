/* themes/dive-sound.js: Dive's sound. Web Audio only, no files.
 *
 * ON by default (owner decision). Browsers only allow audio after a click, tap or key press,
 * so it starts on the first one. A very quiet low hum, and a soft tick on a spike near the
 * camera or on a click. A visible mute button in the header remembers the choice.
 *
 *   var snd = DiveSound.create({ signal });  snd.tick(0..1, pan -1..1);  snd.hum(0..1);  snd.destroy();
 *
 * destroy() closes the AudioContext, removes the button and the listeners.
 */
(function () {
  "use strict";

  var KEY = "dive-sound";           // localStorage: "off" when muted

  function readMuted() { try { return localStorage.getItem(KEY) === "off"; } catch (e) { return false; } }
  function saveMuted(m) { try { localStorage.setItem(KEY, m ? "off" : "on"); } catch (e) {} }

  var ICON_ON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.4 6.6a7.5 7.5 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var ICON_OFF = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5z" fill="currentColor"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function create(opts) {
    var sig = opts.signal;
    var me = { muted: readMuted(), ctx: null, dead: false };
    var master = null, humGain = null, humFilter = null, nodes = [], lastTick = 0;
    var AC = window.AudioContext || window.webkitAudioContext;

    /* ---- the button ---- */
    var host = opts.host || document.querySelector("header.top");
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "dive-snd";
    btn.innerHTML = '<span class="dive-snd-ico"></span><span class="dive-snd-txt"></span>';
    var ico = btn.firstChild, txt = btn.lastChild;
    function paint() {
      btn.setAttribute("aria-pressed", me.muted ? "false" : "true");
      btn.setAttribute("aria-label", "Sound");
      ico.innerHTML = me.muted ? ICON_OFF : ICON_ON;
      txt.textContent = me.muted ? "Sound off" : "Sound on";
      btn.title = me.muted ? "Turn the sound on" : "Mute the sound";
    }
    paint();
    if (host) {
      var pick = host.querySelector(".theme-pick");
      host.insertBefore(btn, pick || null);
    }
    btn.addEventListener("click", function () {
      me.muted = !me.muted; saveMuted(me.muted); paint(); apply();
      if (!me.muted) { ensure(); me.tick(0.9, 0); }
    }, { signal: sig });

    /* ---- the audio graph (built on the first user gesture) ---- */
    function ensure() {
      if (me.dead || !AC) return;
      if (!me.ctx) {
        try { me.ctx = new AC(); } catch (e) { me.ctx = null; return; }
        var c = me.ctx;
        master = c.createGain(); master.gain.value = me.muted ? 0 : 1; master.connect(c.destination);
        // the hum: two slightly detuned low sines through a low-pass, with a slow swell
        humFilter = c.createBiquadFilter(); humFilter.type = "lowpass"; humFilter.frequency.value = 220; humFilter.Q.value = 0.4;
        humGain = c.createGain(); humGain.gain.value = 0;
        humFilter.connect(humGain); humGain.connect(master);
        [55, 55.45, 82.4].forEach(function (f, i) {
          var o = c.createOscillator(); o.type = "sine"; o.frequency.value = f;
          var g = c.createGain(); g.gain.value = i === 2 ? 0.12 : 0.5;
          o.connect(g); g.connect(humFilter); o.start(); nodes.push(o, g);
        });
        var lfo = c.createOscillator(); lfo.frequency.value = 0.07;
        var lg = c.createGain(); lg.gain.value = 60;
        lfo.connect(lg); lg.connect(humFilter.frequency); lfo.start(); nodes.push(lfo, lg);
        me.hum(0.5);
      }
      if (me.ctx.state === "suspended" && !document.hidden) { try { me.ctx.resume(); } catch (e) {} }
    }
    function apply() {
      if (!me.ctx || !master) return;
      master.gain.setTargetAtTime(me.muted ? 0 : 1, me.ctx.currentTime, 0.08);
    }

    // First click, tap or key starts the audio (the rule browsers have).
    var gestures = ["pointerdown", "keydown", "touchend"];
    function onGesture() { ensure(); }
    gestures.forEach(function (n) { window.addEventListener(n, onGesture, { signal: sig, passive: true, capture: true }); });
    document.addEventListener("visibilitychange", function () {
      if (!me.ctx) return;
      if (document.hidden) { try { me.ctx.suspend(); } catch (e) {} }
      else { try { me.ctx.resume(); } catch (e) {} }
    }, { signal: sig });

    /* ---- sounds ---- */
    // Level of the hum, 0..1 (a little fuller deeper in the tissue). Very quiet on purpose.
    me.hum = function (v) {
      if (!me.ctx || !humGain) return;
      humGain.gain.setTargetAtTime(0.02 + 0.03 * Math.max(0, Math.min(1, v)), me.ctx.currentTime, 0.6);
    };
    // A soft tick: a short sine blip with a quick decay. vol 0..1, pan -1..1, note picks the pitch.
    me.tick = function (vol, pan, note) {
      var c = me.ctx;
      if (me.dead || me.muted || !c || c.state !== "running" || vol <= 0.01) return;
      var now = c.currentTime;
      if (now - lastTick < 0.045) return;             // never a machine-gun of ticks
      lastTick = now;
      var scale = [0, 3, 5, 7, 10, 12];               // minor pentatonic: stays pleasant
      var f = 660 * Math.pow(2, scale[(note === undefined ? Math.floor(Math.random() * scale.length) : note) % scale.length] / 12);
      var o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(f * 1.5, now); o.frequency.exponentialRampToValueAtTime(f, now + 0.03);
      var peak = 0.05 * Math.min(1, vol);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(peak, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      var out = g;
      if (c.createStereoPanner) { var p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan || 0)); g.connect(p); out = p; }
      o.connect(g); out.connect(master);
      o.start(now); o.stop(now + 0.2);
      o.onended = function () { try { o.disconnect(); g.disconnect(); out.disconnect(); } catch (e) {} };
    };

    me.destroy = function () {
      me.dead = true;
      nodes.forEach(function (n) { try { if (n.stop) n.stop(); n.disconnect(); } catch (e) {} });
      nodes = [];
      if (btn.parentNode) btn.parentNode.removeChild(btn);
      var c = me.ctx; me.ctx = null; master = humGain = humFilter = null;
      if (c) { try { c.close(); } catch (e) {} }
    };
    return me;
  }

  window.DiveSound = { create: create };
})();
