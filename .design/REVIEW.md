# REVIEW: Dive pass 2

**Verdict: fix first.** There are no black frames anywhere, and the sound pill, cut mode, phone and frame rate all pass. But the page still reads as AI-made, and there is one bug the owner has already complained about: a full-screen pink flash inside the axon and at every station. That fix is one line, and I tested it.

## How I checked
- **Real time only:** headless Edge with DevTools on the Intel UHD GPU (ANGLE / D3D11), from `file://`. Scripts and frames are in the scratchpad folder `critic9/` (images in `critic9/shots/`). `shoot.sh` was used for layout only, and the layout is fine.
- **Black frames:**
  - 4 real wheel flights (3 down, 1 up; 2,547 frames).
  - 808 parked scroll positions: every 20 px over the whole page and every 6 px through the three stations (16,002 frames).
  - A 4.5 s park at 19 positions to catch the idle pixel-ratio switch.
  - A posed sweep from k 0 to 17 every 0.005 (3,400 poses), with the stations and the wide-view uniforms driven.
- **Pink flash:** brightness of the frame edges, sampled on every frame, at each stop, with cell 0 firing.
- **Reference comparison:** side by side with `refs/out/igloo-*.jpg` and `lusion-*.jpg`.
- Every Edge and Node process I started has been closed.

## Builder's claims, checked
| Claim | Result |
|---|---|
| No black frames (the open note) | **Pass.** 0 black frames in every test above. The darkest pose on the route is k 15.x, with a mean of 0.0054, and it is not black. The fix from round 2 holds. |
| Three stations, shatter and re-assemble at k ± 0.6 | **Works.** Progress at K−0.55 is 0.38, at K−0.35 it is 0.81, and at K+0.65 it is 0.28. See issues 2 to 4 for how it looks. |
| Pull-back, held wide view, release | **Works.** The wide view is held from y 6023 to the footer, and the release turns into a particle cloud. See issue 5 for framing. |
| Lite levels with FXAA always on | **Pass.** The phone starts at level 1, with bloom off, AA on, pixel ratio 1.5 and 6,739 station points. It draws at **29.2/s** both parked and scrolling (cap 30). Desktop runs at **94/s** in the hero and **104 to 129/s** at the stations and the wide view, with the pointer moving, at level 0. |
| Sound pill | **Pass, with one naming fault** (issue 6). It is visible in the header (121×44 on desktop, a 44×44 icon on the phone). The focus ring is a 2 px Spike pill, clearly visible (`shots/pill-focus.png`). Enter and click both toggle it. The mute is saved (`dive-sound=off`) and comes back muted after a reload. Switching theme removes the pill and leaves 0 live GL contexts. |
| Cut mode | **Pass.** There is one still per stop, the stations are fully built, and there is 0 rAF at rest. |
| Phone at 390 px | **Pass for layout.** No sideways scroll and no tap target under 44 px. The framing problems are in issues 2 and 5. |

## Issues, most important first

1. **A full-screen pink flash inside the axon and at every station (must fix).** When cell 0 fires, its pulse runs down the main axon. Unlike the spike bands, the pulse has no near-camera guard, so it lights every wall around the camera (`shots/c0-cars-0.jpg`, `shots/wash-desk.jpg`).
   - **When it happens:**
     - the load fire at 2.6 s, for anyone who scrolls down in the first ~8 s;
     - a click on the big hero cell;
     - a random wide-view fire of cell 0, if you then scroll back up.
   - **Measured** (frame-edge brightness, max ÷ median): axon 2.84×, FlyBrain 2.48×, cars **3.60×**, Dub Party 3.43×, for 9 to 33 frames each time. That is the "flicker" and the "muddy pink" the owner already reported.
   - **Fix:** in `themes/dive.js:233` (TUBE_FRAG), right after `float pl = pulse(vNeu, vDist, vKind);`, add:
     ```glsl
     if (vKind > 1.5 && vKind < 2.5) pl *= mix(smoothstep(4.0, 14.0, vDepth), 1.0, uOut);
     ```
   - **Tested** at runtime: the swing drops to 1.11 to 1.18×, with 0 frames over 1.6×. The pulse still shows further down the tunnel.

