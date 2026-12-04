// Aenor's tree rework (docs/plans/aenor_rework/plan.md, approved by the lead under owner answer 286 on 27 November 2026; owner answers
// 273 to 287). The mechanics the reworked tree drives, written beside the court module (modules/mech_aenor.mjs):
//   the Crown's Hand (plan section 5.1): a balance of power of Gold, Law and Iron in Aenor's fall category. It opens at the start,
//   drifts toward Gold while the vain King reigns, and closes at the King's death or the Kingdom of Light's proclamation, when its last
//   range adds to the succession camps. Its range triggers zin_crown_hand_* replace the fall's way flags (the K180 C3 hold tools read them).
// Tuning is in tools/content/data/aenor_rework.json, the one place each number is set.
//
//   const out = await buildAenorRework(staged)      build.mjs, after buildAenor (the camps and the fall category it reads)
// Writes common/bop/zin_crown_hand.txt, common/scripted_triggers/zin_aenor_rework.txt, common/scripted_effects/zin_aenor_rework.txt,
// common/on_actions/zin_aenor_rework.txt and localisation/english/zin_aenor_rework_l_english.yml.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertModifiers, yml } from '../lib/core.mjs';
import { hdr, blk, list, num, format, Sprites, loadCatalogKeys } from '../lib/mech_court_lib.mjs';
import { countryTable } from '../lib/roster.mjs';
import { mantle, reworkHelpers, factionGoals, characters } from '../lib/aenor_rework_mech.mjs';
import { reworkDecisions } from '../lib/aenor_rework_decisions.mjs';

const MOD = 'aenor_rework';
const SPEC = 'docs/plans/aenor_rework/plan.md';
const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_FILE = path.join(here, '..', 'data', 'aenor_rework.json');
export const FILES = {
  bop: 'common/bop/zin_crown_hand.txt',
  triggers: 'common/scripted_triggers/zin_aenor_rework.txt',
  effects: 'common/scripted_effects/zin_aenor_rework.txt',
  onActions: 'common/on_actions/zin_aenor_rework.txt',
  loc: 'localisation/english/zin_aenor_rework_l_english.yml',
  raids: 'common/raids/zin_aenor_raids.txt',
  gfx: 'interface/zz_zin_aenor_rework.gfx',
  categories: 'common/decisions/categories/zin_aenor_rework.txt',
  decisions: 'common/decisions/zin_aenor_rework.txt',
  events: 'events/zin_aenor_rework.txt',
  goals: 'common/factions/goals/zin_aenor_rework.txt',
  characters: 'common/characters/zin_aenor_rework.txt',
  ideas: 'common/ideas/zin_aenor_rework.txt',
  modifiers: 'common/dynamic_modifiers/zin_aenor_rework.txt',
  opinions: 'common/opinion_modifiers/zin_aenor_rework.txt',
};
export const loadReworkData = async (file = DATA_FILE) => JSON.parse(await readFile(file, 'utf8'));

const modBlock = m => blk('modifier', Object.entries(m).map(([k, v]) => `${k} = ${num(v)}`).join('\n'));
const rangeBlock = r => blk('range', list(`id = ${r.id}`, `min = ${num(r.min)}`, `max = ${num(r.max)}`, modBlock(r.modifier)));

