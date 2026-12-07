# Review: Generations, first round (2026-12-07)

## How I checked
- **Real-time headless Edge,** not shoot.sh, at:
  - 1440x900 (light and dark), 1280x620 (short viewport), 900x700, 768x1024, 641x900, and 390x844 (light and dark);
  - reduced motion and JS off.
- **Measured:** scroll feel with wheel input, idle parking, and 10 round trips Plain to Generations to Plain.
- **Compared:** the reference shots in `refs/out/`.
- **Files:** scripts and shots are in `scratchpad/critic11/` (`g.mjs`, `gt.mjs`).
- **Clean-up:** every Edge I started was killed by PID, and I confirmed each one was gone.

## Verdict: fix first

## AI-made or human-made?
**Neither yet: it reads as a developer's prototype.** The idea is human and specific: a training run you scroll through, a long-exposure history, race notes in plain words, and the header as a bridge. No template does that. The execution undersells it:
- a grey rounded-rectangle track framing a default text page;
- kerbs drawn as red dashed strokes on both edges, which read as a CSS `border: dashed`;
- a label box pasted over the content;
- light-mode trails that end in khaki.

**Pretty?** Light mode: not yet. It is mostly greige, and the payoff (the trail picture) is a thin 40px band at the screen edge that only fills in late. Dark mode is clearly prettier: on slate, the additive trails look like night light trails. The phone dock is charming. Next to landonorris or lusion, the desktop first screen has no scale. It shows a 72px name in a large empty grey field inside a diagram.

## Issues, ranked

1. **Text collides with the label and the track.**
   - **The label hides text.** It is fixed at bottom-left with an opaque Concrete box (`style.css` `.gen-label`), and everything that scrolls past y = 766–828 goes under it. In shots it cut "simulated neurons." in half, hid "Demo" in "Demo coming soon", and covered the start of the Dub Party row.
   - **Text runs onto the road.** Content scrolls straight across the bottom straight: "Self-driving cars", "film. Use headphones.", and in the reduced-motion still the whole footer sits on the road with kerb dashes through it.
   - **At 641–1240px, text reaches the chicane.** `--pad` is 80px, but the right chicane bulges the road's inner edge to about 100px from the edge. At 768px, row text reaches x=688 while the road starts at x=668.

   **Fix, in three parts:**
   - **(a) Move the label onto the bridge,** as a highway gantry sign. Put it inside the sticky header, between the logo and the nav, in Overpass 700 14px with the 3px Leader rule. Below 1100px, give it a second 32px header row. Phone keeps its in-oval label.
   - **(b) Put the track above the page.** Set `[data-theme="generations"] .page-fx { z-index: 30; }` (the header stays at 50). In `paintBase`, fill everything outside the road's inner edge with Concrete, so text slides cleanly *under* the track on all sides instead of crossing it. The footer already has 160px of bottom padding, so the last line can still reach the infield.
   - **(c) Clear the chicane.** At 641–1240px use `--pad: 120px`, or set the chicane `amp` to 20 when `W < 1100` in `buildTrack`.

2. **The bridge does not read as a bridge.**
   - **What goes wrong.** At widths over 1240px, the header's Concrete fill spans only the content column (x=200 to 1240). The top straight therefore ends in two hard vertical cuts at x=200 and x=1240, as if the road were cropped, and the header has no visible edges.
   - **Fix.** Make the deck full-bleed and give it an edge:
     ```css
     [data-theme="generations"] .top {
       box-shadow: 0 0 0 100vmax var(--slide), 0 1px 0 100vmax var(--stain);
       clip-path: inset(0 -100vmax -6px);
     }
     ```
     Then add a soft deck shadow: a `::after` that is 6px tall, `linear-gradient(rgba(0,0,0,.10), transparent)`, spans the full width and sits at `bottom: -6px`. At 641–1240px this already looks right, because the header covers the full straight and the track's corners come out from under it.

