// Kingson lies in its pocket beyond the Wall (owner answers 116, 117, 133 and 154: "Kingson is a realm that is beyond the wall and
// inside the magical lands"). On the newest world (tools/content/data/world/current_world.json) and the newest ownership
// (the pointer's `holders`, the roster lane's newest candidate, as tools/world/current_world.py world_holders() reads it): Kingson's
// land is the Magical Lands; no Kingson province lies on the Middle Lands side
// of the Great Wall as the game itself draws it (the "Great Wall of Aenor" impassable rows of map/adjacencies.csv); and no Kingson
// pixel lies outside the pocket that relief E4 built for it (C:/zmap/relief/relief_run_E4.json: the Wall's crest and the outer ring
// between the ring's two ends), save the few pixels of a province the game's Wall puts on the pocket side that its border carries
// past the drawn crest line, within WALL_BORDER_PX of it (a province border along a crest is not the crest's one-pixel line).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { readBmp } from '../content/lib/map_raster.mjs';

const REPO = new URL('../../', import.meta.url);
const read = rel => readFileSync(new URL(rel, REPO), 'utf8');
const pointer = JSON.parse(read('tools/content/data/world/current_world.json'));
const ROOT = process.env.ZIN_WORLD_ROOT || pointer.root;
const RUN = 'C:/zmap/relief/relief_run_E4.json';
const WALL_BORDER_PX = 6;
const TAG = 'KIN', KEY = 'kingson';

function world() {
  assert.ok(existsSync(path.join(ROOT, 'map', 'provinces.bmp')), `the newest world's map is at ${ROOT} (never the mod's old map)`);
  const colour = new Map();
  for (const ln of readFileSync(path.join(ROOT, 'map', 'definition.csv'), 'utf8').split(/\r?\n/)) {
    const f = ln.split(';');
    if (f.length >= 8 && /^\d+$/.test(f[0])) colour.set((+f[1] << 16) | (+f[2] << 8) | +f[3], +f[0]);
  }
  const statesOf = new Map();
  const dir = path.join(ROOT, 'history', 'states');
  for (const f of readdirSync(dir)) {
    const t = readFileSync(path.join(dir, f), 'utf8');
    const id = /\bid\s*=\s*(\d+)/.exec(t), pm = /provinces\s*=\s*\{([^}]*)\}/.exec(t);
    if (id && pm) statesOf.set(+id[1], pm[1].trim().split(/\s+/).map(Number));
  }
  const wall = [];
  for (const ln of readFileSync(path.join(ROOT, 'map', 'adjacencies.csv'), 'utf8').split(/\r?\n/)) {
    const f = ln.split(';');
    if (/^\d+$/.test(f[0]) && f[2] === 'impassable' && /Great Wall/.test(ln)) wall.push([+f[0], +f[1]]);
  }
  return { colour, statesOf, wall, bmp: readBmp(readFileSync(path.join(ROOT, 'map', 'provinces.bmp'))) };
}

// the newest ownership, as current_world.world_holders(): {states: [{id, holder}]} or {holder: [[state, realm], ...]}
const holders = () => {
  const file = process.env.ZIN_WORLD_HOLDERS || new URL(pointer.holders, REPO);
  const doc = JSON.parse(readFileSync(file, 'utf8'));
  return doc.states ? doc.states.map(s => [+s.id, s.holder]) : doc.holder.map(([s, k]) => [+s, k]);
};
const kingsonStates = () => holders().filter(([, k]) => k === KEY).map(([s]) => s);

const inPoly = (x, y, poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const distToLine = (x, y, line) => {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = line[i - 1], [bx, by] = line[i], dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(x - ax - t * dx, y - ay - t * dy));
  }
  return best;
};

test('Kingson is a Magical Lands realm in both rosters', () => {
  const v2 = JSON.parse(read('docs/world/roster/roster_v2.json')).realms.find(r => r.key === 'kingson');
  assert.equal(v2?.land, 'magical_lands', 'roster v2 puts Kingson in the Magical Lands');
  const v1 = JSON.parse(read('tools/content/data/world/roster.json')).realms.find(r => r.tag === TAG);
  assert.equal(v1?.region, 'magical_lands', 'roster.json puts Kingson in the Magical Lands');
});

