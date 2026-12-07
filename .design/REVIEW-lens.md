# Review: Lens theme (`index.html?theme=lens`), 2026-12-07

**Verdict: fix first.** The click flood is vivid and is the best single frame in any theme so far. But row text sits on the brightest strokes and fails contrast. At rest, the hero shows one lit lobe and a ghost. The phone label prints on top of the credit.

How I checked:
- Real-time headless Edge (GPU) with the CDP scripts in `scratchpad/critic12/` (`d1`, `p1`, `r1`, `r2`, `cx.mjs`).
- Text contrast: I measured it per text line against a screenshot of the background, with the text hidden. "Shadow" keeps the theme's text-shadow halo. "Raw" removes it.
- shoot.sh was not used, because virtual time hides the sweep.
- Every Edge I started was killed, and I confirmed none were left.

## Issues, most important first

### 1. Row text over the brain fails contrast, at rest and during the flood
**Where:** desktop, Projects and Games rows. The row body runs from x 528 to 1190 at 1440 wide. The veil is full only to about x 768 (`style.css` `.lens-veil`: column + 34rem). It fades to 0 by about x 1128. The brain is fixed, centred at about x 922.

**Measured contrast** (first line of each row paragraph, 18px):

| Line | State | Shadow p95 | Raw p95 | Raw worst |
|---|---|---|---|---|
| FlyBrain row, line 1 | Flood | 3.54:1 | 1.89:1 | 1.15:1 |
| Cars row, line 1 | Flood | 5.67:1 | 4.12:1 | 1.24:1 |
| Dub Party row, line 1 | Flood | 4.79:1 | 3.47:1 | 1.18:1 |
| Cars row, line 1 | Rest, lamp nearby | 7.06:1 | 4.21:1 | 1.27:1 |
| FlyBrain row, line 1 | Rest, lamp nearby | 4.92:1 | 2.66:1 | 1.72:1 |

"It finds fruit using only" sits directly on the white mushroom-body lobes (shot `d-y760-flood.jpg`).

The hero is fine: h1 and lead stay at 14.5:1 even in the flood, and the header, hint and credit are all 7:1 or better.

**Fix:**
- In `lens.js`, add a passive `scroll` listener (with `ctx.signal`, throttled to rAF). It toggles `wrap.classList.toggle("past-hero", heroCopy.getBoundingClientRect().bottom < 0)`.
- Add a second veil div, `.lens-veil2`. Use `linear-gradient(90deg, rgba(15,26,48,.74) 0, rgba(15,26,48,.74) calc(max(0px,(100vw - 1040px)/2) + var(--pad) + 61rem), rgba(15,26,48,0) calc(... + 61rem + 160px))`.
- Set `opacity: 0; transition: opacity .4s`, and `.past-hero .lens-veil2 { opacity: 1 }`.
- 74% of the darkness over pure white still leaves about 5:1 before the text-shadow. The right optic lobe, past x 1190, stays vivid while scrolling.

### 2. At rest the hero is not catchy: one lit lobe, the left third dead, and a small lit core
**Where:** desktop hero (`d-load-3300.jpg`).
- After the sweep the lamp parks on the right optic lobe. The rest of the brain is a 7% ghost, so most visitors see a rainbow fan and empty navy.
- The left optic lobe (about x 460–650) is under the 82% veil. Even with the lamp right on it, it barely shows (`d-hover-optic_L.jpg`).
- The first 40% of the load sweep happens under the veil, so the visible sweep lasts about 0.6s.
- The mask is fully opaque only to 38% of r (`style.css` mask stops). The plan said 55%, so the "reward" disc is small.

**Fix:**
- **(a)** Move the brain up: set `cy0 = .30*H - Wb/4` in `layout()`. Its bottom (about y 500) then clears the h1 (y 540).
- **(b)** Stop darkening the area above the text in the hero. Give `.lens-veil` `mask-image: linear-gradient(180deg, transparent calc(var(--tt) - 90px), #000 calc(var(--tt) - 20px))`. `--tt` is the top of `.hero-copy` in the viewport, set by the same scroll handler as issue 1 (0 once past the hero).
- **(c)** Change the mask stops to `#000 0, #000 55%, rgba(0,0,0,.45) 80%, rgba(0,0,0,.07) 100%`.
- **(d)** End the load sweep with a short preview flood, once per load. Call `lightAll()` with `[300, 350, 700]` when the sweep finishes. Every visitor then sees the whole brain once, which makes the click worth trying.

