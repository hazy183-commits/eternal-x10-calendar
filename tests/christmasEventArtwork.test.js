import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import handler from '../api/christmas-event-art.js';
import { christmasScene, sceneAtlases } from '../lib/christmasEventScenes.js';
import { featureEnabled } from '../src/siteFeatures.js';

test('existing event names and URLs select their Discord scene', () => {
  for (const [name, scene] of [
    ['Queen Ant','queen-ant'], ['Castle Siege — Aden','aden'],
    ['/images/events/clan-pvp.webp','pvp'], ['/images/Rainbow%20Springs%20Chateau.jpg','rainbow-spring-chateau'],
    ['Frintezza','frintezza'], ['Olympiad','olympiad'], ['Auto PvP · losowany tryb','pvp'],
    ['/images/events/pvp-pool/epic-boss-challenge.webp','rb'],
    ['custom 100% event',null],
  ]) assert.equal(christmasScene(name), scene, name);
  assert.equal(featureEnabled('christmas-event-art'), false);
  assert.equal(featureEnabled('christmas-event-art', {'feature:christmas-event-art':'on'}), true);
});
test('every configured seasonal scene renders and invalid paths are rejected', async () => {
  for (const scene of sceneAtlases.flatMap(atlas => atlas.keys)) {
    let status, bytes;
    await handler({url:'/api/christmas-event-art?scene='+scene}, {
      setHeader(){}, status(code){ status=code; return this; }, send(value){ bytes=value; }, end(){},
    });
    assert.equal(status,200,scene);
    const meta=await sharp(bytes).metadata();
    assert.equal(meta.format,'webp');
    assert.ok(meta.width>250 && meta.height>200,scene);
  }
  let status;
  await handler({url:'/api/christmas-event-art?scene=../../secret'}, {
    status(code){status=code;return this;},end(){},
  });
  assert.equal(status,404);
});
