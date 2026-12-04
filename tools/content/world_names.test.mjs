// Tests for the natural names of the map (modules/world_names.mjs): every formula name of the map tool is replaced, the names are
// unique, in the language of the owner, deterministic, and fit the game's font. They read the map that is in the mod now.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { countryTable } from './lib/roster.mjs';
import { editDistance, isWindows1252 } from './lib/language_generator.mjs';
import { runTextScan } from './checks/text_scan.mjs';
import { resetNaming } from './modules/names.mjs';
import { DATA_FILE as HOLDINGS_DATA, RECORD_FILE as HOLDINGS_RECORD, readStateMap, resolveHoldings } from './modules/holdings.mjs';
import { NAMES_DOC, NAMES_FILE, readMemberStates, buildWorldNames, earthlyShareOf, fontSafe, isGenericName, nameWorld, readCurrentNames, readEarthly, readHoldingNames, readHoldings, readWorldMap } from './modules/world_names.mjs';

test('isGenericName: the map tool\'s formulas are generic, canon and derived feature names are not', () => {
  for (const name of ['Southwestern Cold Lands II', 'Central North Lands 20', 'MOO District 2', 'MOO Settlement 2938', 'Region 12', 'Sonargur Town', 'Cape Tinton Coast', 'Northern Cold Lands'])
    assert.equal(isGenericName(name), true, name);
  for (const name of ['Parim', 'Konorar Valley', 'Great River Valley', 'Olsuaon Massif Foothills', 'Kerhil Water Ford', 'Bay of Sonargur', 'Einar\'s Ice', 'Mirror of First Rain', 'Umbravel'])
    assert.equal(isGenericName(name), false, name);
});

test('fontSafe writes a macron plain and keeps every other letter', () => {
  assert.equal(fontSafe('Šodolôrō'), 'Šodolôro');
  assert.equal(fontSafe('Isle of Šodolôrō'), 'Isle of Šodolôro');
  assert.equal(fontSafe('R\'en'), 'R\'en');
});

const map = readWorldMap(), current = readCurrentNames(), roster = countryTable();
const run = () => { resetNaming(); return nameWorld({ map, current, roster }); };
const first = run();
const finalName = key => first.names.get(key)?.name ?? current.get(key);
const nameKeys = [...current.keys()].filter(k => /^(STATE|VICTORY_POINTS|STRATEGICREGION)_\d+$/.test(k));

test('every state, victory point and strategic region ends with a natural name', () => {
  assert.equal(nameKeys.length, map.states.length + map.states.reduce((n, s) => n + s.vps.length, 0) + map.regions.length);
  const formulas = nameKeys.filter(k => isGenericName(finalName(k)));
  assert.deepEqual(formulas.slice(0, 5), [], `${formulas.length} formula names remain`);
  assert.ok(first.report.states > 2000 && first.report.victoryPoints > 2000 && first.report.regions > 500, JSON.stringify(first.report));
});

test('names are unique: a state and one of its own points may share a name, nothing else may', () => {
  const stateOfPoint = new Map();
  for (const s of map.states) for (const v of s.vps) stateOfPoint.set(`VICTORY_POINTS_${v.province}`, s.id);
  const groups = new Map();
  for (const key of nameKeys) { const n = finalName(key).toLowerCase(); (groups.get(n) ?? groups.set(n, []).get(n)).push(key); }
  const problems = [];
  for (const [name, keys] of groups) {
    if (keys.length === 1) continue;
    const states = keys.filter(k => k.startsWith('STATE_')), points = keys.filter(k => k.startsWith('VICTORY_')), regions = keys.filter(k => k.startsWith('STRATEGIC'));
    const stateId = states.length ? Number(states[0].slice(6)) : null;
    const landRegionPair = regions.length === 1 && states.length === 1 && points.length === 0;   // an island that is also its region (Adel, Dumgil)
    if (landRegionPair) continue;
    if (states.length > 1 || regions.length > 0 || points.length > 1 || (points.length === 1 && stateOfPoint.get(points[0]) !== stateId)) problems.push(`${name}: ${keys.join(', ')}`);
  }
  assert.deepEqual(problems.slice(0, 5), [], `${problems.length} shared names`);
});

test('names hold only Windows-1252 letters, no digits, no banned or retired words', () => {
  const bad = [];
  for (const key of nameKeys) {
    const name = finalName(key);
    if ([...name].some(ch => !isWindows1252(ch)) || /\d/.test(name) || /waith/i.test(name)) bad.push(`${key} ${name}`);
  }
  assert.deepEqual(bad.slice(0, 5), []);
});

