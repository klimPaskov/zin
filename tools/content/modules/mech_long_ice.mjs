// Coldor's holds and the Long Ice crossings (owner decisions K113 and K115; spec docs/specs/04_mechanics/cold_lands.md, sections 10
// and 11; design docs/plans/coldor_long_ice/addendum_01.md, accepted by the owner on 9 November 2026).
//   buildMechLongIce(staged, { countries, data?, map? }) -> { files, counts, definitions, geography, ... }
// Data: tools/content/data/mech_long_ice.json (roster names, every number, every AI weight, every player-visible text).
//
// The holds: the Given (the condemned of the southern realms of men, given to the ice by the Exile Compact) work Coldor's mine-,
// timber- and road-holds. Coldor's own monthly step moves the Given (deaths, escapes, releases), their temper and the holds' output.
// The south sends its condemned through the decision family the Sentence North. The Long Ice: the river freezes after a delay the
// winter sets (the Cold Lands mechanic's winter roll), the First Ice strikes the crossings, the Deep Ice lets crossers through
// anywhere, the Rotten Ice traps the last of them, and the Thaw ends the season. The south bank keeps the forts and the bridge guard,
// the north-bank clans of men may swear the Bank Oath, and the Yeti Lands may sing the Humless home.
//
// No world-wide pulse (perils D-06): the runner hangs on the Cold Lands tags' own on_monthly_<TAG> hooks, every wave walks only the
// bounded bank arrays the builder writes from the map, and nothing here iterates every state. The bank states are resolved from the
// Long Ice's course (geography/drawing_surface.mjs, CLOSED_WATERS) on the map in the mod (lib/map_features.mjs); a site row of the
// key-sites table replaces the derivation when that table is written (data.overrides).
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fmt, ind, call, num, HEADER, Texts, resolveCountries, dayOf, renderEvent, renderDecision, renderCategory, renderIdea, renderDynamicModifier, renderOpinion, assertCleanText, knownPictures, knownIcons } from '../lib/mech_kit.mjs';
import { START_YEAR } from '../lib/calendar.mjs';
import { loadMap } from '../lib/map_features.mjs';
import { ZIN } from '../lib/paths.mjs';
import { CLOSED_WATERS } from '../geography/drawing_surface.mjs';
import { loadColdData, resolveText } from './mech_cold.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const LONG_ICE_DATA_FILE = path.join(here, '../data/mech_long_ice.json');
export const loadLongIceData = async (file = LONG_ICE_DATA_FILE) => JSON.parse(await readFile(file, 'utf8'));
export const LONG_ICE_SPEC = 'docs/specs/04_mechanics/cold_lands.md';
const SPEC = LONG_ICE_SPEC, MOD = 'mech_long_ice';
export const SECTORS = ['w', 'm', 'e'];
const KINDS = [{ key: 'mine', code: 1 }, { key: 'timber', code: 2 }, { key: 'road', code: 3 }];
const IDEOLOGIES = FORM_KEYS;

/** Names the module uses and does not define, by owner. */
export const LONG_ICE_DEPENDENCIES = [
  { owner: 'the forms of rule (modules/ideologies.mjs)', spec: 'docs/specs/00_foundation/02_ideologies_and_politics.md', kind: 'scripted trigger', names: ['zin_rules_by_consent', 'zin_rules_by_might', 'zin_rules_by_dark'] },
  { owner: 'the Waking (modules/mech_waking.mjs)', spec: 'docs/specs/04_mechanics/the_waking.md', kind: 'scripted effect', names: ['zin_waking_add_dead'] },
  { owner: 'Cold Lands mechanic (modules/mech_cold.mjs)', spec: 'docs/specs/04_mechanics/cold_lands.md', kind: 'global variable and flag', names: ['zin_cold_winter', 'zin_cold_winter_season', 'zin_cold_yeti_pact'] },
  { owner: 'Cold Lands mechanic (modules/mech_cold.mjs)', spec: 'docs/specs/04_mechanics/cold_lands.md', kind: 'scripted effect and trigger', names: ['zin_cold_add_lean', 'zin_cold_add_lean_all', 'zin_cold_is_cold', 'zin_cold_is_clan_realm', 'zin_cold_historical', 'zin_cold_winter_is_hard'] },
  { owner: 'peoples (modules/peoples.mjs)', spec: 'docs/specs/02_lore/04_peoples.md', kind: 'country flag', names: ['zin_people_men', 'zin_people_yeti'] },
  { owner: 'economy (modules/economy.mjs)', spec: 'docs/specs/03_gameplay/02_economy.md', kind: 'country flag', names: ['zin_region_cold_lands', 'zin_region_west_lands'] },
  { owner: 'Coldor tree (focus compiler, docs/design/focus/coldor.json)', spec: 'docs/specs/05_focus_trees/major/coldor.md', kind: 'country flag (set by the tree, read here)',
    names: ['zin_holds_open', 'zin_holds_office', 'zin_holds_mines_open', 'zin_holds_timber_open', 'zin_holds_roads_open', 'zin_holds_way_iron', 'zin_holds_way_fire', 'zin_holds_way_market',
      'zin_holds_north_watch', 'zin_holds_penal_levies', 'zin_holds_labour_trade', 'zin_holds_penal_hire', 'zin_holds_dark_trade', 'zin_holds_free_men'] },
  { owner: 'warfare (modules/warfare.mjs, data/warfare_ids.json)', spec: 'docs/specs/03_gameplay/01_warfare.md', kind: 'equipment', names: ['zin_arms_equipment'] },
];

// ------------------------------------------------------------------------------------------------ geography
const dist2 = (ax, ay, bx, by) => (ax - bx) ** 2 + (ay - by) ** 2;
/**
 * The states along the Long Ice on the map in the mod, by bank and sector. Along the river's course (world pixels), every
 * `step` pixels a probe walks out along the normal on each side to the first land state within `reach` pixels; a state goes to
 * the bank and the sector (west, middle, east thirds of the course) where most probes found it. Crossings are the south-bank
 * states with the most infrastructure in each sector, and the first crossing of a sector keeps its dam (K113: many bridges,
 * dams and main roads). Hold candidates are Coldor's states: iron for mines, forest for timber, the nearest to the river for roads.
 */
export function longIceGeography(N, coldorTag, { map = loadMap(), zin = ZIN, overrides = {} } = {}) {
  const water = CLOSED_WATERS.find(w => w.river?.id === N.river_id);
  if (!water) throw new Error(`${MOD}: no closed water carries the river ${N.river_id} (geography/drawing_surface.mjs)`);
  const pts = water.river.path.map(([x, y]) => ({ x, y }));
  const seg = []; let total = 0;
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); seg.push({ a: pts[i - 1], b: pts[i], at: total, l }); total += l; }
  const tally = { north: new Map(), south: new Map() };
  const nearest = new Map();   // state -> { d2, province } of the probe hit nearest the river
  for (const s of seg) {
    const nx = (s.b.y - s.a.y) / s.l, ny = -(s.b.x - s.a.x) / s.l;   // the left normal of an eastward course points north
    for (let t = 0; t < s.l; t += N.probe_step) {
      const cx = s.a.x + (s.b.x - s.a.x) * t / s.l, cy = s.a.y + (s.b.y - s.a.y) * t / s.l, frac = (s.at + t) / total;
      const sector = SECTORS[Math.min(2, Math.floor(frac * 3))];
      for (const [bank, sign] of [['north', 1], ['south', -1]]) {
        for (let r = N.probe_min; r <= N.probe_reach; r++) {   // off the river line: on a map where the river runs through land provinces, the line itself is no bank
          const x = Math.round(cx + sign * nx * r), y = Math.round(cy + sign * ny * r);
          const prov = map.provinceAt(x, y), st = map.provinceState.get(prov);
          if (st === undefined || st === null) continue;
          if (!map.byId.get(st)?.owner) break;
          const m = tally[bank].get(st) ?? new Map(); m.set(sector, (m.get(sector) ?? 0) + 1); tally[bank].set(st, m);
          const d = dist2(x, y, cx, cy), old = nearest.get(st);
          if (!old || d < old.d2) nearest.set(st, { d2: d, province: prov });
          break;
        }
      }
    }
  }
  const banks = { north: [], south: [] };
  for (const bank of ['north', 'south']) for (const [id, m] of tally[bank]) {
    const other = tally[bank === 'north' ? 'south' : 'north'].get(id);
    const hits = [...m.values()].reduce((a, b) => a + b, 0), otherHits = other ? [...other.values()].reduce((a, b) => a + b, 0) : 0;
    if (otherHits > hits || (otherHits === hits && bank === 'north')) continue;   // a state on both sides belongs where it is hit most (south on a tie)
    const sector = [...m].sort((p, q) => q[1] - p[1] || SECTORS.indexOf(p[0]) - SECTORS.indexOf(q[0]))[0][0];
    banks[bank].push({ id, sector, owner: map.byId.get(id).owner, province: nearest.get(id).province });
  }
  const infra = id => {
    const f = map.byId.get(id); if (!f) return 0;
    try { return Number(/infrastructure\s*=\s*(\d+)/.exec(readFileSync(path.join(zin, 'history/states', stateFile(zin, id)), 'utf8'))?.[1] ?? 0); } catch { return 0; }
  };
  for (const list of Object.values(banks)) list.sort((a, b) => a.id - b.id);
  const crossings = [];
  for (const s of SECTORS) {
    const south = banks.south.filter(b => b.sector === s).map(b => ({ ...b, infra: infra(b.id) })).sort((a, b) => b.infra - a.infra || a.id - b.id);
    south.slice(0, N.crossings_per_sector).forEach((b, i) => crossings.push({ id: b.id, sector: s, dam: i === 0, province: b.province }));
  }
  // hold candidates: Coldor's states
  const terrainOf = new Map();
  for (const line of readFileSync(path.join(zin, 'map/definition.csv'), 'utf8').split(/\r?\n/)) { const f = line.split(';'); if (/^\d+$/.test(f[0] ?? '')) terrainOf.set(Number(f[0]), f[6]); }
  const coldor = map.states.filter(s => s.owner === coldorTag);
  const steel = id => { try { return Number(/steel\s*=\s*(\d+)/.exec(readFileSync(path.join(zin, 'history/states', stateFile(zin, id)), 'utf8'))?.[1] ?? 0); } catch { return 0; } };
  // timber: the forested share of a state, with wooded hills at half weight (the drawn Cold Lands carry few forest provinces)
  const forest = s => (s.provinces.filter(p => ['forest', 'jungle'].includes(terrainOf.get(p))).length + 0.5 * s.provinces.filter(p => terrainOf.get(p) === 'hills').length) / s.provinces.length;
  const riverDist = s => { const c = centroid(map, s); return Math.min(...pts.map(p => dist2(c.x, c.y, p.x, p.y))); };
  const pick = (list, score, min) => list.map(s => ({ id: s.id, v: score(s) })).filter(x => x.v > min).sort((a, b) => b.v - a.v || a.id - b.id).slice(0, N.candidates_per_kind).map(x => x.id);
  const candidates = {
    mine: pick(coldor, s => steel(s.id), 0),
    timber: pick(coldor.filter(s => s.id !== pick(coldor, t => steel(t.id), 0)[0]), forest, N.timber_forest_share),
    road: coldor.map(s => ({ id: s.id, v: riverDist(s) })).sort((a, b) => a.v - b.v || a.id - b.id).slice(0, N.candidates_per_kind).map(x => x.id),
  };
  // The map lane's record (tools/politics/realm_contiguity.mjs --record, rewritten after every map write) replaces the
  // derivation wherever it has rows: banks, south-bank crossings with their dams, and Coldor's hold candidates.
  const rec = readRecord(zin);
  if (rec) {
    const SEC = { west: 'w', middle: 'm', east: 'e' };
    const bankOf = list => (list ?? []).filter(s => s.owner).map(s => ({ id: s.id, sector: SEC[s.sector], owner: s.owner, province: s.bankProvinces?.[0] ?? nearest.get(s.id)?.province ?? map.byId.get(s.id)?.provinces[0] }));
    if (rec.southBank?.length) banks.south = bankOf(rec.southBank);
    if (rec.northBank?.length) banks.north = bankOf(rec.northBank);
    const southCross = (rec.crossings ?? []).filter(c => c.bank === 'south' && banks.south.some(b => b.id === c.id));
    if (southCross.length) {
      crossings.length = 0;
      // a dam the record marks on a crossing's north end belongs to the south end nearest it along the river
      const dams = new Set((rec.crossings ?? []).filter(c => c.dam).map(d => southCross.reduce((best, c) => (Math.abs(c.x - d.x) < Math.abs(best.x - d.x) ? c : best), southCross[0]).id));
      for (const c of southCross) crossings.push({ id: c.id, sector: SEC[c.sector], dam: dams.has(c.id), province: banks.south.find(b => b.id === c.id).province });
    }
    for (const k of ['mine', 'timber', 'road']) if (rec.holds?.[k]?.length) candidates[k] = rec.holds[k].map(h => h.id);
  }
  const out = { banks, crossings, candidates, source: rec ? 'record' : 'derived', ...overrides };
  for (const k of KINDS.map(k => k.key)) if (!out.candidates[k]?.length) throw new Error(`${MOD}: Coldor (${coldorTag}) has no candidate state for a ${k}-hold on the map in the mod`);
  return out;
}
/** The map lane's Long Ice record, when the map in the mod has one (null before the first map write that records it). */
export const LONG_ICE_RECORD = 'tools/politics/data/long_ice_sites.json';
function readRecord(zin) {
  try { return JSON.parse(readFileSync(path.join(zin, LONG_ICE_RECORD), 'utf8')); } catch { return null; }
}
let stateFiles;
function stateFile(zin, id) {
  if (!stateFiles) { stateFiles = new Map(); for (const f of readdirSyncSafe(path.join(zin, 'history/states'))) { const m = /^(\d+)-/.exec(f); if (m) stateFiles.set(Number(m[1]), f); } }
  return stateFiles.get(id) ?? `${id}.txt`;
}
function readdirSyncSafe(dir) { try { return readdirSync(dir); } catch { return []; } }
import { readdirSync } from 'node:fs';
import { withSoldiers } from '../lib/manpower.mjs';
import { FORM_KEYS } from './ideologies.mjs';
const centroids = new Map();
/** A state's mean pixel, from a coarse scan of the provinces bitmap (cached). */
function centroid(map, s) {
  if (centroids.has(s.id)) return centroids.get(s.id);
  let sx = 0, sy = 0, n = 0;
  const own = new Set(s.provinces);
  for (let y = 0; y < 2560; y += 8) for (let x = 0; x < 5120; x += 8) { if (own.has(map.provinceAt(x, y))) { sx += x; sy += y; n++; } }
  const c = n ? { x: sx / n, y: sy / n } : { x: 0, y: 0 };
  centroids.set(s.id, c); return c;
}

