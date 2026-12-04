// Coldor's tree rework (docs/plans/coldor_rework/plan.md, approved by the lead under owner answer 286 on 28 November 2026). The mechanics
// the reworked tree drives, written beside the Cold Lands mechanic (modules/mech_cold.mjs) and the holds (modules/mech_long_ice.mjs):
// the Frost-Hall (a balance of power), the Relighting, and the decisions and missions of plan section 15. Tuning is in
// tools/content/data/coldor_rework.json; the realms and places not yet on the map are in data/coldor_places.json.
//   const out = await buildColdorRework(staged)      build.mjs, after the Cold Lands mechanic and the holds (whose helpers it calls)
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertModifiers, yml } from '../lib/core.mjs';
import { hdr, blk, list, num, format, Sprites, loadCatalogKeys } from '../lib/mech_court_lib.mjs';
import { countryTable } from '../lib/roster.mjs';
import { coldorMech } from '../lib/coldor_rework_mech.mjs';
import { coldorDecisions } from '../lib/coldor_rework_decisions.mjs';
import { loadColdData } from './mech_cold.mjs';

const MOD = 'coldor_rework';
const SPEC = 'docs/plans/coldor_rework/plan.md';
const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_FILE = path.join(here, '..', 'data', 'coldor_rework.json');
export const PLACES_FILE = path.join(here, '..', 'data', 'coldor_places.json');
export const FILES = {
  bop: 'common/bop/zin_frost_hall.txt',
  triggers: 'common/scripted_triggers/zin_coldor_rework.txt',
  effects: 'common/scripted_effects/zin_coldor_rework.txt',
  onActions: 'common/on_actions/zin_coldor_rework.txt',
  categories: 'common/decisions/categories/zin_coldor_rework.txt',
  decisions: 'common/decisions/zin_coldor_rework.txt',
  events: 'events/zin_coldor_rework.txt',
  ideas: 'common/ideas/zin_coldor_rework.txt',
  modifiers: 'common/dynamic_modifiers/zin_coldor_rework.txt',
  loc: 'localisation/english/zin_coldor_rework_l_english.yml',
  gfx: 'interface/zz_zin_coldor_rework.gfx',
};

// A division template made on first use, and n divisions of it for ROOT.
const raise = (id, comment, name, regiments, count) => blk(id, list(`# ${comment}`,
  blk('if', list(blk('limit', `NOT = { has_template = "${name}" }`), blk('division_template', list(`name = "${name}"`, 'division_names_group = ZIN_HOSTS_WINTER_CROWN', blk('regiments', regiments))))),
  `capital_scope = {\n\tcreate_unit = {\n\t\tdivision = "name = \\"${name}\\" division_template = \\"${name}\\" start_experience_factor = 0.2 start_equipment_factor = 1"\n\t\towner = ROOT\n\t\tcount = ${count}\n\t}\n}`));