test('no Kingson province lies on the Middle Lands side of the game\'s Wall', { skip: !existsSync(RUN) && `${RUN} is not on this machine` }, () => {
  const { colour, statesOf, wall, bmp } = world();
  const kin = new Set(kingsonStates().flatMap(s => statesOf.get(s) ?? []));
  assert.ok(kin.size > 0, 'Kingson holds provinces');
  // a province's side is its centre against the Wall's crest at its own row (the crest runs north to south, bending)
  const crest = JSON.parse(readFileSync(RUN, 'utf8')).wall.map(p => [p[0], p[1]]).sort((a, b) => a[1] - b[1]);
  const crestX = y => {
    if (y <= crest[0][1]) return crest[0][0];
    for (let i = 1; i < crest.length; i++) if (y <= crest[i][1]) { const [ax, ay] = crest[i - 1], [bx, by] = crest[i]; return ax + (bx - ax) * (y - ay) / ((by - ay) || 1); }
    return crest[crest.length - 1][0];
  };
  const sx = new Map(), sy = new Map(), n = new Map();
  for (let i = 0, p = 0; i < bmp.width * bmp.height; i++, p += 3) {
    const id = colour.get((bmp.data[p] << 16) | (bmp.data[p + 1] << 8) | bmp.data[p + 2]);
    if (!kin.has(id)) continue;
    sx.set(id, (sx.get(id) ?? 0) + (i % bmp.width)); sy.set(id, (sy.get(id) ?? 0) + Math.floor(i / bmp.width)); n.set(id, (n.get(id) ?? 0) + 1);
  }
  const west = id => sx.get(id) / n.get(id) < crestX(sy.get(id) / n.get(id));
  const bad = [];
  for (const [a, b] of wall) {
    if (kin.has(a) && kin.has(b)) bad.push(`${a} and ${b} are both Kingson's, across the Wall from each other`);
    for (const p of [a, b]) if (kin.has(p) && west(p)) bad.push(`${p} lies west of the Wall's crest (Wall pair ${a}-${b})`);
  }
  assert.deepEqual([...new Set(bad)], [], 'every Kingson province the Wall touches is on its eastern, pocket side');
});

test('no Kingson pixel lies outside its pocket, west of the crest or beyond the outer ring', { skip: !existsSync(RUN) && `${RUN} is not on this machine` }, () => {
  const { colour, statesOf, wall, bmp } = world();
  const run = JSON.parse(readFileSync(RUN, 'utf8'));
  const crest = run.wall.map(p => [p[0], p[1]]);
  const near = (p, line) => line.reduce((b, q, i) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < b.d ? { d: Math.hypot(q[0] - p[0], q[1] - p[1]), i } : b), { d: Infinity, i: -1 }).i;
  const i0 = near(run.ring[0], crest), i1 = near(run.ring[run.ring.length - 1], crest);
  const pocket = [...run.ring, ...crest.slice(Math.min(i0, i1), Math.max(i0, i1) + 1).reverse()];
  const kinStates = kingsonStates();
  const provState = new Map(kinStates.flatMap(s => (statesOf.get(s) ?? []).map(p => [p, s])));
  const wallEast = new Set(wall.flat());   // pocket-side membership is proved by the test above; here only the drawn-line tolerance
  const xs = pocket.map(p => p[0]), ys = pocket.map(p => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs) - 40, Math.max(...xs) + 40, Math.min(...ys) - 40, Math.max(...ys) + 40].map(Math.round);
  let total = 0;
  const outside = new Map();
  for (let y = 0; y < bmp.height; y++) for (let x = 0; x < bmp.width; x++) {
    const p = (y * bmp.width + x) * 3;
    const id = colour.get((bmp.data[p] << 16) | (bmp.data[p + 1] << 8) | bmp.data[p + 2]);
    if (!provState.has(id)) continue;
    total++;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1 && inPoly(x + 0.5, y + 0.5, pocket)) continue;
    if (wallEast.has(id) && distToLine(x + 0.5, y + 0.5, crest) <= WALL_BORDER_PX) continue;
    const key = `state ${provState.get(id)} province ${id}`;
    outside.set(key, (outside.get(key) ?? 0) + 1);
  }
  assert.ok(total > 0, 'Kingson has land on the map');
  assert.deepEqual(Object.fromEntries(outside), {}, `Kingson pixels outside its pocket (of ${total})`);
});
