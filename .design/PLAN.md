# PLAN: ksaiakhil.in, phase 2 (living soma + themes + reference techniques)

Phase 1 (the neuron "specimen slide") is built and approved. It stays as the **Specimen** theme, which is the default. Phase 2 adds:
- **A living soma** for Specimen (3.5), and labelled project neurons (3.6).
- **Seven themes** and a theme picker at the top right (sections 2 and 4 to 10).
- **Dive**, a full-screen 3D theme you fly through by scrolling. It is the igloo.inc request, and it is the biggest piece of work (section 10).
- **The theme system**, an opt-in sound toggle, and the two optional fixes from REVIEW.md (sections 11 and 12).

We take the reference sites' **techniques**, never their looks, subjects, type or assets (see 2.3).

## 1. Brief
- **Subject:** one maker's workbench. Small games (Dub Party), simulations (FlyBrain, self-driving cars) and the videos about them.
- **Audience:** anyone who arrives from YouTube, GitHub or a shared link. Curious viewers, possible collaborators, future employers.
- **One job:** in about 10 seconds, show that Sai Akhil builds playful, technical things. Then send them to a project or a video.
- **Job of themes:** let a visitor pick how the same page feels. Every theme shows the same content and HTML. A theme changes the tokens, the type, the effect, and (for Party and Dive) how sections are laid out.

## 2. Themes at a glance

### 2.1 The seven themes
| Theme | Concept, in one line | Modes | Type | Signature effect | Loads (gzipped, approx.) |
|---|---|---|---|---|---|
| **Specimen** (default) | A Nissl-stained brain slide. Click a neuron and watch it fire. | Light + dark | Recursive | Neuron network with a living soma and labelled project neurons | `neurons.js` about 8KB. No library. |
| **Plain** | A carefully set technical report. Nothing moves. | Light + dark | Source Serif 4 + Public Sans | None | Nothing |
| **Party** | A Dub Party script: every player has a color. | Light only | Bricolage Grotesque | Voice tracks you can shout into, and a curved film-strip of projects | Its own script, about 6KB. No library. |
| **Swarm** | Fruit flies all over the page chase your pointer and your fruit. | Light + dark | Fraunces + Instrument Sans | 150 flies across the whole page | Its own script, about 6KB. No library. |
| **Generations** | Self-driving cars learn to drive while you scroll. | Light + dark | Overpass | Scroll = generations of a genetic algorithm | GSAP + ScrollTrigger + Lenis, about 50KB |
| **Lens** | A dark room with a microscope lamp. The pointer lights a hidden fly brain. | Dark only | Atkinson Hyperlegible Next | Pointer reveals a Brainbow connectome | Its own script, about 4KB. No library. |
| **Dive** | The page is a 3D brain. Scroll flies you into a neuron, down its axon, and out to each project. | Dark only | Recursive (incl. its `MONO` axis for the screen-corner labels) | Scroll-flown Three.js scene | Three.js + post-processing + GSAP + ScrollTrigger + Lenis, about 250KB |

The default page (Specimen) stays light. No library loads unless someone picks Generations or Dive.

### 2.2 Owner requests mapped to themes
| Owner asked for | Theme | Why |
|---|---|---|
| Default | Specimen | The current look, with the improved soma |
| Very professional | Plain | No effect, quiet serif, shorter hero |
| More engaging | Swarm (main), Party, Dive | Things that answer you: flies follow the pointer, Party tracks take your "line", Dive's neurons lean away from the pointer |
| Lots of colors | Party | Five player colors on a marquee-yellow page |
| Lots going on in the background | Swarm | About 150 flies, always some in flight |
| Evolves as you scroll | Generations, and Dive | Generations: the top is generation 1, the footer generation 20. Dive: the scroll is a camera journey. |
| Mouse reveals a background | Lens | The pointer is a lamp over a hidden fly brain |
| "Can we get these as well" (5 sites) | See 2.3 | One row per site |

### 2.3 Reference sites: what we borrow, and what we leave
| Site | Technique we borrow | Where it goes | What we leave (their look) |
|---|---|---|---|
| **igloo.inc** (most important) | A full-screen 3D scene that *is* the page. Scroll flies the camera through a series of scenes. Objects assemble from particles and shatter apart. Fog, a depth-of-field feel, glowing materials. Small corner text that scrambles in. Sound toggle. | **Dive** (section 10), built as a whole theme | Their igloo, ice, snow landscape, cool grey palette, IBM Plex Mono, logo, models and textures |
| **landonorris.com** | Lenis smooth scroll with GSAP ScrollTrigger. A serif display paired with a sturdy grotesk. | Lenis: Generations and Dive. Pairing: Plain. | Huge centered type, the acid accent, the contour background, the helmet, Rive |
| **lusion.co** | 3D objects that react to the pointer. Sound on interaction. | Pointer reaction: Dive's hero. Sound: Party and Dive (opt-in). | Glossy matcap shapes, the rounded hero frame, their palette |
| **Shopify Editions fall 2026** | A live network graph with labelled hub nodes and leader lines to content | Specimen's labelled project neurons (3.6) | The sideways giant word, the numbered index (our sections are not a sequence), the blue palette, product thumbnails |
| **outpacestudios.com** | A curved carousel of project cards bent around the viewer | Party's Projects and Games, as a film strip made with CSS 3D, not WebGL (5) | Their dark UI, logo wall and "Human / Machine" toggle. Our theme picker already gives the visitor that kind of choice. |

---

## 3. Specimen (default)

3.1 to 3.4 are the approved phase 1 plan. Change them only where 3.5 or 3.6 says so.

### 3.1 Tokens
The palette comes from a Nissl-stained brain slide: violet stain on glass. Light is the default. Dark mode is the same slide under a fluorescence microscope.

| Name | Role | Light | Dark |
|---|---|---|---|
| Slide | page background | `#EEF0F5` | `#120E26` |
| Ink | headings, body text | `#221A42` | `#ECE8F7` |
| Faded ink | secondary text | `#5E5682` | `#A69FC4` |
| Stain | resting branches | `#B4ABD6` | `#3E3470` |
| Spike | firing signal, links, focus ring | `#D6246E` | `#FF6FA3` |
| **Soma** (new) | cell bodies, nucleolus | `#8A7DC2` | `#6A5CB0` |
| **Nucleus** (new) | pale nucleus inside the soma | `#E2DFEF` | `#1E1840` |

- Spike on Slide is about 5.7:1 (light) and 7:1 (dark), so it passes AA for links.
- No gradients. No shadows. Flat colors only.
- Why Soma is new: in a real Nissl stain the cell body is darker than its branches, with a pale nucleus and a dark nucleolus. That is what makes a neuron look like a neuron and not a dot.

**Type: one family, Recursive** (Google Fonts, variable). Its `CASL` axis lets one family play two roles.
- Headings: `CASL 1`, weight 800, tracking -0.02em.
- Body and UI: `CASL 0`, weight 400. Weight 600 for links.
- No `MONO` axis in Specimen. Load only `wght` and `CASL`. `font-display: swap`.

**Scale (shared by all themes):** `14 / 16 / 18 / 21 / 24 / 36 / 48 / 72 px`
- Body 18px, line-height 1.55, max 62ch. h3 24px. h2 36px. h1 `clamp(48px, 9vw, 72px)`, line-height 1.0.
- Small text (hint, footer, picker, labels) 14 to 16px. Sentence case everywhere.

### 3.2 Layout (shared by all themes unless the theme says otherwise)
**Concept:** the hero fills the screen with the theme's effect. Below it, the work sits in calm, left-aligned rows instead of cards.

- Left-aligned. Content column max 1040px, 24px side padding (20px on phone).
- Sections: Projects, Games, Videos. Rows: title on the left, description on the right. Spacing separates rows, not borders.
- Video embeds are the only element with rounded corners (8px).
- **New:** the theme picker (and, for Party and Dive, the sound button) sits at the far right of the header. Wireframes are in 11.2.

Desktop (1280):
```
+-----------------------------------------------------------------+
| ksaiakhil            Projects  Games  Videos    Theme [Specimen v]|
|    o-<    \__o          FlyBrain o~~~~~~~~o           o-<       |
|       \__o-----<     o                 >--o   Dub Party \__o    |
|   o--/         \__o--------------o~~~*~~~~~o    (* = spike)     |
|  +- quiet zone: no somas, faint branches ---+  Self-driving cars |
|  | Hi, I'm Sai Akhil.                        |     o--<          |
|  | I build small games and simulations...    |          >--o     |
|  | GitHub   YouTube                          |                   |
|  | Click a neuron to make it fire.           |                   |
|  +-------------------------------------------+                   |
+-----------------------------------------------------------------+
| Projects                                                        |
|   FlyBrain                 A virtual fruit fly driven by its    |
|   Self-driving cars        Cars learn to drive a track on ...   |
| Games                                                           |
|   Dub Party  Coming soon   A voice-dubbing game. Mute a ...     |
| Videos                                                          |
|   [   16:9   ]  [   16:9   ]                                    |
| (c) 2026 K Sai Akhil                                            |
+-----------------------------------------------------------------+
```

Phone (390):
```
+--------------------------+
| ksaiakhil  Theme [Spec v]|
| Projects  Games  Videos  |
|   o-<   \__o      o      |
|      \__o----<  *   o    |
|   network: top ~50%      |
| Hi, I'm                  |
| Sai Akhil.               |
| I build small games...   |
| GitHub   YouTube         |
| Tap a neuron to make it  |
| fire.                    |
+--------------------------+
| Projects                 |
| FlyBrain                 |
| A virtual fruit fly ...  |
+--------------------------+
```
- Phone rows stack: title, then description. Network sits above the text. No hamburger menu.

