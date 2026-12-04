// Demons: the Burning and the Pacts (docs/specs/04_mechanics/peoples/demons.md). Where demons rule the land burns, and the burning creeps
// over the border; pacts take pieces of mortal rulers' souls until the realm is a thrall; the lords vie for precedence and the one who
// holds Ulgoch's favour may call the Summons once the Last Crowns begin. No text links the Deliverer to any of this (the secret), and no
// text uses the singular word the secrecy check guards.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { withSoldiers } from '../../lib/manpower.mjs';

export default function demons() {
  const p = new People('demons', { name: 'the lords of the burning lands', spec: 'docs/specs/04_mechanics/peoples/demons.md' });
  p.const(withSoldiers({ burn_month: 2, burn_spread: 1, kindle: 20, precedence_start: 30, precedence_decay: -1, bid: 15, rival_loss: -20, pact_gift_pp: 150, pact_gift_men: 20000 }, k => k === 'pact_gift_men'));
  const prec = p.value({ id: 'precedence', name: 'Precedence in the Nether', icon: 'nether_gate', start: 'precedence_start', centre: 50,
    desc: 'The lord\'s standing among the lords of the Nether. Thralls and burned land raise it; defeats and idle years lower it.',
    mods: { army_attack_factor: 0.002, political_power_gain: 0.004 } });
  const burn = p.stateValue({ id: 'burning', name: 'The Burning', icon: 'ashen_waste', flagAt: [30, 60, 90],
    desc: 'The land burns from below. Crops wither, wells taste of ash, and those who are not of the Nether sicken here.',
    mods: { local_manpower: -0.006, local_supplies: -0.004 } });
  p.dyn('hell_touched', { name: 'Hell-Touched Land', desc: 'Armies that are not of the Nether wither on this ground.', icon: 'ember_desert', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { NOT = { has_country_flag = zin_folk_demons } }', lines: [['attrition_for_controller', 0.15]] });
  const pact = p.tie({ id: 'pact', name: 'Pieces of the Soul' });
  p.idea('bound', { name: 'Bound to the Nether', desc: 'The ruler gave away a soul by pieces, and the last piece is gone. The crown answers to a lord of the burning lands.', picture: 'nether_gate',
    modifier: { army_attack_factor: 0.1, stability_factor: -0.1, war_support_factor: 0.1 } });

  p.category({ title: 'The Burning', icon: 'nether_gate',
    desc: 'Our precedence in the Nether stands at [?zin_pp_demons_precedence|0] of a hundred. Our land burns and the burning spreads over every border: at thirty a neighbour\'s land is scorched, at sixty it is hell-touched and its armies wither there, and at ninety it is burned through, a land its owner cannot keep. Mortal rulers in trouble will listen to an offer, and each pact takes a piece of a soul; at three the realm is ours.' });

  // ---- the pulse: the realm's land burns, the burning creeps, precedence follows the thralls
  p.pulse('every_owned_state = {', callv(burn.add, p.c('burn_month')),
    ifb(ge(burn.var, 40), 'every_neighbor_state = {', 'limit = { impassable = no NOT = { is_owned_by = event_target:zin_pp_self } }', callv(burn.add, p.c('burn_spread')),
      ifb(`${ge(burn.var, 60)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_demons_hell_touched } }`, 'add_dynamic_modifier = { modifier = zin_pp_demons_hell_touched }'), '}'),
    '}',
    callv(prec.add, p.c('precedence_decay')),
    'set_temp_variable = { zin_t_th = num_subjects }', 'clamp_temp_variable = { var = zin_t_th min = 0 max = 5 }', 'set_temp_variable = { zin_arg_value = zin_t_th }', `${prec.add} = yes`);
  // the people-wide layer: who holds Ulgoch's favour
  p.tick('set_temp_variable = { zin_t_best = -1 }', 'every_country = {', 'limit = { has_country_flag = zin_folk_demons has_capitulated = no }',
    ifb(`check_variable = { ${prec.var} > zin_t_best }`, `set_temp_variable = { zin_t_best = ${prec.var} }`, 'save_event_target_as = zin_pp_demons_first'), '}',
    'if = {', 'limit = { has_event_target = zin_pp_demons_first }',
    'every_country = {', 'limit = { has_country_flag = zin_pp_demons_favoured NOT = { tag = event_target:zin_pp_demons_first } }', 'clr_country_flag = zin_pp_demons_favoured',
    'save_event_target_as = zin_pp_demons_fallen', 'event_target:zin_pp_demons_first = { save_event_target_as = zin_pp_demons_rival }', 'activate_mission = zin_pp_demons_rival', '}',
    'event_target:zin_pp_demons_first = { if = { limit = { NOT = { has_country_flag = zin_pp_demons_favoured } } set_country_flag = zin_pp_demons_favoured set_variable = { global.zin_pp_demons_favour = THIS } } }', '}');

  // ---- decisions
  p.decision({ id: 'kindle', icon: 'ashen_waste', title: 'Kindle the Border', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Open a vent under the neighbour\'s fields and let the burning in.',
    rootTrigger: 'has_country_flag = zin_folk_demons', target: `FROM = {\n${lt(burn.var, 100)}\nNOT = { has_state_flag = zin_pp_demons_kindled }\n}`, cost: 40,
    effect: [tip('zin_pp_demons_kindle_tt'), hidden('FROM = {', callv(burn.add, p.c('kindle')), 'set_state_flag = { flag = zin_pp_demons_kindled days = 180 }', '}')].join('\n'),
    ai: 'base = 10\nmodifier = {\nadd = 10\nFROM = { zin_state_has_owner = yes OWNER = { num_divisions < 10 } }\n}' });
  p.text({ zin_pp_demons_kindle_tt: 'The burning of [From.GetName] grows by 20; a state can be kindled once in half a year.' });

  p.decision({ id: 'offer_pact', icon: 'black_compact', title: 'Offer a Pact',
    desc: 'A mortal ruler is losing a war, or a crown, or a reason to go on. Send a voice to whisper what can be had, and what it costs.',
    rootTrigger: 'has_country_flag = zin_folk_demons\nNOT = { has_country_flag = zin_pp_demons_pact_cd }',
    target: ['FROM = {', 'NOT = { tag = ROOT }', 'NOT = { has_country_flag = zin_folk_demons }', 'NOT = { has_country_flag = zin_folk_the_dead }', 'NOT = { has_country_flag = zin_folk_elves }', 'NOT = { has_country_flag = zin_folk_sun_elves }',
      'zin_pp_fair_target = yes', 'is_subject = no', 'NOT = { has_idea = zin_pp_demons_bound }',
      OR('AND = { has_war = yes surrender_progress > 0.2 }', 'has_stability < 0.3', 'has_country_flag = zin_realm_in_crisis'),
      'OR = {\nNOT = { has_variable = zin_pp_demons_pact_by }\nvar:zin_pp_demons_pact_by = { tag = ROOT }\n}', '}'].join('\n'),
    cost: 50,
    effect: [tip('zin_pp_demons_pact_tt'), hidden('set_country_flag = { flag = zin_pp_demons_pact_cd days = 180 }', 'save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_demons_pact_tt: 'The ruler of [From.GetName] hears what can be had. Every pact accepted takes a piece of the soul; at the third piece the realm is our thrall.' });

  p.decision({ id: 'call_burned', icon: 'ember_desert', title: 'Call the Burned Land', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The land is burned through. Nothing grows there that the owner would want. Tell them to leave it.',
    rootTrigger: 'has_country_flag = zin_folk_demons\nhas_war = no',
    target: `FROM = {\nzin_state_has_owner = yes\nhas_state_flag = zin_pp_demons_burning_90\nNOT = { has_state_flag = zin_pp_demons_called }\nOWNER = { zin_pp_fair_target = yes NOT = { has_country_flag = zin_folk_demons } }\n}`, cost: 30,
    effect: [tip('zin_pp_demons_call_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_demons_called days = 365 } }', 'set_temp_variable = { zin_arg_chance = 55 }', 'zin_pp_cede_ask = yes')].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_demons_call_tt: 'The owner of [From.GetName] is told to give up a land it cannot keep. A refusal opens the way to take it by a border war.' });
  p.askText = 'A herald from [zin_pp_asker.GetName] has come out of the smoke to say that [zin_pp_state.GetName] is burned through and belongs to the Nether now. Our reeves there report the wells are bitter and the children cough at night.';
  p.effect('on_refused', '# A refused burned land may be taken. Scope: the lord.\nevent_target:zin_pp_state = { set_state_flag = { flag = zin_pp_demons_refused days = 730 } }');
  p.decision({ id: 'take_burned', icon: 'ember_desert', title: 'Take the Burned Land', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'They would not leave it. Send the hosts across the ash.',
    rootTrigger: 'has_country_flag = zin_folk_demons\nhas_war = no\nhas_border_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_demons_refused\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 40,
    effect: [tip('zin_pp_demons_take_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_demons_border_war = yes }')].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_demons_take_tt: 'A border war for [From.GetName] alone, fought on burning ground; the land is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.3, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'bid', icon: 'throne_ashen', title: 'Bid for Precedence', cooldown: 365,
    desc: 'Send the tribute of a year to the court of the Nether, and see whose name is read first.',
    visible: 'has_country_flag = zin_folk_demons', cost: 75, effect: callv(prec.add, p.c('bid')), ai: `base = 5\nmodifier = {\nadd = 10\n${ge(prec.var, 60)}\n}` });
  p.decision({ id: 'summons', icon: 'banner_black', title: 'The Summons',
    desc: 'Ulgoch\'s favour is ours, and the Last Crowns are being fought. Call every lord of the burning lands to one war.',
    visible: 'has_country_flag = zin_folk_demons', available: 'has_country_flag = zin_pp_demons_favoured\nhas_global_flag = zin_war_of_last_crowns\nis_in_faction = no', cost: 100, once: true,
    effect: [tip('zin_pp_demons_summons_tt'), hidden('create_faction = zin_pp_demons_summons_name', 'save_event_target_as = zin_pp_holder',
      `every_country = {\nlimit = {\nhas_country_flag = zin_folk_demons\nNOT = { tag = ROOT }\nis_in_faction = no\n}\ncountry_event = { id = ${p.ev(12)} }\n}`)].join('\n'),
    ai: 'base = 40' });
  p.text({ zin_pp_demons_summons_tt: 'We found the Summons: every lord of the burning lands is called to our banner, and any who stay away lose precedence.', zin_pp_demons_summons_name: 'The Summons of the Nether' });

  p.decision({ id: 'rival', icon: 'crown_broken', title: 'A Rival Lord',
    desc: 'Another lord\'s name is read first in the Nether now. Win back Ulgoch\'s favour within half a year, or pay the rival in land.',
    visible: 'has_country_flag = zin_folk_demons',
    mission: { days: 180, timeout: [ifb('has_variable = global.zin_pp_demons_favour', 'var:global.zin_pp_demons_favour = { save_event_target_as = zin_pp_demons_rival }', 'random_owned_state = {', 'limit = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_demons_rival } }', 'transfer_state_to = event_target:zin_pp_demons_rival', '}'), callv(prec.add, p.c('rival_loss'))].join('\n') },
    available: 'has_country_flag = zin_pp_demons_favoured', ai: 'base = 1' });

  // ---- events
  p.event({ id: 10, kind: 'country', picture: 'ember_lands_storm', title: 'A Voice at Night', fired_by: 'zin_pp_demons_offer_pact',
    desc: 'The ruler woke in the dark with the smell of smoke in the room and a voice at the foot of the bed. It spoke of [zin_pp_holder.GetName] and of what could be done for this realm by morning: armies, silver, a rival in the grave. It asked only a little in return, and it would not say what.',
    options: [
      { text: 'Take what is offered.', ai: 'base = 30\nmodifier = {\nadd = 30\nhas_war = yes\nsurrender_progress > 0.4\n}\nmodifier = {\nadd = 20\nhas_country_leader_with_trait = zin_trait_temper_ambitious\n}', tip: 'The realm is given what it most needs now. A piece of the ruler\'s soul goes with it.',
        effect: [ifb('has_war = yes', `add_manpower = ${p.constants.pact_gift_men}`, 'add_timed_idea = { idea = zin_pp_demons_pact_gift days = 365 }'), 'else = {', `add_political_power = ${p.constants.pact_gift_pp}`, 'add_stability = 0.1', '}',
          'event_target:zin_pp_holder = {', callv(pact.add, 34), '}',
          ifb('check_variable = { zin_pp_demons_pact > 99 }', 'add_ideas = zin_pp_demons_bound', 'event_target:zin_pp_holder = { set_autonomy = { target = PREV autonomy_state = zin_autonomy_sworn_realm end_wars = no } }', `event_target:zin_pp_holder = { country_event = { id = ${p.ev(11)} } }`)] },
      { text: 'Light every lamp in the palace and send it away.', ai: 'base = 40\nmodifier = {\nadd = 30\nhas_country_leader_with_trait = zin_trait_temper_pious\n}', effect: ['add_stability = -0.02'] },
    ] });
  p.idea('pact_gift', { name: 'What the Voice Gave', desc: 'Our hosts fight as if something walks behind them, and nobody asks what.', picture: 'black_compact',
    modifier: { army_attack_factor: 0.1, army_org_factor: 0.1 } });
  p.event({ id: 11, kind: 'country', picture: 'ember_lands_storm', title: 'The Last Piece', fired_by: 'zin_pp_demons.10 (the third pact)',
    desc: 'The ruler of [zin_pp_realm.GetName] has given the last piece. Their court still sits and their banners still fly, but the crown is ours to command.',
    options: [{ text: 'Another crown for the Nether.', ai: 1, effect: [callv(prec.add, 10)] }] });
  p.event({ id: 12, kind: 'country', picture: 'grave_muster', title: 'The Summons', fired_by: 'zin_pp_demons_summons',
    desc: 'The lord who holds Ulgoch\'s favour, [zin_pp_holder.GetName], has sent the Summons through the fire: every lord of the burning lands is called to one war.',
    options: [
      { text: 'We answer the Summons.', ai: 70, tip: 'We join the Summons of the Nether.', effect: ['event_target:zin_pp_holder = { add_to_faction = PREV }'] },
      { text: 'We have our own wars.', ai: 30, tip: 'Our precedence falls by 20.', effect: [callv(prec.add, -20)] },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'ember_lands_storm', title: 'The Ash Is Ours', fired_by: 'zin_pp_demons_border_war (won)',
    desc: 'The defenders broke on the burning ground and the land is ours. It will burn the brighter for it.',
    options: [{ text: 'Let it burn.', ai: 1, effect: [callv(prec.add, 10)] }] });
  p.event({ id: 51, kind: 'country', picture: 'ember_lands_storm', title: 'Thrown Back From the Ash', fired_by: 'zin_pp_demons_border_war (lost)',
    desc: 'The mortals held. Our hosts came back across the ash with less than they took out, and the court of the Nether has heard of it.',
    options: [{ text: 'The burning is patient.', ai: 1, effect: [callv(prec.add, -10)] }] });
  p.event({ id: 52, kind: 'country', picture: 'ember_lands_storm', title: 'The Ash Settles', fired_by: 'zin_pp_demons_border_war (cancelled)',
    desc: 'The fighting on the burning border has died down without a winner. The ash settles over both sides.',
    options: [{ text: 'It will not stay settled.', ai: 1 }] });
  return p;
}
