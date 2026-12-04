// Tests of the top bar b1 (data/ui/topbar_b1.json, drawn by modules/ui_topbar_x10.mjs; docs/plans/interface_r3/topbar_b1.md): the base
// game's layout the owner asked for on 21 November 2026, checked from b1's own numbers whether or not its switch is on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { B1_FILE } from './ui_topbar_x10.mjs';
import { ART_SOURCE, provenanceFile } from '../lib/paths.mjs';

const B1 = JSON.parse(readFileSync(B1_FILE, 'utf8'));
const K156 = JSON.parse(readFileSync(new URL('../data/ui/topbar_k156.json', import.meta.url), 'utf8'));
const L = B1.data.layout, XL = B1.layout, U = XL.upper, LS = XL.lesser;

// the twelve value boxes from the housing, as modules/ui_topbar_x10.mjs x10Geometry lays them (one left-anchored group, then the lesser run)
function runs() {
  const boxes = [];
  let x = U.left + XL.plaque.pad;
  for (const v of L.values.groups[0]) {
    const lx = x + U.sign - U.overlap, le = x + U.sign + U.textPad + v.figure + U.padRight;
    boxes.push({ key: v.key, x: lx, w: le - lx, row: 'upper' });
    x = le + U.gap;
  }
  x = x - U.gap + XL.plaque.pad + LS.after;
  for (const key of LS.keys) {
    const lx = x + LS.sign - LS.overlap, le = x + LS.sign + LS.textPad + LS.figures[key] + LS.padRight;
    boxes.push({ key, x: lx, w: le - lx, row: 'lesser' });
    x = le + LS.gap;
  }
  return boxes;
}

test('b1: the seven values and then the five lesser values stand in one run on the upper tier, evenly spaced, and end before the corner at 1280', () => {
  assert.deepEqual(U.anchors, ['left'], 'one left-anchored run, no groups');
  assert.equal(L.values.groups.length, 1);
  assert.equal(L.values.groups[0].length, 7);
  assert.equal(LS.anchor, 'left');
  const b = runs();
  assert.equal(b.length, 12);
  for (let i = 1; i < b.length; i++) assert.ok(b[i].x > b[i - 1].x + b[i - 1].w, `${b[i].key} after ${b[i - 1].key}`);
  const gaps = b.slice(1).map((c, i) => c.x - (b[i].x + b[i].w)).filter((g, i) => b[i + 1].row === b[i].row);
  assert.ok(Math.max(...gaps) - Math.min(...gaps) <= 2, `even gaps within each run: ${gaps}`);
  const end = b.at(-1).x + b.at(-1).w, corner = 1280 - B1.corner.width;
  assert.ok(end + 10 <= corner, `the run ends at ${end}, the corner starts at ${corner} at 1280`);
  assert.ok(U.left >= B1.housing.width, 'the run starts after the flag housing');
  for (const c of b) assert.ok(c.x >= B1.housing.width, `${c.key} clear of the housing`);
});

test('b1: the fourteen window buttons stand in one row of one cell at one pitch on the lower tier, with no group gap', () => {
  // b1 keeps K156's four groups of keys (the order of the buttons) and lays them with no gap between
  const B = { ...K156.layout.buttons, ...L.buttons }, n = B.groups.flat().length;
  assert.equal(n, 14);
  assert.equal(B.groupGap, 0, 'never parted into groups');
  assert.ok(B.pitch > B.cell[0], 'room between seats');
  assert.ok(B.y >= B1.tiers.upper && B.y + B.cell[1] <= B1.tiers.upper + B1.tiers.lower, 'the seats sit inside the lower tier');
  assert.ok(B.x >= B1.housing.width, 'the row starts after the housing');
  const end = B.x + (n - 1) * B.pitch + B.cell[0] + B1.tiers.padRight;
  assert.ok(end + 40 < 1280 - B1.corner.width, 'the lower tier and its scroll end well before the corner at 1280');
});

test('b1: the flag shows at the engine\'s own proportion, 41:26, inside the housing', () => {
  const [x, y, w, h] = B1.housing.opening;
  assert.ok(Math.abs(w / h - 41 / 26) < 0.02, `${w} x ${h}`);
  assert.ok(x >= 0 && y >= 0 && x + w <= B1.housing.width && y + h <= B1.housing.height);
  assert.deepEqual(B1.data.flag.opening, { x, y, w, h });
});

test('b1: the corner holds the date, the speed row and the lantern in the wells its art has for them', () => {
  const F = Object.fromEntries(B1.corner.features.map(f => [f.what, f.at])), E = L.end, S = L.speed;
  const inside = (o, [x, y, w, h], what) => assert.ok(o.x >= x - 2 && o.y >= y - 2 && o.x + o.w <= x + w + 2 && o.y + o.h <= y + h + 2, `${what}: ${JSON.stringify(o)} in ${[x, y, w, h]}`);
  assert.equal(E.width, B1.corner.width);
  inside(E.date, F['the date well'], 'the date');
  assert.ok(E.date.w >= 119 + 8, 'the longest real date (119 px) fits with room');
  const row = 7 * S.pitch + 2 * (S.gap ?? 4);
  inside({ x: S.plateCentre - row / 2, y: S.baseline - 28, w: row, h: 28 }, F['the speed shelf'], 'the speed row');
  const G = B1.data.gd, gx = -(G.gap + G.size[0]);
  inside({ x: gx, y: G.y, w: G.size[0], h: G.size[1] }, F['the lantern niche'], 'the lantern');
  for (const col of E.buttons.columns) assert.ok(B1.corner.width + col.x >= 0 && col.rows[0] + E.buttons.size[1] <= B1.corner.height, col.names[0]);
  // each meter's text box holds the longest value the game writes ('The Regency', 71 px in the strip's face) with a fifth to spare
  const ST = XL.strip;
  for (const k of ['m1', 'm2', 'm3']) assert.ok(ST[k].w - ST.sign - (ST.textPad ?? 2) - ST.padRight >= Math.ceil(71 * 1.2), `${k} text box`);
});

// b1's corner sheet (ui/topbar/b1_sheet_wing.png) left the tree with the integration build of dbb335478, when top bar b13 (its own
// corner, data/ui/topbar_b13.json) replaced b1; the beam sheet stays, since b13 cuts its tiers from it.
test('b1: its beam sheet, which b13 still cuts its tiers from, is the accepted one and is recorded in the provenance', () => {
  const prov = readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  for (const key of ['beam']) {
    const rel = B1.sheets[key], bytes = readFileSync(`${ART_SOURCE}/${rel}`), sha = createHash('sha256').update(bytes).digest('hex');
    assert.equal(sha, B1.sheetSha256[key], rel);
    assert.ok(prov.some(p => p.out === `art/source/${rel}` && p.sha256 === sha), `${rel} in art/source/provenance.jsonl`);
  }
});
