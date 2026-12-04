// Decision requirements the player can read: modules/decision_conditions.mjs wraps identifier conditions of decisions' available blocks,
// and checks/focus_tooltips.mjs checkDecisionTooltips fails on any left bare (CLAUDE.md section 2 rule 7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyDecisionConditions, statements, DECISION_TEXT, FOCUS_TEXT } from './modules/decision_conditions.mjs';
import { checkDecisionTooltips } from './checks/focus_tooltips.mjs';
import { SECRET_WORDS } from './lib/mech_court_lib.mjs';

const DECISIONS = `zin_test_category = {
	zin_test_decision = {
		visible = { has_country_flag = zin_t_seen }
		available = {
			has_country_flag = zin_t_ready
			NOT = { has_country_flag = zin_t_cd }
			check_variable = { var = global.zin_t_meter value = 30 compare = greater_than_or_equals }
			check_variable = { zin_t_meter > 19.99 }
			zin_t_trigger = yes
			zin_t_worded = yes
			OR = {
				has_global_flag = zin_t_world
				tag = AEN
			}
			has_war = yes
			custom_trigger_tooltip = { tooltip = zin_t_own has_country_flag = zin_t_hidden }
		}
		complete_effect = { set_country_flag = zin_t_cd }
	}
}
`;
const TRIGGERS = `zin_t_trigger = { has_country_flag = zin_t_ready }
zin_t_worded = { custom_trigger_tooltip = { tooltip = zin_t_worded_tt has_country_flag = zin_t_ready } }
`;
const EXTRA = {
  flags: { zin_t_ready: ['The banners are ready', 'The banners are not ready'], zin_t_cd: ['The last muster is still fresh', 'The last muster is long past'] },
  global: { zin_t_world: ['The world has turned', 'The world has not turned'] },
  checks: { zin_t_trigger: ['The test trigger holds', 'The test trigger fails'] },
  variables: { zin_t_meter: 'The test meter' },
};
const staged = () => ({ files: new Map([
  ['common/decisions/zin_test.txt', Buffer.from(DECISIONS)],
  ['common/scripted_triggers/zin_test.txt', Buffer.from(TRIGGERS)],
  ['localisation/english/zin_test_l_english.yml', Buffer.from('﻿l_english:\n zin_t_own:0 "Own"\n')],
]) });

test('statements reads keys, operators and blocks', () => {
  const s = statements('a = b c > 3 d = { e = f } g');
  assert.deepEqual(s.map(x => [x.key, x.op]), [['a', '='], ['c', '>'], ['d', '='], ['g', null]]);
});

