// The population targets of Aoaz (owner decision K116; data/world/population_targets.json, lib/population.mjs): every realm covered,
// region totals kept, lore figures kept, the north thin and Zol's Mistake almost empty, and the spreading rule exact on the written map.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadRoster, ROSTER_FILE } from './lib/roster.mjs';
import { allocateRealms, assignCategories, latitudeFactor, loadTargets, moveSlotBuildings, readWrittenMap, realmCapacities, spreadStates } from './lib/population.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const MOD = path.resolve(here, '../..');
const T = loadTargets(), D = T.design, roster = loadRoster();
const realms = roster.countries;

test('Every realm of the roster has a total, in its own region, and the roster carries the same number', () => {
  const tags = new Set(realms.map(r => r.tag));
  assert.equal(Object.keys(T.realms).length, realms.length);
  for (const t of Object.keys(T.realms)) assert(tags.has(t), `${t} is not a roster realm`);
  const raw = JSON.parse(readFileSync(ROSTER_FILE, 'utf8'));
  const rows = new Map([...raw.realms, ...(raw.additions ?? [])].map(r => [r.tag, r]));
  for (const r of realms) {
    const t = T.realms[r.tag];
    assert(t, `${r.tag} has no total`);
    assert.equal(t.region, r.region, r.tag);
    assert(Number.isInteger(t.total) && t.total >= 0, r.tag);
    assert(t.total > 0 || t.basis === 'landless', `${r.tag}: a realm with land holds people`);
    assert.equal(rows.get(r.tag).population, t.total, `${r.tag}: the roster's population`);
    assert.equal(r.population, t.total, `${r.tag}: the loaded country's population`);
  }
});

test('Each region holds its design total and the world its sum; the lore figures stand', () => {
  const by = {};
  for (const t of Object.values(T.realms)) by[t.region] = (by[t.region] ?? 0) + t.total;
  assert.deepEqual(Object.keys(by).sort(), Object.keys(D.regions).sort());
  for (const [k, R] of Object.entries(D.regions)) assert.equal(by[k], R.total, k);
  assert.equal(D.worldTotal, Object.values(D.regions).reduce((a, r) => a + r.total, 0));
  assert.equal(T.totals.world, Object.values(by).reduce((a, b) => a + b, 0));
  for (const [tag, L] of Object.entries(D.lore)) {
    if (L.total !== undefined) assert.equal(T.realms[tag].total, L.total, tag);
    else if (L.floor) assert(T.realms[tag].basis === 'lore: the realm floor' && T.realms[tag].total >= D.realmFloor.min, tag);
    else assert(Math.abs(T.realms[tag].total - D.regions[T.realms[tag].region].total * L.share) <= 1000, tag);
    assert(L.why, `${tag}: a lore figure gives its reason`);
  }
  assert.equal(T.realms.ZOL.total, 20000);
});

test('The north is thin and the East holds the greatest realms; Aenor is the largest realm outside the East', () => {
  const density = k => D.regions[k].total;
  // per region, the northern lands hold the fewest people and Zol's Mistake almost none
  assert(density('zols_mistake') < 0.001 * D.worldTotal);
  assert(density('cold_lands') < density('north_lands') + density('dark_lands'));
  assert(density('north_lands') < density('west_lands') && density('west_lands') < density('middle_lands') && density('middle_lands') < density('east_lands'));
  const top = Object.entries(T.realms).sort((a, b) => b[1].total - a[1].total);
  assert.equal(top[0][1].region, 'east_lands');
  const outsideEast = top.filter(([, v]) => v.region !== 'east_lands');
  assert.equal(outsideEast[0][0], 'AEN', 'Aenor is the largest realm outside the East');
  // the East's greatest realms at the scale of the world's greatest (owner, K116 review): 50 to 100 million
  for (const t of ['OST', 'STA', 'DLB']) assert(T.realms[t].total >= 50e6 && T.realms[t].total <= 100e6, `${t}: ${T.realms[t].total}`);
  // peoples: elves few, giants fewer, orcs and goblins many
  const F = D.peoples.factor;
  assert(F.giants < F.elves && F.elves < F.men && F.yeti < F.elves * 1.5 && F.ents < F.elves);
  assert(F.orcs >= 0.9 && F.goblins >= 0.9);
  for (const r of realms) assert(F[r.people] !== undefined, `${r.people} (${r.tag}) has a people factor`);
  // the latitude curve: nothing north of `zero` but the floor, full south of `full`
  const L = D.density.latitude;
  assert.equal(latitudeFactor(L.zero - 50, L), L.floor);
  assert.equal(latitudeFactor(L.full + 10, L), 1);
  assert(latitudeFactor(440, L) < latitudeFactor(870, L) && latitudeFactor(870, L) < latitudeFactor(1200, L));
});