3. **The learning curve stalls, then jumps, and the best car gets worse.**
   - **What goes wrong.** From `__GEN.gen(k)`:
     - gens 1–13: best 16, 15, 22, 22, 22, 31, 31, **24, 23**, 31, 31, 31, 32%;
     - gens 14–20: 62, 81, 90%, then 9/24, 22/24, 24/24 and 24/24 cars home.

     So for about 65% of the scroll, the picture and the label hardly change ("best got 31%" at both gen 7 and gen 12). The best then drops from 31% to 23% at gens 8–9, which a genetic algorithm with elitism never does.
   - **Fix.** Add elitism: in `gen(k)`, give car 0 the previous generation's leader's noise (`f`, `a`, `p`, `bias`), so `best(k) >= best(k-1)`. Then spread the curve: use the plan's `amp` exponent (1.6, not 1.15) and soften the per-bend penalty in `gen()` from `1 + 0.3 * bno` to `1 + 0.12 * bno`.
   - **Target.** The best moves round the track about every 2 generations, the first finisher arrives near gen 12, and all 24 finish by gen 19. Check the table again with `__GEN.gen(k).best` for k = 1–20.

4. **The colours: light mode turns olive, and the kerbs read as a dashed border.**
   - **What goes wrong.** The OKLCH ramp turns the cool way (blue, teal, green, gold). In light mode gens 15–19 come out khaki or olive, and the end state is a mustard-green band rather than gold. Builder's worry confirmed. Separately, the kerbs are 4px red dashes over Concrete on *both* edges of every bend, so the whole track reads as a dashed rounded rectangle.
   - **Fix, ramp.** In `readColors`, interpolate in straight OKLab, with no hue rotation: `ramp[k] = fromLab([a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t])`. The middle generations pass through a quiet slate, and only the late ones go gold, which also makes the gold the payoff.
   - **Fix, kerbs.** Draw them as real kerbs, on the outside edge of each bend only (`T.side`):
     1. a 5px solid white (`col.road`) underlay;
     2. then the Kerb red at `setLineDash([8, 8])` on top;
     3. with `lineCap = "butt"`.

5. **Phone: the hero is a blank screen and the h1 is cramped.**
   - **What goes wrong.**
     - The `.hero` min-height (`max(520px, 100svh - header)`) also applies at 390px. Under "Scroll to train the cars." there is about 330px of empty Concrete before the dock.
     - The h1 sits 10px below the header's hairline.
   - **Fix.** Inside `@media (max-width: 640px)`, add `[data-theme="generations"] .hero { min-height: 0; } [data-theme="generations"] .hero-text { padding-top: 40px; }`. Projects then starts on the first screen, above the dock.

## Measured and fine
- **Contrast, light** (Ink, Faded and Car on Concrete): 11.9:1, 5.4:1 and 5.6:1.
- **Contrast, dark** (Ink, Faded and Car on `#1B2128`): 14.1:1, 7.1:1 and 7.7:1.
- **Leader gold** is used only for the label's rule (decorative), so its 2:1 is fine.
- **Phone, 390px.** No sideways scroll, and no tap target under 44px. The dock is 100px tall, the label sits inside the oval on one line ("Generation 14. None finished."), and the body has 100px of bottom padding.
- **Scroll feel (desktop, Lenis).** Smooth, with steady frames (median 6.9ms, p95 7.1ms, max 7.2ms at 144Hz) and no hitches. The whole page is only 1168px of scroll at 1440x900, though, so one wheel notch moves about 2 generations and the run is over in about 12 notches. Consider mapping the 20 generations to the first 85% of the scroll, so gen 20 arrives as the footer does. Nav anchors land correctly under the sticky header.
- **Parking.** After 3 idle runs with no scroll, the ticker parks. I measured 0 rAF calls over 3s and 0 pending. A wheel wakes it.
- **Reduced motion.** No Lenis, 0 rAF calls when idle, and the still scene is drawn 120ms after scrolling stops (gen 18 at 90%). The hint changes to "Scroll to see later generations."
- **Teardown, 10 round trips.**
  - 0 rAF per second afterwards, 0 pending, 0 timers and 0 intervals.
  - No theme listeners, nothing left in `page-fx` or `hud`, no GSAP tweens on the global timeline, and the `lenis` class is removed.
  - Native wheel scroll works on Plain afterwards (0 to 400px).
  - No ScrollTrigger. GSAP 3.13.0 and Lenis 1.3.30 are pinned.
- **No JS.** The page falls back to the site's default theme, and everything is readable.

