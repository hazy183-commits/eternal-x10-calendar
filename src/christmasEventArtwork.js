import { isChristmasSeason } from '../lib/christmasSeason.js';
import { christmasScene } from '../lib/christmasEventScenes.js';
import { PREVIEW_ORIGIN, resolveFeature } from './siteFeatures.js';

const settings = {};
const preview = window.location.origin === PREVIEW_ORIGIN;
const selection = preview ? new URL(location.href).searchParams.get('feature') : undefined;
let enabled = false;
export function seasonalEventArtwork(name, fallback) {
  const scene = enabled && christmasScene(name);
  return scene ? '/api/christmas-event-art?scene=' + scene + '&v=1' : fallback;
}
const imageSelector = '.today-event-art img, img.today-line-thumb, img.zone-event-thumb, .pvp-pool-event-icon img, .pvp-sidebar-icon img';
const originals = new WeakMap();
const failed = new Set();
function refreshImages() {
  for (const img of document.querySelectorAll(imageSelector)) {
    const current = img.getAttribute('src');
    if (!current?.startsWith('/api/christmas-event-art?')) originals.set(img, current);
    const original = originals.get(img);
    if (!original) continue;
    const seasonal = seasonalEventArtwork(original, original);
    const target = failed.has(seasonal) ? original : seasonal;
    if (current !== target) {
      img.onerror = () => { failed.add(target); img.onerror = null; img.src = original; };
      img.setAttribute('src', target);
    }
  }
}
function refresh() {
  const next = (preview || isChristmasSeason(new Date(), 5)) && resolveFeature('christmas-event-art', settings, selection);
  if (next === enabled) return;
  enabled = next;
  document.documentElement.classList.toggle('holiday-event-art', enabled);
  refreshImages();
  window.dispatchEvent(new Event('orzel:event-art-changed'));
}
window.addEventListener('orzel:site-settings-applied', event => { Object.assign(settings, event.detail); refresh(); });
window.addEventListener('orzel:feature-changed', event => { settings[event.detail.key] = event.detail.value; refresh(); });
new MutationObserver(refreshImages).observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener('visibilitychange', refresh);
setInterval(refresh, 60_000);
queueMicrotask(refresh);
