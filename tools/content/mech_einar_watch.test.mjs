// The watch on Einar (mech_einar_watch.mjs, einar_watch.md, K131), tranche T1: sight.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { countryTable } from './lib/roster.mjs';
import { render } from './lib/mech_journey_lib.mjs';
import { buildEinarWatch, watchScripts, ARRAY } from './modules/mech_einar_watch.mjs';
import { buildEinarJourney } from './modules/mech_einar.mjs';

const DATA = JSON.parse(readFileSync(new URL('./data/mech_watch.json', import.meta.url), 'utf8'));
const TAG = { nether: 'NET', worshipdom: 'WOR', galaElves: 'GAA', magicalForest: 'MAG', mirolon: 'MIR', selen: 'SEL', andosEnda: 'ANE', alerhia: 'ALR', nurlaeth: 'UNS' };
const S = watchScripts({ data: DATA, TAG });
const body = name => render([...S.effects, ...S.triggers].find(d => d.name === name).body);

async function built() {
  const staged = new Staged();
  const r = await buildEinarWatch(staged, { countries: countryTable() });
  return { staged, r, text: rel => staged.files.get(rel).toString('utf8') };
}

test('the watch builds its files from the roster', async () => {
  const { r } = await built();
  assert.deepEqual(r.tags, TAG);
  for (const f of ['common/script_constants/zin_watch.txt', 'common/scripted_effects/zin_watch.txt', 'common/scripted_triggers/zin_watch.txt', 'events/zin_watch.txt',
    'common/decisions/zin_watch.txt', 'common/decisions/categories/zin_watch.txt', 'common/on_actions/zin_watch.txt', 'common/scripted_localisation/zin_watch.txt', 'interface/zin_watch.gfx'])
    assert.ok(r.files.includes(f), f);
});

test('every number in the scripts is a script constant (structural values excepted)', () => {
  // Allowed literals: 0, 1 and 2 (counters, flags, the argument values of the two tales), -1 (no live thread), 100 (the roll's scale),
  // comparisons with the journey's stage counter (story facts: stage 8 his warnings, stage 9 his army), the blow and result enums
  // (zin_arg_kind, global.zin_watch_last_result), the stop and stage ids of the map (zin_arg_stop, zin_arg_leg, global.zin_watch_stop; K133), the prison garrison pasted into has_army_size (a number-only field), and the net line pasted into network_strength (a number-only field).
  const allowed = new Set(['0', '1', '2', '-1', '100', '1000', String(DATA.constants.net_line)]);
  for (const d of [...S.effects, ...S.triggers]) {
    const text = render(d.body).split('\n').filter(l => !l.trim().startsWith('#')).join('\n').replace(/\[[^\]]*\]/g, '').replace(/zin_watch\.\d+/g, '').replace(/global\.zin_einar_stage [<>=] \d+/g, '').replace(/zin_arg_kind = \d+/g, '').replace(/zin_arg_(?:leg|stop) = \d+/g, '').replace(/global\.zin_watch_stop > \d+/g, '').replace(/global\.zin_watch_stop(_order)? = \d+/g, '').replace(/global\.zin_watch_last_result [<>=] \d+/g, '').replace(/size > \d+/g, '').replace(/zin_(watch_delay|arg)_source = \d+/g, '').replace(/zin_watch_pending_src = \d+/g, '');
    for (const m of text.matchAll(/(?<![\w.:])-?\d+(?![\w.])/g)) assert.ok(allowed.has(m[0]), `${d.name}: literal ${m[0]}`);
  }
});

test('no part of the timed path reads every country', () => {
  for (const name of ['zin_watch_pulse', 'zin_watch_tend', 'zin_watch_recompute_threads', 'zin_watch_new_leg', 'zin_watch_send_tidings', 'zin_watch_join', 'zin_watch_leave'])
    assert.ok(!/\b(every|any|random)_country\b/.test(body(name)), name);
  // the tale is a one-shot news to the lands near his road, twice a game at most
  assert.match(body('zin_watch_pulse'), /zin_watch_tale_1[\s\S]*zin_watch_tale_2/);
  assert.match(body('zin_watch_pulse'), new RegExp(`for_each_scope_loop = \\{\\s*array = ${ARRAY.replace('.', '\\.')}`));
});