// ------------------------------------------------------------------------------------------------ the Crown's Hand
export function crownHand(H, camps = {}) {
  const { id } = H, loc = {};
  const side = k => H.sides[k];
  const ranges = k => H.ranges.filter(r => r.side === k);
  const bop = blk(id, list(
    `initial_value = ${num(H.start)}`,
    `left_side = ${side('gold').id}`,
    `right_side = ${side('iron').id}`,
    `decision_category = ${H.category}`,
    ...H.ranges.filter(r => !r.side).map(rangeBlock),
    ...['gold', 'iron'].map(k => blk('side', list(`id = ${side(k).id}`, `icon = GFX_idea_zin_${side(k).icon}`, ...ranges(k).map(rangeBlock)))),
  ));
  loc[id] = H.text.name;
  loc[`${id}_desc`] = H.text.desc;
  for (const k of ['gold', 'iron']) loc[side(k).id] = side(k).name;
  for (const r of H.ranges) loc[r.id] = r.name;
  // Range triggers (country scope). gold covers the Gilded and the Golden Hand, iron the Iron and the Iron-Bound Hand.
  const inRange = r => `is_power_balance_in_range = { id = ${id} range = ${r} }`;
  const or = rs => (rs.length === 1 ? inRange(rs[0]) : blk('OR', rs.map(inRange).join('\n')));
  const R = Object.fromEntries(H.ranges.map(r => [r.id.replace('zin_hand_', ''), r.id]));
  const triggers = [
    blk('zin_crown_hand_active', `has_power_balance = { id = ${id} }`),
    blk('zin_crown_hand_gilded', inRange(R.gilded)),
    blk('zin_crown_hand_gold', or([R.gilded, R.golden])),
    blk('zin_crown_hand_law', inRange(R.charters)),
    blk('zin_crown_hand_iron', or([R.iron, R.ironbound])),
    blk('zin_crown_hand_ironbound', inRange(R.ironbound)),
  ];
  // Pushes: the tools move it by `tool`, the focuses by focus_small, focus_large or focus_jump. A law push moves toward the centre.
  const add = v => `add_power_balance_value = { id = ${id} value = ${num(v)} }`;
  const effects = [
    blk('zin_crown_hand_open', list(
      blk('if', list(blk('limit', `NOT = { has_power_balance = { id = ${id} } }`), `set_power_balance = { id = ${id} left_side = ${side('gold').id} right_side = ${side('iron').id} set_value = ${num(H.start)} }`)),
    )),
  ];
  for (const [size, v] of Object.entries(H.push)) {
    effects.push(blk(`zin_crown_hand_gold_${size}`, blk('if', list(blk('limit', `has_power_balance = { id = ${id} }`), `add_power_balance_value = { id = ${id} value = ${num(-v)} tooltip_side = ${side('gold').id} }`))));
    effects.push(blk(`zin_crown_hand_iron_${size}`, blk('if', list(blk('limit', `has_power_balance = { id = ${id} }`), `add_power_balance_value = { id = ${id} value = ${num(v)} tooltip_side = ${side('iron').id} }`))));
    effects.push(blk(`zin_crown_hand_law_${size}`, list(
      blk('if', list(blk('limit', `power_balance_value = { id = ${id} value < ${num(-v)} }`), add(v))),
      blk('else_if', list(blk('limit', `power_balance_value = { id = ${id} value > ${num(v)} }`), add(-v))),
      blk('else_if', list(blk('limit', `has_power_balance = { id = ${id} }`), `set_power_balance = { id = ${id} set_value = 0 }`)),
    )));
  }
  // Closing: the last range adds to its camp, then the balance is removed (plan section 5.1, "End").
  const C = H.close_camp;
  const camp = (rng, [v, n]) => blk('if', list(blk('limit', inRange(rng)), `add_to_variable = { ${v} = ${num(n)} }`, `clamp_variable = { var = ${v} min = 0 max = 100 }`));
  effects.push(blk('zin_crown_hand_close', blk('if', list(
    blk('limit', `has_power_balance = { id = ${id} }`),
    'custom_effect_tooltip = zin_crown_hand_close_tt',
    blk('hidden_effect', list(camp(R.gilded, C.gilded), camp(R.golden, C.golden), camp(R.charters, C.charters), camp(R.iron, C.iron), camp(R.ironbound, C.ironbound))),
    `remove_power_balance = { id = ${id} }`,
    'set_country_flag = zin_crown_hand_closed',
  ))));
  loc.zin_crown_hand_close_tt = H.text.close_tt;
  // The weekly tick of Aenor (on_weekly_AEN): the vain King's pull, the Gilded Hand's monthly Temple Favour (a quarter each week), the
  // extremes' crisis flags for the fall (zin_crown_hand_crisis_gold, _iron; the fall's C3 reads them), and the close.
  const tick = blk('zin_crown_hand_tick', blk('if', list(
    blk('limit', `has_power_balance = { id = ${id} }`),
    blk('if', list(blk('limit', list('OR = { has_global_flag = zin_golden_king_dead has_global_flag = zin_kingdom_of_light }')), 'zin_crown_hand_close = yes')),
    blk('else', list(
      blk('if', list(blk('limit', 'has_idea = zin_fall_vain_king'), `add_power_balance_value = { id = ${id} value = ${num(H.vain_pull_weekly)} }`)),
      blk('if', list(blk('limit', 'zin_crown_hand_gilded = yes'), `add_to_variable = { zin_council_influence = ${num(H.council_gilded_monthly / 4)} }`, 'clamp_variable = { var = zin_council_influence min = 0 max = 100 }', 'set_country_flag = zin_crown_hand_crisis_gold')),
      blk('else', 'clr_country_flag = zin_crown_hand_crisis_gold'),
      blk('if', list(blk('limit', 'zin_crown_hand_ironbound = yes'), 'set_country_flag = zin_crown_hand_crisis_iron')),
      blk('else', 'clr_country_flag = zin_crown_hand_crisis_iron'),
    )),
  )));
  effects.push(tick);
  const onActions = blk('on_actions', list(
    // The camps' generals (data camp_generals): a named commander the lore puts in a camp carries its flag from the start, so a rising of
    // that camp takes him (mech_aenor_script keep_unit_leaders_trigger; the lead's ruling of 28 November 2026).
    blk('on_startup', blk('effect', blk('AEN', list('zin_crown_hand_open = yes',
      ...Object.entries(camps).filter(([k]) => k !== 'note').flatMap(([camp, ids]) => ids.map(id => blk('if', list(blk('limit', `has_character = ${id}`), blk(id, `set_character_flag = zin_aenor_camp_${camp}`))))))))),
    blk('on_weekly_AEN', blk('effect', 'zin_crown_hand_tick = yes')),
    blk('on_monthly_AEN', blk('effect', 'zin_aenor_rework_monthly = yes')),
    // A state of Aenor taken in war is scarred (A Kingdom of Ruins marks the scarred states as ruins). ROOT is the new controller,
    // FROM the old one, FROM.FROM the state (vanilla 00_on_actions.txt).
    blk('on_state_control_changed', blk('effect', blk('FROM.FROM', blk('if', list(blk('limit', 'owner = { original_tag = AEN }\nNOT = { is_controlled_by = OWNER }'), 'set_state_flag = zin_aenor_war_scarred'))))),
    // Carry the Auric (the Viceroy's Seals): a marked realm that capitulates to the viceroy makes peace with it and kneels to the Lamp.
    // ROOT is the capitulated country, FROM the winner (vanilla 00_on_actions.txt).
    blk('on_capitulation', blk('effect', blk('if', list(blk('limit', 'has_country_flag = zin_aenor_auric_target\nFROM = { zin_aenor_is_realm = yes }\nhas_war_with = FROM'),
      'FROM = { white_peace = { tag = ROOT } }', 'zin_aenor_auric_carried = yes')))),
  ));
  return { bop, triggers, effects, onActions, loc, modifiers: H.ranges.map(r => [r.id, r.modifier]) };
}

