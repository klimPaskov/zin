// Venkir, the cliff harpies: Roosts and the Storm-Tithe (docs/specs/04_mechanics/peoples/venkir.md). A roost's shriek reaches over the
// coasts of its own land across the water; coasts under the shriek pay the storm-tithe or are raided, and new roosts are founded on
// foreign cliffs without a ship. The shared tree of the harpies (the Roost Book) keeps the eggs and raids of the home roosts.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function venkir() {
  const p = new People('venkir', { name: 'the harpy roosts', spec: 'docs/specs/04_mechanics/peoples/venkir.md' });
  p.const({ fly: 20, decay: -2, tithe_pp: 3, tithe_months: 4, roost_at: 60 });
  const shriek = p.stateValue({ id: 'shriek', name: 'Under the Shriek', icon: 'storm_veil', flagAt: [50, 60],
    desc: 'The harpies\' shriek carries over this coast. Their eyes are on every boat and every cart on the shore road.',
    mods: { local_supplies: -0.002 } });
  const tithe = p.tie({ id: 'tithe', name: 'The Storm-Tithe' });
  p.dyn('tithe_paid', { name: 'The Storm-Tithe Paid', desc: 'Eggs, iron and salt go up to the cliffs every month so that the harpies fall on someone else\'s shore.', icon: 'tribute_chest', lines: [['political_power_gain', -0.1]] });
  const reach = 'FROM = {\nNOT = { tag = ROOT }\nzin_pp_fair_target = yes\nNOT = { has_war_with = ROOT }\nNOT = { is_in_faction_with = ROOT }\nany_owned_state = { is_coastal = yes }\n}\nzin_pp_same_land = yes';

  p.category({ title: 'The Shriek', icon: 'storm_veil',
    desc: 'Our roosts own their cliffs, the sky above them and the sea below as far as the shriek carries. Any coast of our own land may be brought under the shriek, whatever water lies between: at fifty it pays the storm-tithe or is raided, at sixty a new roost may be founded on its cliffs.' });

  // the shriek fades on coasts nobody flies to; the tithe-payer pays
  p.tick('every_state = {', 'limit = { has_variable = zin_pp_venkir_shriek check_variable = { zin_pp_venkir_shriek > 0 } }', callv(shriek.add, p.c('decay')), '}');
  p.onTied(tithe, `var:${tithe.var}_by = { add_political_power = ${p.constants.tithe_pp} }`, 'if = { limit = { NOT = { has_dynamic_modifier = { modifier = zin_pp_venkir_tithe_paid } } } add_dynamic_modifier = { modifier = zin_pp_venkir_tithe_paid } }',
    `subtract_from_variable = { ${tithe.var} = ${p.constants.tithe_months} }`, ifb(lt(tithe.var, 1), `clear_variable = ${tithe.var}`, `clear_variable = ${tithe.var}_by`, 'remove_dynamic_modifier = { modifier = zin_pp_venkir_tithe_paid }'));

  p.decision({ id: 'fly', icon: 'storm_veil', title: 'Fly Before the Storm',
    desc: 'Send the roost out ahead of the storm to a coast across the water. They will come back knowing every boat and wall on it.',
    rootTrigger: 'has_country_flag = zin_folk_venkir\nNOT = { has_country_flag = zin_pp_venkir_fly_cd }', target: reach, cost: 15,
    effect: [tip('zin_pp_venkir_fly_tt'), hidden('set_country_flag = { flag = zin_pp_venkir_fly_cd days = 30 }', 'FROM = { random_owned_state = { limit = { is_coastal = yes } ' + callv(shriek.add, p.c('fly')).replace(/\n/g, ' ') + ' } }')].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 10\nFROM = { num_divisions < 10 }\n}' });
  p.text({ zin_pp_venkir_fly_tt: 'A coast of [From.GetName] comes further under our shriek (20).' });

  p.decision({ id: 'tithe', icon: 'tribute_chest', title: 'Demand the Storm-Tithe',
    desc: 'Their coast is under our shriek. Tell them what the storm costs.',
    rootTrigger: 'has_country_flag = zin_folk_venkir', target: `${reach}\nFROM = { any_owned_state = { has_state_flag = zin_pp_venkir_shriek_50 } NOT = { has_variable = zin_pp_venkir_tithe_by } }`, cost: 20, cooldown: 120,
    effect: [tip('zin_pp_venkir_tithe_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_venkir_tithe_tt: '[From.GetName] pays the storm-tithe for about two years, or its shore is open to our raids.' });

  p.decision({ id: 'fall', icon: 'corsair_raider', title: 'Fall on the Coast',
    desc: 'The storm is coming in. Fall on the coast before it, and be gone before the bells stop ringing.',
    rootTrigger: 'has_country_flag = zin_folk_venkir\nNOT = { has_country_flag = zin_pp_venkir_raid_cd }',
    target: `${reach}\nFROM = { any_owned_state = { has_state_flag = zin_pp_venkir_shriek_50 NOT = { has_state_flag = zin_pp_raided } } NOT = { has_country_flag = zin_pp_gates_barred } NOT = { AND = { has_variable = zin_pp_venkir_tithe_by var:zin_pp_venkir_tithe_by = { tag = ROOT } } } }`, cost: 15,
    effect: [tip('zin_pp_venkir_fall_tt'), hidden('set_country_flag = { flag = zin_pp_venkir_raid_cd days = 45 }', 'FROM = { random_owned_state = { limit = { has_state_flag = zin_pp_venkir_shriek_50 NOT = { has_state_flag = zin_pp_raided } } save_event_target_as = zin_pp_state } }', 'zin_pp_raid = yes')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 10\nzin_behaviour_is_raider = yes\n}\nmodifier = {\nfactor = 0\nhas_war = yes\n}' });
  p.text({ zin_pp_venkir_fall_tt: 'A raid without war on a shrieking coast of [From.GetName]: arms, men and craft for the roost.' });

  p.decision({ id: 'roost', icon: 'cliff_edge', title: 'Found a Roost',
    desc: 'A cliff across the water stands under our shriek. Ask its owner to leave it to the roost, or take it in time.',
    rootTrigger: 'has_country_flag = zin_folk_venkir\nhas_war = no', target: `${reach}\nFROM = { any_owned_state = { has_state_flag = zin_pp_venkir_shriek_60 is_capital = no NOT = { has_state_flag = zin_pp_venkir_asked } } }`, cost: 40,
    effect: [tip('zin_pp_venkir_roost_tt'), hidden('FROM = { random_owned_state = { limit = { has_state_flag = zin_pp_venkir_shriek_60 is_capital = no NOT = { has_state_flag = zin_pp_venkir_asked } } save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_venkir_asked days = 730 } } }',
      'set_temp_variable = { zin_arg_chance = 30 }', 'if = { limit = { FROM = { has_variable = zin_pp_venkir_tithe_by } } set_temp_variable = { zin_arg_chance = 55 } }', 'zin_pp_cede_ask = yes')].join('\n'),
    ai: 'base = 15' });
  p.text({ zin_pp_venkir_roost_tt: 'The owner of a shrieking coast of [From.GetName] is asked to leave its cliffs to us; realms that pay the tithe agree more often. A refusal leaves us a claim and a grievance.' });
  p.askText = 'The harpies of [zin_pp_asker.GetName] have settled on the cliffs above [zin_pp_state.GetName] in such numbers that the fishermen will not put out. Their roost-mother sends word: leave the cliffs and the coast to the roost, and the boats may sail again.';
  p.effect('on_refused', '# A refused roost: the harpies keep a grievance against the owner. Scope: the harpy realm.\nevent_target:zin_pp_state = { if = { limit = { zin_state_has_owner = yes } OWNER = { save_event_target_as = zin_pp_venkir_refuser } } }\nif = { limit = { has_event_target = zin_pp_venkir_refuser } add_dynamic_modifier = { modifier = zin_pp_cause scope = event_target:zin_pp_venkir_refuser days = 730 } }');

  p.event({ id: 10, kind: 'country', picture: 'generic_sea', title: 'Shrieks Before the Storm', fired_by: 'zin_pp_venkir_tithe',
    desc: 'The harpies of [zin_pp_holder.GetName] circled the harbour for three days before the storm and dropped a gull with a knotted cord on the quay: eggs, iron and salt every month, or they will come down with the next storm.',
    options: [
      { text: 'Send the tithe up to the cliffs.', ai: 'base = 50\nmodifier = {\nadd = 20\nnum_divisions < 10\n}', tip: 'We pay the storm-tithe for about two years.', effect: ['event_target:zin_pp_holder = {', callv(tithe.add, 100), '}'] },
      { text: 'Man the harbour towers.', ai: 50, tip: '[zin_pp_holder.GetName] gains a grievance against us, and our shore stays open to its raids.', effect: ['event_target:zin_pp_holder = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 730 } }'] },
    ] });
  return p;
}
