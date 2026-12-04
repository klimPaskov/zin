// The game content of the roster additions (wave W5, docs/zin_additions_content.md): what a row of roster.json `additions` still lacks to be
// a realm of the country package. Two files hold it:
//   data/additions_content.json          the design per kind (text, political form, people per state, order-of-battle character, start research
//                                        extras) and the adjustments of each behaviour code
//   data/world/additions_content.json    the result for every row, written by tools/migrations/additions_content.mjs: the political form, the
//                                        people, the government note, the focus tree, the seat's name, the start setup and the army character
// The roster loader (lib/roster.mjs) fills the gaps of a row from the second file, so moving a row from `additions` to `realms` needs no more
// than the move. This module reads only files, never the roster, so the loader can import it.
//
//   loadDesign(), loadRealmContent()                  the two files (cached; `resetAdditionsContent()` forgets them)
//   checkDesign(design, behaviour)                    problems of the design against data/behaviour.json
//   composeContent(row, { design, behaviour, cultures, focusTrees })   one row's content, pure (the migration writes it; the tests compare)
//   mergeContent(row, content)                        the row with the content's gaps filled
//   KNOWN_GROUPS, LAND_DOCTRINES                      what the design may name
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { kindKeyOf, baseCodeOf } from './behaviour_code.mjs';
import { rng } from './core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const DESIGN_FILE = path.join(here, '../data/additions_content.json');
export const REALM_FILE = path.join(here, '../data/world/additions_content.json');
export const BEHAVIOUR_FILE = path.join(here, '../data/behaviour.json');
const readJson = f => JSON.parse(readFileSync(f, 'utf8'));

// The template groups of data/forces_templates.json cultureCharacter.mult, the land doctrines of docs/design/technology/start_packages.json.
export const KNOWN_GROUPS = ['riders', 'knights', 'siege', 'sea', 'rangers', 'hill', 'heavy', 'camel', 'elephant'];
export const LAND_DOCTRINES = ['zin_gd_shield_wall', 'zin_gd_horse_and_lance', 'zin_gd_warband', 'zin_gd_great_muster', 'zin_gd_old_ways', 'zin_gd_sun_guard', 'zin_gd_strength_of_the_wild', 'zin_gd_nether_fury', 'zin_gd_grave_muster', 'zin_gd_deathless_tide'];
export const FORMS = ['kingdom', 'council', 'order', 'wardenship', 'clan', 'hold', 'moot', 'league', 'household', 'commune', 'confederation', 'house', 'fellowship', 'lordship', 'march', 'dominion', 'theocracy'];
// A realm of a row with no kind (the realms of men and elves of the drawn regions) is read through this design entry.
export const MEN_KIND = 'men';

let cache = null;
export function resetAdditionsContent() { cache = null; }
export function loadDesign() { return (cache ??= { design: readJson(DESIGN_FILE), realms: null }).design; }
export function loadRealmContent() {
  loadDesign();
  if (!cache.realms) cache.realms = new Map(existsSync(REALM_FILE) ? readJson(REALM_FILE).realms.map(r => [r.key, r]) : []);
  return cache.realms;
}

export function checkDesign(design, B) {
  const problems = [];
  const need = (c, m) => { if (!c) problems.push(m); };
  for (const k of Object.keys(B.kinds)) need(design.kinds[k], `kind ${k} of data/behaviour.json has no entry in data/additions_content.json`);
  for (const k of Object.keys(design.kinds)) need(k === MEN_KIND || B.kinds[k], `design kind ${k} is not a kind of data/behaviour.json`);
  for (const c of ['H', 'R', 'T', 'V', 'X']) need(design.codes[c], `code ${c} has no adjustment`);
  for (const [k, d] of Object.entries(design.kinds)) {
    const w = `kind ${k}`;
    need(k === MEN_KIND || (typeof d.desc === 'string' && d.desc.length >= 40 && d.desc.length <= 200), `${w}: desc must be a sentence of 40 to 200 characters`);
    need(FORMS.includes(d.form), `${w}: form ${d.form} is not one of ${FORMS.join(', ')}`);
    need(Number.isInteger(d.pop) && d.pop >= 1000 && d.pop <= 200000, `${w}: pop must be a whole number of people per state between 1,000 and 200,000`);
    const a = d.army ?? {};
    need(a.martial >= 0.3 && a.martial <= 1.5, `${w}: army.martial must be 0.3 to 1.5`);
    for (const [g, v] of Object.entries(a.mult ?? {})) need(KNOWN_GROUPS.includes(g) && v >= 0 && v <= 5, `${w}: army.mult.${g} is not a template group with a weight of 0 to 5`);
    need(a.sea === undefined || (a.sea >= 0 && a.sea <= 3), `${w}: army.sea must be 0 to 3`);
    need(a.share === undefined || (a.share > 0 && a.share <= 0.3), `${w}: army.share must be above 0 and at most 0.3`);
    if (d.start?.land) need(LAND_DOCTRINES.includes(d.start.land), `${w}: start.land ${d.start.land} is not a land doctrine`);
  }
  for (const [c, a] of Object.entries(design.codes)) {
    need(Math.abs(a.war) <= 0.2 && Math.abs(a.stability) <= 0.2 && Math.abs(a.garrison) <= 0.3 && Math.abs(a.xp) <= 0.2, `code ${c}: adjustments out of range`);
  }
  return problems;
}