### 3.3 The one memorable thing: touch a neuron, watch the signal spread
(Built as planned. `neurons.js` is the reference.)
- A fixed, seeded wiring diagram: about 60 neurons on desktop, 24 on phone. Each has a soma, 3 to 5 tapering dendrites, and one axon to another neuron's dendrite.
- Click or tap fires the nearest neuron. A spike runs down the axon at 300px/s. The next neuron fires with a 70% chance. Refractory period 800ms.
- One cascade 600ms after load. One idle firing every 3 to 5s (5 to 7s on phone).
- Morphology is cached on the bottom canvas. The top canvas only draws moving parts.
- Quiet zone: no somas under the text, branches there at 30%.
- Reduced motion: still image. A tap lights the downstream path at once for 1.5s.
- No JS: plain text on Slide.

### 3.4 Keep (from REVIEW.md)
The start gate and soft redraw, the trace, 40px streak and 3px head, and every fallback (reduced motion, noscript, failed font, off-screen pause, `click` not `pointerdown`).

### 3.5 New: a living soma

**The problem.** The soma is a flat circle. The branches stick out of it like pins in a ball. When it fires, it gets a filled halo that grows. That reads as a generic "pulse", not a neuron.

**Resting shape (yes, improve it).** Drawn once on the bottom canvas, so it costs nothing per frame.
- **Body:** a rounded, slightly uneven shape, not a circle. Where each dendrite leaves, the membrane pulls out into a short tapered "shoulder" (about 0.6 x r long). The dendrite starts at the shoulder's tip, so the branch grows out of the body smoothly.
- **Axon hillock:** the shoulder where the axon leaves is longer and pointier (about 0.9 x r). The spike leaves from its tip.
- **Some pyramidal cells:** about 1 in 3 neurons gets one thicker main dendrite (the apical dendrite), which gives a teardrop body.
- **Fill:** Soma color, darker than the branches, as in a real Nissl stain.
- **Nucleus:** a pale Nucleus-colored circle, 0.45 x r, a little off-center away from the hillock. Inside it, a 1px Soma-colored dot (the nucleolus).
- **Size:** radius 4 to 7px on desktop (was 3 to 6). Phone scale stays 0.75. Draw the nucleus only when r is 4.5px or more.
- **Build:** sample the outline at about 28 points, add a smooth bump at each dendrite angle, and keep it as a `Path2D` on each neuron. The firing animation reuses the same path, scaled.

**At rest: no constant loop.** A breathing animation on 60 somas would keep the frame loop running forever, cost battery, and pull the eye from the text. Two small moments come from real neuron behavior instead, and only happen near activity:
- **Charge-up before an idle fire (integrate, then fire).** Over 600ms, a Spike-colored disc grows from the nucleus out to the membrane at 35% opacity, and the soma swells to 1.08x. Then it fires. One neuron, every 3 to 5s.
- **A near miss (subthreshold input).** When a spike arrives but does not fire the target (the 30% case), the target soma swells to 1.08x and settles back over 250ms. No color change.

**Firing: one 800ms sequence that matches the refractory period.** Drawn on the top canvas, only for firing neurons.

| Time | Phase | What you see |
|---|---|---|
| 0 to 90ms | Depolarize | Spike color sweeps across the body, from the input side toward the hillock. Use a moving half-plane clip, not a gradient. For a click, it sweeps from the nucleus outward. Body swells to 1.25x (ease-out). The nucleus stays pale on top. |
| 90ms | Fire | The hillock tip flashes for one frame (a 2px Spike dot). The spike leaves the hillock. |
| 90 to 400ms | Repolarize | Fill fades Spike to Soma. Body shrinks past rest to 0.92x (the undershoot). A 1px Spike outline sits on the membrane. |
| 400 to 800ms | Refractory | Body eases back to 1.0x. The outline fades from 35% to 0. When it is gone, the neuron can fire again. |

- **Remove** the filled halo that grows by 14px. The outline replaces it and stays within 2px of the body.
- **Spike timing:** start each spike at `d = -SPIKE_SPEED * 0.09` (about -27px). Only draw the head once `d >= 0`. Each hop is about 90ms slower, which is fine.
- **Dendrite inflow (desktop only):** when a spike reaches a dendrite tip, that branch, from tip to soma, lights in Spike at 35% for 120ms before the body sweep.
- **Text safety:** somas are never in the quiet zone. The 1.25x swell adds at most 2px, inside the 30px margin the generator keeps.
- **Cost:** only firing neurons are drawn per frame, at most about 15 at once.
- **Phone:** same shape and sequence. Nucleus only when r is 4.5px or more. No dendrite inflow.
- **Reduced motion:** the new shape, drawn once. No charge-up or near-miss swell. A tap lights the path as now, with lit somas filled Spike at rest size and the nucleus showing.

### 3.6 New: labelled project neurons (Shopify technique)
- **What:** three neurons in the network become hubs named after the work: "FlyBrain", "Self-driving cars" and "Dub Party". `neurons.js` reads the names from the rows' `h3`, so the content stays the same everywhere.
- **Look:** the hub soma is 1.4x size. A thin Stain "leader line" (1px, 24 to 40px) runs from the soma to a small label. The label is Recursive 14px, Ink, `CASL 1`, on the slide with no box.
- **Placement:** pick the neuron nearest to three spots in the free area (top right, right middle, top left), never inside the quiet zone and never closer than 24px to the edge.
- **Interaction:** each label is a real link to its row (`#projects` or `#games`). Clicking fires its neuron first. Then, 250ms later, it scrolls to the row (at once with reduced motion). The labels have `tabindex="-1"` and `aria-hidden="true"`, because the nav and rows already give screen readers and keyboards the same links.
- **Phone:** no labels. There is no room above the text.
- **Why it fits:** it turns the hero into a map of the work. That serves the page's job ("send them to a project"), and it is a real connectome idea: named neurons.

---

## 4. Plain: the professional one

**Concept:** a carefully set technical report. Calm, fast, nothing moves. Good for a recruiter or a printout.

| Name | Role | Light | Dark |
|---|---|---|---|
| Sheet | background | `#F7F8FA` | `#1B2029` |
| Ink | text | `#1C2330` | `#E6E9EF` |
| Muted | secondary text | `#5A6170` | `#9AA3B2` |
| Link | links, focus ring | `#1849A9` | `#8DB4FF` |
| Line | picker border only | `#D5DAE2` | `#363D4A` |

- **Type (the landonorris.com technique, a serif display paired with a grotesk):**
  - Headings: Source Serif 4 at display optical size, weight 600, no negative tracking. h1 can go to `clamp(48px, 10vw, 84px)`, a step bigger than the other themes. The h1 is the only big moment.
  - Body and UI: Public Sans 400, line-height 1.6, max 66ch. Links 600. It is a plain grotesk made for public-service sites, so it reads as trustworthy, not trendy.
- **Effect:** none. No canvas, no hint, no theme script.
- **Hero:** not full-screen. Padding 120px top and 80px bottom on desktop, 56px and 40px on phone.
- **Phone and reduced motion:** nothing to change.

## 5. Party: lots of colors

> **Superseded where they conflict by Phase 3, P3.3 (end of file):** Party is now a dubbing rythmo band with full-bleed player-colour sections; the film strip is cut.

**Concept:** a Dub Party script. In a dubbing script each character's lines have their own color, so each player here gets one. Five colors on a marquee-yellow page.

| Name | Role | Value |
|---|---|---|
| Marquee | background | `#FFD84D` |
| Ink | text (also on every plate) | `#1B1340` |
| Faded ink | secondary text | `#4B4270` |
| Grape | links, focus ring | `#5A2DC8` |
| Coral, Mint, Sky, Pink | player colors: tracks, plates, film frames | `#F0524A`, `#2EC4B6`, `#5AA9FF`, `#FF7AB6` |

- **Light only:** `color-scheme: light`.
- **Contrast:** Ink on Marquee about 12:1. Grape on Marquee about 5.7:1. Ink on every plate 5:1 or more.
- **Type:** Bricolage Grotesque, one family. Headings 800 at `wdth 85`. Body 400 at full width.
- Each h2 sits on a player-color "speaker plate" (4px radius, 4px 12px padding): Projects Coral, Games Mint, Videos Sky. Text always Ink.

**Signature effect: voice tracks (hero)**
- **Look:** five horizontal waveform tracks across the hero, one per player color, like a dubbing timeline. They sit above and to the right of the text, never behind it. A thin Ink playhead sweeps across in about 8s. Each track's bars grow a little where the playhead passes.
- **Interaction:** click or tap a track to "say your line". That track gets a loud burst: tall bars ripple out from the pointer and settle over 1.2s. With sound on (11.6), a short synthesized voice blip plays, pitched per player. Hint: "Click a track to say your line." ("Tap..." on touch.)
- **Library:** plain canvas 2D, hero only. Seeded waveforms.
- **Phone:** three tracks in the top 40% of the hero. Playhead every 10s.
- **Reduced motion:** still waveforms, no playhead. A tap thickens that track's bars for 1s with no movement.

**Layout change: the film strip (Outpace technique, our own look)**
- **What:** Projects and Games rows become frames on one film strip that bends around you, like a reel. Each frame is a player-color panel (Ink text, 4px radius) with the row's title, description and link. Sprocket holes are a dotted Ink edge (CSS `radial-gradient` dots, top and bottom).
- **How:** a horizontal `overflow-x: auto` strip with `scroll-snap`. CSS 3D (`perspective: 1200px`) turns each frame by its distance from the center (up to 35 degrees). A small script updates that on scroll, once per frame. No WebGL.
- **Interaction:** drag, scroll wheel with Shift, trackpad, or Tab. A focused frame scrolls to the center. Motion only comes from your scroll, so this does not break "one bold thing".
- **Phone:** a flat strip, swipe with snap, no bending.
- **Reduced motion:** flat, no bending, no smooth scroll.
- **Same HTML:** the strip is built with CSS on the existing `.row` articles (`#projects` and `#games` become flex strips). Content is untouched.