2. **Every station sits on a black tunnel mouth.** The camera at each bulb looks straight down the onward axon. Behind each subject sits a dark disc with concentric rings and a crescent rim, which reads as a stock "wormhole" and pulls the eye off the subject:
   - the crescent shows through the fly's thorax;
   - it sits in the middle of the car track;
   - a dark disc and a stray tube cut into the Dub Party screen.
   - On the phone, the fly's head sits inside the bulb neck (`shots/phone-fly.jpg`).
   - **Fix:** while a station is up, clear the main-axon walls near it. In TUBE_FRAG add `uniform vec3 uStPos; uniform float uStAmt;`, and just before `gl_FragColor`:
     ```glsl
     if (mainAx) { float cl = 1.0 - smoothstep(2.5, 8.0, distance(vW, uStPos)); a *= 1.0 - 0.85 * uStAmt * cl; col *= 1.0 - 0.6 * uStAmt * cl; }
     ```
     In `DiveStations.update`, set `uStAmt` to the highest `it.prog` and `uStPos` to that group's `getWorldPosition()`.
   - **Tested:** the vortex is gone and the track reads cleanly (`shots/clr-cars-0.jpg` against `clr-cars-1.jpg`).
   - The other neurons' tubes still cross the Dub screen. Move that group about 1.2 units to camera-right (`shots/shift-*`).

3. **The cars and Dub Party read as templates, and they do not follow the plan.** Plan 10.3 asks for "12 instanced box cars" and "120 instanced bars" with "a plain glowing rectangle". The build makes all three stations additive point clouds. So they look the same as each other, and like every particle demo:
   - The cars are 12 fuzzy glowing lumps on a triangle loop. They do not read as cars.
   - The Dub ring is a perfectly centred circular music visualiser around a dotted rectangle. That is the most common visualiser template there is.
   - **Fix:** keep the fly as points; it is the one that works. Make the other two solid:
     - **Cars:** an `InstancedMesh(BoxGeometry(0.32, 0.1, 0.13), MeshBasicMaterial)` (12 instances), placed from the same `trk()`/`trkD()` in JS. Use flat Tube-hi on the sides and a lighter top face (vertex colours), so they read as objects. The lead car is Calcium. Keep the point trail behind it.
     - **Dub:** an `InstancedMesh` of 120 thin boxes scaled in y by the same amplitude formula. Break the symmetry: tilt the ring about 20° and offset it from the screen.
     - **Screen:** one plane with a soft vertical gradient and the scan band, not dots.

