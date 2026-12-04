// Streimai, the tide-dwellers: Wreck-Right and the Pilots' Due (docs/specs/04_mechanics/peoples/streimai.md). The tide-folk pilot every
// strait and claim every wreck: a realm that sails their waters pays the pilots' due or its ships suffer; the tide rises on the shores of
// their land until a drowned shore is easier to give up than to keep. The shared tree of the tide halls (the Tide Tally) keeps the halls.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function streimai() {
  const p = new People('streimai', { name: 'the tide halls', spec: 'docs/specs/04_mechanics/peoples/streimai.md' });
  p.const({ tide: 20, due_pp: 3, due_months: 4, salvage_arms: 200 });
  const tide = p.stateValue({ id: 'tide', name: 'The Risen Tide', icon: 'storm_sea', flagAt: [80],
    desc: 'The tide comes higher on this shore every season. The low fields are salt, and the harbour walls are green to the top.',
    mods: { local_supplies: -0.003, local_manpower: -0.003 } });
  const due = p.tie({ id: 'due', name: 'The Pilots\' Due' });
  p.dyn('unpiloted', { name: 'Unpiloted Waters', desc: 'We sail the tide-folk\'s waters without their pilots, and the rocks take their share.', icon: 'shipwreck', lines: [['navy_org_factor', -0.1], ['naval_speed_factor', -0.1]] });
  const reach = 'FROM = {\nNOT = { tag = ROOT }\nzin_pp_fair_target = yes\nNOT = { has_war_with = ROOT }\nany_owned_state = { is_coastal = yes }\n}\nzin_pp_same_land = yes';

  p.category({ title: 'The Tide-Line', icon: 'storm_sea',
    desc: 'What the sea gives up belongs to the tide-folk, and whoever we pilot home pays us. Every realm of our land that sails these waters pays the pilots\' due or loses ships on the rocks. We can raise the tide on any shore of our land; a shore drowned to eighty is easier to give up than to keep.' });

  p.onTied(due, `var:${due.var}_by = { add_political_power = ${p.constants.due_pp} }`, `subtract_from_variable = { ${due.var} = ${p.constants.due_months} }`,
    ifb(lt(due.var, 1), `clear_variable = ${due.var}`, `clear_variable = ${due.var}_by`));

  p.decision({ id: 'pilots', icon: 'anchor_rope', title: 'Offer the Pilots',
    desc: 'Their ships sail our straits. Offer them our pilots, at our price.', rootTrigger: 'has_country_flag = zin_folk_streimai',
    target: `${reach}\nFROM = { NOT = { has_variable = zin_pp_streimai_due_by } NOT = { has_dynamic_modifier = { modifier = zin_pp_streimai_unpiloted } } }`, cost: 10, cooldown: 120,
    effect: [tip('zin_pp_streimai_pilots_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_streimai_pilots_tt: '[From.GetName] pays the pilots\' due for about two years, or its ships sail our waters slower and in worse order for two years.' });

  p.decision({ id: 'salvage', icon: 'shipwreck', title: 'Claim the Wrecks', visible: 'has_country_flag = zin_folk_streimai',
    desc: 'A war is being fought on our seas. The tide brings up what sinks, and the tide is ours.', available: 'custom_trigger_tooltip = { tooltip = zin_pp_streimai_salvage_tt any_country = { has_war = yes zin_pp_shares_land_with_root = yes NOT = { tag = ROOT } } }', cost: 10, cooldown: 120,
    effect: [`add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.salvage_arms} }`, 'navy_experience = 10', 'add_political_power = 20'].join('\n'), ai: 'base = 20' });

  p.text({ zin_pp_streimai_salvage_tt: 'A realm of our land is at war, and its wrecks wash up on our shores.' });
  p.decision({ id: 'raise_tide', icon: 'storm_sea', title: 'Raise the Tide', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Open the old sea-gates and call the tide over a neighbour\'s low shore.', rootTrigger: 'has_country_flag = zin_folk_streimai',
    target: `FROM = {\nis_coastal = yes\n${lt(tide.var, 100)}\nNOT = { has_state_flag = zin_pp_streimai_raised }\n}`, cost: 30,
    effect: [tip('zin_pp_streimai_tide_tt'), hidden('FROM = {', callv(tide.add, p.c('tide')), 'set_state_flag = { flag = zin_pp_streimai_raised days = 180 }', 'damage_building = { type = infrastructure damage = 0.5 }', '}')].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_streimai_tide_tt: 'The tide on [From.GetName] rises by 20 and its shore road is flooded.' });

  p.decision({ id: 'drown', icon: 'harbour_lake', title: 'Drown the Shore', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The shore is salt to the hills. Tell its owner to leave it to the tide.', rootTrigger: 'has_country_flag = zin_folk_streimai\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_streimai_tide_80\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_streimai_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 30,
    effect: [tip('zin_pp_streimai_drown_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_streimai_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 45 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_streimai_drown_tt: 'The owner of [From.GetName] is asked to leave the drowned shore to the tide-folk; a refusal leaves us a claim.' });
  p.askText = 'Tide-folk of [zin_pp_asker.GetName] came up the drowned fields of [zin_pp_state.GetName] at high water and stood in the flooded square. Their pilot says the shore belongs to the tide now, and the tide to them.';

  p.decision({ id: 'isle', icon: 'island_shrine', title: 'Settle a Bare Isle', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'A bare shore beyond our halls has no lord. Build a tide hall there.', rootTrigger: 'has_country_flag = zin_folk_streimai',
    target: 'FROM = { zin_state_has_owner = no impassable = no is_coastal = yes }', cost: 30,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 20' });

  p.event({ id: 10, kind: 'country', picture: 'generic_sea', title: 'Pilots at the Harbour Mouth', fired_by: 'zin_pp_streimai_pilots',
    desc: 'Grey-green faces came up beside our ships at the harbour mouth: pilots of [zin_pp_holder.GetName], offering to take our captains through the straits that eat ships, for a due every month.',
    options: [
      { text: 'Pay the pilots.', ai: 'base = 60', tip: 'We pay the pilots\' due for about two years.', effect: ['event_target:zin_pp_holder = {', callv(due.add, 100), '}'] },
      { text: 'Our captains know these waters.', ai: 40, tip: 'For two years our ships sail slower and in worse order.', effect: ['add_dynamic_modifier = { modifier = zin_pp_streimai_unpiloted days = 730 }'] },
    ] });
  return p;
}
