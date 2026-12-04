// Tests for the Waking (modules/mech_waking.mjs, docs/specs/04_mechanics/the_waking.md): the count of the world's dead, the stages that
// unbind Umbravel's host, the feed of the hosts, the deeds, the living's answers, the beasts' hook, and the build check checks/waking.mjs.
// They build only the Zol slice (which builds the Waking). Run: node --test tools/content/mech_waking.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { countryTable } from './lib/roster.mjs';
import { Staged } from './lib/core.mjs';
import { buildZol } from './modules/mech_zol.mjs';
import { FEEDING_WORDS } from './modules/mech_waking.mjs';
import { checkWaking } from './checks/waking.mjs';
import { soldierRate } from './lib/manpower.mjs';

const countries = countryTable();
const D = JSON.parse(readFileSync(new URL('./data/mech_waking.json', import.meta.url), 'utf8'));
const ZOL = countries.find(c => c.name === 'Umbravel').tag;
const BLO = countries.find(c => c.name === 'Bloody Forest').tag;
const staged = new Staged();
const zol = await buildZol(staged, { countries });
const text = rel => { assert(staged.files.has(rel), `missing ${rel}`); return staged.files.get(rel).toString('utf8').replace(/^﻿/, ''); };
const block = (src, name) => { const i = src.indexOf(`${name} = {`); assert(i >= 0, name); let d = 0, j = src.indexOf('{', i); const s = j; for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}' && --d === 0) break; } return src.slice(s, j); };
const eff = text('common/scripted_effects/zin_waking.txt'), trig = text('common/scripted_triggers/zin_waking.txt');
const zolEff = text('common/scripted_effects/zin_mistake.txt'), zolTrig = text('common/scripted_triggers/zin_mistake.txt');

test('Every number is a script constant of data/mech_waking.json, and the thresholds rise', () => {
  const c = text('common/script_constants/zin_waking.txt');
  // the men per dead are companies of the host, scaled by the land company's size (lib/manpower.mjs soldierRate)
  for (const [k, v] of Object.entries(D.constants)) assert(c.includes(`${k} = ${k === 'manpower_per_dead' ? soldierRate(v) : v}`), k);
  const needs = ['need_waking', 'need_servant', 'need_stillness', 'need_silent'].map(k => D.constants[k]);
  assert.deepEqual([...needs].sort((a, b) => a - b), needs);
  assert(!/global\.zin_waking_need_\d = \d/.test(eff), 'the thresholds come from the constants');
});

