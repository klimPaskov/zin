// Aenor's tree rework (modules/aenor_rework.mjs; docs/plans/aenor_rework/plan.md): the Crown's Hand. Runs without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Staged } from './lib/core.mjs';
import { buildAenorRework, loadReworkData, FILES } from './modules/aenor_rework.mjs';
import { GUI_NAME as MANTLE_GUI } from './modules/ui_mantle.mjs';
import { readFileSync } from 'node:fs';

const built = async () => { const s = new Staged(); await buildAenorRework(s); return s; };
const text = (s, rel) => s.files.get(rel).toString('utf8');

test("The Crown's Hand covers -1 to 1 with no gap or overlap, Gold left and Iron right", async () => {
  const H = (await loadReworkData()).crown_hand;
  const rs = [...H.ranges].sort((a, b) => a.min - b.min);
  assert.equal(rs[0].min, -1);
  assert.equal(rs.at(-1).max, 1);
  for (let i = 1; i < rs.length; i++) assert.equal(rs[i].min, rs[i - 1].max, `${rs[i].id} starts where ${rs[i - 1].id} ends`);
  for (const r of rs) assert.equal(r.side, r.max <= -0.2 ? 'gold' : r.min >= 0.2 ? 'iron' : null, `${r.id} is on its side`);
  assert(H.start > -1 && H.start < 1);
});

test('It writes the balance, its range triggers, the pushes, the close into the camps and the weekly tick on Aenor', async () => {
  const s = await built();
  const bop = text(s, FILES.bop), trig = text(s, FILES.triggers), fx = text(s, FILES.effects), on = text(s, FILES.onActions);
  assert.match(bop, /^zin_crown_hand = \{/m);
  assert.match(bop, /\tdecision_category = zin_fall_cat_crowns/);
  for (const t of ['active', 'gilded', 'gold', 'law', 'iron', 'ironbound']) assert.match(trig, new RegExp(`^zin_crown_hand_${t} = \\{`, 'm'));
  for (const side of ['gold', 'law', 'iron']) for (const size of ['tool', 'focus_small', 'focus_large', 'focus_jump']) assert.match(fx, new RegExp(`^zin_crown_hand_${side}_${size} = \\{`, 'm'));
  assert.match(fx, /^zin_crown_hand_close = \{[\s\S]*zin_aenor_camp_court[\s\S]*zin_aenor_camp_dominions[\s\S]*zin_aenor_camp_host[\s\S]*remove_power_balance/m);
  assert.match(fx, /zin_golden_king_dead[\s\S]*zin_kingdom_of_light/);
  assert.match(on, /on_weekly_AEN = \{/);
  assert(!/^\S.*\n {2,}\S/m.test(fx), 'script is indented with tabs');
});

test('The Dusk Ride targets the Bloody Forest without a war, needs two ranger battalions and wards the border on success', async () => {
  const s = await built();
  const r = text(s, FILES.raids), gfx = text(s, FILES.gfx);
  assert.match(r, /^\tzin_raid_dusk_ride = \{/m);
  assert.match(r, /category = zin_night_raids/);
  assert.match(r, /zin_men_rangers = \{ min = 2 \}/);
  assert.match(r, /launchable = \{\s*original_tag = BLO\s*\}/);
  assert(!/has_war_with/.test(r), 'it needs no war');
  const success = r.slice(r.indexOf('\t\t\tsuccess = {', r.indexOf('success_levels')));
  assert.match(success, /zin_dusk_ride_warded/);
  const failure = r.slice(r.indexOf('failure = {'), r.indexOf('limited_success = {'));
  assert(!/zin_dusk_ride_warded/.test(failure), 'failure does not ward');
  for (const g of ['GFX_zin_raid_dusk_ride', 'GFX_zin_raid_dusk_ride_target']) assert.match(gfx, new RegExp(`name = "${g}"`));
});

test('Every text key the files name is written', async () => {
  const s = await built();
  const loc = text(s, FILES.loc);
  for (const k of ['zin_crown_hand', 'zin_hand_gold_side', 'zin_hand_iron_side', 'zin_hand_gilded', 'zin_hand_golden', 'zin_hand_charters', 'zin_hand_iron', 'zin_hand_ironbound', 'zin_crown_hand_close_tt', 'raid_type_zin_raid_dusk_ride', 'raid_type_zin_raid_dusk_ride_desc', 'zin_dusk_ride_warded_tt']) assert.match(loc, new RegExp(`^ ${k}:0 "`, 'm'), k);
});

// ------------------------------------------------------------------------------------------------ the tree's helpers and decisions
test('Every decision the rework writes opens on a flag that a focus or event of the tree sets, and the tree calls only written helpers', async () => {
  const { readFile } = await import('node:fs/promises');
  const s = await built(), dec = text(s, FILES.decisions), fx = text(s, FILES.effects) + text(s, FILES.triggers);
  const design = await readFile(new URL('../../docs/design/focus/aenor.json', import.meta.url), 'utf8');
  for (const m of new Set([...dec.matchAll(/has_country_flag = (zin_aenor_open_[a-z_]+)/g)].map(x => x[1]))) assert(new RegExp(`"flag":\\s*"${m}"`).test(design), `${m} is set by the tree`);
  const written = new Set([...fx.matchAll(/^([a-z][a-z0-9_]*) = \{/gm)].map(x => x[1]));
  for (const c of ['zin_mantle_add_right', 'zin_mantle_open', 'zin_mantle_refresh', 'zin_mantle_take', 'zin_mantle_proclaim', 'zin_aenor_rework_monthly', 'zin_aenor_captains_held', 'zin_aenor_merit_captains'])
    assert(written.has(c), `${c} is written`);
  assert.match(text(s, FILES.onActions), /on_monthly_AEN = \{[\s\S]*on_state_control_changed = \{/);
  assert.match(dec, /zin_aenor_south_pass = \{[\s\S]*?days_mission_timeout = \d+[\s\S]*?is_good = yes/, 'the South Pass is a hold mission');
});

test("The rework's player text passes the court library's checks", async () => {
  const { wordProblems, secrecyLeaks } = await import('./lib/mech_court_lib.mjs');
  const s = await built();
  const entries = Object.fromEntries([...text(s, FILES.loc).matchAll(/^ ?([A-Za-z0-9_.]+):0? "(.*)"\s*$/gm)].map(m => [m[1], m[2]]));
  assert(Object.keys(entries).length > 150);
  assert.deepEqual([...await wordProblems(entries), ...secrecyLeaks(entries)], []);
});

test('The Mantle category carries the display ui-d builds, and the build stages that display', async () => {
  const s = await built();
  const cats = [...s.files].filter(([rel]) => rel.startsWith('common/decisions/categories/')).map(([, b]) => b.toString('utf8')).join('\n');
  const i = cats.indexOf('zin_aenor_cat_mantle = {');
  assert(i >= 0, 'the Mantle category is written');
  assert(cats.slice(i, cats.indexOf('\n}', i)).includes(`scripted_gui = ${MANTLE_GUI}`), 'the category names the display');
  assert(/buildMantleDisplay\(staged\)/.test(readFileSync(new URL('./build.mjs', import.meta.url), 'utf8')), 'the build stages the display');
});