4. **The assemble and shatter look like stock bokeh** (the builder's own note, confirmed). At K−0.55 the frame fills with large cream and pink soft discs (`shots/sh-fly-0.55.jpg`).
   - **Fix:** in `themes/dive-stations.js` VERT_MAIN:
     - `gl_PointSize = clamp(rawPx, 2.0, mix(6.0, 40.0, e));`
     - `... * smoothstep(2.0, 6.0, depth);` (in place of `smoothstep(0.5, 2.5, depth)`)
   - **Tested:** the largest discs are gone (`shots/bk-fly-in-1.jpg`). The rest of the bokeh comes from the bulb's own vesicles. Fade those to about 30% while `uStAmt > 0` (the same uniform as issue 2), so the scattered fly is the only thing moving.

5. **The wide view is not composed, and on the phone it is hidden.**
   - **Desktop** (`shots/y06023.jpg`): the network is a fuzzy ball mid-left, the axon runs off the right edge, and the third beacon is out of frame. "The whole network" does not show the whole route.
   - **Phone** (`shots/phone-wide.jpg`): the network is cut by the left edge and sits behind the Videos panel. The top 30% and bottom 45% of the screen are empty.
   - **Fix:**
     - **Desktop:** in `dive.js:719-720`, move the `wide`/`wide2` look point to the midpoint between cell 0 and bulb 3, and pull the camera back about 15%, so all three beacons are in frame.
     - **Phone:** after `cam.lookAt(...)` in `update()`:
       ```js
       if (cam.aspect < 1 && U.uWide.value > 0) cam.setViewOffset(innerWidth, innerHeight, -0.38 * innerWidth * U.uWide.value, 0.3 * innerHeight * U.uWide.value, innerWidth, innerHeight); else cam.clearViewOffset();
       ```
   - **Tested:** with (−0.38, +0.16) the network is centred (`shots/phw-wide-1.jpg`). Use 0.3 for the vertical value to lift it clear of the panel.

6. **The sound pill's name does not match its label** (WCAG 2.5.3). The visible text is "Sound on" or "Sound off", but `aria-label` is always "Mute sound". Voice-control users who say "click Sound on" get nothing.
   - **Fix** in `themes/dive-sound.js` `paint()`:
     - `btn.setAttribute("aria-label", "Sound")`
     - `btn.setAttribute("aria-pressed", me.muted ? "false" : "true")`
   - Then flip the two CSS selectors in `style.css:508-509`: `[aria-pressed="true"]` gets the Spike icon, and `[aria-pressed="false"]` gets the faded colour.

## AI-made or human-made?
**It reads as AI-made**, at about 70%. A designer would name these tells:
1. **Everything glows and nothing is solid.** Every element is additive, bloomed and translucent. Station points ignore depth (`depthTest: false`), so the fly draws over the bulb wall in front of it. igloo's whole look is opaque, textured, lit forms in fog, and lusion's is glossy solids with real reflections. Dive has no single surface that catches light.
2. **The palette and the props are the default "neon AI" kit:** violet fog, hot pink, cream bokeh, a particle-built object, a circular audio visualiser, and a centred black-hole tunnel. igloo uses one cool grey and white. Dive uses five glow colours in one frame.
3. **Everything is dead centre in a void, with text in boxes.** Each subject is centred on the tunnel axis. Each heading and paragraph sits in its own dark rectangle, like a template overlay. igloo frames off-centre against a horizon and keeps its type tiny and unboxed in the corners. Only Dive's corner label ("4 of 8") is at that level.

What reads as human: the route idea (your portfolio is a signal running down an axon to a synapse per project), the fly itself, and the bulbs with their vesicles in the side view.

## Keep these
- **The fly.** It has calm wing beats, a brain that fires from the middle outward, and a clear silhouette. It is the one station a designer would screenshot.
- **The side view of the bulbs at "Pulling back"** (`shots/y05664.jpg`): real shapes, vesicles inside, deep background. It is the most igloo-like frame on the page.
- **Robustness:** 0 black frames in about 22,000 sampled frames, a 30 fps phone with AA, a working cut mode, and clean teardown. Do not regress any of it while fixing the above.

---

# REVIEW: Dive fix round 2 (final check)

**Verdict: fix first. One must-fix: the screen goes fully black for single frames on the way down the route, and stays black if you stop scrolling at some spots just after bulb 3. The fix is two one-line clamps, and I checked that it works. Everything else the builder claimed holds up.** This was round 2 of 2, so the owner decides what happens next.

## How I checked
- **Real-time only:** headless Edge with DevTools on the Intel UHD GPU (ANGLE / D3D11), from `file://`. All scripts, crops and frames are in the scratchpad folder `critic8/`.
- **Camera:** I ran 6 real mouse-wheel flights (940 to 2116 px/s) and swept the route every 0.05 k. I swept the exit every 0.0025 k and the whole route every 0.01 k.
- **Flicker:** I parked the camera at all 8 stops for 5 s each and read back every frame. This is the same test as round 1.
- **Tone:** I compared the same stops with round 1's frames (`critic7/flick/*.jpg` against `critic8/flick/*.jpg`).
- **Edges:** I compared crops posed with the shipped FXAA and with no AA. I also tested the thin tubes alone, with particles hidden, under three different wire-AA minimum widths and two rim variants.
- **Other checks:** 150% scaling, the phone (390 px, touch), reduced motion, no WebGL, 10 theme round trips, and the console with the debug flag off.
- **Layout:** `shoot.sh` only, which uses virtual time. Desktop and phone are both fine, with no overlap.
- Every Edge I started was closed with `taskkill /T`.

## Builder's claims, checked
| Claim | Result |
|---|---|
| 1. Exit whip fixed (k 11–15) | **Pass.** At 1159 px/s the worst turn over k 11–15 is **5.35° per 60 Hz frame** (target 6). It was 22° in round 1. At 1870 px/s it is 9.3° (was 27°). The turn now reads as a slow pan: the camera barely moves while it turns (0.2 to 0.4 units per frame). |
| 1b. k 5–7 left at about 6.7° | **Confirmed, and it is now the sharpest turn on the route.** 5.5° at 940 px/s, **7.0° at 1159**, 9.75° at 1870. See issue 3. |
| 2. Polygon edges | **Pass for what was changed.** The bulb outlines are now round (`critic8/cmp/ba.png`, bottom). The cell 0 membrane and nucleus are smooth arcs at the soma stop (`cmp/n.png`). Triangles: 119,898 on desktop and 90,778 on the phone, under the 200k budget. Still faceted: the *other* cells' bodies (detail 3) when they are big on screen at the soma stop. That is issue 5. |
| 3. Inside the cell body | **Pass on both targets.** Mean linear luminance over the **full frame**, which is the region of round 1's 0.069 figure: **0.031** in the screenshot and 0.0277 in the GL buffer (target 0.035 or less). Mid-grey haze over the **right 58%** (x ≥ 42%, y 40 to H−50), which is the region of round 1's 43%: **25.0%** (target 30% or less). The right 58% mean is 0.0425, which matches the builder. The cell body is now only 1.2 to 1.5 times as bright as the bulb stops (it was 3.5 times), and the membrane rim and nucleus are the brightest things on screen. |
| 4. Thin tubes, wire AA 0.7 px | **No measurable effect.** With particles hidden, slow hero drift: pixels that flip 3 or more times are **17.83% with wire AA and 17.85% with it switched off**. The crops are identical (`cmp/w.png`). The tubes in the hero are 3 to 4 px wide, so they never hit the 0.7 px floor. The beaded look comes from the rim highlight, which is less than a pixel wide. My round-1 fix aimed at the wrong cause. See issue 2. |
| 5. Phone label fades while scrolling | **Pass.** During a touch scroll it fades to 0 within about 200 ms. It is back to full opacity about 350 ms after the scroll ends. No sideways scroll (390). No tap target under 44 px. |
| 6. FXAA warning gated by `__DIVE_DEBUG` | **Pass.** With the flag off, the console is empty on both desktop and phone. |
| Flicker (re-run) | **Pass, no regression.** Parked brightness swing is 1.00 to 1.09 at the soma, pull-back and wide stops, and 1.24 to 1.28 at the hero, axon and bulbs (slow spike bands). Pixels that flip 4 or more times: at most 0.024% (hero), 0% at the axon and bulbs. |
| Frame rate (re-run) | **Better.** At 100% scaling the hero renders **94/s** (81 in round 1). At 150% scaling: 60/s while the pointer moves at pixel ratio 1.25, and 29/s when parked at the new 1.5 ratio. Phone: 28.7/s at rest and 29/s while scrolling (30 cap). |
| No WebGL / reduced motion / teardown | **Pass.** 0 canvases and 0 three.js requests without WebGL. 0 rAF at rest and during a full scroll in cut mode. After 10 round trips: 0 live GL contexts, 0 rAF, 0 timers, 0 extra listeners. |

## Issues, most important first

1. **Black frames: the whole screen goes black (must fix).** In the tube and cell-body shaders, `fr = 1.0 - abs(dot(normalize(vN), normalize(vV)))` can come out slightly below 0 when a surface faces the camera exactly. Then `pow(fr, 1.5)`, `pow(fr, 2.8)` and `pow(fr, 3.0)` return NaN. The bloom blur spreads that one NaN pixel over the whole frame, and the frame comes out black.
   - **Where:** `themes/dive.js:217` (TUBE_FRAG) and `:263` (SOMA_FRAG).
   - **Measured:**
     - A posed sweep of the whole route every 0.005 k finds **11 black poses**: k 1.33, 1.53, 2.155, 2.275, 3.085 and 3.58 (on the way into the cell body), and 12.13, 12.15, 12.285, 12.32 and 12.405 (the exit).
     - In real time, one of three wheel flights showed **5 single all-black frames**, at k 4.18, 12.01, 12.17, 12.31 and 12.58.
     - **When parked**, 9 of 102 scroll positions between y 4266 and 4436 (just after the Dub Party row) leave the screen **black until you scroll again**.
   - With bloom off, or with the tubes hidden, those frames render normally. This is exactly the kind of "sometimes it flickers" the owner reported.
   - **Fix** (in both lines):
     ```glsl
     "  float fr = clamp(1.0 - abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);",
     ```
   - **Checked:** with this patched in at runtime, the same whole-route sweep finds **0 black poses** (was 11).
   - **Re-test:** sweep k 0 to 16 every 0.005 and park at every scroll y from 4260 to 4450. The target is 0 frames with mean brightness under 0.001.

2. **Thin tubes still look beaded, and wire AA does nothing in practice** (`dive.js:219`). The beads come from the rim, `rimS = pow(fr, 2.8)`, which is a highlight thinner than a pixel on tubes that are only a few pixels wide.
   - **Fix:** pass the tube's on-screen radius to the fragment shader and soften the rim on small tubes.
     ```glsl
     // TUBE_VERT: add "varying float vPxR;" and, after vWire = 1.0 / grow;
     vPxR = pxR * grow;
     // TUBE_FRAG: add "varying float vPxR;"
     float thin = smoothstep(3.0, 12.0, vPxR);
     float rimS = pow(fr, mix(1.2, 2.8, thin));
     // before gl_FragColor:
     a *= mix(0.7, 1.0, thin);
     ```
   - **Checked:** patched at runtime, the hero lines become continuous instead of beaded (`critic8/cmp/r2.png`, middle). The hero gets 8% brighter overall (mean 15.05 to 16.29), and the cell 0 rim stays crisp because it is more than 12 px wide.
   - **What it does not fix:** sparkle while moving, measured per lit pixel, is unchanged. That needs more pixels. The idle pixel-ratio switch already gives 150% screens more pixels when parked.
   - This is a polish item, not a blocker. Owner, judge by eye.

3. **The axon1 → bulb1 turn (k 5–7) is now the sharpest on the route.** It is 7.0° per frame at 1159 px/s and 9.75° at 1870, while the camera also moves 2 to 3 units per frame. Only 259 px of scroll separate the two stops (y 1250 → 1509).
   - **Fix:** give the first project row more room, which pushes bulb 1 about 225 px further down:
     ```css
     [data-theme="dive"] #projects > .row:first-of-type { margin-top: 25vh; }
     ```
   - **Target:** 6° or less at about 1150 px/s. That needs about 300 px or more between the stops; 25vh gives about 480 px.

4. **On 150% screens, the parked pixel-ratio switch costs a frame, and the image visibly sharpens after 3 s.** The switch from 1.25 to 1.5 adds a 50 ms frame. The first pointer move afterwards adds a 31 ms frame (from `resize()` reallocating the targets). In the hero, where the mouse keeps moving and stopping, the image goes soft, then sharp, then soft again. It is mild.
   - **Fix (optional):** only switch to `prIdle` when the camera is parked *and* `s.heroF < 0.5`, which means not in the hero. Or accept it.

5. **Other cells still show flat facets when they are close** (`dive.js:598-599`). At the soma stop, neighbouring cell bodies (detail 3, about 30 edges round) fill 150 to 200 px of screen, and their lower outlines are visibly straight segments (`cmp/n.png`, top sphere).
   - **Fix:** `IcosahedronGeometry(1, 5)` for `somaGeo` and `(1, 4)` for `nucGeo`. That adds about 26k triangles, for about 146k in total (budget 200k).
   - **Re-check:** the hero still renders at 85/s or more.

6. **Phone label over text when parked (accept).** It now hides while scrolling, as asked. If you stop with a project paragraph at the very bottom, it can cover the text: 8 of 41 parked positions, for example "FlyBrain" at y 1228. It has its own backing, so it stays readable. Leave it.

7. **Pass 2 notes (not blocking):**
   - The approach to "Pulling back" (k 14.55 to 15.55) still has under 1% of pixels lit, with a mean of 0.003.
   - The 160vh gap above Videos is about 1.45 screens with no text, carried only by the exit scene. It is fine now that the exit is calm, but pass 2's stations should fill it.

## Keep these
- **The new exit.** It now pans smoothly off the axon into the side view of bulb 3 (k 12.5 to 14). This is the best camera move on the route.
- **The cell body.** It is dark now, with the nucleus and membrane rim the brightest things on screen, and no lilac veil.
- **The round bulbs and the 48-sided axon,** together with the parked calm and the deep blacks from round 1. Hero frame rate went *up* (94/s) even with more triangles.

---

# REVIEW: Dive pass 1, fix round 1 (and a Specimen note)

| Part | Verdict |
|---|---|
| **A. Dive, pass 1** (`index.html?theme=dive`) | **Fix first (short list).** Two of your three complaints are fixed. **Flicker:** with the camera parked, it is gone at every stop. **Milky look inside the axon and bulbs:** the darks are now deep, there is no banding, and no more pink wash. **Edges:** the stair-steps are smoothed, but two problems remain: the bulbs and the nucleus still show flat polygon sides, and the thin far tubes look dotted and slightly soft. Inside the **cell body** the picture is still milky. The flight is smooth everywhere **except leaving bulb 3**, where the camera still whips about 90° in a blink. |
| **B. Specimen phone fix** (`neurons.js`) | **Ship.** The load cascade now crosses the phone screen from left to right and stays calm. |

## How I checked
- **Real-time only:** headless Edge with DevTools on the real Intel UHD GPU (ANGLE / D3D11), from `file://`. I did not use `shoot.sh`. Scripts and images are in the scratchpad folder `critic7/`.
- **Camera:** I traced three real mouse-wheel flights, at 880, 1150 and 1810 px/s. I also swept the route every 0.05 k and measured how far the view turns and how much of each frame has content.
- **Flicker:** I parked the camera at all 8 stops for 5 s each, at the real idle rate of about 26 frames/s. I read back every frame and counted mean-brightness swing, frame-to-frame change, and pixels that flip up and down 4 or more times. The heat maps are in `critic7/flick/`.
- **Edges:** I posed the same frames with the shipped FXAA, with no AA, with 4x MSAA, and at 150% and 200% screen scaling. The crops are in `critic7/aa/` (`zoom-hero.png`, `zoom-side.png`, `dpi.png`).
- **Look:** I compared tone statistics against my previous frames at the same stops, and checked for banding with levels boosted 4x (`critic7/c/band.png`).
- **Text:** I read the pixels under every text box over 49 scroll positions and through the intro, 3 times at each position.
- Every Edge I started was closed with `taskkill /T`. The Edge and node processes still running belong to Windows and your other apps, not to these tests.

---

## A. Dive: fix first

### Builder's claims, checked
| Claim | Result |
|---|---|
| Flicker fixed (parked) | **Pass, confirmed.** The parked brightness swing is 1.01 to 1.09 at the soma, pull-back and wide view, and 1.24 to 1.28 at the axon and bulbs. That is the spike bands passing, slowly. It was 2.7 to 3.8 before, and the target was 1.5 or less. Pixels that flip 4 or more times in 5 s: at most 0.03% (hero), 0% at the bulbs. No twinkle. |
| Synapse look: ACES, dithering, rims, dark fog | **Pass at all 3 bulbs and the axon.** Darkest 5%: 17 to 18 (it was 53 to 90). Share of mid-grey "haze" pixels: 22 to 31% (it was 42 to 97%). No banding even with levels boosted 4x, because the dither is doing its job. **But the cell-body stop was not treated** (issue 3). |
| Edges: FXAA after tone mapping, cap 1.25 | **Partial.** Stair-steps on silhouettes are gone. But FXAA cannot fix polygon corners (issue 2), and it smears sub-pixel tubes into dotted, softer lines (issue 4). **Your bulb crops `edge-bulb-*.png` are blank** (flat background), so they prove nothing. |
| Renders/s | DPR 1 hero: **81/s** (you claimed 89). 150% scaling: **48/s** (you claimed 59). 200% scaling: 45/s. Native resolution would be 29/s at 1.5x and 18/s at 2x. 4x MSAA on the scene target: 45/s, so FXAA was the right call on this GPU. |
| Is the 1.25 cap blurry on high-DPI? | **Yes, visibly softer** at 150% and 200% than native (`aa/dpi.png`): fine dendrites go mushy. It is acceptable as a frame-rate trade-off, but see issue 4. |
| Camera, worst turn | Turns stay **at or under 8.5° per 60 Hz frame everywhere except k 11.9 to 12.9** (leaving bulb 3): **16° at 880 px/s, 22° at 1150 px/s, 27° at 1810 px/s.** The view turns 88° in total within about 130 px of scroll. Issue 1. |
| Soma, hillock and axon spacing | **Pass.** 270, 270, 215 and 259 px. Turns there are at most 4.8° per frame at 880 px/s. |
| "No empty-fog frames" | **Mostly.** Nothing is empty during the flight. The approach to "Pulling back" (k 14.6 to 15.5) is very dim: under 1% of pixels are lit, and only a faint axon is visible. The pull-back is pass 2, so this is a note, not a blocker. |
| Pull-back gets ~270px | **Pass.** 4414 to 4684. |
| Hero subject (cell 0) | **Pass.** One bright cell right of center with a warm nucleus. The rest sit back, and the cluster starts below the header. A clear "you will fly into this one". |
| Header and corner label on panels | **Pass.** Worst case over the brightest pixel (0.93 luminance, during the intro): header ink 9.93:1, faded 4.77:1. Label 10.43 and 5.01. Hero, headings, rows, the empty state and the hint all have ink at least 9.76, faded at least 4.69 and Spike links at least 4.51. |
| Phone 390 | **Pass.** No sideways scroll (390). Panel 419 to 777, GitHub 676 to 724, hint 736 to 761, label 806 to 832: nothing overlaps and everything is on screen. Row gap 0. No tap target under 44px. 29 renders/s at rest and 28.8/s while scrolling (30 cap). This is emulated on the laptop GPU, so it is not a real-phone fps. |
| No WebGL | **Pass.** 0 three.js requests, 0 canvases, one `console.info("Dive: WebGL is not available")`. |
| Reduced motion | **Pass.** 0 rAF at rest and during a full scroll, the camera cuts to each stop, and a click burst ends with 0 pending. |
| Teardown | **Pass.** 10 round trips: 0 live GL contexts, 0 rAF, 0 timers, 0 extra listeners, ResizeObservers 16 of 16 disconnected. Specimen on a fresh load requests 0 library files. |
| D3D FXAA warning (X3595 / X4000) | **Harmless but visible to every Windows visitor,** even without the debug flag. It comes from the stock three.js FXAA loop. It is avoidable (issue 6). |

### Issues, most important first

1. **The camera still whips when leaving bulb 3** (`themes/dive.js:711-722`, `:668-674`; `style.css:447-448`). `out`, `out2` and `exit` (k 12 to 14) have no scroll stops of their own, so they are squeezed into the 675 px between the Dub Party row and the Videos heading. The look point swings from "down the axon" to "back at the bulb", 88° within about 130 px. At a normal scroll that takes about 6 frames, and you see the axon wall fill the screen as it passes (`critic7/k/s1.png`, k 12.25 and 12.5).
   **Fix:** give the exit its own scroll room.
   ```js
   // rebuildWaypoints, replace the bulb3 line with:
   var b3 = mid(q("#games .row"));
   { y: b3, k: tag.bulb3, st: 5 },
   { y: b3 === null ? null : b3 + 0.35 * vh, k: tag.out },
   { y: b3 === null ? null : b3 + 0.8 * vh,  k: tag.out2 },
   { y: b3 === null ? null : b3 + 1.1 * vh,  k: tag.exit },
   ```
   ```css
   [data-theme="dive"] #videos > h2 { margin-top: 100vh; }   /* was 40vh, together with #games > h2 */
   ```
   Keep `#games > h2` at 40vh by splitting that rule. **Target:** at most 6° per 60 Hz frame at 1150 px/s across k 11 to 15. Re-run `critic7/flight.mjs 160 45`.

2. **Polygon edges on the bulbs and the nucleus.** This is the "edges are noticeable" that FXAA cannot fix (`dive.js:500`, `:581-582`, `:470`). The main axon has 22 sides and 1-unit rings. So each bulb's outline is a row of straight facets (`critic7/flick/crop.png` left, `aa/zoom-side.png`). The nucleus (IcosahedronGeometry detail 2) shows hard straight edges when you pass it inside the cell body (`flick/soma.jpg`, `crop.png` right). Cell 0's 5-sided dendrites look like creased ribbons up close.
   **Fix:**
   - The axon: `addTube(axon, Math.ceil(AL / 0.4), 48, axonR, 0, 0, 2, 17);` That is about +20k triangles, and the total stays near 100k, well under 200k.
   - The main cell only: draw it with its own one-instance meshes:
     ```js
     s.somaGeo0 = new T.IcosahedronGeometry(1, 16); s.nucGeo0 = new T.IcosahedronGeometry(1, 16);
     var soma0 = new T.InstancedMesh(s.somaGeo0, s.somaMat, 1), nuc0 = new T.InstancedMesh(s.nucGeo0, s.nucMat, 1);
     // same matrices and aNeuron [0] as instance 0; in the shared meshes set instance 0 to makeScale(0,0,0)
     ```
     Add `somaGeo0` and `nucGeo0` to the teardown dispose list.
   - In `grow()`: for `neu === 0` use 10 radial sides and `Math.ceil(len / 0.35)` segments.

3. **Inside the cell body is still milky** (`dive.js:219` darkens the main axon only; `:258-266`; `:944`). The "Inside a cell body" stop (y 765) has a mean brightness **3.5 times** that of the bulb stops. 43% of its pixels are mid-grey haze, and the whole screen is one lilac veil (`flick/soma.jpg`, `soma/s.png` k 2 to 3.5). From inside the membrane you see all 39 other cells at full strength, plus the lilac distance fog.
   **Fix:** add one uniform, `uInCell`.
   ```js
   // update():
   var inCell = smooth((k - s.camTag.membrane + 0.3) / 0.6) * (1 - smooth((k - s.camTag.hillock) / 0.8));
   U.uInCell.value = inCell;
   U.uFarCol.value.set(COL.far).lerp(s.nearCol, inCell);      // s.nearCol = new T.Color(COL.near)
   ```
   ```glsl
   uniform float uInCell;
   float dimOf(float n) { return n < 0.5 ? 1.0 : mix(1.0, 0.55, uHero) * mix(1.0, 0.3, uInCell); }
   // SOMA_FRAG: the face term of cell 0's own membrane goes clear inside, and the rim stays
   float face = vNeu < 0.5 ? mix(0.04, 0.0, uInCell) : 0.04;   // replaces the 0.04 in "a = ((0.04 + 0.55 * edge) ..."
   ```
   **Target at y 765:** mean linear luminance 0.035 or less (today 0.069), and mid-haze pixels 30% or less (today 43%). The nucleus and the membrane rim should be the brightest things on screen.

4. **Thin tubes look dotted, crawl while scrolling, and go soft on high-DPI** (`dive.js:188-200`, `:115`). FXAA blurs tubes thinner than a pixel into dashed lines (`aa/zoom-hero.png`, `flick/crop.png` right). Those dashes crawl when the camera moves: FXAA only cuts the flipping pixels by about a quarter compared with no AA. At 150% scaling the 1.25 cap softens them further.
   **Fix:** use "wire AA" in the tube vertex shader, so no tube is ever thinner than a pixel; fade it instead.
   - In `addTube`, also push the ring centre and radius per vertex: `B.ctr.push(pts[i].x, pts[i].y, pts[i].z); B.rad.push(r);`. Then add them as `aCtr` (3) and `aRad` (1).
   - In the shader:
   ```glsl
   attribute vec3 aCtr; attribute float aRad; uniform float uPx; varying float vWire;
   vec3 ln = leanOf(aNeuron, aKind, aDist);
   vec4 cv = viewMatrix * modelMatrix * vec4(aCtr + ln, 1.0);
   float pxR = aRad * uPx / max(-cv.z, 0.1);
   float grow = max(1.0, 0.7 / max(pxR, 1e-3));
   vec3 p = aCtr + (position - aCtr) * grow + ln;  vWire = 1.0 / grow;
   // TUBE_FRAG: a *= vWire;
   ```
   **Then (optional):** while parked (the existing `idle` state, at 30 fps), raise the pixel ratio to `Math.min(devicePixelRatio, 1.5)`, and drop it back to 1.25 on the first scroll or pointer frame. 150% then gets native sharpness at rest: it renders 29/s there, which fits the 30 fps idle cap.

5. **The phone label covers headings as they scroll past** (`style.css:500`). For example, at y 556 "Inside a cell body" sits on top of the "Projects" chip. It is brief and minor. **Fix (optional):** in the phone block, add `[data-theme="dive"] .dive-loc { opacity: 0.0; transition: opacity .2s; }` while scrolling and show it again 300 ms after the scroll stops (toggle a class in `frame()` using the existing `lastActive`). Or accept it.
6. **The FXAA shader warning on Windows** (`dive.js:111-120`). **Fix:** `r.debug.checkShaderErrors = !!window.__DIVE_DEBUG;` in `makeRenderer`. That gives a clean console for visitors, still logs while debugging, and skips a sync compile check at startup.

7. **Pass 2 notes (not blocking):** the "Pulling back" stop is very dim (mean luminance 0.003). The wide view is a small dim smudge partly behind the Videos panel. 150% scaling renders 48/s in the hero, so the pass-2 fps fallback should watch for that.

### Keep these
- **The parked calm:** spikes only ahead of the camera and 3 times further apart, particles at least 2px with an alpha fade, and bloom threshold 0.6. Parked frames now hold still apart from slow, intended motion.
- **The new look in the axon and bulbs:** ACES, deep blacks in the tunnel, rims that carry the shape, and dithering. Bulb 1 and bulb 3 (`flick/bulb1.jpg`, `bulb3.jpg`) are the most igloo-like frames so far. The side view of bulb 3 on the way out (`k/k13.50.jpg`, `k14.00.jpg`) is beautiful. Once issue 1 gives it room, consider parking "Pulling back" there.
- **The hero subject** (cell 0 lit, the rest at 55%), **the panel header**, and the plumbing: teardown, cut mode, the no-WebGL probe before import, and exact pins.

---

## B. Specimen: ship

| Check | Result |
|---|---|
| Phone load cascade, starting at `nearest(0.1W, 0.1H)` with boost 5 | Light, 4 runs: starts at #6 (24, 23), covers **x 14 to 340**, 12 to 17 fires, all unique, **at most 10 to 13 lit**, about 2.4 s. Dark, 3 runs: 15 to 20 fires, at most 11, 13 and 14 lit. **Pass.** One dark run touched 14, which is at the edge of "about 13" and acceptable. |
| Desktop | The code path is unchanged (the `phone ?` branch only). |

No fixes.
