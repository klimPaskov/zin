// Einar's uniting: the Oak Oath at the Oath-Oak in Selen (tranche T5 of Aenor's fall; owner K138, K143, K147; plan
// docs/plans/aenor_fall/plan.md section C; design docs/plans/aenor_fall/t5_design.md; proposed working labels). Sixty days after the Return the
// keeper of the Oath-Oak opens the moot (zin_einar.242); the realms of men of the Oath are invited to swear (zin_einar.243), the peoples who are
// not men and Perlona come as allies and the elves, Hirolon and Lerendor as witnesses (zin_einar.244); thirty days later the oath is counted
// (zin_einar.245): The Crowns Together grows with every sworn crown, and with three or more realms under the Lamp the Lamp War is offered
// (zin_einar.246). The Host's decision By the Sword takes a refusing claimant, a Lamp realm on Aenor's land or a realm at war with a sworn crown;
// beaten, it rejoins as a chartered member (never annexed). The coronation seats the sworn crowns (zin_aenor.402, lib/mech_aenor_script.mjs).
// Nothing here runs on a timed every-country pulse: the iterations are one-shot, inside the moot's own events.
//
//   const r = await buildEinarMoot(staged, { countries });   // data: tools/content/data/mech_oak_oath.json
import { L, render, fileText, comment, readJson, makeRoster, Loc } from '../lib/mech_journey_lib.mjs';

export const NS = 'zin_oak';

