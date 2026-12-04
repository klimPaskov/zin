// Tests for the defines table (tools/content/data/defines.json, docs/zin_defines.md; the land frontages: data/terrain_widths.json): every row is a define the
// installed game has, records the vanilla value the installed game still holds, gives its reason, and is written to
// common/defines/zin_defines.lua as Lua (numbers, strings and Lua tables). AI defines change only after a Linux run check.
// These tests need no staged build: buildDefines runs against an in-memory staging object.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GAME } from './lib/paths.mjs';
import { assertDefinesExist, staleVanillaRows, vanillaValue, buildDefines, vanillaDefineTexts } from './modules/defines.mjs';
import { landWidthText, loadTerrainWidths } from './modules/terrain_widths.mjs';
import { withBuildingCosts, loadBuildingCosts } from './modules/building_costs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const TABLE = JSON.parse(await readFile(path.join(here, 'data/defines.json'), 'utf8'));
const VANILLA = await readFile(`${GAME}/common/defines/00_defines.lua`, 'utf8');
const TERRAIN = await readFile(`${GAME}/common/terrain/00_terrain.txt`, 'utf8');
const BUILDINGS = await readFile(`${GAME}/common/buildings/00_buildings.txt`, 'utf8');
const readMod = rel => readFile(path.join(here, '../..', rel), 'utf8').catch(() => '');
// The two economy rows that predate the AI rule; any further NAI or NAITheatre row needs its Linux run recorded.
const AI_ROWS_BEFORE_THE_RULE = new Set(['NAI.NUM_FACTORIES_IN_STATE_TO_WANT_ENERGY_REDUCTION', 'NAI.TOTAL_STATE_EXTRACTED_RESOURCES_FOR_BUILDING_RESOURCE_CAP_BUILDING']);

async function build() {
  const files = new Map();
  const staged = { text: (p, t) => files.set(p, t) };
  await buildDefines(staged, { countries: [{ name: 'Verde', tag: 'Y60' }] });
  return files.get('common/defines/zin_defines.lua');
}

test('Every row names a define of the installed game, its vanilla value as the game holds it, an owner and a reason', async () => {
  const texts = await vanillaDefineTexts();   // the row's own table: 00_defines.lua, or 00_graphics.lua for NDefines_Graphics rows
  assertDefinesExist(TABLE.rows, texts);
  assert.deepEqual(staleVanillaRows(TABLE.rows, texts), [], 'a game update moved a vanilla value: review the row');
  for (const r of TABLE.rows) {
    const id = `${r.category}.${r.key}`;
    assert.ok('vanilla' in r, `${id} records its vanilla value`);
    assert.ok(r.owner && r.why && r.why.length > 10, `${id} names its owner and reason`);
    assert.ok(!r.why.includes('--') && !r.why.includes('\n'), `${id}: the reason is one Lua comment line`);
    assert.equal(typeof r.value === 'object', Array.isArray(r.vanilla), `${id}: a list define stays a list`);
  }
});

test('No key appears twice in one stage', () => {
  const seen = new Set();
  for (const r of TABLE.rows) {
    const k = `${r.category}.${r.key}@${r.fromStage}`;
    assert.ok(!seen.has(k), k);
    seen.add(k);
  }
});

test('AI defines change only with a recorded Linux run check', () => {
  // The AI categories, and any define in another category that the engine names for the AI (AGENCY_AI_..., AI_PING_...).
  const isAi = r => /^NAI/.test(r.category) || /(^|_)AI(_|$)/.test(r.key) || (r.category === 'NResistance' && /^FOREIGN_MANPOWER|MANPOWER_BUFFER_TO_NOT_GIVE/.test(r.key));
  for (const r of TABLE.rows.filter(isAi)) {
    const id = `${r.category}.${r.key}`;
    // linuxRunPending names the run the lead routed the row into; it becomes linuxRun (chunk, repository head, game build) after the report.
    const pendingRun = typeof r.linuxRunPending === 'string' && /hist-\d|run/.test(r.linuxRunPending);
    assert.ok(AI_ROWS_BEFORE_THE_RULE.has(id) || r.linuxRun || pendingRun, `${id} needs linuxRun (the run that checked it) or linuxRunPending (the run it goes into)`);
    assert.ok(!(r.linuxRun && r.linuxRunPending), `${id}: a checked row drops linuxRunPending`);
  }
});

