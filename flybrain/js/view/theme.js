// Theme: the lab follows the theme the visitor picked on the portfolio (same origin, localStorage "theme").
// Colours live only in css/lab.css as custom properties. JS (three.js scenes, canvases, charts) reads them
// through colors() instead of hard-coding hex, so a new [data-theme="x"] block in lab.css re-colours everything.
//
// 1. Every page sets data-theme before the first paint with this inline head script (put it above the CSS link):
//    <script>try{var t=new URLSearchParams(location.search).get('theme')||localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=/^(specimen|plain|party|swarm|generations|lens|dive)$/.test(t)?t:'dive'</script>
//    Unknown or missing -> "dive". A known portfolio theme with no block in lab.css falls back to the
//    :root tokens, which are the Dive palette.
// 2. In JS: const C = colors();  C.spike -> '#ff6fa3',  C.hex.spike -> 0xff6fa3,  C.rgb.spike -> [255, 111, 163],
//    rgba(C.stain, 0.5) -> 'rgba(42,54,72,0.5)'. Token names are camelCased: --slide-2 -> slide2, --r-optic -> rOptic.

export const THEMES = ['specimen', 'plain', 'party', 'swarm', 'generations', 'lens', 'dive'];
export const DEFAULT_THEME = 'dive';

/** Same logic as the inline head script, for pages that cannot inline it. */
export function applyTheme() {
  let t = null;
  try { t = new URLSearchParams(location.search).get('theme') || localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
  document.documentElement.dataset.theme = THEMES.includes(t) ? t : DEFAULT_THEME;
  cache = null;
  return document.documentElement.dataset.theme;
}

// Tokens read by colors(). Values here are only the fallback (Dive) if the stylesheet has not applied yet.
const TOKENS = {
  slide: '#0c1016', slide2: '#151c26', far: '#1a232e', well: '#080b10', glass: 'rgba(12, 16, 22, 0.85)',
  ink: '#e9eef5', faded: '#a3aebd', dim: '#909cae', stain: '#2a3648', track: '#1f2833',
  spike: '#ff6fa3', onSpike: '#1a0b16', calcium: '#ffe3c2', soma: '#7c8da8', tube: '#3a4a63', tubeHi: '#a9bcd6', danger: '#ff8a7a',
  smell: '#f2b84b', taste: '#ff6fa3', wind: '#7fc8f8', vision: '#e8df84', touch: '#8fe3c0', motor: '#e9eef5',
  rSensory: '#f2b84b', rCentral: '#ff6fa3', rOptic: '#a9bcd6', rDescending: '#8fe3c0', rAscending: '#7fc8f8', rCord: '#7c8da8', rMotor: '#e9eef5', rOther: '#5c6b82',
  scene: '#10151c', floor: '#161d26', lightSky: '#dfe8f5', lightGround: '#1c242f', lightSun: '#fff1e2', glassTint: '#d6e2ee', grid: '#222c3a', gridHi: '#2e3b4f',
};
const cssName = (k) => '--' + k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()).replace(/(\D)(\d)/, '$1-$2');

let probe = null;
/** Any CSS colour string -> [r, g, b, a] (0..255, alpha 0..1). */
function parse(str) {
  probe ??= document.createElement('canvas').getContext('2d');
  probe.fillStyle = '#000'; probe.fillStyle = str;
  const s = probe.fillStyle;                                     // '#rrggbb' or 'rgba(r, g, b, a)'
  if (s[0] === '#') return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)).concat(1);
  const n = s.match(/[\d.]+/g).map(Number);
  return [n[0], n[1], n[2], n[3] ?? 1];
}
const toHex = ([r, g, b]) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

let cache = null;
/** All theme tokens: strings (C.x), THREE.Color-friendly numbers (C.hex.x), [r,g,b] (C.rgb.x), alpha (C.alpha.x). */
export function colors() {
  const theme = document.documentElement.dataset.theme || DEFAULT_THEME;
  if (cache && cache.theme === theme) return cache;
  const cs = getComputedStyle(document.documentElement);
  const out = { theme, hex: {}, rgb: {}, alpha: {} };
  for (const [k, fallback] of Object.entries(TOKENS)) {
    const raw = cs.getPropertyValue(cssName(k)).trim() || fallback;
    const [r, g, b, a] = parse(raw);
    out[k] = a < 1 ? raw : toHex([r, g, b]);
    out.hex[k] = (r << 16) | (g << 8) | b;
    out.rgb[k] = [r, g, b];
    out.alpha[k] = a;
  }
  out.regions = {                                                // names match brain.json groups.regions
    sensory: out.rSensory, 'central brain': out.rCentral, 'optic lobes': out.rOptic, descending: out.rDescending,
    ascending: out.rAscending, 'nerve cord': out.rCord, motor: out.rMotor,
  };
  return (cache = out);
}

/** 'rgba(r,g,b,a)' from any colour string (e.g. a token) and an alpha. */
export function rgba(color, a) {
  const [r, g, b] = parse(color);
  return `rgba(${r},${g},${b},${a})`;
}

// The portfolio changed theme in another tab: follow it (CSS updates live; scenes pick it up on reload).
addEventListener('storage', (e) => { if (e.key === 'theme') applyTheme(); });
