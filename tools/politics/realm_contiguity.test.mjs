// Every realm on the map in the mod is one connected body of land, islands allowed, and an exclave stands only with a
// recorded ground (owner K99, 9 November 2026); Aenor's body reaches the sea while it stays the largest realm of the
// Middle Lands (K98); the overseas holdings of K101 are on the map and in the record. The repair rules of
// realm_contiguity.mjs are checked on small synthetic maps.
//   node --test tools/politics/realm_contiguity.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ZIN, readWrittenMap, capitalProvinces, ownershipOf, exclavesOf, planContiguity, contiguityReport, contiguityCall, holdingsOf, fortProvinces, bridgePlan, BRIDGES, SHORE_REALMS, LARGEST_IN_REGION, KEPT_EXCLAVES, HOLDINGS, RECORD, FORT_LINES } from './realm_contiguity.mjs';

let written = null;
const mod = () => (written ??= (() => { const map = readWrittenMap(); return { map, capitals: capitalProvinces(map), roster: JSON.parse(readFileSync(path.join(ZIN, 'tools/content/data/world/roster.json'), 'utf8')) }; })());

test('every realm on the map in the mod is one body of land: a part apart on a landmass its body stands on has a recorded ground', () => {
  const { map, capitals } = mod();
  const kept = new Set(KEPT_EXCLAVES.map(k => k.tag));
  for (const k of KEPT_EXCLAVES) assert.ok(k.ground, `the kept exclave of ${k.tag} names no ground`);
  const list = exclavesOf(map, ownershipOf(map), capitals).filter(e => !kept.has(e.tag));
  assert.deepEqual(list.map(e => `${e.tag}: provinces ${e.provinces.join(' ')} (states ${e.states.join(' ')})`), [], `${list.length} exclaves without a ground; node tools/politics/realm_contiguity.mjs plans their repair`);
});

test('every K101 holder holds a coastal state of its region overseas, and the record lists the map in the mod', () => {
  const { map, capitals, roster } = mod();
  const record = JSON.parse(readFileSync(RECORD, 'utf8'));
  const now = holdingsOf(map, capitals, ownershipOf(map), roster);
  for (const h of now) assert.ok(h.states.length > 0, `${h.tag} holds no coastal state of ${h.region} apart from its body (${HOLDINGS.find(x => x.tag === h.tag).ground})`);
  assert.deepEqual(record.holdings.map(h => [h.tag, h.states.map(s => s.id)]), now.map(h => [h.tag, h.states.map(s => s.id)]), 'the record is stale: node tools/politics/realm_contiguity.mjs --record');
});

test('the shore realms\' bodies reach the sea, and Aenor is the largest realm of the Middle Lands', () => {
  const { map, capitals, roster } = mod();
  const r = contiguityReport(map, capitals, ownershipOf(map), roster);
  for (const [tag, why] of Object.entries(SHORE_REALMS)) assert.ok(r.shore[tag].bodyCoastalProvinces > 0, `${tag} (${why}) has no province on the sea`);
  for (const [tag, why] of Object.entries(LARGEST_IN_REGION)) assert.equal(r.largest[tag].rank, 1, `${tag} (${why}) ranks ${r.largest[tag].rank}: ${JSON.stringify(r.largest[tag])}`);
});

test('the realms of the south bank hold forts along the Long Ice, and the High Roads cross it (K113)', () => {
  const { map } = mod();
  const own = ownershipOf(map);
  for (const line of FORT_LINES) {
    const bank = fortProvinces(map, line).filter(({ province }) => own.owner.get(own.home.get(province)));
    assert.ok(bank.length >= 10, `only ${bank.length} owned provinces on the ${line.bank} bank of ${line.water}`);
    const weak = bank.filter(({ province }) => (map.buildings.get(province)?.[line.building] ?? 0) < line.level).map(b => b.province);
    assert.deepEqual(weak, [], `${line.building} below ${line.level} on the ${line.bank} bank`);
    // the High Roads cross it on bridges (the engine draws a bridge where a railway crosses a river)
    const { crossings } = bridgePlan(map, line);
    assert.ok(crossings.length >= BRIDGES.minCrossings, `${crossings.length} railway crossings of ${line.water}, below ${BRIDGES.minCrossings}`);
  }
});

/**
 * A synthetic map of w x h one-province states (province id = y * w + x + 1, state id the same): land is every cell
 * except the '~' cells of rows, owners are the letters, capitals the given cells.
 */
function grid(rows, capitals) {
  const h = rows.length, w = rows[0].length, id = (x, y) => y * w + x + 1;
  const type = new Map(), near = new Map(), states = [], coastal = new Set();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = rows[y][x], p = id(x, y);
    type.set(p, c === '~' ? 'sea' : 'land');
    states.push({ id: p, owner: c === '~' || c === '.' ? null : c.repeat(3), provinces: [p] });
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = id(x, y);
    if (type.get(p) !== 'land') continue;
    const set = new Set();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const q = id(nx, ny);
      if (type.get(q) === 'land') set.add(q); else coastal.add(p);
    }
    near.set(p, set);
  }
  const mass = new Map();
  for (const p of near.keys()) { if (mass.has(p)) continue; mass.set(p, p); for (const st = [p]; st.length;) for (const q of near.get(st.pop())) if (!mass.has(q)) { mass.set(q, p); st.push(q); } }
  const map = { type, near, states, coastal, mass, reach: () => Infinity, borderOf: () => 1 };
  const caps = new Map(Object.entries(capitals).map(([t, [x, y]]) => [t, id(x, y)]));
  return { map, caps, id };
}
const ownerAt = (plan, p) => plan.own.owner.get(plan.own.home.get(p));

test('a small exclave goes to the realm round it, and nothing is left apart', () => {
  // one province of B (a sixth of it, under JOIN.minShare) lies apart in A's corner
  const { map, caps, id } = grid(['BAAAAAA', 'ABBBBBA', 'AAAAAAA'], { AAA: [6, 2], BBB: [3, 1] });
  const plan = planContiguity(map, caps);
  assert.equal(ownerAt(plan, id(0, 0)), 'AAA');
  assert.deepEqual(exclavesOf(map, plan.own, caps), []);
});

test('a large exclave joins its body through the few states between them, and no realm it crosses is split', () => {
  // B's body (left) and a large exclave (right) are parted by one column of C, which still joins C's halves below
  const { map, caps, id } = grid(['BBCBB', 'BBCBB', 'CCCCC'], { BBB: [0, 0], CCC: [0, 2] });
  const plan = planContiguity(map, caps);
  assert.deepEqual(exclavesOf(map, plan.own, caps), []);
  assert.equal(ownerAt(plan, id(3, 0)), 'BBB', 'the exclave stays with B');
  assert.equal(plan.steps[0].action, 'join');
});

test('the planned call moves the split provinces before it changes the owners', () => {
  const plan = { moves: [{ province: 5, from: 1, to: 2 }], transfers: [{ state: 3, from: 'AAA', to: 'BBB' }] };
  const ops = contiguityCall(plan).arguments.operations;
  assert.deepEqual(ops.map(o => o.kind), ['move_state_provinces', 'update_states']);
  assert.deepEqual(ops[1].updates, [{ stateId: 3, changes: { owner: 'BBB', cores: ['BBB'] } }]);
});
