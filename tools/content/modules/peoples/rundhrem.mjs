// Rundhrem, the deep-moles: the Under-Roads (docs/specs/04_mechanics/peoples/rundhrem.md). The moles dig the deepest under-roads in Aoaz,
// beneath the dwarves' halls and the goblins' warrens, sell passage along them, spring collapses on those who cross them, and surface where
// the road runs deep enough. The shared tree keeps the galleries.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function rundhrem() {
  const p = new People('rundhrem', { name: 'the deep-mole galleries', spec: 'docs/specs/04_mechanics/peoples/rundhrem.md' });
  p.const({ gallery: 20, passage_pp: 30, ore_pp: 20 });
  const road = p.stateValue({ id: 'road', name: 'The Under-Road', icon: 'mine_cart', flagAt: [80],
    desc: 'The deep-moles\' under-road runs beneath this land, deeper than any dwarf has dug.', mods: { local_supplies: 0.001 } });
  p.idea('passage', { name: 'Passage Under the Hills', desc: 'The deep-moles lead our supply carts and our hosts by roads beneath the hills.', picture: 'mine_cart', modifier: { army_speed_factor: 0.05, supply_consumption_factor: -0.05 } });

  p.category({ title: 'The Under-Roads', icon: 'mine_cart',
    desc: 'Our under-roads run beneath our hills and on beneath the neighbours\'. We sell passage along them, spring collapses under those who wrong us, and where the road runs to eighty we can surface in a neighbour\'s land with our own claim.' });

  p.decision({ id: 'gallery', icon: 'mine_cart', title: 'Dig a Gallery', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Dig on, under the border, by touch and smell.', rootTrigger: 'has_country_flag = zin_folk_rundhrem',
    target: `FROM = {\n${lt(road.var, 100)}\nNOT = { has_state_flag = zin_pp_rundhrem_dug }\n}`, cost: 20,
    effect: [tip('zin_pp_rundhrem_gallery_tt'), hidden('FROM = {', callv(road.add, p.c('gallery')), 'set_state_flag = { flag = zin_pp_rundhrem_dug days = 90 }', ifb('has_variable = zin_pp_goblins_warren\ncheck_variable = { zin_pp_goblins_warren > 39 }', 'set_state_flag = { flag = zin_pp_rundhrem_crossed_warren days = 365 }'), '}')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_rundhrem_gallery_tt: 'Our under-road beneath [From.GetName] grows by 20.' });
  p.decision({ id: 'sell_passage', icon: 'roads_paved', title: 'Sell Passage',
    desc: 'A realm wants to move its carts and hosts beneath the hills. We know the way.', rootTrigger: 'has_country_flag = zin_folk_rundhrem',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nNOT = { has_idea = zin_pp_rundhrem_passage }\n}', cost: 0, cooldown: 365,
    effect: [tip('zin_pp_rundhrem_passage_tt'), hidden(`add_political_power = ${p.constants.passage_pp}`, `FROM = { add_political_power = -${p.constants.passage_pp} add_timed_idea = { idea = zin_pp_rundhrem_passage days = 365 } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_rundhrem_passage_tt: '[From.GetName] pays 30 authority for a year of passage beneath the hills: its hosts move faster and need less.' });
  p.decision({ id: 'collapse', icon: 'siege_trebuchet', title: 'Spring a Collapse', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Pull the props under the neighbour\'s forts and workshops.', rootTrigger: 'has_country_flag = zin_folk_rundhrem',
    target: `FROM = {\n${ge(road.var, 50)}\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_rundhrem_collapsed }\nOWNER = { zin_pp_fair_target = yes }\n}`, cost: 30,
    effect: [tip('zin_pp_rundhrem_collapse_tt'), hidden('FROM = { set_state_flag = { flag = zin_pp_rundhrem_collapsed days = 365 } damage_building = { type = bunker damage = 1 } damage_building = { type = industrial_complex damage = 1 } }')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 20\nFROM = { zin_state_has_owner = yes OWNER = { has_war_with = ROOT } }\n}' });
  p.text({ zin_pp_rundhrem_collapse_tt: 'The forts and a workshop of [From.GetName] fall into the ground.' });
  p.decision({ id: 'surface', icon: 'abyss_stair', title: 'Surface', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The road runs deep under the land beyond. Come up into it.', rootTrigger: 'has_country_flag = zin_folk_rundhrem\nhas_war = no\nhas_border_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_rundhrem_road_80\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 40,
    effect: [tip('zin_pp_rundhrem_surface_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_rundhrem_border_war = yes }')].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_rundhrem_surface_tt: 'A border war for [From.GetName] alone, the moles coming up under its defenders; the land is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.15, dig: 0.3, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });
  p.decision({ id: 'ore', icon: 'coin_chest', title: 'Trade Ore', visible: 'has_country_flag = zin_folk_rundhrem', cost: 0, cooldown: 180,
    desc: 'Send carts of ore up to whoever brings a light we can bear.', effect: `add_political_power = ${p.constants.ore_pp}\nadd_equipment_to_stockpile = { type = zin_arms_equipment amount = 100 }`, ai: 'base = 20' });

  p.event({ id: 50, kind: 'country', picture: 'generic_wilds', title: 'Up Through the Floor', fired_by: 'zin_pp_rundhrem_border_war (won)', desc: 'We came up under their feet and the land is ours. The sun is unbearable, and the land is ours anyway.', options: [{ text: 'Dig the cellars deep.', ai: 1 }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_wilds', title: 'Smoked Out', fired_by: 'zin_pp_rundhrem_border_war (lost)', desc: 'They smoked the galleries and we went back down.', options: [{ text: 'The dark is ours.', ai: 1 }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Galleries Quiet', fired_by: 'zin_pp_rundhrem_border_war (cancelled)', desc: 'The fight under the land has stopped without an end.', options: [{ text: 'Back to digging.', ai: 1 }] });
  return p;
}