test('The allocation keeps fixed realms, the realm floor and the region total (synthetic)', () => {
  const design = {
    regions: { r: { total: 100000 } }, lore: { A: { total: 30000 } }, blend: { dossier: 0.5 }, dossier: { B: 40000, C: 10000 },
    realmFloor: { perState: 100, min: 1000 },
  };
  const rs = [{ tag: 'A', region: 'r', people: 'men' }, { tag: 'B', region: 'r', people: 'men' }, { tag: 'C', region: 'r', people: 'men' }, { tag: 'E', region: 'r', people: 'giants' }, { tag: 'X', region: 'r', people: 'men' }];
  const cap = (c, n) => ({ capacity: c, states: new Map(Array.from({ length: n }, (_, i) => [i + 1, c / n])) });
  const caps = new Map([['A', cap(5, 2)], ['B', cap(10, 3)], ['C', cap(10, 3)], ['E', cap(0.0001, 20)], ['X', { capacity: 0, states: new Map() }]]);
  const a = allocateRealms(design, rs, caps);
  assert.equal(a.get('A').total, 30000);
  assert.equal(a.get('X').basis, 'landless');
  assert.equal(a.get('E').total, 2000); // 20 states x 100
  assert(a.get('B').total > a.get('C').total, 'the dossier still counts');
  assert.equal([...a.values()].reduce((s, v) => s + v.total, 0), 100000);
});

test('The spreading sums to the realm total, keeps the floor, and empties the poorest states of a zero region (synthetic)', () => {
  const S = { minState: 200, zeroRegions: ['z'], zeroBelow: 150, zeroFallback: 10, seats: { Z: 5000 }, settlement: { urbanShare: { default: 0.2 }, vpBase: 4, vpPower: 1, capitalWeight: 1, capitalLead: 1.3 } };
  const cap = new Map([[1, 100], [2, 2], [3, 0.01], [4, 0]]);
  const a = spreadStates('A', 100000, 'r', { capacity: 102.01, states: cap }, S);
  assert.equal([...a.manpower.values()].reduce((x, y) => x + y, 0), 100000);
  for (const v of a.manpower.values()) assert(v >= 200);
  assert.deepEqual(a.zero, []);
  // a settled realm: the city state holds more than its land alone gives, and the capital leads the next state by capitalLead
  const vps = new Map([[1, [3]], [2, [8]], [3, [25]], [4, []]]);
  const land = spreadStates('A', 100000, 'r', { capacity: 102.01, states: cap }, S);
  const town = spreadStates('A', 100000, 'r', { capacity: 102.01, states: cap, vps }, S, { capitalState: 3 });
  assert.equal([...town.manpower.values()].reduce((x, y) => x + y, 0), 100000);
  assert(town.manpower.get(2) > land.manpower.get(2), 'the city state gains');
  // above the shared floor of 200, the capital holds capitalLead times the next state
  assert(town.manpower.get(3) - 200 >= 1.3 * (Math.max(town.manpower.get(1), town.manpower.get(2), town.manpower.get(4)) - 200) - 20, 'the capital leads');
  const z = spreadStates('Z', 20000, 'z', { capacity: 102.01, states: cap }, S, { capitalState: 4 });
  assert.equal([...z.manpower.values()].reduce((x, y) => x + y, 0), 20000);
  assert(z.manpower.get(4) >= 5000, 'the seat holds its number');
  assert.deepEqual(z.zero, [3]);
  assert.equal(z.manpower.get(3), 0);
});

test('A state that falls a category gives its excess slot buildings to a state of its realm that rose (synthetic)', () => {
  const C = { order: ['pastoral', 'rural', 'town'], slots: { pastoral: 1, rural: 2, town: 4 }, sharedBuildings: ['dockyard', 'industrial_complex'], coastalBuildings: ['dockyard'] };
  const land = [{ area: 1, sea: false }], shore = [{ area: 1, sea: true }];
  const states = [
    { id: 1, owner: 'A', category: 'town', buildings: { industrial_complex: 3, dockyard: 1, infrastructure: 2 }, provinces: shore, manpowerNew: 10 },
    { id: 2, owner: 'A', category: 'pastoral', buildings: {}, provinces: land, manpowerNew: 900 },
    { id: 3, owner: 'A', category: 'rural', buildings: {}, provinces: shore, manpowerNew: 500 },
  ];
  const cats = assignCategories(states, new Map(states.map(s => [s.id, s.manpowerNew])), C);
  assert.deepEqual([cats.get(2), cats.get(3), cats.get(1)], ['town', 'rural', 'pastoral']);
  const m = moveSlotBuildings(states, cats, C);
  assert.deepEqual(m.buildings.get(1), { industrial_complex: 1, infrastructure: 2 });
  assert.equal(m.buildings.get(2).industrial_complex, 2, 'the state that rose takes the complexes');
  assert.equal(m.buildings.get(3).dockyard, 1, 'the dockyard goes to the coast');
  assert.equal(m.unplaced.length, 0);
});