### 3. Reads as generative rainbow art more than a fly brain (the human-vs-AI tell)
**Where:** the full brain (`d-flood-200.jpg`, `p-dbl.jpg`).

**What is wrong:**
- The optic lobes are thin, evenly rainbow-striped radial fans. They are set apart from a near-circular central brain by an empty gap. The lobula-plate tracts converge on one focal point, which reads like a projector beam or an audio visualiser.
- Additive overlaps turn the mushroom bodies into milky white-grey tubes (white blobs on the phone). That is the centre of the image, and it loses all hue.
- The antennal-nerve fibres all end on one flat line (v = .455), so the bottom looks cut with a ruler.
- A real FlyWire or Brainbow brain is a wide, smooth bean. The thick, kidney-shaped medullas touch the central brain, and each region is dominated by 2–3 hues.

**Fix (all in `build()`):**
- Move the optic lobe centre from `.5` to `.42` in `OL()`, so the lobes meet the central rind.
- Make the medulla band `k .55–.90` (was `.64–.86`) and the tissue `ringFill` `.55–.9`.
- Widen the central ellipse to `.40 × .36`, and update the rind and target radii to match.
- In the lobula-plate tracts, spread the start `th` over `±.6` (it is already random) and spread the end targets by ±.04 in v. Most importantly, start each fibre at `OL(sg, .22 + rand()*.12, th)` so they leave from the whole inner face, not one point.
- For mushroom-body bundles, drop the alpha from `.42/.46` to `.2`. Give each bundle one clone dye plus one accent, not `curDyeOf` runs across all six.
- For the antennal nerve, end each fibre at `v = .40 + rand()*.06`, and draw the last 30% as a second segment at half alpha.
- Bias the dye picks per region: optic lobes cyan, violet and lime; central brain magenta, yellow and orange. That gives clonal territories, not a uniform rainbow.

### 4. Phone: the label prints over the credit, and the 9s sweep teleports and always ends on the same lobe
**Where:** phone hero (`p-4000.jpg`).
- **Overlap:** the label (y 291–318) sits on top of "Fly brain drawn in code, not real data." (y 301–324). Both texts are unreadable.
- **Sweep:** the lamp samples show it parked at x 367 (r 128) until 9.5s. At 9.6s it jumps to x 23 with r 19, then regrows. It pops off and on every 9s.
- **Repetition:** both the load sweep and every auto sweep end at `.94` (right optic lobe), so the phone only ever teaches "Optic lobe".
- **Flood panel:** during the double-tap flood, `.lens-glow` tints the whole 230px box. You see a lighter rectangle with hard top and bottom edges.

**Fix:**
- In `place()`, on phone, clamp `ph - lh - 8` to `ph - credit.offsetHeight - lh - 6`. Better: move `.lens-credit` out of the hero box, under it in normal flow.
- In `startSweep()`, sweep from the current `x` to the next of five fixed region points, cycling. Ease `r` from its current value, not from 0 (drop the `easeO(p*6)` grow from zero).
- Add `@media (max-width:640px){ [data-theme="lens"] .lens-glow { display:none } }`, or cap it the way desktop does.

### 5. Minor: the label chip is a stock tooltip
**Where:** `.lens-label` in `style.css`.

**What is wrong:** the 2px cyan left border on a dark chip is the default "callout" pattern.

**Fix:** remove `border-left`. Draw a 1px Faded hairline (24px) from the lamp edge to the chip as a ::before positioned by the same `place()` corner, like a specimen pointer. Set the region name in Ink 700 and the gloss in Faded.

## Checks that passed
- **Lamp feel (desktop):**
  - The glide is smooth: 542 frames over 120 moves, with a 7.0ms median and 7.1ms p95.
  - The label shows after the lamp rests. It named all six probe points correctly and never landed on text in 6 hovers.
  - rAF sleeps after settling, with 0 calls in 1s idle. It also stops when the tab is hidden, even mid-flood.
- **Reduced motion:**
  - No sweep runs, and the lamp jumps to the pointer in under 40ms.
  - The radius is fixed at 240 and the flood is instant.
  - No rAF is left after the 1.5s flood.
- **Focus:** a 2px cyan `#6FDCFF` outline with a 3px offset, visible on navy.
- **390px:**
  - No sideways scroll (scrollWidth 390), and drag and tap work.
  - Dragging does not scroll the page (`touch-action: pan-y` holds).
  - No tap targets under 44px.