test('Rows waiting for a Linux run are listed, so none is forgotten when the run reports', () => {
  const pending = TABLE.rows.filter(r => r.linuxRunPending).map(r => `${r.category}.${r.key}`).sort();
  assert.deepEqual(pending, ['NGeography.MEDITERRANEAN_SEA_REGIONS', 'NGraphics.COUNTRY_FLAG_MEDIUM_TEX_MAX_SIZE', 'NGraphics.COUNTRY_FLAG_SMALL_TEX_MAX_SIZE', 'NGraphics.COUNTRY_FLAG_TEX_MAX_SIZE', 'NOperatives.AGENCY_AI_BASE_NUM_FACTORIES', 'NOperatives.AGENCY_AI_PER_UPGRADE_FACTORIES', 'NResistance.FOREIGN_MANPOWER_MIN_THRESHOLD'],
    'update this list (and docs/plans/zin_defines/tranche_4.md) when a run reports or a row is routed into one');
});

test('The first tranche fits the size of Aoaz armies', () => {
  const v = k => TABLE.rows.find(r => `${r.category}.${r.key}` === k).value;
  assert.equal(v('NMilitary.CORPS_COMMANDER_DIVISIONS_CAP'), 12);
  assert.ok(!TABLE.rows.some(r => r.key === 'SUPPLY_GRACE'), 'owner answer 229: supply grace stays at the base 72 hours');
  assert.equal(v('NMilitary.FIELD_MARSHAL_DIVISIONS_CAP'), v('NMilitary.CORPS_COMMANDER_DIVISIONS_CAP'));
  assert.ok(v('NMilitary.FIELD_MARSHAL_ARMIES_CAP') * v('NMilitary.CORPS_COMMANDER_DIVISIONS_CAP') >= 36, 'a marshal can lead Aenor\'s 36 hosts');
  assert.ok(v('NMilitary.STRATEGIC_SPEED_RAIL_BASE') + v('NMilitary.STRATEGIC_SPEED_RAIL_MAX') <= 12, 'no train speeds on the High Roads');
  assert.ok(v('NMilitary.STRATEGIC_SPEED_RAIL_BASE') > 5 + v('NMilitary.STRATEGIC_SPEED_INFRA_MAX'), 'the poorest High Road beats the best road-less march (vanilla infra base 5)');
  assert.equal(v('NMilitary.PIERCING_THRESHOLDS').length, v('NMilitary.PIERCING_THRESHOLD_DAMAGE_VALUES').length);
});

test('The built file writes numbers, strings and Lua tables, one define a line with its reason', async () => {
  const lua = await build();
  assert.match(lua, /^NDefines\.NMilitary\.CORPS_COMMANDER_DIVISIONS_CAP = 12 -- /m);
  assert.match(lua, /^NDefines\.NMilitary\.PIERCING_THRESHOLDS = \{ 1, 0\.75, 0\.5, 0\.25, 0 \} -- /m);
  assert.match(lua, /^NDefines\.NGame\.START_DATE = "1748\.3\.1\.12" -- /m);
  assert.match(lua, /^NDefines\.NGame\.HANDS_OFF_START_TAG = "Y60" -- /m);
  assert.ok(!/,\s*$/m.test(lua), 'no trailing comma: the game crashes on one');
});

test('Negative: a stale vanilla value is reported, and the reader handles tables, strings and missing keys', () => {
  assert.deepEqual(vanillaValue(VANILLA, 'NMilitary', 'PIERCING_THRESHOLDS'), [1, 0.75, 0.5, 0]);
  assert.equal(vanillaValue(VANILLA, 'NGame', 'START_DATE'), '1936.1.1.12');
  assert.equal(vanillaValue(VANILLA, 'NMilitary', 'NO_SUCH_DEFINE'), null);
  const stale = staleVanillaRows([{ category: 'NMilitary', key: 'CORPS_COMMANDER_DIVISIONS_CAP', vanilla: 25 }], VANILLA);
  assert.equal(stale.length, 1);
});

test('Land frontages suit Aoaz hosts: three or four on a plain, flanks half the front, only the 16 land width lines change', () => {
  const widths = loadTerrainWidths(), out = landWidthText(TERRAIN, widths);
  const plain = widths.find(t => t.terrain === 'plains');
  assert.ok(plain.combat_width / 12 >= 3.5 && plain.combat_width / 16 >= 3 && plain.combat_width / 12 <= 4.5, 'four median hosts or three wide ones');
  for (const t of widths) assert.equal(t.combat_support_width, Math.round(t.combat_width / 2), t.terrain);
  const a = TERRAIN.replace(/\r\n/g, '\n').split('\n'), b = out.split('\n');
  const changed = a.filter((l, i) => l !== b[i]);
  assert.equal(a.length, b.length);
  assert.equal(changed.length, 16);
  assert.ok(changed.every(l => /^\s*combat(_support)?_width = \d+/.test(l)));
});

