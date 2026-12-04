// Mirolon's tree rework (docs/plans/mirolon_rework/plan.md, approved by the lead under owner answer 286 on 28 November 2026). The mechanics
// the reworked tree drives, written beside the Volgan mechanic (lib/mp_volgan_*.mjs): the Long Fire, the Warden's Council, the Watch-Year,
// the Herons, and the decisions, missions and operations of plan section 15. Tuning is in tools/content/data/mirolon_rework.json.
//   const out = await buildMirolonRework(staged)      build.mjs, after the Volgan mechanic (whose helpers and decisions it extends)
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertModifiers, yml } from '../lib/core.mjs';
import { hdr, blk, list, num, format, Sprites, loadCatalogKeys } from '../lib/mech_court_lib.mjs';
import { countryTable } from '../lib/roster.mjs';
import { mirolonMech } from '../lib/mirolon_rework_mech.mjs';
import { mirolonDecisions } from '../lib/mirolon_rework_decisions.mjs';

const MOD = 'mirolon_rework';
const SPEC = 'docs/plans/mirolon_rework/plan.md';
const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_FILE = path.join(here, '..', 'data', 'mirolon_rework.json');
export const FILES = {
  bop: 'common/bop/zin_warden_council.txt',
  triggers: 'common/scripted_triggers/zin_mirolon_rework.txt',
  effects: 'common/scripted_effects/zin_mirolon_rework.txt',
  onActions: 'common/on_actions/zin_mirolon_rework.txt',
  categories: 'common/decisions/categories/zin_mirolon_rework.txt',
  decisions: 'common/decisions/zin_mirolon_rework.txt',
  events: 'events/zin_mirolon_rework.txt',
  operations: 'common/operations/zin_mirolon_rework.txt',
  ideas: 'common/ideas/zin_mirolon_rework.txt',
  modifiers: 'common/dynamic_modifiers/zin_mirolon_rework.txt',
  opinions: 'common/opinion_modifiers/zin_mirolon_rework.txt',
  loc: 'localisation/english/zin_mirolon_rework_l_english.yml',
  gfx: 'interface/zz_zin_mirolon_rework.gfx',
};

