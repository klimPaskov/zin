// Noris's tree rework (docs/plans/noris_rework/plan.md, approved by the lead under owner answer 286 on 28 November 2026; the restructure of
// docs/plans/noris_rework/restructure_addendum.md under answer 401). The mechanics the reworked tree drives: the Gourd and the Lance, the
// Oath of the Wells, the Under-Channels, the tree's helpers, and the decisions and missions of plan section 15. Tuning is in
// tools/content/data/noris_rework.json; the realms the tree waits for are in data/noris_places.json.
//   const out = await buildNorisRework(staged)      build.mjs, beside the Mirolon and Coldor reworks
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertModifiers, yml } from '../lib/core.mjs';
import { hdr, blk, list, num, format, Sprites, loadCatalogKeys } from '../lib/mech_court_lib.mjs';
import { countryTable } from '../lib/roster.mjs';
import { norisMech, NS } from '../lib/noris_rework_mech.mjs';
import { norisDecisions } from '../lib/noris_rework_decisions.mjs';

const MOD = 'noris_rework';
const SPEC = 'docs/plans/noris_rework/plan.md';
const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_FILE = path.join(here, '..', 'data', 'noris_rework.json');
export const FILES = {
  bop: 'common/bop/zin_gourd_and_lance.txt',
  triggers: 'common/scripted_triggers/zin_noris_rework.txt',
  effects: 'common/scripted_effects/zin_noris_rework.txt',
  onActions: 'common/on_actions/zin_noris_rework.txt',
  categories: 'common/decisions/categories/zin_noris_rework.txt',
  decisions: 'common/decisions/zin_noris_rework.txt',
  events: 'events/zin_noris_rework.txt',
  ideas: 'common/ideas/zin_noris_rework.txt',
  modifiers: 'common/dynamic_modifiers/zin_noris_rework.txt',
  opinions: 'common/opinion_modifiers/zin_noris_rework.txt',
  goals: 'common/factions/goals/zin_noris_rework.txt',
  loc: 'localisation/english/zin_noris_rework_l_english.yml',
  gfx: 'interface/zz_zin_noris_rework.gfx',
};

// The Eighth Well's faction goal: no well of the East or the South Lands stands lidded.
function factionGoals() {
  const id = 'zin_noris_faction_goal_wells_open';
  const text = blk(id, list(`name = ${id}_name`, `description = ${id}_desc`, 'category = medium_term', 'group = FOCUS_FILTER_CONSOLIDATION',
    blk('completed', 'NOT = {\n\tany_state = {\n\t\thas_state_flag = zin_well_lidded\n\t\tOR = {\n\t\t\tzin_is_region_east_lands = yes\n\t\t\tzin_is_region_south_lands = yes\n\t\t}\n\t}\n}'),
    blk('complete_effect', 'add_faction_power_projection = 25\nadd_faction_initiative = 1'), blk('ai_will_do', 'base = 10')));
  return { text, loc: { [`${id}_name`]: 'The Wells Opened', [`${id}_desc`]: 'No well of the East or the South Lands stands lidded.' } };
}

