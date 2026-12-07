// Coordinates below describe labelled REGIONS on the existing 2048 × 1968 world.jpg.
// They are not precise NPC/Tablet spawn positions. Original detail images remain available.
export const WORLD_MAP = '/quest-maps/world.jpg';
const regions = [
  ['The Enchanted Valley', 1275, 1170, ['enchanted valley']],
  ['Valley of Saints', 1145, 675, ['valley of saints']],
  ['Ketra Orc Outpost', 1405, 690, ['ketra']],
  ['Varka Silenos Outpost', 1285, 800, ['varka']],
  ['Wall of Argos', 1505, 800, ['wall of argos','shrine of loyalty']],
  ['Forest of the Dead', 1050, 820, ['forest of the dead']],
  ['Monastery of Silence', 1275, 675, ['monastery of silence']],
  ['Pilgrim’s Temple', 1480, 635, ["pilgrim's temple",'pilgrim’s temple']],
  ['Goddard', 1405, 765, ['goddard']],
  ['Aden', 1400, 1080, ['aden']],
  ['Oren', 1155, 1180, ['oren']],
  ['Hunters Village', 1280, 1255, ['hunter village','hunters village','stedmiel']],
  ['Giran', 1170, 1545, ['giran','gabrielle']],
  ['Rune Township', 980, 800, ['rune','pagan','eliyah','flauron','triol','temple gatekeeper','innocentin']],
  ['Heine', 1265, 1815, ['heine','kantabilon']],
  ['Dragon Valley', 1215, 1415, ['dragon valley','malruk']],
  ['Bee Hive', 950, 1665, ['bee hive','baraham']],
  ['Swamp of Screams', 1145, 790, ['swamp of screams']],
  ['Stakato Nest', 1190, 815, ['stakato nest']],
  ['Primeval Isle', 925, 925, ['primeval','elroki','karakawei']],
  ['Forsaken Plains', 1500, 1140, ['forsaken plains']],
];
const normalize = text => String(text).toLowerCase().replaceAll('’',"'");
function regionPoints(text) {
  const value = normalize(text);
  return regions.filter(([, , , aliases]) => aliases.some(alias => value.includes(normalize(alias))))
    .map(([name,x,y]) => ({x:x/2048*100,y:y/1968*100,label:name+' · region, dokładne miejsce na ilustracji szczegółowej'}));
}
export function isQuestPortrait([url,label]) {
  return url.includes('/npc/') || /zdjęcie NPC|portret|wygląd bossa/.test(label);
}
export function questWorldPoints(image, step = {}) {
  const [url,label,point,worldPoints,alliance] = image;
  if (worldPoints?.length) return worldPoints;
  if (alliance) return [];
  if (url === WORLD_MAP && Array.isArray(point) && point.every(Number.isFinite)) {
    return [{x:point[0]/2048*100,y:point[1]/1968*100,label}];
  }
  if (isQuestPortrait(image)) return [];
  const labelled = regionPoints(label);
  if (labelled.length) return labelled;
  // The route belongs to this image's step. Do not silently substitute a generic map-centre pin.
  return regionPoints(step.forumRoute || step.text || '');
}
export function waypointPoints(step) {
  return (step.waypoints || []).flatMap(([label, coordinates]) => {
    const [x,y] = coordinates.split(',').map(Number);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return [];
    return [{
      x:(1269+(x-115552)*(1269-1245.3076923076924)/(115552-109216))/2048*100,
      y:(830+(y+39200)*(841.525998492841-830)/3040)/1968*100,
      label, coordinates,
    }];
  });
}