test('the roster capital names the seat of every realm, and Šodolôro is written without a macron', () => {
  const byTag = new Map(roster.map(r => [r.tag, r]));
  // The seat is the chief point of the realm's capital state; a 25-point seat elsewhere in the same owner's land is a former realm's seat
  // (the members inside Aenor, K143 and K162; the realms folded into Selen, K161) and keeps its own name.
  let seats = 0;
  for (const s of map.states) {
    if (!s.owner) continue;
    const info = byTag.get(s.owner);
    if (info.capitalState !== s.id) {
      const stray = s.vps.find(v => v.value === 25);
      if (stray && info.capital) assert.notEqual(finalName(`VICTORY_POINTS_${stray.province}`), fontSafe(typeof info.capital === 'string' ? info.capital : info.capital.name), `${s.owner}: a former seat in ${s.id} does not take the capital's name`);
      continue;
    }
    const seat = s.vps.find(v => v.value === 25) ?? [...s.vps].sort((a, b) => b.value - a.value || a.province - b.province)[0];
    const cap = info.capital;
    if (!seat || !cap) continue;   // the Mushroom Forest has no seat on the roster
    seats++;
    assert.equal(finalName(`VICTORY_POINTS_${seat.province}`), fontSafe(typeof cap === 'string' ? cap : cap.name), `${s.owner} capital`);
  }
  assert.equal(seats, roster.filter(r => r.capital && r.states > 0).length, 'every realm that owns land has its seat named; the additions the map has not written own none');
  // The model's name of a seat stays on its state when it fits (Biir-Raab's Sun Desert); a seat the map names generically takes
  // its seat's name (Straton), and a model name on a victory point stays there (the South Gate Fortress).
  const seatState = tag => map.states.find(s => s.owner === tag && s.vps.some(v => v.value === 25));
  assert.equal(finalName(`STATE_${seatState('WAH').id}`), 'Sun Desert');
  assert.ok(isGenericName(current.get(`STATE_${seatState('SNT').id}`)));
  assert.equal(finalName(`STATE_${seatState('SNT').id}`), 'Straton');
  const fortress = [...current].find(([k, v]) => k.startsWith('VICTORY_POINTS_') && v === 'South Gate Fortress');
  assert.ok(fortress, 'the map names a victory point South Gate Fortress');
  assert.equal(finalName(fortress[0]), 'South Gate Fortress');
  assert.ok(!nameKeys.some(k => finalName(k).includes('ō')));
});

test('the largest Aenoran towns take hand-composed names', () => {
  const hand = [...first.names].filter(([, n]) => n.layer === 'hand');
  assert.equal(hand.length, 60);
  const values = new Map(map.states.flatMap(s => s.vps.map(v => [`VICTORY_POINTS_${v.province}`, v.value])));
  const byTag = new Map(map.states.flatMap(s => s.vps.map(v => [`VICTORY_POINTS_${v.province}`, s.owner])));
  for (const [key] of hand) assert.equal(roster.find(r => r.tag === byTag.get(key)).language, 'aenoran', key);
  const smallest = Math.min(...hand.map(([k]) => values.get(k)));
  const unhanded = [...first.names].filter(([k, n]) => n.kind === 'vp' && n.layer !== 'hand' && n.layer !== 'kept' && roster.find(r => r.tag === byTag.get(k))?.language === 'aenoran' && values.get(k) < 25);
  assert.ok(unhanded.every(([k]) => values.get(k) <= smallest), 'no larger Aenoran town is left to the generator');
});

test('a state is named in the language of its owner; Umbravel, the Mushroom Forest and the Abyss take English compounds', () => {
  const layerOf = new Map(map.states.map(s => [s.id, s.owner]));
  let themed = 0, native = 0;
  for (const [key, n] of first.names) {
    if (n.kind !== 'state' || n.layer === 'kept' || n.layer === 'roster') continue;
    const owner = layerOf.get(Number(key.slice(6)));
    if (owner === null) continue;   // unowned land takes the language of the people around it
    if (['ZOL', 'MSH', 'ABY', 'GLR'].includes(owner)) { assert.match(n.layer, /^theme:/, key); themed++; }
    else { assert.doesNotMatch(n.layer, /^theme:/, key); native++; }
  }
  assert.ok(themed > 50 && native > 1500, `${themed} themed, ${native} native`);
});

const pointsOf = new Map(map.states.flatMap(s => s.vps.map(v => [`VICTORY_POINTS_${v.province}`, v.value])));
const stateOfKey = (() => { const m = new Map(map.states.flatMap(s => s.vps.map(v => [`VICTORY_POINTS_${v.province}`, s.id]))); return k => m.get(k); })();
const ownerOfKey = new Map();
for (const s of map.states) { ownerOfKey.set(`STATE_${s.id}`, s.owner); for (const v of s.vps) ownerOfKey.set(`VICTORY_POINTS_${v.province}`, s.owner); }

