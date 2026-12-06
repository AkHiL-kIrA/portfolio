# REVIEW: neuron hero, round 3 (final check after fix round 2)

**Verdict: ship.** The font reshuffle is fixed. I tested it in real time with the font held back, and the network no longer changes when the font arrives. Nothing left blocks the launch. The two notes below are optional polish.

## How I checked
- **Code reading:** I read all of `neurons.js` (684 lines), plus the canvas rules in `style.css` and the `<head>` of `index.html`.
- **Real-time tests:** I drove headless Edge through the DevTools protocol (`Fetch.requestPaused`) to delay or block `fonts.gstatic.com`. I used a fresh profile with the cache off. I logged every `canvas.width` write (a network rebuild) and every clear of `#neurons` (a static redraw). I sampled how much is drawn on `#neurons-fx` every 150ms. No site files were touched.

| Case | What happened |
|---|---|
| Font held back 4000ms, desktop, light | Hidden until about 2.8–3.2s, then `start()` rebuilt the network once and showed it. The load cascade began. The font arrived about 4.6s in. About 150ms later there was one `drawStatic()` and **no rebuild**, and the cascade kept running (fx ink 165 → 308 → 704 → 777). Screenshots before and after show the same network with spikes in flight. |
| Same, dark | Same result: one soft redraw, no rebuild, cascade continues. Dark slide looks right. |
| Same, reduced motion | Visible, soft redraw, no spikes ever drawn. Correct. |
| Same, phone 390px (DPR 2, mobile) | The text is not over the canvas, so the signature does not change and no redraw is needed. Network and cascade look right. |
| Font request fails | `fonts.load` rejects, `start` runs at about 570ms, visible at once. |
| Large change after start (h1 set to 140px from the console) | A soma is now inside the quiet zone, so the clash check takes over and the network is rebuilt. This is the intended fallback. |
| `bash .design/shoot.sh index.html review` | Desktop (dark) and phone both show the network, Recursive, a spike, and clean text. |

No exceptions or console errors in any run.

## Code check: what the builder asked me to look at
- **`start()` running twice:** guarded by `started` (`neurons.js:659`). The promise and the 2500ms timer can both call it, and the second call does nothing.
- **Canvases never shown:**
  - Each path ends in a visible canvas: font loaded, font error (the second `then` argument), timeout, no `document.fonts`, and `load()` throwing (the `catch`).
  - Reduced motion is also visible.
  - If `init()` throws, the canvases are set to `display:none`. That is fine.
- **Soft-path clash check (`:563-571`):**
  - It compares W, H and DPR only, so a real resize or zoom still rebuilds.
  - The soma test runs against the newly measured `quiet`, which is correct.
  - It only tests soma centres. `generate()` keeps somas 30px past the zone, so a small font shift (I measured 567→571px wide) leaves every soma at least 24px from the text. That is acceptable.
- **Font arriving mid-cascade:** the soft path does not touch `spikes`, `traces` or `raf`. `frame()` picks up the new quiet zone on its next frame. I confirmed this in real time.
- **Leaks:**
  - The 2500ms `setTimeout` is never cleared, but it only fires a no-op.
  - There are two hidden setups before start, one from `init()` and one from the first ResizeObserver callback after the hint appears. They are wasted work of a few ms and cannot be seen.
  - Observers and listeners are added once. Nothing leaks.

---

## Remaining issues (optional, do not block shipping)

### 1. "Click a neuron to make it fire." shows before there are any neurons
- **Where:** `neurons.js:613` calls `setHint()` in `init()`. The canvases only appear in `start()` (`:662`).
- **What's wrong:**
  - With a slow font, the hint sits under an empty hero for up to about 2.5s. In my test it appeared at about 0.8s and the network at about 3.2s.
  - If `start()` ever threw, the hint would stay up with no network.
- **Fix:** keep the hint's space in the layout but make it invisible until start.
  - Do not toggle `hidden` in `start()`. That would grow `.hero-copy` after start and trigger a redraw or rebuild.
  - In `init()`, right after `setHint();`, add `if (hint) hint.style.visibility = "hidden";`
  - In `start()`, after the canvases are made visible, add `if (hint) hint.style.visibility = "";`

### 2. Errors inside `start()` are not caught
- **Where:** `neurons.js:658-665`. `start` runs from a promise callback or a timer, so the `try/catch` around `init()` (`:675`) never sees its errors.
- **Fix:** wrap the body of `start` in `try { ... } catch (err) { canvas.style.display = fxCanvas.style.display = "none"; if (hint) hint.hidden = true; if (window.console) console.error(err); }`. This needs very little work, and the effect then fails cleanly in every path.

---

## Keep these
1. **The start gate and the soft redraw, as built.** The network appears once, settled, and a late font never reshuffles it or kills the load cascade.
2. **The firing as it is:** the trace, 40px streak, 3px head and 0.35 halo. It reads clearly in light and dark and never touches the text.
3. **The fallbacks:** reduced motion, no-JS `<noscript>`, failed-font start, pausing when off screen, and `click` instead of `pointerdown` on phones.
