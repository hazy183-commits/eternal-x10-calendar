export const sceneAtlases = [
  { file: 'epiki', columns: 2, rows: 4, keys: ['antharas', 'baium', 'core', 'frintezza', 'orfen', 'queen-ant', 'valakas', 'zaken'] },
  { file: 'zamki', columns: 3, rows: 3, keys: ['aden', 'dion', 'giran', 'gludio', 'goddard', 'innadril', 'oren', 'rune', 'schuttgart'] },
  { file: 'klan', columns: 3, rows: 4, keys: ['fortress-of-resistance', 'devastated-castle', 'bandit-stronghold', 'rainbow-spring-chateau', 'wild-beast-reserve', 'fortress-of-the-dead', 'pvp', 'default', 'olympiad', 'rb', 'raid-needed', 'daily'] },
];
export function christmasScene(name = '') {
  let decoded = String(name).split('?')[0];
  try { decoded = decodeURIComponent(decoded); } catch { /* Custom names may contain a literal %. */ }
  const key = decoded.toLowerCase().replace(/\.(webp|jpg|png)$/,'').replace(/[^a-z0-9]+/g,'-');
  if (/frintezza/.test(key)) return 'frintezza';
  if (/rainbow-springs?-chateau/.test(key)) return 'rainbow-spring-chateau';
  for (const scene of sceneAtlases.flatMap(atlas => atlas.keys).filter(key => !['default','daily','rb','pvp'].includes(key))) {
    if (('-' + key + '-').includes('-' + scene + '-')) return scene;
  }
  if (/epic-boss-challenge/.test(key)) return 'rb';
  if (/pvp|multi-team|capture|death-match|korean|colloseum|colosseum/.test(key)) return 'pvp';
  return null;
}