test('a full array admits no new AI watcher and always a human', () => {
  assert.match(body('zin_watch_join'), /OR = \{ is_ai = no check_variable = \{ global\.zin_watchers\^num < constant:zin_watch\.watchers_cap \} \}/);
});

test('a cut thread lets the picture fade until the realm leaves the watch', () => {
  // The decay rule of zin_watch_tend, modelled with the data constants: no live thread, tidings ageing one pulse at a time.
  const C = DATA.constants;
  let clarity = C.trail_line, day = 0, pulses = 0;
  while (clarity > 0 && pulses < 100) { day += 7; pulses++; clarity -= C.decay_base + Math.round(day / C.decay_age_days); }
  assert.ok(pulses < 20, `a watcher with Trail clarity and no thread leaves within ${pulses} pulses`);
  assert.match(body('zin_watch_tend'), /else = \{[\s\S]*decay_age_days[\s\S]*decay_base[\s\S]*subtract_from_variable = \{ zin_watch_clarity = zin_watch_age \}/);
  assert.match(body('zin_watch_tend'), /zin_watch_clarity < 1 \} \}\s*add_to_temp_array = \{ array = zin_watch_drop value = THIS \}/);
  assert.match(body('zin_watch_pulse'), /for_each_scope_loop = \{\s*array = zin_watch_drop\s*zin_watch_leave = yes/);
  assert.match(body('zin_watch_leave'), /remove_from_array = \{ array = global\.zin_watchers value = THIS \}/);
});

test('tidings travel: each live thread sets a delay, the host hears at once, the rest by a delayed delivery', () => {
  const rt = body('zin_watch_recompute_threads');
  for (const t of DATA.threads.filter(x => x.key !== 'seer')) {
    assert.ok(rt.includes(`set_country_flag = zin_watch_thread_${t.key}`), t.key);
    if (t.delay) assert.ok(rt.includes(`constant:zin_watch.${t.delay}`), t.delay);
  }
  assert.match(body('zin_watch_send_tidings'), /zin_watch_delay = 0 \} \}\s*zin_watch_receive_now = yes/);
  assert.match(body('zin_watch_post_tidings'), /country_event = \{ id = zin_watch\.1 days = \[D\] \}/);
  assert.match(body('zin_watch_receive_tidings'), /NOT = \{ check_variable = \{ global\.zin_einar_clock < zin_watch_pending_due \} \}/);
});

test('the journey drives the watch: pulse, moves and the open road', async () => {
  const staged = new Staged();
  await buildEinarJourney(staged, { countries: countryTable(), einar: { hostFlag: false } });
  const fx = staged.files.get('common/scripted_effects/zin_einar.txt').toString('utf8');
  const block = name => { const i = fx.indexOf(`\n${name} = {`); return fx.slice(i, fx.indexOf('\n}', i)); };
  assert.ok(block('zin_einar_pulse').includes('zin_watch_pulse = yes'));
  for (const name of ['zin_einar_set_host', 'zin_einar_clear_host', 'zin_einar_advance_stage']) assert.ok(block(name).includes('zin_watch_new_leg = yes'), name);
  assert.match(block('zin_einar_check_advance'), /limit = \{ zin_watch_road_open = yes \}/);
});

