// Yeti: the Winter Range (docs/specs/04_mechanics/peoples/yeti.md). The range spreads with the deep winter of the Cold Lands clock
// (zin_cold_winter_season, mech_cold.mjs) over the neighbours' cold land and draws back at the thaw; winter-held land is raided, and land
// held for three winters is claimed. The shared tree of the yeti clans keeps the songs and the hum.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function yeti() {
  const p = new People('yeti', { name: 'the yeti clans', spec: 'docs/specs/04_mechanics/peoples/yeti.md' });
  p.const({ winter_month: 15, thaw_month: -10, walk: 25, held_at: 50, claim_winters: 3 });
  const cold = 'OR = {\nzin_is_region_cold_lands = yes\nzin_is_region_far_northwest = yes\nAND = {\nzin_is_region_north_lands = yes\nzin_pp_land_highland = yes\n}\n}';
  p.trigger('cold_land', cold);
  const range = p.stateValue({ id: 'range', name: 'The Winter Range', icon: 'yeti_claw', flagAt: [50],
    desc: 'In the deep winter the yeti range over this land. Their hunters see everything that moves in the snow.',
    mods: { local_supplies: -0.002 } });
  p.dyn('winter_held', { name: 'Winter-Held Land', desc: 'The yeti hold this land while the deep winter lasts. Armies that are not theirs freeze in it.', icon: 'footprints_snow', state: true,
    enable: 'has_global_flag = zin_cold_winter_season\nzin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_yeti } }', lines: [['attrition_for_controller', 0.15]] });

  p.category({ title: 'The Winter Range', icon: 'yeti_claw',
    desc: 'In the deep winter our range spreads over the cold land around us, fifteen each month; at the thaw it falls back ten. Land at fifty is winter-held: its owner\'s hosts freeze there, and our hunters may raid it. Land held for three winters is ours to claim.' });

  // ---- the pulse: own cold land and the neighbours' cold land follow the season; winters held are counted at the thaw
  const seasonal = [ifb('has_global_flag = zin_cold_winter_season', callv(range.add, p.c('winter_month')),
    ifb(`${ge(range.var, 50)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_yeti_winter_held } }`, 'add_dynamic_modifier = { modifier = zin_pp_yeti_winter_held }')),
    'else = {', ifb(`has_state_flag = zin_pp_yeti_range_50\nNOT = { has_state_flag = zin_pp_yeti_counted }`, 'set_state_flag = { flag = zin_pp_yeti_counted days = 200 }', 'add_to_variable = { zin_pp_yeti_winters = 1 }'),
    callv(range.add, p.c('thaw_month')), '}'].join('\n');
  p.pulse('every_owned_state = {', 'limit = { zin_pp_yeti_cold_land = yes }', ifb('has_global_flag = zin_cold_winter_season', callv(range.add, p.c('winter_month'))), 'every_neighbor_state = {',
    'limit = { impassable = no NOT = { is_owned_by = event_target:zin_pp_self } zin_pp_yeti_cold_land = yes }', seasonal, '}', '}');

  p.decision({ id: 'walk', icon: 'footprints_snow', title: 'Walk Out with the Snow', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The clan goes out over the snow to a new valley while the winter holds.', rootTrigger: 'has_country_flag = zin_folk_yeti\nhas_global_flag = zin_cold_winter_season',
    target: `FROM = {\nzin_pp_yeti_cold_land = yes\n${lt(range.var, 100)}\nNOT = { has_state_flag = zin_pp_yeti_walked }\n}`, cost: 20,
    effect: [tip('zin_pp_yeti_walk_tt'), hidden('FROM = {', callv(range.add, p.c('walk')), 'set_state_flag = { flag = zin_pp_yeti_walked days = 120 }', '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_yeti_walk_tt: 'Our range over [From.GetName] grows by 25.' });
  p.decision({ id: 'meat_raid', icon: 'yeti_claw', title: 'Meat-Raid', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The herds of the winter-held valley are fat and their keepers are cold. Take them.', rootTrigger: 'has_country_flag = zin_folk_yeti\nhas_global_flag = zin_cold_winter_season\nNOT = { has_country_flag = zin_pp_yeti_raid_cd }',
    target: 'FROM = {\nhas_state_flag = zin_pp_yeti_range_50\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_raided }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } NOT = { has_country_flag = zin_pp_gates_barred } }\n}', cost: 10,
    effect: [tip('zin_pp_yeti_raid_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'set_country_flag = { flag = zin_pp_yeti_raid_cd days = 45 }')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nzin_behaviour_is_raider = yes\n}' });
  p.text({ zin_pp_yeti_raid_tt: 'A raid without war on [From.GetName]: meat, men and craft for the clan.' });
  p.decision({ id: 'claim', icon: 'ice_field', title: 'Claim the Winter Land', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Three winters the clan has held this land. Its owner keeps it only in summer. Ask for it.', rootTrigger: 'has_country_flag = zin_folk_yeti\nhas_war = no',
    target: `FROM = {\nzin_state_has_owner = yes\ncheck_variable = { zin_pp_yeti_winters > ${p.constants.claim_winters - 1} }\nNOT = { has_state_flag = zin_pp_yeti_asked }\nOWNER = { zin_pp_fair_target = yes }\n}`, cost: 30,
    effect: [tip('zin_pp_yeti_claim_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_yeti_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 35 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_yeti_claim_tt: 'The owner of [From.GetName] is asked to give up the land it cannot hold in winter; a refusal leaves us a claim, and a winter war may follow.' });
  p.askText = 'Yeti of [zin_pp_asker.GetName] came down to the last farm of [zin_pp_state.GetName] in the snow and left a message the farmer could not read but understood: the valley is theirs every winter, and they would like it in summer too.';
  p.decision({ id: 'winter_war', icon: 'snow_peak', title: 'War of the Deep Winter', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'They would not give the winter land. Take it while the snow is deep and their hosts are freezing.', rootTrigger: 'has_country_flag = zin_folk_yeti\nhas_global_flag = zin_cold_winter_season\nhas_war = no\nhas_border_war = no',
    target: 'FROM = {\nis_claimed_by = ROOT\nhas_state_flag = zin_pp_yeti_range_50\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 40,
    effect: [tip('zin_pp_yeti_war_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_yeti_border_war = yes }')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_yeti_war_tt: 'A border war for [From.GetName] alone, in the deep winter; the land is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.2, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });
  p.decision({ id: 'white_waste', icon: 'ice_field', title: 'Settle the White Waste', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'Nobody holds the white waste beyond us but the clan in winter. Stay through the summer.', rootTrigger: 'has_country_flag = zin_folk_yeti',
    target: 'FROM = { zin_state_has_owner = no impassable = no has_state_flag = zin_pp_yeti_range_50 }', cost: 30,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 20' });

  p.event({ id: 50, kind: 'country', picture: 'generic_wilds', title: 'The Valley Is the Clan\'s', fired_by: 'zin_pp_yeti_border_war (won)',
    desc: 'The garrison froze in its towers and went home in the first thaw. The valley is the clan\'s in summer and winter alike.', options: [{ text: 'Sing it a winter song.', ai: 1 }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_wilds', title: 'Fire in the Snow', fired_by: 'zin_pp_yeti_border_war (lost)',
    desc: 'They kept fires burning all winter and held the valley. The clan has drawn back into the high snow.', options: [{ text: 'Winters are long.', ai: 1 }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Snow Settles', fired_by: 'zin_pp_yeti_border_war (cancelled)',
    desc: 'The winter war has ended without a winner. Both sides wait for the next snow.', options: [{ text: 'Wait for the snow.', ai: 1 }] });
  return p;
}
