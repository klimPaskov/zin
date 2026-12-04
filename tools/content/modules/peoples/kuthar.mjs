// Kuthar, the barrow-kings: the Barrow-Fields and the Oath-Sworn (docs/specs/04_mechanics/peoples/kuthar.md). A barrow-king is held only
// inside his barrow-lands (the creature behaviour's habitat gives the home ground and the faintness beyond it), so he grows by raising barrows
// where the dead lie thick and by holding the living crowns around him to oaths. The shared tree keeps the barrow-court. Nothing here says
// what the dead are to Zol.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { withSoldiers } from '../../lib/manpower.mjs';

export default function kuthar() {
  const p = new People('kuthar', { name: 'the barrow-kings', spec: 'docs/specs/04_mechanics/peoples/kuthar.md' });
  p.const(withSoldiers({ raise: 20, raise_war: 15, oath_month: 1, call_men: 3000, chill_days: 730 }, k => k === 'call_men'));
  const barrow = p.stateValue({ id: 'barrow', name: 'Barrow-Land', icon: 'grave_field', flagAt: [30, 70],
    desc: 'Grave-mounds rise on this land, kerbed with standing stones. The barrow-kings and their hosts are strong here and nowhere else.',
    mods: { local_manpower: -0.002 } });
  p.dyn('barrow_home', { name: 'Barrow-Ground', desc: 'The barrow-hosts walk easily among their mounds.', icon: 'grave_field', state: true,
    enable: 'zin_state_has_controller = yes\nCONTROLLER = { has_country_flag = zin_folk_kuthar }', lines: [['local_supplies_for_controller', 0.2], ['army_speed_factor_for_controller', 0.1]] });
  const oath = p.tie({ id: 'oath', name: 'The Oath of the Barrows' });
  p.dyn('chill', { name: 'The Barrows\' Chill', desc: 'We broke an oath sworn to a dead king, and the cold of the barrows has come into our halls.', icon: 'grave_field', lines: [['stability_factor', -0.05], ['war_support_factor', -0.05]] });

  p.category({ title: 'The Barrow-Fields', icon: 'dead_crown',
    desc: 'A barrow-king is held only inside his barrow-lands. Raise barrows on our own land and on the fields beyond it, more where a war is being fought; a foreign field raised to seventy is ours to claim. The living crowns around us may swear the Oath of the Barrows: the oath-sworn send men when the king calls, and a crown that breaks the oath feels the barrows\' chill.' });

  p.pulse('every_owned_state = {', ifb(`${ge(barrow.var, 30)}\nNOT = { has_dynamic_modifier = { modifier = zin_pp_kuthar_barrow_home } }`, 'add_dynamic_modifier = { modifier = zin_pp_kuthar_barrow_home }'), '}');
  p.onTied(oath, `add_to_variable = { ${oath.var} = ${p.constants.oath_month} }`, `clamp_variable = { var = ${oath.var} min = 0 max = 100 }`);

  p.decision({ id: 'raise', icon: 'grave_field', title: 'Raise a Barrow', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Send the barrow-builders to a field beyond our land, where the dead lie in the earth, and raise a mound over them.', rootTrigger: 'has_country_flag = zin_folk_kuthar',
    target: `FROM = {\n${lt(barrow.var, 100)}\nNOT = { has_state_flag = zin_pp_kuthar_raised }\n}`, cost: 25,
    effect: [tip('zin_pp_kuthar_raise_tt'), hidden('FROM = {', callv(barrow.add, p.c('raise')), ifb('zin_state_has_owner = yes\nOWNER = { has_war = yes }', callv(barrow.add, p.c('raise_war'))), 'set_state_flag = { flag = zin_pp_kuthar_raised days = 180 }', '}')].join('\n'),
    ai: 'base = 15\nmodifier = {\nadd = 10\nFROM = { zin_state_has_owner = yes OWNER = { has_war = yes } }\n}' });
  p.decision({ id: 'raise_home', icon: 'grave_field', title: 'Raise the Home Barrows', stateTarget: true, targetArray: 'controlled_states',
    desc: 'Raise new mounds on our own land, so the king\'s host stands strong at home.', rootTrigger: 'has_country_flag = zin_folk_kuthar',
    target: `FROM = {\nis_owned_by = ROOT\n${lt(barrow.var, 100)}\nNOT = { has_state_flag = zin_pp_kuthar_raised }\n}`, cost: 15,
    effect: [tip('zin_pp_kuthar_raise_tt'), hidden('FROM = {', callv(barrow.add, p.c('raise')), 'set_state_flag = { flag = zin_pp_kuthar_raised days = 180 }', '}')].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_kuthar_raise_tt: 'The barrow-land of [From.GetName] grows by 20, and by 15 more where its owner is at war.' });

  p.decision({ id: 'claim_field', icon: 'dead_crown', title: 'Claim the Field of the Dead', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The field beyond our border is more barrow than farm. The dead claim it.', rootTrigger: 'has_country_flag = zin_folk_kuthar\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_kuthar_barrow_70\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_kuthar_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 30,
    effect: [tip('zin_pp_kuthar_claim_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_kuthar_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 25 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_kuthar_claim_tt: 'The owner of [From.GetName] is asked to give the field to the barrow-court; a refusal leaves us a claim, and the field may be taken by a border war in which our host fights among its own mounds.' });
  p.askText = 'A herald of the barrow-court of [zin_pp_asker.GetName] came out of the mist at [zin_pp_state.GetName] in grave-gold and said that the field belongs to the dead buried in it. The farmers there have stopped ploughing near the mounds.';
  p.effect('on_refused', '# A refused field of the dead may be taken. Scope: the barrow-court.\nevent_target:zin_pp_state = { set_state_flag = { flag = zin_pp_kuthar_refused days = 730 } }');
  p.decision({ id: 'take_field', icon: 'dead_ranks_far', title: 'Take the Field', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'They would not give the field. The barrow-host walks out among the mounds.', rootTrigger: 'has_country_flag = zin_folk_kuthar\nhas_war = no\nhas_border_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_kuthar_refused\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 40,
    effect: [tip('zin_pp_kuthar_take_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_kuthar_border_war = yes }')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_kuthar_take_tt: 'A border war for the field of [From.GetName] alone; it is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.25, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });

  p.decision({ id: 'herald', icon: 'beacon', title: 'Send the Herald of the Barrows',
    desc: 'Send the herald to a living crown nearby with the old words: swear to the king under the mound, as your fathers swore.', rootTrigger: 'has_country_flag = zin_folk_kuthar',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_country_flag = zin_folk_kuthar }\nNOT = { has_variable = zin_pp_kuthar_oath_by }\nNOT = { has_war_with = ROOT }\nzin_pp_fair_target = yes\n}', cost: 20, cooldown: 180,
    effect: [tip('zin_pp_kuthar_herald_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_kuthar_herald_tt: '[From.GetName] is asked to swear the Oath of the Barrows. The oath grows with every year it is kept.' });

  p.decision({ id: 'call_oath', icon: 'levy_muster', title: 'Call the Oath',
    desc: 'The king calls the oath-sworn to send men.', rootTrigger: 'has_country_flag = zin_folk_kuthar',
    target: `FROM = {\n${oath.heldByRoot}\n${ge(oath.var, 20)}\nNOT = { has_country_flag = zin_pp_kuthar_called }\n}`, cost: 10,
    effect: [tip('zin_pp_kuthar_call_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm set_country_flag = { flag = zin_pp_kuthar_called days = 365 } }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 20\nhas_war = yes\n}' });
  p.text({ zin_pp_kuthar_call_tt: '[From.GetName] must send men to the barrow-court, or break the oath and give us our quarrel.' });

  p.decision({ id: 'bind_heir', icon: 'heir_rolls', title: 'Bind the Heir by the Oath',
    desc: 'The oath-sworn crown has no heir its court agrees on. The dead king\'s oath binds whoever takes it.', rootTrigger: 'has_country_flag = zin_folk_kuthar',
    target: `FROM = {\n${oath.heldByRoot}\n${ge(oath.var, 50)}\nhas_country_flag = zin_realm_in_crisis\nis_subject = no\nzin_pp_fair_target = yes\n}`, cost: 75,
    effect: [tip('zin_pp_kuthar_bind_tt'), hidden('set_autonomy = { target = FROM autonomy_state = zin_autonomy_sworn_realm end_wars = no }')].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_kuthar_bind_tt: '[From.GetName] becomes the sworn realm of the barrow-court.' });

  p.event({ id: 10, kind: 'country', picture: 'grave_muster', title: 'The Herald of the Barrows', fired_by: 'zin_pp_kuthar_herald',
    desc: 'A herald of [zin_pp_holder.GetName] in grave-gold came to our hall at dusk and spoke the old words: our fathers swore to the king under the mound, and the king asks it of us again.',
    options: [
      { text: 'Swear the oath. The dead keep their word.', ai: 'base = 30\nmodifier = {\nadd = 30\nnum_divisions < 8\n}', tip: 'We swear the Oath of the Barrows.', effect: ['event_target:zin_pp_holder = {', callv(oath.add, 10), '}'] },
      { text: 'Our oaths are to the living.', ai: 70 },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'grave_muster', title: 'The Oath Is Called', fired_by: 'zin_pp_kuthar_call_oath',
    desc: 'The herald has come again. The king under the mound calls the oath: men to his host, as we swore.',
    options: [
      { text: 'Send the men we swore.', ai: 'base = 60', tip: 'Six hundred of our levies go to the barrow-court.', effect: [`add_manpower = -${p.constants.call_men}`, `event_target:zin_pp_holder = { add_manpower = ${p.constants.call_men} }`, 'event_target:zin_pp_holder = {', callv(oath.add, 10), '}'] },
      { text: 'Break the oath.', ai: 40, tip: 'The oath ends; the barrow-court gains a grievance against us, and the barrows\' chill comes into our halls for two years.',
        effect: [`add_dynamic_modifier = { modifier = zin_pp_kuthar_chill days = ${p.constants.chill_days} }`, 'event_target:zin_pp_holder = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 730 } }', 'clear_variable = zin_pp_kuthar_oath', 'clear_variable = zin_pp_kuthar_oath_by'] },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'grave_muster', title: 'The Field Is the King\'s', fired_by: 'zin_pp_kuthar_border_war (won)',
    desc: 'The living fled the field before the barrow-host. The mounds are the king\'s, and the field with them.', options: [{ text: 'Raise another mound.', ai: 1, effect: ['event_target:zin_pp_state = {', callv(barrow.add, 20), '}'] }] });
  p.event({ id: 51, kind: 'country', picture: 'grave_muster', title: 'The Living Held the Field', fired_by: 'zin_pp_kuthar_border_war (lost)',
    desc: 'The living held the field with fire and iron, and the barrow-host went back to its mounds.', options: [{ text: 'The dead are patient.', ai: 1 }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_wilds', title: 'The Field Quiet', fired_by: 'zin_pp_kuthar_border_war (cancelled)',
    desc: 'The fight for the field has ended without a winner.', options: [{ text: 'Let the mist settle.', ai: 1 }] });
  return p;
}