// The adjective of a realm's name, in the manner of the roster's own (Aenoran, Mirolonese, Herezi, Dolparish): the first word of the name without
// "The" or a possessive, a suffix chosen by its last letter and a seeded draw, and never an adjective another realm already has.
export function adjectiveOf(name, taken, seed) {
  const base = name.replace(/^The /, '').split(/[- ]/)[0].replace(/'s$/, '');
  const last = base.slice(-1).toLowerCase(), stem = base.slice(0, -1);
  const options = last === 'a' ? [`${base}n`, `${base}ni`]
    : last === 'o' ? [`${stem}an`, `${stem}ese`]
    : last === 'e' ? [`${base}an`, `${base}ish`]
    : last === 'i' ? [`${base}an`, `${base}te`]
    : 'uy'.includes(last) ? [`${base}an`, `${base}ish`]
    : last === 'n' ? [`${base}ese`, `${base}ian`, `${base}ish`]
    : last === 'h' ? [`${base}i`, `${base}ian`]
    : [`${base}ian`, `${base}ish`, `${base}i`, `${base}ese`];
  const start = Math.floor(rng(`additions-adjective:${seed}`)() * options.length);
  for (let i = 0; i < options.length; i++) { const o = options[(start + i) % options.length]; if (!taken.has(o.toLowerCase())) return o; }
  const fallback = `${base}ic`;
  if (taken.has(fallback.toLowerCase())) throw new Error(`no adjective is free for ${name}`);
  return fallback;
}

const r2 = v => Math.round(v * 100) / 100;
// One row's content. `cultures` is data/world/cultures.json `cultures` (the government text), `focusTrees` maps a people id to the id of the kind tree that serves it.
export function composeContent(row, { design, behaviour: B, cultures, focusTrees }) {
  const kind = kindKeyOf(row, B) ?? MEN_KIND, d = design.kinds[kind];
  if (!d) throw new Error(`additions content: ${row.key} has the kind ${kind}, which the design does not know`);
  const code = baseCodeOf(row, B), adj = design.codes[code] ?? { war: 0, stability: 0, garrison: 0, xp: 0 };
  const own = design.byKey?.[row.key] ?? {};
  const states = row.weight?.targetStates ?? 1;
  const pop = own.pop ?? d.pop;
  const a = d.army;
  const army = { martial: a.martial };
  if (a.mult) army.mult = { ...a.mult };
  army.sea = a.sea ?? 1;
  army.garrison = r2((a.garrison ?? 0) + adj.garrison);
  army.xp = r2((a.xp ?? 0) + adj.xp);
  if (a.share !== undefined) army.share = a.share;
  const start = { slots: design.defaults.slots, stability: r2(design.defaults.stability + adj.stability), war: r2(design.defaults.war + adj.war), extras: [...(d.start?.extras ?? [])] };
  if (d.start?.land) start.land = d.start.land;
  const tree = design.focusTreeByKey?.[row.key] ?? focusTrees?.[row.people] ?? null;
  return {
    key: row.key, tag: row.tag, kind, code,
    peoples: { [row.people]: 1 },
    politicalForm: own.form ?? d.form,
    population: Math.round(states * pop / 100) * 100,
    governmentNote: cultures?.[row.culture]?.government ?? null,
    focusTier: 'shared', focusTree: tree, mechanics: [],
    extent: `${row.subRegion} (${states} ${states === 1 ? 'state' : 'states'}).`,
    start, army,
  };
}

// The row with the gaps filled: a field the row has wins; the seat's name and reason come from the content when the row's capital has none.
export function mergeContent(row, content) {
  if (!content) return row;
  const out = { ...row };
  for (const f of ['adjective', 'peoples', 'politicalForm', 'population', 'governmentNote', 'focusTier', 'focusTree', 'mechanics', 'extent']) if (out[f] === undefined || out[f] === null) out[f] = content[f];
  if (!row.capital?.name && content.capital?.name) out.capital = { ...row.capital, name: content.capital.name, why: row.capital?.why ?? content.capital.why };
  return out;
}