export function mootScripts({ data, roster, faiths }) {
  const C = data.constants;
  const k = name => { if (!(name in C)) throw new Error(`Unknown oak constant ${name}`); return `constant:${NS}.${name}`; };
  const tag = n => roster.tag(n), AEN = roster.tag('Aenor');
  const effects = [], triggers = [], decisions = [];
  const E = (name, ...body) => effects.push({ name, body });
  const T = (name, ...body) => triggers.push({ name, body });
  const host = 'var:global.zin_einar_host';
  const anyTag = names => L('OR', ...names.map(n => `tag = ${tag(n)}`));

  T('zin_oak_invited', '# The scope is invited to swear: a realm of men of the Oath (or the Cursed Lands and the Bloody Forest), not the Host, not pledged to the Lamp,',
    '# not at war with the Host.',
    'exists = yes', L('OR', 'has_country_flag = zin_fall_realm_of_men', ...data.invitedAlso.map(n => `tag = ${tag(n)}`)),
    L('NOT', 'zin_einar_is_host = yes'), L('NOT', 'has_country_flag = zin_lamp_pledged'), L('NOT', anyTag([...data.allies, ...data.witnesses])),
    L('NOT', L('AND', 'zin_einar_has_host = yes', `has_war_with = ${host}`)));
  T('zin_oak_sword_target', '# The scope may be taken by the sword: a claimant that refused the oak, a realm under the Lamp holding Aenor-cored land, or a refuser at war',
    '# with a sworn crown.',
    'exists = yes', L('NOT', 'has_country_flag = zin_oak_oath_sworn'), L('NOT', 'zin_einar_is_host = yes'),
    L('OR',
      L('AND', 'has_country_flag = zin_oak_refused', 'check_variable = { zin_fall_side = 3 }'),
      L('AND', 'has_country_flag = zin_lamp_pledged', L('any_owned_state', `is_core_of = ${AEN}`)),
      L('AND', 'has_country_flag = zin_oak_refused', L('any_country', 'has_country_flag = zin_oak_oath_sworn', 'has_war_with = PREV'))));
  T('zin_oak_lamp_war_due', '# The Lamp holds three or more realms of men and the moot three or more crowns: the Lamp War may start.',
    'has_global_flag = zin_kingdom_of_light', `check_variable = { global.zin_fall_count_4 > ${C.lamp_war_lamp - 1} }`, `check_variable = { global.zin_oak_sworn > ${C.lamp_war_crowns - 1} }`,
    `${tag(data.lightHub)} = { exists = yes }`);

  E('zin_oak_schedule', '# At the Return: the keeper of the Oath-Oak opens the moot moot_days later (event days take a number, so the value is written in).',
    L('if', `limit = { ${tag(data.keeper)} = { exists = yes has_capitulated = no } }`, L(tag(data.keeper), L('country_event', 'id = zin_einar.242', `days = ${C.moot_days}`))),
    L('else_if', 'limit = { zin_einar_has_host = yes }', L(host, L('country_event', 'id = zin_einar.242', `days = ${C.moot_days}`))));
  E('zin_oak_open', '# The moot opens under the oak: the invitations, the allies and the witnesses; the tally follows tally_days later.',
    'set_global_flag = zin_oak_moot_open', 'set_variable = { global.zin_oak_sworn = 0 }',
    L('every_country', 'limit = { zin_oak_invited = yes }', 'country_event = { id = zin_einar.243 }'),
    L('every_country', L('limit', 'exists = yes', anyTag(data.allies)), 'country_event = { id = zin_einar.244 }'),
    L('every_country', L('limit', 'exists = yes', anyTag(data.witnesses)), 'set_country_flag = zin_oak_witness', 'country_event = { id = zin_einar.244 }'),
    L('if', 'limit = { zin_einar_has_host = yes }', L(host, L('country_event', 'id = zin_einar.245', `days = ${C.tally_days}`))),
    L('else', L('country_event', 'id = zin_einar.245', `days = ${C.tally_days}`)));
  E('zin_oak_reopen_temples', '# Temples the Lamp turned are given back to the faith they had (zin_fall_old_faith, kept by T4).',
    L('if', 'limit = { has_country_flag = zin_temples_turned has_variable = zin_fall_old_faith }',
      'clr_country_flag = zin_faith_deliverer', 'remove_ideas = zin_faith_deliverer',
      ...faiths.filter(f => f.key !== 'deliverer').map(f => L('if', `limit = { check_variable = { zin_fall_old_faith = ${f.id} } }`, `set_country_flag = zin_faith_${f.key}`, ...(f.spirit ? [`add_ideas = zin_faith_${f.key}`] : []), `set_variable = { zin_faith_id = ${f.id} }`)),
      'clr_country_flag = zin_temples_turned', 'clear_variable = zin_fall_old_faith', 'set_country_flag = zin_oak_temples_reopened'));
  E('zin_oak_swear', '# The scope swears under the Oath-Oak: the league, the oath, the Heir allegiance, its temples back, and the union grows.',
    L('if', 'limit = { NOT = { has_country_flag = zin_oak_oath_sworn } }',
      'set_country_flag = zin_oak_oath_sworn', 'clr_country_flag = zin_oak_refused', 'zin_einar_join_coalition = yes', 'add_to_variable = { global.zin_oak_sworn = 1 }',
      L('if', 'limit = { has_country_flag = zin_fall_realm_of_men }', `set_temp_variable = { zin_arg_side = ${data.heirSide.code} }`, 'zin_fall_set_side = yes'),
      'zin_oak_reopen_temples = yes', 'zin_oak_recount = yes'));
  E('zin_oak_witnesses', '# The scope sends witnesses: it rides with the league, and swears nothing.', 'zin_einar_join_coalition = yes');
  E('zin_oak_refuse', '# The scope refuses the oath: it stays free and the heir thinks less of it.',
    'set_country_flag = zin_oak_refused', `set_temp_variable = { zin_arg_value = -${C.refuse_regard} }`, 'zin_einar_add_regard = yes');
  E('zin_oak_recount', '# The Crowns Together: every sworn realm and the Host take defence_each and attack_each for each sworn crown, up to crowns_cap.',
    'set_temp_variable = { zin_oak_n = global.zin_oak_sworn }', `clamp_temp_variable = { var = zin_oak_n min = 0 max = ${k('crowns_cap')} }`,
    'set_temp_variable = { zin_oak_def = zin_oak_n }', `multiply_temp_variable = { zin_oak_def = ${k('defence_each')} }`,
    'set_temp_variable = { zin_oak_att = zin_oak_n }', `multiply_temp_variable = { zin_oak_att = ${k('attack_each')} }`,
    L('every_country', 'limit = { OR = { has_country_flag = zin_oak_oath_sworn zin_einar_is_host = yes } }',
      'set_variable = { zin_oak_defence = zin_oak_def }', 'set_variable = { zin_oak_attack = zin_oak_att }',
      L('if', 'limit = { NOT = { has_dynamic_modifier = { modifier = zin_oak_crowns_together } } }', 'add_dynamic_modifier = { modifier = zin_oak_crowns_together }')));
  E('zin_oak_tally', '# The oath is counted (zin_einar.245): the union is set and, if the Lamp holds three or more realms, the Lamp War is offered.',
    'set_global_flag = zin_oak_oath_counted', 'zin_oak_recount = yes',
    L('if', 'limit = { zin_oak_lamp_war_due = yes }', 'country_event = { id = zin_einar.246 }'));
  E('zin_oak_lamp_war', '# The Host rides against the Lamp: war on the Kingdom of Light, to make its realm a chartered member when it is beaten.',
    L('if', `limit = { ${tag(data.lightHub)} = { exists = yes } NOT = { has_war_with = ${tag(data.lightHub)} } }`,
      `declare_war_on = { target = ${tag(data.lightHub)} type = puppet_wargoal_focus }`, 'set_global_flag = zin_oak_lamp_war'));
  E('zin_oak_sword_capitulated', '# on_capitulation (ROOT capitulated, FROM the winner): a sword target beaten by the Host or a sworn crown rejoins as a chartered member.',
    L('if', `limit = { has_country_flag = zin_oak_sword_marked zin_einar_has_host = yes FROM = { OR = { zin_einar_is_host = yes has_country_flag = zin_oak_oath_sworn } } }`,
      'clr_country_flag = zin_oak_sword_marked', 'set_country_flag = zin_oak_chartered_by_sword',
      L(host, 'white_peace = ROOT', 'puppet = ROOT', 'set_autonomy = { target = ROOT autonomy_state = zin_autonomy_chartered_dominion }')));

  decisions.push(L('zin_einar_host', L('zin_oak_by_the_sword', 'icon = GFX_decision_generic_military', 'allowed = { always = yes }',
    L('target_trigger', L('FROM', 'zin_oak_sword_target = yes')),
    L('visible', 'zin_einar_is_host = yes', 'has_global_flag = zin_oak_moot_open'),
    L('available', L('custom_trigger_tooltip', 'tooltip = zin_oak_tt_sword_target', L('FROM', 'zin_oak_sword_target = yes')), L('NOT', 'has_war_with = FROM')),
    `cost = ${C.sword_cost}`,
    L('complete_effect', 'custom_effect_tooltip = zin_oak_tt_sword', 'create_wargoal = { type = puppet_wargoal_focus target = FROM }',
      L('hidden_effect', L('FROM', 'set_country_flag = zin_oak_sword_marked',
        L('every_neighbor_country', `set_temp_variable = { zin_arg_value = -${C.sword_regard} }`, 'zin_einar_add_regard = yes')),
        `set_temp_variable = { zin_arg_value = ${k('sword_gathering')} }`, 'zin_world_add_gathering_dark = yes')),
    L('ai_will_do', 'base = 5', L('modifier', 'factor = 3', L('FROM', 'has_country_flag = zin_lamp_pledged'))))));
  return { effects, triggers, decisions };
}

