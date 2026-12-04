// Sunhot elves: Sanctuary and Restraint (docs/specs/04_mechanics/peoples/sun_elves.md). The strongest folk of Aoaz grow by not using their
// strength: restraint is their standing, the weak come for sanctuary and stay as protected realms, and a struck sanctuary may let the
// restraint go in the Sun's Wrath, which is followed by a long penance. Reads, never duplicates, the Lands of the Sun mechanic (mech_sun.mjs).
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function sunElves() {
  const p = new People('sun', { name: 'the Sunhot realms', spec: 'docs/specs/04_mechanics/peoples/sun_elves.md', folks: ['sun_elves'] });
  p.const({ restraint_start: 80, peace_month: 1, offence_month: -5, sanctuary_months: 60, penance_back: 60 });
  const restraint = p.value({ id: 'restraint', name: 'Restraint', icon: 'sunhot_spear', start: 'restraint_start', centre: 50,
    desc: 'The Sunhot realms are the strongest folk of Aoaz and the slowest to strike. Their restraint is their standing: the realms around them trust it, and the weak come to it for shelter.',
    mods: { stability_factor: 0.002, opinion_gain_monthly_factor: 0.006 } });
  const sanct = p.tie({ id: 'sanctuary', name: 'Sanctuary' });
  p.idea('wrath', { name: 'The Sun\'s Wrath', desc: 'The restraint of the Sunhot elves has broken. Nothing in Aoaz stands before them while it lasts.', picture: 'gala_sun',
    modifier: { army_attack_factor: 0.3, breakthrough_factor: 0.3, war_support_factor: 0.2 } });
  p.idea('penance', { name: 'The Long Penance', desc: 'The realm mourns what its wrath did. It will not raise its spears again in anger until its restraint has mended.', picture: 'sun_veiled',
    modifier: { offensive_war_stability_factor: -0.3, war_support_factor: -0.2, stability_factor: 0.05 } });
  p.idea('wardens_here', { name: 'The Sun-Wardens', desc: 'Sunhot wardens three metres tall stand on our walls. Nobody who has seen them wishes to test them.', picture: 'sunhot_spear',
    modifier: { army_defence_factor: 0.15, army_core_defence_factor: 0.1 } });

  p.category({ title: 'Sanctuary', icon: 'gala_sun',
    desc: 'Our restraint stands at [?zin_pp_sun_restraint|0] of a hundred. It grows in every month of peace and falls five each month of a war we began; a war of defence costs nothing. The weak may take sanctuary with us: after five years a sanctuary may vote to join our realm. If a sanctuary is struck, the restraint may break in the Sun\'s Wrath, and after the wrath comes the penance.' });

  // ---- the pulse
  p.pulse(ifb('has_war = no', callv(restraint.add, p.c('peace_month'))),
    'else_if = {', 'limit = { has_offensive_war = yes NOT = { has_idea = zin_pp_sun_wrath } }', callv(restraint.add, p.c('offence_month')), '}',
    // the wrath may be offered when the realm or a sanctuary is attacked
    ifb('NOT = { has_idea = zin_pp_sun_wrath }\nNOT = { has_idea = zin_pp_sun_penance }\nNOT = { has_country_flag = zin_pp_sun_wrath_offered }\nOR = {\nhas_defensive_war = yes\nany_subject_country = { has_defensive_war = yes has_variable = zin_pp_sun_sanctuary_by }\n}',
      'set_country_flag = { flag = zin_pp_sun_wrath_offered days = 365 }', `country_event = { id = ${p.ev(20)} }`),
    // the penance ends when the restraint has mended
    ifb(`has_idea = zin_pp_sun_penance\n${ge(restraint.var, p.constants.penance_back)}`, 'remove_ideas = zin_pp_sun_penance'));
  // the sanctuary's side: the years run, and a protected realm of five years may vote to join
  p.onTied(sanct, `add_to_variable = { ${sanct.var} = 1 }`, `clamp_variable = { var = ${sanct.var} min = 0 max = 100 }`,
    ifb(`${ge(sanct.var, p.constants.sanctuary_months)}\nNOT = { has_country_flag = zin_pp_sun_vote_held }\nis_subject = yes`, 'set_country_flag = zin_pp_sun_vote_held', `country_event = { id = ${p.ev(11)} }`));

  // ---- decisions
  p.decision({ id: 'sanctuary', icon: 'gala_sun', title: 'Open a Sanctuary',
    desc: 'A small realm near us lives in fear. Offer it what the Sunhot realms have always offered: walls that no one will try.',
    rootTrigger: `has_country_flag = zin_folk_sun_elves\n${ge(restraint.var, 50)}`,
    target: ['FROM = {', 'NOT = { tag = ROOT }', 'is_subject = no', 'NOT = { has_war_with = ROOT }', 'num_of_controlled_states < 6', 'NOT = { has_variable = zin_pp_sun_sanctuary_by }',
      'NOT = { has_country_flag = zin_folk_sun_elves }', 'zin_pp_fair_target = yes', OR('is_neighbor_of = ROOT', 'any_neighbor_country = { is_neighbor_of = ROOT }'),
      OR('has_war = yes', 'threat > 0.3', 'any_neighbor_country = { num_divisions > 20 NOT = { tag = ROOT } }'), '}'].join('\n'),
    cost: 30,
    effect: [tip('zin_pp_sun_sanctuary_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 15\nFROM = { has_defensive_war = yes }\n}' });
  p.text({ zin_pp_sun_sanctuary_tt: '[From.GetName] is offered our protection. If it accepts, we guarantee it at once and take it under our wing as a protectorate after two years; after five it may vote to join us.' });

  p.decision({ id: 'wardens', icon: 'sunhot_spear', title: 'Send the Sun-Wardens',
    desc: 'A sanctuary is at war. Send the wardens to stand on its walls; defending a sanctuary is no breach of restraint.',
    rootTrigger: 'has_country_flag = zin_folk_sun_elves', target: `FROM = {\n${sanct.heldByRoot}\nhas_war = yes\nNOT = { has_idea = zin_pp_sun_wardens_here }\n}`, cost: 25,
    effect: [tip('zin_pp_sun_wardens_tt'), hidden('FROM = { add_timed_idea = { idea = zin_pp_sun_wardens_here days = 365 } }', 'army_experience = 5')].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_sun_wardens_tt: '[From.GetName] gains the Sun-Wardens for a year: its hosts defend far harder at home.' });

  p.decision({ id: 'protect', icon: 'charter_shield', title: 'Take the Sanctuary Under Our Wing',
    desc: 'The sanctuary has lived under our guarantee for two years. Make the bond lasting.',
    rootTrigger: 'has_country_flag = zin_folk_sun_elves', target: `FROM = {\n${sanct.heldByRoot}\n${ge(sanct.var, 24)}\nis_subject = no\n}`, cost: 50,
    effect: [tip('zin_pp_sun_protect_tt'), hidden('set_autonomy = { target = FROM autonomy_state = zin_autonomy_protectorate end_wars = no }')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_sun_protect_tt: '[From.GetName] becomes our protectorate; its crown and laws stay its own.' });

  p.decision({ id: 'grant_land', icon: 'sun_flowers', title: 'Grant the Land',
    desc: 'Our builders will raise a village for the sanctuary in the empty land beside it, in its name.',
    rootTrigger: 'has_country_flag = zin_folk_sun_elves', target: `FROM = {\n${sanct.heldByRoot}\n${ge(sanct.var, 36)}\nany_owned_state = { any_neighbor_state = { zin_state_has_owner = no impassable = no } }\n}`, cost: 50, cooldown: 730,
    effect: [tip('zin_pp_sun_grant_tt'), hidden('FROM = {', 'random_owned_state = {', 'limit = { any_neighbor_state = { zin_state_has_owner = no impassable = no } }', 'random_neighbor_state = { limit = { zin_state_has_owner = no impassable = no } save_event_target_as = zin_pp_state }', '}', 'zin_pp_settle = yes', '}')].join('\n'),
    ai: 'base = 10' });
  p.text({ zin_pp_sun_grant_tt: 'An empty land beside [From.GetName] is settled in its name, with a core.' });

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'gala_court', title: 'The Offer of Sanctuary', fired_by: 'zin_pp_sun_sanctuary',
    desc: 'Envoys of [zin_pp_holder.GetName] came to our court, so tall they had to stoop under the door. They offered what the Sunhot realms have offered for an age: their protection, asked for nothing but our word to keep the peace they keep.',
    options: [
      { text: 'We take sanctuary with them.', ai: 'base = 60\nmodifier = {\nadd = 30\nhas_war = yes\n}', tip: '[zin_pp_holder.GetName] guarantees us; in time we may become its protectorate, and later choose to join it.',
        effect: ['event_target:zin_pp_holder = {', 'give_guarantee = event_target:zin_pp_realm', callv(sanct.add, 1), '}'] },
      { text: 'We will keep our own walls.', ai: 30 },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'gala_court', title: 'The Sanctuary Votes', fired_by: 'zin_pp_sun_pulse, tied side (five years of sanctuary)',
    desc: 'Five years under the Sunhot guarantee. Our council has met to ask whether we stay a realm of our own under their wing, or become one people with those who sheltered us.',
    options: [
      { text: 'We join them, and gladly.', ai: 'base = 30\nmodifier = {\nadd = 30\nnum_of_controlled_states < 3\n}', trigger: ['var:zin_pp_sun_sanctuary_by = { exists = yes }'], tip: 'Our realm joins the one that sheltered us.',
        effect: ['var:zin_pp_sun_sanctuary_by = { annex_country = { target = PREV transfer_troops = yes } }'] },
      { text: 'We stay ourselves, under their wing.', ai: 70 },
    ] });
  p.event({ id: 20, kind: 'country', picture: 'southern_warning', title: 'The Sun\'s Wrath', fired_by: 'zin_pp_sun_pulse (the realm or a sanctuary is attacked)',
    desc: 'They have struck at what we shelter. The wardens stand in the square with their spears grounded, waiting for one word, and the old ones say the realm has not been this angry since the First Age.',
    options: [
      { text: 'Let the restraint go.', ai: 'base = 40\nmodifier = {\nadd = 30\nsurrender_progress > 0.1\n}', tip: 'A year of the Sun\'s Wrath; then our restraint is gone and the long penance begins.',
        effect: ['add_timed_idea = { idea = zin_pp_sun_wrath days = 365 }', `country_event = { id = ${p.ev(21)} days = 365 }`] },
      { text: 'We defend, and no more.', ai: 60, effect: [callv(restraint.add, 10)] },
    ] });
  p.event({ id: 21, kind: 'country', picture: 'hermitage', title: 'The Long Penance', fired_by: 'zin_pp_sun.20 (a year after the wrath)',
    desc: 'The wrath has burned out. The wardens have come home and laid their spears down in the temple, and the realm counts what it did in anger.',
    options: [{ text: 'We will mend.', ai: 1, effect: ['set_variable = { zin_pp_sun_restraint = 0 }', 'zin_pp_sun_restraint_refresh = yes', 'add_ideas = zin_pp_sun_penance'] }] });
  return p;
}
