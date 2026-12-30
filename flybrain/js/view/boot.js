// Loading screen + WebGPU check shared by every experiment page.
import { loadBrain } from '../brain/loader.js';

const BASE = new URL('../../', import.meta.url).href;      // webapp root

export function assetUrl(path) { return BASE + path; }

function screen() {
  let el = document.querySelector('.boot');
  if (!el) {
    el = document.createElement('div');
    el.className = 'boot';
    el.innerHTML = `<div class="card"><h1></h1><p></p><div class="progress"><i></i></div><div class="step num"></div></div>`;
    document.body.appendChild(el);
  }
  return el;
}

/** Show the loading screen, check WebGPU, download the connectome. Returns the brain data. */
export async function boot(title, blurb) {
  const el = screen();
  el.querySelector('h1').textContent = title;
  el.querySelector('p').textContent = blurb;
  const step = el.querySelector('.step'), bar = el.querySelector('.progress > i');
  if (!navigator.gpu || !(await navigator.gpu.requestAdapter())) {
    fail('This needs WebGPU',
      'The fly’s brain runs on your graphics card through WebGPU. Open this page in a current version of Chrome or Edge on a desktop or laptop, or Safari 26 on a Mac.');
    throw new Error('no WebGPU');
  }
  step.textContent = 'Downloading the connectome (27 MB, once)';
  try {
    const data = await loadBrain(BASE + 'data', (f) => {
      bar.style.width = `${Math.round(f * 100)}%`;
      step.textContent = `Downloading the connectome: ${Math.round(f * 27)} of 27 MB`;
    });
    step.textContent = `Wiring ${data.N.toLocaleString()} neurons and ${data.nnz.toLocaleString()} connections on the GPU`;
    return data;
  } catch (e) {
    fail('The connectome did not load', `${e.message}. Check your connection and reload the page.`);
    throw e;
  }
}

export function ready() { document.querySelector('.boot')?.remove(); }

export function fail(title, text) {
  const el = screen();
  el.classList.add('error');
  el.querySelector('h1').textContent = title;
  el.querySelector('p').textContent = text;
  el.querySelector('.progress')?.remove();
  el.querySelector('.step').textContent = '';
}

let toastTimer;
export function toast(text) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = text; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