## What works: keep
- **The trail history.** Especially in dark mode, where the additive cyan-to-gold trails look like a real long exposure. It is the theme's best idea, and it is already deterministic and rewinds correctly.
- **The race notes.** "Every car crashed at the first bend.", "No car finished. The best got 62% of the way round." and "9 of 24 cars finished the lap." are plain, specific and true to the run.
- **The phone dock.** A small oval with the label inside it is a distinct, finished object.

---

# Round 2 (final), 2026-12-07

**Verdict: owner decides.**
- **It works:** text is readable everywhere, the bridge and gantry sign work, nothing regressed, and teardown is clean.
- **Not at the owner's bar yet** for "very pretty" or "looks made by a skilled designer":
  - The desktop first screen is still a 72px name in a large empty grey field, framed by a rounded track.
  - In light mode the kerbs still read as a red dashed border.
- Dark mode is the better version. The owner should look at both before pushing: `start index.html`, then pick Generations and toggle the OS colour scheme.

How I checked:
- Real-time headless Edge (GPU), not shoot.sh, at:
  - 1440x900 (light and dark), 1280x620, 1280x800, 768x1024 and 641x900;
  - 390x844 (light and dark);
  - reduced motion.
- I took the learning table from `__GEN.gen(k)` and ran 10 round trips for teardown.
- Scripts and shots are in `scratchpad/critic13/` (`g.mjs`, `gt.mjs`, `g-ph.mjs`, and the `g-*.jpg` shots).
- Every Edge was killed by PID and confirmed gone.

## Round-1 issues
| # | Round-1 issue | Now |
|---|---|---|
| 1 | Text collides with the label and the track | **Fixed.** See the details below the table. |
| 2 | The bridge doesn't read as a bridge | **Fixed.** The deck is full-bleed with a soft shadow, and there are no hard cuts at x 200 or 1240. The track's top corners come out from under it. `overflow-x: clip` gives no sideways scroll at any width, and the sticky header still holds. |
| 3 | The learning curve stalls and the best gets worse | **Half fixed.** See the table below. |
| 4 | Olive light trails; kerbs read as a dashed border | **Half fixed.** See the details below the table. |
| 5 | Phone hero blank, h1 cramped | **Fixed.** Projects starts on the first screen above the dock. The h1 has room under the header. |

**Issue 1.**
- The label is a gantry sign on the deck (Overpass 14/13 with the Leader rule). At 641–1099px it takes its own header row.
- The track sits above the page with Concrete outside the road, so text slides cleanly *under* it at every width I tried. Nothing crosses the road.

**Issue 3.** Elitism works: the best never drops. But the curve is flat at both ends.

| Gens | Best | Cars home |
|---|---|---|
| 1–5 | 22% | 0 |
| 6–8 | 31% | 0 |
| 9–12 | 62, 81, 89, 91% | 0 |
| 13 | – | 11 of 24 |
| 14 | – | 17 of 24 |
| 15–20 | – | 24 of 24 |

That is at 1440x900; 1280 and 768 look the same. So the gantry text does not change for 5 notches at the start or the last 6, which is half the scroll.

**Issue 4.**
- **Ramp:** straight OKLab, with no olive. Light ends in a clear gold band, and dark ends in yellow.
- **Kerbs:** they are on the outside of bends only. In dark mode the white underlay shows, so they read as real red-and-white kerbs.
- **Light-mode kerbs:** the underlay is `#FFFFFF` on a near-white road (`generations.js:285`), so it disappears. Light mode still shows red dashes.

## Checks that passed
- **Teardown:** 10 round trips Plain to Generations to Plain, with a wheel each round:
  - 0 rAF per second, 0 pending, 0 timers, 0 intervals and 0 theme listeners;
  - `page-fx` and `hud` are empty, there are 0 GSAP tweens, and the `lenis` class is removed;
  - ResizeObservers were 10 created and 10 disconnected;
  - native wheel scroll on Plain goes from 0 to 400.
