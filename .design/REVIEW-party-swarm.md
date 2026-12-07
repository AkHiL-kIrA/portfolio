# Review: Party and Swarm (2026-12-07)

Checked with headless Edge at 1440x900 and 390x844 (light, dark and reduced motion), plus real-time DevTools runs for motion, frame timing, audio level and teardown. Scripts and shots are in `scratchpad/critic10/`. I compared against the reference shots in `refs/out/`.

---

## Party: fix first

**AI-made or human-made?** The idea reads as human: a dubbing rythmo band is specific and nobody's template. The execution still gives it away:
1. Most of the time the hero is five empty candy stripes (coral, mint, sky, pink, lemon) with one line of text. That reads as a "fun pastel" stripe banner, which is the colour-soup default.
2. Below the hero, the page is the shared template recoloured: flat Lemon, Coral and Sky slabs, each holding one heading and a row. Nothing from the band (lettering, the sync bar, take ticks) carries down, so the sections could belong to any "playful" theme.

**Pretty?** The hero headline (Bricolage at 75 width, 800 weight, on Booth) is strong, and the reduced-motion still frame, with all five bands lettered, is the best-looking state of this theme. Next to the reference sites, the hero has no scale. It is a 288px strip with a 480px text column under it and about 60% of the width left as empty Booth on desktop.

### Issues, ranked
1. **Most clicks do nothing.** The script plays as a single dialogue (`party.js:177`, each line starts after the previous one ends), so only one band has a word at the bar. I sampled every 100ms for 30s: one band had a word in 84% of samples, two bands in 16%, and never more than two. A click on any other band hits `if (!hit) return;` (`party.js:323`), so a random click fails about 4 times in 5, with no sound and no visual feedback.
   **Fix:** give every band its own queue so all five carry lettering at once. Start band b's script at an offset of `b * loop / G.n`, and let lines on different bands overlap (real multi-actor bands do). Then, on a miss, still play one blip and draw the take tick at the bar, so a click always answers.
2. **The lettering looks boxed and glitchy.** The "word start" mark (`party.js:195`) plus the baseline rule draws a bracket around every word, which reads like a debug or selection overlay. The 1.9x horizontal stretch (`party.js:171`) turns one-syllable words into odd glyphs: "a" looks like a bold "α", and "It" and "it" look heavier than their neighbours.
   **Fix:** delete the word-start mark and keep only the baseline rule. Clamp `sx` to 0.85 to 1.3, and give any leftover duration to the gap after the word instead of the glyph.
3. **The hero has no scale or composition.** Right now it is a stripe banner over a separate small text block. **Fix:** make the bands the first screen. Use 5 x 64px bands (lettering at 0.62 x 64 = 40px) that fill roughly 60vh, and set the h1 in Paper on Booth directly under the last band at the left margin, so the band and the name read as one composition. On desktop, extend the sync bar down through the h1 as a 2px Paper rule; it is the theme's one memorable line.
4. **No keyboard path to the effect, but the hint promises one.** `#hero-fx` is `aria-hidden`, the canvas cannot take focus, and the hint "Click a band to say the line at the bar" is shown to everyone.
   **Fix:** add a real `<button class="party-take">Say the line</button>` in `.hero-copy` next to the hint. It takes the word at the bar on whichever band has one, and gets the Lemon focus ring. Change the hint to "Click a band, or press Say the line."
5. **The sections drop the theme.** Lemon, Coral and Sky slabs, each with one sparse row, read as a generic colour-block template.
   **Fix:** carry the band into each section. Set each h2 on a 40px strip of the block's own player band, lettered in Shantell along a ruled baseline, as if lifted from the hero. Add one Paper take tick beside each row title. Keep everything else as it is.

Minor: the mute button's accessible name is fixed at "Mute sound" (`party.js:85`), while its visible text is "Sound on" or "Sound off". This fails label-in-name (WCAG 2.5.3) for voice-control users. Drop the `aria-label` and keep `aria-pressed`.

### What works: keep
- **Take feel.** On a band with a word at the bar, the flip is exact and well timed. You get an Ink block with the lettering in the band colour, 500ms, then a 200ms fade, and the tick travels with the text.
- **Audio level.** I rendered it offline, since I could not judge by ear: two players with 6 syllables each overlapped peak at -8 dBFS, with RMS about -25 dBFS. It is present without being harsh. Keep the gain.
- **Robustness.** It ran at 144fps with a frame time of about 7ms. rAF stops when the hero is off screen, and there are 0 rAF calls in reduced motion. The flat CSS band fallback works. Contrast is solid: Paper, Lilac and Lemon on Booth, and Ink on every block. Focus is a 2px Lemon ring.