## 6. Swarm: engaging, with lots going on in the background

> **Superseded where they conflict by Phase 3, P3.4:** about 40 drawn flies on the screen glass with real fly behaviour; Alegreya replaces Fraunces and Instrument Sans.

**Concept:** FlyBrain's fruit flies are loose on the page. They wander, chase your pointer, and swarm any fruit you drop.

| Name | Role | Light | Dark |
|---|---|---|---|
| Glass | background | `#EEF2EA` | `#17211C` |
| Ink | text | `#1E2A22` | `#E6EDE7` |
| Faded ink | secondary text | `#56645A` | `#9DB0A3` |
| Fly | fly bodies | `#2E2A24` | `#CBD5CE` |
| Red eye | fly eyes, links, focus ring | `#B3261E` | `#FF7A6B` |
| Fruit | dropped fruit | `#E8B10C` | `#F2C94C` |

- Red eye on Glass is about 5.7:1 (light) and 6.4:1 (dark). The red comes from the fruit fly's real red eyes.
- **Type:** Fraunces headings (700, `SOFT 100`, `WONK 1`, like a field notebook). Instrument Sans body (400) and links (600).

**Signature effect: the swarm**
- **Look:** about 150 flies on a fixed, page-wide canvas. Each fly is a 3px body, two red-eye pixels, and a faint wing blur in flight. No lines between them.
- **Behavior:** flocking with wander. About a third are always in flight. The rest land, sit and make short hops.
- **Interaction:** the pointer is a scent; flies within 200px drift toward it. A click or tap drops a 6px fruit. Nearby flies swarm it. After 6s it is eaten (it shrinks away) and they scatter. Hint: "Click anywhere to drop some fruit." ("Tap..." on touch.)
- **Readability:** flies steer around text boxes (measured on resize and scroll). Any fly over text is drawn at 35%.
- **Library:** plain canvas 2D, 30fps cap. We considered Lusion-style 3D flies and cut them: Three.js would add about 170KB for bodies that are 3px across.
- **Phone:** about 50 flies. Taps on links do not drop fruit.
- **Reduced motion:** flies drawn once, sitting. A tap drops a fruit, and the 8 nearest flies are redrawn sitting on it.

## 7. Generations: evolves as you scroll

> **Superseded where they conflict by Phase 3, P3.5:** no ScrollTrigger (scroll position drives it directly); adds the long-exposure trail history and the docked phone track.

**Concept:** the self-driving cars learning with a genetic algorithm. The page is the training run. At the top is generation 1: the cars spill off at the first bend. By the footer, generation 20: one car drives a clean lap and the rest follow.

| Name | Role | Light | Dark |
|---|---|---|---|
| Concrete | background | `#DDE1E4` | `#22272C` |
| Ink | text | `#1D2226` | `#EEF0F2` |
| Faded ink | secondary text | `#4F5861` | `#A2AAB2` |
| Road | track surface | `#F6F7F8` | `#2E343A` |
| Car | the population, links, focus ring | `#1E4FB5` | `#8FB5FF` |
| Leader | best car of each generation | `#D89B00` | `#FFC53D` |

- Car on Concrete is about 5.7:1 (light) and about 7:1 (dark).
- **Type:** Overpass, one family. It comes from the US highway sign typeface. Headings 800, body 400.

**Signature effect: scroll runs the generations**
- **Look:** a fixed background canvas with a top-down track that hugs the screen edges. The content column sits on the infield.
- **Cars:** 24 small cars (8 x 4px), each on a 3s lap. Cars that leave the road stop and fade to 30%. The leader is in Leader color.
- **Scroll:** scroll position picks the generation (1 to 20). Each generation drifts less from the racing line and crashes later. A line at the bottom left says "Generation 7" (Overpass 14px, Faded ink, not monospace).
- **Honest note:** a seeded lookalike, not the owner's real algorithm (see Open questions).
- **Libraries:**
  - **GSAP + ScrollTrigger** (`scrub: 0.5`). Pin exact versions from jsDelivr, for example `gsap@3.13.0/dist/gsap.min.js` and `.../ScrollTrigger.min.js`. The builder confirms the newest 3.x and pins it.
  - **Lenis smooth scroll** (landonorris.com technique). Use the UMD build `lenis@<exact 1.x>/dist/lenis.min.js`, with the full version number written in the URL. Drive it from `gsap.ticker` and call `ScrollTrigger.update` on Lenis scroll.
  - Smooth scroll makes the generations blend instead of stepping.
- **Phone:** the track runs in the 20px side gutters. 12 cars, 30fps cap. Lenis is off on touch (native scrolling feels right on a phone).
- **Reduced motion:** no Lenis and no moving cars. Each generation is drawn as still trails, which change at once as you scroll.

## 8. Lens: the mouse reveals a background

> **Superseded where they conflict by Phase 3, P3.6:** a recognisable fruit-fly brain, a lamp that names brain regions, one sweep on load, click to light it all.

**Concept:** a dark room with a microscope lamp. Where the pointer goes, a fly brain lights up underneath in many colors, like a Brainbow image (a real method that tags neurons in different fluorescent colors).

| Name | Role | Value |
|---|---|---|
| Dark room | background | `#0F1A30` |
| Ink | text | `#E8ECF5` |
| Faded ink | secondary text | `#9BA7C0` |
| Cyan dye | links, focus ring, revealed neurons | `#7FDBFF` |
| Magenta dye, Yellow dye | revealed neurons | `#FF5FD2`, `#FFE066` |

- **Dark only** (`color-scheme: dark`). Faded ink on Dark room is about 7:1.
- **Type:** Atkinson Hyperlegible Next, one family. Headings 800, body 400.

**Signature effect: the lamp**
- **Look:** dense neurons in three dye colors, drawn once to a fixed, screen-sized canvas. A ghost of them shows everywhere at 6%. Under the pointer, a soft 180px circle shows them at full strength.
- **How:** a CSS mask (`radial-gradient` at `--mx`, `--my`) does the reveal. The pointer sets those two variables at most once per frame. The canvas never redraws.
- **Readability:** dyes are drawn at 45% over Dark room, so Ink stays at 4.5:1 or more over the brightest revealed spot. Check with a screenshot.
- **Hint:** "Move your pointer to look under the page." On touch: "Tap to move the lamp."
- **Phone:** the lamp starts over the top right of the hero. A tap moves it there over 300ms. Dragging does not move it, so scrolling still works.
- **Reduced motion:** the lamp follows the pointer with no glide. A tap jumps it.

---

## 9. (Section 9 merged into 2.3: the reference-site summary lives there.)

## 10. Dive: the igloo-style 3D theme (the biggest piece)

**Concept:** the Specimen slide, entered. The whole screen is a 3D piece of brain tissue in fog. Scrolling flies the camera into one neuron, through its cell body, down its axon, and out to a synapse for each project. The page's real text stays as HTML on top.

### 10.1 Honest scope: what we can and cannot match
| igloo.inc has | Dive has |
|---|---|
| A custom engine built by a team | Stock Three.js r0.186 plus its standard add-ons |
| Hand-modelled, textured assets (Draco, KTX2) | **Only procedural geometry**, made in code: tubes along curves, spheres, instanced boxes and particles. No model files and no Blender. |
| True depth of field with bokeh | A **depth-of-field feel**: particles grow softer and bigger the further they are from a focus distance (in the particle shader), plus fog. No full-screen blur pass; it is too slow for this site. |
| Baked lighting, frost and noise textures | Emissive materials, bloom, and noise textures generated in code at start |
| Months of polish | Two build passes (10.9). Expect "clearly inspired by", not "as polished as". |

### 10.2 Tokens (dark only, our own palette)
The palette carries on from Specimen's dark mode: you are now inside the slide. It is not igloo's cool grey.

| Name | Role | Value |
|---|---|---|
| Near tissue | page background and near fog | `#17112E` |
| Far tissue | fog color in the distance | `#2B2352` |
| Ink | text, corner labels | `#ECE8F7` |
| Faded ink | secondary text | `#A69FC4` |
| Spike | spikes, glow, links, focus ring | `#FF6FA3` |
| Calcium | soma flashes, brightest glow | `#FFE3C2` |

- Fog gets *lighter* with distance (Near to Far tissue). That is aerial perspective, and it gives depth without blur.
- **Type:** Recursive, the owner's family.
  - Headings `CASL 1`, 800. Body `CASL 0`, 400.
  - Corner labels use Recursive `MONO 1`, 14px, sentence case. This is the only theme where `MONO` is allowed: the owner asked for igloo's corner text, and Recursive's own mono keeps it in the family instead of borrowing IBM Plex Mono.
  - The Dive font link adds the `MONO` axis.

### 10.3 The route (the scroll is the camera path)
Each real HTML section is one stop. ScrollTrigger maps each section's scroll range to a stretch of one camera curve (`CatmullRomCurve3`), with the look-at point on its own curve.

