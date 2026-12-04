// Coldor's tree rework: the mechanics the reworked tree drives (docs/plans/coldor_rework/plan.md sections 5 and 13).
//   the Frost-Hall (5.2): a balance of power of the Guest Fire (left) and the Tally (right), built by lib/rework_bop.mjs, with the
//     holds' monthly temper by its range and its two crises (the Tally-Master resigns at the Guest Hall; the keepers walk out at the
//     Iron Hall);
//   the Relighting (5.1): each Thaw (the Cold Lands season event zin_cold.13 calls zin_coldor_relighting_thaw) Coldor has a window
//     in which it sends, or withholds, the crown's coal to each clan; the coals taken in the last three Thaws are counted for the Sun
//     Crown; a withheld coal is an insult that caps the clan's lean for twenty years.
//   const m = coldorMech(D, ctx)    ctx = { tagOf, places }   ->  { triggers, effects, bop, onActions, events, loc, opinions, ev }
// Arguments are temporary variables zin_arg_<name> (lib/mech_court_lib.mjs takeArgs), as every Cold Lands helper reads them.
import { blk, list, num, call, writeEvent } from './mech_court_lib.mjs';
import { reworkBop } from './rework_bop.mjs';

export const NS = 'zin_coldor_rework';

export function coldorMech(D, { tagOf, places }) {
  const loc = {}, triggers = [], effects = [], events = [];
  const COL = tagOf('Coldor'), MLK = tagOf('Melkgard');
  const realm = k => places.realms[k]?.tag ?? null;
  const fx = (id, comment, ...body) => effects.push(blk(id, list(`# ${comment}`, ...body)));
  const tr = (id, comment, ...body) => triggers.push(blk(id, list(`# ${comment}`, ...body)));
  const tip = (key, text) => { loc[key] = text; return `custom_effect_tooltip = ${key}`; };
  const ev = e => { const w = writeEvent(NS, e, { set: (k, v) => { loc[k] = v; } }); events.push(w.text); return w.id; };
  const H = D.frost_hall, R = D.relighting;

  // ---------------------------------------------------------------------------------------------- the Frost-Hall (5.2)
  const bop = reworkBop({ ...H });
  triggers.push(...bop.triggers);
  effects.push(...bop.effects);
  Object.assign(loc, bop.loc);
  const temper = v => call('zin_holds_add_temper', { value: v });
  const resign = ev({ id: 1, title: 'The Tally-Master Resigns', desc: 'The Tally-Master has laid his staff on the hearth-stone and walked out of the Frost-Hall. The guest-fire men hold the hall now, and no one will take an office they say the first law forbids. The tally-guards wait for orders that do not come.', picture: 'generic_court',
    options: [{ key: 'a', text: 'Leave the office empty.', effect: list(`set_country_flag = { flag = zin_frost_hall_office_empty days = ${H.crisis.resign_days} value = 1 }`, call('zin_holds_add_guard', { value: H.crisis.resign_guard }), tip('zin_frost_hall_office_empty_tt', 'For a year the office of the Tally-Master stands empty: fewer guards stand over the holds, and more of the Given escape.')) }] });
  const belor = realm('belor');
  const walkout = ev({ id: 2, title: 'The Keepers Walk Out', desc: 'A third of the fire-keepers have carried a ember out of the Frost-Hall and taken the road to Belor. They say a hall that counts men like iron has let its fire go out. In the holds the Given repeat it.', picture: 'generic_court',
    options: [{ key: 'a', text: 'Let them go.', effect: list(`add_stability = ${num(H.crisis.walkout_stability)}`, 'set_global_flag = zin_coldor_guest_fire_risen',
      belor ? blk('if', list(blk('limit', `country_exists = ${belor}`), blk(belor, call('zin_cold_add_lean', { value: H.crisis.walkout_belor_lean })))) : '',
      tip('zin_frost_hall_walkout_tt', 'The guest-fire becomes the faith of the risen holds.')) }] });
  fx('zin_frost_hall_tick', 'The Frost-Hall\'s monthly tick: the holds\' temper by its range and its two crises. Scope: Coldor.',
    blk('if', list(blk('limit', 'zin_frost_hall_keepers_hall = yes'), temper(H.monthly_temper.keepers_hall))),
    blk('if', list(blk('limit', 'zin_frost_hall_tally_hall = yes'), temper(H.monthly_temper.tally_hall))),
    blk('if', list(blk('limit', 'zin_frost_hall_guest_hall = yes\nNOT = { has_country_flag = zin_frost_hall_at_guest }'), 'set_country_flag = zin_frost_hall_at_guest', `country_event = { id = ${resign} }`)),
    blk('if', list(blk('limit', 'NOT = { zin_frost_hall_guest_hall = yes }'), 'clr_country_flag = zin_frost_hall_at_guest')),
    blk('if', list(blk('limit', 'zin_frost_hall_iron_hall = yes\nNOT = { has_country_flag = zin_frost_hall_at_iron }'), 'set_country_flag = zin_frost_hall_at_iron', `country_event = { id = ${walkout} }`)),
    blk('if', list(blk('limit', 'NOT = { zin_frost_hall_iron_hall = yes }'), 'clr_country_flag = zin_frost_hall_at_iron')));

  // ---------------------------------------------------------------------------------------------- the Relighting (5.1)
  // The window opens at the Thaw (zin_cold.13). The coals taken in the last three Thaws are zin_coldor_coals_taken_1..3 (1 the latest).
  fx('zin_coldor_relighting_thaw', 'The Thaw: Coldor\'s window for the crown\'s coal opens for 60 days, and the last Thaw\'s tally moves down. Any scope.',
    'zin_coldor_iron_tally_thaw = yes',
    blk('if', list(blk('limit', `country_exists = ${COL}\n${COL} = { has_country_flag = zin_coldor_open_relighting }`), blk(COL, list(
      `set_country_flag = { flag = zin_coldor_thaw_window days = ${R.window_days} value = 1 }`,
      'set_variable = { zin_coldor_coals_taken_3 = zin_coldor_coals_taken_2 }', 'set_variable = { zin_coldor_coals_taken_2 = zin_coldor_coals_taken_1 }',
      'set_variable = { zin_coldor_coals_taken_1 = zin_coldor_coals_taken }',
      'set_variable = { zin_coldor_coals_given = 0 }', 'set_variable = { zin_coldor_coals_taken = 0 }', 'set_variable = { zin_coldor_coals_refused = 0 }',
      'set_variable = { zin_coldor_coals_recent = zin_coldor_coals_taken_1 }', 'add_to_variable = { zin_coldor_coals_recent = zin_coldor_coals_taken_2 }', 'add_to_variable = { zin_coldor_coals_recent = zin_coldor_coals_taken_3 }')))));
  // Terms at the Thaw (the tree): Melkgard pays an iron tally each Thaw while zin_coldor_iron_tally_years lasts.
  const IT = D.iron_tally;
  fx('zin_coldor_iron_tally_thaw', 'Melkgard\'s iron tally for the sworn runaways, paid at the Thaw. Any scope.',
    blk('if', list(blk('limit', `country_exists = ${COL}\ncountry_exists = ${MLK}\n${COL} = { check_variable = { zin_coldor_iron_tally_years > 0 } }`),
      blk(MLK, `send_equipment = { equipment = zin_arms_equipment amount = ${IT.arms} target = ${COL} }`), blk(COL, 'subtract_from_variable = { zin_coldor_iron_tally_years = 1 }'))));
  tr('zin_coldor_thaw_open', 'Coldor\'s window for the crown\'s coal is open (60 days from the Thaw).', 'has_country_flag = zin_coldor_thaw_window');
  fx('zin_coldor_relighting_open', 'The Relighting focus: the tallies start at nought. Scope: Coldor.', 'set_country_flag = zin_coldor_open_relighting',
    ...['given', 'taken', 'refused', 'taken_1', 'taken_2', 'taken_3', 'recent'].map(k => blk('if', list(blk('limit', `NOT = { has_variable = zin_coldor_coals_${k} }`), `set_variable = { zin_coldor_coals_${k} = 0 }`))),
    tip('zin_coldor_relighting_open_tt', 'Each Thaw, for sixty days, the crown may send its ember to every clan that asks, or withhold it.'));
  // The answer to the coal, on the clan (FROM is Coldor).
  const taken = list(call('zin_cold_add_lean', { value: R.taken_lean }),
    blk('if', list(blk('limit', 'FROM = { zin_frost_hall_hearth_kept = yes }'), call('zin_cold_add_lean', { value: R.hearth_kept_lean }))),
    'set_country_flag = { flag = zin_coldor_coal_taken days = 365 value = 1 }', 'capital_scope = { set_state_flag = { flag = zin_coldor_crown_fire days = 365 value = 1 } }',
    'FROM = { add_to_variable = { zin_coldor_coals_taken = 1 } }',
    // The Relighting's turn (restructure_addendum.md R3): under the Crown's Ember a taken ember binds the clan nearer the crown's protection;
    // under the Free Fires it makes a friend, never a subject.
    blk('if', list(blk('limit', 'FROM = { has_country_flag = zin_coldor_ember_crown }'), call('zin_cold_add_lean', { value: R.crown_ember_lean }),
      tip('zin_coldor_ember_crown_tt', 'Under the Crown\'s Ember the clan comes nearer to the crown\'s protection.'))),
    blk('if', list(blk('limit', 'FROM = { has_country_flag = zin_coldor_ember_free }'), 'add_opinion_modifier = { target = FROM modifier = zin_coldor_opinion_friendship }',
      'FROM = { add_opinion_modifier = { target = PREV modifier = zin_coldor_opinion_friendship } }', tip('zin_coldor_ember_free_tt', 'Under the Free Fires the clan and the crown become friends.'))),
    tip('zin_coldor_coal_taken_tt', 'For a year its fire is the crown\'s: the next invitation to the Kept Fire or offer of the crown\'s protection to it costs half.'));
  const relit = list(call('zin_cold_add_lean', { value: R.relit_lean }), 'set_country_flag = { flag = zin_coldor_coal_relit days = 365 value = 1 }',
    'FROM = { add_to_variable = { zin_coldor_coals_refused = 1 } }', tip('zin_coldor_coal_relit_tt', 'The clan relights from its own fire and is free of the crown for a year.'));
  const coalEv = ev({ id: 10, title: 'The Crown\'s Ember', desc: 'A rider of the Frost-Hall has come with a clay-lined horn, and in it a ember from the fire that has never gone out, they say, since the first king. If our hearth takes it, our fire is the crown\'s fire this year. If we relight from our own, every clan of the moot will see that we stand free.', picture: 'generic_court',
    options: [
      { key: 'a', text: 'Take the crown\'s ember.', trigger: `NOT = { AND = { FROM = { zin_frost_hall_iron_hall = yes } check_variable = { zin_cold_lean < 30 } } }`,
        ai: `base = 50\nmodifier = {\n\tadd = 30\n\tcheck_variable = { zin_cold_lean > 39 }\n}\nmodifier = {\n\tfactor = 1.5\n\thas_opinion_modifier = zin_cold_fed_us\n}\nmodifier = {\n\tfactor = 0.3\n\tFROM = { has_country_flag = zin_holds_way_iron }\n\tcheck_variable = { zin_cold_lean < 30 }\n}\nmodifier = {\n\tfactor = 0.2\n\tcheck_variable = { zin_cold_lean < 0 }\n}`, effect: taken },
      { key: 'b', text: 'Relight from our own fire.', ai: 40, effect: relit },
    ] });
  const insult = ev({ id: 11, title: 'The Ember Withheld', desc: 'The Frost-Hall sent its riders to every hearth of the moot this Thaw, and none to ours. The whole moot knows why. The insult will be remembered for a generation.', picture: 'generic_court',
    options: [{ key: 'a', text: 'We will remember it.', effect: list(call('zin_cold_add_lean', { value: R.withhold_lean }), `set_country_flag = { flag = zin_coldor_coal_insult days = ${R.insult_years * 365} value = 1 }`,
      tip('zin_coldor_coal_insult_tt', `For ${R.insult_years} years this clan's lean toward Fandanar cannot rise above ${R.insult_cap}.`)) }] });
  const vindklev = ev({ id: 12, title: 'A Ember for Vindklev', desc: 'Under the Open Hand the Frost-Hall has sent its ember to Melkgard itself. The warlord\'s hall at Vindklev has not burned the crown\'s fire since the Forty Winters began. The Black Wind\'s readers say a fire taken from Fandanar is a chain.', picture: 'generic_court',
    options: [
      { key: 'a', text: 'Take the ember.', ai: `base = 40\nmodifier = {\n\tadd = 30\n\tcheck_variable = { zin_cold_isengard_defiance < 50 }\n}`, effect: call('zin_cold_add_defiance', { value: R.vindklev_taken }) },
      { key: 'b', text: 'Send it back cold.', ai: 50, effect: call('zin_cold_add_defiance', { value: R.vindklev_refused }) },
    ] });
  // The insult's cap, monthly on Coldor's tick.
  fx('zin_coldor_relighting_tick', 'The insult of a withheld coal caps the clan\'s lean. Scope: Coldor.',
    blk('every_country', list(blk('limit', `has_country_flag = zin_coldor_coal_insult\ncheck_variable = { zin_cold_lean > ${R.insult_cap} }`), `set_variable = { zin_cold_lean = ${R.insult_cap} }`)));
  fx('zin_coldor_rework_monthly', 'Coldor\'s monthly tick of the rework. Scope: Coldor.',
    blk('if', list(blk('limit', `has_power_balance = { id = ${H.id} }`), 'zin_frost_hall_tick = yes')), 'zin_coldor_relighting_tick = yes', 'zin_coldor_band_refresh = yes');
  // The Fifth Age band (restructure_addendum.md section 5): it opens with the peoples' flag, any ending of the story events, or from 1 March
  // 1760, so that it never waits on the peoples' module (which ships off by default). Its outcome blocks read the south's war (the grain
  // stopped) and the two dark endings. Each gate refreshes the tree's layout once, the first month it is true (decision E4: these are the
  // registry's refreshed names).
  tr('zin_coldor_fifth_age_open', 'The Fifth Age has begun for Coldor\'s tree.', blk('OR', list('has_global_flag = zin_ending_lost_cause',
    'has_global_flag = zin_ending_children_of_volgan', 'has_global_flag = zin_ending_ashen_throne', 'date > 1760.3.1')));
  tr('zin_coldor_dark_ending', 'The south\'s new master is the Children of Volgan or the Ashen Throne.', blk('OR', list('has_global_flag = zin_ending_children_of_volgan', 'has_global_flag = zin_ending_ashen_throne')));
  fx('zin_coldor_band_refresh', 'The layout refresh of the Fifth Age band and its outcome blocks: once for each gate, the month it opens. Scope: Coldor.',
    ...[['zin_coldor_fifth_age_open = yes', 'age'], ['has_global_flag = zin_war_of_last_crowns', 'grain'], ['zin_coldor_dark_ending = yes', 'dark']].map(([cond, k]) =>
      blk('if', list(blk('limit', `${cond}\nNOT = { has_country_flag = zin_coldor_band_seen_${k} }`), `set_country_flag = zin_coldor_band_seen_${k}`, 'mark_focus_tree_layout_dirty = yes'))));

  const onActions = blk('on_actions', blk(`on_monthly_${COL}`, blk('effect', 'zin_coldor_rework_monthly = yes')));
  Object.assign(loc, {
    zin_coldor_thaw_open_tt: 'The Thaw\'s window for the crown\'s ember is open.',
  });
  return { triggers, effects, bop: bop.bop, onActions, events, loc, ev, coalEv, insult, vindklev, MLK };
}
