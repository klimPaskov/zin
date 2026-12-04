// Ulvkarn, the moon-cursed clans: the Bite (docs/specs/04_mechanics/peoples/ulvkarn.md). At the full moon (global.zin_world_magic_week = 2,
// the weekly magic tick) the clans run into the neighbours' land; the curse spreads through every village they reach, the bitten come home to
// the clan, and a state cursed to eighty asks for the clan. The living buy silver and hunt the pack. The shared tree keeps the clans' moons.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';
import { soldiers, withSoldiers } from '../../lib/manpower.mjs';

export default function ulvkarn() {
  const p = new People('ulvkarn', { name: 'the moon-cursed clans', spec: 'docs/specs/04_mechanics/peoples/ulvkarn.md' });
  p.const(withSoldiers({ run: 15, bitten_men: 1500, silver: -30, cure: -60  }, k => k === 'bitten_men'));
  p.trigger('full_moon', 'check_variable = { global.zin_world_magic_week = 2 }');
  const curse = p.stateValue({ id: 'curse', name: 'The Moon-Curse', icon: 'wild_hunt', flagAt: [40, 80],
    desc: 'The bitten of this land change at the full moon and go out howling. Its levies are thinner every year, and its villages lock their doors at dusk.', mods: { local_manpower: -0.006 } });

  p.category({ title: 'The Bite', icon: 'wild_hunt',
    desc: 'Whoever is bitten belongs to the clan. At the full moon we run into the neighbours\' land and the curse spreads; from forty its bitten come to us as new kin, and at eighty the cursed land asks to be the clan\'s. The living answer with silver and hunts.' });

  p.decision({ id: 'run', icon: 'wild_hunt', title: 'Run at the Full Moon', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The moon is full. Run.', rootTrigger: 'has_country_flag = zin_folk_ulvkarn\nzin_pp_ulvkarn_full_moon = yes',
    target: `FROM = {\n${lt(curse.var, 100)}\nNOT = { has_state_flag = zin_pp_ulvkarn_ran }\nzin_state_has_owner = yes\nOWNER = { zin_pp_fair_target = yes NOT = { is_in_faction_with = ROOT } }\n}`, cost: 10,
    effect: [tip('zin_pp_ulvkarn_run_tt'), hidden('FROM = {', callv(curse.add, p.c('run')), 'set_state_flag = { flag = zin_pp_ulvkarn_ran days = 20 }', 'OWNER = { add_stability = -0.01 }', '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ulvkarn_run_tt: 'The curse of [From.GetName] spreads (15), and its owner loses a little calm.' });
  p.decision({ id: 'take_in', icon: 'levy_muster', title: 'Take In the Bitten', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The bitten of the land beyond the border have changed. They come to us now.', rootTrigger: 'has_country_flag = zin_folk_ulvkarn',
    target: 'FROM = {\nhas_state_flag = zin_pp_ulvkarn_curse_40\nNOT = { has_state_flag = zin_pp_ulvkarn_taken }\n}', cost: 10,
    effect: [tip('zin_pp_ulvkarn_take_tt'), hidden('FROM = { set_state_flag = { flag = zin_pp_ulvkarn_taken days = 180 } }', `add_manpower = ${p.constants.bitten_men}`, `FROM = { if = { limit = { zin_state_has_owner = yes } OWNER = { add_manpower = -${soldiers(1000)} } } }`)].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ulvkarn_take_tt: 'The bitten of [From.GetName] join the clan: three hundred new kin for us, two hundred fewer levies for its owner.' });
  p.decision({ id: 'come_home', icon: 'crown_broken', title: 'The Bitten Come Home', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'Most of the land beyond the border runs with us at the full moon. Its lord rules by day only.', rootTrigger: 'has_country_flag = zin_folk_ulvkarn\nhas_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_ulvkarn_curse_80\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_ulvkarn_asked }\nOWNER = { zin_pp_fair_target = yes }\n}', cost: 30,
    effect: [tip('zin_pp_ulvkarn_home_tt'), hidden('FROM = { save_event_target_as = zin_pp_state set_state_flag = { flag = zin_pp_ulvkarn_asked days = 730 } }', 'set_temp_variable = { zin_arg_chance = 40 }', 'zin_pp_cede_ask = yes')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ulvkarn_home_tt: 'The owner of [From.GetName] is asked to let the cursed land go to the clan; a refusal leaves us a claim.' });
  p.askText = 'At the last full moon half of [zin_pp_state.GetName] ran with the clans of [zin_pp_asker.GetName]. This morning one of them stood upright at our gate, wolf-headed, a spear in his hand, and said the land is the clan\'s now, by day as well as by night.';

  p.answer({ title: 'The Curse on Our Land', icon: 'wild_hunt', visible: 'NOT = { has_country_flag = zin_folk_ulvkarn }\nany_owned_state = { has_state_flag = zin_pp_ulvkarn_curse_40 }',
    desc: 'The moon-curse has come into our land. Where it lies thick, our levies thin and the villages fear the full moon. Silver drives it back, and the pack can be hunted.' });
  p.decision({ id: 'silver', answer: true, icon: 'coin_chest', title: 'Silver and Wolfsbane', stateTarget: true, targetArray: 'controlled_states',
    desc: 'Silver on every door and wolfsbane in every well.', rootTrigger: 'NOT = { has_country_flag = zin_folk_ulvkarn }', target: 'FROM = { is_owned_by = ROOT has_state_flag = zin_pp_ulvkarn_curse_40 }', cost: 30, cooldown: 180,
    effect: [tip('zin_pp_ulvkarn_silver_tt'), hidden('FROM = {', callv(curse.add, p.c('silver')), '}')].join('\n'), ai: 'base = 20' });
  p.text({ zin_pp_ulvkarn_silver_tt: 'The curse of [From.GetName] falls by 30.' });
  p.decision({ id: 'hunt', answer: true, icon: 'wild_hunt', title: 'Hunt the Pack',
    desc: 'Take the hunt to the clan\'s own land.', rootTrigger: 'NOT = { has_country_flag = zin_folk_ulvkarn }\nhas_war = no\nhas_border_war = no',
    target: 'FROM = {\nhas_country_flag = zin_folk_ulvkarn\nis_neighbor_of = ROOT\nhas_border_war = no\nzin_pp_fair_target = yes\n}', cost: 40,
    effect: [tip('zin_pp_ulvkarn_hunt_tt'), hidden('FROM = { random_owned_state = { limit = { any_neighbor_state = { is_owned_by = ROOT } } save_event_target_as = zin_pp_state } }', 'random_owned_state = { limit = { any_neighbor_state = { is_owned_by = FROM } } save_event_target_as = zin_pp_from }',
      'if = { limit = { has_event_target = zin_pp_state has_event_target = zin_pp_from } zin_pp_ulvkarn_hunt_war = yes }')].join('\n'), ai: 'base = 5' });
  p.text({ zin_pp_ulvkarn_hunt_tt: 'A border war for a border land of [From.GetName], with the hunters\' silver blades.' });
  p.borderWar('hunt_war', { modifier: 0.1, win: p.ev(53), lose: p.ev(54), cancel: p.ev(55) });

  p.event({ id: 53, kind: 'country', picture: 'generic_war', title: 'The Pack Driven Back', fired_by: 'zin_pp_ulvkarn_hunt_war (the hunters won)', desc: 'The hunters drove the pack from its border land and burned its dens. The land is ours.', options: [{ text: 'Hang silver on every tree.', ai: 1 }] });
  p.event({ id: 54, kind: 'country', picture: 'generic_war', title: 'The Hunters Hunted', fired_by: 'zin_pp_ulvkarn_hunt_war (the hunters lost)', desc: 'The pack turned on the hunters in the dark, and few came home.', options: [{ text: 'Bar the doors.', ai: 1 }] });
  p.event({ id: 55, kind: 'country', picture: 'generic_wilds', title: 'The Hunt Called Off', fired_by: 'zin_pp_ulvkarn_hunt_war (cancelled)', desc: 'The hunt has been called off before an end.', options: [{ text: 'Until the next moon.', ai: 1 }] });
  return p;
}
