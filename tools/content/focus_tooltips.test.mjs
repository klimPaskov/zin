// Tests of checks/focus_tooltips.mjs and of the focus compiler's player-visible conditions (owner ruling of 21 November 2026:
// unavailable focuses say why; CLAUDE.md section 2 rule 7).
import test from 'node:test';
import assert from 'node:assert/strict';
import { checkFocusTooltips } from './checks/focus_tooltips.mjs';
import { visibleConditionLines, COND_TEXT } from './modules/focus_compiler.mjs';

const tree = entries => new Map(Object.entries(entries).map(([k, v]) => [k, Buffer.from(v)]));
const focusFile = available => `focus_tree = {\n\tid = t\n\tfocus = {\n\t\tid = t_a\n\t\tavailable = {\n${available}\n\t\t}\n\t\tallow_branch = {\n\t\t\thas_country_flag = hidden_branch_flag\n\t\t}\n\t}\n}\n`;
const TRIGGERS = 'zin_court_ready = {\n\thas_country_flag = zin_court\n}\n';
const rules = (available, loc = '') => checkFocusTooltips(tree({ 'common/national_focus/t.txt': focusFile(available), 'common/scripted_triggers/t.txt': TRIGGERS, 'localisation/english/t_l_english.yml': `﻿l_english:\n${loc}` })).errors.map(e => e.rule);

test('A raw flag, variable or scripted trigger in a visible block fails; the same inside a custom tooltip or hidden_trigger passes', () => {
  assert.deepEqual(rules('\t\t\thas_global_flag = zin_golden_king_dead'), ['raw_flag']);
  assert.deepEqual(rules('\t\t\tcheck_variable = { zin_court_corruption < 51 }'), ['raw_variable']);
  assert.deepEqual(rules('\t\t\tzin_court_ready = yes'), ['scripted_trigger']);
  assert.deepEqual(rules('\t\t\tOR = {\n\t\t\t\tNOT = { has_country_flag = zin_x }\n\t\t\t}'), ['raw_flag']);
  assert.deepEqual(rules('\t\t\tcustom_trigger_tooltip = {\n\t\t\t\ttooltip = t_tt\n\t\t\t\thas_global_flag = zin_golden_king_dead\n\t\t\t\tzin_court_ready = yes\n\t\t\t}'), []);
  assert.deepEqual(rules('\t\t\thidden_trigger = {\n\t\t\t\tcheck_variable = { zin_x > 1 }\n\t\t\t}'), []);
  assert.deepEqual(rules('\t\t\thas_completed_focus = t_b\n\t\t\thas_war = yes'), []);
});

test('A localised flag is allowed, and allow_branch is never checked', () => {
  assert.deepEqual(rules('\t\t\thas_country_flag = zin_named', ' zin_named: "The realm has been named"\n'), []);
  assert.deepEqual(rules('\t\t\thas_completed_focus = t_b'), [], 'the flag in allow_branch is not a problem');
});

test('The compiler words a flag, a negated flag, a variable, a story date and a scripted trigger with the table, and leaves engine-worded conditions alone', () => {
  const C = { tree: { id: 'aenor' }, loc: {}, raw: 0, tags: new Map([['Aenor', 'AEN']]) };
  const lines = c => visibleConditionLines(c, C).join('\n');
  assert.match(lines({ global_flag: 'zin_golden_king_dead' }), /^custom_trigger_tooltip = \{\n\ttooltip = zin_aenor_cond_global_zin_golden_king_dead\n\thas_global_flag = zin_golden_king_dead\n\}$/);
  assert.equal(C.loc.zin_aenor_cond_global_zin_golden_king_dead, COND_TEXT.global.zin_golden_king_dead[0]);
  assert.match(lines({ not: [{ global_flag: 'zin_golden_king_dead' }] }), /tooltip = zin_aenor_cond_global_zin_golden_king_dead_not\n\tNOT = \{\n\t\thas_global_flag = zin_golden_king_dead/);
  assert.equal(C.loc.zin_aenor_cond_global_zin_golden_king_dead_not, 'The Golden King still lives');
  lines({ variable: { name: 'zin_court_corruption', below: 51 } });
  assert.equal(C.loc.zin_aenor_cond_var_zin_court_corruption_below_51, "The court's corruption is below 51");
  lines({ check: 'zin_aenor_council_dominant' });
  assert.equal(C.loc.zin_aenor_cond_check_zin_aenor_council_dominant, 'Temple Favour at court is 70 or more');
  assert.match(lines({ after: '1750.3.1' }), /tooltip = zin_aenor_cond_after_1750_3_1\n\tOR = \{/);
  assert.match(C.loc.zin_aenor_cond_after_1750_3_1, /^From 1 .+ 4A 1750 \(at the standard story pace\)$/);
  assert.equal(lines({ at_war: true }), 'has_war = yes');
  assert.match(lines({ or: [{ at_war: true }, { global_flag: 'zin_war_of_last_crowns' }] }), /^OR = \{\n\thas_war = yes\n\tcustom_trigger_tooltip = \{/);
});

test('A regional tree never names the Deliverer, and the Cold Lands never name the stranger, in a tooltip', () => {
  const regional = { tree: { id: 'regional_alerhia' }, loc: {}, raw: 0 }, cold = { tree: { id: 'shared_cold_lands' }, loc: {}, raw: 0 };
  visibleConditionLines({ global_flag: 'zin_afrit_dead' }, regional);
  visibleConditionLines({ global_flag: 'zin_einar_named' }, cold);
  assert.doesNotMatch(Object.values(regional.loc).join(' '), /Deliverer/);
  assert.doesNotMatch(Object.values(cold.loc).join(' '), /stranger/i);
});

test('Every sentence of the table is a full sentence without a raw identifier', () => {
  for (const kind of ['flags', 'global', 'checks', 'raw']) for (const [k, v] of Object.entries(COND_TEXT[kind])) {
    assert.equal(v.length, 2, `${kind} ${k}`);
    assert(v[0], `${kind} ${k} has a sentence`);
    for (const s of v.filter(Boolean)) assert.doesNotMatch(s, /\bzin_|_[a-z]+_|^[a-z]/, `${kind} ${k}: ${s}`);
  }
  for (const [k, v] of Object.entries(COND_TEXT.variables)) assert.match(v, /^[A-Z]/, k);
});
