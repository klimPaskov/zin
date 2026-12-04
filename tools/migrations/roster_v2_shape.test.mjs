// Tests of roster_v2_shape.mjs and roster_v2_repair.mjs (the lead's ruling of 22 November 2026: compact realms, no snakes, no wrapping).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { terrainGraph, shapeProblems } from './roster_v2_shape.mjs';
import { repairShapes } from './roster_v2_repair.mjs';

// a toy map: a 5 x 5 grid of square states (side 10), the outer ring on the sea
function grid(n = 5) {
  const states = {}, edges = [];
  const id = (x, y) => y * n + x + 1;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    states[id(x, y)] = { area: 100, perimeter: 40, centroid: [x * 10 + 5, y * 10 + 5] };
    if (x + 1 < n) edges.push([id(x, y), id(x + 1, y), 10, 0, 0, 0, 0]);
    if (y + 1 < n) edges.push([id(x, y), id(x, y + 1), 10, 0, 0, 0, 0]);
  }
  return { t: { states, edges }, id };
}

test('The owner-rejected shapes of pass 3 fail: Aenor, Konori, Noris', () => {
  const root = new URL('../../', import.meta.url);
  const t = JSON.parse(readFileSync(new URL('tools/content/data/world/roster_v2_terrain.json', root), 'utf8'));
  const own = JSON.parse(readFileSync(new URL('tools/content/data/world/ownership_v2.json', root), 'utf8'));
  const failing = new Set(shapeProblems(new Map(own.states.map(s => [s.id, s.agreedHolder ?? s.holder])), terrainGraph(t)).map(p => p.key));
  for (const k of ['aenor', 'konori', 'noris']) assert.ok(failing.has(k), k);
});

test('The corridor check (roster_v2_corridors.py) fails the owner-rejected Aenor of pass 3, whose southern lobe hangs on a corridor', async () => {
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const { writeFileSync, mkdtempSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const root = new URL('../../', import.meta.url);
  const own = JSON.parse(readFileSync(new URL('tools/content/data/world/ownership_v2.json', root), 'utf8'));
  const dir = mkdtempSync(fileURLToPath(new URL('file:///' + tmpdir().replace(/\\/g, '/') + '/zrv2c-')));
  const holders = dir + '/holders.json';
  writeFileSync(holders, JSON.stringify({ holder: own.states.map(s => [s.id, s.agreedHolder ?? s.holder]) }));
  const run = spawnSync('python', [fileURLToPath(new URL('./roster_v2_corridors.py', import.meta.url)), holders, '--realms', 'aenor'], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  // pass 3's Aenor: its southern lobe (Kilinti and Dovhrim's side, 1257, 1258, 1264) comes loose on a corridor
  assert.match(run.stdout, /aenor .*1257, 1258, 1264/);
});

test('The crest check (roster_v2_crests.py) fails the owner-rejected Hirolon and Tirlan of pass 12, and the repair counts it alike', async () => {
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const { crestIndex } = await import('./roster_v2_repair.mjs');
  const fixture = new URL('./fixtures/roster_v2_pass12_holders.json', import.meta.url);
  const run = spawnSync('python', [fileURLToPath(new URL('./roster_v2_crests.py', import.meta.url)), fileURLToPath(fixture), '--realms', 'hirolon,tirlan'], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  // pass 12's Hirolon holds the basin inside its ring of mountains and the coast outside it; Tirlan lies across the ring
  assert.match(run.stdout, /^hirolon straddles \d+ px/m);
  assert.match(run.stdout, /^tirlan straddles \d+ px/m);
  const crest = JSON.parse(readFileSync(new URL('../content/data/world/roster_v2_crests.json', import.meta.url), 'utf8'));
  const length = crestIndex(crest);
  const holder = JSON.parse(readFileSync(fixture, 'utf8')).holder;
  for (const k of ['hirolon', 'tirlan']) {
    const py = Number(new RegExp(`^${k} straddles (\\d+) px`, 'm').exec(run.stdout)[1]);
    assert.equal(length(new Set(holder.filter(([, h]) => h === k).map(([s]) => s))), py, k);
  }
});

test('The split check (roster_v2_split.py) fails the owner-rejected Zol of pass 13d, whose march lay in two pieces on the mainland', async () => {
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const fixture = new URL('./fixtures/roster_v2_pass13d_holders.json', import.meta.url);
  const run = spawnSync('python', [fileURLToPath(new URL('./roster_v2_split.py', import.meta.url)), fileURLToPath(fixture), '--realms', 'umbravel'], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  // the low north beyond the Wall and the Teste coast, with Teste's and Herrodon's land between them; and Kurst by Filion
  assert.match(run.stdout, /^umbravel split on one landmass: 238, 242, 243, 414, 438 \/ 212, 233, 234, 247 \/ 289$/m);
});

test('A realm that closes in three inland states fails for the hole; one with a way to the sea does not', () => {
  const { t, id } = grid(7);
  const holder = new Map(Object.keys(t.states).map(s => [Number(s), 'a']));
  // b holds a 3-state block in the middle, wrapped by a
  for (const s of [id(3, 2), id(3, 3), id(3, 4)]) holder.set(s, 'b');
  const g = terrainGraph(t);
  // the outer ring touches no other state on two or three sides: coast
  assert.deepEqual(shapeProblems(holder, g).map(p => p.key), ['a']);
  assert.match(shapeProblems(holder, g)[0].why.join(' '), /wraps b \(3 states\)/);
  // a corridor of b to the coast opens the hole
  for (const s of [id(3, 5), id(3, 6)]) holder.set(s, 'b');
  assert.ok(!shapeProblems(holder, g).some(p => p.why.some(w => w.startsWith('wraps'))));
});

test('The repair gives a snake tail to the neighbour it lies against, within the size tolerance', () => {
  const { t, id } = grid(6);
  const holder = new Map();
  for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) holder.set(id(x, y), x < 3 ? 'a' : 'b');
  // a's arm: a thin line into b's land along the bottom row
  holder.set(id(3, 5), 'a'); holder.set(id(4, 5), 'a');
  const g = terrainGraph(t);
  const target = new Map([['a', 20], ['b', 16]]);
  const land = new Map([...holder.keys()].map(s => [s, 'x']));
  const r = repairShapes({ holder, g, isFixed: () => false, landOf: land, realmLand: new Map([['a', 'x'], ['b', 'x']]), target, edgeWeight: () => 1, limits: { minStates: 6, hullFill: 0.9, arm: 2, neckShare: 0.05, coastal: 2, coastalHullFill: 0.9, peninsula: 2, neckWidth: 99, isleMass: 0, enclosedStates: 99 } });
  assert.ok(r.moves > 0);
  assert.equal(r.holder.get(id(4, 5)), 'b');
});