- **Teardown:** 10 round trips between Lens and Plain left 4 listeners before and 4 after. Timers, intervals, rAF, IntersectionObserver and Lens nodes were all at 0 → 0. The 4 leftovers are theme.js's own:
  - the picker `change` (theme.js:196)
  - the colour-scheme `MediaQueryList change` (theme.js:206)
  - a font `<link>` `load`/`error` pair (theme.js:106–107)

  None are from Lens. Optional: give the link pair `{ once: true }`.

## Keep
1. **The click flood.** The 350ms open into the full stained brain is the catchy moment the owner asked for. Do not slow it or tone it down.
2. **The naming lamp.** It shows after a short rest, avoids the text and uses plain words. It is specific to FlyBrain and teaches something.
3. **The engineering.** A seeded one-time chunked draw, CSS-variable-only moves and a loop that sleeps. Keep this architecture through the fixes.

---

# Round 2 (final), 2026-12-07

**Verdict: ship.** Every round-1 issue is fixed or mostly fixed, nothing regressed, and teardown is clean. Before pushing, fix item 1 below (about 10 minutes). The rest is polish the owner can take or leave.

How I checked:
- Real-time headless Edge (GPU), not shoot.sh, at 1440x900, 1280x720, 1024x768 and 390x844 (touch). I also ran reduced motion.
- The scripts are in `scratchpad/critic13/` (`l-d1`, `l-p1`, `l-r1`, `l-idle`, `l-crop`, `l-flood.mjs`).
- I measured contrast the round-1 way: a screenshot of the background with the text hidden, with and without the halo.
- Every Edge I started was killed by PID, and none with a critic13 profile is left.

## Round-1 issues
| # | Round-1 issue | Now |
|---|---|---|
| 1 | Row text failed contrast over the brain | **Fixed.** See the raw contrast results below the table. |
| 2 | Hero at rest: one lit lobe and a dead left third | **Fixed.** See the details below the table. |
| 3 | Rainbow generative art, not a fly brain | **Mostly fixed.** See the details below the table, and item 2 for what is left. |
| 4 | Phone: label over the credit, teleporting sweep, glow box | **Fixed.** See the details below the table. |
| 5 | Stock tooltip chip | **Fixed,** but the pointer is wrong on phone (item 1). |

**Issue 1 contrast, raw (no halo).**

| Line | State | Worst pixel now | Round 1 |
|---|---|---|---|
| Cars row, line 1 | Flood, y 1400 | 6.42:1 (p95 8.4:1) | 1.24:1 |
| FlyBrain row, line 1 | Flood, y 760 | 7.09:1 | 1.15:1 |

- At rest with the lamp at the text edge, every row line is 11.7:1 or better.
- The hero h1 and lead are 14.4:1 even in the flood.
- The header, hint and credit are 7.1:1.

**Issue 2.**
- The brain sits above the h1 at 1440x900: the canvas ends at y 500 and the h1 starts at y 540. Nothing above the hero text is veiled.
- The left optic lobe is now as bright as the right one under the lamp.
- The load sweep ends in a preview flood, so at 3.3s the whole stained brain is on screen (`d-load-3300.jpg`). That is now the best first frame on the site.

**Issue 3.**
- The lobes meet the central brain through a cyan neck.
- Colour comes in region patches: cyan, lime and violet in the optic lobes; magenta, yellow and orange in the centre.
- The edge fades hide the rectangle, and the antennal-nerve ends no longer line up.

**Issue 4.**
- Label and credit no longer touch: the label bottom is at y 294 and the credit top at y 300.
- Auto sweeps glide from the current spot. At 10.2s the lamp moved from x 351 to x 39 over 1.5s, with r easing from 114 to 94; it no longer pops from 0.
- The sweep cycles through regions: optic lobe right, then left, then on.
- There is no glow box on phone.

