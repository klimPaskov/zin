// Esiroth, the horse-folk: the Grazing and the Hire of Spears (docs/specs/04_mechanics/peoples/esiroth.md). The herds move with the grass and
// their wars with them: the riders hire their spears to princes who grant pasture, and pasture granted for five years becomes their plain.
// The shared tree keeps the herds and the grass.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function esiroth() {
  const p = new People('esiroth', { name: 'the horse-folk herds', spec: 'docs/specs/04_mechanics/peoples/esiroth.md' });
  p.const({ pasture_years: 5, hire_xp: 10 });
  p.idea('spears', { name: 'The Horse-Folk Ride With Us', desc: 'A herd of the horse-folk rides with our hosts for the pasture we gave them.', picture: 'horse_cavalry', modifier: { army_speed_factor: 0.08, army_attack_factor: 0.05 } });
  p.idea('summer', { name: 'The Summer Grass', desc: 'The grass is high and the herds are strong. This is the season of our wars.', picture: 'herds', modifier: { army_speed_factor: 0.1, army_attack_factor: 0.1 } });
  p.dyn('pasture', { name: 'Horse-Folk Pasture', desc: 'The horse-folk graze this plain by our grant.', icon: 'herds', state: true, lines: [['local_supplies', 0.05]] });
  p.trigger('summer', 'check_variable = { global.zin_pp_month > 5 }\ncheck_variable = { global.zin_pp_month < 9 }');

  p.category({ title: 'Pasture and Spears', icon: 'herds',
    desc: 'The herds move with the grass, and so do their wars. A prince at war who grants us pasture on one of his plains gets our spears for a season; pasture we graze for five years becomes ours to claim. In the summer months our riders are at their strongest.' });

  p.pulse(ifb('zin_pp_esiroth_summer = yes\nNOT = { has_idea = zin_pp_esiroth_summer }', 'add_timed_idea = { idea = zin_pp_esiroth_summer days = 90 }'),
    'every_state = {', 'limit = { has_state_flag = zin_pp_esiroth_pasture_of_any has_variable = zin_pp_esiroth_grazer var:zin_pp_esiroth_grazer = { tag = event_target:zin_pp_self } }', 'add_to_variable = { zin_pp_esiroth_months = 1 }', '}');

  p.decision({ id: 'hire', icon: 'horse_cavalry', title: 'Offer Spears for Grass',
    desc: 'A prince at war needs riders. We need grass. Ride for him, and graze his plain.', rootTrigger: 'has_country_flag = zin_folk_esiroth',
    target: 'FROM = {\nhas_war = yes\nNOT = { has_war_with = ROOT }\nNOT = { tag = ROOT }\nis_neighbor_of = ROOT\nNOT = { has_idea = zin_pp_esiroth_spears }\nany_owned_state = { has_state_flag = zin_pp_land_plains is_capital = no NOT = { has_state_flag = zin_pp_esiroth_pasture_of_any } }\n}', cost: 0, cooldown: 365,
    effect: [tip('zin_pp_esiroth_hire_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_esiroth_hire_tt: '[From.GetName] is offered our spears for a year in return for pasture on one of its plains; after five years of grazing, the plain may be ours.' });
  p.decision({ id: 'claim', icon: 'herds', title: 'Claim the Plain', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'We have grazed this plain five years. It knows our hooves better than its lord\'s.', rootTrigger: 'has_country_flag = zin_folk_esiroth\nhas_war = no',
    target: 'FROM = {\nhas_variable = zin_pp_esiroth_grazer\nvar:zin_pp_esiroth_grazer = { tag = ROOT }\ncheck_variable = { zin_pp_esiroth_months > 59 }\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_esiroth_asked }\n}', cost: 25,
    effect: [tip('zin_pp_esiroth_claim_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_esiroth_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 45 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_esiroth_claim_tt: 'The owner of [From.GetName] is asked to give the plain to the herd; a refusal leaves us a claim and our quarrel.' });
  p.askText = 'The lead mare of [zin_pp_asker.GetName] came to our gate with the herd behind her on the plain of [zin_pp_state.GetName]. Five summers they have grazed it, she says, and fought for us; the grass is theirs now.';
  p.effect('on_refused', '# A refused plain: the pasture is revoked. Scope: the herd.\nevent_target:zin_pp_state = { clr_state_flag = zin_pp_esiroth_pasture_of_any remove_dynamic_modifier = { modifier = zin_pp_esiroth_pasture } }');
  p.decision({ id: 'ride', icon: 'horse_cavalry', title: 'Ride the Grazing', visible: 'has_country_flag = zin_folk_esiroth', cost: 10, cooldown: 365,
    desc: 'Move the herd\'s seat to the best grass of the year.', available: 'any_owned_state = { has_state_flag = zin_pp_land_plains is_capital = no }',
    effect: [tip('zin_pp_esiroth_ride_tt'), hidden('random_owned_state = { limit = { has_state_flag = zin_pp_land_plains is_capital = no } PREV = { set_capital = { state = PREV } } }')].join('\n'), ai: 'base = 2' });
  p.text({ zin_pp_esiroth_ride_tt: 'The herd\'s seat moves to the best plain of our land for the year.' });

  p.event({ id: 10, kind: 'country', picture: 'generic_wilds', title: 'Spears for Grass', fired_by: 'zin_pp_esiroth_hire',
    desc: 'The lead mare of [zin_pp_holder.GetName] has come to our camp: her herd will ride with our hosts for a year, if we grant it pasture on one of our plains.',
    options: [
      { text: 'Grant the pasture.', ai: 'base = 60\nmodifier = {\nadd = 20\nsurrender_progress > 0.1\n}', tip: 'The horse-folk ride with us for a year and graze one of our plains; after five years they may ask for it.',
        effect: ['add_timed_idea = { idea = zin_pp_esiroth_spears days = 365 }', 'random_owned_state = { limit = { has_state_flag = zin_pp_land_plains is_capital = no NOT = { has_state_flag = zin_pp_esiroth_pasture_of_any } } set_state_flag = zin_pp_esiroth_pasture_of_any event_target:zin_pp_holder = { PREV = { set_variable = { zin_pp_esiroth_grazer = PREV } } } set_variable = { zin_pp_esiroth_months = 0 } add_dynamic_modifier = { modifier = zin_pp_esiroth_pasture } }',
          `event_target:zin_pp_holder = { army_experience = ${p.constants.hire_xp} }`] },
      { text: 'We have no grass to spare.', ai: 40 },
    ] });
  return p;
}