| HTML section | Scene | What happens |
|---|---|---|
| `#home` | **The tissue** | About 40 neurons hang in fog (tubes along 3D branching curves, made by a 3D version of the Specimen generator). On load, about 30k particles fly in from a loose cloud and settle onto the neurons over 2.5s. Then the tubes glow in and the particles fade. Occasional spikes run along axons as bright bands. |
| `#home` to `#projects` | **Into the soma** | The camera pushes into the largest cell body: a translucent, glowing membrane (edge glow, about 40% see-through) with a nucleus inside. It passes through, then exits along the axon. |
| `#projects` (first half) | **Down the axon, to FlyBrain** | The axon is a tube around and below you. Spikes overtake the camera. At the first synapse, a fruit fly made of about 6k points assembles: three ellipsoids, six legs, two wing ovals. Its tiny brain glows and fires. |
| `#projects` (second half) | **The cars** | The axon branches. At the second synapse, a flat ribbon track loops in the fog. 12 instanced box cars drive it. The leading car glows Calcium. The fly scatters into particles as you leave (the shatter). |
| `#games` | **Dub Party** | A ring of about 120 instanced bars forms a circular voice waveform that pulses. A plain glowing rectangle (a "screen") floats inside the ring. |
| `#videos` | **Pull back** | The camera reverses out through the fog until the whole network is small, with spikes still running. |
| footer | **Release** | The network breaks back into the particle cloud and drifts. |

- **Assemble and shatter:** each station's points have a "home" position and a "scattered" position. One `uProgress` uniform, driven by ScrollTrigger, blends them in the vertex shader. Shatter is the same thing played backwards, so the cost is near zero.
- **Pointer (Lusion technique), hero only:** the cluster tilts up to 6 degrees toward the pointer. Neurons within reach lean away (a vertex offset that springs back). A click fires the nearest neuron: its soma flashes Calcium, and a Spike band runs down its axon.

### 10.4 Text and corner labels
- **Real content stays HTML.** The sections are the same elements. In Dive each `.block` gets `min-height: 160vh`. Its text sits in a sticky panel on the left (max 34rem). The camera framing keeps the 3D subject in the right half.
- **Panels:** a flat Near tissue backing at 85%, no blur, 8px padding past the text. Text must pass AA over the brightest frame. The critic checks the busiest frames.
- **Corner labels (igloo technique, our words):**
  - Bottom left: where you are, in words: "In the tissue", "Inside a cell body", "Down the axon", "At a synapse: FlyBrain", and so on. The route really is a sequence, so a small "3 of 7" next to it is fine.
  - Bottom right: the sound button (11.6).
  - When a label changes, it scrambles in: each character cycles random glyphs for up to 300ms, left to right, then settles.
  - The labels are `aria-hidden`. Screen readers get the real headings.
- **Hint:** "Scroll to dive in." under the hero text, gone once you scroll.

### 10.5 Rendering
- **Libraries:**
  - **Three.js r0.186.0** (`three.module.js`) and its add-ons (`EffectComposer`, `RenderPass`, `UnrealBloomPass`, `OutputPass`).
  - **GSAP + ScrollTrigger** and **Lenis**, the same pinned versions as Generations.
- **Loading from `file://`:**
  - Add one static import map to `index.html`: `"three"` and `"three/addons/"` pointing at `cdn.jsdelivr.net/npm/three@0.186.0/...`. It is only JSON and downloads nothing until Dive asks for it.
  - `themes/dive.js` stays a classic script and calls `import("three")` inside `start()`. jsDelivr sends open CORS headers, so this should work from `file://`. **Prove it in a spike test first** (10.9, pass 1).
- **Weight:** about 170KB gzipped for Three.js, about 15KB for the add-ons, plus GSAP, ScrollTrigger and Lenis (about 50KB). About 250KB in all, against about 30KB for Specimen. Show the scene only when ready. Until then the page is plain Dive tokens with the text readable.
- **Budget (desktop):** 60fps on integrated graphics. At most 40k particles and 200k triangles. Pixel ratio capped at 1.75. Bloom at half resolution. When nothing has scrolled for 3s, drop to 30fps. Pause when the tab is hidden.
- **Cleanup on stop:** dispose every geometry, material, texture and render target. `renderer.dispose()`, then `forceContextLoss()`. `lenis.destroy()`. Revert the GSAP context. Close the audio context.

### 10.6 Phone
- **"Dive lite"** when WebGL2 works: 10k particles, no bloom pass (additive glow sprites instead), pixel ratio up to 1.5, 30fps cap. Lenis is off (native touch scroll). Same route. Text panels go full width at the bottom of the screen, 40% of the height at most.
- **Automatic fallback to "cut mode" (below)** if WebGL2 is missing, `navigator.deviceMemory` is under 4, or the first 90 frames average over 33ms.

### 10.7 prefers-reduced-motion: "cut mode"
- No particle assembly, no camera flight, no Lenis, no scramble, no pointer lean.
- The scene renders **one still frame per section**. When a new section reaches the middle of the screen, the camera cuts (no tween) to that station and renders once.
- Clicking in the hero lights a neuron and its axon at once for 1.5s, like Specimen.

### 10.8 No WebGL or no JS
Dive tokens on plain HTML: dark tissue background, readable text. Nothing breaks.

### 10.9 Build passes
- **Pass 1:**
  - Spike test: Three.js from `file://` through the import map, inside the theme loader, with clean stop and start 10 times in a row.
  - Then the hero tissue with particle assembly and the pointer lean, the route into the soma and down the axon, the corner labels, and cut mode.
- **Pass 2:** the FlyBrain, cars and Dub Party stations, the shatter between them, pull-back and release, Dive lite and the fps fallback, sound.

---

## 11. Theme system

### 11.1 Files
```
index.html         same content; picker + sound button in header; effect slots; three import map
style.css          Specimen tokens in :root, plus one block per theme
theme.js           picker, saved choice, sound toggle, loading and stopping effects (classic, defer)
neurons.js         Specimen effect (refactored to start/stop)
themes/party.js  themes/swarm.js  themes/generations.js  themes/lens.js  themes/dive.js
```
- Effect files are **classic scripts** added with `<script>` tags. Local ES modules and `fetch()` fail on `file://`. Only Dive uses `import()`, and only for the CDN Three.js.
- HTML changes:
  - Replace the hero canvases with `<div id="hero-fx" class="hero-fx" aria-hidden="true">`.
  - Add `<div id="page-fx" class="page-fx" aria-hidden="true">` as the first child of `body` (fixed, behind everything).
  - The hint becomes `<p id="fx-hint" class="hint" hidden>`.
  - Add `<div class="hud" aria-hidden="true">`, empty and used only by Dive.

### 11.2 The picker
- **A native `<select>`** with a visible label "Theme". It has keyboard support, screen reader support and the phone's own picker for free. Options in table order. Specimen first.
- **Placement:**
```
Desktop:  ksaiakhil       Projects  Games  Videos    [Sound off]  Theme [Specimen v]
Phone:    ksaiakhil                      [Sound off]  Theme [Specimen v]
          Projects  Games  Videos
```
- The sound button only shows for themes with sound (Party, Dive).
- **Style:** the theme's font at 16px, Ink on the page background, 1px Faded border, 6px radius, at least 44px tall, focus ring in the theme's link color. Keep the native arrow.
- **No JS:** hidden (`html:not(.js) .theme-pick { display: none; }`).
- **Arrow keys:** on Windows, arrowing through a closed select fires `change` on every step. Apply tokens at once, but wait 250ms before loading or starting an effect.
- **Announce:** a visually hidden `aria-live="polite"` line says "Theme: Dive".

### 11.3 Saved choice, no flash on load
A tiny inline script in `<head>`, **before** `style.css`:
1. Read `?theme=` from the URL (for sharing and `shoot.sh`; **not** saved). Then `localStorage.theme` inside `try/catch`. Otherwise `specimen`.
2. Check the name against the list. Unknown names become `specimen`.
3. Set `<html data-theme="...">` and add class `js`.
4. Add only that theme's Google Fonts `<link>`. Recursive moves into a `<noscript>` link for no-JS visitors.

Tokens are CSS variables keyed on `[data-theme]`, so the first paint is already right. Save on `change`, inside `try/catch`.

Screenshots: `bash .design/shoot.sh "index.html?theme=dive" dive`. This already works through `phone.html`.

### 11.4 Light and dark
- Each theme sets light tokens. Themes with a dark mode add a `prefers-color-scheme: dark` block. There is no manual switch (see Open questions).
- `color-scheme` on `html` per theme: `light dark`, `light` for Party, `dark` for Lens and Dive.
- Fonts and their settings are variables (`--font-head`, `--font-body`, `--head-weight`, `--head-settings`, `--head-track`, `--body-lh`, `--hero-min`).
- Theme-specific rule sets beyond variables: Party (plates, film strip) and Dive (sticky panels, corner labels). Keep each under one clearly marked comment block.
- Effects read colors from the CSS variables and redraw on theme or system-mode change.

### 11.5 Loading and stopping effects
```
Fx.register("swarm", { libs: [], sound: false, start: function (ctx) { ... }, stop: function () { ... } });
```
`ctx` gives `heroSlot`, `pageSlot`, `hud`, `hint(text)`, `ready()`, `reduced`, `phone`, `sound` (an object with `on` and `play(name)`) and `signal` (an AbortSignal).

**On load or switch (`theme.js`):**
1. Add 1 to a switch counter. Any async step that finishes for an old count does nothing.
2. Stop the current effect: `stop()`, abort `signal`, empty all slots, hide the hint.
3. Set `data-theme`, add the font link if missing, save the choice, show or hide the sound button.
4. Plain has no effect: stop here.
5. Load the libraries, then the theme script, with `<script>` tags in order. Each loads once per page.
6. Wait for the heading font (at most 2.5s).
7. Call `start(ctx)` inside `try/catch`. The effect calls `ctx.ready()` when its first frame is on screen.

**If loading fails or `start` throws:** stop, empty the slots, keep the hint hidden, log the error. The theme's tokens stay, with no effect.

