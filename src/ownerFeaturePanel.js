import { PREVIEW_ORIGIN, FEATURE_SETTING_PREFIX, SITE_FEATURES, featureEnabled } from './siteFeatures.js';
import './ownerFeaturePanel.css';

const PUBLIC_FEATURES_URL = 'https://orzelbialy.eu/api/feature-availability';

async function readPublishedFeatures() {
  const response = await fetch(PUBLIC_FEATURES_URL, {
    cache: 'no-store',
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error('Production availability is unavailable');
  const { featureIds } = await response.json();
  if (!Array.isArray(featureIds)) throw new Error('Invalid production availability');
  return new Set(featureIds);
}

export function hideFeaturePanel(root) {
  root.querySelector('[data-owner-features]')?.remove();
}

export function showFeaturePanel(client, root, profile) {
  if (profile?.role !== 'owner' || profile.status !== 'approved' || profile.removed_at) return;
  if (root.querySelector('[data-owner-features]')) return;
  const panel = document.createElement('details');
  panel.dataset.ownerFeatures = '';
  panel.className = 'owner-features';
  panel.innerHTML = '<summary class="owner-features-heading"><span>Nowości i podgląd</span><span class="owner-features-count"></span></summary><div data-feature-list></div><p role="status" data-feature-status></p>';
  root.querySelector('[data-owner-preview-shortcut]')?.after(panel);
  if (!panel.isConnected) return;
  panel.querySelector('.owner-features-count').textContent = String(SITE_FEATURES.length);
  const list = panel.querySelector('[data-feature-list]');
  const status = panel.querySelector('[data-feature-status]');
  status.textContent = 'Pobieranie ustawień…';
  const keys = SITE_FEATURES.map(feature => FEATURE_SETTING_PREFIX + feature.id);
  void (async () => {
    const [{ data, error }, published] = await Promise.all([
      client.from('site_settings').select('key,value').in('key', keys),
      readPublishedFeatures().catch(() => null),
    ]);
    let publishedFeatures = published;
    if (!panel.isConnected) return;
    if (error) { status.textContent = 'Nie udało się pobrać ustawień. Otwórz panel ponownie.'; return; }
    status.textContent = '';
    const settings = Object.fromEntries((data ?? []).map(row => [row.key, row.value]));
    const syncRows = [];
    for (const feature of SITE_FEATURES) {
      const row = document.createElement('details');
      row.className = 'owner-feature';
      row.name = 'owner-feature-details';
      row.innerHTML = '<summary><strong></strong><small></small></summary><div class="owner-feature-body"><p></p><div class="owner-feature-actions"><a target="_blank" rel="noopener noreferrer">Sprawdź w wersji testowej ↗</a><button type="button"></button></div></div>';
      row.querySelector('strong').textContent = feature.title;
      row.querySelector('p').textContent = feature.description;
      const link = row.querySelector('a');
      link.href = PREVIEW_ORIGIN + (feature.previewPath ?? '/?feature=' + encodeURIComponent(feature.id));
      const button = row.querySelector('button');
      const state = row.querySelector('small');
      let saving = false;
      const sync = () => {
        const enabled = featureEnabled(feature.id, settings);
        const available = publishedFeatures?.has(feature.id);
        state.textContent = publishedFeatures === null ? 'Nie udało się sprawdzić produkcji'
          : !available ? 'Tylko w wersji testowej'
          : enabled ? 'Włączone na stronie' : 'Gotowe do włączenia';
        state.dataset.enabled = String(Boolean(available && enabled));
        button.textContent = enabled ? 'Wyłącz' : 'Włącz';
        button.disabled = saving || (!enabled && publishedFeatures !== null && !available);
      };
      syncRows.push(sync);
      sync();
      button.addEventListener('click', async () => {
        const key = FEATURE_SETTING_PREFIX + feature.id;
        const value = featureEnabled(feature.id, settings) ? 'off' : 'on';
        if (!window.confirm((value === 'on' ? 'Włączyć' : 'Wyłączyć') + ' dla wszystkich: ' + feature.title + '?')) return;
        saving = true;
        sync();
        try {
          if (value === 'on') {
            publishedFeatures = await readPublishedFeatures().catch(() => null);
            if (!publishedFeatures?.has(feature.id)) {
              status.textContent = publishedFeatures === null
                ? 'Nie udało się potwierdzić dostępności na produkcji.'
                : 'Ta zmiana jest jeszcze dostępna tylko w wersji testowej.';
              return;
            }
          }
          const { error: saveError } = await client.from('site_settings')
            .upsert({ key, value, updated_by: profile.id, updated_at: new Date().toISOString() }, { onConflict: 'key' })
            .select('key').single();
          if (saveError) throw saveError;
          settings[key] = value;
          sync();
          status.textContent = 'Zapisano: ' + feature.title + '.';
          window.dispatchEvent(new CustomEvent('orzel:feature-changed', { detail: { key, value } }));
        } catch {
          status.textContent = 'Nie udało się zapisać tej zmiany. Spróbuj ponownie.';
        } finally {
          saving = false;
          syncRows.forEach(syncRow => syncRow());
        }
      });
      list.append(row);
    }
  })().catch(() => { status.textContent = 'Nie udało się pobrać ustawień. Otwórz panel ponownie.'; });
}
