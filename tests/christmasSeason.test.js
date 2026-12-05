import test from 'node:test';
import assert from 'node:assert/strict';
import {isChristmasSeason} from '../lib/christmasSeason.js';
test('visual season starts December 5 in Warsaw; other features retain December 6',()=>{
 assert.equal(isChristmasSeason(new Date('2026-12-04T22:59:59Z'),5),false);
 assert.equal(isChristmasSeason(new Date('2026-12-04T23:00:00Z'),5),true);
 assert.equal(isChristmasSeason(new Date('2026-12-05T12:00:00Z')),false);
 assert.equal(isChristmasSeason(new Date('2026-12-05T23:00:00Z')),true);
 assert.equal(isChristmasSeason(new Date('2026-12-27T22:59:59Z'),5),true);
 assert.equal(isChristmasSeason(new Date('2026-12-27T23:00:00Z'),5),false);
});