// ------------------------------------------------------------------------------------------------ the Dusk Ride (plan section 5.4)
// A raid of the night-raid category (docs/design/stage2/institutions.md item 12, amended): two Frontier Company ranger battalions against
// a state of the Bloody Forest. It needs no war; it opens with the focus The Frontier Companies (country flag open_flag). Success wards
// the border villages (country flag zin_dusk_ride_warded, the hook the forest's night raids read) and adds to the Golden Cause; failure
// costs the company.
export function duskRide(R, tagOf) {
  const tag = tagOf(R.target_owner);
  const levels = [
    ['failure', 0.9, 0.9, 'raid_failed_entity', false],
    ['limited_success', 0.5, 0.4, 'land_raids_limited_success_entity', false],
    ['success', 0.3, 0.2, 'land_raids_success_entity', true],
    ['critical_success', 0.1, 0.05, 'land_raids_critical_success_entity', true],
  ].map(([lv, org, str, entity, warded]) => blk(lv, list(
    blk('victim_effects', blk('var:target_state', `set_state_flag = { flag = zin_dusk_ride_burned days = ${R.warded_days} value = 1 }`)),
    blk('actor_effects', list(
      blk('raid_damage_units', list(`org_damage = ${num(org)}`, `str_damage = ${num(str)}`, 'ratio = yes')),
      'raid_add_unit_experience = 0.1',
      'add_raid_history_entry = yes',
      warded ? `set_country_flag = { flag = zin_dusk_ride_warded days = ${R.warded_days} value = 1 }` : '',
      warded ? `add_to_variable = { zin_aenor_lost_cause = ${num(R.cause_gain)} }` : '',
      warded ? 'clamp_variable = { var = zin_aenor_lost_cause min = 0 max = 100 }' : '',
      warded ? 'custom_effect_tooltip = zin_dusk_ride_warded_tt' : '',
    )),
    blk('division_effects', 'add_divisional_commander_xp = 50'),
    blk('visual_effect', list(`entity = "${entity}"`, 'animation = "attack"')),
  )));
  const success = blk('success', list(
    'base = 0.45',
    blk('experience', 'weight = 0.25\nstart_weight = -0.2\nreference = 1.0'),
    blk('organisation', 'weight = 0.1\nstart_weight = -0.1\nreference = 100'),
    blk('strength', 'weight = 0.1\nstart_weight = -0.1\nreference = 1'),
    blk('recon', 'weight = 0.05\nreference = 10'),
    blk('enemy_units', 'reference = 4\nweight = -0.4'),
    blk('intel', 'weight = 0.2\nreference = 100'),
  ));
  const type = blk(R.id, list(
    `days_to_prepare = ${R.days_to_prepare}`,
    `days_re_enable = ${R.days_re_enable}`,
    'speed_multiplier = 1.25',
    `category = ${R.category}`,
    `custom_map_icon = GFX_${R.id}`,
    `target_icon = GFX_${R.id}_target`,
    'launch_sound = raid_land_launchable_sound',
    blk('unit_model', 'entity = infantry_entity\ndefault_entity = zin_men_gfx_infantry_entity'),
    `command_power = ${R.command_power}`,
    'fire_only_once = no',
    blk('arrow', 'type = land'),
    blk('unit_requirements', blk('battalion_types', `${R.rangers.battalion} = { min = ${R.rangers.min} }`)),
    blk('ai_will_do', list('base = 2', blk('modifier', 'factor = 0\nNOT = { has_country_flag = zin_dusk_ride_open }'))),
    blk('visible', `has_country_flag = ${R.open_flag}`),
    blk('show_target', `original_tag = ${tag}`),
    blk('available', `has_country_flag = ${R.open_flag}`),
    blk('launchable', `original_tag = ${tag}`),
    blk('target_type', blk('state', blk('owner', `original_tag = ${tag}`))),
    blk('starting_point', 'building_types = { supply_node }\nallow_faction_buildings = yes'),
    blk('success_factors', success),
    blk('success_levels', list(...levels)),
  ));
  const loc = { [`raid_type_${R.id}`]: R.text.name, [`raid_type_${R.id}_desc`]: R.text.desc, zin_dusk_ride_warded_tt: R.text.warded_tt };
  return { text: blk('types', type), loc, sprites: [[`GFX_${R.id}`, R.art.icon], [`GFX_${R.id}_target`, R.art.target]] };
}