export async function buildNorisRework(staged, { data, countries } = {}) {
  const D = data ?? JSON.parse(await readFile(DATA_FILE, 'utf8'));
  const rows = countries ?? countryTable();
  const byName = new Map(rows.map(c => [c.name, c.tag]));
  const tagOf = name => { const t = byName.get(name); if (!t) throw new Error(`${MOD}: ${name} is not on the roster`); return t; };
  const places = JSON.parse(await readFile(path.join(here, '..', 'data', 'noris_places.json'), 'utf8'));
  const M = norisMech(D, { tagOf, places });
  for (const r of D.gourd.ranges) await assertModifiers(`${MOD} ${r.id}`, r.modifier);
  const loc = new Map(Object.entries(M.loc));
  const sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_nrw_';
  const decs = norisDecisions(D, { tagOf, places, loc, sprites });
  for (const i of M.ideas) { await assertModifiers(`${MOD} ${i.id}`, i.mods); loc.set(i.id, i.name); loc.set(`${i.id}_desc`, i.desc); }
  const modifiers = { ...M.modifiers, ...decs.modifiers };
  for (const [id, m] of Object.entries(modifiers)) {
    await assertModifiers(`${MOD} ${id}`, m.mods);
    loc.set(id, m.name);
    sprites.use(`GFX_modifiers_${id}`, m.art);
  }
  const goals = factionGoals();
  for (const [k, v] of Object.entries(goals.loc)) loc.set(k, v);

  staged.text(FILES.bop, `${hdr(MOD, SPEC, "The Gourd and the Lance (plan section 5.3): the Gourd-Bearers and the riders, in Noris's Gourd category.")}\n${format(M.bop)}\n`);
  staged.text(FILES.triggers, `${hdr(MOD, SPEC, "Triggers of Noris's rework (country scope unless a comment names the state scope).")}\n${format(M.triggers.join('\n'))}\n`);
  staged.text(FILES.effects, `${hdr(MOD, SPEC, "Effects of Noris's rework: the Gourd and the Lance, the Oath of the Wells, the Under-Channels and the tree's helpers. Arguments are the temporary variables zin_arg_<name>.")}\n${format(M.effects.join('\n'))}\n`);
  staged.text(FILES.onActions, `${hdr(MOD, SPEC, "Noris's rework: the monthly tick and the war declared without the gourd.")}\n${format(M.onActions)}\n`);
  staged.text(FILES.categories, `${hdr(MOD, SPEC, "Decision categories of Noris's rework.")}\n${format(decs.categories)}\n`);
  staged.text(FILES.decisions, `${hdr(MOD, SPEC, "Decisions and missions of Noris's rework (plan section 15); each opens with the flag zin_noris_open_<id> its focus sets.")}\n${format(decs.decisions)}\n`);
  staged.text(FILES.events, `${hdr(MOD, SPEC, "Events of Noris's rework: the Gourd's crises, the oath, the treaty and the decisions.")}\n${format(`add_namespace = ${NS}\n\n${[...M.events, ...decs.events].join('\n\n')}`)}\n`);
  staged.text(FILES.ideas, `${hdr(MOD, SPEC, "Spirits of Noris's rework.")}\n${format(blk('ideas', blk('country', M.ideas.map(i => blk(i.id, list(`picture = zin_${i.picture}`, 'allowed = { always = no }', 'removal_cost = -1', blk('modifier', Object.entries(i.mods).map(([k, v]) => `${k} = ${num(v)}`).join('\n'))))).join('\n'))))}\n`);
  staged.text(FILES.modifiers, `${hdr(MOD, SPEC, "State modifiers of Noris's rework: the wells, Thirst, the guarded channels, the cisterns and the march wells.")}\n${format(Object.entries(modifiers).map(([id, m]) => blk(id, list(`icon = GFX_modifiers_${id}`, ...Object.entries(m.mods).map(([k, v]) => `${k} = ${num(v)}`)))).join('\n'))}\n`);
  staged.text(FILES.opinions, `${hdr(MOD, SPEC, "Opinion modifiers of Noris's rework.")}\n${format(blk('opinion_modifiers', Object.entries(M.opinions).map(([id, o]) => blk(id, list(`value = ${o.value}`, `decay = ${num(o.decay)}`))).join('\n')))}\n`);
  staged.text(FILES.goals, `${hdr(MOD, SPEC, "The Eighth Well's faction goal (ROOT is the faction leader).")}\n${format(goals.text)}\n`);
  staged.text(FILES.gfx, sprites.text(hdr(MOD, SPEC, "Sprites of Noris's rework (the icon catalog's pictures).")));
  staged.add(FILES.loc, yml(Object.fromEntries(loc)));
  return { files: Object.values(FILES), loc: loc.size, decisions: decs.ids };
}