- **Parking:** 0 rAF in 2s once scrolling settles.
- **Phone, 390px, light and dark:** no sideways scroll, and no tap target under 44px. The dock label is on one line ("Generation 12. 2 of 12 finished."). Dark is clean.
- **Reduced motion:** a still scene, with crashed cars where they stopped and finished cars queued at the line.
- **Contrast:** the gantry uses Ink and Faded on Concrete or slate, the same tokens as round 1 (11.9:1 and 5.4:1 light, 14.1:1 and 7.1:1 dark). Focus is a 2px ring: `#1D4DB0` in light and `#8DB3FF` in dark.

## Left for the owner, ranked
1. **The desktop first screen is empty and has no scale** (`g-1440-0.jpg`).
   - **What goes wrong:** at gen 1, the only movement is a cluster of cars in the bottom-right corner. The h1 is 72px in an 1,300 x 760 grey field.
   - **Next to the references:** landonorris and lusion both fill the first screen with one big thing.
   - **Fix (a):** make the name the big thing. Set `[data-theme="generations"] { --h1-max: 128px; --h1-vw: 9vw; }` (Overpass 800 holds up at that size).
   - **Fix (b):** show the goal. In `paintBase`, draw gen 20's leader path once, at 10% Leader, 1.5px. The first screen then shows a faint gold racing line round the whole loop, and the run fills it in as you scroll.
2. **Light-mode kerbs still read as a dashed border.**
   - **Where:** `generations.js:285–286`.
   - **Fix:** in light mode, after the two kerb strokes, stroke a 1px `rgba(28,33,38,.28)` edge on each side of the kerb band (offsets `ko ± kw/2`). Change the dash to `[10, 10]`. The white blocks then have an edge and read as kerb blocks, not gaps.
3. **The learning curve is flat for half the scroll** (table above).
   - **Where:** `gen()`, line 218.
   - **Fix:** replace the amp line with `amp = 0.12 + 0.58 * Math.pow(1 - q, 1.2)`. The measured range is the reason: the best leaves 22% at amp ≈ 0.66, and every car finishes at amp ≈ 0.15. The new curve spends gens 2–19 inside that range, not gens 6–14.
   - **Check:** re-run `node scratchpad/critic13/gt.mjs table`. The target is the first finisher at gen 11–13 and all 24 home at gen 18–19.
   - This replaces my round-1 advice (exponent 1.6), which caused part of the early plateau.
4. **Dark-mode trails wash out to white mid-run** (`g-1440d-75.jpg`).
   - **What goes wrong:** at gen 15, the 15 additive leader lines on almost the same line add up to pure white, so the blue-to-gold story only shows at gen 20.
   - **Fix:** pass `last = (j === k)` from `paintHist` into `paintGen`, and use leader alpha `dark ? (last ? 0.3 : 0.12) : 0.45` (line 303).
5. **Light mid-run trails go tan or taupe** (`g-undefinedr-75.jpg`, gen 15). It is the OKLab midpoint of blue and gold in light, and it looks muddy rather than "quiet slate".
   - **Fix:** in `readColors`, blend in two OKLab segments: Car to `#6B7785` (slate) for t up to 0.5, then slate to Leader.
6. **The header is 143px at 641–1099px.** It stacks the logo and nav, the theme picker, then the gantry, which takes 16% of a 900px screen.
   - **Fix:** in that range, put the gantry label on the theme-picker row: `.gen-label { order: 8; flex: 1 1 auto; }` and keep the picker `order: 9`. That makes 2 rows, about 112px.
7. **Phone crash slides spray outside the dock oval** (right end, `g-ph-75.jpg`).
   - **Fix:** on phone, clip the history canvas to the oval: `hc.save(); tracePath(hc, T.half + 8, 0, T.N - 1); hc.clip();` before painting the gens, then `hc.restore()`.

## Human-made or AI-made, and pretty?
- **Human idea, prototype finish.** A training run you scroll, race notes in plain words, and a gantry sign on a bridge are all specific and un-templated.
- **Light mode still reads as a developer's diagram:** a grey rounded-rectangle loop with red dashed edges around a default text page.
- **Dark mode reads designed:** night light-trails, real kerbs and a gold finish.
- **Pretty:** dark yes, light not yet. Neither has a first screen that stands next to the references.

## Keep
- **The gantry sign on the bridge.** It is the best fix this round and reads as a real object.
- **Text sliding under the track.** Clean at every width.
- **Dark mode's night-trail look, and the phone dock.**