---

## Swarm: fix first

**AI-made or human-made?** The flies themselves read as made by hand. The sprites are illustrated, there are real saccadic flights and grooming, and the shadow offset shows height. Three things read as generated:
1. **The feeding ring is a perfect radial rosette.** Fruit gets 8 evenly spaced flies plus a second ring, all facing the centre (`swarm.js:44-45`), so it reads as a mandala or logo. "Flies forming a pattern" is on the plan's own list of tells.
2. **The flies are spread evenly at random.** Forty flies placed uniformly over the viewport (`swarm.js:658`) read as a sprinkle or particle field, not as insects. Real flies cluster: near light, along edges, near each other.
3. **Without the flies, the page is the cream-serif default with a green tint.** It is a pale off-white plate, a bookish serif, a brick-red link and no other structure. That is tell #1 with the hue shifted.

**Pretty?** It is calm and tasteful, but it is not pretty enough to stand next to the references. On load, 40 small dark bugs evenly spread make the screen look dirty before it looks crafted.

**Readability (measured).** The flies are not a nuisance at rest. At rest, 0% of fly pixels sat on text, on desktop and phone. Right after a scroll it was 10% on desktop and 43% on phone; that fell to 6% after 1s and to 0 by 2.5s, because flies walk off text. Flying flies pass over text at 55% opacity for a fraction of a second. Text contrast passes in both schemes. The one real cost is on phone: every scroll sets off a visible evacuation, because text covers about 40% of the screen.

### Issues, ranked
1. **Break the rosette.** In `dropFruit`, use a random 5 to 9 of the slots. Jitter each slot's angle by ±0.35 rad and its radius by ±30%, and let 1 or 2 flies stand on the slice itself (radius 0 to 5). Give each feeder its own facing: towards the centre, ±40°. The result should look like a loose, uneven huddle.
2. **Make them arrive, not appear.** Start with 4 flies. Bring in the rest one at a time, every 0.6 to 1.5s, each flying in from a screen edge, up to 24 on desktop (not 40) and 10 on phone. Bias landing spots towards the plate's lit centre and towards other landed flies, for example by taking the best of 6 `randomClear` candidates by distance to the nearest neighbour. This gives one orchestrated opening moment and natural clusters instead of an even scatter.
3. **Dark-mode flies look like lice.** The dark palette turns the bodies pale cream (`swarm.js:27`), and on `#15211B` they read as small white parasites. **Fix:** keep the bodies tan (thorax `#B4895A / #8A6540 / #5A3F27`, abdomen similar), keep the red eyes, and add a 0.4px `rgba(255,240,220,.35)` rim so they stay visible on dark.
4. **Give the page beneath a structure of its own.** The flies sit "on the glass", so the page should look like the specimen card under them. Set the Projects, Games and Videos h2s in Alegreya 800 at 48px, with a 1px Ink rule under each heading spanning the content column, and the row titles in Alegreya at 26px. Under each row title, add its subject in Alegreya Sans italic, 15px, `--faded` (for example "Drosophila melanogaster, 140,000 neurons" for FlyBrain), so the page reads as a labelled specimen sheet rather than a cream blog.
5. **Banding and loop cost.** The vignette goes from `#F0F3EC` to `#E3E9E1` (`style.css:709`). That is only about 13 grey levels, so it shows as visible rings on a good screen. Separately, the loop draws at about 33fps when idle but still asks for a frame every vsync (144/s measured). **Fix:** draw the vignette once onto the fly canvas's backing plate with a ±1 level ordered dither, or drop it and use flat Plate. In `tick`, when idle, schedule the next frame with `setTimeout(…, 50)` and then rAF (that is 20fps, as the plan asks) instead of spinning rAF. The same cut helps the size budget: the file is 10.4KB gzipped against a budget of 8KB, so also remove the unused `n = 0` and the triple-pass draw.

### What works: keep
- **Shadows that show height.** The tight shadow when landed and the 18px fainter offset in flight carry the "on the glass" idea with no blur. This is the best detail in the theme.
- **Motion.** Flight is straight, then a sharp turn. There are walking bouts, pauses and grooming jitter. The fast-wave startle reacts within one frame.
- **Text clearance.** Flies walk off text within about 2.5s of a scroll. The reduced-motion still scene keeps flies in the margins.

