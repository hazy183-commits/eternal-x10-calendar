import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { WORLD_MAP, questWorldPoints, isQuestPortrait, waypointPoints } from '../src/questWorldMaps.js';
const catalogues = ['usefulQuestData','thirdClassQuestData'].flatMap(name => JSON.parse(readFileSync(new URL('../src/'+name+'.json',import.meta.url))));
test('all 42 quest guides have world locations for every non-portrait map', () => {
  let maps=0;
  for(const quest of catalogues) for(const step of quest.steps) for(const image of step.images) {
    if(isQuestPortrait(image)) continue;
    maps++;
    const points=questWorldPoints(image,step);
    assert.ok(points.length || image[4],quest.name+': '+image[1]);
    for(const point of points) {
      assert.ok(point.x>0 && point.x<100 && point.y>0 && point.y<100);
      assert.ok(point.label);
    }
  }
  assert.equal(catalogues.length,42);
  assert.equal(maps,283);
});
test('known exact pixels are preserved instead of replaced by approximate region',()=>{
  assert.deepEqual(questWorldPoints([WORLD_MAP,'Reorin',[1184,1191]]),[{x:1184/2048*100,y:1191/1968*100,label:'Reorin'}]);
  assert.deepEqual(questWorldPoints(['unknown.jpg','Unknown place'],{}),[]);
  assert.deepEqual(questWorldPoints(['npc.png','NPC · zdjęcie NPC'],{text:'Aden'}),[]);
});
test('waypoint calibration agrees with existing alliance marker',()=>{
  const [point]=waypointPoints({waypoints:[['Shadith','115552, -39200, -2480']]});
  assert.equal(point.x,1269/2048*100);
  assert.equal(point.y,830/1968*100);
});
