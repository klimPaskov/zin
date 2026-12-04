// The arcanists of the Zhen Hills: Wards for Sale (docs/specs/04_mechanics/peoples/arcanists.md). The arcanists sell wards against magic: a warded
// realm's land resists the other peoples' spreading marks (the dead's blight, demon burning, the moon-curse, goblin warrens and mycid rings fall
// there each month), and a ward unpaid is unsealed. What the arcanists are stays unsaid. The shared tree keeps the kiln and the gate.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

const WARDED = [['zin_pp_dead_blight', 'zin_pp_dead_state_add_blight'], ['zin_pp_demons_burning', 'zin_pp_demons_state_add_burning'], ['zin_pp_ulvkarn_curse', 'zin_pp_ulvkarn_state_add_curse'],
  ['zin_pp_goblins_warren', 'zin_pp_goblins_state_add_warren'], ['zin_pp_mycids_web', 'zin_pp_mycids_state_add_web']];

export default function arcanists({ built = [] } = {}) {
  const p = new People('arcanists', { name: 'the arcanists of the Zhen Hills', spec: 'docs/specs/04_mechanics/peoples/arcanists.md' });
  p.const({ ward: 40, ward_month: 3, ward_pp: 40, warden_months: 12 });
  const ward = p.tie({ id: 'ward', name: 'A Ward of the Zhen Hills' });
  p.idea('warden', { name: 'A Clay Warden', desc: 'A clay warden of the Zhen Hills, sealed with words, stands with our host.', picture: 'staff_arcane', modifier: { army_defence_factor: 0.1 } });

  p.category({ title: 'The Wards', icon: 'staff_arcane',
    desc: 'We sell wards against magic to the realms around us. A warded realm\'s land throws off the marks other peoples spread on it: blight, burning, curse, warrens and rings all fall there each month. A ward fades unless renewed; a ward of ten years may be paid for in land.' });

  // the warded realm's side: the ward fades, and the marks of other peoples on its land fall each month while it holds
  const present = WARDED;
  p.onTied(ward, `subtract_from_variable = { ${ward.var} = ${p.constants.ward_month} }`, `add_to_variable = { zin_pp_arcanists_years = 0.0834 }`,
    'every_owned_state = {', ...present.map(([v, eff]) => `if = { limit = { has_variable = ${v} check_variable = { ${v} > 0 } } set_temp_variable = { zin_arg_value = -3 } ${eff} = yes }`), '}',
    ifb(lt(ward.var, 1), `clear_variable = ${ward.var}`, `clear_variable = ${ward.var}_by`));
  p.decision({ id: 'sell', icon: 'staff_arcane', title: 'Sell a Ward',
    desc: 'A realm fears what is creeping over its border. We can seal it out.', rootTrigger: 'has_country_flag = zin_folk_arcanists',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nOR = {\nNOT = { has_variable = zin_pp_arcanists_ward_by }\nvar:zin_pp_arcanists_ward_by = { tag = ROOT }\n}\n}', cost: 0, cooldown: 180,
    effect: [tip('zin_pp_arcanists_sell_tt'), hidden(`add_political_power = ${p.constants.ward_pp}`, 'save_event_target_as = zin_pp_holder', `FROM = { save_event_target_as = zin_pp_realm add_political_power = -${p.constants.ward_pp} }`, callv(ward.add, p.c('ward')))].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_arcanists_sell_tt: '[From.GetName] pays 40 authority for a ward (40): for as long as it holds, the blight, burning, curse, warrens and rings of other peoples fall on its land each month.' });
  p.decision({ id: 'lend_warden', icon: 'staff_arcane', title: 'Lend a Clay Warden',
    desc: 'A warded realm is at war. Lend it a warden of clay.', rootTrigger: 'has_country_flag = zin_folk_arcanists',
    target: `FROM = {\n${ward.heldByRoot}\nhas_war = yes\nNOT = { has_idea = zin_pp_arcanists_warden }\n}`, cost: 20,
    effect: 'FROM = { add_timed_idea = { idea = zin_pp_arcanists_warden days = 365 } }', ai: 'base = 20' });
  p.decision({ id: 'land', icon: 'charter_old', title: 'Take the Ward\'s Price in Land',
    desc: 'The realm has been warded ten years. Ask for a hill of its border.', rootTrigger: 'has_country_flag = zin_folk_arcanists',
    target: `FROM = {\n${ward.heldByRoot}\ncheck_variable = { zin_pp_arcanists_years > 9.9 }\nany_owned_state = { is_capital = no any_neighbor_state = { is_owned_by = ROOT } }\nNOT = { has_country_flag = zin_pp_arcanists_asked }\n}`, cost: 20,
    effect: [tip('zin_pp_arcanists_land_tt'), hidden('FROM = { set_country_flag = { flag = zin_pp_arcanists_asked days = 1825 } random_owned_state = { limit = { is_capital = no any_neighbor_state = { is_owned_by = ROOT } } save_event_target_as = zin_pp_state } }', 'set_temp_variable = { zin_arg_chance = 50 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_arcanists_land_tt: '[From.GetName] is asked to pay its long ward with a border land; a refusal leaves us a claim.' });
  p.askText = 'The arcanists of [zin_pp_asker.GetName] have kept our ward ten years. Their messenger, who would not take off his hood, asks for [zin_pp_state.GetName] in payment.';
  return p;
}