test('every text, event, decision and sprite the watch names is defined', async () => {
  const { r, text } = await built();
  const loc = r.localisation;
  for (const id of Object.keys(DATA.events).filter(id => !DATA.events[id].hidden)) for (const suf of ['t', 'd']) assert.ok(loc[`zin_watch.${id}.${suf}`], `zin_watch.${id}.${suf}`);
  for (const id of Object.keys(DATA.decisions)) { assert.ok(loc[id]); assert.ok(loc[`${id}_desc`]); }
  const all = [text('events/zin_watch.txt'), text('common/decisions/zin_watch.txt'), text('common/decisions/categories/zin_watch.txt')].join('\n');
  for (const m of all.matchAll(/(?:tooltip|custom_effect_tooltip) = (zin_watch_tt_\w+)/g)) assert.ok(loc[m[1]], m[1]);
  const gfx = text('interface/zin_watch.gfx');
  // two chain events use existing beat pictures of interface/zin_event_pictures.gfx (data.art.external_events)
  const external = readFileSync(new URL('../../interface/zin_event_pictures.gfx', import.meta.url), 'utf8');
  const ext = new Set(DATA.art.external_events.keys.map(k => `GFX_zin_evt_${k}`));
  for (const m of all.matchAll(/\b(GFX_\w+)/g)) assert.ok(ext.has(m[1]) ? external.includes(`"${m[1]}"`) : gfx.includes(`"${m[1]}"`), m[1]);
  for (const m of text('common/scripted_localisation/zin_watch.txt').matchAll(/localization_key = (\w+)/g)) assert.ok(loc[m[1]], m[1]);
  // the knowledge rule: no player text of the watch names him outright except the Name's own reveal
  for (const [key, v] of Object.entries(loc)) if (!['zin_loc_einar_named', 'zin_loc_einar_named_start', 'zin_loc_einar_named_title', 'zin_watch.5.d'].includes(key)) assert.ok(!/\bEinar\b/.test(v), key);
  // The byname ladder in three forms (mid-sentence, sentence start, window title) over the same triggers; the stranger is title-cased in a title.
  const sl = text('common/scripted_localisation/zin_watch.txt');
  for (const form of ['', '_start', '_title']) assert.match(sl, new RegExp(`name = zin_loc_einar${form}\\n`), `zin_loc_einar${form}`);
  assert.equal(loc.zin_loc_einar_stranger_start, 'The man from the ice');
  assert.equal(loc.zin_loc_einar_stranger_title, 'the Man from the Ice');
});