---

## Shared checks
- **Phone (390px).** Neither theme scrolls sideways. Every tap target is 44px or larger. The Party header wraps cleanly with an icon-only mute.
- **Teardown.** I switched Plain to Party to Swarm 10 times, clicking a band and dropping fruit each round, then went back to Plain. Afterwards: 0 pending rAF, 0 rAF calls per second, 0 timers or intervals. ResizeObservers were 20 created and 20 disconnected; IntersectionObservers 10 and 10. AudioContexts: 10 created, 0 open. No leftover canvases or `.party-snd` buttons, no listeners from either theme, and no exceptions. Clean.


---

# Round 2 (2026-12-07, last round)

I re-checked both themes after fix round 1 with headless Edge in real time (not shoot.sh). I tested at 1440x900, 1280x800, 1024x768 and 390x844, in light, dark and reduced motion, and ran 10 round trips each for teardown. The scripts and shots are in `scratchpad/critic11/` (`p.mjs`, `p2.mjs`, `s.mjs`, `seam.mjs`). Every Edge I started was killed by PID, and I confirmed each one was gone.

## Party: ship

**Round-1 issues**
| # | Round-1 issue | Now |
|---|---|---|
| 1 | Most clicks did nothing | **Fixed.** I sampled the bar every 100ms for 20s: all 5 bands had lettering within 60px of the bar in 200 of 200 samples. A miss still blips and leaves a tick. |
| 2 | Boxed, glitchy lettering | **Fixed.** The word-start mark is gone, and `sx` is clamped to 0.85–1.3. No odd glyphs. |
| 3 | No scale or composition | **Mostly fixed.** The 5 x 64px bands fill the top, the h1 sits under them, and the sync rule runs down through the name. See issues 1 and 2 below. |
| 4 | No keyboard path | **Fixed.** "Say the line" is a real button, 44px tall, with a Lemon ring at 3px offset. It takes the band nearest the bar. |
| 5 | Sections dropped the theme | **Fixed, but weak.** The h2s are Ink strips with Shantell lettering and a ruled baseline, and each row has a take tick. See issue 5. |
| minor | Mute button name | **Fixed.** The name is now the visible "Sound on" / "Sound off", with no `aria-label`. On phone the text is visually hidden, so the icon button still has a name. |

**The builder's "4 live listeners": not a leak.** I ran Plain to Party to Plain 10 times, clicking a band each round. Only two listeners stay live, and both belong to `theme.js` (the picker's `change` and the colour-scheme media query). Both exist before Party ever starts. Party itself leaves nothing behind:
- 0 pending rAF, 0 timers and 0 intervals;
- ResizeObservers 10 created and 10 disconnected; IntersectionObservers 10 and 10;
- no `.party-snd` or `.party-take` buttons left in the page.

The builder's hook probably also counted listeners on the removed buttons.

**AI-made or human-made?** Human-made. Five full-bleed bands of hand lettering crossed by one Paper sync rule that runs on through the name is a composition, not a template. The reduced-motion still is the prettiest state. One risk remains. With the stretch clamped, every word is close to its natural width and the five bands move in lockstep. That makes them read a little like five ticker marquees, a trendy pattern, rather than a rythmo band (issue 3).

**Pretty?** Yes at the top. The first screen now has colour, scale and one strong line, and it holds up next to landonorris and Shopify Editions for energy. The weaker parts are the empty right half of the hero and the thin section headings.

### Issues, ranked (polish; none block shipping)
1. **The sync rule slices the name at common widths.** At 1440 it lands by luck in the gap between "I'm" and "Sai" (bar at x=403). At 1280 it runs through the S of "Sai" (x=358), and on phone through "I'm" (x=86). The rule is Paper and so are the letters, so where it crosses a letter it looks like a stray hairline sticking out of the glyph.
   **Fix:** let the rule pass *behind* the letters with a clean gap. `.hero-copy` is already above `.hero::before`, so add a Booth halo to the name: `[data-theme="party"] .hero h1 { text-shadow: 4px 0 #22184A, -4px 0 #22184A, 0 4px #22184A, 0 -4px #22184A, 3px 3px #22184A, -3px 3px #22184A, 3px -3px #22184A, -3px -3px #22184A; }`.
