// Noris's tree rework (modules/noris_rework.mjs; docs/plans/noris_rework/plan.md and restructure_addendum.md): the Gourd and the Lance,
// the Oath of the Wells, the Under-Channels and the decisions. Runs without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Staged } from './lib/core.mjs';
import { buildNorisRework, FILES, DATA_FILE } from './modules/noris_rework.mjs';

const built = async () => { const s = new Staged(); await buildNorisRework(s); return s; };
const text = (s, rel) => s.files.get(rel).toString('utf8');

// The registry slice data/focus_registry_noris_rework.json lets the focus compiler take Noris without this module staged (the badge test and
// the focus tests run the compiler alone): it lists names the module writes that the tree calls, tests or sets, and every such name.
test('The registry slice lists only names this module writes, every one the tree needs, and the compiler takes Noris alone', async () => {
  const { scanStaged } = await import('./checks/focus_checks.mjs');
  const slice = JSON.parse(await readFile(new URL('./data/focus_registry_noris_rework.json', import.meta.url), 'utf8'));
  const written = scanStaged(await built());
  for (const kind of ['scripted_effects', 'scripted_triggers', 'flags', 'global_flags'])
    assert.deepEqual((slice[kind] ?? []).filter(n => !written.sets[kind].has(n)), [], `${kind}: every listed name is written by the module`);
  // with nothing staged, the registry files (this slice among them) must resolve every name Noris's tree calls, tests or reads
  const C = await import('./modules/focus_compiler.mjs');
  const { readTreeFiles } = await import('./lib/focus_model.mjs');
  const { problems } = await C.analyseTrees(await readTreeFiles(C.TREE_DIR), new Staged());
  assert.deepEqual(problems.filter(p => p.tree === 'noris').map(p => p.message), []);
  // and compiles: every condition the tree shows the player has its sentence (data/focus_conditions.json)
  await C.buildFocusTrees(new Staged(), { warn: () => {} });
});

test('The Gourd and the Lance covers -1 to 1 with no gap or overlap, the Gourd left and the Lance right', async () => {
  const G = JSON.parse(await readFile(DATA_FILE, 'utf8')).gourd;
  const rs = [...G.ranges].sort((a, b) => a.min - b.min);
  assert.equal(rs[0].min, -1);
  assert.equal(rs.at(-1).max, 1);
  for (let i = 1; i < rs.length; i++) assert.equal(rs[i].min, rs[i - 1].max, `${rs[i].id} starts where ${rs[i - 1].id} ends`);
  for (const r of rs) assert.equal(r.side, r.max <= -0.2 ? 'left' : r.min >= 0.2 ? 'right' : null, `${r.id} is on its side`);
});

test('The oath opens what Noris takes, the lid breaks it, and the monthly tick runs the Gourd, the wells and the band', async () => {
  const s = await built(), fx = text(s, FILES.effects), on = text(s, FILES.onActions), tr = text(s, FILES.triggers);
  for (const id of ['zin_noris_wells_survey', 'zin_well_open_here', 'zin_well_lid_here', 'zin_well_dry_here', 'zin_gourd_tick', 'zin_gourd_war_declared', 'zin_noris_rework_monthly', 'zin_noris_band_refresh', 'zin_noris_axe_wargoals'])
    assert.match(fx, new RegExp(`^${id} = \\{`, 'm'), id);
  assert.match(fx, /^zin_well_lid_here = \{[\s\S]*?original_tag = NRS[\s\S]*?country_event/m, 'a lid set by Noris fires the oath crisis');
  assert.match(fx, /^zin_noris_rework_monthly = \{[\s\S]*?every_controlled_state = \{[\s\S]*?has_state_flag = zin_well_lidded[\s\S]*?zin_well_open_here = yes/m, 'Noris opens the lidded wells it holds');
  assert.match(fx, /^zin_noris_axe_wargoals = \{[\s\S]*?meta_effect = \{[\s\S]*?create_wargoal = \{[\s\S]*?take_state_focus/m, 'By the Axe writes one war goal per state');
  assert.match(fx, /^zin_noris_band_refresh = \{[\s\S]*?mark_focus_tree_layout_dirty = yes/m);
  assert.match(tr, /^zin_noris_fifth_age_open = \{[\s\S]*?date > 1760\.3\.1/m);
  assert.doesNotMatch(tr, /zin_pp_fifth_age/, 'the band reads the endings and the date, not the flag of the peoples systems');
  assert.match(on, /on_monthly_NRS = \{/);
  assert.match(on, /on_declare_war = \{[\s\S]*?zin_gourd_war_declared = yes/);
  assert.match(text(s, FILES.bop), /^zin_gourd_and_lance = \{/m);
});

test('Every decision the rework writes opens on a flag that the tree sets, and the timed ones pay on taking', async () => {
  const s = await built(), dec = text(s, FILES.decisions);
  const design = await readFile(new URL('../../docs/design/focus/noris.json', import.meta.url), 'utf8');
  for (const m of new Set([...dec.matchAll(/has_country_flag = (zin_noris_open_[a-z_]+)/g)].map(x => x[1]))) assert(new RegExp(`"flag":\\s*"${m}"`).test(design), `${m} is set by the tree`);
  assert.match(dec, /zin_noris_treaty_kept = \{[\s\S]*?days_mission_timeout = 1825[\s\S]*?is_good = yes/, 'The Treaty Kept is a hold mission');
  assert.match(dec, /zin_noris_break_the_lid = \{[\s\S]*?start_border_war = \{/, 'Break the Lid is a border war');
  assert.match(dec, /zin_noris_send_great_caravan = \{[\s\S]*?cost = \d+[\s\S]*?days_remove = \d+/, 'the Great Caravan is paid on taking');
  assert.match(dec, /zin_noris_work_thunder_salt = \{[\s\S]*?cost = \d+[\s\S]*?days_remove = \d+/, 'the Thunder Salt is paid on taking');
  assert.doesNotMatch(dec, /selectable_mission/, 'no selectable mission whose complete effect would never run');
});

test("The rework's player text passes the court library's checks", async () => {
  const { wordProblems, secrecyLeaks } = await import('./lib/mech_court_lib.mjs');
  const s = await built();
  const entries = Object.fromEntries([...text(s, FILES.loc).matchAll(/^ ?([A-Za-z0-9_.]+):0? "(.*)"\s*$/gm)].map(m => [m[1], m[2]]));
  assert(Object.keys(entries).length > 100);
  assert.deepEqual([...await wordProblems(entries), ...secrecyLeaks(entries)], []);
});