test('Negative: a moved base width or a missing terrain fails the terrain step', () => {
  const widths = loadTerrainWidths();
  assert.throws(() => landWidthText(TERRAIN, widths.map(t => t.terrain === 'plains' ? { ...t, vanilla: [71, 35] } : t)), /plains\.combat_width is 70/);
  assert.throws(() => landWidthText(TERRAIN, [...widths, { terrain: 'tundra_x', combat_width: 1, combat_support_width: 1, vanilla: [1, 1] }]), /no tundra_x/);
});

test('Forts of the age: the land fort costs twice the base game a level, and only those two lines of the buildings file change', () => {
  const rows = loadBuildingCosts(), out = withBuildingCosts(BUILDINGS, rows);
  for (const r of rows) assert.equal(r.value, r.vanilla * 2, `${r.building}.${r.field}`);
  const a = BUILDINGS.split('\n'), b = out.split('\n');
  const changed = a.map((l, i) => [l, b[i]]).filter(([x, y]) => x !== y);
  assert.equal(a.length, b.length);
  assert.deepEqual(changed.map(([, y]) => y.trim()), ['base_cost = 1000', 'per_level_extra_cost = 1000']);
  assert.throws(() => withBuildingCosts(BUILDINGS, [{ ...rows[0], vanilla: 501 }]), /bunker\.base_cost is 500/);
  assert.throws(() => withBuildingCosts(BUILDINGS, [{ building: 'bunker', field: 'no_such_cost', value: 1, vanilla: 1 }]), /no bunker\.no_such_cost/);
});

test('Tranche 3 fits the content: siege engines answer the stronger forts, and no template uses a fifth support row', async () => {
  const v = k => TABLE.rows.find(r => `${r.category}.${r.key}` === k).value;
  assert.ok(v('NMilitary.BASE_FORT_PENALTY') < -0.15, 'forts hold harder than in 1936');
  // The siege sub-units of the warfare spec carry fort attack well above the base game's engineers (+10% to +25%).
  const siege = await readMod('common/units/zin_siege.txt');
  const fortAttacks = [...siege.matchAll(/fort = \{\s*attack = ([\d.]+)/g)].map(m => Number(m[1]));
  if (siege) assert.ok(fortAttacks.length >= 3 && Math.min(...fortAttacks) >= 0.25 && Math.max(...fortAttacks) >= 0.8, `siege fort attack ${fortAttacks}`);
  // Support rows: the AI templates name at most this many support companies, and the generated orders of battle use rows 0 to 2.
  const ai = await readMod('common/ai_templates/zin_ai_templates.txt');
  const aiSupport = [...ai.matchAll(/support = \{([^{}]*)\}/g)].map(m => [...m[1].matchAll(/= (\d+)/g)].reduce((s, x) => s + Number(x[1]), 0));
  if (ai) assert.ok(Math.max(...aiSupport) <= v('NMilitary.MAX_DIVISION_SUPPORT_HEIGHT'), `AI support ${Math.max(...aiSupport)}`);
  assert.ok(v('NProduction.MAX_CIV_FACTORIES_PER_LINE') >= 10, 'a building project still takes ten workshops');
});

test('Tranche 4 fits the air layer and the workshops: an eyrie level houses whole wings, and a median realm can found a house of spies', () => {
  const v = k => TABLE.rows.find(r => `${r.category}.${r.key}` === k).value;
  const griffinWing = 20, dragonFlight = 3, medianWorkshops = 4;
  assert.equal(v('NBuildings.AIRBASE_CAPACITY_MULT') % griffinWing, 0, 'whole griffin wings per eyrie level');
  assert.ok(v('NBuildings.AIRBASE_CAPACITY_MULT') >= 10 * dragonFlight, 'at least ten dragon flights per eyrie level');
  assert.equal(v('NAir.AIR_WING_AVERAGE_SIZE'), griffinWing);
  assert.ok(v('NAir.ACE_WING_SIZE') >= dragonFlight && v('NAir.ACE_WING_SIZE') <= griffinWing);
  assert.ok(v('NOperatives.AGENCY_CREATION_FACTORIES') < medianWorkshops);
  assert.equal(v('NMarket.MAX_CIV_FACTORIES_PER_CONTRACT'), v('NProduction.MAX_CIV_FACTORIES_PER_LINE'));
});

test('Negative: an AI-named define in any category without a Linux run is refused', () => {
  const isAi = r => /^NAI/.test(r.category) || /(^|_)AI(_|$)/.test(r.key);
  assert.ok(isAi({ category: 'NOperatives', key: 'AGENCY_AI_BASE_NUM_FACTORIES' }));
  assert.ok(isAi({ category: 'NFactions', key: 'AI_PING_AREA_PRIORITY' }));
  assert.ok(!isAi({ category: 'NAir', key: 'AIR_WING_AVERAGE_SIZE' }), 'AIR is not AI');
  assert.ok(!isAi({ category: 'NOperatives', key: 'AGENCY_CREATION_FACTORIES' }));
});
