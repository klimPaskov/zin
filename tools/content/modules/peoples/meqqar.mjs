// The Sulvaith (Meqqar): the Moulting Grounds (docs/specs/04_mechanics/peoples/meqqar.md). Each generation of the living vapour needs larger
// shells and new moulting grounds on lake, salt and coastal shores; the moult is the people's weakest month, and every grounds-war is fought
// knowing it is coming. The shared tree keeps the shell rows and the moult stage.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function meqqar() {
  const p = new People('meqqar', { name: 'the Sulvaith shores', spec: 'docs/specs/04_mechanics/peoples/meqqar.md' });
  p.const({ due_month: 8, rights_moults: 2, salt_pp: 25 });
  const due = p.value({ id: 'due', name: 'The Moult Due', icon: 'harbour_lake', start: 20, centre: 0,
    desc: 'How near the next moult is. At a hundred the folk leave their shells for larger ones, and for a month they are a cloud any wind can scatter.', mods: { army_defence_factor: 0.0005 },
    tiers: [{ at: 100, up: `country_event = { id = ${p.ev(20)} }` }] });
  const rights = p.tie({ id: 'rights', name: 'Moulting Rights' });
  p.idea('moulting', { name: 'The Moult', desc: 'Our folk are between shells. Nothing is weaker than a Sulvaith in the moult.', picture: 'harbour_lake', modifier: { army_defence_factor: -0.3, army_attack_factor: -0.3 } });
  p.idea('grown', { name: 'The Larger Shells', desc: 'The folk have moulted into larger shells, and are stronger than before.', picture: 'harbour_lake', modifier: { army_defence_factor: 0.1, max_dig_in_factor: 0.1 } });
  p.dyn('grounds', { name: 'Moulting Grounds', desc: 'The Sulvaith moult on this shore. They guard it as other peoples guard their cities.', icon: 'harbour_lake', state: true, lines: [['local_supplies', 0.1]] });

  p.category({ title: 'The Moulting Grounds', icon: 'harbour_lake',
    desc: 'The moult is due at [?zin_pp_meqqar_due|0] of a hundred. At a hundred our folk leave their shells and are weak for a month, then stronger for a year. Each generation needs new grounds: a realm that grants us moulting rights on its shore gives that shore to us after two moults.' });

  p.pulse(callv(due.add, p.c('due_month')));
  p.onTied(rights, ifb(`check_variable = { ${rights.var} > ${p.constants.rights_moults - 1} }`, 'var:zin_pp_meqqar_rights_by = { save_event_target_as = zin_pp_holder }',
    'random_owned_state = { limit = { has_state_flag = zin_pp_meqqar_granted } transfer_state_to = event_target:zin_pp_holder clr_state_flag = zin_pp_meqqar_granted }', `clear_variable = ${rights.var}`, `clear_variable = ${rights.var}_by`));
  p.effect('moult', ['# The moult: a month of weakness, a year of strength; every granted shore counts one moult. Scope: the realm.', 'add_timed_idea = { idea = zin_pp_meqqar_moulting days = 30 }', `set_variable = { ${due.var} = 0 }`, `${due.var}_refresh = yes`,
    'every_country = { limit = { has_variable = zin_pp_meqqar_rights_by var:zin_pp_meqqar_rights_by = { tag = PREV } } add_to_variable = { zin_pp_meqqar_rights = 1 } }'].join('\n'));

  p.decision({ id: 'shore', icon: 'harbour_lake', title: 'Seek a Larger Shore', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The next generation needs larger grounds. Ask the owner of a shore for moulting rights.', rootTrigger: 'has_country_flag = zin_folk_meqqar\nhas_war = no',
    target: 'FROM = {\nis_coastal = yes\nis_capital = no\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_meqqar_granted }\nNOT = { has_state_flag = zin_pp_meqqar_asked }\nOWNER = { zin_pp_fair_target = yes NOT = { has_variable = zin_pp_meqqar_rights_by } }\n}', cost: 25,
    effect: [tip('zin_pp_meqqar_shore_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_meqqar_asked days = 730 } OWNER = { save_event_target_as = zin_pp_realm } }', `event_target:zin_pp_realm = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_meqqar_shore_tt: 'The owner of [From.GetName] is asked for moulting rights on its shore; after two of our moults the shore is ours. A refusal twice over opens a war for the shore.' });
  p.decision({ id: 'take_shore', icon: 'sword_shield', title: 'Take the Shore', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'They refused us the shore. Take it before the next moult.', rootTrigger: `has_country_flag = zin_folk_meqqar\nhas_war = no\nhas_border_war = no\nNOT = { has_idea = zin_pp_meqqar_moulting }\n${lt(due.var, 80)}`,
    target: 'FROM = {\nhas_state_flag = zin_pp_meqqar_refused\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes has_border_war = no }\n}', cost: 35,
    effect: [tip('zin_pp_meqqar_take_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_meqqar_border_war = yes }')].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_meqqar_take_tt: 'A border war for the shore of [From.GetName] alone, never in the moult; the shore is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.1, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });
  p.decision({ id: 'guard', icon: 'fort_wall', title: 'Guard the Grounds', visible: 'has_country_flag = zin_folk_meqqar', available: ge(due.var, 70), cost: 20, cooldown: 300,
    desc: 'The moult is near. Bring every host to the grounds and dig in.', effect: 'add_timed_idea = { idea = zin_pp_meqqar_guarded days = 120 }', ai: 'base = 30' });
  p.idea('guarded', { name: 'The Grounds Guarded', desc: 'Every host stands at the moulting grounds, dug into the salt.', picture: 'fort_wall', modifier: { army_defence_factor: 0.25, dig_in_speed_factor: 0.3 } });
  p.decision({ id: 'salt', icon: 'traders_road', title: 'Sell Salt and Passage',
    desc: 'Salt from the pans and passage over the lakes, for a neighbour that will pay.', rootTrigger: 'has_country_flag = zin_folk_meqqar',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\n}', cost: 0, cooldown: 180,
    effect: [tip('zin_pp_meqqar_salt_tt'), hidden(`add_political_power = ${p.constants.salt_pp}`, 'FROM = { add_opinion_modifier = { target = ROOT modifier = zin_pp_meqqar_salt_sold } add_timed_idea = { idea = zin_pp_meqqar_salt_trade days = 365 } set_country_flag = { flag = zin_pp_meqqar_salt_friend days = 730 } }')].join('\n'), ai: 'base = 15' });
  p.idea('salt_trade', { name: 'Sulvaith Salt', desc: 'Salt from the Sulvaith pans keeps our stores and our hosts\' rations.', picture: 'harbour_lake', modifier: { supply_consumption_factor: -0.05 } });
  p.opinion('salt_sold', { name: 'Salt and passage sold', value: 15, decay: 0.5 });
  p.text({ zin_pp_meqqar_salt_tt: 'We gain 25 authority; [From.GetName] gets a year of our salt, thinks better of us, and for two years grants moulting rights more readily.' });

  p.event({ id: 10, kind: 'country', picture: 'generic_sea', title: 'A Shell on the Shore', fired_by: 'zin_pp_meqqar_shore',
    desc: 'A great spiral shell, steaming gently, has come up the shore of [zin_pp_state.GetName] from [zin_pp_holder.GetName]. The voice inside asks for moulting rights there: the folk will moult on our sand, and in time, the shore will be theirs.',
    options: [
      { text: 'Grant the rights.', ai: 'base = 40\nmodifier = {\nadd = 30\nhas_country_flag = zin_pp_meqqar_salt_friend\n}', tip: 'After two of their moults the shore passes to them.', effect: ['event_target:zin_pp_state = { set_state_flag = zin_pp_meqqar_granted add_dynamic_modifier = { modifier = zin_pp_meqqar_grounds } }', 'event_target:zin_pp_holder = {', callv(rights.add, 0.01), '}', 'add_opinion_modifier = { target = event_target:zin_pp_holder modifier = zin_pp_meqqar_salt_sold }'] },
      { text: 'Our shore is not for moulting.', ai: 60, tip: 'They may come for the shore.', effect: ['event_target:zin_pp_state = { set_state_flag = { flag = zin_pp_meqqar_refused days = 1095 } }'] },
    ] });
  p.event({ id: 20, kind: 'country', picture: 'generic_sea', title: 'The Moult', fired_by: 'zin_pp_meqqar_due_refresh (the moult is due)',
    desc: 'The folk are leaving their shells. For a month the grounds are full of drifting cloud and empty shells, and anything could scatter us. Then the larger shells will close.',
    options: [{ text: 'Guard the clouds.', ai: 1, effect: ['zin_pp_meqqar_moult = yes', 'add_timed_idea = { idea = zin_pp_meqqar_grown days = 395 }'] }] });
  p.event({ id: 50, kind: 'country', picture: 'generic_sea', title: 'The Shore Is Ours', fired_by: 'zin_pp_meqqar_border_war (won)', desc: 'The shore is ours, and the next generation will moult on it.', options: [{ text: 'Lay out the grounds.', ai: 1, effect: ['event_target:zin_pp_state = { add_dynamic_modifier = { modifier = zin_pp_meqqar_grounds } }'] }] });
  p.event({ id: 51, kind: 'country', picture: 'generic_sea', title: 'Driven From the Shore', fired_by: 'zin_pp_meqqar_border_war (lost)', desc: 'They held the shore, and our shells went back across the water.', options: [{ text: 'Another shore.', ai: 1 }] });
  p.event({ id: 52, kind: 'country', picture: 'generic_sea', title: 'The Shore Quiet', fired_by: 'zin_pp_meqqar_border_war (cancelled)', desc: 'The fight for the shore has ended without a winner.', options: [{ text: 'Wait for the tide.', ai: 1 }] });
  return p;
}