// ------------------------------------------------------------------------------------------------ the builder
export async function buildMechLongIce(staged, ctx) {
  const data = ctx.data ?? await loadLongIceData();
  const cold = ctx.coldData ?? await loadColdData();
  // soldiers scale with the company (lib/manpower.mjs); the Given are people sent, freed and settled, a share of the population, and stay plain
  const SOLDIER_KEYS = new Set(['stir_answer_men', 'rising_break_men', 'free_holds_manpower', 'companies_men', 'held_manpower', 'open_raid_men', 'man_forts_men', 'watch_men', 'raid_men', 'raid_lost_men', 'sing_manpower', 'sally_men', 'stand_men', 'call_men', 'mercy_men']);
  const N = withSoldiers(data.numbers, k => SOLDIER_KEYS.has(k)), S = cold.seasons;
  const AI = Object.fromEntries(Object.entries(data.ai).map(([k, v]) => [k, ['companies', 'man_forts', 'watch', 'raid'].includes(k) ? withSoldiers(v, x => x === 'reserve') : v]));
  const found = resolveCountries(ctx.countries, Object.values(data.roster));
  const tag = key => found.get(data.roster[key]).tag;
  const COL = tag('coldor'), YEI = tag('yeti');
  const G = ctx.geography ?? longIceGeography(N, COL, { map: ctx.map, overrides: data.overrides });
  const textTags = new Map([...found].map(([n, c]) => [n, c.tag]));
  for (const k of KINDS.map(k => k.key)) if (!G.candidates?.[k]?.length) throw new Error(`${MOD}: no candidate state for a ${k}-hold`);
  const T = new Texts(Object.fromEntries(Object.entries(data.text).map(([k, v]) => [k, resolveText(v, { tags: textTags, numbers: N })])));
  const pictures = await knownPictures(), icons = await knownIcons();
  const files = new Map();
  const put = (rel, text) => files.set(rel, text.endsWith('\n') ? text : text + '\n');
  const defs = { effects: [], triggers: [], events: [], decisions: [], categories: [], ideas: [], opinions: [], dynamicModifiers: [] };
  const below = v => num(v + 0.01), above = v => num(v - 0.01);
  const orOf = lines => `OR = {\n${lines.join('\n').split('\n').map(l => `  ${l}`).join('\n')}\n}`;
  const tip = (key, body) => `custom_trigger_tooltip = {\n  tooltip = ${T.use(key)}\n${body.split('\n').map(l => `  ${l}`).join('\n')}\n}`;
  const etip = key => `custom_effect_tooltip = ${T.use(key)}`;
  const southOf = s => G.banks.south.filter(b => b.sector === s), northOf = s => G.banks.north.filter(b => b.sector === s), crossOf = s => G.crossings.filter(c => c.sector === s);
  const northOwners = [...new Set(G.banks.north.map(b => b.owner))].sort();
  const southOwners = [...new Set(G.banks.south.map(b => b.owner))].sort();

  // ---------------------------------------------------------------------------------------------- triggers
  const trig = [];
  const T_ = (id, body, note) => { defs.triggers.push(id); trig.push(`${note ? `# ${note}\n` : ''}${id} = {\n${ind(1, fmt(body))}\n}`); };
  T_('zin_long_ice_holder', 'any_owned_state = { has_state_flag = zin_long_ice_south }', 'Country: holds a state on the south bank of the Long Ice (its own states only).');
  T_('zin_long_ice_north_realm', 'any_owned_state = { has_state_flag = zin_long_ice_north }', 'Country: holds a state on the north bank.');
  T_('zin_long_ice_oath_clan_eligible', `has_country_flag = zin_people_men\nzin_long_ice_north_realm = yes\nNOT = { original_tag = ${COL} }\nNOT = { has_country_flag = zin_long_ice_oath }`, 'Country: a north-bank realm of men with no Bank Oath.');
  // A bunker is a province building, so free_building_slots needs the province (triggers documentation; vanilla austria.txt):
  // each crossing names its bank province, the one the fort decisions build in.
  T_('zin_long_ice_bank_has_fort_room', orOf(G.crossings.map(c => `AND = {
  state = ${c.id}
  free_building_slots = { building = bunker size > 0 province = ${c.province} }
}`)), 'State: a crossing whose bank province has room for another fort level.');
  T_('zin_long_ice_frozen_any', orOf(SECTORS.map(s => `has_global_flag = zin_long_ice_frozen_${s}`)), 'Any stretch of the Long Ice is frozen.');
  T_('zin_long_ice_deep', 'zin_long_ice_frozen_any = yes\nNOT = { has_global_flag = zin_long_ice_first_ice }\nNOT = { has_global_flag = zin_long_ice_rotten }', 'The Deep Ice: frozen, past the First Ice, before the Rotten Ice.');
  T_('zin_long_ice_is_runner', `NOT = { has_global_flag = zin_long_ice_month_ran }
OR = {
  original_tag = ${COL}
  AND = {
    NOT = { country_exists = ${COL} }
    zin_cold_is_cold = yes
    NOT = {
      any_other_country = {
        zin_cold_is_cold = yes
        check_variable = { num_owned_states > PREV.num_owned_states }
      }
    }
  }
}`, 'The monthly anchor of the holds and the river: Coldor, or the Cold Lands country with the most states.');
  T_('zin_holds_may_send', `has_country_flag = zin_people_men\nNOT = { original_tag = ${COL} }\nOR = {\n  NOT = { has_country_flag = zin_region_cold_lands }\n  zin_long_ice_holder = yes\n}`,
    'Country: a realm of men south of the Long Ice (K115: every realm of men south of the river sends its lawbreakers north).');
  T_('zin_holds_by_bridge', 'OR = {\n  has_country_flag = zin_region_west_lands\n  zin_long_ice_holder = yes\n}', 'Country: sends over the bridges (the West Lands and the south bank); others send by sea to Alorio at a higher cost.');
  T_('zin_holds_has_hold_room', `check_variable = { zin_holds_count < ${below(N.hold_cap - 1)} }`, 'Coldor: fewer holds than the cap.');
  for (const k of KINDS) T_(`zin_holds_candidate_${k.key}`, `OR = {\n${G.candidates[k.key].map(id => `  state = ${id}`).join('\n')}\n}\nNOT = { has_state_flag = zin_holds_hold }\nis_owned_by = ${COL}`, `State: a free ${k.key}-hold candidate of Coldor (builder-resolved from the map).`);
  put(`common/scripted_triggers/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}\n\n${trig.join('\n\n')}`);

  // ---------------------------------------------------------------------------------------------- effects
  const eff = [];
  const E_ = (id, body, note) => { defs.effects.push(id); eff.push(`${note ? `# ${note}\n` : ''}${id} = {\n${ind(1, fmt(body))}\n}`); };
  const winterPick = (name, values) => `set_temp_variable = { ${name} = ${num(values[0])} }
if = {
  limit = { check_variable = { global.zin_cold_winter > 0.99 } }
  set_temp_variable = { ${name} = ${num(values[1])} }
}
if = {
  limit = { check_variable = { global.zin_cold_winter > 1.99 } }
  set_temp_variable = { ${name} = ${num(values[2])} }
}`;

  // the holds
  E_('zin_holds_add_given', `add_to_variable = { zin_holds_given = zin_arg_value }
clamp_variable = { var = zin_holds_given min = 0 max = ${N.given_max} }
zin_holds_refresh = yes`, 'Scope Coldor. zin_arg_value: Given in thousands (negative for deaths or releases the caller counts itself).');
  E_('zin_holds_add_guard', `add_to_variable = { zin_holds_companies = zin_arg_value }
clamp_variable = { var = zin_holds_companies min = 0 max = ${N.companies_max} }
zin_holds_refresh = yes`, 'Scope Coldor. zin_arg_value: tally-guard companies (a company keeps a thousand men under guard).');
  E_('zin_holds_add_temper', `add_to_variable = { zin_holds_temper = zin_arg_value }
if = {
  limit = { check_variable = { zin_holds_temper < zin_holds_temper_floor } }
  set_variable = { zin_holds_temper = zin_holds_temper_floor }
}
clamp_variable = { var = zin_holds_temper min = 0 max = 100 }`, 'Scope Coldor. zin_arg_value: the Given\'s anger; never below the floor that examples raise.');
  E_('zin_holds_release', `set_temp_variable = { zin_holds_t_free = zin_arg_value }
if = {
  limit = { check_variable = { zin_holds_t_free > zin_holds_given } }
  set_temp_variable = { zin_holds_t_free = zin_holds_given }
}
subtract_from_variable = { zin_holds_given = zin_holds_t_free }
add_to_variable = { zin_holds_freed_year = zin_holds_t_free }
zin_holds_settle = yes
zin_holds_refresh = yes`, 'Scope Coldor. zin_arg_value thousands of the Given walk out with a full tally: the right of the fire (K115: the freed stay in the north).');
  E_('zin_holds_settle', `set_temp_variable = { zin_holds_t_men = zin_holds_t_free }
multiply_temp_variable = { zin_holds_t_men = ${num(N.settle_men_per_k)} }
add_manpower = zin_holds_t_men
if = {
  limit = { has_country_flag = zin_holds_free_men }
  add_manpower = zin_holds_t_men
}
random_scope_in_array = {
  array = global.zin_holds_states
  limit = { is_owned_by = ${COL} }
  set_temp_variable = { zin_holds_t_pop = zin_holds_t_free }
  multiply_temp_variable = { zin_holds_t_pop = ${num(N.settle_pop_per_k)} }
  add_manpower = zin_holds_t_pop
}`, 'Scope Coldor. zin_holds_t_free thousands freed: manpower for the crown and people for a hold state (state-scope add_manpower adds to its population).');
  E_('zin_holds_refresh', `set_variable = { zin_holds_count = 0 }
for_each_scope_loop = {
  array = global.zin_holds_states
  if = {
    limit = {
      is_owned_by = ${COL}
      NOT = { has_state_flag = zin_holds_burned }
    }
    ${COL} = { add_to_variable = { zin_holds_count = 1 } }
  }
}
set_variable = { zin_holds_share = zin_holds_given }
if = {
  limit = { check_variable = { zin_holds_count > 0.99 } }
  divide_variable = { zin_holds_share = zin_holds_count }
}
set_variable = { zin_holds_guard = zin_holds_companies }
multiply_variable = { zin_holds_guard = 10 }
add_to_variable = { zin_holds_guard = zin_holds_forts }
if = {
  limit = { check_variable = { zin_holds_given > 0.99 } }
  divide_variable = { zin_holds_guard = zin_holds_given }
}
set_variable = { zin_holds_timber = 0 }
set_variable = { zin_holds_road = 0 }
for_each_scope_loop = {
  array = global.zin_holds_states
  set_variable = { zin_holds_labour = 0 }
  if = {
    limit = {
      is_owned_by = ${COL}
      NOT = { has_state_flag = zin_holds_burned }
    }
    set_variable = { zin_holds_labour = ${COL}.zin_holds_share }
    if = {
      limit = { has_state_flag = zin_holds_treated }
      multiply_variable = { zin_holds_labour = 0.5 }
    }
    if = {
      limit = { has_state_flag = zin_holds_timber }
      ${COL} = { add_to_variable = { zin_holds_timber = PREV.zin_holds_labour } }
    }
    if = {
      limit = { has_state_flag = zin_holds_road }
      ${COL} = { add_to_variable = { zin_holds_road = PREV.zin_holds_labour } }
    }
  }
  set_variable = { zin_holds_ore = zin_holds_labour }
  multiply_variable = { zin_holds_ore = ${num(N.mine_per_k)} }
  if = {
    limit = { NOT = { has_state_flag = zin_holds_mine } }
    set_variable = { zin_holds_ore = 0 }
  }
  clamp_variable = { var = zin_holds_ore min = 0 max = ${num(N.mine_cap)} }
  force_update_dynamic_modifier = yes
}
set_variable = { zin_holds_dock = zin_holds_timber }
multiply_variable = { zin_holds_dock = ${num(N.dock_per_k)} }
clamp_variable = { var = zin_holds_dock min = 0 max = ${num(N.dock_cap)} }
set_variable = { zin_holds_cg = zin_holds_given }
multiply_variable = { zin_holds_cg = -${num(N.cg_per_k)} }
clamp_variable = { var = zin_holds_cg min = -${num(N.cg_cap)} max = 0 }
set_variable = { zin_holds_stab = ${num(N.temper_quiet)} }
subtract_from_variable = { zin_holds_stab = zin_holds_temper }
divide_variable = { zin_holds_stab = ${num(N.temper_stab_divisor)} }
clamp_variable = { var = zin_holds_stab min = -${num(N.temper_stab_cap)} max = 0 }
set_variable = { zin_holds_pp = 0 }
if = {
  limit = { has_country_flag = zin_holds_labour_trade }
  set_variable = { zin_holds_pp = zin_holds_given }
  multiply_variable = { zin_holds_pp = ${num(N.market_pp_per_k)} }
  clamp_variable = { var = zin_holds_pp min = 0 max = ${num(N.market_pp_cap)} }
}
if = {
  limit = { has_country_flag = zin_holds_free_men }
  multiply_variable = { zin_holds_dock = 0.5 }
  set_variable = { zin_holds_cg = 0 }
}
force_update_dynamic_modifier = yes`, 'Scope Coldor. Recounts the holds, shares the Given out, and sets the values of zin_holds_mod and of every hold state\'s zin_holds_mine_mod.');
  E_('zin_holds_raise', `if = {
  limit = { zin_holds_has_hold_room = yes }
${KINDS.map((k, i) => `  ${i ? 'else_if' : 'if'} = {
    limit = { check_variable = { zin_arg_kind = ${k.code} } }
    random_owned_state = {
      limit = { zin_holds_candidate_${k.key} = yes }
      prioritize = { ${G.candidates[k.key].join(' ')} }
      set_state_flag = zin_holds_hold
      set_state_flag = zin_holds_${k.key}
      add_to_array = { global.zin_holds_states = THIS }
      add_dynamic_modifier = { modifier = zin_holds_mine_mod }
      save_event_target_as = zin_holds_new_hold
    }
  }`).join('\n')}
  zin_holds_refresh = yes
}`, 'Scope Coldor. zin_arg_kind: 1 mine, 2 timber, 3 road. Raises a hold in the best free candidate state of that kind.');
  E_('zin_holds_raise_free', 'zin_holds_raise = yes', 'Scope Coldor. The focus call of zin_holds_raise (zin_arg_kind).');
  E_('zin_holds_receive', `set_temp_variable = { zin_arg_value = zin_holds_t_sent }
zin_holds_add_given = yes
add_to_variable = { zin_holds_sent_year = zin_holds_t_sent }
if = {
  limit = { NOT = { has_idea = zin_holds_southern_grain } }
  add_timed_idea = { idea = zin_holds_southern_grain days = ${N.grain_days} }
}
else = {
  modify_timed_idea = { idea = zin_holds_southern_grain days = ${N.grain_refresh_days} }
}`, 'Scope Coldor. zin_holds_t_sent thousands arrive over the Last Bridge; the bread-price fills the granaries (K115, the Exile Compact).');
  E_('zin_holds_send', `set_temp_variable = { zin_holds_t_sent = max_manpower_k }
multiply_temp_variable = { zin_holds_t_sent = zin_arg_share }
clamp_temp_variable = { var = zin_holds_t_sent min = ${num(N.send_min_k)} max = ${num(N.send_max_k)} }
set_temp_variable = { zin_holds_t_men = zin_holds_t_sent }
multiply_temp_variable = { zin_holds_t_men = -1000 }
add_manpower = zin_holds_t_men
add_to_variable = { zin_holds_sent_k = zin_holds_t_sent }
if = {
  limit = { NOT = { is_in_array = { global.zin_holds_senders = THIS } } }
  add_to_array = { global.zin_holds_senders = THIS }
}
if = {
  limit = { country_exists = ${COL} }
  ${COL} = {
    zin_holds_receive = yes
    add_opinion_modifier = { target = PREV modifier = zin_holds_compact_kin }
  }
}`, 'Scope: the sending realm. zin_arg_share of its maximum manpower (in thousands, clamped) is sentenced north and lost to its levies.');
  E_('zin_holds_offer_compacts', `every_country = {
  limit = {
    zin_holds_may_send = yes
    NOT = { has_country_flag = zin_holds_compact }
    NOT = { has_war_with = ${COL} }
  }
  country_event = { id = zin_holds.7 }
}
add_to_variable = { zin_holds_bread = ${num(N.compact_bread)} }`, 'Scope Coldor (focus Compact with the South): the Exile Compact offered to every realm of men south of the river that lacks it; the bread-price raised.');
  E_('zin_holds_monthly', `set_temp_variable = { zin_holds_t_frozen = 0 }
if = {
  limit = { zin_long_ice_frozen_any = yes }
  set_temp_variable = { zin_holds_t_frozen = 1 }
}
# deaths: a share of the Given, raised by the winter and the way, lowered by open granaries; the road-holds kill more
set_temp_variable = { zin_holds_t_rate = ${num(N.death_rate)} }
if = {
  limit = { has_global_flag = zin_cold_winter_season }
${ind(1, winterPick('zin_holds_t_w', N.death_winter))}
  multiply_temp_variable = { zin_holds_t_rate = zin_holds_t_w }
}
if = {
  limit = { has_country_flag = zin_holds_way_iron }
  multiply_temp_variable = { zin_holds_t_rate = ${num(N.death_iron)} }
}
if = {
  limit = { has_country_flag = zin_holds_way_fire }
  multiply_temp_variable = { zin_holds_t_rate = ${num(N.death_fire)} }
}
if = {
  limit = { has_country_flag = zin_holds_granaries_open }
  multiply_temp_variable = { zin_holds_t_rate = ${num(N.death_granaries)} }
}
set_temp_variable = { zin_holds_t_dead = zin_holds_given }
multiply_temp_variable = { zin_holds_t_dead = zin_holds_t_rate }
set_temp_variable = { zin_holds_t_roaddead = zin_holds_road }
multiply_temp_variable = { zin_holds_t_roaddead = zin_holds_t_rate }
multiply_temp_variable = { zin_holds_t_roaddead = ${num(N.death_road_extra)} }
add_to_temp_variable = { zin_holds_t_dead = zin_holds_t_roaddead }
subtract_from_variable = { zin_holds_given = zin_holds_t_dead }
add_to_variable = { zin_holds_dead_year = zin_holds_t_dead }
# escapes: anger over guard, three times as many while the river is frozen
set_temp_variable = { zin_holds_t_g = zin_holds_guard }
clamp_temp_variable = { var = zin_holds_t_g min = ${num(N.guard_floor)} max = 10 }
set_temp_variable = { zin_holds_t_run = zin_holds_given }
multiply_temp_variable = { zin_holds_t_run = ${num(N.escape_rate)} }
multiply_temp_variable = { zin_holds_t_run = zin_holds_temper }
divide_temp_variable = { zin_holds_t_run = ${num(N.escape_temper_ref)} }
divide_temp_variable = { zin_holds_t_run = zin_holds_t_g }
if = {
  limit = { check_variable = { zin_holds_t_frozen > 0.5 } }
  multiply_temp_variable = { zin_holds_t_run = ${num(N.escape_frozen)} }
  if = {
    limit = { has_country_flag = zin_holds_north_watch }
    multiply_temp_variable = { zin_holds_t_run = ${num(N.escape_watch)} }
  }
}
if = {
  limit = { has_country_flag = zin_holds_bounties }
  multiply_temp_variable = { zin_holds_t_run = ${num(N.escape_bounty)} }
}
subtract_from_variable = { zin_holds_given = zin_holds_t_run }
add_to_variable = { zin_holds_run_year = zin_holds_t_run }
if = {
  limit = { check_variable = { zin_holds_t_frozen > 0.5 } }
  add_to_variable = { global.zin_long_ice_runners = zin_holds_t_run }
}
# releases: the tallies that are full
set_temp_variable = { zin_holds_t_free = zin_holds_given }
multiply_temp_variable = { zin_holds_t_free = ${num(N.release_rate)} }
if = {
  limit = { has_country_flag = zin_holds_way_fire }
  multiply_temp_variable = { zin_holds_t_free = ${num(N.release_fire)} }
}
if = {
  limit = { has_country_flag = zin_holds_way_iron }
  multiply_temp_variable = { zin_holds_t_free = ${num(N.release_iron)} }
}
if = {
  limit = { has_country_flag = zin_holds_free_men }
  multiply_temp_variable = { zin_holds_t_free = ${num(N.release_free_men)} }
}
subtract_from_variable = { zin_holds_given = zin_holds_t_free }
add_to_variable = { zin_holds_freed_year = zin_holds_t_free }
zin_holds_settle = yes
# Coldor's own courts and the clans' outlaws
add_to_variable = { zin_holds_given = ${num(N.own_inflow)} }
clamp_variable = { var = zin_holds_given min = 0 max = ${N.given_max} }
# temper
set_temp_variable = { zin_holds_t_temper = ${num(N.temper_calm)} }
set_temp_variable = { zin_holds_t_x = zin_holds_t_dead }
multiply_temp_variable = { zin_holds_t_x = ${num(N.temper_per_dead_k)} }
add_to_temp_variable = { zin_holds_t_temper = zin_holds_t_x }
if = {
  limit = { has_global_flag = zin_cold_winter_season }
${ind(1, winterPick('zin_holds_t_w', N.temper_winter))}
  add_to_temp_variable = { zin_holds_t_temper = zin_holds_t_w }
}
if = {
  limit = { has_country_flag = zin_holds_way_iron }
  add_to_temp_variable = { zin_holds_t_temper = ${num(N.temper_iron)} }
}
if = {
  limit = { has_country_flag = zin_holds_way_fire }
  add_to_temp_variable = { zin_holds_t_temper = ${num(N.temper_fire)} }
}
if = {
  limit = { NOT = { has_idea = zin_holds_southern_grain } }
  add_to_temp_variable = { zin_holds_t_temper = ${num(N.temper_no_grain)} }
}
if = {
  limit = { has_country_flag = zin_holds_granaries_open }
  add_to_temp_variable = { zin_holds_t_temper = ${num(N.temper_granaries)} }
}
set_temp_variable = { zin_holds_t_x = zin_holds_dissent }
multiply_temp_variable = { zin_holds_t_x = ${num(N.temper_per_dissent_k)} }
add_to_temp_variable = { zin_holds_t_temper = zin_holds_t_x }
multiply_variable = { zin_holds_dissent = ${num(N.dissent_decay)} }
set_temp_variable = { zin_arg_value = zin_holds_t_temper }
zin_holds_add_temper = yes
# the road-holds build the road
if = {
  limit = { check_variable = { zin_holds_road > 0.01 } }
  add_to_variable = { zin_holds_road_progress = zin_holds_road }
  if = {
    limit = { check_variable = { zin_holds_road_progress > ${above(N.road_step)} } }
    subtract_from_variable = { zin_holds_road_progress = ${N.road_step} }
    random_owned_state = {
      limit = {
        OR = {
${G.candidates.road.map(id => `          state = ${id}`).join('\n')}
        }
        free_building_slots = { building = infrastructure size > 0 }
      }
      prioritize = { ${G.candidates.road.join(' ')} }
      add_building_construction = { type = infrastructure level = 1 instant_build = yes }
      ${COL} = { add_to_variable = { zin_holds_road_built = 1 } }
    }
  }
}
zin_holds_refresh = yes
zin_holds_unrest = yes`, 'Scope Coldor, from the runner each month (section 10.3): deaths, escapes (into the runners pool while the river is frozen), releases, inflow, temper, the road.');
  E_('zin_holds_unrest', `if = {
  limit = {
    check_variable = { zin_holds_temper > ${above(N.stir_temper)} }
    NOT = { has_country_flag = zin_holds_stirred }
  }
  set_country_flag = { flag = zin_holds_stirred days = ${N.stir_cooldown} }
  country_event = { id = zin_holds.3 }
}
if = {
  limit = {
    check_variable = { zin_holds_temper > ${above(N.rising_temper)} }
    check_variable = { zin_holds_guard < ${below(N.rising_guard)} }
    NOT = { has_country_flag = zin_holds_rising_cooldown }
  }
  set_temp_variable = { zin_holds_t_chance = zin_holds_temper }
  subtract_from_temp_variable = { zin_holds_t_chance = ${N.rising_temper} }
  multiply_temp_variable = { zin_holds_t_chance = ${num(N.rising_chance_per_temper)} }
  set_temp_variable = { zin_holds_t_roll = random }
  multiply_temp_variable = { zin_holds_t_roll = 100 }
  if = {
    limit = { check_variable = { zin_holds_t_roll < zin_holds_t_chance } }
    set_country_flag = { flag = zin_holds_rising_cooldown days = ${N.rising_cooldown} }
    random_scope_in_array = {
      array = global.zin_holds_states
      limit = {
        is_owned_by = ${COL}
        NOT = { has_state_flag = zin_holds_burned }
      }
      save_event_target_as = zin_holds_rising_hold
    }
    if = {
      limit = { has_event_target = zin_holds_rising_hold }
      country_event = { id = zin_holds.4 }
    }
  }
}`, 'Scope Coldor. The holds stir above one anger and rise above another when the guard is thin; the chance grows with the anger.');
  const rightsStates = [...new Set([...G.candidates.mine, ...G.candidates.timber, ...G.candidates.road])];
  const isMine = id => G.candidates.mine.includes(id);
  E_('zin_holds_free_holds', `if = {
  limit = { has_event_target = zin_holds_rising_hold }
  set_global_flag = zin_holds_free_holds_risen
  create_dynamic_country = {
    original_tag = ${COL}
    set_cosmetic_tag = zin_cosmetic_free_holds
    set_politics = { ruling_party = wild elections_allowed = no }
    set_popularities = { wild = 70 council = 20 crown = 5 shadow = 5 }
    transfer_state = event_target:zin_holds_rising_hold
    set_capital = { state = event_target:zin_holds_rising_hold }
    set_variable = { global.zin_holds_free_holds = THIS }
    add_manpower = ${N.free_holds_manpower}
    add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${N.free_holds_equipment} }
    declare_war_on = { target = ${COL} type = annex_everything }
  }
  event_target:zin_holds_rising_hold = { clr_state_flag = zin_holds_hold }
${rightsStates.map(id => `if = {
  limit = {
    event_target:zin_holds_rising_hold = { state = ${id} }
    ${id} = { has_state_flag = zin_holds_rights }
  }
  ${id} = {
    var:zin_holds_rights_holder = {
      remove_resource_rights = ${id}
      subtract_from_variable = { zin_holds_rights_held = 1 }
    }
    clr_state_flag = zin_holds_rights
  }
}`).join('\n')}
  news_event = { id = zin_holds.8 }
}`, 'Scope Coldor. The rare variant (K115 answer 7): the risen hold becomes the Free Holds, a realm of the Given at war with Coldor. Never on the historical path (the option that calls it is closed there).');
  // The iron share (owner, 9 November 2026: "the southern realms should then get a share of the iron in coldor, so they claim
  // the iron to them, so the resources go them, among other resources"). A sending realm earns the rights to one hold state for
  // every rights_step_k thousand it has given to the ice; mine-holds go first (iron only), then the other holds (every resource).
  // Every hold state is one of the builder's candidates, so giving and taking back the rights is written out state by state.
  const grantOne = id => `if = {
  limit = {
    ${id} = {
      has_state_flag = zin_holds_hold
      is_owned_by = ${COL}
      NOT = { has_state_flag = zin_holds_rights }
      ${isMine(id) ? 'has_state_flag = zin_holds_mine' : 'NOT = { has_state_flag = zin_holds_mine }'}
    }
  }
  set_temp_variable = { zin_holds_t_best = 0 }
  clear_variable = global.zin_holds_best
  for_each_scope_loop = {
    array = global.zin_holds_senders
    if = {
      limit = {
        has_country_flag = zin_holds_compact
        NOT = { has_war_with = ${COL} }
      }
      set_temp_variable = { zin_holds_t_due = zin_holds_rights_held }
      add_to_temp_variable = { zin_holds_t_due = 1 }
      multiply_temp_variable = { zin_holds_t_due = ${num(N.rights_step_k)} }
      set_temp_variable = { zin_holds_t_claim = zin_holds_sent_k }
      subtract_from_temp_variable = { zin_holds_t_claim = zin_holds_t_due }
      if = {
        limit = {
          check_variable = { zin_holds_t_claim > -0.01 }
          check_variable = { zin_holds_t_claim > zin_holds_t_best }
        }
        set_temp_variable = { zin_holds_t_best = zin_holds_t_claim }
        set_variable = { global.zin_holds_best = THIS }
      }
    }
  }
  if = {
    limit = { has_variable = global.zin_holds_best }
    var:global.zin_holds_best = {
      ${id} = { save_event_target_as = zin_holds_rights_state }
      ${COL} = {
        give_resource_rights = { receiver = PREV state = ${id}${isMine(id) ? ' resources = { steel }' : ''} }
      }
      add_to_variable = { zin_holds_rights_held = 1 }
      set_country_flag = zin_holds_rights
      country_event = { id = zin_holds.10 }
    }
    ${id} = {
      set_state_flag = zin_holds_rights
      set_variable = { zin_holds_rights_holder = global.zin_holds_best }
    }
  }
}`;
  E_('zin_holds_assign_rights', `if = {
  limit = { NOT = { has_country_flag = zin_holds_share_ended } }
${ind(1, [...rightsStates.filter(isMine), ...rightsStates.filter(id => !isMine(id))].map(grantOne).join('\n'))}
}`, 'Scope Coldor (startup and every Thaw). Each hold state without a holder goes to the Compact realm with the largest unclaimed share: one hold state for every rights_step_k thousand given to the ice, mine-holds first (iron only), then the others (every resource).');
  E_('zin_holds_end_rights', rightsStates.map(id => `if = {
  limit = { ${id} = { has_state_flag = zin_holds_rights } }
  ${id} = {
    var:zin_holds_rights_holder = {
      remove_resource_rights = ${id}
      subtract_from_variable = { zin_holds_rights_held = 1 }
      add_opinion_modifier = { target = ${COL} modifier = zin_holds_share_taken }
    }
    clr_state_flag = zin_holds_rights
    clear_variable = zin_holds_rights_holder
  }
}`).join('\n'), 'Scope any. Every southern holder of a hold\'s rights gives them back (the hold burned, the Free Holds, the Right of the Fire ending the share).');
  E_('zin_holds_rights_income', `set_temp_variable = { zin_holds_t_x = 0 }
${rightsStates.map(id => `if = {\n  limit = { ${id} = { has_state_flag = zin_holds_rights } }\n  add_to_temp_variable = { zin_holds_t_x = ${num(N.share_sold_pp)} }\n}`).join('\n')}
add_political_power = zin_holds_t_x`, 'Scope Coldor (the Hold Market\'s sold share, every Thaw): political power for every hold whose rights a southern realm pays for.');
  E_('zin_holds_yearly', `if = {
  limit = {
    check_variable = { zin_holds_dead_year > ${above(N.buyers_dead)} }
    NOT = { has_country_flag = zin_holds_buyers_came }
  }
  set_country_flag = zin_holds_buyers_came
  country_event = { id = zin_holds.11 days = ${N.buyers_delay} }
}
zin_holds_assign_rights = yes
if = {
  limit = { has_country_flag = zin_holds_share_sold }
  zin_holds_rights_income = yes
}
country_event = { id = zin_holds.2 }`, 'Scope Coldor. At the Thaw, the report of the Long Dark\'s dead, run, freed and sent.');
  // The year's dead of the holds feed the Waking's count (the_waking.md section 2): cruelty, weighed double, and burned, so halved.
  E_('zin_holds_year_reset', `set_temp_variable = { zin_arg_value = zin_holds_dead_year }
multiply_temp_variable = { zin_arg_value = constant:zin_waking.weight_dishonour }
multiply_temp_variable = { zin_arg_value = constant:zin_waking.share_burned }
zin_waking_add_dead = yes
set_variable = { zin_holds_dead_year = 0 }
set_variable = { zin_holds_run_year = 0 }
set_variable = { zin_holds_freed_year = 0 }
set_variable = { zin_holds_sent_year = 0 }`, 'Scope Coldor. After the report, the year\'s tallies start again.');
  // What each realm of men has given to the ice since the first Compact (about 4A 1200): in proportion to its people (roster).
  const startSent = ctx.countries.filter(c => c.people === 'men' && c.tag !== COL && !c.addition && c.population > 0)
    .map(c => `${c.tag} = {
  if = {
    limit = { has_country_flag = zin_holds_compact }
    set_variable = { zin_holds_sent_k = ${num(Math.round(c.population * N.sent_start_per_person * 10) / 10)} }
  }
}`).join('\n');
  E_('zin_holds_startup', `set_variable = { zin_holds_given = ${N.given_start} }
set_variable = { zin_holds_temper = ${N.temper_start} }
set_variable = { zin_holds_temper_floor = 0 }
set_variable = { zin_holds_companies = ${N.companies_start} }
set_variable = { zin_holds_forts = 0 }
set_variable = { zin_holds_dissent = 0 }
set_variable = { zin_holds_bread = 0 }
set_variable = { zin_holds_road_progress = 0 }
set_variable = { zin_holds_road_built = 0 }
zin_holds_year_reset = yes
${KINDS.map(k => `set_temp_variable = { zin_arg_kind = ${k.code} }\nzin_holds_raise = yes`).join('\n')}
add_dynamic_modifier = { modifier = zin_holds_mod }
add_timed_idea = { idea = zin_holds_southern_grain days = ${N.grain_days} }
every_country = {
  limit = { zin_holds_may_send = yes }
  set_country_flag = zin_holds_compact
  set_variable = { zin_holds_sent_k = 0 }
  set_variable = { zin_holds_rights_held = 0 }
  add_to_array = { global.zin_holds_senders = THIS }
}
${startSent}
zin_holds_assign_rights = yes
zin_holds_refresh = yes`, 'Coldor on startup: the Given at the start, one hold of each kind, the bread-price of the last year, and the Exile Compact with every realm of men south of the river (K115 answers 1 and 2: since about 4A 1200).');

  // the river
  const sectorFlags = (s) => `has_global_flag = zin_long_ice_frozen_${s}`;
  const arraysStartup = [];
  for (const b of G.banks.south) arraysStartup.push(`${b.id} = {\n  set_state_flag = zin_long_ice_south\n  set_state_flag = zin_long_ice_sector_${b.sector}\n}\nadd_to_array = { global.zin_long_ice_south_${b.sector} = ${b.id} }`);
  for (const b of G.banks.north) arraysStartup.push(`${b.id} = {\n  set_state_flag = zin_long_ice_north\n  set_state_flag = zin_long_ice_sector_${b.sector}\n}\nadd_to_array = { global.zin_long_ice_north_${b.sector} = ${b.id} }`);
  for (const c of G.crossings) arraysStartup.push(`${c.id} = {\n  set_state_flag = zin_long_ice_crossing\n${c.dam ? '  set_state_flag = zin_long_ice_dam\n' : ''}  set_variable = { zin_long_ice_bank_province = ${c.province} }\n}\nadd_to_array = { global.zin_long_ice_crossings_${c.sector} = ${c.id} }`);
  E_('zin_long_ice_startup', `${arraysStartup.join('\n')}
set_variable = { global.zin_long_ice_runners = 0 }
${SECTORS.map(s => `set_variable = { global.zin_long_ice_hunger_${s} = 0 }`).join('\n')}
set_variable = { global.zin_long_ice_due_season = global.num_days }
add_to_variable = { global.zin_long_ice_due_season = ${dayOf(START_YEAR, ...S.mistfall) + N.season_after_mistfall} }
zin_long_ice_queue_season = yes`, `Startup (global): the bank, sector and crossing flags and arrays the builder resolved (${G.banks.south.length} south, ${G.banks.north.length} north, ${G.crossings.length} crossings), and the first season check a day after 1 Mistfall ${START_YEAR}.`);
  const queue = (key, id) => `set_variable = { global.zin_long_ice_delay = global.zin_long_ice_due_${key} }
subtract_from_variable = { global.zin_long_ice_delay = global.num_days }
clamp_variable = { var = global.zin_long_ice_delay min = 1 max = ${S.year_days} }
meta_effect = {
  text = {
    country_event = { id = ${id} days = [DAYS] }
  }
  DAYS = "[?global.zin_long_ice_delay|0]"
}`;
  E_('zin_long_ice_queue_season', queue('season', 'zin_long_ice.2'), 'Queues the season check on the runner for its due day (country_event takes no variable delay, so a meta effect writes it).');
  E_('zin_long_ice_queue_freeze', queue('freeze', 'zin_long_ice.3'));
  E_('zin_long_ice_queue_rot', queue('rot', 'zin_long_ice.5'));
  E_('zin_long_ice_queue_thaw', queue('thaw', 'zin_long_ice.6'));
  E_('zin_long_ice_season', `${winterPick('zin_long_ice_t_delay', N.freeze_delay)}
set_variable = { global.zin_long_ice_due_freeze = global.num_days }
add_to_variable = { global.zin_long_ice_due_freeze = zin_long_ice_t_delay }
set_variable = { global.zin_long_ice_due_thaw = global.num_days }
add_to_variable = { global.zin_long_ice_due_thaw = ${S.thaw_after - N.season_after_mistfall} }
set_variable = { global.zin_long_ice_due_rot = global.zin_long_ice_due_thaw }
subtract_from_variable = { global.zin_long_ice_due_rot = ${N.rot_days} }
${winterPick('zin_long_ice_t_hunger', N.hunger_winter)}
if = {
  limit = {
    country_exists = ${COL}
    ${COL} = { has_variable = zin_cold_yeti_pact }
  }
  set_temp_variable = { zin_long_ice_t_pact = ${COL}.zin_cold_yeti_pact }
  multiply_temp_variable = { zin_long_ice_t_pact = ${num(N.hunger_per_pact)} }
  subtract_from_temp_variable = { zin_long_ice_t_hunger = zin_long_ice_t_pact }
}
if = {
  limit = { has_global_flag = zin_long_ice_sung_home }
  subtract_from_temp_variable = { zin_long_ice_t_hunger = ${num(N.hunger_sung)} }
}
${SECTORS.map(s => `set_variable = { global.zin_long_ice_hunger_${s} = zin_long_ice_t_hunger }
if = {
  limit = { has_global_flag = zin_long_ice_punished_${s} }
  subtract_from_variable = { global.zin_long_ice_hunger_${s} = ${num(N.hunger_punished)} }
  clr_global_flag = zin_long_ice_punished_${s}
}
clamp_variable = { var = global.zin_long_ice_hunger_${s} min = 0 max = 20 }`).join('\n')}
clr_global_flag = zin_long_ice_sung_home
zin_long_ice_queue_freeze = yes
zin_long_ice_queue_rot = yes
zin_long_ice_queue_thaw = yes
add_to_variable = { global.zin_long_ice_due_season = ${S.year_days} }
zin_long_ice_queue_season = yes`, 'The season check a day after 1 Mistfall (the winter is rolled): the freeze waits longer in a mild winter, the Rotten Ice comes before the Thaw, and the Humless\' hunger is set by the winter, the yeti pact, the lost clans sung home and last winter\'s punitive raids.');
  E_('zin_long_ice_freeze', `set_global_flag = zin_long_ice_frozen_w
if = {
  limit = { check_variable = { global.zin_cold_winter > 0.99 } }
  set_global_flag = zin_long_ice_frozen_m
  set_global_flag = zin_long_ice_frozen_e
}
set_global_flag = { flag = zin_long_ice_first_ice days = ${N.first_ice_days} }
set_variable = { global.zin_long_ice_breaches = 0 }
every_country = {
  limit = {
    OR = {
      zin_long_ice_holder = yes
      zin_long_ice_north_realm = yes
    }
  }
  country_event = { id = zin_long_ice.10 }
}
country_event = { id = zin_long_ice.4 days = ${N.wave_first} random_days = ${N.wave_random} }`, 'The freeze: the west always, the middle and the east in a hard or bitter winter (the river freezes west first, where it is narrow). The First Ice opens and the first wave is queued.');
  // a wave: per frozen sector, a strength against the defence of one struck state
  const waveSector = s => `if = {
  limit = {
    ${sectorFlags(s)}
    NOT = { has_global_flag = zin_long_ice_dammed_${s} }
  }
${ind(1, winterPick('zin_long_ice_t_str', N.strength_winter))}
  add_to_temp_variable = { zin_long_ice_t_str = global.zin_long_ice_hunger_${s} }
  set_temp_variable = { zin_long_ice_t_run = global.zin_long_ice_runners }
  multiply_temp_variable = { zin_long_ice_t_run = ${num(N.runners_take)} }
  subtract_from_variable = { global.zin_long_ice_runners = zin_long_ice_t_run }
  set_temp_variable = { zin_long_ice_t_x = zin_long_ice_t_run }
  multiply_temp_variable = { zin_long_ice_t_x = ${num(N.strength_per_runner_k)} }
  add_to_temp_variable = { zin_long_ice_t_str = zin_long_ice_t_x }
  if = {
    limit = { check_variable = { global.zin_cold_winter > 1.99 } }
    add_to_temp_variable = { zin_long_ice_t_str = ${num(N.strength_trolls)} }
  }
  every_country = {
    limit = {
      has_country_flag = zin_long_ice_riding
      any_owned_state = {
        has_state_flag = zin_long_ice_north
        has_state_flag = zin_long_ice_sector_${s}
      }
    }
    add_to_temp_variable = { zin_long_ice_t_str = ${num(N.strength_riders)} }
  }
  set_temp_variable = { zin_long_ice_t_oath = 0 }
  every_country = {
    limit = {
      has_country_flag = zin_long_ice_oath
      any_owned_state = {
        has_state_flag = zin_long_ice_north
        has_state_flag = zin_long_ice_sector_${s}
      }
    }
    add_to_temp_variable = { zin_long_ice_t_oath = ${num(N.oath_strength)} }
  }
  subtract_from_temp_variable = { zin_long_ice_t_str = zin_long_ice_t_oath }
  if = {
    limit = { check_variable = { zin_long_ice_t_str < 0.01 } }
    if = {
      limit = { check_variable = { zin_long_ice_t_oath > 0.01 } }
      random_country = {
        limit = {
          has_country_flag = zin_long_ice_oath
          any_owned_state = {
            has_state_flag = zin_long_ice_north
            has_state_flag = zin_long_ice_sector_${s}
          }
        }
        country_event = { id = zin_long_ice.14 }
      }
    }
  }
  else = {
    set_temp_variable = { zin_long_ice_t_set = 0 }
    if = {
      limit = { has_global_flag = zin_long_ice_first_ice }
      random_scope_in_array = {
        array = global.zin_long_ice_crossings_${s}
        limit = { NOT = { has_state_flag = zin_long_ice_broken } }
        save_event_target_as = zin_long_ice_target
        set_temp_variable = { zin_long_ice_t_set = 1 }
      }
    }
    if = {
      limit = { check_variable = { zin_long_ice_t_set < 0.5 } }
      random_scope_in_array = {
        array = global.zin_long_ice_south_${s}
        save_event_target_as = zin_long_ice_target
        set_temp_variable = { zin_long_ice_t_set = 1 }
      }
    }
    if = {
      limit = { check_variable = { zin_long_ice_t_set > 0.5 } }
      set_variable = { global.zin_long_ice_strength = zin_long_ice_t_str }
      set_variable = { global.zin_long_ice_runners_wave = zin_long_ice_t_run }
      event_target:zin_long_ice_target = { zin_long_ice_strike = yes }
    }
  }
}`;
  E_('zin_long_ice_wave', `${SECTORS.map(waveSector).join('\n')}
if = {
  limit = {
    zin_long_ice_frozen_any = yes
    NOT = { has_global_flag = zin_long_ice_rotten }
  }
  if = {
    limit = { has_global_flag = zin_long_ice_first_ice }
    country_event = { id = zin_long_ice.4 days = ${N.wave_gap_first} random_days = ${N.wave_random} }
  }
  else = {
    country_event = { id = zin_long_ice.4 days = ${N.wave_gap} random_days = ${N.wave_random} }
  }
}`, 'A wave (the runner\'s hidden zin_long_ice.4): every frozen, undammed sector sends its crossers against one state, a crossing in the First Ice and any south-bank state after. Oath-clans fight first on their own bank.');
  E_('zin_long_ice_defence', `set_temp_variable = { zin_long_ice_t_def = 0 }
${[1, 2, 3, 4, 5].map(l => `if = {\n  limit = { bunker > ${l - 1} }\n  add_to_temp_variable = { zin_long_ice_t_def = ${num(N.defence_per_fort)} }\n}`).join('\n')}
if = {
  limit = { any_state_division = { always = yes } }
  add_to_temp_variable = { zin_long_ice_t_def = ${num(N.defence_garrison)} }
}
if = {
  limit = { owner = { has_country_flag = zin_long_ice_manned } }
  add_to_temp_variable = { zin_long_ice_t_def = ${num(N.defence_manned)} }
}
if = {
  limit = {
    has_state_flag = zin_long_ice_crossing
    owner = { has_idea = zin_long_ice_bridge_guard }
  }
  add_to_temp_variable = { zin_long_ice_t_def = ${num(N.defence_bridge_guard)} }
}
if = {
  limit = {
    has_state_flag = zin_long_ice_crossing
    has_global_flag = zin_long_ice_first_ice
    owner = { has_country_flag = zin_long_ice_double_watch }
  }
  add_to_temp_variable = { zin_long_ice_t_def = ${num(N.defence_double_watch)} }
}`, 'Scope: a south-bank state. Its defence: fort levels, a division standing in it, the owner\'s manned forts, and at a crossing the bridge guard and the doubled watch of the First Ice.');
  E_('zin_long_ice_strike', `zin_long_ice_defence = yes
set_variable = { global.zin_long_ice_defence = zin_long_ice_t_def }
if = {
  limit = { check_variable = { zin_long_ice_t_def > global.zin_long_ice_strength } }
  owner = {
    army_experience = ${num(N.held_xp)}
    add_manpower = -${N.held_manpower}
    add_to_variable = { zin_long_ice_held = 1 }
    if = {
      limit = { check_variable = { global.zin_long_ice_runners_wave > ${above(N.runners_caught_min)} } }
      country_event = { id = zin_long_ice.13 }
    }
  }
}
else = {
  set_temp_variable = { zin_long_ice_t_loss = global.zin_long_ice_strength }
  subtract_from_temp_variable = { zin_long_ice_t_loss = zin_long_ice_t_def }
  set_temp_variable = { zin_long_ice_t_pop = zin_long_ice_t_loss }
  multiply_temp_variable = { zin_long_ice_t_pop = -${num(N.breach_pop_per_point)} }
  add_manpower = zin_long_ice_t_pop
  set_state_flag = { flag = zin_long_ice_raided days = ${N.raided_days} }
  add_to_variable = { global.zin_long_ice_breaches = 1 }
  if = {
    limit = {
      has_global_flag = zin_long_ice_first_ice
      has_state_flag = zin_long_ice_crossing
    }
    damage_building = { type = infrastructure damage = ${num(N.bridge_damage)} }
    owner = {
      set_country_flag = { flag = zin_long_ice_was_struck days = ${N.struck_days} }
      add_to_variable = { zin_long_ice_breached = 1 }
      country_event = { id = zin_long_ice.12 }
    }
  }
  else = {
    damage_building = { type = infrastructure damage = ${num(N.breach_damage)} }
    owner = {
      set_country_flag = { flag = zin_long_ice_was_struck days = ${N.struck_days} }
      add_to_variable = { zin_long_ice_breached = 1 }
      set_temp_variable = { zin_long_ice_t_eq = zin_long_ice_t_loss }
      multiply_temp_variable = { zin_long_ice_t_eq = -${num(N.breach_equipment_per_point)} }
      add_equipment_to_stockpile = { type = zin_arms_equipment amount = zin_long_ice_t_eq }
      country_event = { id = zin_long_ice.11 }
    }
  }
  if = {
    limit = {
      check_variable = { global.zin_cold_winter > 1.99 }
      check_variable = { global.zin_long_ice_breaches > ${above(N.great_crossing_breaches)} }
      NOT = { has_global_flag = zin_long_ice_great_crossing }
    }
    set_global_flag = zin_long_ice_great_crossing
    news_event = { id = zin_long_ice.15 }
  }
}`, 'Scope: the struck south-bank state (event target zin_long_ice_target). Held: the owner\'s army learns and loses a few men, and caught runners come to its forts. Broken: people and equipment lost and roads damaged, a bridge struck in the First Ice.');
  E_('zin_long_ice_rot', `set_global_flag = zin_long_ice_rotten
every_country = {
  limit = {
    zin_long_ice_holder = yes
    check_variable = { zin_long_ice_breached > 0.99 }
  }
  country_event = { id = zin_long_ice.16 }
}`, 'The Rotten Ice: no more waves; a realm whose bank was broken this winter finds the last crossers trapped.');
  E_('zin_long_ice_thaw', `${SECTORS.map(s => `clr_global_flag = zin_long_ice_frozen_${s}\nclr_global_flag = zin_long_ice_dammed_${s}`).join('\n')}
clr_global_flag = zin_long_ice_first_ice
clr_global_flag = zin_long_ice_rotten
clr_global_flag = zin_long_ice_great_crossing
multiply_variable = { global.zin_long_ice_runners = ${num(N.runners_thaw_keep)} }
if = {
  limit = { country_exists = ${COL} }
  ${COL} = { zin_holds_yearly = yes }
}
every_country = {
  limit = { zin_long_ice_holder = yes }
  country_event = { id = zin_long_ice.17 }
}
every_country = {
  limit = { has_country_flag = zin_long_ice_oath }
  subtract_from_variable = { zin_long_ice_oath_winters = 1 }
  if = {
    limit = { check_variable = { zin_long_ice_oath_winters < 0.01 } }
    clr_country_flag = zin_long_ice_oath
  }
}
every_country = {
  limit = { has_country_flag = zin_long_ice_riding }
  clr_country_flag = zin_long_ice_riding
}
${SECTORS.map(s => `for_each_scope_loop = {
  array = global.zin_long_ice_crossings_${s}
  zin_long_ice_open_season_roll = yes
}`).join('\n')}`, 'The Thaw: every Long Ice flag cleared, the holders\' summaries, the Bank Oaths counted down, and the rare open-season raid rolled for each crossing (K113: guarded and rarely raided).');
  E_('zin_long_ice_open_season_roll', `set_temp_variable = { zin_long_ice_t_chance = ${num(N.open_raid_chance)} }
if = {
  limit = { owner = { has_idea = zin_long_ice_bridge_guard } }
  set_temp_variable = { zin_long_ice_t_chance = ${num(N.open_raid_chance_guarded)} }
}
if = {
  limit = { owner = { has_war = yes } NOT = { any_state_division = { always = yes } } }
  multiply_temp_variable = { zin_long_ice_t_chance = ${num(N.open_raid_stripped)} }
}
set_temp_variable = { zin_long_ice_t_roll = random }
multiply_temp_variable = { zin_long_ice_t_roll = 100 }
if = {
  limit = { check_variable = { zin_long_ice_t_roll < zin_long_ice_t_chance } }
  set_state_flag = { flag = zin_long_ice_open_raid days = ${N.open_raid_delay + N.open_raid_spread + 30} }
  owner = { country_event = { id = zin_long_ice.18 days = ${N.open_raid_delay} random_days = ${N.open_raid_spread} } }
}`, 'Scope: a crossing state at the Thaw. A small chance of a raid in the open season ahead, almost nil with the bridge guard kept, several times higher when its owner is at war and the crossing stands empty.');
  E_('zin_long_ice_monthly', `set_global_flag = { flag = zin_long_ice_month_ran days = 20 }
${['season', 'freeze', 'rot', 'thaw'].map(k => `if = {
  limit = {
    has_variable = global.zin_long_ice_due_${k}
    check_variable = { global.zin_long_ice_due_${k} > 0 }
  }
  set_temp_variable = { zin_long_ice_t_late = global.zin_long_ice_due_${k} }
  add_to_temp_variable = { zin_long_ice_t_late = ${S.catch_up_grace} }
  if = {
    limit = { check_variable = { global.num_days > zin_long_ice_t_late } }
    country_event = { id = zin_long_ice.${{ season: 2, freeze: 3, rot: 5, thaw: 6 }[k]} }
  }
}`).join('\n')}
if = {
  limit = { country_exists = ${COL} }
  ${COL} = { zin_holds_monthly = yes }
}`, 'The monthly runner (on Coldor or the anchor): lost season events fire late, and Coldor\'s holds move.');
  E_('zin_long_ice_lean_oath_clans', `every_country = {
  limit = {
    has_country_flag = zin_long_ice_oath
    zin_cold_is_clan_realm = yes
  }
  zin_cold_add_lean = yes
}`, 'zin_arg_value lean toward Fandanar on every north-bank clan sworn by a Bank Oath (Coldor\'s The Coast Towns).');
  E_('zin_long_ice_swear', `set_country_flag = zin_long_ice_oath
set_variable = { zin_long_ice_oath_winters = ${N.oath_winters} }
set_variable = { zin_long_ice_oath_holder = FROM }
add_opinion_modifier = { target = FROM modifier = zin_long_ice_oath_kin }
FROM = { add_opinion_modifier = { target = ROOT modifier = zin_long_ice_oath_kin } }`, 'Scope: the north-bank clan (FROM the fort-holder that offered). The Bank Oath for a number of winters.');
  for (const s of SECTORS) E_(`zin_long_ice_flood_${s}`, `set_global_flag = zin_long_ice_dammed_${s}
every_country = {
  limit = {
    any_owned_state = {
      has_state_flag = zin_long_ice_north
      has_state_flag = zin_long_ice_sector_${s}
    }
  }
  if = {
    limit = { has_country_flag = zin_long_ice_oath }
    clr_country_flag = zin_long_ice_oath
  }
  add_opinion_modifier = { target = ROOT modifier = zin_long_ice_flooded }
}
for_each_scope_loop = {
  array = global.zin_long_ice_north_${s}
  damage_building = { type = infrastructure damage = ${num(N.flood_damage_north)} }
}`, `Scope: the realm that opens its dam in the ${s} sector. That stretch's crossing ends for the winter, the north bank floods, and its clans break any oath and resent it.`);
  put(`common/scripted_effects/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}\n# Scripted effects take no parameters in 1.19.4.1 (decision E1): a call sets zin_arg_<name> temporary variables first.\n\n${eff.join('\n\n')}`);

  // ---------------------------------------------------------------------------------------------- ideas and modifiers
  const ideaList = [
    { id: 'zin_holds_southern_grain', picture: 'zin_granary', modifier: { stability_factor: N.grain_stability, consumer_goods_factor: -N.grain_goods } },
    { id: 'zin_holds_bread_price_paid', picture: 'zin_alms_bread', modifier: { consumer_goods_factor: N.bread_price_goods } },
    { id: 'zin_holds_families_grief', picture: 'zin_exile_court', modifier: { stability_factor: -N.grief_stability } },
    { id: 'zin_holds_penal_levy', picture: 'zin_levy_muster', modifier: { army_org_factor: -N.penal_org } },
    { id: 'zin_holds_pyres_cold', picture: 'zin_grave_field', modifier: { stability_factor: -N.pyres_stability, political_power_gain: -N.pyres_pp } },
    { id: 'zin_long_ice_bridge_guard', picture: 'zin_bridge_oaths', modifier: { political_power_gain: -N.guard_pp, conscription_factor: -N.guard_conscription } },
  ];
  const ideaTexts = [];
  for (const i of ideaList) { if (!icons.has(`GFX_idea_${i.picture}`)) throw new Error(`Idea ${i.id}: picture ${i.picture} is not in the icon catalog`); ideaTexts.push(await renderIdea(i, T)); defs.ideas.push(i.id); }
  put(`common/ideas/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}\nideas = {\n\tcountry = {\n${ind(2, ideaTexts.join('\n\n'))}\n\t}\n}`);
  const dyn = [
    { id: 'zin_holds_mod', icon: 'GFX_idea_zin_chain_broken', modifier: { consumer_goods_factor: 'zin_holds_cg', industrial_capacity_dockyard: 'zin_holds_dock', stability_factor: 'zin_holds_stab', political_power_gain: 'zin_holds_pp' } },
    { id: 'zin_holds_mine_mod', modifier: { local_resources_factor: 'zin_holds_ore' } },
    { id: 'zin_long_ice_broken_crossing', modifier: { local_supplies: -N.broken_supplies, attrition: N.broken_attrition } },
  ];
  const dynTexts = [];
  for (const m of dyn) { dynTexts.push(await renderDynamicModifier(m, T)); defs.dynamicModifiers.push(m.id); }
  put(`common/dynamic_modifiers/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}\n\n${dynTexts.join('\n\n')}`);
  const opinions = [
    { id: 'zin_holds_compact_kin', value: N.opinion_compact, decay: 0.5 }, { id: 'zin_holds_example', value: -N.opinion_example, decay: 0.5 },
    { id: 'zin_long_ice_oath_kin', value: N.opinion_oath }, { id: 'zin_long_ice_rode_south', value: -N.opinion_rode, decay: 0.5 },
    { id: 'zin_long_ice_flooded', value: -N.opinion_flooded, decay: 0.5 }, { id: 'zin_long_ice_runners_kept', value: -N.opinion_runners_kept, decay: 0.5 },
    { id: 'zin_long_ice_runners_returned', value: N.opinion_runners_returned, decay: 0.5 }, { id: 'zin_long_ice_over_the_ice', value: -N.opinion_over_ice, decay: 0.5 },
    { id: 'zin_holds_share_taken', value: -N.opinion_share_taken, decay: 0.5 }, { id: 'zin_holds_share_priced', value: -N.opinion_share_priced, decay: 0.5 },
  ];
  put(`common/opinion_modifiers/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}\nopinion_modifiers = {\n${ind(1, opinions.map(o => renderOpinion(o, T)).join('\n\n'))}\n}`);
  defs.opinions.push(...opinions.map(o => o.id));

  // ---------------------------------------------------------------------------------------------- decisions
  const onlyCol = `original_tag = ${COL}`;
  const cats = [
    { id: 'zin_holds', icon: 'GFX_idea_zin_chain_broken', allowed: onlyCol },
    { id: 'zin_sentence_north', icon: 'GFX_idea_zin_exile_court', allowed: `has_country_flag = zin_people_men\nNOT = { original_tag = ${COL} }`, visible: 'has_country_flag = zin_holds_compact' },
    { id: 'zin_long_ice_watch', icon: 'GFX_idea_zin_fort_wall', visible: 'zin_long_ice_holder = yes' },
    { id: 'zin_long_ice_north', icon: 'GFX_idea_zin_footprints_snow', visible: `OR = {\n  zin_long_ice_north_realm = yes\n  original_tag = ${YEI}\n}` },
  ];
  for (const c of cats) { if (!icons.has(c.icon)) throw new Error(`Category ${c.id}: icon ${c.icon} is not in the catalog`); defs.categories.push(c.id); }
  put(`common/decisions/categories/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}\n\n${cats.map(c => renderCategory(c, T)).join('\n\n')}`);

  const pp = v => `has_political_power > ${v - 1}`;
  const men = v => tip('zin_long_ice_tt_men', `has_manpower > ${v - 1}`);
  const arms = v => `has_equipment = { zin_arms_equipment > ${v - 1} }`;
  const payMen = v => `add_manpower = -${v}`, payArms = v => `add_equipment_to_stockpile = { type = zin_arms_equipment amount = -${v} }`;
  const given = v => call('zin_holds_add_given', { value: v });
  const temper = v => call('zin_holds_add_temper', { value: v });
  const hist0 = { factor: 0, when: 'zin_cold_historical = yes' };
  const sectorOfOwn = (body) => SECTORS.map((s, i) => `${i ? 'else_if' : 'if'} = {\n  limit = {\n    any_owned_state = {\n      has_state_flag = zin_long_ice_dam\n      has_state_flag = zin_long_ice_sector_${s}\n      NOT = { has_state_flag = zin_long_ice_broken }\n    }\n  }\n${ind(1, body(s))}\n}`).join('\n');
  const decisionsList = [
    // Coldor: the holds
    { id: 'zin_holds_raise_mine', cat: 'zin_holds', icon: 'GFX_idea_zin_mine_cart', visible: 'has_country_flag = zin_holds_mines_open', available: `zin_holds_has_hold_room = yes\nany_owned_state = { zin_holds_candidate_mine = yes }`, cost: N.raise_cost, days_re_enable: N.raise_cooldown,
      complete_effect: `${call('zin_holds_raise', { kind: 1 })}\n${call('zin_holds_add_guard', { value: -N.raise_guard_need })}`, ai: { base: AI.raise.base, mods: [{ factor: 0, when: `NOT = { ${pp(AI.raise.min_pp)} }` }, { factor: 0, when: 'has_country_flag = zin_holds_way_fire' }] } },
    { id: 'zin_holds_raise_timber', cat: 'zin_holds', icon: 'GFX_idea_zin_timber_mill', visible: 'has_country_flag = zin_holds_timber_open', available: `zin_holds_has_hold_room = yes\nany_owned_state = { zin_holds_candidate_timber = yes }`, cost: N.raise_cost, days_re_enable: N.raise_cooldown,
      complete_effect: `${call('zin_holds_raise', { kind: 2 })}\n${call('zin_holds_add_guard', { value: -N.raise_guard_need })}`, ai: { base: AI.raise.base, mods: [{ factor: 0, when: `NOT = { ${pp(AI.raise.min_pp)} }` }, { factor: 0, when: 'has_country_flag = zin_holds_way_fire' }] } },
    { id: 'zin_holds_raise_road', cat: 'zin_holds', icon: 'GFX_idea_zin_roads_paved', visible: 'has_country_flag = zin_holds_roads_open', available: `zin_holds_has_hold_room = yes\nany_owned_state = { zin_holds_candidate_road = yes }`, cost: N.raise_cost, days_re_enable: N.raise_cooldown,
      complete_effect: `${call('zin_holds_raise', { kind: 3 })}\n${call('zin_holds_add_guard', { value: -N.raise_guard_need })}`, ai: { base: AI.raise.base_road, mods: [{ factor: 0, when: `NOT = { ${pp(AI.raise.min_pp)} }` }, { factor: 0, when: 'has_country_flag = zin_holds_way_fire' }] } },
    { id: 'zin_holds_guard_companies', cat: 'zin_holds', icon: 'GFX_idea_zin_spear_levy', available: `${men(N.companies_men)}\n${tip('zin_long_ice_tt_arms', arms(N.companies_arms))}`, days_re_enable: N.companies_cooldown,
      complete_effect: `${payMen(N.companies_men)}\n${payArms(N.companies_arms)}\n${call('zin_holds_add_guard', { value: N.companies_per_decision })}`,
      ai: { base: 0, mods: [{ add: AI.companies.weight, when: `check_variable = { zin_holds_guard < ${below(AI.companies.guard)} }` }, { factor: 0, when: `NOT = { has_manpower > ${AI.companies.reserve} }` }] } },
    { id: 'zin_holds_bounties', cat: 'zin_holds', icon: 'GFX_idea_zin_coin_chest', available: 'NOT = { has_country_flag = zin_holds_bounties }', cost: N.bounty_cost, days_re_enable: N.bounty_cooldown,
      complete_effect: `set_country_flag = { flag = zin_holds_bounties days = ${N.bounty_days} }\n${call('zin_cold_add_lean_all', { value: N.bounty_lean })}`,
      ai: { base: 0, mods: [{ add: AI.bounties.weight, when: 'zin_long_ice_frozen_any = yes' }, { factor: 0, when: `NOT = { ${pp(AI.bounties.min_pp)} }` }] } },
    { id: 'zin_holds_open_granaries', cat: 'zin_holds', icon: 'GFX_idea_zin_granary', available: `${tip('zin_long_ice_tt_hard_winter', 'zin_cold_winter_is_hard = yes')}\nNOT = { has_country_flag = zin_holds_granaries_open }`, cost: N.granaries_cost, days_re_enable: N.granaries_cooldown,
      complete_effect: `set_country_flag = { flag = zin_holds_granaries_open days = ${N.granaries_days} }\n${temper(-N.granaries_temper)}`,
      ai: { base: AI.granaries.base, mods: [{ add: AI.granaries.bitter, when: 'check_variable = { global.zin_cold_winter > 1.99 }' }, { factor: 0, when: `NOT = { ${pp(AI.granaries.min_pp)} }` }] } },
    { id: 'zin_holds_early_release', cat: 'zin_holds', icon: 'GFX_idea_zin_chain_broken', available: `check_variable = { zin_holds_given > ${above(N.release_decision_k + N.given_min_release)} }`, days_re_enable: N.release_cooldown,
      complete_effect: `${call('zin_holds_release', { value: N.release_decision_k })}\n${temper(-N.release_temper)}`,
      ai: { base: 0, mods: [{ add: AI.release.weight, when: `check_variable = { zin_holds_temper > ${above(AI.release.temper)} }` }, { add: AI.release.fire, when: 'has_country_flag = zin_holds_way_fire' }, { factor: 0, when: 'has_country_flag = zin_holds_way_iron' }] } },
    { id: 'zin_holds_make_example', cat: 'zin_holds', icon: 'GFX_idea_zin_grave_field', available: tip('zin_holds_tt_recent_rising', 'has_country_flag = zin_holds_recent_rising'), days_re_enable: N.example_cooldown,
      complete_effect: `${temper(-N.example_temper)}\nadd_to_variable = { zin_holds_temper_floor = ${N.example_floor} }\nclamp_variable = { var = zin_holds_temper_floor min = 0 max = ${N.example_floor_max} }\nevery_country = {\n  limit = { zin_rules_by_consent = yes }\n  add_opinion_modifier = { target = ROOT modifier = zin_holds_example }\n}`,
      ai: { base: AI.example.base, mods: [{ factor: 0, when: 'has_country_flag = zin_holds_way_fire' }] } },
    { id: 'zin_holds_sink_shaft', cat: 'zin_holds', icon: 'GFX_idea_zin_mine_cart', visible: 'has_country_flag = zin_holds_mines_open', available: `any_owned_state = {\n  has_state_flag = zin_holds_mine\n  NOT = { has_state_flag = zin_holds_burned }\n  ${tip('zin_holds_tt_shafts', `check_variable = { zin_holds_shafts < ${below(N.shafts_max - 1)} }`).split('\n').join('\n  ')}\n}`, cost: N.shaft_cost, days_re_enable: N.shaft_cooldown,
      complete_effect: `random_owned_state = {\n  limit = {\n    has_state_flag = zin_holds_mine\n    NOT = { has_state_flag = zin_holds_burned }\n    check_variable = { zin_holds_shafts < ${below(N.shafts_max - 1)} }\n  }\n  add_resource = { type = steel amount = ${N.shaft_steel} }\n  add_to_variable = { zin_holds_shafts = 1 }\n}\n${given(-N.shaft_dead)}\nadd_to_variable = { zin_holds_dead_year = ${N.shaft_dead} }`,
      ai: { base: AI.shaft.base, mods: [{ add: AI.shaft.iron, when: 'has_country_flag = zin_holds_way_iron' }, { factor: 0, when: 'has_country_flag = zin_holds_way_fire' }] } },
    { id: 'zin_holds_fortify', cat: 'zin_holds', icon: 'GFX_idea_zin_fort_wall', available: `${tip('zin_long_ice_tt_arms', arms(N.fortify_arms))}\ncheck_variable = { zin_holds_forts < ${below(N.forts_max - 1)} }`, cost: N.fortify_cost, days_re_enable: N.fortify_cooldown,
      complete_effect: `${payArms(N.fortify_arms)}\nadd_to_variable = { zin_holds_forts = 1 }\nzin_holds_refresh = yes`,
      ai: { base: 0, mods: [{ add: AI.fortify.weight, when: `check_variable = { zin_holds_guard < ${below(AI.fortify.guard)} }` }] } },
    { id: 'zin_holds_sell_the_dead', cat: 'zin_holds', icon: 'GFX_idea_zin_grave_field', visible: 'has_country_flag = zin_holds_dark_trade', available: `check_variable = { zin_holds_dead_year > ${above(N.dark_min_dead)} }`, days_re_enable: N.dark_cooldown,
      complete_effect: `add_political_power = ${N.dark_pp}\nset_temp_variable = { zin_holds_t_roll = random }\nhidden_effect = {\n  if = {\n    limit = { check_variable = { zin_holds_t_roll < ${num(N.dark_found_chance)} } }\n    country_event = { id = zin_holds.6 days = ${N.dark_found_delay} random_days = ${N.dark_found_spread} }\n  }\n}\n${etip('zin_holds_tt_dark_risk')}`,
      ai: { base: 0, mods: [{ add: AI.dark.weight, when: `zin_rules_by_dark = yes\nshadow > ${num(AI.dark.shadow)}` }, hist0] } },
    { id: 'zin_holds_end_share', cat: 'zin_holds', icon: 'GFX_idea_zin_chain_broken', visible: `has_country_flag = zin_holds_way_fire\nNOT = { has_country_flag = zin_holds_share_ended }`,
      available: tip('zin_holds_tt_share_held', 'any_owned_state = { has_state_flag = zin_holds_rights }'), cost: N.end_share_cost,
      complete_effect: `zin_holds_end_rights = yes\nset_country_flag = zin_holds_share_ended\n${temper(-N.end_share_temper)}\nif = {\n  limit = { has_idea = zin_holds_southern_grain }\n  remove_ideas = zin_holds_southern_grain\n}`,
      ai: { base: AI.end_share.base } },
    { id: 'zin_holds_sell_share', cat: 'zin_holds', icon: 'GFX_idea_zin_coin_chest', visible: `has_country_flag = zin_holds_way_market\nNOT = { has_country_flag = zin_holds_share_sold }`,
      available: tip('zin_holds_tt_share_held', 'any_owned_state = { has_state_flag = zin_holds_rights }'), cost: N.sell_share_cost,
      complete_effect: `set_country_flag = zin_holds_share_sold\nevery_owned_state = {\n  limit = { has_state_flag = zin_holds_rights }\n  var:zin_holds_rights_holder = { add_opinion_modifier = { target = ${COL} modifier = zin_holds_share_priced } }\n}\n${etip('zin_holds_tt_share_income')}`,
      ai: { base: AI.sell_share.base } },
    // the south: the Sentence North
    ...[['bridge', 'zin_holds_by_bridge = yes', N.gaols_cost], ['sea', 'zin_holds_by_bridge = no\nany_owned_state = { is_coastal = yes }', N.gaols_cost_sea]].map(([route, vis, cost]) => ({
      id: `zin_sentence_empty_gaols${route === 'sea' ? '_sea' : ''}`, cat: 'zin_sentence_north', icon: 'GFX_idea_zin_exile_court', visible: vis, alias: route === 'sea' ? 'zin_sentence_empty_gaols' : undefined,
      available: `${tip('zin_holds_tt_unrest', `has_stability < ${num(N.gaols_stability)}`)}\ncountry_exists = ${COL}\nNOT = { has_war_with = ${COL} }\n${tip('zin_long_ice_tt_men', `has_manpower > ${N.gaols_men_floor}`)}`, cost, days_re_enable: N.gaols_cooldown,
      complete_effect: `${call('zin_holds_send', { share: N.gaols_share })}\nadd_stability = ${num(N.gaols_stability_gain)}\nadd_war_support = -${num(N.gaols_war_support)}\nadd_timed_idea = { idea = zin_holds_bread_price_paid days = ${N.bread_price_days} }`,
      ai: { base: 0, mods: [{ add: AI.gaols.weight, when: `has_stability < ${num(AI.gaols.stability)}` }, { add: AI.gaols.iron, when: `NOT = { has_country_flag = zin_holds_rights }
NOT = { ${COL} = { has_country_flag = zin_holds_share_ended } }` }, { factor: 0, when: `NOT = { has_manpower > ${AI.gaols.reserve} }` }, { factor: 0, when: 'has_war = yes\nNOT = { has_manpower > 100000 }' }] } })),
    { id: 'zin_sentence_outlaw_roads', cat: 'zin_sentence_north', icon: 'GFX_idea_zin_roads_paved', visible: 'zin_holds_by_bridge = yes',
      available: `${tip('zin_holds_tt_raided', 'any_owned_state = { has_state_flag = zin_long_ice_raided }')}\ncountry_exists = ${COL}\nNOT = { has_war_with = ${COL} }\n${tip('zin_long_ice_tt_xp', `has_army_experience > ${N.outlaw_xp - 1}`)}`, days_re_enable: N.outlaw_cooldown,
      complete_effect: `army_experience = -${N.outlaw_xp}\nevery_owned_state = {\n  limit = { has_state_flag = zin_long_ice_raided }\n  clr_state_flag = zin_long_ice_raided\n}\n${call('zin_holds_send', { share: N.outlaw_share })}\nadd_stability = ${num(N.outlaw_stability)}`,
      ai: { base: AI.outlaw.base } },
    { id: 'zin_sentence_dissenters', cat: 'zin_sentence_north', icon: 'GFX_idea_zin_scroll_sealed',
      available: `${tip('zin_holds_tt_dissent', orOf(IDEOLOGIES.map(i => `AND = {\n  NOT = { has_government = ${i} }\n  ${i} > ${num(N.dissent_popularity)}\n}`)))}\ncountry_exists = ${COL}\nNOT = { has_war_with = ${COL} }`, cost: N.dissent_cost, days_re_enable: N.dissent_cooldown,
      complete_effect: `${IDEOLOGIES.map(i => `if = {\n  limit = {\n    NOT = { has_government = ${i} }\n    ${i} > ${num(N.dissent_popularity)}\n  }\n  add_popularity = { ideology = ${i} popularity = -${num(N.dissent_cut)} }\n  ${COL} = { add_popularity = { ideology = ${i} popularity = ${num(N.dissent_seed)} } }\n}`).join('\n')}\n${call('zin_holds_send', { share: N.dissent_share })}\n${COL} = { add_to_variable = { zin_holds_dissent = ${N.dissent_k} } }\nhidden_effect = { country_event = { id = zin_holds.9 days = ${N.grief_delay} } }\n${etip('zin_holds_tt_grief')}`,
      ai: { base: 0, mods: [{ add: AI.dissent.weight, when: 'zin_rules_by_might = yes' }, { factor: 0, when: 'zin_rules_by_consent = yes' }] } },
    { id: 'zin_sentence_buy_back', cat: 'zin_sentence_north', icon: 'GFX_idea_zin_levy_muster',
      available: `has_war = yes\ncountry_exists = ${COL}\nNOT = { has_war_with = ${COL} }\n${tip('zin_holds_tt_sent', `check_variable = { zin_holds_sent_k > ${above(N.buyback_k)} }`)}\n${COL} = { check_variable = { zin_holds_given > ${above(N.buyback_k)} } }`, cost: N.buyback_cost, days_re_enable: N.buyback_cooldown,
      complete_effect: `subtract_from_variable = { zin_holds_sent_k = ${N.buyback_k} }\nadd_manpower = ${N.buyback_k * 1000}\nadd_timed_idea = { idea = zin_holds_penal_levy days = ${N.penal_days} }\n${COL} = {\n${ind(1, given(-N.buyback_k))}\n  add_political_power = ${N.buyback_pp_to_coldor}\n}`,
      ai: { base: 0, mods: [{ add: AI.buyback.weight, when: `NOT = { has_manpower > ${AI.buyback.manpower} }` }] } },
    // the south bank: the Long Ice Watch
    { id: 'zin_long_ice_man_forts', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_fort_wall', available: `NOT = { has_country_flag = zin_long_ice_manned }\n${men(N.man_forts_men)}\n${tip('zin_long_ice_tt_arms', arms(N.man_forts_arms))}`, days_re_enable: N.man_forts_cooldown,
      complete_effect: `${payMen(N.man_forts_men)}\n${payArms(N.man_forts_arms)}\nset_country_flag = { flag = zin_long_ice_manned days = ${N.man_forts_days} }`,
      ai: { base: AI.man_forts.base, mods: [{ add: AI.man_forts.winter, when: 'has_global_flag = zin_cold_winter_season' }, { add: AI.man_forts.struck, when: 'check_variable = { zin_long_ice_breached > 0.99 }' }, { factor: 0, when: `NOT = { has_manpower > ${AI.man_forts.reserve} }` }] } },
    { id: 'zin_long_ice_raise_fort', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_pass_fort',
      available: `any_owned_state = {\n  has_state_flag = zin_long_ice_crossing\n  zin_long_ice_bank_has_fort_room = yes\n}`, cost: N.raise_fort_cost, days_re_enable: N.raise_fort_cooldown,
      complete_effect: `random_owned_state = {\n  limit = {\n    has_state_flag = zin_long_ice_crossing\n    zin_long_ice_bank_has_fort_room = yes\n  }\n  meta_effect = {\n    text = {\n      add_building_construction = { type = bunker level = 1 instant_build = yes province = { id = [PROV] } }\n    }\n    PROV = "[?zin_long_ice_bank_province|0]"\n  }\n}`,
      ai: { base: AI.raise_fort.base, mods: [{ add: AI.raise_fort.struck, when: 'has_country_flag = zin_long_ice_was_struck' }, { factor: 0, when: `NOT = { ${pp(AI.raise_fort.min_pp)} }` }] } },
    { id: 'zin_long_ice_keep_guard', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_bridge_oaths', visible: 'NOT = { has_idea = zin_long_ice_bridge_guard }', available: 'any_owned_state = { has_state_flag = zin_long_ice_crossing }',
      complete_effect: 'add_ideas = zin_long_ice_bridge_guard', ai: { base: AI.keep_guard.base, mods: [{ factor: AI.keep_guard.at_war, when: 'has_war = yes' }] } },
    { id: 'zin_long_ice_lift_guard', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_bridge_oaths', visible: 'has_idea = zin_long_ice_bridge_guard',
      complete_effect: 'remove_ideas = zin_long_ice_bridge_guard', ai: { base: 0, mods: [{ add: AI.lift_guard.weight, when: `NOT = { has_political_power > ${AI.lift_guard.pp} }` }] } },
    { id: 'zin_long_ice_double_watch', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_beacon', available: `${tip('zin_long_ice_tt_first_ice', 'has_global_flag = zin_long_ice_first_ice')}\nNOT = { has_country_flag = zin_long_ice_double_watch }\n${men(N.watch_men)}\n${tip('zin_long_ice_tt_xp', `has_army_experience > ${N.watch_xp - 1}`)}`,
      complete_effect: `${payMen(N.watch_men)}\narmy_experience = -${N.watch_xp}\nset_country_flag = { flag = zin_long_ice_double_watch days = ${N.first_ice_days} }`,
      ai: { base: AI.watch.base, mods: [{ factor: 0, when: `NOT = { has_manpower > ${AI.watch.reserve} }` }] } },
    { id: 'zin_long_ice_reinforce', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_fort_wall', available: `${tip('zin_long_ice_tt_struck', 'has_country_flag = zin_long_ice_was_struck')}\n${tip('zin_long_ice_tt_arms', arms(N.reinforce_arms))}\nany_owned_state = {\n  has_state_flag = zin_long_ice_crossing\n  zin_long_ice_bank_has_fort_room = yes\n}`, days_re_enable: N.reinforce_cooldown,
      complete_effect: `${payArms(N.reinforce_arms)}\nrandom_owned_state = {\n  limit = {\n    has_state_flag = zin_long_ice_crossing\n    zin_long_ice_bank_has_fort_room = yes\n  }\n  meta_effect = {\n    text = {\n      add_building_construction = { type = bunker level = 1 instant_build = yes province = { id = [PROV] } }\n    }\n    PROV = "[?zin_long_ice_bank_province|0]"\n  }\n}`,
      ai: { base: AI.reinforce.base } },
    { id: 'zin_long_ice_swear_riders', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_handshake_oath', targets: northOwners, skip: !northOwners.length, target_root_trigger: 'zin_long_ice_holder = yes',
      target_trigger: 'FROM = {\n  zin_long_ice_oath_clan_eligible = yes\n  NOT = { has_war_with = ROOT }\n}', available: `${pp(N.swear_cost_pp)}\n${tip('zin_long_ice_tt_arms', arms(N.swear_arms))}\nFROM = { has_opinion = { target = ROOT value > ${N.swear_opinion - 1} } }`, days_re_enable: N.swear_cooldown,
      complete_effect: `add_political_power = -${N.swear_cost_pp}\n${payArms(N.swear_arms)}\nFROM = { country_event = { id = zin_long_ice.19 } }`,
      ai: { base: AI.swear.base, mods: [{ add: AI.swear.struck, when: 'check_variable = { zin_long_ice_breached > 0.99 }' }, { factor: 0, when: `NOT = { ${pp(AI.swear.min_pp)} }` }] } },
    { id: 'zin_long_ice_open_dams', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_river_ford',
      available: `${tip('zin_long_ice_tt_hard_winter', 'zin_cold_winter_is_hard = yes')}\n${tip('zin_long_ice_tt_deep', 'zin_long_ice_deep = yes')}\n${tip('zin_long_ice_tt_dam', 'any_owned_state = {\n  has_state_flag = zin_long_ice_dam\n  NOT = { has_state_flag = zin_long_ice_broken }\n}')}`, days_re_enable: N.dams_cooldown,
      complete_effect: `${sectorOfOwn(s => `zin_long_ice_flood_${s} = yes`)}\nrandom_owned_state = {\n  limit = { has_state_flag = zin_long_ice_dam }\n  damage_building = { type = infrastructure damage = ${num(N.flood_damage_south)} }\n  add_manpower = -${N.flood_pop}\n}\nif = {\n  limit = { country_exists = ${YEI} }\n  ${YEI} = { add_opinion_modifier = { target = ROOT modifier = zin_long_ice_flooded } }\n}`,
      ai: { base: 0, mods: [{ add: AI.dams.weight, when: 'check_variable = { global.zin_cold_winter > 1.99 }\ncheck_variable = { zin_long_ice_breached > 0.99 }' }, { factor: 0, when: 'check_variable = { global.zin_cold_winter < 1.99 }' }] } },
    { id: 'zin_long_ice_over_the_ice', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_sword_shield', available: `${tip('zin_long_ice_tt_struck', 'has_country_flag = zin_long_ice_was_struck')}\n${men(N.raid_men)}\n${tip('zin_long_ice_tt_arms', arms(N.raid_arms))}`, days_re_enable: N.raid_cooldown,
      complete_effect: `${payMen(N.raid_men)}\n${payArms(N.raid_arms)}\n${SECTORS.map(s => `if = {\n  limit = { any_owned_state = { has_state_flag = zin_long_ice_south has_state_flag = zin_long_ice_sector_${s} } }\n  set_global_flag = zin_long_ice_punished_${s}\n}`).join('\n')}\nif = {\n  limit = { country_exists = ${YEI} }\n  ${YEI} = { add_opinion_modifier = { target = ROOT modifier = zin_long_ice_over_the_ice } }\n}\ncountry_event = { id = zin_long_ice.21 days = ${N.raid_delay} }`,
      ai: { base: 0, mods: [{ add: AI.raid.weight, when: 'check_variable = { zin_long_ice_breached > 1.99 }' }, { factor: 0, when: `NOT = { has_manpower > ${AI.raid.reserve} }` }] } },
    ...['bridge', 'dam'].map(what => ({ id: `zin_long_ice_break_${what}`, cat: 'zin_long_ice_watch', icon: what === 'dam' ? 'GFX_idea_zin_river_ford' : 'GFX_idea_zin_bridge_oaths',
      available: `${tip('zin_long_ice_tt_enemy_north', 'any_enemy_country = { zin_long_ice_north_realm = yes }')}\n${tip(`zin_long_ice_tt_${what}_whole`, `any_owned_state = {\n  has_state_flag = zin_long_ice_${what === 'dam' ? 'dam' : 'crossing'}\n  NOT = { has_state_flag = zin_long_ice_broken }\n}`)}`, days_re_enable: N.break_cooldown,
      complete_effect: `random_owned_state = {\n  limit = {\n    has_state_flag = zin_long_ice_${what === 'dam' ? 'dam' : 'crossing'}\n    NOT = { has_state_flag = zin_long_ice_broken }\n  }\n  set_state_flag = zin_long_ice_broken\n  damage_building = { type = infrastructure damage = ${num(what === 'dam' ? N.break_dam_damage : N.break_bridge_damage)} }\n  add_dynamic_modifier = { modifier = zin_long_ice_broken_crossing }\n${what === 'dam' ? `  add_manpower = -${N.flood_pop}\n` : ''}}${what === 'dam' ? `\n${sectorOfOwn(s => `zin_long_ice_flood_${s} = yes`).replace(/NOT = \{ has_state_flag = zin_long_ice_broken \}/g, 'has_state_flag = zin_long_ice_broken')}` : ''}`,
      ai: { base: 0, mods: [{ add: AI.break.weight, when: 'surrender_progress > 0.1\nany_enemy_country = { zin_long_ice_north_realm = yes }' }] } })),
    { id: 'zin_long_ice_rebuild', cat: 'zin_long_ice_watch', icon: 'GFX_idea_zin_roads_paved', visible: 'any_owned_state = { has_state_flag = zin_long_ice_broken }', available: 'has_war = no', cost: N.rebuild_cost, days_re_enable: N.rebuild_cooldown,
      complete_effect: 'random_owned_state = {\n  limit = { has_state_flag = zin_long_ice_broken }\n  clr_state_flag = zin_long_ice_broken\n  remove_dynamic_modifier = { modifier = zin_long_ice_broken_crossing }\n}', ai: { base: AI.rebuild.base } },
    // the north bank and the Yeti Lands
    { id: 'zin_long_ice_ride_south', cat: 'zin_long_ice_north', icon: 'GFX_idea_zin_footprints_snow', visible: `zin_long_ice_north_realm = yes\nNOT = { original_tag = ${COL} }`,
      available: `${tip('zin_long_ice_tt_frozen', 'zin_long_ice_frozen_any = yes')}\nNOT = { has_country_flag = zin_long_ice_oath }\nNOT = { has_country_flag = zin_long_ice_riding }\nOR = {\n  zin_rules_by_might = yes\n  has_government = wild\n}`, cost: N.ride_cost,
      complete_effect: `set_country_flag = zin_long_ice_riding\nevery_country = {\n  limit = { zin_long_ice_holder = yes }\n  add_opinion_modifier = { target = ROOT modifier = zin_long_ice_rode_south }\n}\nadd_equipment_to_stockpile = { type = zin_arms_equipment amount = ${N.ride_loot} }\narmy_experience = ${N.ride_xp}\nadd_manpower = -${N.ride_losses}`,
      ai: { base: 0, mods: [{ add: AI.ride.weight, when: 'has_government = wild\nhas_stability < 0.5' }, hist0] } },
    { id: 'zin_long_ice_sing_home', cat: 'zin_long_ice_north', icon: 'GFX_idea_zin_yeti_claw', visible: `original_tag = ${YEI}`, available: `has_stability > ${num(N.sing_stability_min)}\nNOT = { has_global_flag = zin_long_ice_sung_home }`, days_re_enable: N.sing_cooldown,
      complete_effect: `set_global_flag = zin_long_ice_sung_home\nadd_stability = -${num(N.sing_stability)}\nadd_manpower = ${N.sing_manpower}`, ai: { base: AI.sing.base } },
  ];
  const byCat = new Map();
  for (const d of decisionsList.filter(x => !x.skip)) {
    if (!icons.has(d.icon)) throw new Error(`Decision ${d.id}: icon ${d.icon} is not in the catalog`);
    if (d.alias) { T.alias(d.id, d.alias); T.alias(`${d.id}_desc`, `${d.alias}_desc`); }
    defs.decisions.push(d.id);
    if (!byCat.has(d.cat)) byCat.set(d.cat, []);
    byCat.get(d.cat).push(renderDecision(d, T));
  }
  put(`common/decisions/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}\n\n${[...byCat].map(([cat, list]) => `${cat} = {\n${ind(1, list.join('\n\n'))}\n}`).join('\n\n')}`);

  // ---------------------------------------------------------------------------------------------- events
  const P = data.pictures;
  const winterDesc = id => [{ key: 'mild', trigger: 'check_variable = { global.zin_cold_winter < 0.99 }' }, { key: 'hard', trigger: 'check_variable = { global.zin_cold_winter > 0.99 }\ncheck_variable = { global.zin_cold_winter < 1.99 }' }, { key: 'bitter', trigger: 'check_variable = { global.zin_cold_winter > 1.99 }' }];
  const holdsEvents = [
    { id: 'zin_holds.1', hidden: true, fire_only_once: true, immediate: 'zin_long_ice_startup = yes\nzin_holds_startup = yes' },
    { id: 'zin_holds.2', picture: P.report, options: [{ key: 'a', effect: 'zin_holds_year_reset = yes' }] },
    { id: 'zin_holds.3', picture: P.stir, options: [
      { key: 'a', ai: AI.stir[0], effect: temper(-N.stir_answer_temper) + `\nadd_political_power = -${N.stir_answer_pp}` },
      { key: 'b', ai: AI.stir[1], effect: call('zin_holds_add_guard', { value: N.stir_answer_guard }) + `\n${payMen(N.stir_answer_men)}` },
    ] },
    { id: 'zin_holds.4', picture: P.rising, immediate: 'set_country_flag = { flag = zin_holds_recent_rising days = 365 }', options: [
      { key: 'a', ai: { base: AI.rising.break, mods: [{ add: 1000, when: 'zin_cold_historical = yes' }] }, effect: `${payMen(N.rising_break_men)}\n${payArms(N.rising_break_arms)}\n${given(-N.rising_break_dead)}\nadd_to_variable = { zin_holds_dead_year = ${N.rising_break_dead} }\n${temper(-N.rising_break_temper)}\nadd_to_variable = { zin_holds_temper_floor = ${N.rising_break_floor} }\nevery_country = {\n  limit = { zin_rules_by_consent = yes }\n  add_opinion_modifier = { target = ROOT modifier = zin_holds_example }\n}` },
      { key: 'b', ai: { base: AI.rising.treat, mods: [{ factor: 0, when: 'zin_cold_historical = yes' }] }, effect: `add_political_power = -${N.rising_treat_pp}\n${temper(-N.rising_treat_temper)}\nevent_target:zin_holds_rising_hold = { set_state_flag = { flag = zin_holds_treated days = 365 } }\nzin_holds_refresh = yes` },
      { key: 'c', ai: { base: AI.rising.burn, mods: [{ factor: 0, when: 'zin_cold_historical = yes' }] }, effect: `event_target:zin_holds_rising_hold = { set_state_flag = { flag = zin_holds_burned days = 365 } }\nset_temp_variable = { zin_holds_t_x = zin_holds_share }\nsubtract_from_variable = { zin_holds_given = zin_holds_t_x }\nadd_to_variable = { global.zin_long_ice_runners = zin_holds_t_x }\nadd_to_variable = { zin_holds_run_year = zin_holds_t_x }\nzin_holds_refresh = yes` },
      { key: 'e', trigger: `zin_cold_historical = no\ncheck_variable = { zin_holds_temper > ${above(N.free_holds_temper)} }\ncheck_variable = { zin_holds_guard < ${below(N.free_holds_guard)} }\ncheck_variable = { zin_holds_dissent > ${above(N.free_holds_dissent)} }\nNOT = { has_global_flag = zin_holds_free_holds_risen }${N.free_holds_ready ? '' : '\nalways = no'}`, ai: 0, effect: 'zin_holds_free_holds = yes\nzin_holds_refresh = yes' },
    ] },
    { id: 'zin_holds.6', picture: P.pyres, options: [
      { key: 'a', ai: 100, effect: `add_timed_idea = { idea = zin_holds_pyres_cold days = ${N.pyres_days} }\nadd_popularity = { ideology = council popularity = ${num(N.pyres_light)} }\n${temper(N.pyres_temper)}` },
    ] },
    { id: 'zin_holds.7', picture: P.compact, options: [
      { key: 'a', ai: { base: AI.compact.accept, mods: [{ factor: 0, when: 'zin_rules_by_consent = yes\nhas_stability > 0.7' }] }, effect: `set_country_flag = zin_holds_compact\nset_variable = { zin_holds_sent_k = 0 }\nadd_opinion_modifier = { target = FROM modifier = zin_holds_compact_kin }` },
      { key: 'b', ai: AI.compact.refuse },
    ] },
    { id: 'zin_holds.8', kind: 'news_event', picture: P.free_holds_news, show_major: 'zin_cold_is_cold = yes', options: [{ key: 'a' }] },
    { id: 'zin_holds.10', picture: P.compact, options: [{ key: 'a' }] },
    { id: 'zin_holds.11', picture: P.pyres, options: [
      { key: 'a', ai: { base: AI.buyers.drive, mods: [{ add: 1000, when: 'zin_cold_historical = yes' }] }, effect: `add_stability = ${num(N.buyers_drive_stability)}` },
      { key: 'b', ai: { base: AI.buyers.hear, mods: [{ factor: 0, when: 'zin_cold_historical = yes' }] }, effect: 'set_country_flag = zin_holds_necromancer_came' },
    ] },
    { id: 'zin_holds.9', hidden: true, immediate: `add_timed_idea = { idea = zin_holds_families_grief days = ${N.grief_days} }` },
  ];
  const iceEvents = [
    { id: 'zin_long_ice.2', hidden: true, immediate: 'zin_long_ice_season = yes' },
    { id: 'zin_long_ice.3', hidden: true, immediate: 'set_variable = { global.zin_long_ice_due_freeze = 0 }\nzin_long_ice_freeze = yes' },
    { id: 'zin_long_ice.4', hidden: true, immediate: 'zin_long_ice_wave = yes' },
    { id: 'zin_long_ice.5', hidden: true, immediate: 'set_variable = { global.zin_long_ice_due_rot = 0 }\nzin_long_ice_rot = yes' },
    { id: 'zin_long_ice.6', hidden: true, immediate: 'set_variable = { global.zin_long_ice_due_thaw = 0 }\nzin_long_ice_thaw = yes' },
    { id: 'zin_long_ice.10', picture: P.first_ice, descVariants: winterDesc(), options: [{ key: 'a' }] },
    { id: 'zin_long_ice.11', picture: P.breach, options: [
      { key: 'a', ai: AI.breach[0], effect: `army_experience = ${N.sally_xp}\nadd_manpower = -${N.sally_men}` },
      { key: 'b', ai: AI.breach[1], effect: `add_stability = -${num(N.hold_walls_stability)}` },
      { key: 'c', trigger: 'any_country = {\n  has_country_flag = zin_long_ice_oath\n  var:zin_long_ice_oath_holder = { tag = ROOT }\n}', ai: AI.breach[2], effect: `add_political_power = -${N.pursue_pp}\n${payArms(N.pursue_arms)}\nrandom_country = {\n  limit = {\n    has_country_flag = zin_long_ice_oath\n    var:zin_long_ice_oath_holder = { tag = ROOT }\n  }\n  army_experience = ${N.pursue_clan_xp}\n  add_opinion_modifier = { target = ROOT modifier = zin_long_ice_oath_kin }\n}` },
    ] },
    { id: 'zin_long_ice.12', picture: P.bridge, options: [
      { key: 'a', ai: AI.bridge[0], effect: `add_political_power = -${N.bridge_repair_pp}\nevent_target:zin_long_ice_target = { set_state_flag = { flag = zin_long_ice_quick_repair days = 30 } }` },
      { key: 'b', ai: AI.bridge[1], effect: 'event_target:zin_long_ice_target = {\n  set_state_flag = zin_long_ice_broken\n  add_dynamic_modifier = { modifier = zin_long_ice_broken_crossing }\n}' },
    ] },
    { id: 'zin_long_ice.13', picture: P.runners, options: [
      { key: 'a', ai: AI.runners[0], effect: `if = {\n  limit = { country_exists = ${COL} }\n  add_political_power = ${N.bounty_pp}\n  ${COL} = {\n    add_to_variable = { zin_holds_given = global.zin_long_ice_runners_wave }\n    add_opinion_modifier = { target = ROOT modifier = zin_long_ice_runners_returned }\n    ROOT = { add_opinion_modifier = { target = PREV modifier = zin_long_ice_runners_returned } }\n  }\n}` },
      { key: 'b', ai: AI.runners[1], effect: `add_stability = ${num(N.hang_stability)}\nevery_country = {\n  limit = { zin_rules_by_consent = yes }\n  add_opinion_modifier = { target = ROOT modifier = zin_holds_example }\n}` },
      { key: 'c', ai: AI.runners[2], effect: `set_temp_variable = { zin_long_ice_t_men = global.zin_long_ice_runners_wave }\nmultiply_temp_variable = { zin_long_ice_t_men = 1000 }\nadd_manpower = zin_long_ice_t_men\nif = {\n  limit = { country_exists = ${COL} }\n  ${COL} = { add_opinion_modifier = { target = ROOT modifier = zin_long_ice_runners_kept } }\n}` },
      { key: 'e', ai: AI.runners[3], effect: `event_target:zin_long_ice_target = { add_compliance = -${N.let_go_compliance} }\nif = {\n  limit = { country_exists = ${COL} }\n  ${COL} = { add_opinion_modifier = { target = ROOT modifier = zin_long_ice_runners_kept } }\n}` },
    ] },
    { id: 'zin_long_ice.14', picture: P.north_bank, options: [
      { key: 'a', ai: AI.north_bank[0], effect: `army_experience = ${N.stand_xp}\nadd_manpower = -${N.stand_men}` },
      { key: 'b', trigger: 'has_variable = zin_long_ice_oath_holder', ai: AI.north_bank[1], effect: `var:zin_long_ice_oath_holder = {\n  ${payMen(N.call_men)}\n  add_opinion_modifier = { target = PREV modifier = zin_long_ice_oath_kin }\n  save_event_target_as = zin_long_ice_oath_holder_t\n}\nadd_opinion_modifier = { target = event_target:zin_long_ice_oath_holder_t modifier = zin_long_ice_oath_kin }` },
    ] },
    { id: 'zin_long_ice.15', kind: 'news_event', picture: P.great_crossing, show_major: 'OR = {\n  zin_long_ice_holder = yes\n  zin_long_ice_north_realm = yes\n}', options: [{ key: 'a' }] },
    { id: 'zin_long_ice.16', picture: P.rotten, options: [
      { key: 'a', ai: AI.rotten[0], effect: `add_stability = ${num(N.mercy_stability)}\nadd_manpower = ${N.mercy_men}` },
      { key: 'b', ai: AI.rotten[1], effect: `army_experience = ${N.steel_xp}\nadd_war_support = ${num(N.steel_war_support)}` },
    ] },
    { id: 'zin_long_ice.17', picture: P.thaw, immediate: 'set_variable = { zin_long_ice_held_last = zin_long_ice_held }\nset_variable = { zin_long_ice_breached_last = zin_long_ice_breached }', descVariants: [{ key: 'held', trigger: 'check_variable = { zin_long_ice_breached < 0.99 }' }, { key: 'broken', trigger: 'check_variable = { zin_long_ice_breached > 0.99 }' }],
      options: [{ key: 'a', effect: 'set_variable = { zin_long_ice_held = 0 }\nset_variable = { zin_long_ice_breached = 0 }' }] },
    { id: 'zin_long_ice.18', picture: P.open_raid, options: [
      { key: 'a', ai: AI.open_raid[0], effect: `add_political_power = -${N.open_raid_pp}\nrandom_owned_state = {\n  limit = { has_state_flag = zin_long_ice_open_raid }\n  damage_building = { type = infrastructure damage = ${num(N.open_raid_damage)} }\n  clr_state_flag = zin_long_ice_open_raid\n}` },
      { key: 'b', ai: AI.open_raid[1], effect: `${payMen(N.open_raid_men)}\narmy_experience = ${N.open_raid_xp}\nevery_owned_state = {\n  limit = { has_state_flag = zin_long_ice_open_raid }\n  clr_state_flag = zin_long_ice_open_raid\n}` },
    ] },
    { id: 'zin_long_ice.19', picture: P.oath, options: [
      { key: 'a', ai: { base: AI.oath.accept, mods: [{ factor: 0, when: 'has_government = wild\nhas_war_with = FROM' }] }, effect: 'zin_long_ice_swear = yes' },
      { key: 'b', ai: AI.oath.refuse },
    ] },
    { id: 'zin_long_ice.21', picture: P.over_ice, immediate: 'set_temp_variable = { zin_long_ice_t_roll = random }\nif = {\n  limit = { check_variable = { zin_long_ice_t_roll < ' + num(N.raid_success) + ' } }\n  set_country_flag = { flag = zin_long_ice_raid_won days = 5 }\n}',
      descVariants: [{ key: 'won', trigger: 'has_country_flag = zin_long_ice_raid_won' }, { key: 'lost', trigger: 'NOT = { has_country_flag = zin_long_ice_raid_won }' }],
      options: [{ key: 'a', effect: `if = {\n  limit = { has_country_flag = zin_long_ice_raid_won }\n  army_experience = ${N.raid_won_xp}\n}\nelse = {\n  add_manpower = -${N.raid_lost_men}\n  add_war_support = -${num(N.raid_lost_war_support)}\n}` }] },
  ];
  const render = list => list.map(e => { if (!e.hidden && !pictures.has(e.picture)) throw new Error(`Event ${e.id}: picture ${e.picture} is not in the catalog`); defs.events.push(e.id); return renderEvent(e, T); }).join('\n\n');
  put('events/zin_holds.txt', `${HEADER(MOD, SPEC)}\nadd_namespace = zin_holds\n\n${render(holdsEvents)}`);
  put('events/zin_long_ice.txt', `${HEADER(MOD, SPEC)}\nadd_namespace = zin_long_ice\n\n${render(iceEvents)}`);

  // ---------------------------------------------------------------------------------------------- on_actions, the yearly report
  const coldTags = ctx.countries.filter(c => !c.addition && c.scan === cold.roster.scan).map(c => c.tag);
  const monthly = coldTags.map(t => `\ton_monthly_${t} = {\n\t\teffect = {\n\t\t\tif = {\n\t\t\t\tlimit = { zin_long_ice_is_runner = yes }\n\t\t\t\tzin_long_ice_monthly = yes\n\t\t\t}\n\t\t}\n\t}`).join('\n');
  put(`common/on_actions/${MOD.replace('mech_', 'zin_')}.txt`, `${HEADER(MOD, SPEC)}
# The runner hangs on the Cold Lands tags' own monthly hooks (never the every-country on_monthly, perils D-06): Coldor runs it, and
# only if Coldor is gone does the largest other Cold Lands country take it over.
on_actions = {
	on_startup = {
		effect = {
			${COL} = { country_event = { id = zin_holds.1 } }
		}
	}
${monthly}
}`);

  // ---------------------------------------------------------------------------------------------- text and output
  for (const k of data.textOnlyKeys ?? []) T.use(k);
  const unused = T.unused();
  if (unused.length) throw new Error(`${MOD}: the data file holds text nothing uses: ${unused.join(', ')}`);
  const entries = T.entries();
  await assertCleanText(MOD, entries);
  for (const [rel, text] of files) staged.text(rel, text);
  staged.loc('zin_long_ice', entries);
  return {
    files: [...files.keys(), 'localisation/english/zin_long_ice_l_english.yml'].sort(), text: entries, definitions: defs, dependencies: LONG_ICE_DEPENDENCIES,
    geography: { source: G.source ?? "given", south: G.banks.south.length, north: G.banks.north.length, crossings: G.crossings.length, candidates: G.candidates, southOwners, northOwners },
    counts: { effects: defs.effects.length, triggers: defs.triggers.length, events: defs.events.length, decisions: defs.decisions.length, categories: defs.categories.length, ideas: defs.ideas.length, opinions: defs.opinions.length, dynamicModifiers: defs.dynamicModifiers.length, textKeys: Object.keys(entries).length },
  };
}
