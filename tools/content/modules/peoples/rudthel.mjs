// Rudthel, the blood houses: Masks, Loans and the Night Court (docs/specs/04_mechanics/peoples/rudthel.md). The blood nobles lend to crowns in
// need; a crown that cannot repay finds a masked noble at its council, then on its throne. They feed only on those who owe them. The
// shared tree keeps the Court of Candles.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function rudthel() {
  const p = new People('rudthel', { name: 'the blood houses', spec: 'docs/specs/04_mechanics/peoples/rudthel.md' });
  p.const({ loan_pp: 100, loan_arms: 300, loan_debt: 25, debt_month: 2, call_at: 60, mask_month: 2, feed_men: 300 });
  const debt = p.tie({ id: 'debt', name: 'A Debt to the Blood Houses' });
  const mask = p.tie({ id: 'mask', name: 'A Masked Noble at Court' });
  p.idea('masked', { name: 'A Masked Noble', desc: 'A pale noble in a mask sits on our council. Its advice is excellent, its loans are generous, and nobody has seen it eat.', picture: 'mask_veiled', modifier: { political_power_gain: 0.2, stability_factor: -0.03 } });

  p.category({ title: 'Masks and Loans', icon: 'mask_veiled',
    desc: 'We lend to any crown in need, and the debt grows every month it is unpaid. At sixty we may call it in: silver, a state, or a mask at court. A masked noble who sits long enough chooses the next crown, and the crown is ours. We feed only on those who owe us.' });

  p.onTied(debt, `add_to_variable = { ${debt.var} = ${p.constants.debt_month} }`, `clamp_variable = { var = ${debt.var} min = 0 max = 100 }`,
    `add_manpower = -${p.constants.feed_men}`, `var:${debt.var}_by = { add_manpower = ${p.constants.feed_men} }`);
  p.onTied(mask, `add_to_variable = { ${mask.var} = ${p.constants.mask_month} }`, `clamp_variable = { var = ${mask.var} min = 0 max = 100 }`,
    ifb(`${ge(mask.var, 90)}\nis_subject = no\nhas_country_flag = zin_realm_in_crisis`, `var:${mask.var}_by = { set_autonomy = { target = PREV autonomy_state = zin_autonomy_sworn_realm end_wars = no } }`, `var:${mask.var}_by = { country_event = { id = ${p.ev(12)} } }`));

  p.decision({ id: 'lend', icon: 'coin_chest', title: 'Lend to a Crown',
    desc: 'A crown at war or in crisis needs silver now. We have it, and time.', rootTrigger: 'has_country_flag = zin_folk_rudthel',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nOR = {\nhas_war = yes\nhas_country_flag = zin_realm_in_crisis\nhas_political_power < 30\n}\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nOR = {\nNOT = { has_variable = zin_pp_rudthel_debt_by }\nvar:zin_pp_rudthel_debt_by = { tag = ROOT }\n}\n}', cost: 25, cooldown: 180,
    effect: [tip('zin_pp_rudthel_lend_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_rudthel_lend_tt: '[From.GetName] is offered 100 authority and 300 arms now; its debt to us grows every month until repaid, and the house feeds on its levies meanwhile.' });

  p.decision({ id: 'call', icon: 'scroll_sealed', title: 'Call the Debt',
    desc: 'The debt is long enough. Send the house\'s steward to collect.', rootTrigger: 'has_country_flag = zin_folk_rudthel',
    target: `FROM = {\n${debt.heldByRoot}\n${ge(debt.var, p.constants.call_at)}\nNOT = { has_country_flag = zin_pp_rudthel_called }\n}`, cost: 10,
    effect: [tip('zin_pp_rudthel_call_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm set_country_flag = { flag = zin_pp_rudthel_called days = 365 } }', `FROM = { country_event = { id = ${p.ev(11)} } }`)].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_rudthel_call_tt: '[From.GetName] repays in silver, gives a border state, or takes a masked noble at its council.' });

  p.answer({ title: 'Our Debt to the Blood Houses', icon: 'mask_veiled', visible: 'OR = {\nhas_variable = zin_pp_rudthel_debt_by\nhas_variable = zin_pp_rudthel_mask_by\n}',
    desc: 'We owe the blood houses [?zin_pp_rudthel_debt|0] on their books. Every month it grows, and every month our levies grow thinner. A masked noble at our council is good counsel and worse company.' });
  p.decision({ id: 'repay', answer: true, icon: 'coin_chest', title: 'Repay the House', visible: 'has_variable = zin_pp_rudthel_debt_by', cost: 100,
    desc: 'Pay the debt in full and close the book.', effect: [tip('zin_pp_rudthel_repay_tt'), hidden('var:zin_pp_rudthel_debt_by = { add_political_power = 75 }', 'clear_variable = zin_pp_rudthel_debt', 'clear_variable = zin_pp_rudthel_debt_by')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 20\ncheck_variable = { zin_pp_rudthel_debt > 50 }\n}' });
  p.text({ zin_pp_rudthel_repay_tt: 'Our debt to the blood house is cleared.' });
  p.decision({ id: 'unmask', answer: true, icon: 'eye_watchful', title: 'Unmask the Noble', visible: 'has_variable = zin_pp_rudthel_mask_by', cost: 50,
    desc: 'Tear the mask off the noble at the council table, before the whole court.', effect: [tip('zin_pp_rudthel_unmask_tt'), hidden('if = { limit = { has_idea = zin_pp_rudthel_masked } remove_ideas = zin_pp_rudthel_masked }',
      'var:zin_pp_rudthel_mask_by = { add_dynamic_modifier = { modifier = zin_pp_cause scope = PREV days = 730 } }', 'clear_variable = zin_pp_rudthel_mask', 'clear_variable = zin_pp_rudthel_mask_by', 'clear_variable = zin_pp_rudthel_debt', 'clear_variable = zin_pp_rudthel_debt_by', 'add_stability = -0.05')].join('\n'),
    ai: 'base = 5\nmodifier = {\nadd = 20\ncheck_variable = { zin_pp_rudthel_mask > 60 }\n}' });
  p.text({ zin_pp_rudthel_unmask_tt: 'The masked noble flees: our debt is void in the scandal, but the blood house gains a grievance against us.' });

  p.event({ id: 10, kind: 'country', picture: 'golden_court', title: 'A Generous Lender', fired_by: 'zin_pp_rudthel_lend',
    desc: 'A pale gentleman of [zin_pp_holder.GetName] has called at court after dark with a chest of silver and a ledger. The terms are easy, he says. There is no hurry to repay.',
    options: [
      { text: 'Take the silver.', ai: 'base = 60\nmodifier = {\nadd = 30\nhas_political_power < 30\n}', tip: 'We gain 100 authority and 300 arms, and owe the house a growing debt.',
        effect: [`add_political_power = ${p.constants.loan_pp}`, `add_equipment_to_stockpile = { type = zin_arms_equipment amount = ${p.constants.loan_arms} }`, 'event_target:zin_pp_holder = {', callv(debt.add, p.c('loan_debt')), '}'] },
      { text: 'We do not borrow at night.', ai: 40 },
    ] });
  p.event({ id: 11, kind: 'country', picture: 'golden_court', title: 'The Steward of the House', fired_by: 'zin_pp_rudthel_call',
    desc: 'The steward of [zin_pp_holder.GetName] has come with the ledger. The debt is due. He is polite, and he does not blink.',
    options: [
      { text: 'Repay it in silver.', ai: 'base = 40', trigger: ['has_political_power > 99'], tip: 'We pay 100 authority, and the debt is cleared.', effect: ['add_political_power = -100', 'event_target:zin_pp_holder = { add_political_power = 100 }', 'clear_variable = zin_pp_rudthel_debt', 'clear_variable = zin_pp_rudthel_debt_by'] },
      { text: 'Give the house a border land.', ai: 'base = 20', trigger: ['any_owned_state = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } }'], tip: 'A border state passes to the house, and the debt is cleared.',
        effect: ['random_owned_state = { limit = { is_capital = no any_neighbor_state = { is_owned_by = event_target:zin_pp_holder } } transfer_state_to = event_target:zin_pp_holder }', 'clear_variable = zin_pp_rudthel_debt', 'clear_variable = zin_pp_rudthel_debt_by'] },
      { text: 'Seat one of their nobles on our council.', ai: 'base = 40', tip: 'A masked noble joins our council; the debt is forgiven, and the mask grows in power every month.',
        effect: ['add_ideas = zin_pp_rudthel_masked', 'clear_variable = zin_pp_rudthel_debt', 'clear_variable = zin_pp_rudthel_debt_by', 'event_target:zin_pp_holder = {', callv(mask.add, 20), '}'] },
    ] });
  p.event({ id: 12, kind: 'country', picture: 'golden_court', title: 'The Mask Chooses the Crown', fired_by: 'zin_pp_rudthel_pulse, tied side (a masked court in crisis)',
    desc: 'The court of [zin_pp_realm.GetName] could not agree on its next crown, and the masked noble chose for it. Its new ruler owes the house everything.',
    options: [{ text: 'Another crown in the Night Court.', ai: 1 }] });
  return p;
}
