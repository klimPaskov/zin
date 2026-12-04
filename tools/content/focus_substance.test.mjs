// The reward-substance gate (checks/focus_substance.mjs; owner answers 273 and 274 of 27 November 2026): every focus of an enforced tree
// does something real; generic rewards alone fail. Built on small staged trees, so it runs without a build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkFocusSubstance, assertFocusSubstance, substanceTable, loadSubstanceData } from './checks/focus_substance.mjs';

const focus = (id, reward) => `\tfocus = {\n\t\tid = ${id}\n\t\tx = 0\n\t\ty = 0\n\t\tcost = 5\n\t\tcompletion_reward = {\n${reward}\n\t\t}\n\t}`;
const tree = (id, focuses) => `focus_tree = {\n\tid = ${id}\n${focuses.join('\n')}\n}\n`;
const FILES = () => new Map([
  ['common/national_focus/zin_t.txt', tree('zin_t', [
    focus('zin_t_pp', 'add_political_power = 50\nadd_stability = 0.05\nadd_ideas = zin_t_idea'),
    focus('zin_t_claim', 'every_state = { limit = { is_capital = yes } add_claim_by = ROOT }'),
    focus('zin_t_helper', 'zin_t_take_the_coast = yes'),
    focus('zin_t_tag', 'set_cosmetic_tag = ZIN_T_EMPIRE'),
    focus('zin_t_event', 'country_event = { id = zin_t.1 }'),
    focus('zin_t_flag_read', 'set_country_flag = zin_t_market_open'),
    focus('zin_t_flag_unread', 'set_country_flag = zin_t_nobody_reads'),
    focus('zin_t_meter', 'add_to_variable = { var = zin_t_grudge value = 5 }'),
    focus('zin_t_read_by_decision', 'add_political_power = 25'),
    focus('zin_t_faction', 'create_faction = zin_t_league'),
  ])],
  ['common/national_focus/zin_u.txt', tree('zin_u', [
    focus('zin_u_border', 'start_border_war = { change_state_after_war = yes attacker = { state = 1 num_provinces = 4 } defender = { state = 2 num_provinces = 4 } }'),
    focus('zin_u_dmz', 'set_demilitarized_zone = { state = 3 value = no }'),
    focus('zin_u_advisor', 'add_advisor_role = { character = zin_u_keeper advisor = { slot = political_advisor idea_token = zin_u_keeper_token } }'),
    focus('zin_u_goal', 'add_faction_goal = zin_u_hold_the_line'),
    focus('zin_u_agency', 'create_intelligence_agency = { name = "The Watch" }'),
    focus('zin_u_mio_flag', 'set_country_flag = zin_u_yards_open'),
  ])],
  ['common/military_industrial_organization/organizations/zin_u.txt', 'zin_u_yards = {\n\tallowed = { has_country_flag = zin_u_yards_open }\n}\n'],
  ['common/scripted_effects/zin_t.txt', 'zin_t_take_the_coast = {\n\tzin_t_inner = yes\n}\nzin_t_inner = {\n\tcreate_wargoal = { type = take_state target = ABC generator = { 1 } }\n}\n'],
  ['common/decisions/zin_t.txt', 'zin_t_cat = {\n\tzin_t_open_market = {\n\t\tvisible = { has_country_flag = zin_t_market_open }\n\t\tavailable = { has_completed_focus = zin_t_read_by_decision }\n\t}\n\tzin_t_mission = {\n\t\tactivation = { check_variable = { zin_t_grudge > 10 } }\n\t}\n}\n'],
]);

test('Each kind of real reward counts, through helpers, read flags, read variables and focuses a decision reads; generic rewards do not', () => {
  const r = checkFocusSubstance(FILES(), { data: { enforced: [] } });
  const t = r.trees.find(x => x.id === 'zin_t');
  assert.deepEqual(t.generic.sort(), ['zin_t_flag_unread', 'zin_t_pp']);
  assert.equal(t.focuses, 10);
  assert.equal(t.counts.map, 2);        // the claim and the helper's war goal
  assert.equal(t.counts.identity, 1);
  assert.equal(t.counts.event, 1);
  assert.equal(t.counts.unlock, 2);     // the read flag and the focus a decision reads
  assert.equal(t.counts.mechanic, 1);   // the meter a mission reads
  assert.equal(t.counts.diplomacy, 1);
  assert.equal(t.claims, 1);
  assert.equal(t.wargoals, 1);
  assert.deepEqual(r.errors, [], 'a tree that is not enforced is only reported');
  assert.doesNotThrow(() => assertFocusSubstance(r));
  assert.match(substanceTable(r), /\| `zin_t` \| 10 \| 80% \|/);
});

test('Border wars, demilitarised zones, advisors, faction goals, agencies and a flag a MIO reads all count', () => {
  const r = checkFocusSubstance(FILES(), { data: { enforced: ['zin_u'] } });
  const u = r.trees.find(x => x.id === 'zin_u');
  assert.deepEqual(u.generic, []);
  assert.equal(u.counts.map, 2);
  assert.equal(u.counts.identity, 1);
  assert.equal(u.counts.diplomacy, 1);
  assert.equal(u.counts.unlock, 2);
  assert.deepEqual(r.errors, []);
});

test("A flag read in a scripted effect that an on_action calls counts; one read only by a helper nothing reads from does not", () => {
  const files = new Map([
    ['common/national_focus/zin_v.txt', tree('zin_v', [
      focus('zin_v_gates_shut', 'set_country_flag = zin_v_gates_shut'),
      focus('zin_v_idle', 'set_country_flag = zin_v_only_a_helper_reads'),
    ])],
    ['common/on_actions/zin_v.txt', 'on_actions = {\n\ton_monthly_ABC = {\n\t\teffect = { zin_v_tick = yes }\n\t}\n}\n'],
    ['common/scripted_effects/zin_v.txt', 'zin_v_tick = {\n\tzin_v_hold = yes\n}\nzin_v_hold = {\n\tif = {\n\t\tlimit = { ABC = { has_country_flag = zin_v_gates_shut } }\n\t\tadd_stability = 0.01\n\t}\n}\nzin_v_unused = {\n\tif = { limit = { has_country_flag = zin_v_only_a_helper_reads } add_stability = 0.01 }\n}\n'],
  ]);
  const v = checkFocusSubstance(files, { data: { enforced: [] } }).trees.find(x => x.id === 'zin_v');
  assert.deepEqual(v.generic, ['zin_v_idle']);
  assert.equal(v.counts.unlock, 1);
});

test('An enforced tree fails on each generic focus', () => {
  const r = checkFocusSubstance(FILES(), { data: { enforced: ['zin_t'] } });
  assert.equal(r.errors.length, 1);
  assert.match(r.errors[0], /zin_t: 2 of 10 focuses do nothing real \(.*zin_t_pp/);
  assert.throws(() => assertFocusSubstance(r), /Focus reward substance/);
});

test('The data file lists enforced trees as tree ids', () => {
  const d = loadSubstanceData();
  assert(Array.isArray(d.enforced));
  for (const id of d.enforced) assert.match(id, /^zin_[a-z0-9_]+$/);
});