2. **The right half of the first screen is empty on desktop.** The text column runs from x=224 to x=704 under the bands, which leaves about 736 x 400px of plain Booth to the right.
   **Fix:** raise the h1 to `clamp(56px, 11vw, 152px)`. At wdth 75, "Hi, I'm Sai Akhil." is then about 730px wide at 1440, so the name carries the weight of the bands. Cut `.hero-text` bottom padding from 104px to 64px so the "Say the line" button stays on the first screen at 900px tall.
3. **The rythmo signature has thinned out.** After the clamp, words no longer show how long they are held, so the bands read as marquees.
   **Fix:** draw held sounds the way rythmo calligraphers do. In `paintLine` (`party.js:208`), after each word, if `w.w - w.gw > G.h * 0.35`, draw a 2px Ink stroke along the baseline from the end of the glyph to the end of its slot: `c.fillRect(w.x + 2 + w.gw + 3, Math.round(G.h * BASE) - 3, w.w - w.gw - 6, 2)`. The phrase-final words (x1.4) then get visible held lines.
4. **The phone hint wraps under the button and repeats the button's name.** At 390px it breaks after "Say", leaving "the line." alone on the next line.
   **Fix:** change the hint (`party.js:395`) to "Or tap a band." on touch and "Or click a band." on desktop. Both fit on one line next to the button and say only what the button does not.
5. **The section headings are thin.** 26px Shantell in a full-width 40px Ink bar reads as a UI panel title bar, and the h2 (26px) is now barely bigger than the row h3 (24px).
   **Fix:** make each strip a hero band at hero size: `display: inline-block; min-width: 50%; height: 64px; font-size: 40px; line-height: 60px; padding: 0 24px`, with the ruled line at 50px. On phone use 48px, 30px lettering and the rule at 38px.

Minor:
- **Seam at Projects.** `#projects` is missing the 1px tuck that `#games` and `#videos` have. Its top is at y=120.39, which leaves an anti-aliased step at x=200 and x=1240. Add `#projects` to the tuck rule at `style.css:720`.
- **Mute button double state.** It now changes its name *and* sets `aria-pressed`, so a screen reader says "Sound off, toggle button, pressed". Drop `aria-pressed` (the name already carries the state) and keep the `[aria-pressed]` styles on a class instead.

### What works: keep
- **The sync rule running from the bands down into the name.** It is the one memorable line on the page.
- **Every click answers.** A word flips to the band colour on an Ink block, or a miss still blips and ticks. The offline audio level from round 1 is unchanged.
- **The reduced-motion still frame.** Five lettered lines, each with a word on the bar.

---

## Swarm: ship

**Round-1 issues**
| # | Round-1 issue | Now |
|---|---|---|
| 1 | Rosette | **Fixed.** Feeding is a loose, uneven huddle of 5 to 9, with 1 or 2 flies standing on the slice and jittered facings. It no longer reads as a mandala. |
| 2 | Even sprinkle on load | **Fixed.** There are 4 flies at load, then the rest fly in from the edges one at a time, about 20 by 14s, up to 24 (10 on phone). They land in loose groups. |
| 3 | Dark flies looked like lice | **Fixed.** Bodies are tan with a faint rim and red eyes, and they read as flies on `#15211B`. |
| 4 | Cream-blog page | **Fixed.** Alegreya 800 at 48px with a 1px Ink rule, 26px row titles and italic subject lines ("Drosophila melanogaster, 140,000 neurons") make it a labelled specimen sheet. I re-shot the row spacing after the last CSS edit. It is even, with no overlap on desktop or at 390px, where the subject line sits between the title and the body. |
| 5 | Banding and loop cost | **Half fixed.** The background is flat, so the banding is gone. The idle throttle exists but rarely runs (issue 1). |

Teardown, 10 round trips with a fruit drop each round: 0 pending rAF, 0 timers, 0 intervals and 0 theme listeners. ResizeObservers were 10 created and 10 disconnected, and no `.swarm-sub` or canvas was left. No sideways scroll at 390 or 1440.

**AI-made or human-made?** Human-made. The drawn flies, their shadows that show height, the loose feeding huddle and the specimen-sheet labels are specific choices that no template makes. The page beneath no longer reads as the cream-serif default.

**Pretty?** It is tasteful and calm, and the section pages are the best-looking part. The first screen is the weak spot: a pale plate, the name at the bottom-left, and 10px specks. Next to the reference sites it is quiet, not "very pretty".