export async function buildMirolonRework(staged, { data, countries } = {}) {
  const D = data ?? JSON.parse(await readFile(DATA_FILE, 'utf8'));
  const rows = countries ?? countryTable();
  const byName = new Map(rows.map(c => [c.name, c.tag]));
  const tagOf = name => { const t = byName.get(name); if (!t) throw new Error(`${MOD}: ${name} is not on the roster`); return t; };
  const places = JSON.parse(await readFile(path.join(here, '..', 'data', 'mirolon_places.json'), 'utf8'));
  const M = mirolonMech(D, { tagOf, places });
  for (const r of D.council.ranges) await assertModifiers(`${MOD} ${r.id}`, r.modifier);
  const loc = new Map(Object.entries(M.loc));
  const sprites = new Sprites(await loadCatalogKeys());
  sprites.decisionPrefix = 'zin_mrw_';
  const decs = mirolonDecisions(D, { tagOf, places, loc, sprites, fireEv: M.fireEv });
  // Ideas: the Watch-Year's three levels and the Petrel guides; the plot's state modifier; the opinion modifiers.
  const ideas = [...M.ideas, { id: 'zin_mirolon_petrel_guides', picture: 'sea_charts', mods: { naval_speed_factor: 0.1, navy_org_factor: 0.05 } }];
  for (const i of ideas) await assertModifiers(`${MOD} ${i.id}`, i.mods);
  loc.set('zin_mirolon_petrel_guides', 'The Petrel Guides'); loc.set('zin_mirolon_petrel_guides_desc', 'Gialven\'s wayfinders sail with our fleet through the storm belt.');
  const plotMods = { local_manpower: -0.1, state_production_speed_buildings_factor: -0.1 };
  await assertModifiers(`${MOD} zin_volgan_plot_modifier`, plotMods);
  sprites.use('GFX_modifiers_zin_volgan_plot_modifier', 'mask_veiled');
  const opinions = { ...M.opinions, zin_mirolon_opinion_envoy: { value: D.decisions.send_envoy.opinion, decay: 0.5 } };
  loc.set('zin_mirolon_opinion_envoy', 'An Envoy of the Watch');
  // The pass companies: two pass-warden divisions in the pass states.
  const raise = blk('zin_mirolon_raise_pass_companies', list('# Raise the Pass Companies: two pass-warden divisions (the template is made on first use).',
    blk('if', list(blk('limit', 'NOT = { has_template = "Pass Wardens" }'), blk('division_template', list('name = "Pass Wardens"', 'division_names_group = ZIN_HOSTS_LAKE_AENORAN', blk('regiments', 'zin_men_hill_companies = { x = 0 y = 0 }\nzin_men_hill_companies = { x = 0 y = 1 }\nzin_men_archers = { x = 1 y = 0 }'))))),
    'capital_scope = {\n\tcreate_unit = {\n\t\tdivision = "name = \\"Pass Wardens\\" division_template = \\"Pass Wardens\\" start_experience_factor = 0.3 start_equipment_factor = 1"\n\t\towner = ROOT\n\t\tcount = 2\n\t}\n}'));
  staged.text(FILES.bop, `${hdr(MOD, SPEC, "The Warden's Council (plan section 5.2): the lake towns and the pass-lords, in Mirolon's council category.")}\n${format(M.bop)}\n`);
  staged.text(FILES.triggers, `${hdr(MOD, SPEC, "Triggers of Mirolon's rework (country scope).")}\n${format(M.triggers.join('\n'))}\n`);
  staged.text(FILES.effects, `${hdr(MOD, SPEC, "Effects of Mirolon's rework: the Long Fire, the Warden's Council, the Watch-Year, the Herons and the tree's helpers. Arguments are the temporary variables zin_arg_<name>.")}\n${format([...M.effects, raise].join('\n'))}\n`);
  staged.text(FILES.onActions, `${hdr(MOD, SPEC, "Mirolon's rework: Belief at the start, the monthly tick, and the bridges that fall when a pass is lost.")}\n${format(M.onActions)}\n`);
  staged.text(FILES.categories, `${hdr(MOD, SPEC, "Decision categories of Mirolon's rework.")}\n${format(decs.categories)}\n`);
  staged.text(FILES.decisions, `${hdr(MOD, SPEC, "Decisions and missions of Mirolon's rework (plan section 15); each opens with the flag zin_mirolon_open_<id> its focus sets.")}\n${format(decs.decisions)}\n`);
  staged.text(FILES.events, `${hdr(MOD, SPEC, "Events of Mirolon's rework: the Long Fire and the decisions.")}\n${format(`add_namespace = ${'zin_mirolon_rework'}\n\n${[...M.events, ...decs.events].join('\n\n')}`)}\n`);
  staged.text(FILES.operations, `${hdr(MOD, SPEC, "The Herons' operations (plan section 15.6) on the Dominion; the realm phases of zin_operation_phases.txt.")}\n${format(decs.operations)}\n`);
  staged.text(FILES.ideas, `${hdr(MOD, SPEC, "Spirits of Mirolon's rework: the Watch-Year's levels and the Petrel guides.")}\n${format(blk('ideas', blk('country', ideas.map(i => blk(i.id, list(`picture = zin_${i.picture}`, 'allowed = { always = no }', 'removal_cost = -1', blk('modifier', Object.entries(i.mods).map(([k, v]) => `${k} = ${num(v)}`).join('\n'))))).join('\n'))))}\n`);
  staged.text(FILES.modifiers, `${hdr(MOD, SPEC, "The plot of Nafeher's friends in a state of Mirolon.")}\n${format(blk('zin_volgan_plot_modifier', list('icon = GFX_modifiers_zin_volgan_plot_modifier', ...Object.entries(plotMods).map(([k, v]) => `${k} = ${num(v)}`))))}\n`);
  staged.text(FILES.opinions, `${hdr(MOD, SPEC, "Opinion modifiers of Mirolon's rework.")}\n${format(blk('opinion_modifiers', Object.entries(opinions).map(([id, o]) => blk(id, list(`value = ${o.value}`, `decay = ${num(o.decay)}`))).join('\n')))}\n`);
  staged.text(FILES.gfx, sprites.text(hdr(MOD, SPEC, "Sprites of Mirolon's rework (the icon catalog's pictures).")));
  staged.add(FILES.loc, yml(Object.fromEntries(loc)));
  return { files: Object.values(FILES), loc: loc.size, decisions: decs.ids };
}