test('the Nether holds the Name from the start, and the Chronicle reads the Name', async () => {
  const { text } = await built();
  // K133: no one holds the Name before the naming at Gala; the Nether knows only that an heir lives, and learns the name at the naming
  assert.match(text('common/on_actions/zin_watch.txt'), /NET = \{\s*set_country_flag = zin_watch_heir_lives/);
  assert.match(body('zin_watch_grant_name'), /limit = \{ has_global_flag = zin_einar_named NOT = \{ has_country_flag = zin_watch_knows_name \} \}/);
  assert.match(body('zin_watch_pulse'), /has_global_flag = zin_einar_named NOT = \{ has_global_flag = zin_watch_naming_told \}[\s\S]*NET = \{\s*zin_watch_grant_name = yes/);
  for (const d of [...S.effects, ...S.triggers]) if (d.name !== 'zin_watch_grant_name') assert.ok(!render(d.body).includes('set_country_flag = zin_watch_knows_name'), `${d.name} grants the Name only through zin_watch_grant_name`);
  const chronicle = readFileSync(new URL('./modules/chronicle.mjs', import.meta.url), 'utf8');
  assert.match(chronicle, /T\('zin_chr_heir_known', `OR = \{\\n\\thas_country_flag = zin_watch_knows_name/);
});

// ---------------------------------------------------------------------------------------------------- T3: aid, bend and the Whisper-Fair
const decisionBlock = (text, id) => { const i = text.indexOf(`\n\t${id} = {`); assert.ok(i >= 0, id); let depth = 0, j = text.indexOf('{', i); for (; j < text.length; j++) { if (text[j] === '{') depth++; else if (text[j] === '}' && --depth === 0) break; } return text.slice(i, j + 1); };

test('T3: every aid and bend act has a real cost and the per-leg rule', async () => {
  const { text } = await built();
  const dec = text('common/decisions/zin_watch.txt');
  const costly = /\bcost = \d|add_equipment_to_stockpile = \{ type = \w+ amount = -|add_command_power = -|add_manpower = -|add_stability = -|army_experience = -/;
  for (const id of ['zin_watch_shelter', 'zin_watch_lend_escort', 'zin_watch_send_ships', 'zin_watch_send_healers', 'zin_watch_send_guides', 'zin_watch_gifts', 'zin_watch_send_companion', 'zin_watch_lay_ghost',
    'zin_watch_invite', 'zin_watch_close_fords', 'zin_watch_summon', 'zin_watch_hold_passes', 'zin_watch_offer_tidings', 'zin_watch_sell_lie', 'zin_watch_nether_price'])
    assert.match(decisionBlock(dec, id), costly, id);
  for (const id of ['zin_watch_lend_escort', 'zin_watch_send_ships', 'zin_watch_send_guides', 'zin_watch_gifts', 'zin_watch_invite', 'zin_watch_close_fords', 'zin_watch_summon', 'zin_watch_hold_passes'])
    assert.match(decisionBlock(dec, id), /has_country_flag = zin_watch_acted_this_leg/, `${id}: once per leg`);
  assert.match(decisionBlock(dec, 'zin_watch_lend_escort'), /global\.zin_watch_escorts < constant:zin_watch\.escorts_cap/);
  assert.match(body('zin_watch_leg_reset'), /set_variable = \{ global\.zin_watch_escorts = 0 \}[\s\S]*zin_watch_rebuild_ward = yes/);
  assert.match(body('zin_watch_new_leg'), /zin_watch_leg_reset = yes/);
});

test('T3 and T4: targeted decisions use only the bounded arrays; the Fair never sells to oneself or a bound realm, never oneself or a bound realm for a sale', async () => {
  const { text } = await built();
  const dec = text('common/decisions/zin_watch.txt');
  for (const m of dec.matchAll(/target_trigger = \{/g)) {
    const before = dec.slice(Math.max(0, m.index - 400), m.index);
    assert.match(before, /target_array = (global\.zin_watchers|global\.zin_watch_friends|zin_watch_debtors)/);
  }
  for (const id of ['zin_watch_offer_tidings', 'zin_watch_sell_lie']) {
    const b = decisionBlock(dec, id);
    assert.match(b, /FROM = \{\s*NOT = \{\s*tag = ROOT/, `${id}: not oneself`);
    assert.match(b, /NOT = \{\s*is_subject_of = ROOT/, `${id}: not one's subject`);
  }
});

test('T3: a bought lie is believed, and true tidings unmask the seller', () => {
  assert.match(body('zin_watch_receive_tidings'), /zin_watch_pending_lie[\s\S]*set_country_flag = zin_watch_bought_lie[\s\S]*zin_watch_lied_by = zin_watch_pending_by[\s\S]*else = \{\s*zin_watch_true_news = yes/);
  assert.match(body('zin_watch_true_news'), /zin_watch_bought_lie[\s\S]*set_country_flag = zin_watch_false_tongue[\s\S]*modifier = zin_watch_false_tongue/);
  assert.match(body('zin_watch_lay_ghost_trail'), /NOT = \{ zin_einar_friend = yes \}[\s\S]*ghost_line[\s\S]*zin_watch_caught_liar[\s\S]*zin_watch_on_ghost_trail/);
});

test('T3: the Nether will not sell to the Deliverer and feeds the dark', async () => {
  const { text } = await built();
  const b = decisionBlock(text('common/decisions/zin_watch.txt'), 'zin_watch_nether_price');
  assert.match(b, /tooltip = zin_watch_tt_not_deliverer\s*NOT = \{\s*tag = WOR/);
  assert.match(b, /zin_world_add_gathering_dark = yes/);
  assert.match(b, /tooltip = zin_watch_tt_after_naming\s*has_global_flag = zin_einar_named/);
  assert.ok(!/zin_einar_stage < 5/.test(b), 'K133: the Nether sells the Name only after the naming');
});

// ---------------------------------------------------------------------------------------------------- T4: strike, the captive and the fall
test('T4: every strike result is a weighted branch, and a stale or false picture lands on nothing', () => {
  const b = body('zin_watch_resolve_strike');
  for (const w of ['zin_w_unseen', 'zin_w_seen', 'zin_w_wounded', 'zin_w_companion', 'zin_w_taken', 'zin_w_slain']) assert.ok(b.slice(b.indexOf('random_list = {')).includes(`${w} = {`), w);
  assert.match(b, /zin_watch_on_ghost_trail[\s\S]*zin_watch_seen_leg = global\.zin_watch_leg[\s\S]*set_variable = \{ global\.zin_watch_last_result = 0 \}/);
  assert.match(b, /NOT = \{ check_variable = \{ zin_arg_kind = 2 \} \} zin_watch_capture_allowed = yes/, 'knives never take him');
  assert.match(b, /NOT = \{ check_variable = \{ zin_arg_kind = 3 \} \} zin_watch_lethal_allowed = yes/, 'the snatch never kills him');
});

test('T4: the AI never kills him on the historical path before stage 9, and never under Historical or Sacred', () => {
  const b = body('zin_watch_lethal_allowed');
  assert.match(b, /NOT = \{ has_game_rule = \{ rule = zin_rule_einar_fate option = SACRED \} \}/);
  assert.match(b, /option = OPEN \}\s*check_variable = \{ global\.zin_einar_stage > 7 \}\s*NOT = \{ zin_einar_historical = yes \}/);
  assert.match(b, /global\.zin_einar_stage > 8 \}\s*NOT = \{ has_game_rule = \{ rule = zin_rule_einar_fate option = HISTORICAL \} \}/);
  assert.match(body('zin_watch_capture_allowed'), /NOT = \{ has_game_rule = \{ rule = zin_rule_einar_fate option = HISTORICAL \} \}\s*NOT = \{ zin_einar_historical = yes \}/);
});

test('T4: the watch reaches the lost heir through one effect only', () => {
  const callers = [...S.effects].filter(d => render(d.body).includes('zin_einar_lose_heir = yes')).map(d => d.name);
  assert.deepEqual(callers, ['zin_watch_fall']);
  assert.ok(![...S.effects, ...S.triggers].some(d => render(d.body).includes('set_global_flag = zin_einar_lost')));
});

test('T4: the rule, the escape and the stage 7 ambush are wired', async () => {
  const { text } = await built();
  const rule = text('common/game_rules/zin_watch.txt');
  assert.match(rule, /zin_rule_einar_fate = \{[\s\S]*default = \{\s*name = OPEN/);
  for (const o of ['HISTORICAL', 'MERCILESS', 'SACRED']) assert.match(rule, new RegExp(`name = ${o}`));
  const ev = text('events/zin_watch.txt');
  // the escape is a scheduled check on the captor at the journey pulse (lead disposition), never an engine mean-time event
  assert.ok(!ev.includes('mean_time_to_happen'));
  assert.match(body('zin_watch_captive_tick'), /var:global\.zin_watch_captor = \{\s*zin_watch_escape_check = yes/);
  assert.match(body('zin_watch_escape_check'), /escape_base_pm[\s\S]*country_event = \{ id = zin_watch\.28 \}/);
  assert.match(body('zin_watch_resolve_strike') + render(S.triggers.find(t => t.name === 'zin_watch_in_reach').body), /any_neighbor_country = \{ zin_einar_is_host = yes \}/);
  const staged = new Staged();
  await buildEinarJourney(staged, { countries: countryTable(), einar: { hostFlag: false } });
  assert.match(staged.files.get('common/scripted_effects/zin_einar.txt').toString('utf8'), /zin_einar_ambush_resolved = \{[\s\S]*zin_watch_canon_ambush = yes/);
});

test('T3 (lead disposition): at the Fair the seller names the ask and the buyer accepts or refuses', async () => {
  const { text } = await built();
  const ev = text('events/zin_watch.txt');
  const e14 = ev.slice(ev.indexOf('id = zin_watch.14'));
  for (const n of [1, 2, 3]) assert.ok(e14.replace(/\s+/g, ' ').includes(`set_variable = { zin_watch_offer_ask = ${n} } country_event = { id = zin_watch.10 }`), `ask ${n}`);
  const e10 = ev.slice(ev.indexOf('id = zin_watch.10'), ev.indexOf('id = zin_watch.14'));
  assert.equal((e10.match(/option = \{/g) || []).length, 2, 'accept or refuse');
  assert.match(text('common/decisions/zin_watch.txt'), /zin_watch_offer_to = FROM \}\s*country_event = \{ id = zin_watch\.14 \}/);
});

// ---------------------------------------------------------------------------------------------------- T4b: the operations
const topBlock = (text, id) => { const i = text.indexOf(`\n${id} = {`); assert.ok(i >= 0, id); let depth = 0, j = text.indexOf('{', i); for (; j < text.length; j++) { if (text[j] === '{') depth++; else if (text[j] === '}' && --depth === 0) break; } return text.slice(i, j + 1); };
test('T4b: the four operations, their phases, text and sprites are defined', async () => {
  const { r, text } = await built();
  const ops = text('common/operations/zin_watch_operations.txt'), phases = text('common/operation_phases/zin_watch_operation_phases.txt'), gfx = text('interface/zin_watch.gfx'), loc = r.localisation;
  for (const f of ['common/operations/zin_watch_operations.txt', 'common/operation_phases/zin_watch_operation_phases.txt', 'common/ai_strategy/zin_watch_operations.txt']) {
    assert.ok(r.files.includes(f), f);
    for (const line of text(f).split('\n').filter(l => /^\s*\w+ = \{$/.test(l) && !/^\t/.test(l))) assert.match(line, /^\w/, `${f}: top-level blocks start at the margin`);
  }
  for (const [key, o] of Object.entries(DATA.t4b.ops)) {
    const b = topBlock(ops, o.id);
    for (const k of ['days', 'network_strength', 'operatives', 'priority']) assert.match(b, new RegExp(`\\n\\t${k} = \\d+`), `${o.id} ${k}`);
    assert.match(b, /allowed = \{\s*has_dlc = "La Resistance"/, o.id);
    assert.match(b, new RegExp(`${o.phase} = \\{ base = 100 \\}`), o.id);
    assert.equal((b.match(/\n\tphases = \{/g) || []).length, 3, `${o.id}: three phase slots`);
    assert.ok(loc[o.id] && loc[`${o.id}_desc`], o.id);
    assert.ok(topBlock(phases, o.phase), o.phase);
    for (const s of ['', '_desc', '_outcome']) assert.ok(loc[`${o.phase}${s}`], `${o.phase}${s}`);
    for (const g of [`GFX_zin_op_watch_${key}`, `GFX_zin_op_watch_${key}_map`, `GFX_zin_phase_watch_${key}`, `GFX_zin_phase_watch_${key}_small`]) assert.ok(gfx.includes(`"${g}"`), g);
    for (const m of b.matchAll(/(?:tooltip|custom_effect_tooltip) = (zin_watch_tt_\w+)/g)) assert.ok(loc[m[1]], m[1]);
  }
});

test('T4b: the operations strike as the decisions do, the agents add their preparation, and the twins are for realms without agents', async () => {
  const { text } = await built();
  const ops = text('common/operations/zin_watch_operations.txt');
  const knives = topBlock(ops, 'operation_zin_knives_in_the_dark'), snatch = topBlock(ops, 'operation_zin_snatch'), shadow = topBlock(ops, 'operation_zin_shadow_the_stranger');
  assert.match(knives, /zin_arg_kind = 2 \}\s*set_temp_variable = \{ zin_arg_bonus = constant:zin_watch\.reach_op \}\s*zin_watch_resolve_strike = yes/);
  assert.match(snatch, /zin_arg_kind = 3 \}\s*set_temp_variable = \{ zin_arg_bonus = constant:zin_watch\.reach_op \}\s*zin_watch_resolve_strike = yes/);
  for (const b of [knives, snatch]) for (const t of ['zin_watch_trail_is_fresh', 'zin_watch_in_reach']) assert.ok(b.includes(`${t} = yes`), t);
  assert.ok(knives.includes('zin_watch_lethal_allowed = yes') && snatch.includes('zin_watch_capture_allowed = yes') && snatch.includes('zin_watch_has_prison = yes'));
  assert.match(shadow, /zin_arg_bonus = constant:zin_watch\.mark_op \}\s*zin_watch_shadow = yes/);
  for (const [b, who] of [[knives, 'zin_einar_is_host'], [snatch, 'zin_einar_is_host'], [topBlock(ops, 'operation_zin_free_the_stranger'), 'zin_watch_is_captor']])
    assert.match(b.slice(b.indexOf('requirements')), new RegExp(`FROM = \\{\\s*${who} = yes`), 'cancelled when the target no longer keeps or holds him');
  // the bonus is spent where it is read
  assert.match(body('zin_watch_resolve_strike'), /add_to_temp_variable = \{ zin_watch_reach = zin_arg_bonus \}[\s\S]*set_temp_variable = \{ zin_arg_bonus = 0 \}/);
  assert.match(body('zin_watch_shadow'), /add_to_variable = \{ zin_watch_mark = zin_arg_bonus \}\s*set_temp_variable = \{ zin_arg_bonus = 0 \}/);
  const dec = text('common/decisions/zin_watch.txt');
  for (const id of ['zin_watch_shadow', 'zin_watch_knives']) assert.ok(decisionBlock(dec, id).includes('zin_watch_no_agents = yes'), `${id} is a twin`);
  for (const id of ['zin_watch_ambush', 'zin_watch_snatch', 'zin_watch_rescue']) assert.ok(!decisionBlock(dec, id).includes('zin_watch_no_agents'), `${id} is open to every realm`);
});

test('T4b: the AI runs the operations against whoever keeps or holds him, and never sends knives', async () => {
  const { text } = await built();
  const ai = text('common/ai_strategy/zin_watch_operations.txt');
  assert.match(topBlock(ai, 'zin_watch_ai_shadow'), /operation = operation_zin_shadow_the_stranger[\s\S]*operation_target = var:global\.zin_einar_host/);
  assert.match(topBlock(ai, 'zin_watch_ai_snatch'), /operation_target = var:global\.zin_einar_host/);
  assert.match(topBlock(ai, 'zin_watch_ai_free'), /operation_target = var:global\.zin_watch_captor/);
  assert.ok(topBlock(ai, 'zin_watch_ai_snatch').includes('zin_watch_capture_allowed = yes'), 'the AI respects the capture rule');
  assert.ok(!ai.includes('operation_zin_knives_in_the_dark'));
  for (const id of ['zin_watch_ai_shadow', 'zin_watch_ai_snatch', 'zin_watch_ai_free']) assert.match(topBlock(ai, id), /abort_when_not_enabled = yes/);
});

test('T4b: a captured agent names the realm that struck, and the killer\'s Bloodguilt comes to light', async () => {
  const { text } = await built();
  const on = text('common/on_actions/zin_watch.txt');
  const hook = on.slice(on.indexOf('on_operative_captured'));
  for (const o of Object.values(DATA.t4b.ops)) assert.ok(hook.includes(`operative_leader_operation = ${o.id}`), o.id);
  assert.match(hook, /FROM = \{ has_country_flag = zin_watch_agents_out \}/);
  assert.match(hook, /FROM = \{\s*zin_watch_agents_caught = yes/);
  const caught = body('zin_watch_agents_caught');
  assert.match(caught, /is_in_array = \{ array = global\.zin_watch_strikers value = THIS \}[\s\S]*zin_watch_expose = yes[\s\S]*zin_watch_bloodguilt_known = yes/);
  assert.match(body('zin_watch_agents_out'), /zin_watch_days = constant:zin_watch\.agents_out_days[\s\S]*days = zin_watch_days/);
});

// ---------------------------------------------------------------------------------------------------- K133
test('K133: a realm with no one near him keeps only the Whisper', () => {
  assert.ok(DATA.constants.distant_max < DATA.constants.trail_line, 'the cap is below the Trail line');
  const close = body('zin_watch_follows_close');
  for (const t of ['hearth', 'border', 'net', 'listeners', 'house', 'envoy']) assert.ok(close.includes(`has_country_flag = zin_watch_thread_${t}`), t);
  assert.ok(!close.includes('thread_seer'), 'a seer\'s glimpse is not someone near him');
  assert.match(body('zin_watch_tend'), /NOT = \{ zin_watch_follows_close = yes \}[\s\S]*max = constant:zin_watch\.distant_max/);
});

test('K133: the Hidden Council watches only after the naming, then with the strongest net', async () => {
  assert.match(body('zin_watch_council_barred'), /tag = WOR\s*NOT = \{ has_global_flag = zin_einar_named \}/);
  assert.match(body('zin_watch_join'), /NOT = \{ zin_watch_in_watch = yes \} NOT = \{ zin_watch_council_barred = yes \}/);
  assert.match(body('zin_watch_pulse'), /zin_watch_naming_told[\s\S]*WOR = \{\s*zin_watch_join = yes\s*set_country_flag = zin_watch_house_open\s*set_variable = \{ zin_watch_clarity = constant:zin_watch\.council_clarity \}/);
  assert.ok(DATA.constants.council_clarity > DATA.constants.trail_line, 'the Council enters with the Trail');
  assert.equal(DATA.constants.gain_house, DATA.constants.gain_net); assert.equal(DATA.constants.delay_house, DATA.constants.delay_net);
  const journey = readFileSync(new URL('./modules/mech_einar_scripts.mjs', import.meta.url), 'utf8');
  assert.ok(journey.includes("L('if', 'limit = { zin_watch_council_sees_him = yes }', 'add_to_temp_variable = { eind_str = 1 }')"), 'the stage 7 ambush reads the Council\'s sight');
  const hunt = JSON.parse(readFileSync(new URL('./data/events_world_einar_3.json', import.meta.url), 'utf8')).events.find(e => e.id === 84 && e.picture === 'beat_impostor_hunt');
  assert.deepEqual(hunt.immediate[1].if, ['zin_watch_council_sees_him = yes'], 'the hunt roll reads the Council\'s sight first');
});

test('K133: the map stops: one per place, set when he moves, carried with every picture', () => {
  assert.deepEqual(DATA.stops.map(s => s.id), DATA.stops.map((_, i) => i + 1), 'stops are numbered 1 to n in journey order');
  for (const st of [...new Set(DATA.legs.map(l => l.stage))].filter(st => st < 12)) assert.ok(DATA.stops.some(s => s.stage === st), `stage ${st} has a stop`);
  assert.ok(['magical_lands', 'mirolon'].every(k => DATA.stops.find(s => s.key === k)?.stage === 8), 'stage 8 goes by the Magical Lands and Mirolon');
  assert.match(body('zin_watch_new_leg'), /global\.zin_watch_leg = global\.zin_einar_stage \}\s*zin_watch_set_stop = yes/);
  assert.match(body('zin_watch_canon_ambush'), /zin_watch_set_stop = yes/);
  const set = body('zin_watch_set_stop');
  assert.match(set, /tag = MAG[\s\S]*zin_arg_stop = 13[\s\S]*tag = MIR[\s\S]*zin_arg_stop = 14/);
  for (const name of ['zin_watch_receive_now', 'zin_watch_receive_tidings', 'zin_watch_take_offer', 'zin_watch_make_offer', 'zin_watch_share_with', 'zin_watch_push_tiding'])
    assert.match(body(name), /zin_watch_(seen|pending|offer|tid)_stop/, `${name} carries the stop`);
  assert.match(body('zin_watch_post_tidings'), /zin_watch_pending_stop = global\.zin_watch_stop/);
  // a lie names a stage only: its stop is that stage's first stop
  assert.match(body('zin_watch_make_offer'), /zin_arg_leg = zin_watch_offer_leg \}\s*zin_watch_stop_of_leg = yes\s*set_variable = \{ zin_watch_offer_stop = zin_arg_stop \}/);
  const journey = readFileSync(new URL('./modules/mech_einar_scripts.mjs', import.meta.url), 'utf8');
  assert.ok(journey.includes("'zin_einar_road_runner = yes'"), 'K134: the stage 8 road brings him to the Magical Lands and Mirolon in their turn');
  const ev = JSON.parse(readFileSync(new URL('./data/events_world_einar_3.json', import.meta.url), 'utf8')).events;
  const road = readFileSync(new URL('./modules/mech_einar_road.mjs', import.meta.url), 'utf8');
  assert.ok(road.includes("'set_variable = { global.zin_einar_mirolon_due = global.zin_einar_clock }'"), 'the road leg at Mirolon starts the warning');
  // the warning goes to Mirolon while it stands, else to the realm that shelters its exile court (Volgan retakes it in 4A 1755)
  assert.match(journey, /notFlag\('zin_mirolon_fallen'\)[\s\S]*zin_realm_exile_court[\s\S]*fireVar\('zin_einar_mirolon_court', 171\)/);
  assert.ok(ev.find(e => e.id === 171).desc.some(d => d.if?.includes('has_global_flag = zin_mirolon_fallen')), 'the exile-court variant');
  assert.ok(ev.find(e => e.id === 171).options.find(o => o.hist).effects.includes('zin_einar_set_host = yes'), 'heard at Miherta, he is Mirolon\'s guest');
});