test('On the written map: every realm sums exactly, only Zol\'s Mistake has empty states, and the density falls northward', { skip: !existsSync(path.join(MOD, 'map/provinces.bmp')) }, () => {
  const states = readWrittenMap(MOD);
  const caps = realmCapacities(states, realms, D);
  const mp = new Map(), zero = [];
  for (const r of realms) {
    const cap = caps.get(r.tag);
    if (!cap) { assert.equal(T.realms[r.tag].total, 0, `${r.tag} holds no state but has people`); continue; }
    const s = spreadStates(r.tag, T.realms[r.tag].total, r.region, cap, T.spreading, { capitalState: r.capitalState });
    assert.equal([...s.manpower.values()].reduce((a, b) => a + b, 0), T.realms[r.tag].total, r.tag);
    for (const id of s.zero) zero.push({ id, region: r.region, people: s.manpower.get(id) });
    for (const [id, v] of s.manpower) mp.set(id, v);
  }
  // the zero states: 0 until the engine refuses a state of 0 (spreading.zeroRefused), then zeroFallback each
  const empty = T.spreading.zeroRefused ? T.spreading.zeroFallback : 0;
  assert(zero.length > 0, 'some states of the Mistake hold no one');
  for (const z of zero) assert(T.spreading.zeroRegions.includes(z.region), `state ${z.id} (${z.region}) is empty`);
  for (const z of zero) assert.equal(z.people, empty, `state ${z.id} of the Mistake holds ${empty}`);
  assert(![...mp.values()].some(v => v === 0) || !T.spreading.zeroRefused, 'no state holds 0 once the engine has refused it');
  // density by band of map rows (people per pixel of land)
  const band = (a, b) => {
    let area = 0, people = 0;
    for (const s of states) {
      if (!mp.has(s.id)) continue;
      const ar = s.provinces.reduce((x, p) => x + p.area, 0), y = s.provinces.reduce((x, p) => x + p.y * p.area, 0) / ar;
      if (y >= a && y < b) { area += ar; people += mp.get(s.id); }
    }
    return people / area;
  };
  const north = [band(0, 400), band(400, 700), band(700, 1000), band(1000, 1300)], south = [band(1300, 1700), band(1700, 2100), band(2100, 2560)];
  for (let i = 1; i < north.length; i++) assert(north[i] > north[i - 1] * 1.5, `band ${i} is denser than the band north of it (${north.map(v => v.toFixed(1))})`);
  for (const s of south) assert(s > north[2], 'every southern band is denser than the North Lands\' latitude');
  assert(north[0] < 1, 'the far north holds under one person per pixel');
  // a settled country: outside the zero regions every realm's capital is its most populous state
  for (const r of realms) {
    const cap = caps.get(r.tag);
    if (!cap || !cap.states.has(r.capitalState) || T.spreading.zeroRegions.includes(r.region) || cap.states.size < 2) continue;
    const top = Math.max(...[...cap.states.keys()].map(id => mp.get(id)));
    assert.equal(mp.get(r.capitalState), top, `${r.tag}: the capital leads`);
  }
  // categories follow people within each realm: every realm keeps its count of each category, and a more populous state never has a
  // category of fewer building slots
  for (const st of states) st.manpowerNew = mp.get(st.id);
  const C = T.spreading.categories, cats = assignCategories(states, mp, C), rank = new Map(C.order.map((c, i) => [c, i]));
  const byRealm = {};
  for (const st of states) if (cats.has(st.id)) (byRealm[st.owner] ??= []).push(st);
  for (const [tag, list] of Object.entries(byRealm)) {
    assert.deepEqual(list.map(st => cats.get(st.id)).sort(), list.map(st => st.category).sort(), `${tag}: its categories are kept`);
    const ordered = [...list].sort((x, y) => mp.get(y.id) - mp.get(x.id));
    for (let i = 1; i < ordered.length; i++) assert((rank.get(cats.get(ordered[i].id)) ?? -1) <= (rank.get(cats.get(ordered[i - 1].id)) ?? -1) || mp.get(ordered[i].id) === mp.get(ordered[i - 1].id), `${tag}: categories follow people`);
  }
  // slot buildings follow the categories: no state above its slots, every realm's building totals kept, dockyards on a coast
  const moves = moveSlotBuildings(states, cats, C), used = b => C.sharedBuildings.reduce((a, k) => a + (b[k] ?? 0), 0);
  assert.equal(moves.unplaced.length, 0, 'every slot building finds a free slot in its realm');
  const total = {}, after = {};
  for (const st of states) {
    if (!cats.has(st.id)) continue;
    const nb = moves.buildings.get(st.id) ?? st.buildings;
    assert(used(nb) <= C.slots[cats.get(st.id)], `state ${st.id} holds more slot buildings than its category allows`);
    for (const k of Object.keys({ ...st.buildings, ...nb })) { total[`${st.owner} ${k}`] = (total[`${st.owner} ${k}`] ?? 0) + (st.buildings[k] ?? 0); after[`${st.owner} ${k}`] = (after[`${st.owner} ${k}`] ?? 0) + (nb[k] ?? 0); }
    if ((nb.dockyard ?? 0) > (st.buildings.dockyard ?? 0)) assert(st.provinces.some(p => p.sea), `state ${st.id}: a dockyard only on a coast`);
  }
  assert.deepEqual(after, total, 'every realm keeps its buildings');
});