export async function buildColdorRework(staged, { data, countries, places: placesIn } = {}) {
  const D = data ?? JSON.parse(await readFile(DATA_FILE, 'utf8'));
  const places = placesIn ?? JSON.parse(await readFile(PLACES_FILE, 'utf8'));
  const coldN = (await loadColdData()).numbers;
  const rows = countries ?? countryTable();
  const byName = new Map(rows.map(c => [c.name, c.tag]));
  const tagOf = name => { const t = byName.get(name); if (!t) throw new Error(`${MOD}: ${name} is not on the roster`); return t; };
  const M = coldorMech(D, { tagOf, places });
  for (const r of D.frost_hall.ranges) await assertModifiers(`${MOD} ${r.id}`, r.modifier);
  const loc = new Map(Object.entries(M.loc));
  const sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_crw_';
  const decs = coldorDecisions(D, { tagOf, places, loc, sprites, mech: M, coldN });
  for (const i of decs.ideas) { await assertModifiers(`${MOD} ${i.id}`, i.mods); loc.set(i.id, i.name); loc.set(`${i.id}_desc`, i.desc); }
  // The helpers the decisions call that are no one else's: the Winter Host, the steadings' spears, the Hall of Many Lords split.
  const naepu = places.realms.naepu?.tag;
  const helpers = [
    raise('zin_coldor_raise_winter_host', 'Raise the Winter Host: snow-runners on skis and sledges.', 'Snow-Runners', 'zin_men_infantry = { x = 0 y = 0 }\nzin_men_infantry = { x = 0 y = 1 }\nzin_men_archers = { x = 1 y = 0 }', D.war.winter_host.count),
    raise('zin_coldor_raise_penal_company', 'Penal Levies: a company of the Given under tally-guards.', 'Penal Company', 'zin_men_infantry = { x = 0 y = 0 }\nzin_men_infantry = { x = 0 y = 1 }', 1),
    raise('zin_coldor_raise_steading_spears', 'Call the Steadings: one division of a steading\'s spears for the crown.', 'Steading Spears', 'zin_men_infantry = { x = 0 y = 0 }\nzin_men_infantry = { x = 0 y = 1 }', 1),
    naepu ? blk('zin_coldor_naepu_splits', list('# The seventh lord bought: the Hall of Many Lords takes the crown\'s protection with its lords.',
      blk('if', list(blk('limit', `country_exists = ${naepu}\n${naepu} = { is_subject = no }`), `puppet = ${naepu}`)), 'custom_effect_tooltip = zin_coldor_naepu_splits_tt')) : '',
  ].filter(Boolean);
  // The tree's own steps that are engine commands with no focus-language form (docs/design/focus/coldor.json calls them; a major tree
  // keeps its raw blocks to ten). Scope: Coldor unless the comment names the event's country (FROM is then Coldor).
  const COL = tagOf('Coldor'), MLK = tagOf('Melkgard'), PLT = tagOf('Poloto'), PRT = tagOf('Pertolor');
  const fxT = (id, comment, ...body) => blk(id, list(`# ${comment}`, ...body));
  for (const [id, who] of [['essen', 'the granary men\'s Essen Hending'], ['stenald', 'Stenald Vordair of the tally-guards'], ['bran', 'Bran of the Common Hearth'], ['alorio', 'the Harbour-Master']])
    helpers.push(fxT(`zin_coldor_seat_${id}`, `The Hearth-Council or a focus seats ${who} as an advisor.`, `activate_advisor = zin_coldor_${id}`));
  const tipK = (key, text) => { loc.set(key, text); return `custom_effect_tooltip = ${key}`; };
  helpers.push(
    fxT('zin_coldor_access_to_from', 'Scope: the event\'s country; it opens its roads to Coldor (FROM).', 'give_military_access = FROM'),
    fxT('zin_coldor_kneel_to_from', 'Scope: the event\'s country; it takes Coldor\'s (FROM\'s) protection as its subject.', 'FROM = { puppet = ROOT }'),
    fxT('zin_coldor_peace_with_from', 'Scope: Melkgard at the Terms at the Thaw; white peace with Coldor (FROM).', 'white_peace = FROM'),
    fxT('zin_coldor_iron_tally_start', 'Scope: Melkgard at the Terms at the Thaw; the iron tally runs for its years (paid each Thaw, zin_coldor_iron_tally_thaw).',
      `FROM = { set_variable = { zin_coldor_iron_tally_years = ${D.iron_tally.years} } }`, tipK('zin_coldor_iron_tally_tt', `Melkgard sends Coldor ${D.iron_tally.arms} arms each Thaw for ${D.iron_tally.years} years.`)),
    fxT('zin_coldor_iron_box_given', 'Scope: Hendair; the iron of one of its states passes to Coldor (FROM) by resource rights.',
      blk('random_owned_state', list(blk('limit', 'has_resources_amount = { resource = steel amount > 0 }'), 'ROOT = { set_temp_variable = { zin_iron_state = PREV } }')),
      blk('if', list(blk('limit', 'has_variable = zin_iron_state'), 'give_resource_rights = { receiver = FROM state = zin_iron_state }')), tipK('zin_coldor_iron_box_given_tt', 'The iron of our hills goes to Coldor.')),
    fxT('zin_coldor_plain_stands_free', 'Scope: Faaennar; it leaves any overlord and stands free.', blk('if', list(blk('limit', 'is_subject = yes'), 'OVERLORD = { end_puppet = ROOT }'))),
    fxT('zin_coldor_raise_one_banner', 'One Banner of the Ice: the Kept Fire takes the name, with Coldor its leader.', blk('if', list(blk('limit', 'is_faction_leader = yes'), 'set_faction_name = zin_one_banner_of_the_ice')),
      tipK('zin_coldor_raise_one_banner_tt', 'The Kept Fire becomes One Banner of the Ice, with Coldor at its head.')),
    // The flag keeps its key (read by the Golden Cause's systems); the player reads the league's name (plan section 9, the lead's ruling).
    fxT('zin_coldor_join_golden_cause', 'The White Companies sail for the Golden Cause: Coldor an honorary member.', blk('hidden_effect', list('set_country_flag = zin_lost_cause_member', 'set_temp_variable = { zin_arg_value = 5 }', 'zin_lost_cause_add_strength = yes')),
      tipK('zin_coldor_join_golden_cause_tt', 'Joins the Golden Cause.')),
    fxT('zin_coldor_close_crossings', 'The Winter Wall: every southern realm loses its access through Coldor.',
      blk('every_country', list(blk('limit', 'NOT = { has_country_flag = zin_region_cold_lands }\nhas_military_access_to = ROOT'), 'ROOT = { diplomatic_relation = { country = PREV relation = military_access active = no } }')),
      tipK('zin_coldor_close_crossings_tt', 'The crossings of the Long Ice are shut to every southern host.')),
    fxT('zin_coldor_tale_at_moot', 'The King Without a House: each clan that leans to Fandanar at 30 or more gives the stranger its regard.',
      blk('every_country', list(blk('limit', 'zin_cold_is_clan_realm = yes\ncheck_variable = { zin_cold_lean > 29 }'), 'set_temp_variable = { zin_arg_value = 2 }', 'zin_einar_add_regard = yes')),
      tipK('zin_coldor_tale_at_moot_tt', 'Every clan that leans to Fandanar at 30 or more gives the stranger its regard.')),
    fxT('zin_coldor_pertolor_guides', 'Guides of the Snow: Pertolor\'s herders guide the crown\'s travellers to the Vale, and its roads open to Coldor.',
      blk('if', list(blk('limit', `country_exists = ${PRT}\n${PRT} = { NOT = { has_war_with = ROOT } }`), `${PRT} = { diplomatic_relation = { country = ROOT relation = military_access active = yes } }`)), tipK('zin_coldor_pertolor_guides_tt', 'Pertolor opens its roads to our hosts and travellers.')),
    fxT('zin_coldor_guard_the_league', 'The Cold Lands Stand Apart: the crown stands guard over every hearth of its league at home.',
      blk('every_country', list(blk('limit', `is_in_faction_with = ROOT\nhas_country_flag = zin_region_cold_lands\nNOT = { tag = ROOT }`), 'ROOT = { give_guarantee = PREV }')), tipK('zin_coldor_guard_the_league_tt', 'Coldor guarantees every member of its league in the Cold Lands.')),
    fxT('zin_coldor_march_sworn', 'The Walls of Melkgard: Melkgard kneels as Coldor\'s March, a sworn realm with the least freedom of any.',
      blk('if', list(blk('limit', `country_exists = ${MLK}\n${MLK} = { is_subject_of = ROOT }`), `set_autonomy = { target = ${MLK} autonomous_state = zin_autonomy_sworn_realm }`)), tipK('zin_coldor_march_sworn_tt', 'Melkgard becomes Coldor\'s March, sworn to the crown.')),
    fxT('zin_coldor_oar_turns', 'The Red Visitor\'s trade opened: Poloto\'s Burned Oar turns against Coldor.', blk('if', list(blk('limit', `country_exists = ${PLT}`), `${PLT} = { add_opinion_modifier = { target = ROOT modifier = zin_holds_example } }`))),
  );
  M.triggers.push(blk('zin_coldor_march_is_subject', list('# Melkgard kneels as Coldor\'s subject.', `country_exists = ${MLK}`, `${MLK} = { is_subject_of = ${COL} }`)));
  loc.set('zin_one_banner_of_the_ice', 'One Banner of the Ice');   // the Kept Fire's name after the focus (set_faction_name)
  loc.set('zin_coldor_naepu_splits_tt', 'The bought lords take the crown\'s protection, and the Hall of Many Lords goes with them.');
  // Ideas: the decisions' spirits.
  const ideaText = blk('ideas', blk('country', decs.ideas.map(i => blk(i.id, list(`picture = zin_${i.picture}`, 'allowed = { always = no }', 'removal_cost = -1',
    blk('modifier', Object.entries(i.mods).map(([k, v]) => `${k} = ${num(v)}`).join('\n'))))).join('\n')));
  staged.text(FILES.bop, `${hdr(MOD, SPEC, "The Frost-Hall (plan section 5.2): the Guest Fire and the Tally, in Coldor's Frost-Hall category.")}\n${format(M.bop)}\n`);
  staged.text(FILES.triggers, `${hdr(MOD, SPEC, "Triggers of Coldor's rework (country scope).")}\n${format(M.triggers.join('\n'))}\n`);
  staged.text(FILES.effects, `${hdr(MOD, SPEC, "Effects of Coldor's rework: the Frost-Hall, the Relighting and the decisions' helpers. Arguments are the temporary variables zin_arg_<name>.")}\n${format([...M.effects, ...helpers].join('\n'))}\n`);
  staged.text(FILES.onActions, `${hdr(MOD, SPEC, "Coldor's rework: the monthly tick of the Frost-Hall and the Relighting.")}\n${format(M.onActions)}\n`);
  staged.text(FILES.categories, `${hdr(MOD, SPEC, "Decision categories of Coldor's rework.")}\n${format(decs.categories)}\n`);
  staged.text(FILES.decisions, `${hdr(MOD, SPEC, "Decisions and missions of Coldor's rework (plan section 15); each opens with the flag zin_coldor_open_<id> its focus sets.")}\n${format(decs.decisions)}\n`);
  staged.text(FILES.events, `${hdr(MOD, SPEC, "Events of Coldor's rework: the Frost-Hall's crises, the Relighting and the decisions.")}\n${format(`add_namespace = zin_coldor_rework\n\n${[...M.events, ...decs.events].join('\n\n')}`)}\n`);
  staged.text(FILES.ideas, `${hdr(MOD, SPEC, "Spirits of Coldor's rework's decisions.")}\n${format(ideaText)}\n`);
  const sledgeMods = { local_supplies: D.sledge_road.supplies };
  await assertModifiers(`${MOD} zin_coldor_sledge_road`, sledgeMods);
  sprites.use('GFX_modifiers_zin_coldor_sledge_road', 'footprints_snow');
  loc.set('zin_coldor_sledge_road', 'A Sledge Road');
  staged.text(FILES.modifiers, `${hdr(MOD, SPEC, "The sledge road of a state (Lay a Sledge Road).")}\n${format(blk('zin_coldor_sledge_road', list('icon = GFX_modifiers_zin_coldor_sledge_road', ...Object.entries(sledgeMods).map(([k, v]) => `${k} = ${num(v)}`))))}\n`);
  staged.text(FILES.gfx, sprites.text(hdr(MOD, SPEC, "Sprites of Coldor's rework (the icon catalog's pictures).")));
  staged.add(FILES.loc, yml(Object.fromEntries(loc)));
  return { files: Object.values(FILES), loc: loc.size, decisions: decs.ids };
}