test('The count: one monthly pass on Umbravel\'s own hook over the rise of every country\'s casualties, weighted', () => {
  const count = block(eff, 'zin_waking_count_dead');
  assert.equal((count.match(/every_country = \{/g) ?? []).length, 1, 'one pass');
  assert(count.includes('set_temp_variable = { zin_wk_d = casualties_k }') && count.includes('subtract_from_temp_variable = { zin_wk_d = zin_dead_seen_k }'), 'the rise since last month');
  for (const k of ['weight_dark', 'weight_dishonour', 'share_burned', 'share_quarter']) assert(count.includes(`constant:zin_waking.${k}`), k);
  assert(block(zolEff, 'zin_zol_monthly').includes('zin_waking_monthly = yes'), 'the Zol month runs the count');
  const on = text('common/on_actions/zin_waking.txt');
  assert(!/\bon_(monthly|weekly|daily) = \{/.test(on), 'no world-iterating on_action');
  assert(on.includes(`on_monthly_${BLO} = {`), 'the beasts\' month runs on the Bloody Forest\'s own tag');
  assert(block(eff, 'zin_waking_startup').includes('every_country = { set_variable = { zin_dead_seen_k = casualties_k } }'), 'the dead before the first day are not counted');
});

test('The deeds the engine reports add their dead and taint the oath-breaker', () => {
  const on = text('common/on_actions/zin_waking.txt');
  for (const hook of ['on_declare_war', 'on_capitulation', 'on_annex', 'on_civil_war_end']) assert(on.includes(`${hook} = {`), hook);
  assert(/on_declare_war = \{[\s\S]*?has_non_aggression_pact_with = FROM[\s\S]*?has_guaranteed = FROM[\s\S]*?is_in_faction_with = FROM[\s\S]*?zin_waking_dishonour = yes/.test(on));
  assert(trig.includes('any_enemy_country = { has_country_flag = zin_waking_dishonoured }'), 'every death in a dishonoured war weighs more, on both sides');
});

test('Bound until it wakes: the rising waits for the Waking, the servant for the second stage, and history keeps its dates', () => {
  const rise = block(zolTrig, 'zin_zol_can_rise');
  assert(rise.includes('has_global_flag = zin_waking_1') && rise.includes('zin_waking_hastened_ready = yes'));
  assert(!rise.includes('zin_mistake_power'), 'power no longer opens the rising');
  assert(block(zolTrig, 'zin_kusven_can_come_forth').includes('has_global_flag = zin_waking_2'));
  assert(block(zolEff, 'zin_zol_startup_values').includes('can_not_declare_war = yes'));
  assert(block(zolEff, 'zin_zol_ai_catch_ups').includes('set_temp_variable = { zin_arg_stage = 1 }'));
  assert(block(zolEff, 'zin_zol_weekly_manifest').includes('set_temp_variable = { zin_arg_stage = 2 }'));
  const stage = block(eff, 'zin_waking_update_stage');
  for (const n of [1, 2, 3, 4]) assert(stage.includes(`set_global_flag = zin_waking_${n}`), `stage ${n}`);
  assert(stage.includes('zin_world_add_gathering_dark = yes'), 'every stage gathers the dark');
  // the next threshold is the first one not yet reached
  assert(/if = \{\s*limit = \{ NOT = \{ has_global_flag = zin_waking_1 \} \}\s*set_variable = \{ global\.zin_waking_next = global\.zin_waking_need_1 \}/.test(stage));
});

test('Hosts are bought with the dead, never with living manpower; the feed turns the hoard into ranks and bonds', () => {
  const feed = block(eff, 'zin_war_feed_deathless');
  assert(feed.includes('constant:zin_waking.flow_share') && feed.includes('add_manpower = zin_wk_m') && feed.includes('type = zin_deathless_equipment'));
  const pending = readFileSync(new URL('./data/pending_names.json', import.meta.url), 'utf8');
  assert(!pending.includes('zin_war_feed_deathless'), 'the stand-in is gone');
  const dec = text('common/decisions/zin_mistake.txt');
  assert(/zin_zol_raise_a_host = \{[\s\S]*?custom_cost_trigger = \{[\s\S]*?zin_waking_hoard[\s\S]*?zin_waking_spend_hoard = yes/.test(dec));
});

test('Text never says what the dead are to Zol, and the living\'s answers say only what is done and believed', () => {
  for (const [k, v] of Object.entries(zol.waking.loc)) {
    assert(!FEEDING_WORDS.test(v), `${k}: ${v}`);
    assert(!/Kusven|Afrit|Einar|count of the dead/i.test(v), k);
  }
  assert(/fire-keepers/.test(zol.waking.loc.zin_waking_burn_the_fallen_desc), 'pyres are a belief of the Cold Lands');
  const dec = text('common/decisions/zin_waking.txt');
  assert(/zin_waking_burn_the_fallen = \{[\s\S]*?custom_effect_tooltip = zin_waking_burn_tt[\s\S]*?hidden_effect = \{[\s\S]*?zin_waking_burns_dead/.test(dec), 'the weight is hidden');
});

test('The beasts of the Bloody Forest: rare rested night raids from the first day, open invasions only after the Waking', () => {
  // the ruling relayed on 21 November: at war with nobody at the start; at night the beasts eat everyone in a village
  const month = block(eff, 'zin_waking_beasts_month');
  for (const n of [0, 1, 2, 3, 4]) assert(month.includes(`constant:zin_waking.raid_chance_${n}`), n);
  const cut = month.indexOf('constant:zin_waking.invasion_chance_1'), raid = month.slice(0, month.lastIndexOf('zin_waking_beasts_roam = yes', cut));
  assert(!raid.includes('declare_war_on') && raid.includes('NOT = { has_country_flag = zin_beasts_gap }') && raid.includes('id = zin_waking.20'), 'the nights are no war, and a gap rests the forest');
  const invasion = month.slice(month.lastIndexOf('zin_waking_beasts_roam = yes', cut));
  assert(month.indexOf('zin_waking_beasts_roam = yes') < month.indexOf('id = zin_waking.20'), 'the nights wait for the roster');
  assert(invasion.includes(`check_variable = { global.zin_waking_stage > ${D.invasionStage - 1} }`) && invasion.includes('declare_war_on') && D.invasionStage >= 1, 'invasions after the Waking only');
  assert(block(trig, 'zin_waking_beasts_roam').includes('has_country_flag = zin_beasts_of_zol'));
  assert(block(trig, 'zin_waking_village_can_fall').includes('has_country_flag = zin_waking_20_rest'), 'the realm rests between villages');
  const ev = text('events/zin_waking.txt');
  const night = ev.slice(ev.indexOf('id = zin_waking.20'));
  assert(night.includes('zin_waking_village_lost = yes') && (night.match(/option = \{/g) ?? []).length === 3, 'a loss and three choices');
  assert(/add_political_power = -\d+/.test(night) && /add_stability = -0\.\d+/.test(night) && night.includes('damage_building'), 'each choice has a cost');
  const lost = block(eff, 'zin_waking_village_lost');
  assert(lost.includes('constant:zin_event_rest.zin_waking_20') && lost.includes('add_manpower = zin_wk_p'));
});

test('The build check passes on the built slice and finds planted faults', () => {
  const files = new Map(staged.files);
  const oob = `units = {\n${Array(D.oob.minDivisions).fill('\tdivision = { name = "x" division_template = "The Deathless Host" }').join('\n')}\n\tdivision_template = { regiments = { zin_zol_deathless = { x = 0 y = 0 } } }\n}\n`;
  files.set(`history/units/${ZOL}_world.txt`, Buffer.from(oob));
  assert.deepEqual(checkWaking(files, D, ZOL).errors, []);
  const bad = new Map(files);
  bad.set(`history/units/${ZOL}_world.txt`, Buffer.from('units = {\n\tdivision_template = { regiments = { zin_men_levy = { x = 0 y = 0 } } }\n}\n'));
  bad.set('common/scripted_triggers/zin_mistake.txt', Buffer.from('zin_zol_can_rise = {\n\talways = yes\n}\n'));
  bad.set('localisation/english/zin_waking_l_english.yml', Buffer.from('l_english:\n zin_x: "The souls go north."\n'));
  const errors = checkWaking(bad, D, ZOL).errors.join('\n');
  for (const kind of ['host: Umbravel starts with 0', 'not one of the dead', 'bound: zin_zol_can_rise', 'secret: zin_x']) assert(errors.includes(kind), kind);
});
