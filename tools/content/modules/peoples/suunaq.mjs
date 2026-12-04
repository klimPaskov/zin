// Suunaq, the scorpion nomads: Safe Passage by Day, Raids by Night (docs/specs/04_mechanics/peoples/suunaq.md). The nomads sell safe passage to
// every realm whose trade crosses the dune seas, raid at the dark of the moon those who will not pay, and take the oases of anyone too weak to
// keep them. The shared tree keeps the toll chest and the dread.
import { People, ge, lt, gt, ifb, OR, tip, hidden, callv } from './kit.mjs';

export default function suunaq() {
  const p = new People('suunaq', { name: 'the scorpion nomads', spec: 'docs/specs/04_mechanics/peoples/suunaq.md' });
  p.const({ pass_pp: 2, pass_months: 4 });
  p.trigger('dark_moon', 'check_variable = { global.zin_world_magic_week = 0 }');
  const pass = p.tie({ id: 'passage', name: 'Safe Passage' });
  p.idea('sand', { name: 'Under the Sand', desc: 'Our hosts lie under the sand by day and march by night.', picture: 'ember_desert', modifier: { army_defence_factor: 0.15, enemy_army_speed_factor: -0.1 } });

  p.category({ title: 'The Dune Roads', icon: 'ember_desert',
    desc: 'A caravan that pays us crosses safely, and one that does not is found in the spring. We sell safe passage to every realm whose roads cross the dune seas; at the dark of the moon we raid those who will not pay, and we take the oases of anyone too weak to keep them.' });

  p.onTied(pass, `var:${pass.var}_by = { add_political_power = ${p.constants.pass_pp} }`, `subtract_from_variable = { ${pass.var} = ${p.constants.pass_months} }`, ifb(lt(pass.var, 1), `clear_variable = ${pass.var}`, `clear_variable = ${pass.var}_by`));

  p.decision({ id: 'sell', icon: 'caravan', title: 'Sell Safe Passage',
    desc: 'Their caravans cross our sand. Offer them the night\'s peace, at a price.', rootTrigger: 'has_country_flag = zin_folk_suunaq',
    target: 'FROM = {\nis_neighbor_of = ROOT\nNOT = { has_war_with = ROOT }\nNOT = { has_variable = zin_pp_suunaq_passage_by }\n}', cost: 10, cooldown: 120,
    effect: [tip('zin_pp_suunaq_sell_tt'), hidden('save_event_target_as = zin_pp_holder', 'FROM = { save_event_target_as = zin_pp_realm }', `FROM = { country_event = { id = ${p.ev(10)} } }`)].join('\n'), ai: 'base = 15' });
  p.text({ zin_pp_suunaq_sell_tt: '[From.GetName] buys safe passage for about two years, or its desert lands are open to our night raids.' });
  p.decision({ id: 'night_raid', icon: 'corsair_raider', title: 'Night Raid', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The moon is dark. Come out of the sand.', rootTrigger: 'has_country_flag = zin_folk_suunaq\nzin_pp_suunaq_dark_moon = yes\nNOT = { has_country_flag = zin_pp_suunaq_raid_cd }',
    target: 'FROM = {\nzin_state_has_owner = yes\nNOT = { has_state_flag = zin_pp_raided }\nOWNER = { zin_pp_fair_target = yes NOT = { has_war_with = ROOT } NOT = { has_country_flag = zin_pp_gates_barred } NOT = { AND = { has_variable = zin_pp_suunaq_passage_by var:zin_pp_suunaq_passage_by = { tag = ROOT } } } }\n}', cost: 10,
    effect: [tip('zin_pp_suunaq_raid_tt'), hidden('FROM = { save_event_target_as = zin_pp_state }', 'zin_pp_raid = yes', 'set_country_flag = { flag = zin_pp_suunaq_raid_cd days = 25 }')].join('\n'), ai: 'base = 15\nmodifier = {\nfactor = 0\nhas_war = yes\n}' });
  p.text({ zin_pp_suunaq_raid_tt: 'A raid without war on [From.GetName] at the dark of the moon.' });
  p.decision({ id: 'oasis', icon: 'river_ford', title: 'Take the Oasis', stateTarget: true, targetArray: 'zin_pp_nbr',
    desc: 'The water beyond the dunes is held by a few men. Take it by night.', rootTrigger: 'has_country_flag = zin_folk_suunaq\nhas_war = no\nhas_border_war = no',
    target: 'FROM = {\nhas_state_flag = zin_pp_land_desert\nzin_state_has_owner = yes\nis_capital = no\nOWNER = { zin_pp_fair_target = yes has_border_war = no NOT = { AND = { has_variable = zin_pp_suunaq_passage_by var:zin_pp_suunaq_passage_by = { tag = ROOT } } } }\n}', cost: 35,
    effect: [tip('zin_pp_suunaq_oasis_tt'), hidden('FROM = {', 'save_event_target_as = zin_pp_state', 'random_neighbor_state = { limit = { is_owned_by = ROOT } save_event_target_as = zin_pp_from }', '}', 'if = { limit = { has_event_target = zin_pp_from } zin_pp_suunaq_border_war = yes }')].join('\n'), ai: 'base = 10' });
  p.text({ zin_pp_suunaq_oasis_tt: 'A border war for the oasis of [From.GetName] alone, fought by night; it is ours if we win.' });
  p.borderWar('border_war', { modifier: 0.2, win: p.ev(50), lose: p.ev(51), cancel: p.ev(52) });
  p.decision({ id: 'go_under', icon: 'ember_desert', title: 'Lie Under the Sand', visible: 'has_country_flag = zin_folk_suunaq', available: 'has_war = yes', cost: 15, cooldown: 180,
    desc: 'Every host goes under the sand by day.', effect: 'add_timed_idea = { idea = zin_pp_suunaq_sand days = 60 }', ai: 'base = 40' });

  p.event({ id: 10, kind: 'country', picture: 'beat_traders_road', title: 'Tracks Around the Caravan', fired_by: 'zin_pp_suunaq_sell',
    desc: 'Our caravan masters woke to find scorpion tracks in a ring around the camp and a rider of [zin_pp_holder.GetName] sitting by the fire. Pay, he said, and the dunes are quiet. Do not, and look for your caravans in the spring.',
    options: [
      { text: 'Buy the night\'s peace.', ai: 'base = 60', tip: 'We pay for safe passage for about two years.', effect: ['event_target:zin_pp_holder = {', callv(pass.add, 100), '}'] },
      { text: 'Double the guards.', ai: 40, tip: 'Our desert lands stay open to their raids.' },
    ] });
  p.event({ id: 50, kind: 'country', picture: 'beat_traders_road', title: 'The Oasis Is Ours', fired_by: 'zin_pp_suunaq_border_war (won)', desc: 'The garrison woke to scorpions in the wells. The oasis is ours.', options: [{ text: 'Drink.', ai: 1 }] });
  p.event({ id: 51, kind: 'country', picture: 'beat_traders_road', title: 'Driven Back Into the Dunes', fired_by: 'zin_pp_suunaq_border_war (lost)', desc: 'They kept their fires lit all night, and the oasis held.', options: [{ text: 'The sand is patient.', ai: 1 }] });
  p.event({ id: 52, kind: 'country', picture: 'beat_traders_road', title: 'The Dunes Quiet', fired_by: 'zin_pp_suunaq_border_war (cancelled)', desc: 'The fight for the oasis has ended without a winner.', options: [{ text: 'Wait for the dark.', ai: 1 }] });
  return p;
}