export async function buildAenorRework(staged, { data, countries } = {}) {
  const D = data ?? await loadReworkData();
  const rows = countries ?? countryTable();
  const byName = new Map(rows.map(c => [c.name, c.tag]));
  const tagOf = name => { const t = byName.get(name); if (!t) throw new Error(`${MOD}: ${name} is not on the roster`); return t; };
  const sprites = new Sprites(await loadCatalogKeys());
  const raid = duskRide(D.dusk_ride, tagOf);
  for (const [name, art] of raid.sprites) sprites.use(name, art);
  staged.text(FILES.raids, `${hdr(MOD, SPEC, 'The Dusk Ride (plan section 5.4): a night raid of the Frontier Companies into the Bloody Forest, with no war.')}\n${format(raid.text)}\n`);
  const hand = crownHand(D.crown_hand, D.camp_generals);
  for (const [where, m] of hand.modifiers) await assertModifiers(`${MOD} ${where}`, m);
  staged.text(FILES.bop, `${hdr(MOD, SPEC, "The Crown's Hand (plan section 5.1): Gold, Law and Iron, in Aenor's fall category.")}\n${format(hand.bop)}\n`);
  staged.text(FILES.onActions, `${hdr(MOD, SPEC, "Aenor's rework: the Crown's Hand opens at the start and ticks each week on Aenor; the monthly tick; the war's scars on Aenor's states.")}\n${format(hand.onActions)}\n`);
  // The tree's helpers, the Mantle of Aen and the decisions (plan sections 5.2, 13 and 15).
  const places = JSON.parse(await readFile(path.join(here, '..', 'data', 'aenor_places.json'), 'utf8'));
  const crownTags = new Map(D.mantle.crowns.map(c => [c.n, c.realm ? tagOf(c.realm) : places.realms[c.pending]?.tag ?? null]));
  const M = mantle(D.mantle, crownTags);
  const helpers = reworkHelpers(D, { tagOf });
  const goals = factionGoals();
  const loc = new Map();
  const dsprites = new Sprites(await loadCatalogKeys());
  dsprites.decisionPrefix = 'zin_rework_';
  const decs = reworkDecisions(D, { tagOf, rows, crowns: M.crowns, loc, sprites: dsprites });
  for (const [name, art] of dsprites.map) sprites.use(name, art);
  const modDefs = { zin_aenor_shuttered_at_dusk: { art: 'scout_lantern', mods: { local_manpower: -0.05, local_supplies: 0.1 } }, zin_aenor_warded_shore: { art: 'lantern_chain', mods: { local_supplies: 0.2 } } };
  for (const [id, m] of Object.entries(modDefs)) { await assertModifiers(`${MOD} ${id}`, m.mods); sprites.use(`GFX_modifiers_${id}`, m.art); }
  const idea = { zin_aenor_granaries_open: { picture: 'granary', mods: { stability_factor: 0.05 } } };
  for (const [id, i] of Object.entries(idea)) await assertModifiers(`${MOD} ${id}`, i.mods);
  staged.text(FILES.gfx, sprites.text(hdr(MOD, SPEC, "Sprites of Aenor's rework (the icon catalog's pictures).")));
  staged.text(FILES.triggers, `${hdr(MOD, SPEC, "Triggers of Aenor's rework: the Crown's Hand ranges, the Mantle and the tree's checks (country scope).")}\n${format([...hand.triggers, ...M.triggers, ...helpers.triggers].join('\n'))}\n`);
  staged.text(FILES.effects, `${hdr(MOD, SPEC, "Effects of Aenor's rework: the Crown's Hand, the Mantle of Aen and the tree's helpers. Arguments are the temporary variables zin_arg_<name>.")}\n${format([...hand.effects, ...M.effects, ...helpers.effects].join('\n'))}\n`);
  staged.text(FILES.categories, `${hdr(MOD, SPEC, "Decision categories of Aenor's rework.")}\n${format(decs.categories)}\n`);
  staged.text(FILES.decisions, `${hdr(MOD, SPEC, "Decisions and missions of Aenor's rework (plan section 15); each opens with the flag zin_aenor_open_<id> its focus sets.")}\n${format(decs.decisions)}\n`);
  staged.text(FILES.events, `${hdr(MOD, SPEC, "Events of Aenor's rework decisions.")}\n${format(decs.events)}\n`);
  staged.text(FILES.goals, `${hdr(MOD, SPEC, "The Oath's faction goals of Aenor's rework (ROOT is the faction leader).")}\n${format(goals.text)}\n`);
  staged.text(FILES.characters, `${hdr(MOD, SPEC, 'The three march captains of Commissions by Merit (recruited by the focus).')}\n${format(characters())}\n`);
  staged.text(FILES.ideas, `${hdr(MOD, SPEC, "Spirits of Aenor's rework decisions.")}\n${format(blk('ideas', blk('country', Object.entries(idea).map(([id, i]) => blk(id, list(`picture = zin_${i.picture}`, 'allowed = { always = no }', 'removal_cost = -1', blk('modifier', Object.entries(i.mods).map(([k, v]) => `${k} = ${num(v)}`).join('\n'))))).join('\n'))))}\n`);
  staged.text(FILES.modifiers, `${hdr(MOD, SPEC, "State modifiers of Aenor's rework decisions.")}\n${format(Object.entries(modDefs).map(([id, m]) => blk(id, list(`icon = GFX_modifiers_${id}`, ...Object.entries(m.mods).map(([k, v]) => `${k} = ${num(v)}`)))).join('\n'))}\n`);
  const opinions = { zin_aenor_opinion_pass_held: { value: D.decisions.south_pass.opinion_win, decay: 1 }, zin_aenor_opinion_pass_left: { value: D.decisions.south_pass.opinion_fail, decay: 1 } };
  staged.text(FILES.opinions, `${hdr(MOD, SPEC, "Opinion modifiers of Aenor's rework decisions.")}\n${format(blk('opinion_modifiers', Object.entries(opinions).map(([id, o]) => blk(id, list(`value = ${o.value}`, `decay = ${o.decay}`))).join('\n')))}\n`);
  const text = { ...hand.loc, ...raid.loc, ...M.loc, ...helpers.loc, ...goals.loc, ...Object.fromEntries(loc),
    zin_aenor_granaries_open: 'The Crown\'s Granaries Open', zin_aenor_granaries_open_desc: 'Bread from the crown\'s granaries reaches every realm of the Oath this season.',
    zin_aenor_shuttered_at_dusk: 'Shuttered at Dusk', zin_aenor_warded_shore: 'Warded Shore', zin_aenor_opinion_pass_held: 'Held the South Pass', zin_aenor_opinion_pass_left: 'Left the South Pass' };
  staged.add(FILES.loc, yml(text));
  return { files: Object.values(FILES), loc: Object.keys(text).length, decisions: decs.decisionIds };
}
