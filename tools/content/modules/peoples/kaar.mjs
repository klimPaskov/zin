// The Kaar: the Last Order and the Hoard (docs/specs/04_mechanics/peoples/kaar.md). The Kaar keep whatever order they last received: the realm
// chooses one order a year (gather, guard, wander, wake), each with its own dealings with the land around; realms that disturb the caves
// stir the Kaar's anger. What the Kaar are stays unsaid. The shared tree keeps the reading of the order.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

const ORDERS = [
  { id: 'gather', title: 'Give the Order to Gather', desc: 'The order is read: gather gold into the caves.', idea: { army_defence_factor: 0.05 }, name: 'The Order to Gather', ideaDesc: 'The Kaar gather gold from every mine around them into the caves.' },
  { id: 'guard', title: 'Give the Order to Guard', desc: 'The order is read: guard the caves, and nothing else.', idea: { army_defence_factor: 0.25, max_dig_in_factor: 0.25 }, name: 'The Order to Guard', ideaDesc: 'The Kaar stand at the caves and do not move.' },
  { id: 'wander', title: 'Give the Order to Wander', desc: 'The order is read: walk.', idea: { army_speed_factor: 0.1 }, name: 'The Order to Wander', ideaDesc: 'The Kaar walk out over the land and keep walking.' },
  { id: 'wake', title: 'Give the Order to Wake', desc: 'The order is read: wake the sleeping ranks.', idea: { recruitable_population_factor: 0.2, army_attack_factor: 0.1 }, name: 'The Order to Wake', ideaDesc: 'The sleeping ranks of the Kaar have woken.' },
];

export default function kaar() {
  const p = new People('kaar', { name: 'the Kaar', spec: 'docs/specs/04_mechanics/peoples/kaar.md' });
  p.const({ gather_pp: 3, anger_at: 50, disturb_war: 10 });
  const dist = p.tie({ id: 'disturbed', name: 'Disturbed the Kaar' });
  for (const o of ORDERS) p.idea(`order_${o.id}`, { name: o.name, desc: o.ideaDesc, picture: 'scroll_sealed', modifier: o.idea });
  p.idea('anger', { name: 'The Kaar Are Angry', desc: 'Something disturbed the Kaar. Arrows hardly mark them.', picture: 'giant_hammer', modifier: { army_defence_factor: 0.3, army_org_factor: 0.2 } });
  const anyOrder = ORDERS.map(o => `has_idea = zin_pp_kaar_order_${o.id}`).join('\n');

  p.category({ title: 'The Last Order', icon: 'scroll_sealed',
    desc: 'The Kaar keep whatever order they last received, and an order once given stands a year. Gather draws gold from the mines around us; guard holds the caves; wander walks into empty and unguarded land; wake rouses the sleeping ranks. Whoever disturbs the caves is remembered, and at fifty the Kaar are angry.' });

  p.pulse(ifb('has_idea = zin_pp_kaar_order_gather', `add_political_power = ${p.constants.gather_pp}`, 'every_neighbor_country = { limit = { NOT = { has_country_flag = zin_folk_kaar } } add_political_power = -1 }'),
    ifb('has_idea = zin_pp_kaar_order_wander', 'random_owned_state = {', 'limit = { any_neighbor_state = { zin_state_has_owner = no impassable = no } }', 'random_neighbor_state = { limit = { zin_state_has_owner = no impassable = no } save_event_target_as = zin_pp_state set_temp_variable = { zin_t_walk = 1 } }', '}',
      ifb('check_variable = { zin_t_walk = 1 }', 'zin_pp_settle = yes')),
    'every_enemy_country = {', 'save_event_target_as = zin_pp_realm', 'event_target:zin_pp_self = {', callv(dist.add, p.c('disturb_war')), '}', '}');

  for (const o of ORDERS) p.decision({ id: `give_${o.id}`, icon: 'scroll_sealed', title: o.title, desc: o.desc, visible: 'has_country_flag = zin_folk_kaar', available: `NOT = { OR = { ${anyOrder.replace(/\n/g, ' ')} } }`, cost: 25,
    effect: `add_timed_idea = { idea = zin_pp_kaar_order_${o.id} days = 365 }`,
    ai: o.id === 'guard' ? 'base = 20\nmodifier = {\nadd = 30\nthreat > 0.4\n}' : o.id === 'wake' ? 'base = 0\nmodifier = {\nadd = 50\nhas_war = yes\n}' : o.id === 'wander' ? 'base = 10' : 'base = 15' });
  p.text({ zin_pp_kaar_wander_tt: 'Each month the Kaar walk into an empty land beside them and hold it.' });
  p.decision({ id: 'stir_anger', icon: 'giant_hammer', title: 'The Anger of the Kaar',
    desc: 'They disturbed the caves. The Kaar are angry.', rootTrigger: 'has_country_flag = zin_folk_kaar',
    target: `FROM = {\n${dist.heldByRoot}\n${ge(dist.var, p.constants.anger_at)}\n}`, cost: 10,
    effect: [tip('zin_pp_kaar_anger_tt'), hidden('add_timed_idea = { idea = zin_pp_kaar_anger days = 365 }', 'add_dynamic_modifier = { modifier = zin_pp_cause scope = FROM days = 730 }', 'FROM = { clear_variable = zin_pp_kaar_disturbed clear_variable = zin_pp_kaar_disturbed_by }')].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_kaar_anger_tt: 'For a year the Kaar are angry and nearly unbreakable, and we may justify a war against [From.GetName].' });
  p.decision({ id: 'mine_wrong', icon: 'mine_cart', title: 'Count the Gold Taken',
    desc: 'A neighbour digs gold near the caves. The Kaar count every coin.', rootTrigger: 'has_country_flag = zin_folk_kaar\nhas_idea = zin_pp_kaar_order_gather',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_country_flag = zin_folk_kaar }\n}', cost: 5, cooldown: 180,
    effect: [tip('zin_pp_kaar_count_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', callv(dist.add, 25))].join('\n'), ai: 'base = 5' });
  p.text({ zin_pp_kaar_count_tt: 'The Kaar remember what [From.GetName] took from the hills (25).' });
  return p;
}
