// Ents: the Slow Rousing (docs/specs/04_mechanics/peoples/ents.md). Every axe-wrong done around the forest (a war beside it, a raid, a burned
// grove) rouses the ents; between rousings they plant saplings that walk the forest's edge outward; roused fully, they march on the worst wronger.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function ents() {
  const p = new People('ents', { name: 'the ents of Kilinti', spec: 'docs/specs/04_mechanics/peoples/ents.md' });
  p.const({ wrong_war: 5, wrong_raid: 5, calm: -1, plant: 20, sap_month: 2 });
  const rousing = p.value({ id: 'rousing', name: 'The Rousing', icon: 'kilinti_grove', start: 0,
    desc: 'How far the ents have been roused by the wrongs done to the forest and its edge. Slow to rise, slower to settle.', mods: { army_defence_factor: 0.002, army_attack_factor: 0.002 },
    tiers: [{ at: 100, up: `country_event = { id = ${p.ev(10)} }` }] });
  const sap = p.stateValue({ id: 'saplings', name: 'The Saplings', icon: 'kilinti_grove', flagAt: [100],
    desc: 'The ents have planted this land. The saplings walk a little further from the forest every year.', mods: { local_supplies: 0.001 } });
  const wrong = p.tie({ id: 'wronger', name: 'An Axe-Wrong Remembered' });
  p.idea('march', { name: 'The March of the Trees', desc: 'The ents are roused. The forest walks to war.', picture: 'kilinti_grove', modifier: { army_attack_factor: 0.3, army_defence_factor: 0.3, army_speed_factor: -0.2 } });

  p.category({ title: 'The Long Counsel', icon: 'kilinti_grove',
    desc: 'The rousing stands at [?zin_pp_ents_rousing|0]. Every war fought beside the forest and every raid on its edge is an axe-wrong, remembered against the realm that did it; at a hundred the ents march on the worst wronger. In between, they plant: saplings walk outward, and a land planted to a hundred asks to join the forest.' });

  p.pulse(callv(rousing.add, p.c('calm')),
    'every_neighbor_country = {', 'limit = { has_war = yes }', 'save_event_target_as = zin_pp_realm', 'event_target:zin_pp_self = {', callv(rousing.add, p.c('wrong_war')), callv(wrong.add, 5), '}', '}',
    'every_owned_state = {', 'every_neighbor_state = {', `limit = { has_variable = ${sap.var} ${lt(sap.var, 100)} }`, callv(sap.add, p.c('sap_month')), '}', '}');
  p.effect('on_raided', `# The forest was raided: an axe-wrong. Scope: the ents.\nsave_event_target_as = zin_pp_holder\nevent_target:zin_pp_raider = { save_event_target_as = zin_pp_realm }\n${callv(wrong.add, 20)}\n${callv(rousing.add, p.c('wrong_raid'))}`);

  p.decision({ id: 'plant', icon: 'forest_ancient', title: 'Plant the Edge', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Plant saplings in the cleared land at the forest\'s edge.', rootTrigger: 'has_country_flag = zin_folk_ents',
    target: `FROM = {\n${lt(sap.var, 100)}\nNOT = { has_state_flag = zin_pp_ents_planted }\n}`, cost: 15,
    effect: [tip('zin_pp_ents_plant_tt'), hidden('FROM = {', callv(sap.add, p.c('plant')), 'set_state_flag = { flag = zin_pp_ents_planted days = 365 }', '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ents_plant_tt: 'Saplings are planted in [From.GetName] (20); they grow on by themselves.' });
  p.decision({ id: 'asks', icon: 'tree_silver', title: 'The Forest Asks', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The saplings stand tall in the land beyond the edge. The forest asks its owner to let it be.', rootTrigger: 'has_country_flag = zin_folk_ents\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_ents_saplings_100\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_ents_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 20,
    effect: [tip('zin_pp_ents_asks_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_ents_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 40 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ents_asks_tt: 'The owner of [From.GetName] is asked to let the young forest join Kilinti; a refusal leaves us a claim and an axe-wrong remembered.' });
  p.askText = 'An ent of Kilinti, taller than our tallest tower, stood at the edge of [zin_pp_state.GetName] for three days before it spoke. The young trees there are of the forest, it said at last. Let them be.';
  p.effect('on_refused', `# A refused young forest is an axe-wrong. Scope: the ents.\nevent_target:zin_pp_state = { if = { limit = { zin_state_has_owner = yes } OWNER = { save_event_target_as = zin_pp_realm } } }\nif = { limit = { has_event_target = zin_pp_realm } ${callv(wrong.add, 30).replace(/\n/g, ' ')} }`);
  p.decision({ id: 'counsel', icon: 'kilinti_grove', title: 'Hold Long Counsel', visible: 'has_country_flag = zin_folk_ents', available: ge(rousing.var, 50), cost: 10, cooldown: 365,
    desc: 'The ents meet in the deep grove and talk for a season.', effect: `country_event = { id = ${p.ev(11)} }`, ai: 'base = 20' });
  p.decision({ id: 'march_trees', icon: 'kilinti_grove', title: 'The March of the Trees',
    desc: 'The forest is roused. March on the realm that wronged it most.', rootTrigger: `has_country_flag = zin_folk_ents\n${ge(rousing.var, 100)}`,
    target: `FROM = {\n${wrong.heldByRoot}\n${ge(wrong.var, 30)}\n}`, cost: 0,
    effect: [tip('zin_pp_ents_march_tt'), hidden('add_timed_idea = { idea = zin_pp_ents_march days = 365 }', 'add_dynamic_modifier = { modifier = zin_pp_cause scope = FROM days = 730 }', `set_variable = { ${rousing.var} = 0 }`, `${rousing.var}_refresh = yes`)].join('\n'), ai: 'base = 50' });
  p.text({ zin_pp_ents_march_tt: 'The ents march: a year of the forest\'s strength, and our quarrel with [From.GetName]. Then the rousing settles.' });

  p.event({ id: 10, kind: 'country', picture: 'generic_wilds', title: 'The Forest Is Roused', fired_by: 'zin_pp_ents_rousing_refresh (the rousing reached a hundred)',
    desc: 'The oldest trees of Kilinti have pulled their roots out of the earth. The forest is roused, and it remembers every axe.', options: [{ text: 'Let the forest choose where to walk.', ai: 1 }] });
  p.event({ id: 11, kind: 'country', picture: 'generic_wilds', title: 'The Long Counsel', fired_by: 'zin_pp_ents_counsel',
    desc: 'The ents have talked in the deep grove for a season. Some want to march. Some want to wait another hundred years.',
    options: [
      { text: 'We march soon.', ai: 'base = 40', tip: 'The rousing grows by 30.', effect: [callv(rousing.add, 30)] },
      { text: 'We wait, and plant.', ai: 'base = 60', tip: 'The rousing settles by 30, and the saplings grow.', effect: [callv(rousing.add, -30), 'every_owned_state = { every_neighbor_state = { limit = { has_variable = zin_pp_ents_saplings } ' + callv(sap.add, 10).replace(/\n/g, ' ') + ' } }'] },
    ] });
  return p;
}