test('identifier conditions are wrapped with their sentences and the gate passes after', () => {
  const st = staged();
  assert.ok(checkDecisionTooltips(st.files).errors.length >= 4, 'the gate sees the bare conditions before');
  const r = applyDecisionConditions(st, { extra: EXTRA });
  assert.deepEqual(r.missing, []);
  const out = st.files.get('common/decisions/zin_test.txt').toString();
  assert.match(out, /custom_trigger_tooltip = \{ tooltip = zin_dcond_flag_zin_t_ready has_country_flag = zin_t_ready \}/);
  assert.match(out, /custom_trigger_tooltip = \{ tooltip = zin_dcond_flag_zin_t_cd_not NOT = \{ has_country_flag = zin_t_cd \} \}/);
  assert.match(out, /zin_dcond_var_global_zin_t_meter_greater_than_or_equals_30/);
  assert.match(out, /zin_dcond_var_zin_t_meter_greater_than_or_equals_20/, 'a threshold a hair under a whole number reads as the number');
  assert.match(out, /tooltip = zin_dcond_check_zin_t_trigger zin_t_trigger = yes/);
  assert.match(out, /\n\t\t\tzin_t_worded = yes/, 'a trigger that words itself stays');
  assert.match(out, /OR = \{\n\t\t\t\tcustom_trigger_tooltip = \{ tooltip = zin_dcond_global_zin_t_world/);
  assert.match(out, /\n\t\t\t\ttag = AEN/, 'engine-worded conditions stay');
  assert.match(out, /visible = \{ has_country_flag = zin_t_seen \}/, 'visible is never shown and stays');
  assert.equal(r.keys.get('zin_dcond_flag_zin_t_cd_not'), 'The last muster is long past');
  assert.equal(r.keys.get('zin_dcond_var_zin_t_meter_greater_than_or_equals_20'), 'The test meter is at least 20');
  assert.deepEqual(checkDecisionTooltips(st.files).errors, []);
});

test('a condition with no sentence is reported, not guessed', () => {
  const st = staged();
  const r = applyDecisionConditions(st, { extra: { ...EXTRA, flags: {} } });
  assert.ok(r.missing.some(m => /flag zin_t_ready has no sentence/.test(m)));
  assert.ok(r.missing.some(m => /flag zin_t_cd \(negated\) has no sentence/.test(m)));
});

test('the sentence table keeps the world\'s public voice', () => {
  const all = [DECISION_TEXT, FOCUS_TEXT].flatMap(t => ['flags', 'global', 'checks', 'raw'].flatMap(k => Object.values(t[k] ?? {}).flat())).concat(Object.values(DECISION_TEXT.variables ?? {}));
  for (const s of Object.values(DECISION_TEXT.flags ?? {}).flat().concat(Object.values(DECISION_TEXT.checks ?? {}).flat(), Object.values(DECISION_TEXT.global ?? {}).flat(), Object.values(DECISION_TEXT.raw ?? {}).flat())) {
    assert.ok(!SECRET_WORDS.test(s), `names a secret: ${s}`);
    assert.ok(!/\b(flag|variable|cooldown|timer)\b/i.test(s), `names the implementation: ${s}`);
    assert.ok(!/[§£]/.test(s), `format code: ${s}`);
  }
  assert.ok(all.length > 0);
});

test('a plural noun takes are', () => {
  const st = staged();
  const r = applyDecisionConditions(st, { extra: { ...EXTRA, variables: { zin_t_meter: 'Our stores' }, plural: ['zin_t_meter'] } });
  assert.equal(r.keys.get('zin_dcond_var_zin_t_meter_greater_than_or_equals_20'), 'Our stores are at least 20');
});

test('the gates fail on a tooltip whose text is script', async () => {
  const { checkFocusTooltips: focusGate } = await import('./checks/focus_tooltips.mjs');
  const files = new Map([
    ['localisation/english/x_l_english.yml', Buffer.from('\uFEFFl_english:\n zin_x_raw:0 "custom_trigger_tooltip = { tooltip = a has_country_flag = b }"\n zin_x_ok:0 "The banners are ready"\n')],
    ['common/national_focus/x.txt', Buffer.from('focus_tree = {\n\tfocus = {\n\t\tid = f1\n\t\tavailable = {\n\t\t\tcustom_trigger_tooltip = {\n\t\t\t\ttooltip = zin_x_raw\n\t\t\t\tcustom_trigger_tooltip = { tooltip = a has_country_flag = b }\n\t\t\t}\n\t\t\tcustom_trigger_tooltip = { tooltip = zin_x_ok has_country_flag = c }\n\t\t}\n\t}\n}\n')],
  ]);
  assert.deepEqual(focusGate(files).errors.map(e => `${e.rule} ${e.message.split(' ')[0]}`), ['script_text zin_x_raw']);
});

test('the focus compiler passes a raw snippet that is wholly a tooltip through unwrapped', async () => {
  const { visibleConditionLines } = await import('./modules/focus_compiler.mjs');
  const C = { tree: { id: 'shared_test' }, loc: {}, raw: 0 };
  const lines = visibleConditionLines({ raw: 'custom_trigger_tooltip = {\n\ttooltip = zin_kind_test_tip\n\thas_country_flag = zin_test_flag\n}' }, C);
  assert.equal(lines[0].trim(), 'custom_trigger_tooltip = {');
  assert.ok(lines.some(l => /tooltip = zin_kind_test_tip/.test(l)));
  assert.deepEqual(Object.keys(C.loc), [], 'no sentence of its own');
});

test('a character\'s in-play flag beside has_character is hidden, not worded (modules/late_characters.mjs writes it after the modules)', async () => {
  const { checkDecisionTooltips: gate } = await import('./checks/focus_tooltips.mjs');
  const st = { files: new Map([['common/decisions/zin_x.txt', Buffer.from('zin_x_cat = {\n\tzin_x_send = {\n\t\tavailable = {\n\t\t\tAND = { has_character = zin_sevrin has_global_flag = zin_in_play_sevrin }\n\t\t}\n\t}\n}\n')]]) };
  const r = applyDecisionConditions(st, { extra: EXTRA });
  assert.deepEqual(r.missing, []);
  assert.equal(r.hidden, 1);
  const out = st.files.get('common/decisions/zin_x.txt').toString();
  assert.match(out, /hidden_trigger = \{ has_global_flag = zin_in_play_sevrin \}/);
  assert.match(out, /has_character = zin_sevrin/);
  assert.deepEqual(gate(st.files).errors, []);
});
