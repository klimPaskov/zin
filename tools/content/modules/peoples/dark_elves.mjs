// The Nuril (dark elves): the Night Weir and the Shadow's Price (docs/specs/04_mechanics/peoples/dark_elves.md). Shadow drawn from the Night
// Weir gives strength and costs remnant, what is left of the elven memory; whispers to the lake houses turn them into the Nuril's subjects; the
// elves answer by lighting the lake. Nothing here says what Zol gains.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function darkElves() {
  const p = new People('nuril', { name: 'the Nuril', spec: 'docs/specs/04_mechanics/peoples/dark_elves.md', folks: ['dark_elves'] });
  p.const({ draw_shadow: 25, draw_remnant: -5, whisper: 15, hold_remnant: 10, hold_shadow: -20 });
  const shadow = p.value({ id: 'shadow', name: 'The Shadow of the Weir', icon: 'eye_watchful', start: 40, centre: 50,
    desc: 'The shadow the Nuril have drawn from the Night Weir. It makes them strong in the dark.', mods: { army_attack_factor: 0.003, army_defence_factor: 0.002 } });
  const remnant = p.value({ id: 'remnant', name: 'The Remnant', icon: 'elven_council', start: 40, centre: 50,
    desc: 'What remains of the Nuril\'s elven memory. At nothing they are wholly the shadow\'s.', mods: { stability_factor: 0.002 } });
  const turning = p.tie({ id: 'turning', name: 'Whispers From the Weir' });

  p.category({ title: 'The Night Weir', icon: 'eye_watchful',
    desc: 'The shadow stands at [?zin_pp_nuril_shadow|0] and the remnant at [?zin_pp_nuril_remnant|0]. Every draw on the Weir makes the Nuril stronger and costs them some of what they were. Our whispers turn the houses of the lake: a house whispered to a hundred becomes ours. The elves answer by lighting the lake.' });

  p.decision({ id: 'draw', icon: 'eye_watchful', title: 'Draw From the Weir', visible: 'has_country_flag = zin_folk_dark_elves', cost: 20, cooldown: 120,
    desc: 'Go down to the Weir at night and drink the shadow.', effect: [callv(shadow.add, p.c('draw_shadow')), callv(remnant.add, p.c('draw_remnant'))].join('\n'), ai: `base = 10\nmodifier = {\nadd = 20\nhas_war = yes\n}\nmodifier = {\nfactor = 0\n${lt(remnant.var, 20)}\n}` });
  p.decision({ id: 'hold', icon: 'elven_council', title: 'Hold to the Remnant', visible: 'has_country_flag = zin_folk_dark_elves', cost: 30, cooldown: 365,
    desc: 'Remember the old songs, whatever they cost the shadow.', effect: [callv(remnant.add, p.c('hold_remnant')), callv(shadow.add, p.c('hold_shadow'))].join('\n'), ai: `base = 5\nmodifier = {\nadd = 20\n${lt(remnant.var, 25)}\n}` });
  p.decision({ id: 'whisper', icon: 'mask_veiled', title: 'Whisper to the Lake',
    desc: 'Send whispers across the dark water to a house of the lake.', rootTrigger: 'has_country_flag = zin_folk_dark_elves',
    target: 'FROM = {\nhas_country_flag = zin_folk_elves\nOR = {\nis_neighbor_of = ROOT\nzin_pp_same_land = yes\n}\nNOT = { has_war_with = ROOT }\nOR = {\nNOT = { has_variable = zin_pp_nuril_turning_by }\nvar:zin_pp_nuril_turning_by = { tag = ROOT }\n}\n}', cost: 25, cooldown: 120,
    effect: [tip('zin_pp_nuril_whisper_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', callv(turning.add, p.c('whisper')),
      'FROM = { set_temp_variable = { zin_arg_value = -5 } zin_pp_elves_add_memory = yes }',
      ifb(`FROM = { ${ge(turning.var, 100)} is_subject = no zin_pp_fair_target = yes }`, 'set_autonomy = { target = FROM autonomy_state = zin_autonomy_sworn_realm end_wars = no }', 'FROM = { clear_variable = zin_pp_nuril_turning clear_variable = zin_pp_nuril_turning_by }'))].join('\n'),
    ai: 'base = 15' });
  p.text({ zin_pp_nuril_whisper_tt: 'The house of [From.GetName] hears our whispers (15) and remembers its kin less (5); at a hundred it turns, and becomes our sworn realm.' });
  p.decision({ id: 'night_raid', icon: 'corsair_raider', title: 'Night Raid', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Cross the dark water at the dark of the moon.', rootTrigger: 'has_country_flag = zin_folk_dark_elves\ncheck_variable = { global.zin_world_magic_week = 0 }\nNOT = { has_country_flag = zin_pp_nuril_raid_cd }',
    target: 'FROM = {\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_raided }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } NOT = { has_country_flag = zin_pp_gates_barred } }\n}', cost: 15,
    effect: [tip('zin_pp_nuril_raid_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'set_country_flag = { flag = zin_pp_nuril_raid_cd days = 25 }')].join('\n'), ai: 'base = 10\nmodifier = {\nfactor = 0\nhas_war = yes\n}' });
  p.text({ zin_pp_nuril_raid_tt: 'A raid without war on [From.GetName] at the dark of the moon.' });

  p.answer({ title: 'The Whispers on the Lake', icon: 'elven_council', visible: 'has_country_flag = zin_folk_elves\nhas_variable = zin_pp_nuril_turning_by',
    desc: 'Whispers come across the dark water at night. Our house hears them more than it should.' });
  p.decision({ id: 'light_lake', answer: true, icon: 'miracle_light', title: 'Light the Lake', visible: 'has_country_flag = zin_folk_elves\nhas_variable = zin_pp_nuril_turning_by', cost: 30, cooldown: 365,
    desc: 'Set lamps along the shore and sing the old songs across the water.', effect: [tip('zin_pp_nuril_light_tt'), hidden('var:zin_pp_nuril_turning_by = { save_event_target_as = zin_pp_holder }', 'save_event_target_as = zin_pp_realm', 'event_target:zin_pp_holder = {', callv(turning.add, -25), '}')].join('\n'),
    ai: 'base = 20' });
  p.text({ zin_pp_nuril_light_tt: 'The whispers on our house fall by 25.' });
  return p;
}
