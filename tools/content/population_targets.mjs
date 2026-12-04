// The population targets of Aoaz (owner decision K116): realm totals from the design of data/world/population_targets.json and the
// written map, and the state manpower of a written map from those totals.
//
//   node tools/content/population_targets.mjs                      report: region totals, the largest realms, per-band density
//   node tools/content/population_targets.mjs --write              writes `realms` and `totals` of the targets file and the roster's
//                                                                  `population` fields (data/world/roster.json) from the mod's map
//   node tools/content/population_targets.mjs --states <modRoot> [--call <file>]
//                                                                  spreads the fixed realm totals over the states of the map in
//                                                                  <modRoot>; --call writes the update_states operation for the map
//                                                                  session (hoi4.map_rewrite), one { stateId, changes: { manpower } }
//                                                                  per owned state, with the states held at 0 listed in `zeroStates`;
//                                                                  --categories adds each state's category, which follows its people
//                                                                  (spreading.categories: each realm's categories re-ranked by people)
//                                                                  and the full stateBuildings of the states whose slot buildings move
//
// The library is lib/population.mjs. The realm totals are fixed once the owner accepts them (--write is run again only when the design
// changes); the spreading is rerun after every map write, because state ids renumber.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadRoster, ROSTER_FILE } from './lib/roster.mjs';
import { TARGETS_FILE, allocateRealms, assignCategories, moveSlotBuildings, readWrittenMap, realmCapacities, spreadStates } from './lib/population.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const MOD = path.resolve(here, '../..');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i < 0 ? null : args[i + 1]; };

const targets = JSON.parse(readFileSync(TARGETS_FILE, 'utf8'));
const roster = loadRoster();
const realms = roster.countries.map(c => ({ tag: c.tag, key: c.key, name: c.name, region: c.region, people: c.people, capitalState: c.capitalState }));

// The states of a map and the realm totals spread over them: { states, caps, manpower: Map(id -> value), zero: [ids] }
export function spreadMap(modRoot, T = targets) {
  const states = readWrittenMap(modRoot);
  const caps = realmCapacities(states, realms, T.design);
  const manpower = new Map(), zero = [];
  for (const r of realms) {
    const cap = caps.get(r.tag);
    if (!cap) continue;
    const total = T.realms[r.tag]?.total;
    if (total === undefined) throw new Error(`population: ${r.tag} has no realm total; run --write`);
    const s = spreadStates(r.tag, total, r.region, cap, T.spreading, { capitalState: r.capitalState });
    for (const [id, v] of s.manpower) manpower.set(id, v);
    zero.push(...s.zero);
  }
  for (const s of states) s.manpowerNew = manpower.get(s.id);
  const categories = assignCategories(states, manpower, T.spreading.categories);
  return { states, caps, manpower, zero: zero.sort((a, b) => a - b), categories, slotBuildings: moveSlotBuildings(states, categories, T.spreading.categories) };
}

function report(T, caps) {
  const by = {};
  for (const r of realms) { const t = T.realms[r.tag]?.total ?? 0; by[r.region] = (by[r.region] ?? 0) + t; }
  console.log('Regions:');
  for (const [k, v] of Object.entries(by).sort((a, b) => b[1] - a[1])) console.log(`  ${k.padEnd(22)} ${(v / 1e6).toFixed(2).padStart(7)} M`);
  const rows = realms.map(r => ({ ...r, ...T.realms[r.tag] })).sort((a, b) => b.total - a.total);
  console.log('Largest realms:');
  for (const r of rows.slice(0, 25)) console.log(`  ${r.tag} ${r.name.padEnd(22)} ${r.region.padEnd(16)} ${(r.total / 1e6).toFixed(2).padStart(6)} M  ${r.basis}`);
  if (caps) {
    const statesOf = new Map([...caps].map(([t, c]) => [t, c.states.size]));
    console.log('Realms with no state:', realms.filter(r => !statesOf.get(r.tag)).map(r => r.tag).join(' ') || 'none');
  }
}

if (args.includes('--write')) {
  const states = readWrittenMap(MOD);
  const caps = realmCapacities(states, realms, targets.design);
  const alloc = allocateRealms(targets.design, realms, caps);
  const out = {};
  for (const r of realms) {
    const a = alloc.get(r.tag);
    if (!a) throw new Error(`population: ${r.tag} (${r.region}) is in no region of the design`);
    out[r.tag] = { key: r.key, name: r.name, region: r.region, people: r.people, total: a.total, basis: a.basis, ...(targets.design.lore[r.tag]?.why ? { why: targets.design.lore[r.tag].why } : {}) };
  }
  targets.realms = Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : 1)));
  const byRegion = {};
  for (const v of Object.values(out)) byRegion[v.region] = (byRegion[v.region] ?? 0) + v.total;
  targets.totals = { world: Object.values(byRegion).reduce((a, b) => a + b, 0), byRegion: Object.fromEntries(Object.entries(byRegion).sort((a, b) => b[1] - a[1])), realms: realms.length, states: states.filter(s => caps.has(s.owner)).length };
  writeFileSync(TARGETS_FILE, `${JSON.stringify(targets, null, 2)}\n`);
  // the roster's population fields: the builder reads them through lib/roster.mjs (forces' division counts)
  const raw = JSON.parse(readFileSync(ROSTER_FILE, 'utf8'));
  const rebuild = row => {
    const total = out[row.tag]?.total;
    if (total === undefined) return row;
    if ('population' in row) return { ...row, population: total };
    const o = {};
    for (const [k, v] of Object.entries(row)) { o[k] = v; if (k === 'extent') o.population = total; }
    if (!('population' in o)) o.population = total;
    return o;
  };
  raw.realms = raw.realms.map(rebuild);
  raw.additions = (raw.additions ?? []).map(rebuild);
  raw.totals.population = targets.totals.world;
  raw.totals.populationByRegion = Object.fromEntries(Object.keys(raw.totals.populationByRegion).map(k => [k, byRegion[k] ?? 0]));
  writeFileSync(ROSTER_FILE, `${JSON.stringify(raw, null, 1)}\n`);
  report(targets, caps);
} else if (opt('--states')) {
  const root = path.resolve(opt('--states'));
  const { states, manpower, zero, categories, slotBuildings } = spreadMap(root);
  const withCategories = args.includes('--categories');
  const owned = states.filter(s => manpower.has(s.id));
  const call = opt('--call');
  if (call) {
    const op = { id: 'population_k116', kind: 'update_states', zeroStates: zero, zeroFallback: targets.spreading.zeroFallback, updates: owned.map(s => ({ stateId: s.id, changes: { manpower: manpower.get(s.id), ...(withCategories ? { category: categories.get(s.id) } : {}), ...(withCategories && slotBuildings.buildings.has(s.id) ? { stateBuildings: slotBuildings.buildings.get(s.id) } : {}) } })) };
    writeFileSync(call, `${JSON.stringify(op, null, 1)}\n`);
  }
  const sum = owned.reduce((a, s) => a + manpower.get(s.id), 0);
  console.log(`${owned.length} owned states, ${sum} people, ${zero.length} at 0; unowned states keep their manpower: ${states.length - owned.length}`);
  if (withCategories) {
    const changed = owned.filter(s => categories.get(s.id) !== s.category).length;
    console.log(`categories: ${changed} states change category; slot buildings: ${slotBuildings.moved.length} moved, ${slotBuildings.unplaced.length} without a free slot in their realm`);
  }
} else {
  const states = readWrittenMap(MOD);
  report(targets, realmCapacities(states, realms, targets.design));
}
