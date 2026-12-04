// The dead: the Grey Blight (docs/specs/04_mechanics/peoples/the_dead.md). Where the dead hold the land a grey blight spreads until the land
// falls silent and its living owner gives it up; the fields of others' wars rise for the realm that waits nearest them; the living answer
// in their own category. Extends the Waking and Volgan's Dominion: Umbravel's blight waits for the Waking, its risen feed the Waking's hoard,
// and on the historical path the story realms' herald and silent land are closed. No text says what the dead are to Zol.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { withSoldiers, soldiers } from '../../lib/manpower.mjs';

export default function theDead({ tagOf = () => null } = {}) {
  const p = new People('dead', { name: 'the realms of the dead', spec: 'docs/specs/04_mechanics/peoples/the_dead.md', folks: ['the_dead'] });
  p.const(withSoldiers({ blight_month: 2, blight_spread: 1, breathe: 15, risen_state: 1, risen_war: 10, raise_cost: 50, raise_men: 15000, hoard_gift: 30, burn: -25, lights: -50, herald_blight: 20,
    // the risen host (lead, 28 November 2026): revenant columns and rows of the template, hosts raised per use, and the most a realm may field
    host_cols: 2, host_rows: 4, host_per_raise: 2, host_cap: 8, host_experience: 0.2 }, k => k === 'raise_men'));
  const ZOL = tagOf('Umbravel');
  // The risen host: the revenants of the grave binding (zin_tech_grave_binding unlocks zin_the_dead_revenant and its grave arms). A realm
  // of the dead that does not know the binding (Umbravel fields Zol's deathless, counted by its own mechanic) raises levies only.
  const HOST = 'The Risen of the Field', UNIT = 'zin_the_dead_revenant', BINDING = 'zin_tech_grave_binding';
  const C = p.constants;
  const cells = [];
  for (let x = 0; x < C.host_cols; x++) for (let y = 0; y < C.host_rows; y++) cells.push(`${UNIT} = { x = ${x} y = ${y} }`);
  p.hostTemplate = { name: HOST, unit: UNIT, binding: BINDING, cells: cells.length };
  p.effect('raise_host', ['# Raises the risen host of the field: the template if the realm lacks it, then up to host_per_raise hosts, never past host_cap. Scope: the realm.',
    ifb(`has_tech = ${BINDING}`,
      `if = {\nlimit = { NOT = { has_template = "${HOST}" } }\ndivision_template = {\nname = "${HOST}"\ndivision_names_group = ZIN_HOSTS_GRAVE_HOSTS\nregiments = {\n${cells.join('\n')}\n}\n}\n}`,
      // the cap counts the hosts raised since the realm was last at peace (zin_pp_dead_hosts_raised, cleared by the pulse in peace)
      `set_temp_variable = { zin_t_room = ${p.c('host_cap')} }`, 'subtract_from_temp_variable = { zin_t_room = zin_pp_dead_hosts_raised }',
      `set_temp_variable = { zin_t_raise = ${p.c('host_per_raise')} }`, 'if = { limit = { check_variable = { zin_t_room < zin_t_raise } } set_temp_variable = { zin_t_raise = zin_t_room } }',
      'if = { limit = { check_variable = { zin_t_raise < 0 } } set_temp_variable = { zin_t_raise = 0 } }',
      'add_to_variable = { zin_pp_dead_hosts_raised = zin_t_raise }',
      `for_loop_effect = {\nend = zin_t_raise\ncapital_scope = {\ncreate_unit = {\ndivision = "division_template = \\"${HOST}\\" start_experience_factor = ${C.host_experience}"\nowner = ROOT\n}\n}\n}`)].join('\n'));
  p.pulse(ifb('has_war = no\nhas_variable = zin_pp_dead_hosts_raised', 'clear_variable = zin_pp_dead_hosts_raised'));
  const asleep = ZOL ? `AND = { original_tag = ${ZOL} NOT = { has_global_flag = zin_waking_1 } }` : 'always = no';
  const risen = p.value({ id: 'risen', name: 'The Risen', icon: 'bones_risen', start: 0, max: 200,
    desc: 'The fallen of the fields near our land who have not stayed down. They wait for a word.', mods: { attrition: -0.001 } });
  const blight = p.stateValue({ id: 'blight', name: 'The Grey Blight', icon: 'grave_field', flagAt: [30, 60, 90],
    desc: 'A grey blight lies on this land. The crops come up thin and pale, the herds sicken, and fewer children are born every year.',
    mods: { local_manpower: -0.008, local_supplies: -0.003 } });
  p.dyn('grey_land', { name: 'Grey Land', desc: 'The living lose their will here. Their hosts tire before they march.', icon: 'grave_field', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_the_dead } }', lines: [['attrition_for_controller', 0.1]] });
  // the story realms' verbs follow their stories on the historical path
  p.trigger('may_speak', 'OR = {\nNOT = { zin_rules_is_historical = yes }\nNOT = { zin_realm_story_war_side = yes }\n}');

  p.category({ title: 'The Grey Blight', icon: 'grave_field',
    desc: 'The risen wait in the fields: [?zin_pp_dead_risen|0] of them, by the count of our stewards. The blight spreads from our land: at thirty a neighbour\'s land thins, at sixty its living hosts wither there, and at ninety it falls silent and is easier to give up than to keep.' });

  // ---- the pulse
  p.pulse(ifb(`NOT = { ${asleep} }`,
    'every_owned_state = {', callv(blight.add, p.c('blight_month')),
    ifb(ge(blight.var, 40), 'every_neighbor_state = {', 'limit = { impassable = no NOT = { is_owned_by = event_target:zin_pp_self } NOT = { has_state_flag = zin_pp_dead_vigil } }', callv(blight.add, p.c('blight_spread')),
      ifb(`${ge(blight.var, 60)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_dead_grey_land } }`, 'add_dynamic_modifier = { modifier = zin_pp_dead_grey_land }'), '}'),
    ifb(ge(blight.var, 60), 'PREV = {', callv(risen.add, p.c('risen_state')), '}'), '}',
    ifb('any_neighbor_country = { has_war = yes }', callv(risen.add, p.c('risen_war')))));

  // ---- decisions
  const speak = 'has_country_flag = zin_folk_the_dead\nzin_pp_dead_may_speak = yes';
  p.decision({ id: 'breathe', icon: 'grave_field', title: 'Breathe on the Land', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Send the grey over the border on the evening wind.',
    rootTrigger: `has_country_flag = zin_folk_the_dead\nNOT = { ${asleep} }`, target: `FROM = {\n${lt(blight.var, 100)}\nNOT = { has_state_flag = zin_pp_dead_breathed }\nNOT = { has_state_flag = zin_pp_dead_vigil }\n}`, cost: 35,
    effect: [tip('zin_pp_dead_breathe_tt'), hidden('FROM = {', callv(blight.add, p.c('breathe')), 'set_state_flag = { flag = zin_pp_dead_breathed days = 180 }',
      'if = { limit = { zin_state_has_owner = yes } save_event_target_as = zin_pp_state OWNER = { country_event = { id = zin_pp_dead.10 days = 14 } } }', '}')].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_dead_breathe_tt: 'The blight of [From.GetName] grows by 15; its owner will see a grey season.' });

  p.decision({ id: 'raise', icon: 'bones_risen', title: 'Raise the Field',
    desc: 'Give the word, and the fallen of the fields stand up.', visible: `has_country_flag = zin_folk_the_dead\nNOT = { ${asleep} }`, available: ge(risen.var, p.constants.raise_cost), cooldown: 90,
    effect: [tip('zin_pp_dead_raise_tt'), hidden(callv(risen.add, -p.constants.raise_cost), `add_manpower = ${p.constants.raise_men}`, 'add_timed_idea = { idea = zin_pp_dead_risen_march days = 180 }', 'zin_pp_dead_raise_host = yes',
      ZOL ? `if = { limit = { original_tag = ${ZOL} } add_to_variable = { zin_waking_hoard = ${p.constants.hoard_gift} } }` : '')].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 30\nhas_war = yes\n}' });
  p.idea('risen_march', { name: 'The Risen March', desc: 'The fallen of the fields walk in our hosts. They do not tire and they do not eat.', picture: 'bones_risen',
    modifier: { attrition: -0.15, army_org_regain: 0.1 } });
  p.text({ zin_pp_dead_raise_tt: `Fifty of the risen take up arms: three thousand levies, and for half a year our hosts suffer less attrition and recover faster. A realm that knows the grave binding also raises ${C.host_per_raise} hosts of the risen at its capital, at most ${C.host_cap} in one war.` });

  p.decision({ id: 'take_silent', icon: 'silent_throne', title: 'Take the Silent Land', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The land beyond the border has fallen silent. Its owner cannot keep it. Tell them to go.',
    rootTrigger: `${speak}\nhas_war = no`, target: 'FROM = {\nzin_state_has_owner = yes\nhas_state_flag = zin_pp_dead_blight_90\nNOT = { has_state_flag = zin_pp_dead_asked }\nOWNER = { zin_pp_fair_target = yes NOT = { has_country_flag = zin_folk_the_dead } }\n}', cost: 30,
    effect: [tip('zin_pp_dead_silent_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_dead_asked days = 365 } }', 'set_temp_variable = { zin_arg_chance = 60 }', 'zin_pp_cede_ask = yes')].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_dead_silent_tt: 'The owner of [From.GetName] may leave the silent land to us; if it will not, we may take it from a garrison that can barely stand.' });
  p.askText = 'A grey herald of [zin_pp_asker.GetName] stood at the gate of [zin_pp_state.GetName] from dusk to dawn without a word, and in the morning there was a sealed letter on the stones: the land is silent, and the living should go. Half the villages there are empty already.';
  p.effect('on_refused', '# A refused silent land may be taken. Scope: the realm of the dead.\nevent_target:zin_pp_state = { set_state_flag = { flag = zin_pp_dead_refused days = 730 } }');
  p.decision({ id: 'march_silent', icon: 'dead_ranks_far', title: 'March Into the Silence', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'They would not go. Walk the risen into the silent land.',
    rootTrigger: `${speak}\nhas_war = no\nhas_border_war = no`, target: 'FROM = {\nhas_state_flag = zin_pp_dead_refused\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 40,
    effect: [tip('zin_pp_dead_march_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_dead_border_war = yes }')].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_dead_march_tt: 'A border war for [From.GetName] alone, against a garrison that has lost its will; the land is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.3, dig: 0.5, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'herald', icon: 'dead_crown', title: 'Send the Grey Herald',
    desc: 'Send a herald to a living realm whose border land is grey: give it up for a year\'s sparing.',
    rootTrigger: `${speak}\nNOT = { has_country_flag = zin_pp_dead_herald_cd }`,
    target: 'FROM = {\nis_neighbor_of = ROOT\nzin_pp_fair_target = yes\nNOT = { has_country_flag = zin_folk_the_dead }\nany_owned_state = { has_state_flag = zin_pp_dead_blight_60 NOT = { is_capital = yes } }\n}', cost: 25,
    effect: [tip('zin_pp_dead_herald_tt'), hidden('set_country_flag = { flag = zin_pp_dead_herald_cd days = 365 }', 'save_event_target_as = zin_pp_asker',
      'FROM = { random_owned_state = { limit = { has_state_flag = zin_pp_dead_blight_60 NOT = { is_capital = yes } } save_event_target_as = zin_pp_state } }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_dead_herald_tt: '[From.GetName] is told to give up a grey border land for a year\'s sparing; if it refuses, the blight there grows.' });

  // ---- the living answer
  p.answer({ title: 'The Grey on Our Land', icon: 'healer_herbs', visible: 'NOT = { has_country_flag = zin_folk_the_dead }\nany_owned_state = { has_state_flag = zin_pp_dead_blight_30 }',
    desc: 'A grey blight has come over the border into our land. Where it lies thick the crops fail and the levies thin; where it lies thickest the people leave. It can be burned, held back, or, by those who have the power, driven out.' });
  p.decision({ id: 'burn_fields', answer: true, icon: 'farm_sowing', title: 'Burn the Grey Fields', stateTarget: true, targetArray: 'controlled_states',
    desc: 'Fire the blighted fields and sow again. The harvest is lost, but the grey goes with it.', rootTrigger: 'NOT = { has_country_flag = zin_folk_the_dead }',
    target: 'FROM = { is_owned_by = ROOT has_state_flag = zin_pp_dead_blight_30 }', cost: 15, cooldown: 180,
    effect: [tip('zin_pp_dead_burn_tt'), hidden('FROM = {', callv(blight.add, p.c('burn')), 'damage_building = { type = infrastructure damage = 1 }', '}')].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 20\nFROM = { has_state_flag = zin_pp_dead_blight_60 }\n}' });
  p.text({ zin_pp_dead_burn_tt: 'The blight of [From.GetName] falls by 25, and its roads and fields are damaged by the burning.' });
  p.decision({ id: 'vigil', answer: true, icon: 'beacon', title: 'Hold the Vigil', stateTarget: true, targetArray: 'controlled_states',
    desc: 'Light the beacons on every hill and keep the watch through the nights. The grey does not come where the lamps are lit.', rootTrigger: 'NOT = { has_country_flag = zin_folk_the_dead }',
    target: 'FROM = { is_owned_by = ROOT has_state_flag = zin_pp_dead_blight_30 NOT = { has_state_flag = zin_pp_dead_vigil } }', cost: 10,
    effect: [tip('zin_pp_dead_vigil_tt'), hidden('FROM = { set_state_flag = { flag = zin_pp_dead_vigil days = 180 } }', `add_manpower = -${soldiers(2000)}`)].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nFROM = { has_state_flag = zin_pp_dead_blight_60 }\n}' });
  p.text({ zin_pp_dead_vigil_tt: 'Four hundred levies keep the vigil: for half a year the blight of [From.GetName] stops growing.' });
  p.decision({ id: 'lights', answer: true, icon: 'miracle_light', title: 'Call for the Lights',
    desc: 'Those with true power over the dark can drive the grey out of our land, if we can bring them.', visible: 'NOT = { has_country_flag = zin_folk_the_dead }\nany_owned_state = { has_state_flag = zin_pp_dead_blight_30 }',
    available: 'zin_has_potent_magic = yes', cost: 75, cooldown: 1825,
    effect: [tip('zin_pp_dead_lights_tt'), hidden('every_owned_state = {', 'limit = { has_variable = zin_pp_dead_blight }', callv(blight.add, p.c('lights')), '}')].join('\n'),
    ai: 'base = 30' });
  p.text({ zin_pp_dead_lights_tt: 'The blight falls by 50 in every state of our realm.' });

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'generic_wilds', title: 'A Grey Season', fired_by: 'zin_pp_dead_breathe',
    desc: 'The reeves of [zin_pp_state.GetName] write that the barley has come up grey, the milk sours in the pail and the old women will not go out after dark. The priests have no word for it. The people have several.',
    options: [
      { text: 'Send grain from the stores.', ai: 50, trigger: ['has_political_power > 14'], tip: 'The land keeps its people for now.', effect: ['add_political_power = -15', 'event_target:zin_pp_state = { add_dynamic_modifier = { modifier = zin_pp_dead_grain days = 180 } }'] },
      { text: 'It is a bad year. There have been others.', ai: 50, effect: ['add_stability = -0.01'] },
    ] });
  p.dyn('grain', { name: 'Grain From the Stores', desc: 'Grain sent from the royal stores keeps the people of this land fed through the grey season.', icon: 'granary', state: true, lines: [['local_manpower', 0.2]] });
  p.event({ id: 11, kind: 'country', picture: 'grave_muster', title: 'The Grey Herald', fired_by: 'zin_pp_dead_herald',
    desc: 'A herald of [zin_pp_asker.GetName] stood before our court without casting a shadow, and spoke one sentence: give up [zin_pp_state.GetName], and the realm will be spared a year. Then it was gone, and the hall was cold for an hour after.',
    options: [
      { text: 'Give them the grey land.', ai: 'base = 30\nmodifier = {\nadd = 30\nnum_divisions < 10\n}', tip: '[zin_pp_state.GetName] passes to [zin_pp_asker.GetName].', effect: ['event_target:zin_pp_state = { transfer_state_to = event_target:zin_pp_asker }', 'add_stability = -0.05'] },
      { text: 'Bar the doors and light the lamps.', ai: 'base = 50\nmodifier = {\nadd = 30\nhas_country_leader_with_trait = zin_trait_temper_pious\n}', tip: 'The blight of [zin_pp_state.GetName] grows by 20.', effect: ['event_target:zin_pp_state = {', callv(blight.add, p.c('herald_blight')), '}'] },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'grave_muster', title: 'The Silence Taken', fired_by: 'zin_pp_dead_border_war (won)',
    desc: 'The garrison broke before the risen reached the walls. The silent land is ours, and it is quieter than ever.',
    options: [{ text: 'Let it be still.', ai: 1, effect: [callv(risen.add, 20)] }] });
  p.event({ id: 51, kind: 'country', picture: 'grave_muster', title: 'The Living Held', fired_by: 'zin_pp_dead_border_war (lost)',
    desc: 'The living held the silent land with fire and iron. The risen lie down again in the grey fields, and will wait.',
    options: [{ text: 'They will wait.', ai: 1, effect: [callv(risen.add, -20)] }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Grey Border Still', fired_by: 'zin_pp_dead_border_war (cancelled)',
    desc: 'The fighting in the silent land has stopped without an end. The risen stand at the border, and the living stand behind their walls.',
    options: [{ text: 'Time is ours.', ai: 1 }] });
  return p;
}