**What every `stop()` must undo** (the critic tests it):
- Cancel `requestAnimationFrame`. Clear every timeout and interval.
- Disconnect every IntersectionObserver and ResizeObserver.
- Listeners (including media queries) are added with `{ signal: ctx.signal }`.
- GSAP inside `gsap.context()`, then `revert()` on stop. Lenis `destroy()`. The libraries themselves stay loaded, which is harmless.
- Three.js: the full dispose list in 10.5.
- Remove its own DOM (the loader empties the slots as a backstop).

**Which themes load what:**
| Theme | Script | Libraries |
|---|---|---|
| Specimen | `neurons.js` | none |
| Plain | none | none |
| Party, Swarm, Lens | own file | none |
| Generations | own file | GSAP, ScrollTrigger, Lenis |
| Dive | own file | GSAP, ScrollTrigger, Lenis, Three.js and add-ons |

**Every effect also:** caps pixel ratio (2, or 1.75 for Dive), pauses when the tab is hidden, and on a `prefers-reduced-motion` change stops and starts again in the new mode.

### 11.6 Sound (opt-in, off by default)
- **Where:** Party and Dive only. A `<button aria-pressed="false">` in the header reads "Sound off" or "Sound on".
- **Default off, always.** The choice is saved in `localStorage.sound`, but it only turns sound on after the visitor presses the button in this session (browsers need a user action before audio).
- **No audio files.** Everything is synthesized with Web Audio:
  - Party: a short voice-like blip per player (an oscillator through a vowel filter).
  - Dive: a soft tick when a spike passes near the camera or a neuron is clicked, and a very quiet low hum in the fog.
- The audio context is created on first enable and closed on `stop()`.

### 11.7 Build order (each step gets a critic round)
1. Theme system, picker, Plain, the Specimen refactor with living soma and labelled neurons, and the REVIEW fixes.
2. **Dive, pass 1**, starting with the `file://` spike test. This is the owner's top request, so it goes early.
3. **Dive, pass 2.** Dive is the biggest piece of the phase: roughly as much work as all the other themes together.
4. Party (with film strip and sound).  5. Swarm.  6. Generations.  7. Lens.

## 12. Fixes from REVIEW.md (part of step 1)
1. **Hint shows before the neurons.** The hint keeps its space but stays `visibility: hidden` until the effect calls `ctx.ready()`, right after its canvases become visible. Do not toggle `hidden` at start: that changes the text height and would trigger a rebuild. For Plain, the hint stays `hidden`.
2. **Errors inside `start()` are not caught.** `neurons.js` wraps its delayed start (the font gate callback) in `try/catch`. On error it removes its canvases, hides the hint and logs. `theme.js` also wraps every `start(ctx)` call (11.5, step 7).

## 13. Principles (all themes)
1. **One bold thing per theme.** Only the signature effect moves on its own. Party's film strip and Dive's camera move only when you scroll. Plain has nothing that moves.
2. **Same page, different skin.** One HTML file, the same words, the same order. Themes change tokens, type, effect, and at most the layout of the existing elements.
3. **Text never competes.** Effects keep out from under the text, dim there, or (Dive only) sit behind a flat panel. AA contrast in every theme and mode. Focus rings always visible.
4. **Grounded in the work.** Effects borrow real behavior: refractory periods, Nissl stains, fruit flies, genetic algorithms, dubbing scripts. We borrow other sites' techniques, never their looks.
5. **Light by default, safe to fail.** Only the active theme loads. Any effect can fail and the page still reads well.