test('earthly names (K102): a small share of the states and small towns of men, the most in Aenor and the Middle Lands, none elsewhere', () => {
  const { shares, townMaxPoints } = readEarthly();
  const byTag = new Map(roster.map(r => [r.tag, r]));
  const groups = {};
  for (const [key, n] of first.names) {
    if (n.layer === 'earthly') assert.ok(n.kind === 'state' || (n.kind === 'vp' && pointsOf.get(key) <= townMaxPoints), `${key} ${n.name}: generated compounds name states and small towns only`);
    const eligible = n.kind === 'state' || (n.kind === 'vp' && pointsOf.get(key) <= townMaxPoints);
    if (!eligible || ['kept', 'roster', 'hand', 'model', 'earthly-city'].includes(n.layer)) continue;
    const row = byTag.get(ownerOfKey.get(key));
    if (!row) continue;   // unowned land takes its nearest realm's speech
    const share = earthlyShareOf(row, shares), g = (groups[share] ??= { all: 0, earthly: 0 });
    g.all++; if (n.layer === 'earthly') g.earthly++;
  }
  assert.equal(groups[0].earthly, 0, 'no realm outside the peoples of men takes an earthly name');
  for (const share of [shares.aenor, shares.middleLands, shares.men]) {
    const g = groups[share], got = g.earthly / g.all;
    assert.ok(g.earthly > 0 && Math.abs(got - share) < Math.max(0.06, share / 2), `share ${share}: ${g.earthly} of ${g.all}`);
  }
  assert.ok(shares.aenor >= shares.middleLands && shares.middleLands > shares.men && shares.men > 0 && shares.aenor <= 0.2, 'a small amount: the native tongues carry most names, Aenor and the Middle Lands the most earthly ones');
  assert.ok(![...first.names.values()].some(n => n.layer?.startsWith('earthly') && n.kind === 'region'), 'no region takes an earthly name');
});

test('the memorable cities of men take the largest free town of their realm, each with a reason', () => {
  const { cities } = readEarthly();
  assert.deepEqual(first.report.citiesUnplaced, [], 'every city finds its town');
  const placed = [...first.names].filter(([, n]) => n.layer === 'earthly-city');
  assert.deepEqual(placed.map(([, n]) => n.name).sort(), cities.map(c => c.name).sort());
  for (const city of cities) {
    assert.ok(city.why.length > 20 && city.kind, `${city.name} has a reason`);
    const [key] = placed.find(([, n]) => n.name === city.name);
    // a member that holds no land at the start keeps its city in the states it held before (aenor_fall_realms.json start.members)
    const home = roster.find(r => r.tag === city.realm), former = home && !home.states ? new Set(readMemberStates()[city.realm] ?? []) : null;
    if (former) assert.ok(map.states.some(s => former.has(s.id) && s.vps.some(v => `VICTORY_POINTS_${v.province}` === key)), `${city.name} stands in a state ${city.realm} held before it was folded into Aenor`);
    else assert.equal(ownerOfKey.get(key), city.realm, `${city.name} stands in its realm`);
    // no larger town of the realm was left to the generator; a 25-point seat is a seat, not a town (a member's former seat inside Aenor,
    // K143 and K162, keeps its own name), as the module places the cities
    const larger = [...first.names].filter(([k, n]) => n.kind === 'vp' && (former ? former.has(stateOfKey(k)) : ownerOfKey.get(k) === city.realm) && !['kept', 'roster', 'hand', 'model', 'earthly-city'].includes(n.layer) && pointsOf.get(k) < 25 && pointsOf.get(k) > pointsOf.get(key));
    assert.deepEqual(larger.map(([k]) => k), [], `${city.name} takes the largest free town`);
  }
});

