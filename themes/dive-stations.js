/* themes/dive-stations.js: Dive pass 2, the three project stations and the end of the route.
 * Kept in its own file so it is easy to remove (delete this file, its line in theme.js,
 * and the "DiveStations" calls in dive.js).
 *
 *   FlyBrain   a fruit fly made of points, its small brain firing.
 *   Cars       a ribbon track of points with cars driving it.
 *   Dub Party  a ring of sound bars and a floating screen.
 *   Beacons    soft halos at the three bulbs, seen in the wide view at the end.
 *
 * Each station is one THREE.Points object. Every point has a "home" and a scattered
 * position; one uniform (uProg) blends them. Prog 0 is a cloud of drifting particles,
 * prog 1 is the assembled scene. The shatter between stations is the same blend played
 * backwards. Everything is made in code. No files.
 *
 * Contract: DiveStations.build(s) after the network exists; .update(s, dt, k) every frame;
 * .setDensity(s, f) to thin the points (Dive lite); .dispose(s) on stop.
 */
(function () {
  "use strict";

  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }

  /* ---------------- shaders ---------------- */
  var VERT_HEAD = [
    "uniform float uTime; uniform float uPx; uniform float uFocus; uniform float uFocusRange;",
    "uniform float uFogNear; uniform float uFogFar; uniform float uProg; uniform float uSize; uniform float uUseN;",
    "attribute vec3 aN; attribute vec3 aDir; attribute vec4 aSeed; attribute vec4 aA;",
    "varying float vA; varying float vB; varying float vHot; varying float vCol; varying float vFog; varying float vRim;",
    "const float PI = 3.14159265;",
    "float h11(float n) { return fract(sin(n * 12.9898) * 43758.5453); }"
  ].join("\n");

  var VERT_MAIN = [
    "void main() {",
    "  vec3 home; float hot = 0.0; float col = 0.0; float aw = 1.0; float sz = 1.0;",
    "  station(home, hot, col, aw, sz);",
    // staggered assemble: each point has its own moment, so it reads as a wave of points arriving
    "  float e = clamp((uProg - aSeed.x * 0.6) / 0.4, 0.0, 1.0);",
    "  e = e * e * (3.0 - 2.0 * e);",
    "  vec3 sc = home + aDir * (1.6 + 7.0 * aSeed.y * aSeed.y);",
    "  float ang = (1.0 - e) * (aSeed.z - 0.5) * 6.0;",
    "  float ca = cos(ang), sa = sin(ang);",
    "  sc.xz = mat2(ca, sa, -sa, ca) * sc.xz;",
    "  sc += 0.3 * vec3(sin(uTime * 0.7 + aSeed.w * 30.0), cos(uTime * 0.6 + aSeed.z * 30.0), sin(uTime * 0.5 + aSeed.y * 30.0));",
    "  vec3 p = mix(sc, home, e);",
    "  vec4 mv = modelViewMatrix * vec4(p, 1.0);",
    "  float depth = -mv.z;",
    "  float b = clamp(abs(depth - uFocus) / uFocusRange, 0.0, 1.0);",
    "  float rawPx = uSize * sz * (0.7 + aSeed.z * 0.7) * (1.0 + 0.9 * b) * uPx / max(depth, 0.1);",
    "  gl_PointSize = clamp(rawPx, 2.0, mix(6.0, 40.0, e));",
    "  float rim = 0.5;",
    "  float nl = length(aN);",
    "  if (uUseN > 0.5 && nl > 0.1) { vec3 nv = mat3(modelViewMatrix) * (aN / nl); rim = 1.0 - abs(dot(normalize(nv), normalize(-mv.xyz))); }",
    "  vRim = rim;",
    "  vA = aw * (0.2 + 0.8 * e) * (1.0 - 0.5 * b) * clamp(rawPx / 2.0, 0.0, 1.0) * smoothstep(2.0, 6.0, depth);",
    "  vB = b; vHot = hot; vCol = col;",
    "  vFog = smoothstep(uFogNear, uFogFar, depth);",
    "  gl_Position = projectionMatrix * mv;",
    "}"
  ].join("\n");

  var FRAG = [
    "uniform vec3 uSoma; uniform vec3 uTubeHi; uniform vec3 uSpike; uniform vec3 uCalcium; uniform vec3 uFarCol; uniform float uBright;",
    "varying float vA; varying float vB; varying float vHot; varying float vCol; varying float vFog; varying float vRim;",
    "void main() {",
    "  float d = length(gl_PointCoord - 0.5) * 2.0;",
    "  if (d > 1.0) discard;",
    "  float soft = exp(-d * d * mix(5.0, 2.0, vB));",
    "  vec3 base = vCol < 1.0 ? mix(uSoma, uTubeHi, vCol) : mix(uTubeHi, uSpike, vCol - 1.0);",
    "  float h = clamp(vHot, 0.0, 1.0);",
    "  vec3 hot = mix(uSpike, uCalcium, h * h);",
    "  vec3 c = mix(base, hot, h) * (0.55 + 0.9 * vRim + 1.6 * h);",
    "  c = mix(c, uFarCol * 1.8, vFog * 0.5);",
    "  gl_FragColor = vec4(c, soft * vA * uBright * (1.0 + 1.2 * h) * (0.55 + 0.7 * vRim));",
    "}"
  ].join("\n");

  // The station function of each scene (sets home position, hot 0..1, colour 0..2, alpha weight, size).
  var FLY_FN = [
    "void station(out vec3 home, out float hot, out float col, out float aw, out float sz) {",
    "  home = position; col = aA.y; aw = 1.0; sz = 1.0;",
    "  float part = aA.x;",
    // wings: swing about the root, slowly (a calm flutter, not a blur)
    "  if (part > 0.5 && part < 2.5) {",
    "    float side = part < 1.5 ? 1.0 : -1.0;",
    "    vec3 root = vec3(0.12, side * 0.22, 0.38);",
    "    float f = sin(uTime * 7.0 + (part < 1.5 ? 0.0 : 0.6)) * 0.16 + 0.04;",
    "    vec3 r = home - root;",
    "    float cf = cos(f * side), sf = sin(f * side);",
    "    r.yz = mat2(cf, sf, -sf, cf) * r.yz;",
    "    home = root + r; aw = 0.55; sz = 0.8;",
    "  }",
    // legs sway a little, feet more than the hip
    "  if (part > 2.5 && part < 3.5) { home.y += sin(uTime * 2.2 + aSeed.w * 6.0 + home.x * 3.0) * 0.025 * aA.z; home.z += sin(uTime * 1.7 + home.x * 2.0) * 0.015 * aA.z; }",
    // the brain: a wave of firing runs from the middle outward and neurons flash at random
    "  if (part > 3.5) {",
    "    vec3 bc = vec3(1.02, 0.0, 0.12);",
    "    float r = length(position - bc);",
    "    float wave = pow(max(0.0, sin(uTime * 2.6 - r * 9.0 + aSeed.w * 1.2)), 10.0);",
    "    float spark = pow(max(0.0, sin(uTime * (1.5 + aSeed.y * 2.0) + aSeed.w * 80.0)), 30.0);",
    "    hot = clamp(wave * 0.8 + spark * 0.8, 0.0, 1.0); col = 1.0 + aSeed.y * 0.5; sz = 0.9; aw = 0.65;",
    "  }",
    // a thin glint travels the body now and then
    "  if (part < 3.5) hot += 0.35 * pow(max(0.0, sin(uTime * 1.3 - home.x * 2.2)), 18.0) * (part < 0.5 ? 1.0 : 0.0);",
    "}"
  ].join("\n");

  // Track: one closed bean-shaped loop. P(t) and its slope are the same here and in JS (trackAt).
  var CAR_FN = [
    "vec3 trk(float t) { return vec3(2.7 * cos(t), 0.38 * sin(2.0 * t + 1.0), 1.55 * sin(t) + 0.5 * sin(2.0 * t)); }",
    "vec3 trkD(float t) { return vec3(-2.7 * sin(t), 0.76 * cos(2.0 * t + 1.0), 1.55 * cos(t) + 1.0 * cos(2.0 * t)); }",
    "void station(out vec3 home, out float hot, out float col, out float aw, out float sz) {",
    "  float t = aA.x; float car = aA.z; float lag = aA.w;",
    "  float lane = 0.0; float x = 0.0; float y = 0.0; float z = 0.0;",
    "  aw = 1.0; sz = 1.0; hot = 0.0; col = 0.5;",
    "  if (car < -0.5) {",             // the track itself: two rails, a dashed centre line, a start line
    "    lane = aA.y; col = 0.35; aw = 0.55; sz = 0.8;",
    "    if (abs(lane) < 0.05) { aw = 0.4 * step(0.5, fract(t * 6.0)); }",
    "    vec3 T = normalize(trkD(t)); vec3 L = normalize(cross(vec3(0.0, 1.0, 0.0), T));",
    "    home = trk(t) + L * lane;",
    "    float d0 = abs(sin((t - 0.2) * 0.5)); if (d0 < 0.012) { col = 1.3; aw = 1.2; }",
    "  } else {",
    "    float ln = mod(car, 3.0);",    // 3 lanes; every car in a lane has the same speed, so they never touch
    "    float speed = 0.42 + 0.07 * ln; float ph = floor(car / 3.0) * (2.0 * PI / 4.0) + ln * 0.9;",
    "    float tc = ph + uTime * speed - lag * 0.55;",
    "    lane = (ln - 1.0) * 0.095;",
    "    vec3 T = normalize(trkD(tc)); vec3 L = normalize(cross(vec3(0.0, 1.0, 0.0), T)); vec3 U = vec3(0.0, 1.0, 0.0);",
    "    home = trk(tc) + L * lane + U * 0.07 + T * aN.x + U * aN.y + L * aN.z;",
    "    bool lead = car < 0.5 || (car > 3.5 && car < 4.5);",   // the leading car (and its twin in lane 1) glow Calcium
    "    col = 0.7; hot = lead ? 0.9 : 0.0; sz = 1.0;",
    "    if (lag > 0.0) { aw = (1.0 - lag) * (1.0 - lag) * 0.7; hot = lead ? 0.9 : 0.35; col = 2.0; sz = 0.7 * (1.0 - 0.5 * lag); }",
    "  }",
    "}"
  ].join("\n");

  // Dub Party: the bars and the screen are solid meshes; only a few quiet motes are points.
  var DUB_FN = [
    "void station(out vec3 home, out float hot, out float col, out float aw, out float sz) {",
    "  home = position; hot = 0.0; col = 0.4; aw = 0.4; sz = 0.7;",
    "}"
  ].join("\n");

  var BEACON_VERT = [
    "uniform float uPx; uniform float uWide; uniform float uWaveD; uniform float uTime; uniform float uBeaconSize;",
    "attribute float aD;",
    "varying float vL;",
    "void main() {",
    "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
    "  float depth = -mv.z;",
    "  float hit = exp(-pow((aD - uWaveD) / 9.0, 2.0));",
    "  vL = uWide * (0.35 + 0.65 * hit) * smoothstep(25.0, 80.0, depth);",
    "  gl_PointSize = clamp(uBeaconSize * (1.0 + 0.9 * hit) * uPx / max(depth, 0.1), 2.0, 160.0);",
    "  gl_Position = projectionMatrix * mv;",
    "}"
  ].join("\n");
  var BEACON_FRAG = [
    "uniform vec3 uSpike; uniform vec3 uCalcium; varying float vL;",
    "void main() {",
    "  float d = length(gl_PointCoord - 0.5) * 2.0;",
    "  if (d > 1.0) discard;",
    "  float core = exp(-d * d * 14.0);",
    "  float halo = exp(-d * d * 3.5);",
    "  vec3 c = mix(uSpike, uCalcium, core) * (0.5 + 1.2 * core);",
    "  gl_FragColor = vec4(c, (halo * 0.28 + core * 0.7) * vL);",
    "}"
  ].join("\n");

  /* ---------------- helpers ---------------- */
  // One growing list of points for a station.
  function PointList() {
    this.pos = []; this.nor = []; this.dir = []; this.seed = []; this.a = []; this.n = 0;
  }
  PointList.prototype.add = function (x, y, z, nx, ny, nz, a0, a1, a2, a3, R) {
    // random scatter direction (unit sphere), seeds
    var dx, dy, dz, l;
    do { dx = R() * 2 - 1; dy = R() * 2 - 1; dz = R() * 2 - 1; l = dx * dx + dy * dy + dz * dz; } while (l > 1 || l < 0.01);
    l = Math.sqrt(l);
    this.pos.push(x, y, z); this.nor.push(nx, ny, nz); this.dir.push(dx / l, dy / l, dz / l);
    this.seed.push(R(), R(), R(), R()); this.a.push(a0, a1, a2, a3); this.n++;
  };
  // Shuffle so that drawing a prefix of the points thins the scene evenly (Dive lite).
  PointList.prototype.toGeometry = function (T, R) {
    var n = this.n, order = new Array(n), i, j, t;
    for (i = 0; i < n; i++) order[i] = i;
    for (i = n - 1; i > 0; i--) { j = Math.floor(R() * (i + 1)); t = order[i]; order[i] = order[j]; order[j] = t; }
    function pick(src, size) {
      var out = new Float32Array(n * size);
      for (var q = 0; q < n; q++) for (var c = 0; c < size; c++) out[q * size + c] = src[order[q] * size + c];
      return out;
    }
    var g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(pick(this.pos, 3), 3));
    g.setAttribute("aN", new T.BufferAttribute(pick(this.nor, 3), 3));
    g.setAttribute("aDir", new T.BufferAttribute(pick(this.dir, 3), 3));
    g.setAttribute("aSeed", new T.BufferAttribute(pick(this.seed, 4), 4));
    g.setAttribute("aA", new T.BufferAttribute(pick(this.a, 4), 4));
    return g;
  };

  function ellipsoid(L, R, cx, cy, cz, rx, ry, rz, n, part, col, shell) {
    for (var i = 0; i < n; i++) {
      var x, y, z, l;
      do { x = R() * 2 - 1; y = R() * 2 - 1; z = R() * 2 - 1; l = x * x + y * y + z * z; } while (l > 1 || l < 0.01);
      l = Math.sqrt(l); x /= l; y /= l; z /= l;
      var k = shell ? 1 - R() * 0.08 : Math.pow(R(), 0.33);
      L.add(cx + x * rx * k, cy + y * ry * k, cz + z * rz * k, x / rx, y / ry, z / rz, part, col, 0, 0, R);
    }
  }

  function buildFly(L, R, f) {
    // body (part 0). Head at +x. A little colour banding on the abdomen.
    ellipsoid(L, R, 1.05, 0, 0.05, 0.42, 0.4, 0.36, Math.round(650 * f), 0, 0.45, true);
    ellipsoid(L, R, 0.2, 0, 0.1, 0.64, 0.5, 0.5, Math.round(1250 * f), 0, 0.35, true);
    var nA = Math.round(1900 * f);
    for (var i = 0; i < nA; i++) {
      var x, y, z, l;
      do { x = R() * 2 - 1; y = R() * 2 - 1; z = R() * 2 - 1; l = x * x + y * y + z * z; } while (l > 1 || l < 0.01);
      l = Math.sqrt(l); x /= l; y /= l; z /= l;
      var band = 0.5 + 0.5 * Math.sin(x * 11);                           // stripes along the abdomen
      L.add(-1.15 + x * 0.95, y * 0.46, -0.02 + z * 0.42, x / 0.95, y / 0.46, z / 0.42, 0, 0.2 + 0.55 * band, 0, 0, R);
    }
    // eyes, warm (part 0, colour 2 is Spike)
    [-1, 1].forEach(function (sd) { ellipsoid(L, R, 1.22, sd * 0.3, 0.12, 0.22, 0.2, 0.22, Math.round(300 * f), 0, 1.9, true); });
    // legs (part 3): hip, knee (out and up), foot (down)
    var hips = [[0.62, 0.22], [0.2, 0.28], [-0.2, 0.26]], spread = [0.5, 0.2, -0.4];
    hips.forEach(function (hp, hi) {
      [-1, 1].forEach(function (sd) {
        var hx = hp[0], hy = sd * hp[1], hz = -0.28;
        var kx = hx + spread[hi] * 0.9, ky = sd * (hp[1] + 0.55), kz = hz + 0.28;
        var fx = kx + spread[hi] * 0.7, fy = sd * (hp[1] + 0.95), fz = hz - 0.4;
        var segs = [[hx, hy, hz, kx, ky, kz], [kx, ky, kz, fx, fy, fz]];
        segs.forEach(function (sg, si) {
          var cnt = Math.round(120 * f);
          for (var q = 0; q < cnt; q++) {
            var u = R(), jx = (R() - 0.5) * 0.03, jy = (R() - 0.5) * 0.03, jz = (R() - 0.5) * 0.03;
            L.add(sg[0] + (sg[3] - sg[0]) * u + jx, sg[1] + (sg[4] - sg[1]) * u + jy, sg[2] + (sg[5] - sg[2]) * u + jz,
                  0, 0, 0, 3, 0.55, si === 0 ? 0.4 : 1.0, 0, R);
          }
        });
      });
    });
    // wings (part 1 and 2): flat ovals from the thorax back and out, filled lightly, edge denser
    [1, -1].forEach(function (sd) {
      var cnt = Math.round(760 * f);
      for (var q = 0; q < cnt; q++) {
        var u, v, edge = R() < 0.3;
        if (edge) { var an = R() * Math.PI * 2; u = Math.cos(an); v = Math.sin(an); }
        else { do { u = R() * 2 - 1; v = R() * 2 - 1; } while (u * u + v * v > 1); }
        // wing plane: along (-0.62, sd*0.62, 0.15), across (0.5, sd*0.4, 0.7)
        var ax = -0.4, ay = sd * 0.8, az = 0.42, bx = 0.62, by = sd * 0.3, bz = 0.3;
        var along = 0.9 * (u + 1), across = 0.4 * v;
        L.add(0.12 + ax * along + bx * across, sd * 0.22 + ay * along + by * across, 0.38 + az * along + bz * across,
              0, 0, 0, sd > 0 ? 1 : 2, edge ? 1.2 : 0.8, 0, 0, R);
      }
    });
    // the brain (part 4): two lobes and two optic lobes inside the head
    var nB = Math.round(900 * f);
    for (var b = 0; b < nB; b++) {
      var lobe = R(), cx2, cy2, cz2, rx2, ry2, rz2;
      if (lobe < 0.55) { var sd2 = R() < 0.5 ? -1 : 1; cx2 = 1.02; cy2 = sd2 * 0.12; cz2 = 0.14; rx2 = 0.2; ry2 = 0.14; rz2 = 0.17; }
      else { var sd3 = R() < 0.5 ? -1 : 1; cx2 = 1.14; cy2 = sd3 * 0.24; cz2 = 0.1; rx2 = 0.11; ry2 = 0.1; rz2 = 0.12; }
      var qx, qy, qz, ql;
      do { qx = R() * 2 - 1; qy = R() * 2 - 1; qz = R() * 2 - 1; ql = qx * qx + qy * qy + qz * qz; } while (ql > 1 || ql < 0.01);
      L.add(cx2 + qx * rx2, cy2 + qy * ry2, cz2 + qz * rz2, 0, 0, 0, 4, 1.0, 0, 0, R);
    }
  }

  function buildCars(L, R, f) {
    // Track: rails every 0.012 of the loop (thinned by f), dashed centre, start line.
    var nT = Math.round(1500 * f), i;
    for (i = 0; i < nT; i++) {
      var t = R() * Math.PI * 2, r = R();
      var lane = r < 0.42 ? -0.19 : r < 0.84 ? 0.19 : (R() - 0.5) * 0.02;
      L.add(0, 0, 0, 0, 0, 0, t, lane + (R() - 0.5) * 0.02, -1, 0, R);
    }
    // a faint sheet of dots under the track so it reads as a ribbon
    for (i = 0; i < Math.round(700 * f); i++) L.add(0, 0, 0, 0, 0, 0, R() * Math.PI * 2, (R() * 2 - 1) * 0.17, -1, 0, R);
    // 12 cars are solid boxes now (see buildSolids). Here only the comet trail behind each one.
    for (var c = 0; c < 12; c++) {
      var n = 0;
      // trail: points behind the car, lag 0..1 (a short comet tail)
      var nt = Math.round((c === 0 || c === 4 ? 90 : 26) * f);
      for (i = 0; i < nt; i++) { var lg = R(); L.add(0, 0, 0, 0, 0, (R() - 0.5) * 0.06, 0, 0, c, 0.02 + lg * 0.98, R); }
    }
  }

  function buildDub(L, R, f) {
    for (var i = 0; i < Math.round(70 * f); i++) L.add((R() - 0.4) * 7, (R() - 0.5) * 4, (R() - 0.5) * 2, 0, 0, 0, 0, 0, 0, 0, R);
  }

  /* ---------------- solid forms (cars, Dub Party) ----------------
   * Opaque, lit boxes with depth testing. One key light from upper left, a cool fill, a thin rim, and
   * the same fog as the rest of the scene. Each instance has its own colour (aCol). */
  var SOLID_VERT = [
    "attribute vec3 aCol; varying vec3 vC; varying vec3 vNv; varying float vDepth;",
    "void main() {",
    "  mat4 mm = modelMatrix * instanceMatrix;",
    "  vec4 mv = viewMatrix * mm * vec4(position, 1.0);",
    "  vNv = normalize(mat3(viewMatrix) * mat3(mm) * normal);",
    "  vDepth = -mv.z; vC = aCol;",
    "  gl_Position = projectionMatrix * mv;",
    "}"
  ].join("\n");
  var SOLID_FRAG = [
    "uniform vec3 uFarCol; uniform float uFogNear; uniform float uFogFar;",
    "varying vec3 vC; varying vec3 vNv; varying float vDepth;",
    "void main() {",
    "  vec3 n = normalize(vNv);",
    "  float key = max(dot(n, normalize(vec3(-0.45, 0.8, 0.45))), 0.0);",
    "  float fill = max(dot(n, normalize(vec3(0.7, -0.2, 0.3))), 0.0);",
    "  float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 3.0);",
    "  vec3 c = vC * (0.22 + 0.85 * key + 0.18 * fill) + vC * rim * 0.35;",
    "  float f = smoothstep(uFogNear, uFogFar, vDepth);",
    "  c = mix(c, uFarCol * 1.6, f * 0.5);",
    "  gl_FragColor = vec4(c, 1.0);",
    "}"
  ].join("\n");
  var SCREEN_FRAG = [
    "uniform float uTime; uniform float uAmt; uniform vec3 uTubeHi; uniform vec3 uSpike; uniform vec3 uFarCol;",
    "varying vec2 vUv;",
    "void main() {",
    "  float scan = fract(uTime * 0.28);",
    "  float band = exp(-pow((vUv.y - scan) * 9.0, 2.0));",
    "  vec3 c = mix(uFarCol * 1.1, uTubeHi * 0.5, smoothstep(0.0, 1.0, vUv.y));",
    "  c += uSpike * band * 0.16;",
    "  c *= 0.93 + 0.07 * step(0.5, fract(vUv.y * 38.0));",
    "  vec2 e = min(vUv, 1.0 - vUv);",
    "  float edge = 1.0 - smoothstep(0.0, 0.012, min(e.x * 1.6, e.y));",
    "  c = mix(c, uTubeHi * 0.9, edge * 0.8);",
    "  gl_FragColor = vec4(c, uAmt * 0.94);",
    "}"
  ].join("\n");

  function dirs(n, R) {
    var o = [];
    for (var i = 0; i < n; i++) {
      var x, y, z, l; do { x = R() * 2 - 1; y = R() * 2 - 1; z = R() * 2 - 1; l = x * x + y * y + z * z; } while (l > 1 || l < 0.01);
      l = Math.sqrt(l); o.push(x / l, y / l, z / l);
    }
    return o;
  }
  function solidMesh(s, T, geo, n) {
    var U = s.U, uni = { uFarCol: U.uFarCol, uFogNear: U.uFogNear, uFogFar: U.uFogFar };
    var mat = new T.ShaderMaterial({ uniforms: uni, vertexShader: SOLID_VERT, fragmentShader: SOLID_FRAG });
    var mesh = new T.InstancedMesh(geo, mat, n);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.frustumCulled = false; mesh.renderOrder = 4;
    var col = new T.InstancedBufferAttribute(new Float32Array(n * 3), 3);
    col.setUsage(T.DynamicDrawUsage);
    geo.setAttribute("aCol", col);
    mesh.userData.col = col;
    return mesh;
  }

  // Cars: 12 boxes plus a smaller cabin on each (24 instances). Same track maths as the shader.
  function buildCarSolids(s, T, inner) {
    var geo = new T.BoxGeometry(1, 1, 1), mesh = solidMesh(s, T, geo, 24), R = s.R;
    var tubeHi = s.U.uTubeHi.value, cal = s.U.uCalcium.value;
    for (var c = 0; c < 12; c++) {
      var lead = c === 0 || c === 4;
      for (var q = 0; q < 2; q++) {
        var cc = lead ? cal : tubeHi, sh = (q ? 1.15 : 0.8) * (lead ? 0.9 : 0.8);
        mesh.userData.col.setXYZ(c * 2 + q, cc.r * sh, cc.g * sh, cc.b * sh);
      }
    }
    inner.add(mesh);
    var X = new T.Vector3(), Y = new T.Vector3(), Z = new T.Vector3(), P = new T.Vector3(), UP = new T.Vector3(0, 1, 0), M = new T.Matrix4(), D = dirs(12, R);
    var bx = new T.Vector3(), by = new T.Vector3(), bz = new T.Vector3();
    return {
      meshes: [mesh], geos: [geo],
      update: function (prog, time) {
        for (var c = 0; c < 12; c++) {
          var ln = c % 3, speed = 0.42 + 0.07 * ln, ph = Math.floor(c / 3) * (Math.PI / 2) + ln * 0.9, tc = ph + time * speed;
          var lane = (ln - 1) * 0.095;
          X.set(-2.7 * Math.sin(tc), 0.76 * Math.cos(2 * tc + 1), 1.55 * Math.cos(tc) + Math.cos(2 * tc)).normalize();
          Z.crossVectors(X, UP).normalize();                               // across (this is -L of the shader)
          Y.crossVectors(Z, X);
          P.set(2.7 * Math.cos(tc), 0.38 * Math.sin(2 * tc + 1), 1.55 * Math.sin(tc) + 0.5 * Math.sin(2 * tc));
          P.addScaledVector(Z, -lane).addScaledVector(UP, 0.075);
          var e = smooth((prog - 0.25 - 0.03 * c) / 0.4);
          P.x += D[c * 3] * (1 - e) * 3; P.y += D[c * 3 + 1] * (1 - e) * 3; P.z += D[c * 3 + 2] * (1 - e) * 3;
          for (var q = 0; q < 2; q++) {
            var sx = (q ? 0.2 : 0.42) * e, sy = (q ? 0.05 : 0.08) * e, sz = 0.085 * e * (q ? 0.8 : 1);
            bx.copy(X).multiplyScalar(sx); by.copy(Y).multiplyScalar(sy); bz.copy(Z).multiplyScalar(sz);
            M.makeBasis(bx, by, bz);
            M.setPosition(P.x + (q ? Y.x * 0.065 : 0), P.y + (q ? Y.y * 0.065 : 0), P.z + (q ? Y.z * 0.065 : 0));
            mesh.setMatrixAt(c * 2 + q, M);
          }
        }
        mesh.instanceMatrix.needsUpdate = true;
      }
    };
  }

  // Dub Party: 120 thin bars in a ring (tilted, off to camera-right) and one gradient screen plane.
  function buildDubSolids(s, T, inner) {
    var geo = new T.BoxGeometry(1, 1, 1), mesh = solidMesh(s, T, geo, 120), R = s.R;
    var ring = new T.Group();
    ring.position.set(1.5, -0.45, -1.3); ring.rotation.set(-0.45, -0.25, 0.38); ring.scale.setScalar(0.74);
    ring.add(mesh); inner.add(ring);
    var sg = new T.PlaneGeometry(2, 1.24), U = s.U;
    var sm = new T.ShaderMaterial({
      uniforms: { uTime: U.uTime, uAmt: { value: 0 }, uTubeHi: U.uTubeHi, uSpike: U.uSpike, uFarCol: U.uFarCol },
      vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: SCREEN_FRAG, transparent: true, depthWrite: true
    });
    var scr = new T.Mesh(sg, sm); scr.position.set(-0.1, 0.4, 0.3); scr.rotation.set(0.02, 0.2, 0); scr.renderOrder = 4; scr.frustumCulled = false;
    inner.add(scr);
    var D = dirs(120, R), M = new T.Matrix4(), Q = new T.Quaternion(), Pv = new T.Vector3(), Sv = new T.Vector3(), AX = new T.Vector3(0, 0, 1);
    var tubeHi = U.uTubeHi.value, spike = U.uSpike.value, col = mesh.userData.col;
    return {
      meshes: [mesh, scr], geos: [geo, sg],
      layout: function (narrow) {            // portrait: screen above, ring below, both clear of the text panel
        if (narrow) { ring.position.set(0.3, -0.9, -1.3); ring.scale.setScalar(0.56); scr.position.set(-0.3, 1.25, 0.3); }
        else { ring.position.set(1.5, -0.45, -1.3); ring.scale.setScalar(0.74); scr.position.set(-0.1, 0.4, 0.3); }
      },
      update: function (prog, time) {
        var beat = Math.exp(-(time * 1.6 % 1) * 4.5);
        for (var i = 0; i < 120; i++) {
          var th = i / 120 * Math.PI * 2;
          var w1 = 0.5 + 0.5 * Math.sin(th * 5 + time * 2.1), w2 = 0.5 + 0.5 * Math.sin(th * 11 - time * 3.3 + 1.7), w3 = 0.5 + 0.5 * Math.sin(th * 2 + time * 0.9);
          var amp = 0.1 + 0.5 * (0.55 + 0.45 * beat) * (0.25 + 0.45 * w1 + 0.3 * w2) * (0.35 + 0.65 * w3);
          var e = smooth((prog - 0.2 - 0.3 * ((i * 7) % 120) / 120) / 0.4);
          Q.setFromAxisAngle(AX, th);
          Pv.set(Math.cos(th) * 2.05 + D[i * 3] * (1 - e) * 3, Math.sin(th) * 2.05 + D[i * 3 + 1] * (1 - e) * 3, D[i * 3 + 2] * (1 - e) * 3);
          Sv.set(Math.max(2 * amp * e, 0.0001), 0.034 * e, 0.06 * e);
          M.compose(Pv, Q, Sv);
          mesh.setMatrixAt(i, M);
          var hot = 0.7 * Math.min(1, Math.max(0, (amp - 0.35) / 0.35)), sh = 0.55 + 0.3 * (amp / 0.6);
          col.setXYZ(i, tubeHi.r * sh + (spike.r - tubeHi.r * sh) * hot, tubeHi.g * sh + (spike.g - tubeHi.g * sh) * hot, tubeHi.b * sh + (spike.b - tubeHi.b * sh) * hot);
        }
        mesh.instanceMatrix.needsUpdate = true; col.needsUpdate = true;
        sm.uniforms.uAmt.value = smooth((prog - 0.35) / 0.4);
      }
    };
  }

  /* ---------------- build ---------------- */
  function build(s) {
    var T = s.T, V3 = T.Vector3, U = s.U, R = s.R;
    var f = s.phone ? 0.42 : 1;
    var st = { items: [], phone: s.phone };

    var shared = ["uTime", "uPx", "uFocus", "uFocusRange", "uFogNear", "uFogFar", "uSoma", "uTubeHi", "uSpike", "uCalcium", "uFarCol"];
    function mkMaterial(fn, size, bright, useN, depthTest) {
      var uni = {};
      shared.forEach(function (k) { uni[k] = U[k]; });
      uni.uProg = { value: 0 }; uni.uSize = { value: size }; uni.uBright = { value: bright }; uni.uUseN = { value: useN ? 1 : 0 };
      return new T.ShaderMaterial({
        uniforms: uni, vertexShader: VERT_HEAD + "\n" + fn + "\n" + VERT_MAIN, fragmentShader: FRAG,
        transparent: true, depthWrite: false, depthTest: !!depthTest, blending: T.AdditiveBlending
      });
    }

    var defs = [
      { name: "fly", bulb: 0, fn: FLY_FN, build: buildFly, size: 0.034, bright: 0.85, tilt: [-0.75, -0.35, 0.08], scale: 1.12, shift: [0, 0, 0] },
      { name: "cars", bulb: 1, fn: CAR_FN, build: buildCars, size: 0.026, bright: 0.8, tilt: [-0.85, 0.25, 0], scale: 1.0, shift: [0, 0, 0] },
      { name: "dub", bulb: 2, fn: DUB_FN, build: buildDub, size: 0.03, bright: 0.9, tilt: [-0.14, -0.32, 0], scale: 0.92, shift: [0, 0, 0] }
    ];
    defs.forEach(function (d) {
      var L = new PointList();
      d.build(L, R, f);
      var geo = L.toGeometry(T, R);
      var mat = mkMaterial(d.fn, d.size, d.bright, d.name === "fly", true);
      var pts = new T.Points(geo, mat);
      pts.frustumCulled = false; pts.renderOrder = 5;
      var grp = new T.Group();
      // The group sits just ahead of the bulb, on the axon, turned to face the camera of that stop.
      var dAhead = 7.0;
      var c = s.axon.getPointAt(Math.min(1, (s.bulbs[d.bulb] + dAhead) / s.axonLen));
      var camAt = s.camCurve.getPoint(s.camTag[["bulb1", "bulb2", "bulb3"][d.bulb]] / s.camN);
      grp.position.copy(c);
      grp.lookAt(camAt);
      var inner = new T.Group();
      inner.rotation.set(d.tilt[0], d.tilt[1], d.tilt[2]);
      inner.scale.setScalar(d.scale);
      inner.add(pts); grp.add(inner);
      var solid = d.name === "cars" ? buildCarSolids(s, T, inner) : d.name === "dub" ? buildDubSolids(s, T, inner) : null;
      grp.visible = false;
      s.world.add(grp);
      st.items.push({ name: d.name, geo: geo, mat: mat, pts: pts, grp: grp, inner: inner, solid: solid, total: L.n, K: s.camTag[["bulb1", "bulb2", "bulb3"][d.bulb]], prog: 0 });
    });

    // Beacons: halos at the three bulbs, bright in the wide view; the wave of light lights them one by one.
    var bp = [], bd = [];
    s.bulbs.forEach(function (b) { var p = s.axon.getPointAt(b / s.axonLen); bp.push(p.x, p.y, p.z); bd.push(b); });
    var bg = new T.BufferGeometry();
    bg.setAttribute("position", new T.BufferAttribute(new Float32Array(bp), 3));
    bg.setAttribute("aD", new T.BufferAttribute(new Float32Array(bd), 1));
    var bm = new T.ShaderMaterial({
      uniforms: { uPx: U.uPx, uWide: U.uWide, uWaveD: U.uWaveD, uTime: U.uTime, uBeaconSize: { value: 9 }, uSpike: U.uSpike, uCalcium: U.uCalcium },
      vertexShader: BEACON_VERT, fragmentShader: BEACON_FRAG,
      transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending
    });
    var bpts = new T.Points(bg, bm); bpts.frustumCulled = false; bpts.renderOrder = 6;
    s.world.add(bpts);
    st.beacons = { geo: bg, mat: bm, pts: bpts };
    st.density = 1;
    s.st = st;
    var tot = 0; st.items.forEach(function (it) { tot += it.total; });
    st.total = tot;
    if (window.__DIVE_DEBUG && window.console) console.info("[dive] station points", st.items.map(function (i) { return i.name + ":" + i.total; }).join(" "));
  }

  /* ---------------- per frame ---------------- */
  // Progress of station i: it assembles as the camera arrives, holds, and shatters as it leaves.
  function update(s, dt, k) {
    var st = s.st; if (!st) return;
    var hi = null, hiP = 0;
    for (var i = 0; i < st.items.length; i++) {
      var it = st.items[i];
      var p = smooth((k - (it.K - 0.8)) / 0.6) * (1 - smooth((k - (it.K + 0.2)) / 0.7));
      if (s.cut) p = Math.abs(k - it.K) < 0.01 ? 1 : 0;
      it.prog = p;
      it.mat.uniforms.uProg.value = p;
      it.grp.visible = p > 0.003;
      it.grp.scale.setScalar(s.camera.aspect < 1 ? 0.68 : 1);          // narrow screens: a smaller scene fits the frame
      if (it.grp.visible && !s.cut) it.inner.position.y = Math.sin(U_time(s) * 0.6 + i) * 0.06;
      if (it.solid && it.solid.layout) it.solid.layout(s.camera.aspect < 1);
      if (it.solid) { it.solid.meshes.forEach(function (m) { m.visible = it.grp.visible; }); if (it.grp.visible) it.solid.update(p, U_time(s)); }
      if (p > hiP) { hiP = p; hi = it; }
    }
    // the main axon's walls clear around the active station (no tunnel mouth behind it)
    s.U.uStAmt.value = hiP;
    if (hi && hiP > 0.003) hi.grp.getWorldPosition(s.U.uStPos.value);
  }
  function U_time(s) { return s.U.uTime.value; }

  // Dive lite: draw only a share of the points (they are shuffled, so the scene thins evenly).
  function setDensity(s, f) {
    var st = s.st; if (!st) return;
    st.density = f;
    st.items.forEach(function (it) { it.geo.setDrawRange(0, Math.max(1, Math.floor(it.total * f))); });
  }

  function dispose(s) {
    var st = s.st; if (!st) return;
    st.items.forEach(function (it) {
      it.geo.dispose(); it.mat.dispose();
      if (it.solid) { it.solid.geos.forEach(function (g) { g.dispose(); }); it.solid.meshes.forEach(function (m) { if (m.material) m.material.dispose(); if (m.dispose) m.dispose(); }); }
    });
    st.beacons.geo.dispose(); st.beacons.mat.dispose();
    s.st = null;
  }

  window.DiveStations = { build: build, update: update, setDensity: setDensity, dispose: dispose };
})();
