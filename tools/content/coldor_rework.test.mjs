// Coldor's tree rework (modules/coldor_rework.mjs; docs/plans/coldor_rework/plan.md): the Frost-Hall, the Relighting, the decisions,
// and the shared balance-of-power builder (lib/rework_bop.mjs). Runs without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Staged } from './lib/core.mjs';
import { reworkBop } from './lib/rework_bop.mjs';
import { buildColdorRework, FILES, DATA_FILE, PLACES_FILE } from './modules/coldor_rework.mjs';

const built = async opts => { const s = new Staged(); await buildColdorRework(s, opts); return s; };
const text = (s, rel) => s.files.get(rel).toString('utf8');
const data = async () => JSON.parse(await readFile(DATA_FILE, 'utf8'));

test('The balance-of-power builder refuses ranges with a gap, short of -1 to 1, or without exactly one centre', async () => {
  const C = (await data()).frost_hall;
  assert.doesNotThrow(() => reworkBop(C));
  const ranges = C.ranges.map(r => ({ ...r }));
  assert.throws(() => reworkBop({ ...C, ranges: ranges.map(r => (r.key === 'tally_hall' ? { ...r, min: 0.25 } : r)) }), /does not start where/);
  assert.throws(() => reworkBop({ ...C, ranges: ranges.filter(r => r.key !== 'iron_hall') }), /cover -1 to 1/);
  assert.throws(() => reworkBop({ ...C, ranges: ranges.map(r => (r.key === 'tally_hall' ? { ...r, side: null } : r)) }), /exactly one centre/);
});

test('The Frost-Hall covers -1 to 1, the Guest Fire left and the Tally right, and starts with the Tally leading', async () => {
  const C = (await data()).frost_hall;
  const rs = [...C.ranges].sort((a, b) => a.min - b.min);
  for (const r of rs) assert.equal(r.side, r.max <= -0.2 ? 'left' : r.min >= 0.2 ? 'right' : null, `${r.id} is on its side`);
  assert.equal(C.start, 0.25);
  const s = await built(), fx = text(s, FILES.effects), tr = text(s, FILES.triggers);
  assert.match(text(s, FILES.bop), /^zin_frost_hall = \{[\s\S]*?initial_value = 0\.25/m);
  for (const k of ['guest_hall', 'keepers_hall', 'hearth_kept', 'tally_hall', 'iron_hall', 'guest', 'tally', 'centre']) assert.match(tr, new RegExp(`^zin_frost_hall_${k} = \\{`, 'm'), k);
  for (const k of ['open', 'guest_tool', 'tally_tool', 'guest_focus_small', 'tally_focus_large', 'centre_focus_small']) assert.match(fx, new RegExp(`^zin_frost_hall_${k} = \\{`, 'm'), k);
  // the two crises fire once on entering their range
  assert.match(fx, /^zin_frost_hall_tick = \{[\s\S]*?zin_frost_hall_guest_hall = yes[\s\S]*?set_country_flag = zin_frost_hall_at_guest[\s\S]*?zin_frost_hall_iron_hall = yes[\s\S]*?set_country_flag = zin_frost_hall_at_iron/m);
  assert.match(text(s, FILES.onActions), /on_monthly_CLD = \{[\s\S]*?zin_coldor_rework_monthly = yes/);
});

test('The Relighting opens at the Thaw for sixty days, counts the coals of the last three Thaws, and a withheld coal caps the lean', async () => {
  const s = await built(), fx = text(s, FILES.effects), ev = text(s, FILES.events), dec = text(s, FILES.decisions);
  assert.match(fx, /^zin_coldor_relighting_thaw = \{[\s\S]*?flag = zin_coldor_thaw_window days = 60/m);
  assert.match(fx, /zin_coldor_coals_taken_3 = zin_coldor_coals_taken_2[\s\S]*?zin_coldor_coals_taken_2 = zin_coldor_coals_taken_1[\s\S]*?zin_coldor_coals_taken_1 = zin_coldor_coals_taken/);
  assert.match(fx, /^zin_coldor_relighting_tick = \{[\s\S]*?has_country_flag = zin_coldor_coal_insult[\s\S]*?set_variable = \{ zin_cold_lean = 40 \}/m);
  assert.match(ev, /flag = zin_coldor_coal_taken days = 365/);
  assert.match(dec, /zin_coldor_send_coal = \{[\s\S]*?zin_coldor_thaw_open = yes/);
  // The Cold Lands' Thaw calls the window, and a clan that took the coal is invited and protected at half the price.
  const cold = await readFile(new URL('./modules/mech_cold.mjs', import.meta.url), 'utf8');
  assert.match(cold, /zin_cold\.13'[^\n]*zin_coldor_relighting_thaw = yes/);
  assert.match(cold, /\['_coal', N\.invite_cost \/ 2, 'has_country_flag = zin_coldor_coal_taken'\]/);
  assert.match(cold, /\['_coal', N\.protect_cost \/ 2, 'has_country_flag = zin_coldor_coal_taken'\]/);
  assert.match(cold, /change_state_after_war = yes/, 'the March Forts move the fort states');
});

test('A row that needs a realm still off the roster is written once its tag is filled', async () => {
  const places = JSON.parse(await readFile(PLACES_FILE, 'utf8'));
  const without = text(await built({ places }), FILES.decisions);
  for (const id of ['zin_coldor_man_beacons', 'zin_coldor_greefe_pilots', 'zin_coldor_find_steadings', 'zin_coldor_pay_troll_watch', 'zin_coldor_tusk_tribute']) assert.doesNotMatch(without, new RegExp(`^\\t${id} = \\{`, 'm'), id);
  const filled = structuredClone(places);
  for (const k of ['grindok', 'greefe', 'udrav', 'olsuaon']) filled.realms[k].tag = 'HOR';
  const withTags = text(await built({ places: filled }), FILES.decisions);
  for (const id of ['zin_coldor_man_beacons', 'zin_coldor_greefe_pilots', 'zin_coldor_find_steadings', 'zin_coldor_pay_troll_watch', 'zin_coldor_tusk_tribute']) assert.match(withTags, new RegExp(`${id} = \\{`), id);
});

test("The rework's player text passes the court library's checks", async () => {
  const { wordProblems, secrecyLeaks } = await import('./lib/mech_court_lib.mjs');
  const s = await built();
  const entries = Object.fromEntries([...text(s, FILES.loc).matchAll(/^ ?([A-Za-z0-9_.]+):0? "(.*)"\s*$/gm)].map(m => [m[1], m[2]]));
  assert(Object.keys(entries).length > 50);
  assert.deepEqual([...await wordProblems(entries), ...secrecyLeaks(entries)], []);
});
