/* themes/dive.js: the "Dive" theme. The page is a piece of brain tissue in fog;
 * scrolling flies a camera into one neuron, through its cell body and down its
 * axon. The real HTML text stays on flat panels on top (see style.css, DIVE).
 *
 * Loaded by theme.js only when Dive is picked, after GSAP and Lenis. Three.js is loaded here with import() (the import map is in index.html).
 *
 * Everything 3D is made in code: no model files, no textures.
 *
 * Contract: Fx.register("dive", { start(ctx), stop() }). stop() undoes everything:
 * rAF, timers, listeners (via ctx.signal), observers, GSAP, Lenis, and every
 * Three.js geometry, material, render target and the renderer itself.
 *
 * BUILD PASS 1 (this file): tissue assembling from particles, into the soma,
 * down the axon, pointer-reactive hero, corner labels, cut mode (reduced motion),
 * no-WebGL fallback.
 * PASS 2: the stations (themes/dive-stations.js), sound (themes/dive-sound.js),
 * the long pull-back with its wave of light and beacons, the footer release, and
 * Dive lite (levels 0 to 2, see applyLevel). Anti-aliasing is never dropped.
 */
(function () {
  "use strict";

  var COL = {
    near: "#0C1016", far: "#1A232E", ink: "#E9EEF5", faded: "#A3AEBD",
    spike: "#FF6FA3", calcium: "#FFE3C2", tube: "#3A4A63", tubeHi: "#A9BCD6", soma: "#7C8DA8"
  };
  var MAX_N = 48;                       // size of the per-neuron uniform arrays

  // The seven stops of the route (corner label text). Only the words are real; see 10.4.
  var STOPS = [
    "In the tissue", "Inside a cell body", "Down the axon",
    "At a synapse: FlyBrain", "At a synapse: self-driving cars", "At a synapse: Dub Party",
    "Pulling back", "The whole network"
  ];

  var live = null;                      // the running instance, if any

  Fx.register("dive", {
    start: function (ctx) {
      var s = live = { ctx: ctx, stopped: false, timers: [], raf: 0 };
      return init(s);
    },
    stop: function () {
      if (live) { var s = live; live = null; teardown(s); }
    }
  });

  /* ======================================================================
   * Start up
   * ==================================================================== */
  async function init(s) {
    var ctx = s.ctx;
    // Check WebGL first, so a browser without it does not download Three.js (and logs nothing noisy).
    var probe = document.createElement("canvas");
    var pgl = probe.getContext("webgl2") || probe.getContext("webgl");
    if (!pgl) throw new Error("Dive: WebGL is not available");
    var lose = pgl.getExtension("WEBGL_lose_context");      // free the probe's context at once
    if (lose) lose.loseContext();
    probe = pgl = null;
    var T = await import("three");
    var mods = await Promise.all([
      import("three/addons/postprocessing/EffectComposer.js"),
      import("three/addons/postprocessing/RenderPass.js"),
      import("three/addons/postprocessing/UnrealBloomPass.js"),
      import("three/addons/postprocessing/OutputPass.js"),
      import("three/addons/postprocessing/ShaderPass.js"),
      import("three/addons/shaders/FXAAShader.js")
    ]);
    if (s.stopped) return;
    s.T = T;
    if (window.__DIVE_DEBUG) { window.__dive = s; s.dbg = { routeK: routeK }; }     // test hook, harmless otherwise
    s.mods = { EffectComposer: mods[0].EffectComposer, RenderPass: mods[1].RenderPass,
               UnrealBloomPass: mods[2].UnrealBloomPass, OutputPass: mods[3].OutputPass,
               ShaderPass: mods[4].ShaderPass, FXAAShader: mods[5].FXAAShader };

    s.cut = !!ctx.reduced;                                   // "cut mode" (10.7)
    s.phone = !!ctx.phone;                                   // interim "lite" (pass 2 refines)
    s.slot = ctx.pageSlot;

    makeRenderer(s);                                         // throws if there is no WebGL
    if (s.stopped) return;
    makeScene(s);
    buildNetwork(s);
    buildRoute(s);
    if (window.DiveStations) DiveStations.build(s);          // PASS 2: FlyBrain, cars, Dub Party, beacons
    makeHud(s);
    makePost(s);
    resize(s);
    wire(s);
    if (window.DiveSound) s.snd = DiveSound.create({ signal: ctx.signal });
    // Dive lite: phones and weak devices start at level 1; a slow frame rate pushes it further (see watchFps).
    s.weak = s.phone || (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
    s.level = -1; applyLevel(s, s.weak ? 1 : 0);

    if (s.cut) { s.U.uAssemble.value = 1; s.U.uGlow.value = 1; s.U.uPAlpha.value = 0.4; }

    // First frame, then reveal (the loader's hint and the canvas fade-in).
    update(s, 0);
    draw(s);
    s.canvas.classList.add("on");
    ctx.hint("Scroll to dive in.");
    ctx.ready();
    s.hintOn = true;

    if (s.cut) return;
    intro(s);
    s.t0 = performance.now();
    s.lastActive = s.t0;
    s.lastTick = s.t0;
    s.raf = requestAnimationFrame(function (n) { frame(s, n); });
  }

  function makeRenderer(s) {
    var T = s.T;
    var r;
    try {
      r = new T.WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance" });
    } catch (e) { throw new Error("Dive: WebGL is not available (" + e.message + ")"); }
    if (!r || !r.getContext()) throw new Error("Dive: WebGL is not available");
    r.debug.checkShaderErrors = !!window.__DIVE_DEBUG;   // skips a sync compile check; keeps the console clean for visitors
    s.renderer = r;
    var dpr = window.devicePixelRatio || 1;
    s.prMove = Math.min(dpr, s.phone ? 1.5 : 1.25);            // while the camera moves
    s.prIdle = Math.min(dpr, 1.5);                             // while parked: sharper
    s.pr = s.prMove;
    r.setPixelRatio(s.pr);
    r.setClearColor(COL.near, 1);
    r.outputColorSpace = T.SRGBColorSpace;
    r.toneMapping = T.ACESFilmicToneMapping;          // darks stay dark, highlights roll off instead of clipping to flat pink
    r.toneMappingExposure = 1.15;
    s.canvas = r.domElement;
    s.canvas.setAttribute("aria-hidden", "true");
    s.slot.appendChild(s.canvas);
    // If the browser takes the GL context away, stop drawing instead of throwing.
    s.canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); s.lost = true; }, { signal: s.ctx.signal });
    s.canvas.addEventListener("webglcontextrestored", function () { s.lost = false; }, { signal: s.ctx.signal });
  }

  /* ======================================================================
   * Shaders
   * ==================================================================== */
  var GLSL_COMMON = [
    "uniform float uTime;",
    "uniform vec4 uState[" + MAX_N + "];",   // x: spike start time, y: flash 0..1, z: instant (cut mode)
    "uniform vec3 uLean[" + MAX_N + "];",    // spring offset of each neuron (pointer lean)
    "uniform float uLeanAmt;",
    "uniform float uAxonSpikes;",
    "uniform float uHero;",                   // 1 in the hero: cell 0 is the subject, the rest sit back
    "uniform float uInCell;",
    "uniform float uStAmt; uniform vec3 uStPos; uniform float uOut; uniform float uWide; uniform float uWaveD; uniform float uWaveAmt;",   // outside the axon / the wide view / a long wave of light along the axon                 // 1 while the camera is inside cell 0's body
    "float dimOf(float n) { return n < 0.5 ? 1.0 : mix(1.0, 0.55, uHero) * mix(1.0, 0.2, uInCell); }",
    "uniform vec3 uFarCol;",
    "uniform float uFogNear;",
    "uniform float uFogFar;",
    // kind: 0 dendrite, 1 axon, 2 main axon, 3 soma, 4 vesicle, 5 mote
    "float leanW(float kind, float dist) {",
    "  if (kind < 1.5) return 0.4 + 0.6 * smoothstep(0.0, 5.0, dist);",
    "  if (kind < 2.5) return 0.4 * (1.0 - smoothstep(2.0, 12.0, dist));",
    "  if (kind < 3.5) return 0.4;",
    "  return 0.0;",
    "}",
    "vec3 leanOf(float n, float kind, float dist) { return uLean[int(n + 0.5)] * leanW(kind, dist) * uLeanAmt; }",
    // How lit a point is: a spike starts at the soma and runs OUT along every branch at once.
    "float pulse(float n, float dist, float kind) {",
    "  vec4 s = uState[int(n + 0.5)];",
    "  float t = uTime - s.x;",
    "  if (s.z > 0.5) return t > 0.0 && t < 1.5 ? 0.65 * (1.0 - t / 1.5) : 0.0;",   // cut mode: lit at once
    "  if (t < 0.0 || t > 14.0) return 0.0;",
    "  bool ax = kind > 0.5 && kind < 2.5;",
    "  float front = t * (ax ? 16.0 : 8.0);",
    "  float w = ax ? 2.4 : 1.1;",
    "  float d = (dist - front) / w;",
    "  float band = exp(-d * d);",
    "  float wake = dist < front ? exp(-(front - dist) * 0.3) * 0.4 * exp(-t * 0.3) : 0.0;",
    "  return band + wake;",
    "}",
    "float waveAt(float dist) { float d = (dist - uWaveD) / 7.0; return uWaveAmt * exp(-d * d); }",
    "float hash31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }",
    "float vnoise(vec3 x) {",
    "  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);",
    "  return mix(mix(mix(hash31(i), hash31(i + vec3(1,0,0)), f.x), mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),",
    "             mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x), mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y), f.z);",
    "}",
    "float fogAmt(float depth) { return smoothstep(uFogNear, uFogFar, depth); }"
  ].join("\n");

  var BG_VERT = "void main() { gl_Position = vec4(position.xy, 0.9999, 1.0); }";
  var BG_FRAG = [
    "uniform vec2 uRes; uniform vec3 uNear; uniform vec3 uFar; uniform float uCx; uniform float uHaze;",
    "float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }",
    "void main() {",
    "  vec2 uv = gl_FragCoord.xy / uRes;",
    "  float d = length((uv - vec2(uCx, 0.52)) * vec2(uRes.x / uRes.y, 1.0));",
    "  float g = smoothstep(1.0, 0.0, d);",
    "  vec3 c = mix(uNear, uFar, g * g * uHaze);",
    "  c += (h(gl_FragCoord.xy) - 0.5) * 0.004;",         // dither, hides banding
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");

  var TUBE_VERT = GLSL_COMMON + [
    "attribute float aDist; attribute float aNeuron; attribute float aKind; attribute vec3 aCtr; attribute float aRad;",
    "uniform float uPx;",
    "varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vDist; varying float vNeu; varying float vKind; varying float vDepth; varying float vWire; varying float vPxR;",
    "void main() {",
    "  vec3 ln = leanOf(aNeuron, aKind, aDist);",
    // wire AA: a tube is never drawn thinner than ~0.7px; it widens to that and fades instead
    "  vec4 cv = viewMatrix * modelMatrix * vec4(aCtr + ln, 1.0);",
    "  float pxR = aRad * uPx / max(-cv.z, 0.1);",
    "  float grow = max(1.0, 0.7 / max(pxR, 1e-3));",
    "  vec3 p = aCtr + (position - aCtr) * grow + ln;",
    "  vWire = 1.0 / grow;",
    "  vPxR = pxR * grow;",                                              // on-screen radius, used to soften the rim on thin tubes
    "  vec4 wp = modelMatrix * vec4(p, 1.0);",
    "  vec4 mv = viewMatrix * wp;",
    "  vN = normalize(mat3(modelMatrix) * normal);",
    "  vV = cameraPosition - wp.xyz;",
    "  vW = wp.xyz; vDist = aDist; vNeu = aNeuron; vKind = aKind; vDepth = -mv.z;",
    "  gl_Position = projectionMatrix * mv;",
    "}"
  ].join("\n");
  var TUBE_FRAG = GLSL_COMMON + [
    "uniform vec3 uTube; uniform vec3 uTubeHi; uniform vec3 uSpike; uniform vec3 uCalcium; uniform float uGlow;",
    "varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vDist; varying float vNeu; varying float vKind; varying float vDepth; varying float vWire; varying float vPxR;",
    "void main() {",
    "  float fr = clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);",  // clamp: a value just below 0 made pow() NaN, and bloom spread it into a black frame
    "  float rim = pow(fr, 1.5);",
    "  float thin = smoothstep(3.0, 12.0, vPxR);",                       // thin tubes get a softer rim, so they read as smooth lines, not beads
    "  float rimS = pow(fr, mix(1.2, 2.8, thin));",                      // crisp bright edge, nearly clear face
    "  float nz = vnoise(vW * 1.6 + vec3(0.0, uTime * 0.04, 0.0));",
    "  float nz2 = vnoise(vW * 5.0);",
    "  vec3 base = mix(uTube, uTubeHi, rim) * (0.7 + 0.5 * nz + 0.25 * nz2);",
    "  float pl = pulse(vNeu, vDist, vKind);",
    "  if (vKind > 1.5 && vKind < 2.5) pl *= mix(smoothstep(4.0, 14.0, vDepth), 1.0, uOut);",   // inside the axon, cell 0's pulse must not light the walls around the camera (that was the pink flash)
    "  if (vKind > 1.5 && vKind < 2.5) {",
    "    float k = fract((vDist - uTime * 15.0) / 36.0);",
    "    float dd = (k - 0.5) * 36.0 / 1.8;",
    "    pl += uAxonSpikes * exp(-dd * dd) * smoothstep(4.0, 14.0, vDepth);",
    "    pl += waveAt(vDist) * 0.6;",
    "  }",
    "  if (vKind > 1.5 && vKind < 2.5) pl *= 1.0 - 0.92 * uStAmt;",   // while a station is up the light bands on the walls stand down
    "  float nearF = smoothstep(0.25, 3.5, vDepth);",
    "  bool mainAx = vKind > 1.5 && vKind < 2.5;",
    "  float inside = mainAx ? mix(mix(0.12, 1.0, exp(-vDepth / 7.0)), 1.0, uOut) : 1.0;",         // seen from inside the axon the far walls pile up into haze: thin them out hard, so the deep interior goes dark
    "  float a = (0.025 + 0.5 * rimS) * uGlow * inside * nearF;",
    "  vec3 col = base * (0.3 + 0.9 * rimS);",
    "  vec3 hot = mix(uSpike, uCalcium, clamp(pl - 0.7, 0.0, 1.0));",
    "  float bandGain = mainAx ? mix(0.5, 1.0, uOut * smoothstep(6.0, 70.0, vDepth)) : 1.0;",   // outside: bright bands only when far enough that they do not blow out
    "  col = col * uGlow + hot * pl * 2.2 * bandGain;",
    "  a += pl * (0.4 + 0.4 * rim) * nearF * bandGain * (mainAx ? mix(exp(-vDepth / 16.0), 1.0, uOut) : 1.0);",
    "  float f = fogAmt(vDepth);",
    "  col = mix(col, uFarCol * (mainAx ? 0.7 : 1.6), f * 0.6);",
    "  a *= (1.0 - 0.55 * f) * dimOf(vNeu) * mix(vWire, 1.0, uWide * 0.6) * mix(0.7, 1.0, thin);",
    "  if (mainAx) { float cl = 1.0 - smoothstep(3.5, 11.0, distance(vW, uStPos)); a *= 1.0 - 0.96 * uStAmt * cl; col *= 1.0 - 0.8 * uStAmt * cl; float dS = distance(cameraPosition, uStPos); float bh = smoothstep(dS + 1.0, dS + 7.0, vDepth); a *= 1.0 - 0.97 * uStAmt * bh; col *= 1.0 - 0.8 * uStAmt * bh; }",   // no tunnel mouth behind a station
    "  gl_FragColor = vec4(col, a);",
    "}"
  ].join("\n");

  var SOMA_VERT = GLSL_COMMON + [
    "attribute float aNeuron;",
    "varying vec3 vN; varying vec3 vV; varying float vNeu; varying float vDepth; varying vec3 vObj;",
    "void main() {",
    "  vec4 lp = instanceMatrix * vec4(position, 1.0);",
    "  lp.xyz += leanOf(aNeuron, 3.0, 0.0);",
    "  vec4 wp = modelMatrix * lp;",
    "  vec4 mv = viewMatrix * wp;",
    "  vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);",
    "  vV = cameraPosition - wp.xyz;",
    "  vNeu = aNeuron; vDepth = -mv.z; vObj = position;",
    "  gl_Position = projectionMatrix * mv;",
    "}"
  ].join("\n");
  var SOMA_FRAG = GLSL_COMMON + [
    "uniform vec3 uSoma; uniform vec3 uTubeHi; uniform vec3 uSpike; uniform vec3 uCalcium; uniform float uGlow; uniform float uCore;",
    "varying vec3 vN; varying vec3 vV; varying float vNeu; varying float vDepth; varying vec3 vObj;",
    "void main() {",
    "  float fr = clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);",
    "  float edge = pow(fr, 3.0);",
    "  float nz = vnoise(vObj * 3.0 + uTime * 0.05);",
    "  float flash = uState[int(vNeu + 0.5)].y;",
    "  float pl = pulse(vNeu, 0.0, 3.0);",
    "  float lit = clamp(flash + pl * 0.6, 0.0, 1.0);",
    // about 40% see-through membrane, brighter on the edge; a flash lights the inside from the nucleus out
    "  float nearF = smoothstep(0.25, 3.0, vDepth);",
    "  float face = vNeu < 0.5 ? mix(0.04, 0.0, uInCell) : 0.04;",
    "  float a = ((face + 0.55 * edge) * (0.8 + 0.4 * nz) * uGlow + lit * (0.2 + 0.4 * edge)) * nearF;",
    "  vec3 col = mix(uSoma, uTubeHi, edge) * (0.8 + 0.5 * nz);",
    "  col = col * uGlow + mix(uSpike, uCalcium, lit) * lit * (0.9 + edge);",
    "  float subj = vNeu < 0.5 ? uHero : 0.0;",
    "  col += uCalcium * edge * 0.3 * subj; a *= 1.0 + 0.6 * subj;",
    "  float f = fogAmt(vDepth);",
    "  col = mix(col, uFarCol * 1.6, f * 0.6);",
    "  a *= (1.0 - 0.5 * f) * dimOf(vNeu);",
    "  gl_FragColor = vec4(col, a);",
    "}"
  ].join("\n");

  var NUC_FRAG = GLSL_COMMON + [
    "uniform vec3 uTubeHi; uniform vec3 uSpike; uniform vec3 uCalcium; uniform float uGlow;",
    "varying vec3 vN; varying vec3 vV; varying float vNeu; varying float vDepth; varying vec3 vObj;",
    "void main() {",
    "  float c = pow(max(dot(normalize(vN), normalize(vV)), 0.0), 1.4);",
    "  float flash = uState[int(vNeu + 0.5)].y;",
    "  float pl = pulse(vNeu, 0.0, 3.0);",
    "  float lit = clamp(flash + pl * 0.6, 0.0, 1.0);",
    "  vec3 col = mix(uTubeHi * 0.7, uCalcium, lit) * (0.45 + 1.3 * lit);",
    "  float a = ((0.1 + 0.3 * c) * uGlow + lit * 0.45) * smoothstep(0.25, 3.0, vDepth);",
    "  float subj = vNeu < 0.5 ? uHero : 0.0;",
    "  col += uCalcium * (0.25 + 0.5 * c) * subj; a += (0.12 + 0.3 * c) * subj * uGlow;",
    "  float f = fogAmt(vDepth);",
    "  col = mix(col, uFarCol * 1.6, f * 0.6);",
    "  a *= (1.0 - 0.5 * f) * dimOf(vNeu);",
    "  gl_FragColor = vec4(col, a);",
    "}"
  ].join("\n");

  var PART_VERT = GLSL_COMMON + [
    "attribute vec3 aScatter; attribute vec4 aSeed; attribute float aDist; attribute float aNeuron; attribute float aKind;",
    "uniform float uAssemble; uniform float uRelease; uniform float uPx; uniform float uFocus; uniform float uFocusRange; uniform float uSize;",
    "varying float vA; varying float vB; varying float vSeedY; varying float vPulse; varying float vKind; varying float vFog; varying float vFlash;",
    "void main() {",
    "  float e = clamp((uAssemble - aSeed.x * 0.5) / 0.5, 0.0, 1.0);",
    "  e = e * e * (3.0 - 2.0 * e);",
    "  float r = clamp((uRelease - aSeed.y * 0.45) / 0.55, 0.0, 1.0);",
    "  e *= 1.0 - r * r * (3.0 - 2.0 * r);",
    "  vec3 home = position + leanOf(aNeuron, aKind, aDist);",
    "  vec3 sw = vec3(sin(uTime * 0.31 + aSeed.z * 40.0), cos(uTime * 0.27 + aSeed.w * 40.0), sin(uTime * 0.23 + aSeed.x * 30.0));",
    "  vec3 p = mix(aScatter + sw * 1.6, home + sw * 0.03, e);",
    "  vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.0);",
    "  float depth = -mv.z;",
    "  float b = clamp(abs(depth - uFocus) / uFocusRange, 0.0, 1.0);",     // depth-of-field feel: far from focus = bigger, softer
    "  float size = uSize * (0.6 + aSeed.z * 0.9) * (1.0 + 1.7 * b) * (1.0 + 0.9 * uWide);",
    "  if (aKind > 3.5 && aKind < 4.5) size *= 1.5;",
    "  float rawPx = size * uPx / max(depth, 0.1);",
    "  gl_PointSize = clamp(rawPx, 2.0, 60.0);",              // never below 2px: fade instead of shrinking, so they do not shimmer
    "  float pl = pulse(aNeuron, aDist, aKind);",
    "  if (aKind > 1.5 && aKind < 2.5) pl += waveAt(aDist);",
    "  float flash = aKind > 2.5 && aKind < 3.5 ? uState[int(aNeuron + 0.5)].y : 0.0;",
    "  vA = (1.0 - 0.6 * b) / (1.0 + 1.6 * b) * smoothstep(0.4, 3.0, depth);",
    "  if (aKind > 1.5 && aKind < 2.5) vA *= mix(exp(-depth / 6.0), 1.0, uOut);",       // walls of the main axon and its vesicles: seen end-on they pile up, so thin them out
    "  if (aKind > 3.5 && aKind < 4.5) vA *= mix(exp(-depth / 9.0), 1.0, uOut) * (1.0 - 0.7 * uStAmt);",   // bulb vesicles dim while a station is up
    "  if (aKind < 4.5) vA *= dimOf(aNeuron);",
    "  else vA *= mix(1.0, 0.3, uInCell);",                 // dust in the fog: dimmed too while inside the cell body
    "  vA *= clamp(rawPx / 2.0, 0.0, 1.0);",
    "  vB = b; vSeedY = aSeed.y; vPulse = clamp(pl, 0.0, 1.5); vKind = aKind; vFlash = flash;",
    "  vFog = fogAmt(depth);",
    "  gl_Position = projectionMatrix * mv;",
    "}"
  ].join("\n");
  var PART_FRAG = [
    "uniform vec3 uSoma; uniform vec3 uTubeHi; uniform vec3 uSpike; uniform vec3 uCalcium; uniform vec3 uFarCol; uniform float uPAlpha; uniform float uTime; uniform float uWide;",
    "varying float vA; varying float vB; varying float vSeedY; varying float vPulse; varying float vKind; varying float vFog; varying float vFlash;",
    "void main() {",
    "  float d = length(gl_PointCoord - 0.5) * 2.0;",
    "  if (d > 1.0) discard;",
    "  float soft = exp(-d * d * mix(5.5, 2.0, vB));",
    "  vec3 col = mix(uSoma, uTubeHi, vSeedY);",
    "  float a = soft * vA * uPAlpha * 0.75;",
    "  if (vKind > 3.5 && vKind < 4.5) {",                         // vesicles: warm, slowly twinkling
    "    float tw = 0.6 + 0.4 * sin(uTime * 2.0 + vSeedY * 60.0);",
    "    col = mix(uSpike, uCalcium, vSeedY) * (0.7 + tw * 0.6); a *= 0.8 + 0.5 * tw;",
    "  }",
    "  if (vKind > 4.5) { col = uTubeHi * 0.9; a *= 0.6; }",
    "  float lit = clamp(vPulse + vFlash, 0.0, 1.0);",
    "  col = mix(col, mix(uSpike, uCalcium, lit), lit * 0.85) * (1.0 + lit * 1.4);",
    "  a *= (1.0 + lit * 1.3) * (1.0 + 0.9 * uWide);",
    "  col = mix(col, uFarCol * 1.8, vFog * 0.55);",
    "  a *= 1.0 - 0.5 * vFog;",
    "  gl_FragColor = vec4(col, a);",
    "}"
  ].join("\n");

  /* ======================================================================
   * Scene
   * ==================================================================== */
  function makeScene(s) {
    var T = s.T;
    var c = function (hex) { return new T.Color(hex); };
    var U = s.U = {
      uTime: { value: 0 },
      uState: { value: [] }, uLean: { value: [] }, uLeanAmt: { value: 0 },
      uAxonSpikes: { value: 0 }, uHero: { value: 1 }, uInCell: { value: 0 },
      uStAmt: { value: 0 }, uStPos: { value: new T.Vector3() }, uOut: { value: 0 }, uWide: { value: 0 }, uWaveD: { value: -100 }, uWaveAmt: { value: 0 },
      uFarCol: { value: c(COL.far) },
      uFogNear: { value: 6 }, uFogFar: { value: 80 },
      uGlow: { value: 0 }, uCore: { value: 1 },
      uTube: { value: c(COL.tube) }, uTubeHi: { value: c(COL.tubeHi) }, uSoma: { value: c(COL.soma) },
      uSpike: { value: c(COL.spike) }, uCalcium: { value: c(COL.calcium) },
      uAssemble: { value: 0 }, uRelease: { value: 0 }, uPAlpha: { value: 1 },
      uPx: { value: 600 }, uFocus: { value: 20 }, uFocusRange: { value: 18 }, uSize: { value: 0.1 }
    };
    for (var i = 0; i < MAX_N; i++) {
      U.uState.value.push(new T.Vector4(-1000, 0, 0, 0));
      U.uLean.value.push(new T.Vector3());
    }
    s.scene = new T.Scene();
    s.camera = new T.PerspectiveCamera(50, 1.6, 0.05, 600);
    s.world = new T.Group();                       // the tissue; tilts toward the pointer in the hero
    s.scene.add(s.world);

    // The background: Near tissue at the edges, Far tissue haze in the middle (fog lightens with distance).
    s.bgMat = new T.ShaderMaterial({
      uniforms: { uRes: { value: new T.Vector2(1, 1) }, uNear: { value: c(COL.near) }, uFar: { value: c(COL.far) },
                  uCx: { value: 0.6 }, uHaze: { value: 0.85 } },
      vertexShader: BG_VERT, fragmentShader: BG_FRAG, depthTest: false, depthWrite: false
    });
    s.bgGeo = new T.PlaneGeometry(2, 2);
    var bg = new T.Mesh(s.bgGeo, s.bgMat);
    bg.frustumCulled = false; bg.renderOrder = -10;
    s.scene.add(bg);
  }

  function additive(T, o) {
    o.transparent = true; o.depthWrite = false; o.depthTest = false; o.blending = T.AdditiveBlending;
    return o;
  }

  /* A tiny seeded random generator, so the tissue is the same every visit. */
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }

  /* ----------------------------------------------------------------------
   * The tissue: ~40 neurons made of tubes (dendrite trees and an axon each),
   * one big cell body you fly through, and the long main axon with three
   * bulbs (the synapse stations). Particles are sampled from the same shapes.
   * -------------------------------------------------------------------- */
  function buildNetwork(s) {
    var T = s.T, V3 = T.Vector3, R = rng(11);
    var count = s.phone ? 24 : 40;
    var B = { pos: [], nor: [], dist: [], neu: [], kind: [], ctr: [], rad: [], idx: [], n: 0 };
    var P = { home: [], dist: [], neu: [], kind: [] };
    var dens = s.phone ? 0.35 : 1;

    function rv() { return new V3(R() * 2 - 1, R() * 2 - 1, R() * 2 - 1); }
    function rdir() { var v; do { v = rv(); } while (v.lengthSq() > 1 || v.lengthSq() < 0.05); return v.normalize(); }
    function pushP(x, y, z, dist, neu, kind) { P.home.push(x, y, z); P.dist.push(dist); P.neu.push(neu); P.kind.push(kind); }

    // A tube along a curve. radFn(f, dist) gives the radius. Also scatters particles over its surface.
    function addTube(curve, segs, radial, radFn, dist0, neu, kind, density) {
      var pts = curve.getSpacedPoints(segs), L = curve.getLength(), i, j;
      var tn = [], nn = [], bn = [];
      for (i = 0; i <= segs; i++) {
        var a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, segs)];
        tn.push(b.clone().sub(a).normalize());
      }
      var ax = Math.abs(tn[0].y) < 0.9 ? new V3(0, 1, 0) : new V3(1, 0, 0);
      var n0 = new V3().crossVectors(tn[0], ax).normalize();
      for (i = 0; i <= segs; i++) {
        n0 = n0.clone().addScaledVector(tn[i], -n0.dot(tn[i])).normalize();   // parallel transport
        nn.push(n0); bn.push(new V3().crossVectors(tn[i], n0));
      }
      var base = B.n, rr = [];
      for (i = 0; i <= segs; i++) {
        var f = i / segs, r = radFn(f, dist0 + f * L); rr.push(r);
        for (j = 0; j < radial; j++) {
          var ang = j / radial * Math.PI * 2, cs = Math.cos(ang), sn = Math.sin(ang);
          var dx = nn[i].x * cs + bn[i].x * sn, dy = nn[i].y * cs + bn[i].y * sn, dz = nn[i].z * cs + bn[i].z * sn;
          B.pos.push(pts[i].x + dx * r, pts[i].y + dy * r, pts[i].z + dz * r);
          B.nor.push(dx, dy, dz);
          B.dist.push(dist0 + f * L); B.neu.push(neu); B.kind.push(kind);
          B.ctr.push(pts[i].x, pts[i].y, pts[i].z); B.rad.push(r);
        }
      }
      B.n += (segs + 1) * radial;
      for (i = 0; i < segs; i++) for (j = 0; j < radial; j++) {
        var p0 = base + i * radial + j, p1 = base + i * radial + (j + 1) % radial, p2 = p0 + radial, p3 = p1 + radial;
        B.idx.push(p0, p1, p3, p0, p3, p2);
      }
      var np = Math.round(L * density * dens);
      for (var q = 0; q < np; q++) {
        var fq = R() * segs, ii = Math.min(segs - 1, Math.floor(fq)), u = fq - ii;
        var ang2 = R() * Math.PI * 2, cs2 = Math.cos(ang2), sn2 = Math.sin(ang2);
        var rad = (rr[ii] * (1 - u) + rr[ii + 1] * u) * (0.9 + R() * 0.25);
        var nx = nn[ii].x * (1 - u) + nn[ii + 1].x * u, ny = nn[ii].y * (1 - u) + nn[ii + 1].y * u, nz = nn[ii].z * (1 - u) + nn[ii + 1].z * u;
        var bx = bn[ii].x * (1 - u) + bn[ii + 1].x * u, by = bn[ii].y * (1 - u) + bn[ii + 1].y * u, bz = bn[ii].z * (1 - u) + bn[ii + 1].z * u;
        pushP(pts[ii].x * (1 - u) + pts[ii + 1].x * u + (nx * cs2 + bx * sn2) * rad,
              pts[ii].y * (1 - u) + pts[ii + 1].y * u + (ny * cs2 + by * sn2) * rad,
              pts[ii].z * (1 - u) + pts[ii + 1].z * u + (nz * cs2 + bz * sn2) * rad,
              dist0 + (fq / segs) * L, neu, kind);
      }
      return L;
    }

    // A wandering branch that splits. Used for dendrites and for the axons of the small cells.
    function grow(neu, start, dir, len, r0, depth, dist0, kind, density) {
      var segs = len > 6 ? 6 : 4, pts = [start.clone()], p = start.clone(), d = dir.clone(), i;
      for (i = 0; i < segs; i++) {
        d.add(rv().multiplyScalar(0.45)).normalize();
        p.addScaledVector(d, len / segs);
        pts.push(p.clone());
      }
      var curve = new T.CatmullRomCurve3(pts, false, "centripetal");
      var L = addTube(curve, Math.max(5, Math.ceil(len / (neu === 0 ? 0.35 : 0.9))), neu === 0 ? 10 : 5,
        function (f) { return r0 * (1 - 0.6 * f); }, dist0, neu, kind, density);
      if (depth > 0) {
        [0.55, 1.0].forEach(function (at, bi) {
          var pt = curve.getPointAt(at), tg = curve.getTangentAt(at);
          var nd = tg.clone().add(rdir().multiplyScalar(0.8)).normalize();
          if (bi === 1) nd = tg.clone().add(rdir().multiplyScalar(0.55)).normalize();
          grow(neu, pt, nd, len * (0.55 + R() * 0.2), r0 * 0.65, depth - 1, dist0 + L * at, kind, density);
        });
      }
    }

    /* The main neuron (index 0). Its soma is at M; the axon leaves toward -z. */
    var M = new V3(4, 0, 0), MR = 2.3;
    s.M = M;
    var axonPts = [M.clone().add(new V3(0.3, -0.5, -1.2))];
    for (var k = 1; k <= 17; k++) {
      var amp = Math.min(1, k / 3);
      axonPts.push(new V3(M.x + 0.3 + 8 * amp * Math.sin(k * 0.55 + 0.4) - 3.5 * amp,
                          M.y - 0.5 + 5 * amp * Math.sin(k * 0.43 + 1.7),
                          M.z - 1.2 - 8 * k));
    }
    var axon = s.axon = new T.CatmullRomCurve3(axonPts, false, "centripetal");
    var AL = s.axonLen = axon.getLength();
    var BULBS = s.bulbs = [38, 72, 106];                              // PASS 2: stations hang here
    function axonR(f, d) {
      var r = 0.7 * (1 + 0.1 * Math.sin(d * 1.1)) * (0.7 + 0.3 * smooth(d / 4));
      for (var b = 0; b < BULBS.length; b++) { var x = (d - BULBS[b]) / 5.5; r += 2.5 * Math.exp(-x * x); }
      return r;
    }
    addTube(axon, Math.ceil(AL / 0.4), 48, axonR, 0, 0, 2, 17);

    var neurons = [{ p: M, r: MR }];
    // Spots to keep clear: the camera's approach to the cell body, and the main axon.
    var axClear = []; for (k = 0; k <= 40; k++) axClear.push(axon.getPointAt(k / 40 * Math.min(1, 26 / AL)));
    function blocked(p, r) {
      for (var i = 0; i < neurons.length; i++) if (p.distanceTo(neurons[i].p) < r + neurons[i].r + 2.5) return true;
      for (i = 0; i < axClear.length; i++) if (p.distanceTo(axClear[i]) < r + 3) return true;
      // the line from the first camera pose to the cell body
      if (p.z > 0) {
        var t = (27 - p.z) / 27, lx = -3.5 + 7.5 * t, ly = 2.6 - 2.6 * t;
        if (Math.hypot(p.x - lx, p.y - ly) < r + 4) return true;
      }
      return false;
    }
    var guard = 0;
    while (neurons.length < count && guard++ < 2000) {
      var q = rv(), pos = new V3(q.x * 17, q.y * 9, q.z * 9 - 5), rad = 0.45 + R() * 0.5;
      if (pos.lengthSq() > 0 && (pos.x * pos.x) / 289 + (pos.y * pos.y) / 81 + ((pos.z + 5) * (pos.z + 5)) / 81 > 1) continue;
      if (!blocked(pos, rad)) neurons.push({ p: pos, r: rad });
    }
    s.neurons = neurons;

    // Dendrites and axons.
    var zNeg = new V3(0, 0, -1), zPos = new V3(0, 0, 1);
    neurons.forEach(function (nr, ni) {
      var nd = ni === 0 ? 7 : 3 + Math.floor(R() * 3), d, tries;
      for (var di = 0; di < nd; di++) {
        tries = 0;
        do { d = rdir(); tries++; } while (ni === 0 && tries < 50 && (d.dot(zNeg) > 0.7 || d.dot(zPos) > 0.7));
        var start = nr.p.clone().addScaledVector(d, nr.r * 0.85);
        if (ni === 0) grow(0, start, d, 7 + R() * 3, 0.2, 2, 0, 0, 8);
        else grow(ni, start, d, 3.2 + R() * 2.8, 0.12, 2, 0, 0, 6);
      }
      if (ni > 0) {
        var ad = rdir(), as = nr.p.clone().addScaledVector(ad, nr.r * 0.85);
        grow(ni, as, ad, 9 + R() * 9, 0.08, 1, 0, 1, 6);
      }
    });

    // Soma surface particles (and a few inside) and vesicles inside the three bulbs.
    neurons.forEach(function (nr, ni) {
      var n = Math.round((ni === 0 ? 3400 : 650 * nr.r * nr.r) * dens);
      for (var i = 0; i < n; i++) {
        var d = rdir(), rr = nr.r * (R() < 0.82 ? 0.97 + R() * 0.06 : 0.3 + R() * 0.6);
        pushP(nr.p.x + d.x * rr, nr.p.y + d.y * rr, nr.p.z + d.z * rr, 0, ni, 3);
      }
    });
    BULBS.forEach(function (bd) {
      var c = axon.getPointAt(bd / AL), tg = axon.getTangentAt(bd / AL);
      var u = new V3().crossVectors(tg, Math.abs(tg.y) < 0.9 ? new V3(0, 1, 0) : new V3(1, 0, 0)).normalize();
      var v = new V3().crossVectors(tg, u);
      var n = Math.round(520 * dens);
      for (var i = 0; i < n; i++) {
        var a = R() * Math.PI * 2, rr = 1.3 + R() * 1.4, al = (R() * 2 - 1) * 3.2;
        pushP(c.x + (u.x * Math.cos(a) + v.x * Math.sin(a)) * rr + tg.x * al,
              c.y + (u.y * Math.cos(a) + v.y * Math.sin(a)) * rr + tg.y * al,
              c.z + (u.z * Math.cos(a) + v.z * Math.sin(a)) * rr + tg.z * al, bd + al, 0, 4);
      }
    });
    var motes = Math.round(2200 * dens);                         // a little dust in the fog for depth
    for (var m = 0; m < motes; m++) {
      var mp = new V3(R() * 90 - 35, R() * 50 - 25, R() * 170 - 150);
      pushP(mp.x, mp.y, mp.z, 0, 0, 5);
    }

    /* ---- Build the GPU objects ---- */
    var tg = s.tubeGeo = new T.BufferGeometry();
    tg.setAttribute("position", new T.BufferAttribute(new Float32Array(B.pos), 3));
    tg.setAttribute("normal", new T.BufferAttribute(new Float32Array(B.nor), 3));
    tg.setAttribute("aDist", new T.BufferAttribute(new Float32Array(B.dist), 1));
    tg.setAttribute("aNeuron", new T.BufferAttribute(new Float32Array(B.neu), 1));
    tg.setAttribute("aKind", new T.BufferAttribute(new Float32Array(B.kind), 1));
    tg.setAttribute("aCtr", new T.BufferAttribute(new Float32Array(B.ctr), 3));
    tg.setAttribute("aRad", new T.BufferAttribute(new Float32Array(B.rad), 1));
    tg.setIndex(new T.BufferAttribute(new Uint32Array(B.idx), 1));
    s.tubeMat = additive(T, new T.ShaderMaterial({
      uniforms: s.U, vertexShader: TUBE_VERT, fragmentShader: TUBE_FRAG, side: T.DoubleSide
    }));
    var tubes = new T.Mesh(tg, s.tubeMat); tubes.frustumCulled = false; tubes.renderOrder = 1;
    s.world.add(tubes);

    // Cell bodies and nuclei: instanced spheres.
    s.somaGeo = new T.IcosahedronGeometry(1, 5);
    s.nucGeo = new T.IcosahedronGeometry(1, 4);
    s.somaMat = additive(T, new T.ShaderMaterial({ uniforms: s.U, vertexShader: SOMA_VERT, fragmentShader: SOMA_FRAG, side: T.DoubleSide }));
    s.nucMat = additive(T, new T.ShaderMaterial({ uniforms: s.U, vertexShader: SOMA_VERT, fragmentShader: NUC_FRAG }));
    var somas = new T.InstancedMesh(s.somaGeo, s.somaMat, neurons.length);
    var nucs = new T.InstancedMesh(s.nucGeo, s.nucMat, neurons.length);
    var mat = new T.Matrix4(), idArr = new Float32Array(neurons.length);
    neurons.forEach(function (nr, i) {
      mat.makeScale(nr.r, nr.r, nr.r).setPosition(nr.p);
      somas.setMatrixAt(i, mat);
      var off = i === 0 ? new V3(-1.0, 0.6, -0.1) : rv().multiplyScalar(nr.r * 0.2);   // main nucleus sits beside the camera's path
      var nrad = nr.r * (i === 0 ? 0.42 : 0.4);
      mat.makeScale(nrad, nrad, nrad).setPosition(nr.p.x + off.x, nr.p.y + off.y, nr.p.z + off.z);
      nucs.setMatrixAt(i, mat);
      idArr[i] = i;
    });
    // Cell 0 (the one we fly into) gets its own finer single-instance meshes; the shared ones hide instance 0.
    s.somaGeo0 = new T.IcosahedronGeometry(1, 16); s.nucGeo0 = new T.IcosahedronGeometry(1, 16);
    var soma0 = new T.InstancedMesh(s.somaGeo0, s.somaMat, 1), nuc0 = new T.InstancedMesh(s.nucGeo0, s.nucMat, 1);
    somas.getMatrixAt(0, mat); soma0.setMatrixAt(0, mat);
    nucs.getMatrixAt(0, mat); nuc0.setMatrixAt(0, mat);
    mat.makeScale(0, 0, 0); somas.setMatrixAt(0, mat); nucs.setMatrixAt(0, mat);
    soma0.geometry.setAttribute("aNeuron", new T.InstancedBufferAttribute(new Float32Array([0]), 1));
    nuc0.geometry.setAttribute("aNeuron", new T.InstancedBufferAttribute(new Float32Array([0]), 1));
    soma0.frustumCulled = false; nuc0.frustumCulled = false; soma0.renderOrder = 2; nuc0.renderOrder = 3;
    s.world.add(soma0); s.world.add(nuc0);
    s.soma0 = soma0; s.nuc0 = nuc0;
    somas.geometry.setAttribute("aNeuron", new T.InstancedBufferAttribute(idArr, 1));
    nucs.geometry.setAttribute("aNeuron", new T.InstancedBufferAttribute(idArr, 1));
    somas.frustumCulled = false; nucs.frustumCulled = false;
    somas.renderOrder = 2; nucs.renderOrder = 3;
    s.world.add(somas); s.world.add(nucs);
    s.somas = somas; s.nucs = nucs;

    // Particles: subsample to the budget, then upload.
    var budget = s.phone ? 10000 : 30000, total = P.dist.length, keep = [];
    var pr = Math.min(1, budget / total);
    for (var pi = 0; pi < total; pi++) if (R() < pr) keep.push(pi);
    for (var sh = keep.length - 1; sh > 0; sh--) { var sj = Math.floor(R() * (sh + 1)), stp = keep[sh]; keep[sh] = keep[sj]; keep[sj] = stp; }   // shuffled: drawing a prefix thins evenly (Dive lite)
    var nP = keep.length;
    var home = new Float32Array(nP * 3), scat = new Float32Array(nP * 3), seed = new Float32Array(nP * 4);
    var pd = new Float32Array(nP), pn = new Float32Array(nP), pk = new Float32Array(nP);
    for (var w = 0; w < nP; w++) {
      var src = keep[w], kd = P.kind[src];
      home[w * 3] = P.home[src * 3]; home[w * 3 + 1] = P.home[src * 3 + 1]; home[w * 3 + 2] = P.home[src * 3 + 2];
      var dd = rdir(), rr2 = kd === 5 ? 0 : 5 + Math.sqrt(R()) * 16;
      scat[w * 3] = home[w * 3] + dd.x * rr2; scat[w * 3 + 1] = home[w * 3 + 1] + dd.y * rr2; scat[w * 3 + 2] = home[w * 3 + 2] + dd.z * rr2;
      seed[w * 4] = R(); seed[w * 4 + 1] = R(); seed[w * 4 + 2] = R(); seed[w * 4 + 3] = R();
      pd[w] = P.dist[src]; pn[w] = P.neu[src]; pk[w] = kd;
    }
    var pg = s.partGeo = new T.BufferGeometry();
    pg.setAttribute("position", new T.BufferAttribute(home, 3));
    pg.setAttribute("aScatter", new T.BufferAttribute(scat, 3));
    pg.setAttribute("aSeed", new T.BufferAttribute(seed, 4));
    pg.setAttribute("aDist", new T.BufferAttribute(pd, 1));
    pg.setAttribute("aNeuron", new T.BufferAttribute(pn, 1));
    pg.setAttribute("aKind", new T.BufferAttribute(pk, 1));
    s.partMat = additive(T, new T.ShaderMaterial({ uniforms: s.U, vertexShader: PART_VERT, fragmentShader: PART_FRAG }));
    var pts2 = new T.Points(pg, s.partMat); pts2.frustumCulled = false; pts2.renderOrder = 4;
    s.world.add(pts2);
    s.particleCount = nP;
    if (window.__DIVE_DEBUG && window.console) console.info('[dive] particles', nP, 'triangles', Math.round(B.idx.length / 3), 'neurons', neurons.length);
    s.triCount = B.idx.length / 3;

    s.R = R;
    s.spring = neurons.map(function () { return { p: new V3(), v: new V3() }; });
  }

  /* ----------------------------------------------------------------------
   * The route: one camera curve and one look-at curve with matching control
   * points. A scroll position maps to a fractional control-point index k.
   * -------------------------------------------------------------------- */
  function buildRoute(s) {
    var T = s.T, V3 = T.Vector3, axon = s.axon, AL = s.axonLen;
    var cam = [], look = [], fog = [], tag = {};
    function add(name, p, l, f) { tag[name] = cam.length; cam.push(new V3(p[0], p[1], p[2])); look.push(new V3(l[0], l[1], l[2])); fog.push(f); }
    function onAxon(name, d, ahead, f) {
      var p = axon.getPointAt(clamp(d / AL, 0, 1)), l = axon.getPointAt(clamp((d + ahead) / AL, 0, 1));
      add(name, [p.x, p.y, p.z], [l.x, l.y, l.z], f);
    }
    var M = s.M;
    add("tissue", [-3.5, 2.6, 27], [3.2, 1.5, -3], 45);
    add("approach", [2.2, 1.0, 12.5], [4.2, -0.1, 0], 55);
    add("membrane", [4.1, 0.4, 4.8], [4.4, -0.2, -1], 40);
    add("soma", [4.8, -0.2, 0.5], [4.4, -0.5, -3.2], 26);
    onAxon("hillock", 3.5, 8, 30);
    onAxon("axon1", 16, 9, 40);
    onAxon("axon2", 27, 9, 50);
    onAxon("bulb1", s.bulbs[0], 9, 55);
    onAxon("a3", 55, 9, 50);
    onAxon("bulb2", s.bulbs[1], 9, 55);
    onAxon("a4", 89, 9, 50);
    onAxon("bulb3", s.bulbs[2], 9, 55);
    // Pull back: out through the wall and up, until the whole network is small.
    // Back out sideways while still looking at the last bulb (the look point must never pass through the camera).
    var pe = axon.getPointAt(clamp((s.bulbs[2] + 10) / AL, 0, 1)), pl = axon.getPointAt(clamp((s.bulbs[2] - 4) / AL, 0, 1));
    var bulbC = axon.getPointAt(clamp(s.bulbs[2] / AL, 0, 1));
    var tgx = axon.getTangentAt(clamp((s.bulbs[2] + 10) / AL, 0, 1));
    var side = new V3().crossVectors(tgx, new V3(0, 1, 0)).normalize().multiplyScalar(30);
    // first step out: slide off the axon's centre line (about 3.5 units), still looking along it
    var po = axon.getPointAt(clamp((s.bulbs[2] + 4) / AL, 0, 1)), pf = axon.getPointAt(clamp((s.bulbs[2] + 9) / AL, 0, 1));
    add("out", [po.x + side.x * 0.11, po.y + 1.5, po.z + side.z * 0.11], [pf.x, pf.y, pf.z], 60);
    // second step: further out, look turning toward the bulb in easy stages
    var po2 = axon.getPointAt(clamp((s.bulbs[2] + 7) / AL, 0, 1)), pf2 = axon.getPointAt(clamp((s.bulbs[2] + 3) / AL, 0, 1));
    add("out2", [po2.x + side.x * 0.2, po2.y + 3, po2.z + side.z * 0.2], [pf2.x, pf2.y, pf2.z], 65);
    add("exit", [pe.x + side.x * 0.27, pe.y + 4, pe.z + side.z * 0.27], [bulbC.x, bulbC.y, bulbC.z], 70);
    add("pull1", [pe.x + side.x, pe.y + side.y + 12, pe.z + side.z], [pl.x - 6, pl.y, pl.z - 6], 160);
    var mid = axon.getPointAt(0.5);
    // composed on the midpoint between cell 0 and bulb 3, pulled back so all three beacons are in frame
    var c0p = axon.getPointAt(0), b3p = axon.getPointAt(clamp(s.bulbs[2] / AL, 0, 1));
    var wm = new V3().addVectors(c0p, b3p).multiplyScalar(0.5);
    add("wide", [wm.x + 177, wm.y + 94, wm.z - 8], [wm.x, wm.y - 2, wm.z], 460);
    add("wide2", [wm.x + 166, wm.y + 109, wm.z + 29], [wm.x, wm.y - 3, wm.z], 460);   // a slow drift while Videos and the footer go by

    s.camCurve = new T.CatmullRomCurve3(cam, false, "centripetal");
    s.lookCurve = new T.CatmullRomCurve3(look, false, "centripetal");
    s.camTag = tag; s.camN = cam.length - 1; s.fogArr = fog;
    s.camPos = new V3(); s.camLook = new V3();
    s.k = 0;
    if (window.__DIVE_DEBUG && window.console) {           // the look point must stay clear of the camera
      var a = new V3(), b = new V3(), bad = [];
      for (var kk = 0; kk <= cam.length - 1; kk += 0.05) {
        s.camCurve.getPoint(kk / (cam.length - 1), a); s.lookCurve.getPoint(kk / (cam.length - 1), b);
        if (a.distanceTo(b) < 3) bad.push(+kk.toFixed(2));
      }
      if (bad.length) console.warn("[dive] camera too close to its look point at k", bad.join(","));
    }
  }

  // Scroll positions where the camera is exactly at a control point (rebuilt on layout changes).
  function rebuildWaypoints(s) {
    var vh = window.innerHeight, sy = window.scrollY, tag = s.camTag;
    var maxY = Math.max(0, document.documentElement.scrollHeight - vh);
    function mid(el) {
      if (!el) return null;
      var r = el.getBoundingClientRect();
      return clamp(r.top + sy + r.height / 2 - vh / 2, 0, maxY);
    }
    var q = function (sel) { return document.querySelector(sel); };
    var rows = document.querySelectorAll("#projects .row");
    // The wide view is reached at the Videos heading and held through Videos and the footer
    // (it drifts slowly, then the network releases in the last half screen).
    var wideY = mid(q("#videos > h2") || q("#videos .empty"));
    if (wideY !== null) wideY = Math.min(wideY + 0.15 * vh, maxY - 0.55 * vh);
    var b3 = mid(q("#games .row"));
    var pt = q("#projects") ? q("#projects").getBoundingClientRect().top + sy : vh;
    var raw = [
      { y: 0, k: tag.tissue, st: 0 },
      { y: 0.55 * vh, k: tag.approach },
      { y: pt - 0.15 * vh, k: tag.soma, st: 1 },
      { y: pt + 0.15 * vh, k: tag.hillock },
      { y: mid(q("#projects h2")) === null ? null : mid(q("#projects h2")) + 0.25 * vh, k: tag.axon1, st: 2 },
      { y: mid(rows[0]), k: tag.bulb1, st: 3 },
      { y: mid(rows[1]), k: tag.bulb2, st: 4 },
      { y: b3, k: tag.bulb3, st: 5 },
      { y: b3 === null ? null : b3 + 0.45 * vh, k: tag.out },
      { y: b3 === null ? null : b3 + 1.0 * vh, k: tag.out2 },
      { y: b3 === null ? null : b3 + 1.4 * vh, k: tag.exit },
      { y: wideY === null || b3 === null ? null : b3 + 1.4 * vh + 0.55 * (wideY - b3 - 1.4 * vh), k: tag.pull1, st: 6 },
      { y: wideY, k: tag.wide, st: 7 },
      { y: maxY, k: tag.wide2 }
    ].filter(function (w) { return w.y !== null; });
    // keep the order strictly increasing
    for (var i = 1; i < raw.length; i++) if (raw[i].y <= raw[i - 1].y + 1) raw[i].y = raw[i - 1].y + 1;
    s.W = raw;
    s.stations = raw.filter(function (w) { return w.st !== undefined; });
  }

  function routeK(s, y) {
    var W = s.W, i = 0;
    if (!W || !W.length) return 0;
    if (y <= W[0].y) return W[0].k;
    if (y >= W[W.length - 1].y) return W[W.length - 1].k;
    while (i < W.length - 2 && y > W[i + 1].y) i++;
    var f = (y - W[i].y) / (W[i + 1].y - W[i].y);
    // a little dwell at each stop; none between two stops that are not stops (the exit whip), so the turn stays even
    if (W[i].st !== undefined || W[i + 1].st !== undefined) f = f * 0.45 + smooth(f) * 0.55;
    return W[i].k + (W[i + 1].k - W[i].k) * f;
  }

  function nearestStation(s, y) {
    var best = 0, bd = 1e9;
    for (var i = 0; i < s.stations.length; i++) {
      var d = Math.abs(s.stations[i].y - y);
      if (d < bd) { bd = d; best = s.stations[i].st; }
    }
    return best;
  }

  /* ======================================================================
   * Post-processing
   * ==================================================================== */
  function makePost(s) {
    var T = s.T, M = s.mods;
    var size = new T.Vector2(); s.renderer.getSize(size);
    var rt = new T.WebGLRenderTarget(size.x * s.pr, size.y * s.pr, { type: T.HalfFloatType, samples: 0 });
    s.composer = new M.EffectComposer(s.renderer, rt);
    s.composer.setPixelRatio(s.pr);
    s.renderPass = new M.RenderPass(s.scene, s.camera);
    s.composer.addPass(s.renderPass);
    s.bloom = new M.UnrealBloomPass(new T.Vector2(size.x, size.y), 0.5, 0.5, 0.6);   // strength, radius, threshold (higher threshold: tiny hot pixels no longer twinkle)
    s.bloom.enabled = !s.phone;                          // phone: no bloom pass (pass 2 adds glow sprites instead)
    s.composer.addPass(s.bloom);
    s.outPass = new M.OutputPass();
    s.composer.addPass(s.outPass);
    // Edges: MSAA is too slow on integrated GPUs, so the target has none and one cheap FXAA pass
    // runs last (after tone mapping, in display colours). A hair of noise hides gradient banding.
    var fx = M.FXAAShader, fs = fx.fragmentShader.replace(
      /gl_FragColor = ApplyFXAA\(([^;]*)\);/,
      "gl_FragColor = ApplyFXAA($1); gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0;");
    s.aaPass = new M.ShaderPass(new T.ShaderMaterial({ uniforms: T.UniformsUtils.clone(fx.uniforms), vertexShader: fx.vertexShader, fragmentShader: fs }));
    s.aaPass.material.uniforms.resolution.value.set(1 / (size.x * s.pr), 1 / (size.y * s.pr));
    s.composer.addPass(s.aaPass);
  }

  /* ======================================================================
   * HUD: corner labels that scramble in
   * ==================================================================== */
  function makeHud(s) {
    var hud = s.ctx.hud;
    if (!hud) return;
    var box = document.createElement("div"); box.className = "dive-loc";
    s.labelEl = document.createElement("span");
    s.countEl = document.createElement("span"); s.countEl.className = "dive-count";
    s.labelBox = box;
    box.appendChild(s.labelEl); box.appendChild(s.countEl);
    hud.appendChild(box);
    // PASS 2: the sound on/off button goes bottom right (11.6).
    s.station = -1;
  }

  var GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789#%&*+=/<>";
  function scramble(s, el, text, instant) {
    if (!el) return;
    if (el._timer) { clearInterval(el._timer); s.timers = s.timers.filter(function (t) { return t !== el._timer; }); el._timer = 0; }
    if (instant || s.cut) { el.textContent = text; return; }
    var t0 = performance.now(), dur = 300, n = text.length;
    var id = setInterval(function () {
      var e = performance.now() - t0, out = "";
      for (var i = 0; i < n; i++) {
        var ch = text.charAt(i);
        var settle = (i / Math.max(n, 1)) * dur * 0.6 + dur * 0.4;     // left to right, all done by 300ms
        out += (ch === " " || e >= settle) ? ch : GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
      }
      el.textContent = out;
      if (e >= dur) { clearInterval(id); el._timer = 0; el.textContent = text; }
    }, 33);
    el._timer = id; s.timers.push(id);
  }

  function setStation(s, st, instant) {
    if (st === s.station) return;
    s.station = st;
    scramble(s, s.labelEl, STOPS[st], instant);
    if (s.countEl) s.countEl.textContent = (st + 1) + " of " + STOPS.length;
  }

  /* ======================================================================
   * Listeners
   * ==================================================================== */
  function wire(s) {
    var ctx = s.ctx, sig = { signal: ctx.signal, passive: true };
    s.ptr = { x: 0, y: 0, nx: 0, ny: 0, has: false };
    window.addEventListener("pointermove", function (e) {
      s.ptr.x = e.clientX; s.ptr.y = e.clientY; s.ptr.has = true;
      s.ptr.nx = (e.clientX / window.innerWidth) * 2 - 1; s.ptr.ny = -((e.clientY / window.innerHeight) * 2 - 1);
      s.lastActive = performance.now();
    }, sig);
    window.addEventListener("pointerdown", function (e) {
      if (s.heroF < 0.2) return;
      if (e.target.closest && e.target.closest("a, button, select, input, label, .hero-copy, header")) return;
      s.ptr.nx = (e.clientX / window.innerWidth) * 2 - 1; s.ptr.ny = -((e.clientY / window.innerHeight) * 2 - 1);
      clickFire(s);
    }, { signal: ctx.signal });
    window.addEventListener("resize", function () { resize(s); }, sig);
    document.addEventListener("visibilitychange", function () {
      if (s.cut) return;
      s.fpsT0 = 0;
      if (document.hidden) { cancelAnimationFrame(s.raf); s.raf = 0; }
      else if (!s.raf && !s.stopped) { s.lastTick = performance.now(); s.raf = requestAnimationFrame(function (n) { frame(s, n); }); }
    }, sig);

    // GSAP runs the intro timeline inside a context so stop() can revert it.
    // (ScrollTrigger is deliberately not used here: it keeps a rAF loop and window listeners
    // alive that cannot be switched off cleanly. The route reads the scroll position itself.)
    s.gctx = null;
    if (window.gsap) {
      if (window.gsap.ticker && window.gsap.ticker.wake) window.gsap.ticker.wake();
      s.gctx = window.gsap.context(function () {});
    }
    rebuildWaypoints(s);
    // Layout changes after fonts load or sections resize: refresh the stops.
    if (window.ResizeObserver) {
      s.ro = new ResizeObserver(function () {
        clearTimeout(s.roT);
        s.roT = setTimeout(function () { if (s.stopped) return; rebuildWaypoints(s); if (s.cut) { update(s, 0); draw(s); } }, 120);
        s.timers.push(s.roT);
      });
      s.ro.observe(document.body);
      s.ro.observe(s.slot);
    }

    if (s.cut) {
      window.addEventListener("scroll", function () {
        var st = nearestStation(s, window.scrollY);
        if (st !== s.cutStation) { update(s, 0); draw(s); }
      }, sig);
    } else if (window.Lenis && !s.phone) {
      s.lenis = new window.Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
    }
  }

  function resize(s) {
    var w = Math.max(1, s.slot.clientWidth || window.innerWidth), h = Math.max(1, s.slot.clientHeight || window.innerHeight);
    s.w = w; s.h = h;
    s.renderer.setPixelRatio(s.pr);
    s.renderer.setSize(w, h, false);
    s.canvas.style.width = "100%"; s.canvas.style.height = "100%";
    if (s.composer) { s.composer.setPixelRatio(s.pr); s.composer.setSize(w, h); }
    if (s.aaPass) s.aaPass.material.uniforms.resolution.value.set(1 / (w * s.pr), 1 / (h * s.pr));
    var cam = s.camera;
    cam.aspect = w / h;
    // Keep the 3D subject out of the text panel: desktop shifts it right, phone shifts it up.
    var narrow = w < 700 || h > w;
    var sx = narrow ? 0 : -0.16 * w, sy = narrow ? 0.12 * h : 0;
    cam.setViewOffset(w, h, sx, sy, w, h);
    cam.fov = narrow ? 62 : 50;
    cam.updateProjectionMatrix();
    s.U.uPx.value = h * s.pr / (2 * Math.tan(cam.fov * Math.PI / 360));
    s.bgMat.uniforms.uRes.value.set(w * s.pr, h * s.pr);
    s.bgMat.uniforms.uCx.value = narrow ? 0.5 : 0.66;
    rebuildWaypoints(s);
    s.dirty = true;
    if (s.cut) { update(s, 0); draw(s); }
  }

  /* ======================================================================
   * Intro: particles assemble, then the tubes glow in and particles settle back
   * ==================================================================== */
  function intro(s) {
    var g = window.gsap, U = s.U;
    if (!g) { U.uAssemble.value = 1; U.uGlow.value = 1; U.uPAlpha.value = 0.4; return; }
    s.gctx.add(function () {
      var tl = g.timeline();
      tl.to(U.uAssemble, { value: 1, duration: 2.6, ease: "power2.inOut" }, 0.1);
      tl.to(U.uGlow, { value: 1, duration: 1.6, ease: "power1.inOut" }, 2.0);
      tl.to(U.uPAlpha, { value: 0.4, duration: 1.8, ease: "power1.inOut" }, 2.2);
    });
  }

  /* ======================================================================
   * Per-frame
   * ==================================================================== */
  function frame(s, now) {
    if (s.stopped) return;
    s.raf = requestAnimationFrame(function (n) { frame(s, n); });
    if (s.lost) return;
    if (s.lenis) s.lenis.raf(now);
    var y = s.lenis ? s.lenis.scroll : window.scrollY;
    if (Math.abs(y - (s.lastY === undefined ? y : s.lastY)) > 0.5) s.lastActive = now;
    s.lastY = y;
    // Nothing scrolled for 3s (after the intro): drop to about 30fps. (Fast again on any scroll or pointer move.)
    var idle = now - s.lastActive > 3000 && now - s.t0 > 6000;
    if (s.prevY !== undefined && Math.abs(y - s.prevY) > 0.5) s.moveT = now;
    s.prevY = y;
    if (s.labelBox) { var hide = now - (s.moveT || 0) < 350; if (hide !== s.labelHid) { s.labelHid = hide; s.labelBox.classList.toggle("moving", hide); } }
    var wantPr = idle ? s.prIdle : s.prMove;
    if (wantPr !== s.pr) { s.pr = wantPr; resize(s); }
    var cap = s.phone ? 33 : (idle ? 33 : 0);
    if (cap && now - s.lastTick < cap - 2) return;
    var dt = Math.min(0.06, (now - s.lastTick) / 1000);
    if (now - s.lastTick > 400) s.fpsT0 = 0;           // a long hitch (tab switch, shader compile): restart the window
    s.lastTick = now;
    update(s, dt);
    draw(s);
    watchFps(s, now, idle);
  }

  /* Dive lite. Levels: 0 full, 1 lighter (fewer points, lower pixel ratio), 2 lightest (no bloom,
   * fewer points still). The FXAA edge pass is never switched off at any level. */
  function applyLevel(s, lv) {
    if (lv === s.level) return;
    s.level = lv;
    var dpr = window.devicePixelRatio || 1;
    var dens = lv === 0 ? 1 : lv === 1 ? 0.7 : 0.45;
    s.prMove = Math.min(dpr, lv === 0 ? (s.phone ? 1.5 : 1.25) : lv === 1 ? (s.phone ? 1.5 : 1.15) : (s.phone ? 1.25 : 1.0));
    s.prIdle = Math.min(dpr, lv === 0 ? 1.5 : lv === 1 ? 1.35 : 1.15);
    if (s.partGeo) s.partGeo.setDrawRange(0, Math.max(1, Math.floor(s.particleCount * dens)));
    if (window.DiveStations) DiveStations.setDensity(s, dens);
    if (s.bloom) s.bloom.enabled = lv < 2 && !s.phone;
    if (s.renderer) { s.pr = s.prMove; resize(s); }
  }
  // About every 3s of active drawing: if the frame rate is low twice in a row, go one level lighter.
  function watchFps(s, now, idle) {
    if (idle || s.level >= 2 || now - s.t0 < 5000) { s.fpsT0 = 0; s.slowN = 0; return; }
    if (!s.fpsT0) { s.fpsT0 = now; s.fpsN = 0; return; }
    s.fpsN++;
    if (now - s.fpsT0 < 3000) return;
    var fps = s.fpsN * 1000 / (now - s.fpsT0), want = s.phone ? 24 : 40;
    s.fpsT0 = 0; s.fps = fps;
    if (fps < want) { if (++s.slowN >= 2) { s.slowN = 0; applyLevel(s, s.level + 1); } } else s.slowN = 0;
  }

  function draw(s) {
    if (s.composer && !s.stopped) s.composer.render();
  }

  function update(s, dt) {
    var T = s.T, U = s.U, cam = s.camera, vh = window.innerHeight;
    U.uTime.value += dt;
    var time = U.uTime.value;
    var y = s.lenis ? s.lenis.scroll : window.scrollY;

    // --- route ---
    var kT = routeK(s, y), st = nearestStation(s, y);
    if (s.cut) { kT = routeStationK(s, st); s.cutStation = st; s.k = kT; }
    else s.k += (kT - s.k) * (s.lenis ? 1 - Math.exp(-dt * 12) : 1 - Math.exp(-dt * 8));
    if (dt === 0 && !s.cut) s.k = kT;
    var k = s.k, t = clamp(k / s.camN, 0, 1);
    s.bgMat.uniforms.uHaze.value = 0.85 - 0.65 * smooth((k - s.camTag.soma) / 2);   // deeper in, the haze behind darkens
    s.camCurve.getPoint(t, s.camPos); s.lookCurve.getPoint(t, s.camLook);
    cam.position.copy(s.camPos);
    cam.lookAt(s.camLook);
    // phone: slide the wide view up and right so the network clears the Videos panel
    if (cam.aspect < 1 && U.uWide.value > 0.001) { cam.zoom = 1 - 0.48 * U.uWide.value; cam.setViewOffset(s.w, s.h, -0.22 * s.w * U.uWide.value, 0.3 * s.h * U.uWide.value, s.w, s.h); }
    else if (cam.aspect < 1) { cam.zoom = 1; cam.setViewOffset(s.w, s.h, 0, 0.12 * s.h, s.w, s.h); }
    var ki = Math.min(s.camN - 1, Math.floor(k)), kf = k - ki;
    var fogFar = s.fogArr[ki] + (s.fogArr[ki + 1] - s.fogArr[ki]) * kf;
    U.uFogFar.value = fogFar; U.uFogNear.value = Math.max(4, fogFar * 0.08);
    var focus = clamp(s.camPos.distanceTo(s.camLook), 3, 60);
    U.uFocus.value += (focus - U.uFocus.value) * (dt ? 0.12 : 1);
    U.uFocusRange.value = Math.max(8, U.uFocus.value * 0.9);

    // --- release at the footer: the network drifts back into a cloud ---
    var maxY = Math.max(1, document.documentElement.scrollHeight - vh);
    var rel = s.cut ? 0 : smooth((y - (maxY - 0.35 * vh)) / (0.35 * vh));
    U.uRelease.value += (rel - U.uRelease.value) * (dt ? 0.1 : 1);
    var inCell = smooth((k - s.camTag.membrane + 0.3) / 0.6) * (1 - smooth((k - s.camTag.hillock) / 0.8));
    U.uInCell.value = inCell;
    if (!s.nearCol) s.nearCol = new T.Color(COL.near);
    U.uFarCol.value.set(COL.far).lerp(s.nearCol, inCell);
    U.uAxonSpikes.value = s.cut ? 0 : smooth((k - s.camTag.hillock + 0.4) / 1.2);

    // --- the pull-back (PASS 2): outside the axon the walls stop thinning out; in the wide view a wave
    // of light runs the whole axon, the beacons answer it, and the other cells keep firing.
    var tg = s.camTag;
    U.uOut.value = smooth((k - tg.out + 0.3) / 1.0);
    U.uAxonSpikes.value *= 1 - 0.85 * U.uOut.value;                  // outside, a band across a big bulb blows out; the long wave takes over
    var wideF = smooth((k - tg.exit) / (tg.wide - tg.exit));
    var relNow = U.uRelease.value;
    U.uWide.value = wideF * (1 - 0.85 * relNow);
    U.uWaveAmt.value = (s.cut ? 0.7 : 0.8) * wideF * (1 - relNow);
    U.uWaveD.value = s.cut ? 70 : ((time * 22) % (s.axonLen + 70)) - 35;
    if (time > 4.2 && !s.cut) U.uGlow.value = 1 - 0.7 * relNow;       // the tubes dim as the network releases
    if (window.DiveStations) DiveStations.update(s, dt, k);
    if (s.snd && !s.cut) sound(s, dt, time, k, inCell, wideF);

    // --- hero life ---
    s.heroF = 1 - smooth(k / (s.camTag.approach + 0.6));
    U.uHero.value = s.heroF;
    if (s.hintOn && y > 40) { s.hintOn = false; var h = document.getElementById("fx-hint"); if (h) h.classList.remove("on"); }
    if (!s.cut) {
      hero(s, dt, time);
      if (U.uWide.value > 0.3 && dt && time > (s.nextWide || 0)) {        // the whole network keeps firing in the wide view
        s.nextWide = time + 0.25 + s.R() * 0.5;
        fire(s, Math.floor(s.R() * s.neurons.length), false);
      }
      // flashes fade
      var stv = U.uState.value;
      for (var i = 0; i < stv.length; i++) if (stv[i].y > 0) stv[i].y = Math.max(0, stv[i].y - dt * 1.4);
    } else if (s.burstUntil) {
      var sv = U.uState.value;
      for (var j = 0; j < sv.length; j++) if (sv[j].y > 0) sv[j].y = Math.max(0, sv[j].y - dt * 1.4);
    }
    setStation(s, st, false);
  }

  function routeStationK(s, st) {
    for (var i = 0; i < s.stations.length; i++) if (s.stations[i].st === st) return s.stations[i].k;
    return 0;
  }

  /* The pointer reaction (Lusion idea), hero only: tilt, lean-away, and the autonomous spikes. */
  function hero(s, dt, time) {
    var T = s.T, U = s.U, f = s.heroF, p = s.ptr;
    var tx = p.has ? p.nx : 0, ty = p.has ? p.ny : 0;
    var rotY = tx * 6 * Math.PI / 180 * f, rotX = -ty * 4 * Math.PI / 180 * f;
    var a = dt ? 1 - Math.exp(-dt * 4) : 1;
    s.world.rotation.y += (rotY - s.world.rotation.y) * a;
    s.world.rotation.x += (rotX - s.world.rotation.x) * a;
    s.world.updateMatrixWorld();
    U.uLeanAmt.value = f;

    if (f > 0.02 && dt) {
      // pointer ray in the tissue's own space
      if (!s.ray) { s.ray = new T.Raycaster(); s.inv = new T.Matrix4(); s.v1 = new T.Vector3(); s.v2 = new T.Vector3(); s.ndc = new T.Vector2(); }
      s.ndc.set(tx, ty);
      s.ray.setFromCamera(s.ndc, s.camera);
      s.inv.copy(s.world.matrixWorld).invert();
      var o = s.ray.ray.origin.clone().applyMatrix4(s.inv);
      var d = s.ray.ray.direction.clone().transformDirection(s.inv);
      for (var i = 0; i < s.neurons.length; i++) {
        var nr = s.neurons[i], sp = s.spring[i];
        s.v1.copy(nr.p).sub(o);
        var tt = Math.max(0, s.v1.dot(d));
        s.v2.copy(o).addScaledVector(d, tt);
        s.v1.copy(nr.p).sub(s.v2);
        var dist = s.v1.length(), reach = 4.5 + nr.r;
        var inf = p.has && dist < reach ? Math.pow(1 - dist / reach, 2) : 0;
        if (dist > 1e-4) s.v1.multiplyScalar(1 / dist);
        var target = s.v1.multiplyScalar(inf * 2.2);
        // spring back
        sp.v.addScaledVector(target.sub(sp.p), 40 * dt).multiplyScalar(Math.exp(-dt * 7));
        sp.p.addScaledVector(sp.v, dt);
        U.uLean.value[i].copy(sp.p);
      }
      // the cell we will dive into fires once, just after the tissue has assembled
      if (!s.loadFired && time > 2.6) { s.loadFired = true; fire(s, 0, false); }
      // a spike now and then
      if (time > (s.nextSpike || 3.2)) {
        s.nextSpike = time + 0.7 + s.R() * 1.1;
        fire(s, 1 + Math.floor(s.R() * (s.neurons.length - 1)), false);
      }
    }
  }

  function fire(s, i, instant, loud) {
    var sv = s.U.uState.value[i];
    sv.set(s.U.uTime.value, 1, instant ? 1 : 0, 0);
    if (s.snd && s.neurons[i]) {
      var vol, pan = 0;
      if (loud) vol = 1;
      else if (s.U.uWide.value > 0.3) vol = 0.16;                       // a soft murmur from far away
      else vol = Math.pow(clamp(1 - s.camera.position.distanceTo(s.neurons[i].p) / 40, 0, 1), 1.4);
      if (vol > 0.02) {
        if (!s.tv) s.tv = new s.T.Vector3();
        s.tv.copy(s.neurons[i].p).applyMatrix4(s.world.matrixWorld).project(s.camera);
        pan = clamp(s.tv.x, -1, 1) * 0.8;
        s.snd.tick(vol, pan);
      }
    }
  }

  // Sound each frame: the hum follows the depth, and a tick when a spike band overtakes the camera in the axon.
  function sound(s, dt, time, k, inCell, wideF) {
    if (time > (s.nextHum || 0)) { s.nextHum = time + 0.5; s.snd.hum(0.3 + 0.7 * Math.max(inCell, s.U.uAxonSpikes.value * (1 - s.U.uOut.value)) - 0.2 * wideF); }
    var u = s.U.uAxonSpikes.value * (1 - s.U.uOut.value);
    if (u < 0.3) { s.bandPh = undefined; return; }
    // camera distance along the axon, from the route's own stops
    var ax = s.axStops, i = 0, d;
    if (!ax) {
      var tg = s.camTag; s.axStops = ax = [[tg.hillock, 3.5], [tg.axon1, 16], [tg.axon2, 27], [tg.bulb1, s.bulbs[0]], [tg.a3, 55], [tg.bulb2, s.bulbs[1]], [tg.a4, 89], [tg.bulb3, s.bulbs[2]]];
    }
    if (k <= ax[0][0]) d = ax[0][1]; else if (k >= ax[ax.length - 1][0]) d = ax[ax.length - 1][1];
    else { while (i < ax.length - 2 && k > ax[i + 1][0]) i++; d = ax[i][1] + (ax[i + 1][1] - ax[i][1]) * (k - ax[i][0]) / (ax[i + 1][0] - ax[i][0]); }
    var ph = ((d - time * 15) / 36) % 1; if (ph < 0) ph += 1;
    if (s.bandPh !== undefined && Math.abs(ph - s.bandPh) < 0.5 && (s.bandPh - 0.5) * (ph - 0.5) < 0) s.snd.tick(0.45, 0);
    s.bandPh = ph;
  }

  function clickFire(s) {
    var T = s.T;
    if (!s.ray) { s.ray = new T.Raycaster(); s.inv = new T.Matrix4(); s.v1 = new T.Vector3(); s.v2 = new T.Vector3(); s.ndc = new T.Vector2(); }
    s.world.updateMatrixWorld();
    s.ndc.set(s.ptr.nx, s.ptr.ny);
    s.ray.setFromCamera(s.ndc, s.camera);
    s.inv.copy(s.world.matrixWorld).invert();
    var o = s.ray.ray.origin.clone().applyMatrix4(s.inv), d = s.ray.ray.direction.clone().transformDirection(s.inv);
    var best = -1, bd = 1e9;
    for (var i = 0; i < s.neurons.length; i++) {
      var nr = s.neurons[i];
      s.v1.copy(nr.p).sub(o);
      var tt = Math.max(0, s.v1.dot(d));
      s.v2.copy(o).addScaledVector(d, tt);
      var dist = s.v2.distanceTo(nr.p) - nr.r;
      // prefer near cells when two overlap on screen
      var score = Math.max(0, dist) + tt * 0.01;
      if (score < bd) { bd = score; best = i; }
    }
    if (best < 0 || bd > 6) return;
    fire(s, best, s.cut, true);
    if (s.cut) burst(s);
  }

  // Cut mode: no loop runs. After a click, draw frames for 1.7s so the lit state is seen and fades.
  function burst(s) {
    if (s.burstUntil) { s.burstUntil = performance.now() + 1700; return; }
    s.burstUntil = performance.now() + 1700;
    var last = performance.now();
    (function loop(now) {
      if (s.stopped) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      update(s, dt); draw(s);
      if (now < s.burstUntil) s.raf = requestAnimationFrame(loop);
      else { s.burstUntil = 0; s.raf = 0; }
    })(last);
  }

  /* ======================================================================
   * Stop: undo everything
   * ==================================================================== */
  function teardown(s) {
    s.stopped = true;
    try { cancelAnimationFrame(s.raf); } catch (e) {}
    s.raf = 0;
    s.timers.forEach(function (t) { clearInterval(t); clearTimeout(t); });
    s.timers = [];
    clearTimeout(s.roT);
    if (s.ro) { try { s.ro.disconnect(); } catch (e) {} }
    if (s.lenis) { try { s.lenis.destroy(); } catch (e) {} s.lenis = null; }
    if (s.gctx) { try { s.gctx.revert(); } catch (e) {} s.gctx = null; }
    // Leave GSAP's ticker asleep so other themes have nothing running (init() wakes it again).
    if (window.gsap && window.gsap.ticker && window.gsap.ticker.sleep) { try { window.gsap.ticker.sleep(); } catch (e) {} }
    // three.js
    ["bgGeo", "tubeGeo", "somaGeo", "nucGeo", "somaGeo0", "nucGeo0", "partGeo"].forEach(function (k) { if (s[k]) { s[k].dispose(); s[k] = null; } });
    ["bgMat", "tubeMat", "somaMat", "nucMat", "partMat"].forEach(function (k) { if (s[k]) { s[k].dispose(); s[k] = null; } });
    if (s.somas) { s.somas.dispose(); s.somas = null; }
    if (s.nucs) { s.nucs.dispose(); s.nucs = null; }
    if (s.soma0) { s.soma0.dispose(); s.soma0 = null; }
    if (s.nuc0) { s.nuc0.dispose(); s.nuc0 = null; }
    if (s.snd) { try { s.snd.destroy(); } catch (e) {} s.snd = null; }
    if (window.DiveStations) { try { DiveStations.dispose(s); } catch (e) {} }
    if (s.scene) { s.scene.clear(); }
    if (s.composer) {
      try {
        s.composer.passes.forEach(function (p) { if (p.dispose) p.dispose(); });
        s.composer.renderTarget1.dispose(); s.composer.renderTarget2.dispose();
      } catch (e) {}
      s.composer = null;
    }
    if (s.renderer) {
      try { s.renderer.dispose(); s.renderer.forceContextLoss(); } catch (e) {}
      if (s.canvas && s.canvas.parentNode) s.canvas.parentNode.removeChild(s.canvas);
      s.renderer = null;
    }
    if (s.ctx.hud) s.ctx.hud.textContent = "";
  }
})();
