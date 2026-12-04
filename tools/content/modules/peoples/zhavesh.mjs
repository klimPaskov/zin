// Zhavesh, the ash wraiths: Drawn to the Burning (docs/specs/04_mechanics/peoples/zhavesh.md). The wraiths drift with the smoke of burned land:
// states of realms at war, raided or damaged give smoke; the wraiths feed there and leave cold ash; from great fires new wraiths rise; cold ash
// beside the realm can be haunted until its owner gives it up. The shared tree keeps the ash ledger.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { withSoldiers } from '../../lib/manpower.mjs';

export default function zhavesh() {
  const p = new People('zhavesh', { name: 'the ash wraiths', spec: 'docs/specs/04_mechanics/peoples/zhavesh.md' });
  p.const(withSoldiers({ smoke_war: 10, smoke_raid: 30, rise_men: 4000  }, k => k === 'rise_men'));
  const smoke = p.stateValue({ id: 'smoke', name: 'Smoke', icon: 'ashen_waste', flagAt: [40, 90],
    desc: 'This land has burned, and the smoke still hangs over it.', mods: { local_supplies: -0.003 } });
  p.dyn('cold_ash', { name: 'Cold Ash', desc: 'The ash wraiths fed here. The ash is cold, and nothing grows in it for years.', icon: 'ashen_waste', state: true, lines: [['local_manpower', -0.2], ['state_production_speed_buildings_factor', -0.2]] });

  p.category({ title: 'The Smoke', icon: 'ashen_waste',
    desc: 'We drift with the smoke of every fire near us. Where a neighbour\'s land burns, from war or raid, the smoke rises; at forty we may feed there and leave cold ash; at ninety new wraiths rise from the great fire. Cold ash beside our land can be haunted until its owner gives it up.' });

  p.pulse('every_owned_state = {', 'every_neighbor_state = {', 'limit = { NOT = { is_owned_by = event_target:zin_pp_self } }',
    ifb('zin_state_has_owner = yes\nOWNER = { has_war = yes }', callv(smoke.add, p.c('smoke_war'))), ifb('has_state_flag = zin_pp_raided', callv(smoke.add, 5)), ifb(`${gt(smoke.var, 0)}\nzin_state_has_owner = yes\nOWNER = { has_war = no }`, callv(smoke.add, -3)), '}', '}');

  p.decision({ id: 'feed', icon: 'ashen_waste', title: 'Drift With the Smoke', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The land beyond the border is burning. Go and feed.', rootTrigger: 'has_country_flag = zin_folk_zhavesh',
    target: 'FROM = {\nhas_state_flag = zin_pp_zhavesh_smoke_40\nNOT = { has_dynamic_modifier = { modifier = zin_pp_zhavesh_cold_ash } }\n}', cost: 10,
    effect: [tip('zin_pp_zhavesh_feed_tt'), hidden('FROM = { add_dynamic_modifier = { modifier = zin_pp_zhavesh_cold_ash days = 1825 } }', 'add_political_power = 25', 'add_stability = 0.02')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_zhavesh_feed_tt: 'We feed on the smoke of [From.GetName]: our hunger eases, and the land is cold ash for five years.' });
  p.decision({ id: 'rise', icon: 'bones_risen', title: 'Rise From the Great Fire', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'A great fire burns beyond the border. New wraiths stand up out of it.', rootTrigger: 'has_country_flag = zin_folk_zhavesh',
    target: 'FROM = {\nhas_state_flag = zin_pp_zhavesh_smoke_90\nNOT = { has_state_flag = zin_pp_zhavesh_risen }\n}', cost: 10,
    effect: [tip('zin_pp_zhavesh_rise_tt'), hidden('FROM = { set_state_flag = { flag = zin_pp_zhavesh_risen days = 365 } }', `add_manpower = ${p.constants.rise_men}`)].join('\n'), ai: 'base = 30' });
  p.text({ zin_pp_zhavesh_rise_tt: 'Eight hundred new wraiths rise from the fire of [From.GetName].' });
  p.decision({ id: 'haunt', icon: 'mask_veiled', title: 'Haunt the Ash', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The cold ash beyond the border is ours in all but name. Tell its owner.', rootTrigger: 'has_country_flag = zin_folk_zhavesh\nhas_war = no',
    target: 'FROM = {\nhas_dynamic_modifier = { modifier = zin_pp_zhavesh_cold_ash }\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_zhavesh_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 20,
    effect: [tip('zin_pp_zhavesh_haunt_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_zhavesh_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 50 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_zhavesh_haunt_tt: 'The owner of [From.GetName] is asked to leave the cold ash to the wraiths; a refusal leaves us a claim.' });
  p.askText = 'Faces of smoke hang over the cold ash of [zin_pp_state.GetName] and hiss in the words of the burned. The reeves say the wraiths of [zin_pp_asker.GetName] will not leave, and nobody else will stay.';
  p.decision({ id: 'light', icon: 'foundry_fire', title: 'Light the Fire', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'If nothing burns, make something burn.', rootTrigger: 'has_country_flag = zin_folk_zhavesh\nNOT = { has_country_flag = zin_pp_zhavesh_raid_cd }',
    target: 'FROM = {\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_raided }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } NOT = { has_country_flag = zin_pp_gates_barred } }\n}', cost: 15,
    effect: [tip('zin_pp_zhavesh_light_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'FROM = {', callv(smoke.add, p.c('smoke_raid')), '}', 'set_country_flag = { flag = zin_pp_zhavesh_raid_cd days = 60 }')].join('\n'), ai: 'base = 10\nmodifier = {\nfactor = 0\nhas_war = yes\n}' });
  p.text({ zin_pp_zhavesh_light_tt: 'A raid without war on [From.GetName] that leaves it burning (smoke 30).' });
  return p;
}