test('the overseas holdings (K101) and their ports take the names chosen for them, in the holder\'s tongue or plain for Aenor', () => {
  const chosen = readHoldingNames(), holdings = readHoldings();
  assert.deepEqual(first.report.holdingsUnnamed, [], 'every holding and its port is named');
  const named = [...first.names].filter(([, n]) => n.layer === 'holding');
  const byTag = new Map(roster.map(r => [r.tag, r]));
  for (const tag of Object.keys(chosen)) {
    const ids = new Set(holdings.find(h => h.tag === tag)?.states ?? []);
    if (!ids.size) continue;   // a map written before the holdings
    const mine = named.filter(([k]) => ownerOfKey.get(k) === tag && (k.startsWith('STATE_') ? ids.has(Number(k.slice(6))) : map.states.some(s => ids.has(s.id) && s.vps.some(v => `VICTORY_POINTS_${v.province}` === k))));
    assert.equal(mine.filter(([k]) => k.startsWith('STATE_')).length, 1, `${tag}: one holding state named`);
    assert.equal(mine.filter(([k]) => k.startsWith('VICTORY_POINTS_')).length, 1, `${tag}: its port named`);
    for (const [, n] of mine) assert.equal(n.language, tag === 'AEN' ? null : byTag.get(tag).language, `${tag} ${n.name}`);
  }
  // The names stand on the port that modules/holdings.mjs builds (its naval base and supply hub).
  const resolved = resolveHoldings({ countries: roster, record: JSON.parse(readFileSync(HOLDINGS_RECORD, 'utf8')), data: JSON.parse(readFileSync(HOLDINGS_DATA, 'utf8')), map: readStateMap() });
  for (const h of resolved.filter(r => chosen[r.tag])) {
    assert.equal(first.names.get(`STATE_${h.port.state}`)?.layer, 'holding', `${h.tag}: the port state ${h.port.state} carries the holding name`);
    assert.equal(first.names.get(`VICTORY_POINTS_${h.port.province}`)?.layer, 'holding', `${h.tag}: the port province ${h.port.province} carries the port name`);
  }
});

test('earthly names keep every established name, and avoid famous places, near-misses of them and banned words', () => {
  const earthly = readEarthly(), taken = [...earthly.taken.real, ...earthly.taken.fiction];
  const made = [...first.names].filter(([, n]) => n.layer?.startsWith('earthly'));
  assert.ok(made.length > 40, `${made.length} earthly names`);
  const seats = new Set(map.states.flatMap(s => s.vps.filter(v => v.value === 25).map(v => `VICTORY_POINTS_${v.province}`)));
  for (const [key, n] of made) {
    assert.ok(!first.kept.has(key) && !seats.has(key), `${key}: an established name stays`);
    assert.ok(!isGenericName(n.name), n.name);
    const k = n.name.toLowerCase().replace(/[^a-z]/g, '');
    assert.ok(!taken.some(t => editDistance(k, t, 1) <= 1 && (k.length >= 5 || k === t)), `${n.name} echoes a famous place`);
    assert.ok(k.length <= earthly.maxLetters + 2, n.name);
    assert.match(n.name, /^[A-Z][a-z]+('s)?( [A-Z][a-z]+)?$/, n.name);
  }
  assert.equal([...first.names].filter(([, n]) => n.layer === 'hand').length, 60, 'the hand-composed Aenoran towns keep their place');
});

test('the same map gives the same names, and the staged file is the map tool\'s names file with the natural names written in', async () => {
  const again = run();
  assert.deepEqual([...again.names].map(([k, v]) => [k, v.name]), [...first.names].map(([k, v]) => [k, v.name]));
  resetNaming();
  const staged = new Staged();
  const report = await buildWorldNames(staged);
  const bytes = staged.files.get(NAMES_FILE);
  assert.deepEqual([...bytes.subarray(0, 3)], [0xef, 0xbb, 0xbf]);
  const lines = bytes.toString('utf8').split('\n');
  assert.equal(lines[0].replace('﻿', ''), 'l_english:');
  // State, victory point, region and province keys (PROV1468), and the lowercase continent keys (world_continent_1).
  const rows = lines.slice(1).filter(Boolean).map(l => /^ ([A-Za-z_]+_?\d+): "(.*)"$/.exec(l));
  const keys = rows.map(r => r?.[1]);
  assert.ok(keys.every(Boolean) && new Set(keys).size === keys.length && keys.length === current.size && keys.every(k => current.has(k)), 'every key of the map tool\'s file, once');
  const continents = JSON.parse(readFileSync(new URL('./data/world/continent_names.json', import.meta.url), 'utf8')).names;
  for (const [, k, v] of rows) assert.equal(v, first.names.get(k)?.name ?? continents[k] ?? current.get(k), k);
  assert.ok(!lines.some(l => /:0 /.test(l)), 'no :0 version marker');
  const doc = JSON.parse(staged.files.get(NAMES_DOC).toString('utf8'));
  assert.equal(doc.entries.length, first.names.size, 'the name document lists every renamed key');
  assert.equal(report.states, first.report.states);
});

test('the text scan finds nothing on the names file (no banned word, nothing outside Windows-1252, no duplicate key)', async () => {
  resetNaming();
  const staged = new Staged();
  await buildWorldNames(staged);
  const scan = await runTextScan(staged);
  const mine = scan.findings.filter(f => f.file === NAMES_FILE);
  assert.deepEqual(mine.map(f => `${f.check} ${f.key} ${f.detail}`).slice(0, 5), []);
});