### Issues, ranked
1. **The loop almost never idles.** 30s after load, with no input at all, I measured 104 rAF calls per second over 5s. With 24 flies, one is nearly always airborne, so the 20fps branch (`swarm.js:562`) rarely runs. On a 144Hz screen it draws 144 times a second.
   **Fix:** cap drawing at 60fps on desktop using the phone guard. At `swarm.js:549`, use `var minDt = phone ? 30 : 15.5; if (now - lastDraw < minDt) { raf = requestAnimationFrame(tick); return; }`. Also lower the spontaneous take-off chance in `decide` from 0.18 to 0.1, so quiet spells, and with them the 20fps path, actually happen.
2. **The first screen has no focal point.** About 430px of empty plate sits above the h1, and the flies are 10px specks, so their drawn detail is lost at arm's length.
   **Fix:** make the opening a scene. 600ms after load (not in reduced motion), call `dropFruit(W * 0.68, H * 0.36)`, and let the first arrivals target it, so the visitor sees flies arriving to feed and learns the fruit idea without reading the hint. Raise the desktop fly scale `K` from 0.9 to 1.2 (`swarm.js:69`). The sprites are rendered at SC ≥ 2, so they stay sharp.
3. **Size budget: 11.2KB gzipped against 8KB.** The extra buys the sprite detail and the walk-off-text logic, which are the best parts. **Fix:** accept it, and change the budget in PLAN P3.4 to 12KB, rather than trimming detail.

### What works: keep
- **Shadows that show height,** and the walk-off-text behaviour.
- **The arrival:** 4 flies, then one at a time from the edges.
- **The specimen-sheet headings and italic subject lines.**

## Round 2 summary
| Theme | Verdict | Must-do before push |
|---|---|---|
| Party | ship | Issue 1 (halo on the h1) and issue 4 (hint copy) take about 10 minutes. The others are polish. |
| Swarm | ship | Issue 1 (60fps cap). The others are polish. |

---

# Polish check (2026-12-07, after round 2)

A quick look only, in real-time headless Edge at 1440x900 and 390x844 (touch), plus reduced motion for Swarm. Scripts are in `scratchpad/critic13/` (`ps.mjs`, `p-zoom.mjs`, `sw-draw.mjs`). Every Edge I started was killed by PID and confirmed gone.

## Party: ship
- **Halo on the h1:** done. The 4px Booth halo cuts the sync rule cleanly where it passes behind "I'm" (`pz-h1.png`). There are no stray hairlines sticking out of glyphs now.
- **Bigger h1:** done. The name now runs to x 957 at 1440 and carries the weight of the bands. The right half of the hero is no longer dead.
- **Hint:** "Or click a band." on desktop and "Or tap a band." on phone. Both are one line.
- **Section strips:** half-width Ink strips with band-coloured lettering and a ruled line. They now read as rythmo bands, not panel title bars.
- **390px:** no sideways scroll at the top or scrolled to 1400.
- **Regressions:** none seen.
- **AI-made or human-made?** Human-made.
- **Pretty?** Yes. It is the most energetic theme, and next to landonorris and Shopify Editions it holds its own.

## Swarm: ship
- **60fps cap:** works. At idle 30s after load, it draws 47 times a second (counted by `clearRect`), down from 144. rAF still wakes 140 times a second, but each extra wake-up returns at once, so the cost is negligible.
  - Optional: when `now - lastDraw < minDt`, schedule the next tick with `setTimeout(tick, minDt - (now - lastDraw))` instead of rAF.
- **Fruit on load:** it drops, and the first flies come to it.
- **Bigger flies:** done. They read as flies at arm's length.
- **390px:** no sideways scroll. Reduced motion is still (3 rAF calls in total).
- **One new issue (polish):** on phone the opening fruit lands on the lead paragraph. In `ps-swarm-ph.jpg` the slice and three flies sit on "about them.", because `dropFruit(W * 0.68, H * 0.36)` (`swarm.js:679`) is a fixed spot, and at 390x844 that spot is text.
  - **Fix:** on phone, drop it below the hint: `var hb = document.querySelector('.hint').getBoundingClientRect(); dropFruit(W * 0.72, hb.bottom + 70 - cv.getBoundingClientRect().top)` (use the swarm canvas variable). Or run the candidate point through the same text-rect check the flies use to walk off text, and nudge it down until it is clear.
- **AI-made or human-made?** Human-made.
- **Pretty?** Tasteful and calm, and the opening scene now gives the first screen a focal point. It is still the quietest theme next to the references.
