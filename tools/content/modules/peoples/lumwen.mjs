// Lumwen, the lantern hive: Lights in the Rift Fog (docs/specs/04_mechanics/peoples/lumwen.md). The hive lights the fog for the realms that
// cross the water, for a fee; on swarm-nights it lights nobody; the ferry lords of the shore become its clients. The shared tree keeps the combs.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function lumwen() {
  const p = new People('lumwen', { name: 'the lantern hive', spec: 'docs/specs/04_mechanics/peoples/lumwen.md' });
  p.const({ fee: 2, light_months: 4, client_at: 60 });
  const light = p.tie({ id: 'light', name: 'The Hive\'s Light' });
  const client = p.tie({ id: 'client', name: 'A Ferry-Lord of the Hive' });
  p.idea('lit', { name: 'The Lit Crossings', desc: 'The hive\'s lanterns light our ships and carts through the fog.', picture: 'lantern_chain', modifier: { naval_speed_factor: 0.1, supply_consumption_factor: -0.03 } });
  p.dyn('swarm_night', { name: 'Swarm-Nights', desc: 'The hive has stopped lighting our crossings. Our ships and carts are lost in the fog.', icon: 'lantern_chain', lines: [['naval_speed_factor', -0.1], ['navy_org_factor', -0.05]] });

  p.category({ title: 'The Lights', icon: 'lantern_chain',
    desc: 'The hive decides as one and glows as one. We light the crossings of the realms around us for a fee; on swarm-nights we light nobody who has not paid. A ferry-lord who has taken our light long enough becomes our client.' });

  p.onTied(light, `var:${light.var}_by = { add_political_power = ${p.constants.fee} }`, `subtract_from_variable = { ${light.var} = ${p.constants.light_months} }`,
    `var:${light.var}_by = { save_event_target_as = zin_pp_holder }`, 'save_event_target_as = zin_pp_realm', 'event_target:zin_pp_holder = {', callv(client.add, 3), '}',
    ifb(lt(light.var, 1), `clear_variable = ${light.var}`, `clear_variable = ${light.var}_by`, 'if = { limit = { has_idea = zin_pp_lumwen_lit } remove_ideas = zin_pp_lumwen_lit }'));

  p.decision({ id: 'light', icon: 'lantern_chain', title: 'Light a Crossing',
    desc: 'Offer the hive\'s light over the fog, for a fee.', rootTrigger: 'has_country_flag = zin_folk_lumwen',
    target: 'FROM = {\nNOT = { tag = ROOT }\nNOT = { has_war_with = ROOT }\nany_owned_state = { is_coastal = yes }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nNOT = { has_variable = zin_pp_lumwen_light_by }\n}', cost: 5, cooldown: 120,
    effect: [tip('zin_pp_lumwen_light_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm add_ideas = zin_pp_lumwen_lit }', callv(light.add, 100))].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_lumwen_light_tt: '[From.GetName] pays a fee every month for about two years, and its ships and carts cross the fog lit.' });
  p.decision({ id: 'swarm', icon: 'lantern_chain', title: 'Swarm-Night',
    desc: 'The hive goes dark over a realm that would not pay.', rootTrigger: 'has_country_flag = zin_folk_lumwen',
    target: 'FROM = {\nNOT = { tag = ROOT }\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nNOT = { has_variable = zin_pp_lumwen_light_by }\nNOT = { has_dynamic_modifier = { modifier = zin_pp_lumwen_swarm_night } }\n}', cost: 10, cooldown: 90,
    effect: 'FROM = { add_dynamic_modifier = { modifier = zin_pp_lumwen_swarm_night days = 120 } }', ai: 'base = 5' });
  p.decision({ id: 'client', icon: 'anchor_rope', title: 'Take the Ferry-Lords as Clients',
    desc: 'The ferry-lords cannot cross without us any more. Let them say so.', rootTrigger: 'has_country_flag = zin_folk_lumwen',
    target: `FROM = {\n${client.heldByRoot}\n${ge(client.var, p.constants.client_at)}\nis_subject = no\nzin_pp_fair_target = yes\n}`, cost: 50,
    effect: 'set_autonomy = { target = FROM autonomy_state = zin_autonomy_tributary_hold end_wars = no }', ai: 'base = 15' });
  p.decision({ id: 'isle', icon: 'island_shrine', title: 'Settle a Fog-Isle', stateTarget: true, targetArray: 'zin_pp_wild',
    desc: 'An empty isle in the fog. Light it.', rootTrigger: 'has_country_flag = zin_folk_lumwen', target: 'FROM = { zin_state_has_owner = no impassable = no }', cost: 15,
    effect: [tip('zin_pp_settle_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_settle = yes')].join('\n'), ai: 'base = 25' });
  return p;
}
