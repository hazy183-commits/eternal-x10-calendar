// Percent positions on the matching La2Wiki town images, checked against NPC spawn maps.
// Sources: https://la2wiki.com/interlude/npc/{cliff,zenkin,caradine,eliyah,flauron,innocentin,dominic}
// Virgil (31742), Kassandra and Ogmar: /interlude/quest/possessor-of-a-precious-soul-2
export const isTownMap = url => /\/town\//.test(url) || url === '/quest-maps/rune.webp';
export function townQuestPoints(url, step) {
  const text = (step.title + ' ' + step.text).toLowerCase();
  const points = [];
  const add = (pattern,x,y,label) => { if(pattern.test(text)) points.push({x,y,label}); };
  if(url.includes('c-oren')) {
    add(/cliff/,48.9,56.5,'Cliff · magazyn');
    add(/zenkin/,33.6,45.3,'Zenkin · sklep z bronią');
  }
  if(url.includes('c-goddard')) add(/caradine/,66.1,34.3,'Caradine · przy wyjściu z Goddard');
  if(url.includes('rune.webp')) {
    add(/virgil|kassandr|ogmar/,15.6,55.9,'Virgil, Kassandra i Ogmar · balkon świątyni');
    add(/eliyah/,33,50,'Eliyah · dolny poziom świątyni');
    add(/flauron/,32.5,33.2,'Flauron · górny poziom świątyni');
    add(/innocentin/,32.7,49.9,'Innocentin · świątynia');
    add(/dominic/,27.5,57,'Dominic · świątynia');
  }
  return points;
}
