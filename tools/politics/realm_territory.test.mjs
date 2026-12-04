// Tests of the terrain-aware realm territory (realm_territory.mjs) on small synthetic grids: borders follow a drawn
// range and a river, weights reach their targets, closed land stays closed, cut-off pieces are tidied and enclaves are
// slit so outer outlines never cover another realm.
//   node --test tools/politics/realm_territory.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cellClasses, stepCost, race, growTerritories, tidy, slitMask } from './realm_territory.mjs';

const IDS = ['sea', 'lake', 'river', 'white', 'grey', 'black', 'brown', 'yellow', 'orange', 'red', 'khaki', 'light_green', 'green', 'teal', 'purple', 'pink', 'layout_land', 'brown_range'];
const C = Object.fromEntries(IDS.map((id, k) => [id, k]));
const LAND = IDS.map(id => id !== 'sea' && id !== 'lake');
/** A w x h grid of plains with `paint(x, y)` returning a class id or null. */
function grid(w, h, paint = () => null) {
  const cls = new Uint8Array(w * h), land = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = C[paint(x, y) ?? 'light_green']; cls[y * w + x] = c; land[y * w + x] = LAND[c] ? 1 : 0; }
  return { w, h, cls, land };
}
const open = () => false;

test('cells take the majority class of their pixels, water where most pixels are water', () => {
  const w = 8, h = 4, cls = new Uint8Array(w * h).fill(C.green);
  for (let y = 0; y < 4; y++) for (let x = 4; x < 8; x++) cls[y * w + x] = y < 3 ? C.sea : C.green;
  const g = cellClasses(cls, w, h, 4, IDS.length, LAND);
  assert.deepEqual([g.w, g.h], [2, 1]);
  assert.equal(g.cls[0], C.green);
  assert.equal(g.land[1], 0);
  assert.equal(g.cls[1], C.sea);
});

test('a drawn range between two seats is where their border falls, not the straight midline', () => {
  // the range runs north-south at x 30, while the seats stand at x 10 and x 40 (the midline is at x 25)
  const g = grid(50, 20, x => (x === 30 || x === 31 ? 'brown_range' : null));
  const step = stepCost(g, IDS);
  const { owner } = race(g, step, [[10 * 50 + 10], [10 * 50 + 40]], [1, 1], open);
  assert.equal(owner[10 * 50 + 27], 0, 'the plain west of the range is the western realm\'s');
  assert.equal(owner[10 * 50 + 33], 1);
});

test('a river and a model line cost a crossing; closed land is never entered', () => {
  const g = grid(40, 10, x => (x === 20 ? 'river' : null));
  const step = stepCost(g, IDS);
  assert.ok(step(5, 6, false) < step(19, 20, false), 'entering the river costs more than plain ground');
  const lines = new Uint8Array(400); lines[15] = 1;
  assert.ok(stepCost(g, IDS, lines)(14, 15, false) > step(14, 15, false));
  const { owner } = race(g, step, [[5 * 40 + 2]], [1], (k, c) => c % 40 >= 30);
  assert.equal(owner[5 * 40 + 35], -1);
  assert.equal(owner[5 * 40 + 25], 0);
});

test('weights balance the realms towards their targets', () => {
  const g = grid(60, 20);
  const step = stepCost(g, IDS);
  const r = growTerritories(g, step, [[10 * 60 + 5], [10 * 60 + 55]], [900, 300], [1, 1], open, null, { rounds: 14, exponent: 0.6, stepMax: 2, weightMin: 0.05, weightMax: 200 });
  assert.ok(Math.abs(r.area[0] - 900) < 90, `area ${r.area[0]}`);
  assert.ok(Math.abs(r.area[1] - 300) < 90, `area ${r.area[1]}`);
  assert.ok(r.weights[0] > r.weights[1]);
});

test('a fixed claim stays its realm\'s, and a piece cut off from every source goes to the realm around it', () => {
  const g = grid(30, 10);
  const owner = new Int16Array(300).fill(0);
  for (let y = 3; y < 6; y++) for (let x = 12; x < 15; x++) owner[y * 30 + x] = 1; // a stray piece of realm 1
  for (let y = 0; y < 10; y++) for (let x = 25; x < 30; x++) owner[y * 30 + x] = 1; // realm 1's own land
  const fixed = new Int16Array(300).fill(-1);
  const moved = tidy(g, owner, [[0], [5 * 30 + 27]], fixed);
  assert.equal(moved, 9);
  assert.equal(owner[4 * 30 + 13], 0);
  const keep = new Int16Array(300).fill(0);
  for (let y = 3; y < 6; y++) for (let x = 12; x < 15; x++) keep[y * 30 + x] = 1;
  fixed[4 * 30 + 13] = 1;
  tidy(g, keep, [[0], [5 * 30 + 27]], fixed);
  assert.equal(keep[4 * 30 + 13], 1, 'a fixed claim keeps its piece');
});

test('an enclave is slit open so the outer outline of the realm around it leaves it out', () => {
  const g = grid(20, 20);
  const owner = new Int16Array(400).fill(0);
  for (let y = 8; y < 12; y++) for (let x = 8; x < 12; x++) owner[y * 20 + x] = 1;
  const m = slitMask(owner, 0, g);
  assert.equal(m[10 * 20 + 10], 0);
  assert.equal(m[5 * 20 + 8], 0, 'the slit runs straight up from the enclave');
  assert.equal(m[5 * 20 + 3], 1);
  let opened = true;
  for (let y = 0; y < 8; y++) if (m[y * 20 + 8]) opened = false;
  assert.ok(opened);
});

test('a realm keeps one piece on each landmass: the one with its capital stays, a stray piece joins its neighbour', async () => {
  const { onePiecePerLand } = await import('./realm_territory.mjs');
  const g = grid(30, 10);
  const owner = new Int16Array(300).fill(1);
  for (let y = 0; y < 10; y++) for (let x = 0; x < 8; x++) owner[y * 30 + x] = 0; // realm 0 west, with its capital
  for (let y = 3; y < 6; y++) for (let x = 20; x < 23; x++) owner[y * 30 + x] = 0; // a second piece of realm 0 inside 1
  const land = new Int32Array(300).fill(0);
  const moved = onePiecePerLand(g, owner, [5 * 30 + 2, 5 * 30 + 28], land);
  assert.equal(moved, 9);
  assert.equal(owner[4 * 30 + 21], 1);
  assert.equal(owner[5 * 30 + 2], 0);
});