## Checks that passed
- **Hover labels:** 6 of 6 are named correctly at the new brain position (optic L and R, calyx, lateral horn, central complex and antennal lobe). None lands on text.
- **Lamp glide:** 545 frames over 120 moves, with a 6.9ms median and 7.1ms p95. The loop sleeps: 0 rAF per second from 5s after load (sweep, flood and settle all finished). The tab-hidden state stops it mid-flood.
- **Reduced motion:** no sweep. The lamp is at the pointer in under 40ms with r 240, the flood is instant, and 0 rAF is pending after 2s.
- **Teardown:** 10 round trips Lens to Plain leave 4 listeners before and 4 after (all theme.js's own). Timers, intervals, rAF, IntersectionObserver and Lens nodes are all 0 → 0. Lens re-mounts fine afterwards.
- **390px:**
  - No sideways scroll, and no tap target under 44px.
  - A drag does not scroll the page.
  - A double tap floods to r 1266.
- **Focus:** a 2px `#6FDCFF` ring with a 3px offset.

## Left for the owner, ranked
1. **Phone: the pointer line points away from the lamp.**
   - **Where:** `lens.js` `place()`, around lines 405–408.
   - **What goes wrong:** when no corner fits, the label falls back to corner 0 and is then clamped, but the hairline is still drawn for corner 0 (up-left). In `p-8800.jpg` the lamp is on the right optic lobe and the line points up-left toward the central brain, so the label seems to name the wrong part.
   - **Fix:** choose the corner and angle *after* clamping:
     ```js
     var cxp = x < ax + lw / 2 ? 0 : lw, cyp = y < ay + lh / 2 ? 0 : lh;
     var dx = x - (ax + cxp), dy = y - (ay + cyp), ang = Math.atan2(dy, dx) * 180 / PI;
     var len = Math.max(0, Math.min(24, Math.hypot(dx, dy) - r * .55));
     pt.style.cssText = "left:" + cxp + "px;top:" + cyp + "px;width:" + len.toFixed(0) + "px;transform:rotate(" + ang.toFixed(0) + "deg)";
     ```
2. **Two generative tells remain in the anatomy** (`l-flood-zoom.png`).
   - **What goes wrong:**
     - The optic lobes are still evenly cut sunburst wedges with a regular grid of layer ticks, which reads like a radial chart or speaker grille.
     - The calyces, antennal lobes and central-complex core still burn to pure white from additive stacking.
     - The yellow-magenta fan-shaped-body arch reads like a wifi or rainbow icon.
   - **Fix, in `build()`:**
     - Medulla layer ticks (line 166): lower alpha from `.42` to `.18`.
     - In `clonal()`, widen the run lengths (lo 3 → 2, hi → 3x the current value) and jitter each column's `th` by ±.006, so the wedge edges are ragged, not ruled.
     - Draw the calyx dots, the antennal-lobe glomeruli and the central-complex core at half their alpha. Or draw them last with `globalCompositeOperation = "source-over"`, so they keep their dye instead of going white.
     - Draw the fan-shaped body as 8–10 separate short arcs with gaps, not one solid band.
3. **The glow disc spills past the brain and bands under the veil.**
   - **Where:** at 1440x900, a lighter disc right of and below the brain (x 1100–1440, y 450–650). At 1024 it sits right of the brain. In the scrolled view, faint vertical stripes show under the rows (x 780–1130), where the 0.82-to-0 veil gradient runs over the glow (`l-crop-below.png`).
   - **Fix:** in `layout()`, give `.lens-glow` the canvas's left, top, width and height, plus the same 9% edge mask as the canvas, so it only lights brain tissue. Or lower its alphas to `.045` and `.015`.
4. **The flood under the rows is muted** (`d-y760-flood.jpg`). With the second veil at 74%, a click below the hero lights the right optic lobe and a dim ghost.
   - **Why it can change:** contrast has headroom (worst raw pixel 6.4:1).
   - **Optional fix:** drop `.lens-veil2` to `rgba(15,26,48,.64)` and re-run `l-d1.mjs`. Keep it only if the worst raw pixel on row text stays at 4.5:1 or better.

## Human-made or AI-made, and pretty?
- **Human-made, with one tell.** The idea (a lamp that names fly-brain regions, an honest credit line, and a flood as the reward) is specific to Sai's FlyBrain. No template does that.
- **The tell:** the sunburst optic lobes and white-hot cores still look procedural up close (item 2).
- **Pretty:** yes. The preview-flood hero (`d-load-3300.jpg`) is vivid, composed above the name, and holds up next to lusion's first screen for impact, even though it is 2D linework, not 3D.

## Keep
- **The preview flood at the end of the load sweep.** Every visitor sees the whole brain once.
- **The two-veil split:** the hero stays vivid, and the rows stay readable.
- **The sleeping loop and the region-hop sweep on phone.**
