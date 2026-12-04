// Mirolon's tree rework (modules/mirolon_rework.mjs; docs/plans/mirolon_rework/plan.md): the Long Fire, the Warden's Council, the decisions.
// Runs without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Staged } from './lib/core.mjs';
import { buildMirolonRework, FILES, DATA_FILE } from './modules/mirolon_rework.mjs';

const built = async () => { const s = new Staged(); await buildMirolonRework(s); return s; };
const text = (s, rel) => s.files.get(rel).toString('utf8');

test("The Warden's Council covers -1 to 1 with no gap or overlap, the lake towns left and the pass-lords right", async () => {
  const C = JSON.parse(await readFile(DATA_FILE, 'utf8')).council;
  const rs = [...C.ranges].sort((a, b) => a.min - b.min);
  assert.equal(rs[0].min, -1);
  assert.equal(rs.at(-1).max, 1);
  for (let i = 1; i < rs.length; i++) assert.equal(rs[i].min, rs[i - 1].max, `${rs[i].id} starts where ${rs[i - 1].id} ends`);
  for (const r of rs) assert.equal(r.side, r.max <= -0.2 ? 'lake' : r.min >= 0.2 ? 'pass' : null, `${r.id} is on its side`);
});

test('The Long Fire lights along the chain, tests its lamp for half a year, and the Storm resolves it true at once', async () => {
  const s = await built(), fx = text(s, FILES.effects), on = text(s, FILES.onActions);
  for (const id of ['zin_mirolon_fire_open', 'zin_mirolon_fire_light', 'zin_mirolon_fire_resolve_true', 'zin_mirolon_fire_resolve_false', 'zin_mirolon_fire_tick', 'zin_mirolon_fire_true', 'zin_mirolon_add_belief', 'zin_mirolon_tower_set'])
    assert.match(fx, new RegExp(`^${id} = \\{`, 'm'), id);
  assert.match(fx, /^zin_mirolon_fire_true = \{[\s\S]*?zin_mirolon_fire_light = yes[\s\S]*?zin_mirolon_fire_resolve_true = yes/m);
  for (let n = 1; n <= 5; n++) assert.match(fx, new RegExp(`global\\.zin_fire_tower_${n}`), `tower ${n}`);
  assert.match(on, /on_monthly_MIR = \{/);
  assert.match(text(s, FILES.bop), /^zin_warden_council = \{/m);
});

test('Every decision the rework writes opens on a flag that the tree sets', async () => {
  const s = await built(), dec = text(s, FILES.decisions);
  const design = await readFile(new URL('../../docs/design/focus/mirolon.json', import.meta.url), 'utf8');
  for (const m of new Set([...dec.matchAll(/has_country_flag = (zin_mirolon_open_[a-z_]+)/g)].map(x => x[1]))) assert(new RegExp(`"flag":\\s*"${m}"`).test(design), `${m} is set by the tree`);
  assert.match(dec, /zin_mirolon_hold_stone = \{[\s\S]*?days_mission_timeout = 365[\s\S]*?is_good = yes/, 'Hold Every Stone is a hold mission');
  assert.match(dec, /zin_mirolon_hunt_warrens = \{[\s\S]*?start_border_war = \{/, 'Hunt the Warrens is a border war');
});

test("The rework's player text passes the court library's checks", async () => {
  const { wordProblems, secrecyLeaks } = await import('./lib/mech_court_lib.mjs');
  const s = await built();
  const entries = Object.fromEntries([...text(s, FILES.loc).matchAll(/^ ?([A-Za-z0-9_.]+):0? "(.*)"\s*$/gm)].map(m => [m[1], m[2]]));
  assert(Object.keys(entries).length > 100);
  assert.deepEqual([...await wordProblems(entries), ...secrecyLeaks(entries)], []);
});