export async function buildEinarMoot(staged, { countries }) {
  const data = await readJson('mech_oak_oath.json');
  const game = await readJson('cultures_game.json');
  const faiths = Object.entries(game.faiths).map(([key, f]) => ({ key, id: f.id, spirit: !!f.spirit_desc }));
  if (faiths.some(f => typeof f.id !== 'number')) throw new Error('mech_einar_moot: a faith has no number');
  const roster = makeRoster(countries);
  const S = mootScripts({ data, roster, faiths });
  const files = [];
  const put = (rel, text) => { staged.text(rel, text); files.push(rel); };
  put(`common/script_constants/${NS}.txt`, fileText(comment('Tuning of the Oak Oath (tools/content/data/mech_oak_oath.json).'),
    render(L(NS, L('schema', 'any_key = yes', 'data = fixed_point'), ...Object.entries(data.constants).map(([key, v]) => `${key} = ${v}`)))));
  put(`common/scripted_effects/${NS}.txt`, fileText(comment('Effects of the Oak Oath. Arguments are temporary variables zin_arg_<name> set just before the call.'), ...S.effects.map(d => render(L(d.name, ...d.body)))));
  put(`common/scripted_triggers/${NS}.txt`, fileText(comment('Triggers of the Oak Oath.'), ...S.triggers.map(d => render(L(d.name, ...d.body)))));
  put(`common/decisions/${NS}.txt`, fileText(comment('By the Sword: the Host takes a realm that stands against the crowns (Oak Oath, T5).'), ...S.decisions.map(n => render(n))));
  put(`common/dynamic_modifiers/${NS}.txt`, fileText(comment('The Crowns Together: the variables are set by zin_oak_recount on every sworn realm and the Host.'),
    render(L('zin_oak_crowns_together', 'icon = GFX_idea_zin_bridge_oaths', 'enable = { always = yes }', 'army_defence_factor = zin_oak_defence', 'army_attack_factor = zin_oak_attack'))));
  put(`common/on_actions/${NS}.txt`, fileText(comment('A sword target beaten by the Host or a sworn crown rejoins as a chartered member.'),
    render(L('on_actions', L('on_capitulation', L('effect', 'zin_oak_sword_capitulated = yes'))))));
  const loc = new Loc(NS);
  for (const [key, v] of Object.entries(data.loc)) loc.add(key, v);
  staged.loc(NS, loc.entries);
  files.push(`localisation/english/${NS}_l_english.yml`);
  return { files, effects: S.effects.map(e => e.name), triggers: S.triggers.map(t => t.name) };
}