## 14. Default check
| Generic default from the skill | Risk here | What we do instead |
|---|---|---|
| Cream + serif + terracotta (#1) | Plain, Swarm | Plain: cool off-white `#F7F8FA`, blue links, serif + grotesk. Swarm: pale leaf-green glass, fly-eye red. |
| Near-black + one acid accent (#2) | Lens, Dive, and Lando's acid accent | **Revised:** Lens is navy with three dyes. Dive is violet tissue whose fog *lightens* with distance, with two glows (Spike, Calcium). We did not take Lando's acid color. |
| Broadsheet with hairline rules (#3) | Plain | No rules, no columns |
| SaaS card kit (#4) | Party's film frames | The frames are film, with sprocket edges, player colors and a curve. They are not a grid of identical cards with shadows. All other themes keep rows. |
| Template chrome (#5): monospace data labels | Dive's corner labels | Allowed only in Dive, because the owner asked for igloo's corner text. Sentence case, real words ("Inside a cell body"), no fake numbers, Recursive's own `MONO` axis. Banned in every other theme. |
| Numbered markers | Shopify's numbered index | Not taken. Our sections are not a sequence. Dive's "3 of 7" is allowed because its route is one. |
| Generic soma "pulse" | Phase 1 halo | **Revised:** swell, directional sweep, undershoot, refractory outline |
| Particle "plexus" | Swarm, Dive's particle cloud | Swarm flies have no lines. Dive's particles always settle onto real neuron shapes. They never float joined by lines. |
| Copying a reference | igloo, Outpace | No ice, snow, grey fog or Plex Mono. No dark-UI card reel: ours is a yellow film strip. |

Also revised:
- I first put Lusion-style 3D in Swarm. Moved it to Dive's hero, so Three.js stays in one theme.
- I first planned a real depth-of-field blur pass in Dive. Cut it for a shader-based depth feel and fog: a real blur pass would miss the phone and frame-rate budget.
- I first planned an always-on breathing soma. Cut: it keeps the loop running and fights the text.

## 15. Open questions (owner decides)
1. **Names.** Specimen, Plain, Party, Swarm, Generations, Lens and Dive. OK?
2. **Dive scope.** The plan is honest that Dive will be "inspired by igloo", not as polished as a studio's custom engine. Is the route in 10.3 (tissue, cell body, axon, FlyBrain, cars, Dub Party, pull back) what you want?
3. **Dive's weight.** About 250KB, only when picked. Should Dive ever be the default? I suggest no: Specimen loads about 8 times lighter.
4. **Sound.** Off by default, only in Party and Dive. OK?
5. **Light and dark.** Four themes follow your system. Party is light only. Lens and Dive are dark only. Add a manual switch? I suggest no.
6. **Lens content.** A colorful fly brain, or something else?
7. **Generations realism.** A lookalike, or your real track and code later?
8. **Build order** (11.7). Dive second is my proposal. OK?

Still open from phase 1: YouTube channel URL, FlyBrain and car demo links, Dub Party play link or date, a real FlyWire connectome slice, and a contact email.

### Owner decisions (2026-12-06) — these override the suggestions above
1. Names: approved as listed.
2. Dive route (10.3): approved.
3. Default theme: Specimen. Dive is never the default.
4. Sound: **ON by default** in Party and Dive (still only those two). Browsers block audio until the visitor's first click/tap/key, so sound starts on the first interaction; there must be a clearly visible mute toggle that remembers the choice.
5. Light/dark: no manual switch. Each theme keeps its one planned default (system-following, or fixed light/dark as planned).
6. Lens: reveal a fly-brain connectome. Use a real FlyWire-derived slice if one can be bundled small with a proper credit line; otherwise generate a convincing connectome-style fly brain. It must be **catchy** — vivid, the reveal should feel rewarding.
7. Generations: lookalike track and cars (not the owner's real code).
8. Build order (11.7): approved. Step 1 = theme system + Plain + Specimen living soma + labelled hubs + REVIEW fixes.

### Owner feedback on the living soma (2026-12-06) — overrides 3.5 where they conflict
"Right now it is just bumping the head. I want it like a pulse — the other synapses/branches to the head stay static; I thought they would light up too, like a pulse."
- Firing must read as a **light pulse through the whole neuron**, not a size bump of the body.
- Sequence (real-neuron order): incoming signal lights the **dendrites**, a glow travels along the branches **into the soma**; the soma **glows** (radial light from the nucleus outward, soft bloom beyond the membrane) rather than mainly scaling; then the pulse leaves along the **axon** as today; branches fade back to rest over the refractory period.
- Scale change becomes secondary (small, or removed if the glow carries it).
- Near-miss and charge-up should use the same language: a partial dendrite glow that doesn't reach full soma brightness.
- Keep it cheap: draw lit branches only for neurons currently firing, on the fx canvas. Phone: dendrite glow allowed (owner wants it), keep it light. Reduced motion: lit state shown instantly, no travel.

### Owner correction (2026-12-06, later) — direction of the pulse
"The pulse should be from the center to the branches."
- On firing, the pulse starts at the **soma** (nucleus glow → bloom) and travels **outward** through **all dendrites and the axon at the same time** (science: back-propagating action potential into the dendrites + the forward spike down the axon).
- Replaces the inward "tips → soma" travel from the previous block. No inward travel on firing.
- Near miss / charge-up: soma glows partially and the outward glow only reaches part of the way along the branches (~40%), then fades.
- Everything else in the previous block stands (cheap, calm hero, phone light, reduced motion = instant lit state, no muddy pink).

### Owner feedback on Dive pass 1 (2026-12-06)
"Looks good. But sometimes it is flickering, the edges are noticeable — can they be smoother? The slight transparent look inside the synapse slightly tips off — can it be smoother and more contrasty?"
- Smooth edges are required: never trade anti-aliasing away for frame rate; use a cheap post AA pass (SMAA/FXAA) or adaptive pixel ratio instead.
- No flicker or shimmer when the camera is parked (particles, transparent shells, bloom).
- Synapse/axon interior: deeper darks, crisp fresnel rims, less milky haze, filmic tone mapping, no banding.

### Owner instructions for overnight work (2026-12-07) — override where they conflict
- Keep going through the whole plan without waiting for approval: Dive pass 2, then the other themes. The owner checks in the morning.
- **Quality bar:** every theme must look made by a skilled human designer, not AI. No template tells. It must be "very pretty" and stand next to the reference sites (igloo.inc first, then lusion.co, landonorris.com, Shopify Editions, outpacestudios.com).
- **Free to explore:** themes do not have to be about neurons. Owner decisions still hold: Lens = connectome reveal, Generations = lookalike cars, sound ON by default in Party and Dive with a visible, remembered mute.
- Still: no commit or push without the owner's OK. Do not touch `games/`.

---

## Phase 3: remaining themes, sharpened (2026-12-07)

Replaces sections 5 to 8 where they conflict. Also replaces the Party, Swarm and Generations rows of 2.1, the outpacestudios row of 2.3, step 4 of 11.7 ("with film strip") and the Party and Swarm rows of 14. Sound follows the owner decision (on by default, visible remembered mute), not 11.6.

### P3.0 What changed and why
| Theme | Before | Now | Why |
|---|---|---|---|
| Party | Waveform tracks and a curved film strip on yellow | A dubbing **rythmo band**: handwritten lines scroll past a sync bar. Sections become full-bleed player colours. Film strip cut. | The rythmo band is the real tool of dubbing studios, so the look is ours and grounded. Three rows make a thin carousel that reads as a template slider. |
| Swarm | 150 dot flies flocking on a page-wide canvas | About 40 drawn flies on the **screen glass**, with real fly behaviour and shadows that show height. Alegreya replaces Fraunces and Instrument Sans. | Dots read as a particle field, a common AI background. Fewer, better flies read as made. Fraunces and Instrument are common generated-page picks. |
| Generations | Cars on a track, driven by ScrollTrigger | Same idea, plus a **long-exposure history** of every generation's trails. Scroll read directly. Phone track docks at the bottom. | The trail history makes learning visible at a glance and is the prettiest part. ScrollTrigger leaves a rAF loop after teardown. |
| Lens | A soft circle over random dyed neurons | A **recognisable fruit-fly brain**. The lamp names the region under it. One sweep on load. Click lights it all. | A generic flashlight reveal is a CodePen default. Anatomy and naming make it catchy and specific. |

### P3.1 Where each owner wish lives now
| Wish | Theme |
|---|---|
| Very professional | Plain (built) |
| More engaging | Swarm (shoo the flies, drop fruit) and Party (say the line) |
| Lots of colours | Party |
| Lots going on in the background | Swarm |
| Scroll-evolving | Generations (and Dive) |
| Mouse reveals a background | Lens |

### P3.2 Shared rules for all four
- Classic script `themes/<name>.js` calling `Fx.register(name, { sound, start, stop })` (11.5). Only Generations has libraries, the URLs Dive already pins: `https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js` and `https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js`. **No ScrollTrigger in any theme.**
- At most one rAF loop. It stops when the tab is hidden, when the effect is off screen, and when nothing is moving. Listeners use `ctx.signal`.
- Pixel ratio cap: 2 for hero canvases, 1.5 for full-viewport canvases.
- Corners stay square except video embeds (8px) and the picker and sound button (6px).
- Copy: sentence case, plain verbs. No em-dash labels, no middle dots, no arrows, no monospace (Dive only), no single accented word in a headline.
- One clearly marked block per theme in `style.css`, after Dive.
- Registry (`theme.js` THEMES, head `FONTS`, picker `<option>` in this order after Plain: Party, Swarm, Generations, Lens, then Dive):

| id | script, libs, font check | Google Fonts URL (`https://fonts.googleapis.com/css2?` + ...) |
|---|---|---|
| party | `themes/party.js`, none, `'800 72px "Bricolage Grotesque"'` | `family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Shantell+Sans:wght,INFM@600,100&display=swap` |
| swarm | `themes/swarm.js`, none, `'800 72px "Alegreya"'` | `family=Alegreya:wght@700;800&family=Alegreya+Sans:wght@400;700&display=swap` |
| generations | `themes/generations.js`, GSAP + Lenis, `'800 72px "Overpass"'` | `family=Overpass:wght@400..800&display=swap` |
| lens | `themes/lens.js`, none, `'800 72px "Atkinson Hyperlegible Next"'` | `family=Atkinson+Hyperlegible+Next:wght@400..800&display=swap` |

Open each URL once in a browser; Google answers 400 if an axis or value is wrong (the Shantell tuple is the likeliest). Fixing `INFM` in the URL matters: canvas text cannot set variation axes, so the loaded instance must already be the informal one.

### P3.3 Party: the rythmo band (lots of colours)
**Concept.** In French dubbing studios the lines are hand-lettered on a long "rythmo band" that scrolls under the film past a fixed bar. When a word touches the bar, the actor says it. Each word is stretched to how long it is spoken. Party's hero is that band, one strip per player, and the page below changes colour like speakers taking turns.

**AI tells to avoid:** confetti, emoji, Memphis squiggles and blobs; tilted sticker cards with drop shadows; pill buttons; a rainbow gradient; every element a different colour ("colour soup"); bouncy entrance animations; "Let's party!" copy; a comic font on everything.

**Signature details**
1. **Stretched lettering.** Each word's width is its spoken length, so long words and the final word of each line (speech slows at the end of a phrase) are visibly drawn out. A faint ruled baseline under the lettering, as a calligrapher rules it.
2. **The band remembers your takes.** Each click leaves a small Paper tick above that band, which scrolls away with the text.
3. **Copy tone.** The band carries a short, dry scene about the work (below), not slogans.

**Tokens (light only, `color-scheme: light`)**
| Name | Role | Value |
|---|---|---|
| Booth | header, hero and footer background | `#22184A` |
| Paper | text on Booth, sync bar, take ticks | `#FBF7FF` |
| Lilac | secondary text on Booth | `#B8AEE0` |
| Ink | text on every colour; band lettering | `#1B1340` |
| Lemon | band 5, Projects background, links and focus on Booth | `#FFD84D` |
| Coral, Mint, Sky, Pink | bands 1 to 4; Coral = Games, Sky = Videos | `#FF7A66`, `#3FD9B0`, `#72B7FF`, `#FF8CC6` |

Contrast: Paper on Booth about 15:1, Lilac about 7.8:1, Lemon about 11.7:1. Ink on Lemon 12.5:1, Coral 6.8:1, Sky 8.2:1, Mint 9.7:1, Pink 8.1:1. Inside a colour block, links and focus ring are Ink; `--faded` equals Ink (placeholders stay weight 400, no underline).

**Type.** Bricolage Grotesque for the page; Shantell Sans 600 (`INFM 100`) only on the band.
- h1 800, `wdth 75`, `opsz 96`, `clamp(56px, 10vw, 96px)`, line-height 0.95, tracking -0.01em. (96 is a Party-only step above the shared scale, like Plain's 84.)
- h2 800, `wdth 75`, 48px. h3 700, `wdth 85`, 24px. Body 400, `wdth 100`, 18px, line-height 1.55. Links 600.
- Band lettering: 0.62 x band height (25px desktop, 20px phone).

**Layout vs 3.2**
- Body background Booth; the header sits on Booth with Paper text. Hero: bands across the full width at the top, text bottom-left in Paper.
- `#projects`, `#games`, `#videos` become full-bleed colour blocks (Lemon, Coral, Sky) with hard edges, no gradients: `box-shadow: 0 0 0 100vmax <colour>; clip-path: inset(0 -100vmax)`. Padding 96px top and bottom (64px phone). Rows unchanged. Footer back on Booth.
- No film strip. No speaker plates.
```
Desktop                                                  Phone (390)
+---------------------------------------------------+   +----------------------+
| ksaiakhil  Projects Games Videos [Sound on] Theme |   | ksaiakhil [Snd][Thm] |
|            |                                      |   | Projects Games Videos|
|[coral] Captain, the fly fouuund|the fruit.        |   |[coral]Captain,|the f |
|[mint ]                  Impossi|ble. It only      |   |[mint ]      Im|possib|
|[sky  ]      Meanwhile, car    s|even              |   |[sky  ]  car se|ven   |
|[pink ]                         |                  |   |   sync bar at 22%    |
|[lemon]   Wait, is that my    vo|ice               |   | Hi, I'm Sai Akhil.   |
|            ^ sync bar at 28%   |                  |   | I build small...     |
| Hi, I'm Sai Akhil.                                |   +======================+
| I build small games and simulations...            |   | (Lemon) Projects     |
| GitHub   YouTube coming soon                      |   +======================+
+===================================================+   | (Coral) Games        |
| (Lemon, full bleed) Projects  rows as 3.2         |   +======================+
+===================================================+
| (Coral) Games   +   (Sky) Videos   +   (Booth) footer
```

**The effect: rythmo band (`hero-fx`, canvas 2D)**
- 5 bands, 40px tall, 12px apart, edge to edge, starting 24px below the header. Band fill is the player colour; lettering Ink; baseline rule Ink at 12%.
- Sync bar: Paper, 2px wide, at 28% of the width, from 10px above the top band to 10px below the last.
- Text moves right to left at 110px/s. One script plays as a dialogue: each line starts 0.4s after the previous ends, on its player's band; it loops (about 60s).
- Word length: `syllables x 210ms` (last word of a line x 1.4). Width = duration x speed. Draw each word with `scaleX = width / naturalWidth`, clamped 0.75 to 1.9.
- Scene cuts: a Paper hairline (1px, 40%) across all bands every 12 to 18s of script.
- **Take (click a band):** the word under the bar (or within 60px) flips: Ink block behind it, lettering in the band colour, for 500ms, back over 200ms. A take tick (Paper, 2 x 8px) appears above the band at that word and travels with it. Cursor `pointer` over bands only.
- Hint: "Click a band to say the line at the bar." Touch: "Tap a band to say the line at the bar."
- Script (party.js holds about 15 lines in this tone; the owner may rewrite):
  Coral "Captain, the fly found the fruit." / Mint "Impossible. It only has a hundred and forty thousand neurons." / Coral "That's all it needed." / Sky "Meanwhile, car seven crashed again." / Pink "Then we breed car eight." / Lemon "Wait, is that my voice in the movie?" / Mint "Everyone's voice is in the movie." / Sky "The projects are just below."
- **Sound (on by default, visible mute in the header, saved in `localStorage.sound`).** A take plays one voice blip per syllable, 90ms apart: sawtooth at the player's pitch (Coral 150, Mint 185, Sky 220, Pink 260, Lemon 310 Hz) gliding down 15% over 160ms, through two parallel band-pass formants (800Hz Q8, 1200Hz Q10), gain 0.12, 10ms attack, gone by 200ms. The first take creates and unlocks the AudioContext; `stop()` closes it.

**Phone:** 3 bands (Coral, Mint, Sky; players 4 and 5 fold onto bands 1 and 2), 32px tall, 8px apart, sync bar at 22%, 80px/s. `hero-fx` height 144px. Taps only; a vertical drag scrolls the page.
**Reduced motion:** no scrolling. Each band shows its current line placed so a word sits on the bar. A tap shows that band's next line at once and marks the word for 1s; the blip still plays.
**Budget:** party.js 7KB gzipped or less. Each line is lettered once to an offscreen canvas (after `document.fonts.load('600 25px "Shantell Sans"')`, and again on resize); a frame is at most about 12 `drawImage` calls, under 1ms. 60fps, paused when the hero is off screen or the tab is hidden. Fonts about 110KB.

### P3.4 Swarm: flies on the glass (lots going on, engaging)
**Concept.** FlyBrain's fruit flies have landed on your screen. They sit on the glass, not on the page, so the content scrolls under them. They walk, groom, fly off in straight dashes, smell your pointer and swarm fruit you drop. Wave fast and they scatter.

**AI tells to avoid:** a dot cloud or boids field drifting around; lines between points (plexus); a cursor trail; cartoon bugs with big eyes; emoji; flies forming letters or logos; a grain overlay "for texture"; cream page with Fraunces.

**Signature details**
1. **Shadows show height.** Every fly casts a soft shadow offset by its altitude: tight under a landed fly, 18px away and fainter for one in flight. You read flight without any blur effect.
2. **Flies walk off the words.** When scrolling puts a landed fly over text, it walks to the nearest clear spot within 1 to 2s. The text clears itself.
3. **Wing sheen.** Wings carry a faint 1px edge whose hue turns with the fly's heading, like the interference colours on real fly wings.

**Tokens**
| Name | Role | Light | Dark |
|---|---|---|---|
| Plate | background (lit glass) | `#F0F3EC` | `#15211B` |
| Plate edge | vignette edge, on `#page-fx` | `#E3E9E1` | `#101913` |
| Ink | text | `#1F2A23` | `#E4ECE6` |
| Faded | secondary text | `#55625A` | `#9DB0A3` |
| Red eye | fly eyes, links, focus ring | `#A3271E` | `#FF8475` |
| Fly | body | `#4A3424` | `#CDB89A` |
| Banana | fruit flesh, rim, seeds | `#F7E3A1`, `#E6C25A`, `#6B4A2B` | same |

Contrast: Ink on Plate about 13:1, Faded 5.7:1, Red eye 6.5:1 (light); check dark in the critic round. Shadow `rgba(31,42,35,.18)` light, `rgba(0,0,0,.5)` dark. Wing fill `rgba(150,165,170,.28)`.

**Type.** Alegreya headings (a book face made for literature, with a natural-history warmth): h1 800, `clamp(48px, 9vw, 80px)`, line-height 1.0, tracking -0.01em; h2 700 36px; h3 700 24px. Alegreya Sans body 400 18px, line-height 1.6; links 700.

**Layout vs 3.2:** none for content. No `hero-fx`. `#page-fx` holds the canvas and the vignette: `radial-gradient(ellipse at 50% 40%, Plate 0%, Plate edge 100%)`, zero cost.

**The effect (`page-fx`, fixed canvas, screen space)**
- **Count:** 40 desktop, 14 phone. About 4 are in flight at any time.
- **Fly drawing (11px long desktop, 10px phone):** abdomen ellipse 4.5 x 3 with 3 darker stripes, thorax 3 x 2.6, head 1.6 with two Red eye dots, two folded wings over the abdomen. Pre-render one sprite per state (landed, flying) at 2x; draw with rotate. In flight the wings become two wider ellipses each side at 25% (the blur).
- **Walking:** bouts of 0.4 to 1.2s at 30px/s with slight curve, pauses of 1 to 4s. In a pause, 25% chance to groom: the sprite jitters ±0.6px for 0.8s.
- **Flight (saccadic, as real flies fly):** straight legs of 150 to 500px at 400px/s, then a sharp 30 to 90 degree turn in 50ms. Land after 1 to 3 legs, never on text.
- **Scent:** walking flies within 240px of the pointer turn toward it at 60 deg/s and stop about 28px away.
- **Startle:** pointer speed over 1500px/s within 140px makes those flies take off away from it within 40ms. Feeding flies ignore it.
- **Fruit:** click anywhere that is not a link, button, select or video drops a banana slice (16px: flesh, rim, 5 seeds). Flies within 400px walk or fly to it and feed in a ring. It shrinks over 8s and is gone; the flies wander off. At most 3 fruit; the oldest goes first. Flies within 40px of the click take off first.
- **Text:** rects of `.hero-copy`, `h2`, `.row`, `.video`, `.empty`, footer `p` (inflated 8px) are cached in page coordinates on load and `ResizeObserver`, and shifted by `scrollY` each frame. Flying over text is allowed at 55% opacity.
- Hint: "Click to drop some fruit. Wave fast to shoo the flies." Touch: "Tap to drop some fruit."

**Phone:** 14 flies, 30fps, no scent (no hover). A tap drops fruit; scrolling never startles.
**Reduced motion:** flies drawn once, landed, only in the side margins (desktop) or the hero (phone, 6 flies). A tap drops a still fruit and the 6 nearest flies are redrawn around it.
**Budget:** swarm.js 12KB gzipped or less. Frame under 2ms (40 sprite draws plus shadows). 60fps while anything flies or the pointer moved in the last 2s, otherwise 20fps. Stops when the tab is hidden.

### P3.5 Generations: the training run (scroll-evolving)
**Concept.** The page is the training run of the self-driving cars. Scroll down and the generations improve, from cars spilling off at the first bend to a clean lap. Every generation leaves its trails behind, so the screen becomes a long-exposure photo of learning.

**AI tells to avoid:** synthwave neon on black with a grid floor; Tron lines; a monospace HUD ("GEN_07"); a speedometer; Lando's acid yellow and helmet; a "Training..." progress bar; glowing AI-brain icons; fake stats ("98.7% accuracy"); numbered sections.

**Signature details**
1. **The trail history.** Each generation's paths stay on screen, faint, tinted along a ramp from early blue to late gold. Scroll back and it rewinds. You see the learning without reading anything.
2. **Race notes, not stats.** The generation label says what really happened in the run in plain words (rules below).
3. **The header is a bridge.** At the top of the page the cars on the top straight pass under the header.

**Tokens**
| Name | Role | Light | Dark |
|---|---|---|---|
| Concrete | background, infield | `#DADDD8` | `#1B2128` |
| Road | track surface | `#EEF0EC` | `#262E36` |
| Ink | text | `#1C2124` | `#ECEFF2` |
| Faded | secondary text | `#4E575E` | `#A3ACB5` |
| Car | population, early trails, links, focus ring | `#1D4DB0` | `#8DB3FF` |
| Leader | best car, late trails | `#D98E00` | `#FFC23D` |
| Kerb | red-and-road stripes on bends only | `#C8372D` | `#E0574B` |

Contrast (light): Ink on Concrete about 11.7:1, Faded 5.4:1, Car 5.6:1. Trails ramp Car to Leader in OKLCH by generation. In dark, trails draw with `lighter` (additive), like night light trails.

**Type.** Overpass (from the US highway sign face), one family. h1 800 `clamp(48px, 9vw, 72px)`, line-height 1.0, tracking -0.015em; h2 800 36px; h3 700 24px; body 400 18px, line-height 1.55. Label 700 16px plus 400 14px, `font-variant-numeric: tabular-nums`.

**Layout vs 3.2**
- Fixed canvas in `#page-fx`. The track is a closed loop round the viewport: centreline 40px in from each edge, lane 40px, corner radius 90px, two gentle chicanes (middle of the right straight, left part of the bottom straight) bulging up to 40px inward. Start line on the bottom straight.
- The content column is the infield. Between 641 and 1100px wide, `--pad: 80px` so text clears the track. The header gets a Concrete background (the bridge).
- Label (in `hud`): bottom-left of the infield, 72px above the bottom edge.
```
+---------------------------------------------------------+
| ==top straight===[ksaiakhil  Projects ... Theme]======= |   header = bridge
| ||                                                   || |
| ||   Hi, I'm Sai Akhil.          (infield)           || |
| ||   I build small games ...                     <chicane
| ||                                                   || |
| ||   Generation 7                                    || |
| ||   No car finished. The best got 64% of the way.   || |
| ==========chicane=========================|start|====== |
+---------------------------------------------------------+
Phone: content scrolls normally; an oval track (84px tall) is docked at the bottom.
```

**The effect**
- **Scroll to generation:** `p = scroll / (scrollHeight - innerHeight)`, target `g = 1 + 19p`. Smooth with `gsap.quickTo(state, "g", { duration: 0.8, ease: "power2.out" })`. Run generation `k = round(g)`.
- **Loop:** Lenis `new Lenis({ autoRaf: false, lerp: 0.1 })`, desktop with a fine pointer only. One `gsap.ticker.add(tick)`; `tick` calls `lenis.raf(time * 1000)`, reads `lenis.scroll` (or `scrollY`), updates and draws. No ScrollTrigger.
- **Cars:** 24 rounded rects 9 x 4.5px. Car i in generation k drives the racing line plus `amp(k) * noise_i(s)`, with `amp = 0.9 * (1 - q)^1.6 + 0.04` and `q = (k - 1) / 19`. A car crashes when its offset leaves the lane at a bend: it slides 18px, stops at the infield edge and fades to 30%. Lap time 4.5s at k = 1 down to 3s at k = 20. Seeded, so every visit is the same. Leader (furthest or first home) is in Leader colour.
- **Run:** cars leave the grid 60ms apart; a run ends when all have crashed or finished, waits 0.6s and repeats. A new k restarts the run at once. First run waits 700ms after load (the one page-load moment).
- **Trail history:** an offscreen canvas holds road, kerbs and the paths of generations 1 to k (computed, not simulated): population 1px at 14% (light) or 16% additive (dark), leader 1.5px at 45%. Scrolling back redraws 1 to k, at most once per 120ms.
- **Label rules** (numbers come from the run): k = 1 "Every car crashed at the first bend." None home: "No car finished. The best got 64% of the way round." Some home: "9 of 24 cars finished the lap." All home: "Every car finished the lap." First line "Generation 7".
- Hint: "Scroll to train the cars."

**Phone:** no Lenis. The track becomes an oval docked at the bottom (84px tall, 16px side margins, lane 18px); body gets `padding-bottom: 100px`. 12 cars 6 x 3px, 30fps. The label sits inside the oval in one line, 14px: "Generation 7. 3 of 12 finished."
**Reduced motion:** no Lenis, no moving cars, no quickTo. 120ms after scrolling stops, draw generation k: history 1 to k, and each car as a still mark where it crashed or finished. Hint: "Scroll to see later generations."
**Budget:** libraries about 32KB gzipped (cached if Dive ran); generations.js 9KB or less. Frame under 2ms: one `drawImage` of the history plus 24 cars. History redraw under 15ms. After 3 idle runs with no scroll, park the cars and stop drawing until the next scroll. `stop()`: `gsap.ticker.remove(tick)`, `lenis.destroy()`, revert the GSAP context, then confirm in the Performance panel that no rAF remains (GSAP's ticker sleeps itself after about 120 idle frames).

### P3.6 Lens: the fly brain under the lamp (mouse reveals a background)
**Concept.** A dark room and a microscope lamp. Under the page lies a fruit-fly brain stained Brainbow style, each neuron its own colour. The pointer is the lamp. It names the part of the brain it is over.

**AI tells to avoid:** a blurry flashlight circle on black; a human-brain silhouette; random nodes joined by lines; cyberpunk neon with bloom everywhere; glitch text; a custom ring cursor; a reticle or HUD crosshair.

**Signature details**
1. **A lamp that names.** When the lamp rests over a region, a small label appears at its edge: "Optic lobe: what it sees." "Mushroom body: learning and memory." "Antennal lobe: smell." "Lateral horn: instinct about smells." "Central complex: steering." It teaches, and it ties back to FlyBrain finding fruit by smell.
2. **Real Brainbow texture.** Colours come in clonal patches (runs of 3 to 8 neighbouring neurons share a dye), overlaps add up like fluorescence, and cell bodies sit on the brain's outer rind, as in a real insect brain.

**Tokens (dark only)**
| Name | Role | Value |
|---|---|---|
| Dark room | background, veil, label backing | `#0F1A30` |
| Ink | text | `#E8ECF5` |
| Faded | secondary text | `#9BA7C0` |
| Cyan | links, focus ring, dye | `#6FDCFF` |
| Dyes (weights) | neurons | Cyan `#4FE0FF` .22, Magenta `#FF4FD8` .22, Yellow `#FFE45C` .18, Orange `#FF9F43` .14, Lime `#A6FF5C` .12, Violet `#9C8CFF` .12 |

**Type.** Atkinson Hyperlegible Next (made for legibility, right for reading in a dark room). h1 800 `clamp(48px, 9vw, 72px)`, line-height 1.0; h2 800 36px; h3 700 24px; body 400 18px, line-height 1.6; region label 400 14px.

**Layout vs 3.2**
- Desktop: fixed canvas in `#page-fx`. The brain box is `min(64vw, 1000px)` wide, half as tall, centred at 64% across and 44% down the viewport, so most of it sits right of the text.
- A veil over the canvas: Dark room at 88% from the left edge to the text column's right edge (column left + 40rem), fading to 0 over 200px. This keeps Ink above 4.5:1 over the brightest stain.
- Credit line in `hud`, bottom right, 14px Faded: "Fly brain drawn in code, not real data." (Replace with a FlyWire credit if real data is used.)

**The brain (drawn once, seeded, `lighter` compositing, lines 0.8px at 55%, somas 2px at 90%)**
Coordinates: u from -1 to 1 across, v from -0.5 to 0.5 down.
- Optic lobes at u = ±0.72: four nested crescents (lamina, medulla, lobula, lobula plate). 220 columns per side as short radial strokes with 3 layer ticks each.
- Central brain (ellipse 0.34 x 0.40): 320 neurons, each from a soma on the rind along a smooth curve to a target region, ending in 4 to 8 short twigs (6 to 14px).
- Mushroom bodies: calyx of 60 small circles at (±0.18, -0.28); a 40-fibre bundle down to (±0.10, 0.05) that splits into a vertical lobe (up to ±0.14, -0.32) and a horizontal lobe (in to ±0.02, 0.06).
- Central complex: a ring of 16 wedges at (0, 0.08), radius 0.05, with a fan of 24 arcs above it.
- Antennal lobes: 26 glomeruli (circles 3 to 6px) at (±0.09, 0.30); 12 fibres each to the calyx and to the lateral horn at (±0.27, -0.12).
- Draw in chunks of 200 paths per frame. Redraw only when the width changes (debounced 250ms); size the canvas to `100lvh` so the phone URL bar does not trigger redraws.

**The lamp**
- One canvas, one mask: `mask-image` and `-webkit-mask-image: radial-gradient(circle var(--r) at var(--mx) var(--my), #000 0, #000 55%, rgba(0,0,0,.07) 100%)`. The 7% tail is the ghost that shows the brain's shape everywhere.
- Lamp position eases toward the pointer (lerp 0.22 per frame). Radius 190px; grows to 260px after 600ms still (over 900ms); shrinks to 160px when moving faster than 1200px/s.
- **Load moment:** once the brain is drawn, the lamp sweeps one arc across it from left to right over 1.6s (ease in-out), then waits for the pointer.
- **Click to light it all:** a click that is not on a link, button, select, video or selected text opens the radius to `150vmax` over 350ms, holds 900ms, closes over 500ms. Label hidden meanwhile.
- **Label:** region hit-test by ellipse; shown after 250ms still, 16px out from the lamp's edge at 45 degrees (flipped near screen edges), Ink on Dark room at 85%, padding 4px 8px, fade 150ms.
- Hint: "Move your pointer to look under the page."

**Phone:** the brain lives in `hero-fx` only (50svh, not fixed), sections stay plain. Lamp radius 120px. The load sweep plays, then a tap moves the lamp there over 300ms and shows the label. Hint: "Tap the brain to move the lamp."
**Reduced motion:** no sweep, no glide, no growth. The lamp jumps to the pointer or tap. Click shows the whole brain at once for 1.5s.
**Budget:** lens.js 7KB gzipped or less. One-time draw under 150ms, spread over 8 frames or fewer. Per move only CSS variables change; rAF stops when the lamp settles. Check the mask repaint in the Performance panel at 1440p: if over 4ms, put the reveal on a second canvas that copies a 2r square from the first.

### P3.7 Build and check
- Order stays: Party, Swarm, Generations, Lens (11.7 steps 4 to 7), one critic round each.
- Each critic round: shoot.sh for layout and colour; a real-time DevTools run for motion, labels and frame time; switch themes 10 times and confirm no rAF, listener or AudioContext is left.

### P3.8 Default check for these four
| Tell from the skill | Where it could creep in | What we do |
|---|---|---|
| Cream, serif, terracotta (#1) | Swarm | Cool green glass, Alegreya, fly-eye red |
| Near-black with one acid accent (#2) | Lens, Generations dark | Lens: navy with six dyes. Generations: slate with a blue-to-gold ramp |
| SaaS card kit (#4) | Party | Film strip cut. Full-bleed colour blocks, rows unchanged |
| Monospace data labels (#5) | Generations label, Lens label | Overpass and Atkinson, sentence case, real words |
| Accenting one word in a headline | Party | Colour lives in bands and blocks, never inside a headline |
| Particle plexus | Swarm, Lens | Drawn flies with no lines; neurons follow anatomy |

Revised while writing: Party's yellow page with five plates became Booth plus colour blocks (five colours on yellow read as a toy kit). Swarm's 150 flies became 40 drawn ones. Lens's random neurons became anatomy.

### P3.9 Open questions (new)
1. Party: OK to cut the curved film strip until there are six or more projects? It can return then.
2. Swarm: some people dislike flies on screen. Keep them, or make them fewer and slower?
3. Party: do you want to write the band's scene yourself?
4. Lens: a real FlyWire slice later, with a credit line?
