/* theme.js: the theme picker, and loading and stopping each theme's effect.
 *
 * - Colors and fonts come from style.css ([data-theme="..."]); the head
 *   script in index.html has already set data-theme before the first paint.
 * - A theme's effect is its own classic script. Only the chosen theme's
 *   script is loaded. It registers itself with Fx.register(name, {start, stop}).
 * - Switching themes calls the old effect's stop(), then (after a short wait,
 *   so arrow-keying through the picker does not load everything) loads and
 *   starts the new one.
 *
 * To add a theme: add it to THEMES below and to the head script's FONTS in
 * index.html, add an <option> to the picker, and a block in style.css.
 */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- The registry ----------
   * script: file to load (null = no effect)    libs: script URLs to load first
   * font:   the heading font to wait for before starting the effect */
  var THEMES = {
    specimen: { label: "Specimen", script: "neurons.js", libs: [], font: '800 72px "Recursive"' },
    plain:    { label: "Plain",    script: null,         libs: [], font: '600 72px "Source Serif 4"' },
    party:    { label: "Party",    script: "themes/party.js", libs: [], font: '800 72px "Bricolage Grotesque"' },
    swarm:    { label: "Swarm",    script: "themes/swarm.js", libs: [], font: '800 72px "Alegreya"' },
    generations: { label: "Generations", script: "themes/generations.js", font: '800 72px "Overpass"',
                libs: [
                  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js",
                  "https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js"
                ] },
    lens:     { label: "Lens",     script: "themes/lens.js", libs: [], font: '800 72px "Atkinson Hyperlegible Next"' },
    dive:     { label: "Dive",     script: "themes/dive.js", font: '800 72px "Recursive"',
                libs: [
                  "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js",
                  "https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js",
                  "themes/dive-stations.js",
                  "themes/dive-sound.js"
                ] }
  };

  var registered = {};
  window.Fx = {
    register: function (name, def) { registered[name] = def; }
  };

  var reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
  var phoneMQ = matchMedia("(max-width: 640px)");
  var DEBOUNCE_MS = 250;      // wait this long after a picker change before loading an effect
  var FONT_WAIT_MS = 2500;    // never wait longer than this for the heading font

  var token = 0;              // bumped on every switch; old async steps check it
  var current = null;         // { id, fx, ac }
  var startTimer = 0;
  var scripts = {};           // src -> promise, so each file loads once

  var heroSlot = document.getElementById("hero-fx");
  var pageSlot = document.getElementById("page-fx");
  var hud = document.querySelector(".hud");
  var hintEl = document.getElementById("fx-hint");
  var hintDefault = hintEl ? hintEl.textContent : "";
  var picker = document.getElementById("theme");
  var live = document.getElementById("theme-live");

  /* ---------- Helpers ---------- */
  function themeId() {
    var t = root.getAttribute("data-theme");
    return THEMES.hasOwnProperty(t) ? t : "specimen";
  }

  function loadScript(src) {
    if (scripts[src]) return scripts[src];
    scripts[src] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { delete scripts[src]; s.remove(); reject(new Error("Could not load " + src)); };
      document.head.appendChild(s);
    });
    return scripts[src];
  }

  // Add a theme's font link if the head script did not (a switch after load).
  function ensureFont(id) {
    var fonts = window.THEME_FONTS || {};
    var link = document.querySelector('link[data-font="' + id + '"]');
    if (!link && fonts[id]) {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = fonts[id];
      link.setAttribute("data-font", id);
      document.head.appendChild(link);
    }
    return link;
  }

  // Resolves when the theme's font CSS is in and its heading font is usable,
  // or after FONT_WAIT_MS, whichever comes first. Never rejects.
  function fontReady(id) {
    return new Promise(function (resolve) {
      var done = false;
      var wait = setTimeout(finish, FONT_WAIT_MS);
      function finish() { if (!done) { done = true; clearTimeout(wait); resolve(); } }
      var link = ensureFont(id);
      var sheet = link && !link.sheet ? new Promise(function (r) {
        link.addEventListener("load", r);
        link.addEventListener("error", r);
      }) : Promise.resolve();
      sheet.then(function () {
        if (document.fonts && document.fonts.load) return document.fonts.load(THEMES[id].font);
      }).then(finish, finish);
    });
  }

  function emptySlots() {
    [heroSlot, pageSlot, hud].forEach(function (el) { if (el) el.textContent = ""; });
    if (hintEl) { hintEl.classList.remove("on"); hintEl.textContent = hintDefault; }
  }

  /* ---------- Stop and start ---------- */
  function stopCurrent() {
    clearTimeout(startTimer);
    var c = current;
    current = null;
    if (c) {
      try { c.fx.stop(); } catch (e) { if (window.console) console.error(e); }
      try { c.ac.abort(); } catch (e) {}
    }
    emptySlots();
  }

  function fail(err) {
    stopCurrent();
    root.classList.add("fx-off");
    // A missing WebGL is a planned fallback, not a bug: say so quietly.
    if (window.console) {
      if (err && /WebGL is not available/.test(err.message || "")) console.info(err.message);
      else console.error(err);
    }
  }

  function startEffect(id, tok) {
    var def = THEMES[id];
    root.classList.remove("fx-off");
    if (!def.script) { root.classList.add("fx-off"); return; }       // Plain: nothing to run
    if (typeof AbortController === "undefined") { root.classList.add("fx-off"); return; }

    var chain = def.libs.reduce(function (p, src) {
      return p.then(function () { return loadScript(src); });
    }, Promise.resolve());
    chain.then(function () { return loadScript(def.script); })
      .then(function () { return tok === token ? fontReady(id) : null; })
      .then(function () {
        if (tok !== token) return;                                    // a newer switch won
        var fx = registered[id];
        if (!fx) throw new Error("Theme script did not register: " + id);
        var ac = new AbortController();
        current = { id: id, fx: fx, ac: ac };
        var ctx = {
          heroSlot: heroSlot, pageSlot: pageSlot, hud: hud,
          reduced: reduceMQ.matches,
          phone: phoneMQ.matches,
          signal: ac.signal,
          sound: { on: false, play: function () {} },
          hint: function (text) { if (hintEl && tok === token) hintEl.textContent = text; },
          ready: function () { if (hintEl && tok === token) hintEl.classList.add("on"); }
        };
        try {
          var res = fx.start(ctx);
          // An effect may start asynchronously (Dive imports Three.js): catch that too.
          if (res && res.then) res.then(null, function (err) { if (tok === token) fail(err); });
        } catch (err) { fail(err); }
      })
      .catch(function (err) { if (tok === token) fail(err); });
  }

  // Switch to a theme. `wait` delays loading and starting the effect.
  function apply(id, wait) {
    if (!THEMES.hasOwnProperty(id)) id = "specimen";
    token++;
    var tok = token;
    stopCurrent();
    root.setAttribute("data-theme", id);
    ensureFont(id);
    if (picker && picker.value !== id) picker.value = id;
    if (wait) {
      startTimer = setTimeout(function () { startEffect(id, tok); }, wait);
    } else {
      startEffect(id, tok);
    }
  }

  /* ---------- The picker ---------- */
  if (picker) {
    picker.value = themeId();
    picker.addEventListener("change", function () {
      var id = picker.value;
      try { localStorage.setItem("theme", id); } catch (e) {}
      if (live && THEMES[id]) live.textContent = "Theme: " + THEMES[id].label;
      apply(id, DEBOUNCE_MS);
    });
  }

  // A change of the reduced-motion setting restarts the effect in the new mode.
  var onReduce = function () { apply(themeId(), 0); };
  if (reduceMQ.addEventListener) reduceMQ.addEventListener("change", onReduce);
  else if (reduceMQ.addListener) reduceMQ.addListener(onReduce);

  // Start the theme the head script chose.
  apply(themeId(), 0);
})();
