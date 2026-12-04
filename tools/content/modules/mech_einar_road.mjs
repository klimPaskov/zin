// Einar's road in stage 8 (owner decision K134; the accepted itinerary docs/plans/einar_watch/k134_itinerary.md, tranche K1). Stage 8 is a
// road of legs from the hall at Yeldenne to Dragon Mountain (tools/content/data/mech_journey_road.json). The journey's own pulse
// (zin_einar_stage8_runner) steps it: each leg's days pass, scaled by the story pace, then the leg is applied: its host takes him (or he
// is at sea), the built arrival events fire where they exist (the Selen landfall .80, the forest .86, the warning at Miherta .171), and
// the watch moves its map stop (global.zin_einar_road_stop, read by zin_watch_set_stop). A leg whose host is gone or capitulated is
// skipped, and the next leg takes half its days. Nothing iterates over every country.
import { L } from '../lib/mech_journey_lib.mjs';

export function roadScripts({ road, watch, TAG, fireVar }) {
  const legs = road.legs, effects = [];
  const E = (name, ...body) => effects.push({ name, body });
  const stopId = key => { const s = watch.stops.find(x => x.key === key); if (!s) throw new Error(`Road leg names an unknown stop ${key}`); return s.id; };
  const tagOf = key => { if (!TAG[key]) throw new Error(`Road leg names an unknown country ${key}`); return TAG[key]; };
  const leg = (i, fn) => L(i === 0 ? 'if' : 'else_if', `limit = { check_variable = { global.zin_einar_road_leg = ${i + 1} } }`, ...fn(legs[i], i));
  const skip = ['set_global_flag = zin_einar_road_skip', 'zin_einar_clear_host = yes'];
  const host = e => {
    switch (e.host) {
      case 'sea': return ['zin_einar_clear_host = yes', 'set_global_flag = zin_einar_road_at_sea'];
      case 'stage8': return ['zin_einar_clear_host = yes', 'zin_einar_pick_stage8_host = yes', fireVar('zin_einar_stage8_host', 80)];
      case 'forest': return ['zin_einar_clear_host = yes', 'zin_einar_to_the_forest = yes'];
      case 'keeper': return [L('if', 'limit = { any_country = { zin_world_is_dragon_keeper = yes exists = yes } }', L('random_country', 'limit = { zin_world_is_dragon_keeper = yes exists = yes }', 'zin_einar_set_host = yes')), L('else', ...skip)];
      case 'mirolon': return ['zin_einar_clear_host = yes', 'set_variable = { global.zin_einar_mirolon_due = global.zin_einar_clock }'];
      default: { const t = tagOf(e.host); return [L('if', `limit = { ${t} = { exists = yes has_capitulated = no } }`, L(t, 'zin_einar_set_host = yes')), L('else', ...skip)]; }
    }
  };
  E('zin_einar_road_start', '# Stage 8 begins: the road starts at the hall (leg 0); he is between hosts until the first leg.',
    'set_variable = { global.zin_einar_road_leg = 0 }', 'set_variable = { global.zin_einar_road_at = global.zin_einar_clock }', 'clear_variable = global.zin_einar_road_stop',
    'clear_variable = global.zin_einar_road_place', 'clr_global_flag = zin_einar_road_skip', 'clr_global_flag = zin_einar_road_at_sea', 'zin_einar_clear_host = yes');
  E('zin_einar_road_runner',
    '# Each journey pulse in stage 8: when the next leg\'s days (scaled by the story pace; halved after a skipped leg) have passed, the road',
    '# moves to it.',
    L('if', `limit = { has_variable = global.zin_einar_road_leg check_variable = { global.zin_einar_road_leg < ${legs.length} } }`,
      ...legs.map((e, i) => L(i === 0 ? 'if' : 'else_if', `limit = { check_variable = { global.zin_einar_road_leg = ${i} } }`, `set_temp_variable = { eind_road_days = ${e.days} }`)),
      L('if', 'limit = { has_global_flag = zin_einar_road_skip }', 'divide_temp_variable = { eind_road_days = 2 }'),
      L('if', 'limit = { has_variable = global.zin_einar_road_extra_days }', 'add_to_temp_variable = { eind_road_days = global.zin_einar_road_extra_days }'),
      L('if', 'limit = { check_variable = { global.zin_story_pace > 0 } }', 'multiply_temp_variable = { eind_road_days = global.zin_story_pace }'),
      'set_temp_variable = { eind_road_due = global.zin_einar_road_at }', 'add_to_temp_variable = { eind_road_due = eind_road_days }',
      // a leg with leaveOnFlag begins at once when its flag is set (he leaves Alerhia on the eastern proclamation of Afrit)
      ...legs.map((e, i) => e.leaveOnFlag ? L('if', `limit = { check_variable = { global.zin_einar_road_leg = ${i} } has_global_flag = ${e.leaveOnFlag} }`, 'set_temp_variable = { eind_road_due = global.zin_einar_road_at }') : null).filter(Boolean),
      L('if', 'limit = { check_variable = { global.zin_einar_clock > eind_road_due } }', 'zin_einar_road_step = yes')),
    '# K134 K4: the night at Fornia: once, when Mirolon hosts him and the war of Volgan reaches it (owner question F7: he is in Mirolon when Volgan comes).',
    L('if', `limit = { NOT = { has_global_flag = zin_einar_fornia_fired } zin_einar_has_host = yes var:global.zin_einar_host = { tag = ${TAG.mirolon} has_war_with = ${TAG.volgan} } }`,
      'set_global_flag = zin_einar_fornia_fired', L('var:global.zin_einar_host', 'country_event = { id = zin_einar.220 }')));
  // The leg's own events (K2 to K4): its arrival event to the host it set, and events to named countries.
  const arrive = x => [...(x.effects ?? []), ...(x.event ? [L('if', 'limit = { zin_einar_has_host = yes }', L('var:global.zin_einar_host', `country_event = { id = zin_einar.${x.event} }`))] : []),
    ...(x.events ?? []).map(v => L('if', `limit = { ${tagOf(v.to)} = { exists = yes } }`, L(tagOf(v.to), `country_event = { id = zin_einar.${v.id} }`)))];
  const apply = x => (x.skipIfFlag ? [L('if', `limit = { has_global_flag = ${x.skipIfFlag} }`, ...skip), L('else', ...host(x), ...arrive(x))] : [...host(x), ...arrive(x)]);
  E('zin_einar_road_step', '# The road moves to its next leg: the stop, the place shown, the host (or the sea), and the arrival events.',
    'add_to_variable = { global.zin_einar_road_leg = 1 }', 'set_variable = { global.zin_einar_road_at = global.zin_einar_clock }',
    'clr_global_flag = zin_einar_road_skip', 'clr_global_flag = zin_einar_road_at_sea', 'clear_variable = global.zin_einar_road_place', 'clear_variable = global.zin_einar_road_extra_days',
    ...legs.map((e, i) => leg(i, x => [`set_variable = { global.zin_einar_road_stop = ${stopId(x.stop)} }`,
      ...(x.place ? [`${x.place} = { set_variable = { global.zin_einar_road_place = THIS } }`] : []), ...apply(x)])),
    '# Every branch sets or clears the host, and both move the watch (zin_watch_new_leg), after the stop and place above are set.');
  return { effects };
}
