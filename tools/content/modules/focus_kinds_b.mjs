// Shared focus trees of the creature kinds, lane W4b (docs/plans/owner_review_20261105/creature_realms.md, "Kinds"; spec
// docs/specs/05_focus_trees/shared/kinds_b.md): Gwyrrith, Streimai, Ulazek, Meqqar, Venkir, Iselwen, Nuurlen, Baazir, Nurioth,
// Suunaq, Zhavesh and Hoolshiin. One tree per kind, `shared_<kind>`, naming `kinds: [<kind>]`: it loads for every realm whose roster
// people is that kind, whether the realm is still in roster.json `additions` or already in `realms`.
//
// The realms of these kinds sit in `additions` until their whole package exists, so the trees live in their own folder,
// docs/design/focus_kinds_b/, and this module compiles them with the focus compiler's own analysis and writer (`analyseTrees`,
// `compileTree`) against the roster plus the additions. When a realm moves to `realms` nothing here changes; when every realm of a
// kind has moved, `git mv` its tree file into docs/design/focus/ and drop it from this folder.
//
// The focus compiler writes no decisions, so the decisions that a tree's unlock flags open are data: one file per kind,
// data/decisions_kinds_b/<kind>.json (a group: tree, category, decisions), compiled here to common/decisions/categories/zin_kinds_b.txt,
// common/decisions/zin_kinds_b.txt and localisation zin_decisions_kinds_b. Decision ids are zin_kind_<kind>_<name>.
//
// The art lane's subject list for the trees' focus plates (focus_art_subjects format, one entry per focus) is data too:
// data/focus_art_subjects_kinds_b/<kind>.json; `kindsBSubjects()` merges them.
//
//   const out = await buildFocusKindsB(staged, { countries });     // build.mjs, right after buildFocusTrees
//   node tools/content/modules/focus_kinds_b.mjs check [kind ...]  // analyse, decisions and text scan of the trees; writes nothing
import { readFile, readdir } from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Staged } from '../lib/core.mjs';
import { ZIN } from '../lib/paths.mjs';
import { countryTable, LEGACY_SCAN, ROSTER_FILE } from '../lib/roster.mjs';
import { readTreeFiles } from '../lib/focus_model.mjs';
import { analyseTrees, compileTree } from './focus_compiler.mjs';
import { assertClean, gateWarnings, isCp1252 } from '../checks/focus_checks.mjs';
import { loadRuleSet, compileBanned, findBanned } from '../lib/banned.mjs';
import { displayText } from '../lib/loc_parse.mjs';
import { loadGlossary } from '../lib/text_engine.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const KINDS_B_DIR = `${ZIN}/docs/design/focus_kinds_b`;
export const DECISIONS_DIR = path.join(here, '../data/decisions_kinds_b');
export const SUBJECTS_DIR = path.join(here, '../data/focus_art_subjects_kinds_b');
export const KINDS_B = ['gwyrrith', 'streimai', 'ulazek', 'meqqar', 'venkir', 'iselwen', 'nuurlen', 'baazir', 'nurioth', 'suunaq', 'zhavesh', 'hoolshiin'];
export const treeIdOf = kind => `shared_${kind}`;

// The country table of the roster plus every realm of roster.json `additions` that the table does not hold yet, in the shape the
// focus compiler reads (name, tag, key, scan, region, people).
export function countryRows(base = countryTable(), roster = JSON.parse(readFileSync(ROSTER_FILE, 'utf8'))) {
  const have = new Set(base.map(c => c.tag));
  const extra = (roster.additions ?? []).filter(a => !have.has(a.tag)).map(a => ({
    tag: a.tag, key: a.key, name: a.name, region: a.region, scan: LEGACY_SCAN[a.region] ?? null, people: a.people, kind: a.kind, overlordKey: a.overlord ?? null,
  }));
  return [...base, ...extra];
}

// ------------------------------------------------------------------------------------------------ decisions
// A decision or category icon is the idea sprite of a catalog icon key (GFX_idea_zin_<key>), as every other decision of the mod does.
const iconKey = v => /^GFX_idea_zin_([a-z0-9_]+)$/.exec(v ?? '')?.[1];
function balanced(fragment) {
  let depth = 0, quoted = false;
  for (const line of String(fragment).split('\n')) {
    for (const ch of line) {
      if (ch === '"') quoted = !quoted;
      else if (!quoted && ch === '#') break;
      else if (!quoted && ch === '{') depth++;
      else if (!quoted && ch === '}') { depth--; if (depth < 0) return false; }
    }
  }
  return depth === 0 && !quoted;
}
const block = (head, lines) => [`${head} = {`, ...lines.map(l => `\t${l}`), '}'];
const indent = f => String(f).replace(/\r\n?/g, '\n').split('\n').map(l => l.replace(/\s+$/, ''));
const frag = (head, list) => block(head, list.flatMap(indent));

export async function loadDecisionGroups(dir = DECISIONS_DIR) {
  if (!existsSync(dir)) return { schema: 1, groups: [] };
  const names = (await readdir(dir)).filter(n => n.endsWith('.json')).sort(), groups = [];
  for (const n of names) groups.push(JSON.parse(await readFile(path.join(dir, n), 'utf8')));
  return { schema: 1, groups };
}

// Problems of the decision data as { code, message }; nothing is written. `trees` is the Map of effective trees (tree id -> tree).
export function validateDecisions(data, { countries, trees, catalog }) {
  const icons = catalog?.icons;
  const out = [], add = (code, message) => out.push({ code, message }), ids = new Set(), names = new Set(countries.map(c => c.name));
  if (!data || data.schema !== 1 || !Array.isArray(data.groups)) { add('schema', 'the data needs schema 1 and a groups list'); return out; }
  const text = (w, v) => { if (typeof v !== 'string' || !v.trim()) add('text_empty', `${w} is empty`); else if (!isCp1252(v)) add('text_charset', `${w} holds a character outside Windows-1252`); };
  const frags = (w, list, required) => {
    if (list === undefined) { if (required) add('fragment_missing', `${w} is required`); return; }
    if (!Array.isArray(list) || !list.length || list.some(f => typeof f !== 'string' || !f.trim())) return add('fragment_shape', `${w} must be a non-empty list of script fragments`);
    for (const f of list) if (!balanced(f)) add('fragment_braces', `${w} has unbalanced braces: ${JSON.stringify(f.slice(0, 60))}`);
  };
  for (const [gi, g] of data.groups.entries()) {
    const gw = `groups[${gi}]`, kind = String(g.tree ?? '').replace(/^shared_/, '');
    const idRe = new RegExp(`^zin_kind_${kind}_[a-z0-9_]+$`);
    if (!KINDS_B.includes(kind)) add('tree_unknown', `${gw}.tree ${JSON.stringify(g.tree)} is not a tree of lane W4b`);
    else if (!trees.has(g.tree)) add('tree_missing', `${gw}.tree ${g.tree} has decisions but no tree file`);
    else if (!(g.countries ?? [...trees.get(g.tree).countries]).every(n => names.has(n))) add('country_unknown', `${gw}: a country is not in the roster`);
    const cat = g.category;
    if (!idRe.test(cat?.id ?? '')) add('id_shape', `${gw}.category.id must start with zin_kind_${kind}_`);
    else { if (ids.has(cat.id)) add('id_duplicate', `${cat.id} is used twice`); ids.add(cat.id); }
    if (!iconKey(cat?.icon) || (icons && !icons.has(iconKey(cat.icon)))) add('icon_shape', `${gw} category icon must be GFX_idea_zin_<icon catalog key>`);
    text(`${gw} category name`, cat?.name); text(`${gw} category desc`, cat?.desc);
    frags(`${gw} category visible`, cat?.visible);
    // `loc`: further localisation keys of the group (the texts of custom_effect_tooltip and custom_trigger_tooltip), keyed like the ids.
    for (const [k, v] of Object.entries(g.loc ?? {})) { if (!idRe.test(k)) add('id_shape', `${gw}.loc key ${k} must start with zin_kind_${kind}_`); text(`${gw}.loc ${k}`, v); }
    if (!Array.isArray(g.decisions) || !g.decisions.length) add('decisions_missing', `${gw} has no decisions`);
    for (const d of g.decisions ?? []) {
      const w = `${gw} decision ${d.id}`;
      if (!idRe.test(d.id ?? '')) { add('id_shape', `${w}: the id must start with zin_kind_${kind}_`); continue; }
      if (ids.has(d.id)) add('id_duplicate', `${w}: the id is used twice`);
      ids.add(d.id);
      if (!iconKey(d.icon) || (icons && !icons.has(iconKey(d.icon)))) add('icon_shape', `${w}: icon must be GFX_idea_zin_<icon catalog key>`);
      text(`${w}.name`, d.name); text(`${w}.desc`, d.desc);
      if (!Number.isInteger(d.cost) || d.cost < 0) add('cost', `${w}: cost must be a whole number from 0`);
      frags(`${w}.complete_effect`, d.complete_effect, true); frags(`${w}.ai_will_do`, d.ai_will_do, true);
      for (const k of ['available', 'visible', 'cancel_trigger']) frags(`${w}.${k}`, d[k]);
      if (d.days_remove !== undefined && !Number.isInteger(d.days_remove)) add('days', `${w}: days_remove must be a whole number`);
    }
  }
  return out;
}

export function decisionFiles(data, countries, trees) {
  const tags = new Map(countries.map(c => [c.name, c.tag])), loc = {}, files = new Map();
  const head = '# Generated by the ZIN content builder (modules/focus_kinds_b.mjs) from data/decisions_kinds_b/. Do not edit.';
  const cats = [], decs = [];
  for (const g of data.groups) {
    const kind = g.tree.replace(/^shared_/, '');
    const own = [...new Set(countries.filter(c => c.people === kind).map(c => c.tag))].sort();
    const tagList = g.countries ? g.countries.map(n => tags.get(n)).sort() : own;
    const allowed = tagList.length === 1 ? [`original_tag = ${tagList[0]}`] : block('OR', tagList.map(t => `original_tag = ${t}`));
    const c = g.category;
    loc[c.id] = c.name; loc[`${c.id}_desc`] = c.desc;
    Object.assign(loc, g.loc ?? {});
    cats.push(block(c.id, [...block('allowed', allowed), ...(c.visible ? frag('visible', c.visible) : []), `icon = ${c.icon}`, `priority = ${c.priority ?? 1}`, 'visible_when_empty = yes']));
    const inner = g.decisions.map(d => {
      loc[d.id] = d.name; loc[`${d.id}_desc`] = d.desc;
      const L = [`icon = ${d.icon}`];
      if (d.visible) L.push(...frag('visible', d.visible));
      if (d.available) L.push(...frag('available', d.available));
      if (d.cancel_trigger) L.push(...frag('cancel_trigger', d.cancel_trigger));
      if (d.days_remove !== undefined) L.push(`days_remove = ${d.days_remove}`);
      L.push(`cost = ${d.cost}`, ...frag('complete_effect', d.complete_effect), ...frag('ai_will_do', d.ai_will_do));
      return block(d.id, L);
    });
    decs.push(block(c.id, inner.flat()));
  }
  files.set('common/decisions/categories/zin_kinds_b.txt', [head, ...cats.flat(), ''].join('\n'));
  files.set('common/decisions/zin_kinds_b.txt', [head, ...decs.flat(), ''].join('\n'));
  return { files, loc };
}

// ------------------------------------------------------------------------------------------------ art subjects
// The subject list of the trees' focus plates in the art lane's format (data/focus_art_subjects.json): key `<tree>__<focus>`.
export function kindsBSubjects(dir = SUBJECTS_DIR) {
  if (!existsSync(dir)) return { format: 1, tree: '', subjects: [] };
  const subjects = readdirSync(dir).filter(n => n.endsWith('.json')).sort().flatMap(n => JSON.parse(readFileSync(path.join(dir, n), 'utf8')).subjects);
  return { format: 1, tree: KINDS_B.map(treeIdOf).join(', '), subjects };
}
// Problems of the subject lists against the trees: one subject per focus, none for an unknown focus.
export function checkSubjects(trees, subjects = kindsBSubjects().subjects) {
  const out = [], have = new Map(subjects.map(s => [s.key, s]));
  for (const [id, tree] of trees) {
    for (const f of tree.focuses) {
      const key = `${id}__${f.key}`;
      if (!have.has(key)) out.push({ code: 'subject_missing', message: `subject_missing: ${id}: focus ${f.key} has no art subject (${key})` });
      else if (typeof have.get(key).subject !== 'string' || have.get(key).subject.trim().length < 20) out.push({ code: 'subject_short', message: `subject_short: ${key}: the subject must describe a picture in one sentence` });
    }
    const keys = new Set(tree.focuses.map(f => `${id}__${f.key}`));
    for (const s of subjects) if (s.key.startsWith(`${id}__`) && !keys.has(s.key)) out.push({ code: 'subject_extra', message: `subject_extra: ${s.key} names no focus of ${id}` });
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ text scan
// Banned words (data/banned_words.json) over every text the trees and decisions write; returns problems.
export async function scanBanned(loc, { severities = ['error'] } = {}) {
  const compiled = compileBanned(await loadRuleSet({ glossary: await loadGlossary() }));
  const out = [];
  for (const [key, value] of Object.entries(loc)) {
    for (const h of findBanned(displayText(value), compiled)) if (severities.includes(h.severity)) out.push({ code: `banned_${h.severity}`, message: `banned_${h.severity}: ${key}: "${h.word}" (${h.id}) in ${String(value).slice(0, 90)}` });
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ build
// opts: dir (the tree folder), countries (the rows; default countryRows()), decisions (the data object; default the data folder),
// subjects (the subject list; default the data folder), warn, plus any option of analyseTrees (registry, catalog, game ...).
export async function analyseKindsB(staged, opts = {}) {
  const entries = (await readTreeFiles(opts.dir ?? KINDS_B_DIR)).filter(e => !opts.only || opts.only.includes(e.name.replace(/^shared_/, '')));
  const rows = opts.countries ?? countryRows();
  if (!entries.length) return { empty: true, rows, entries };
  const a = await analyseTrees(entries, staged, { expected: [], ...opts, countries: rows });
  const decisions = opts.decisions ?? await loadDecisionGroups();
  decisions.groups = decisions.groups.filter(g => a.trees.has(g.tree) || !opts.only);
  const dp = validateDecisions(decisions, { countries: rows, trees: a.trees, catalog: a.ctx.catalog }).map(p => ({ code: p.code, tree: null, message: `${p.code}: ${p.message}` }));
  const sp = checkSubjects(a.trees, (opts.subjects ?? kindsBSubjects()).subjects).map(p => ({ code: p.code, tree: null, message: p.message }));
  return { empty: false, rows, a, decisions, problems: [...a.problems, ...dp, ...sp] };
}

export async function buildFocusKindsB(staged, opts = {}) {
  const warn = opts.warn ?? (m => process.stderr.write(`focus kinds b: ${m}\n`));
  const r = await analyseKindsB(staged, opts);
  if (r.empty) return { trees: 0, focuses: 0, spirits: 0, events: 0, decisions: 0, files: 0 };
  const { a, rows, decisions } = r;
  // The layout refresh file belongs to the main compiler; a tree of this lane reads no refreshed condition, so its refresh problem is none.
  assertClean(r.problems, 'The kind focus trees (lane W4b) have problems');
  const total = { trees: a.list.length, focuses: 0, spirits: 0, events: 0, decisions: 0, files: 0 };
  const loc = {};
  for (const tree of a.list) {
    for (const w of gateWarnings(tree, a.ctx)) warn(w);
    const out = compileTree(tree, a.ctx);
    for (const [rel, body] of out.files) { staged.text(rel, body); total.files++; }
    staged.loc(`zin_focus_${tree.id}`, out.loc); total.files++;
    Object.assign(loc, out.loc);
    total.focuses += out.stats.focuses; total.spirits += out.stats.spirits; total.events += out.stats.events;
  }
  if (decisions.groups.length) {
    const d = decisionFiles(decisions, rows, a.trees);
    for (const [rel, body] of d.files) { staged.text(rel, body); total.files++; }
    staged.loc('zin_decisions_kinds_b', d.loc); total.files++;
    Object.assign(loc, d.loc);
    total.decisions = decisions.groups.reduce((n, g) => n + g.decisions.length, 0);
  }
  const banned = await scanBanned(loc);
  if (banned.length) throw new Error(`The kind focus trees (lane W4b) use banned words:\n${banned.map(b => b.message).join('\n')}`);
  return total;
}

// ------------------------------------------------------------------------------------------------ CLI
// The mod's compiled script files stand in for the "staged" names of other modules, so the compiler's reference checks see them.
export function modScripts() {
  const base = new Staged();
  const walk = rel => {
    const dir = path.join(ZIN, rel);
    let names; try { names = readdirSync(dir); } catch { return; }
    for (const n of names) {
      const r = `${rel}/${n}`, full = path.join(ZIN, r);
      if (statSync(full).isDirectory()) walk(r);
      else if (n.endsWith('.txt')) base.files.set(r, readFileSync(full));
    }
  };
  for (const d of ['common/scripted_effects', 'common/scripted_triggers', 'common/ideas', 'common/decisions', 'common/opinion_modifiers', 'common/factions', 'events']) walk(d);
  // Our own compiled files, if an earlier apply left them, would collide with the names the trees write.
  for (const rel of [...base.files.keys()]) if (/zin_(shared_(gwyrrith|streimai|ulazek|meqqar|venkir|iselwen|nuurlen|baazir|nurioth|suunaq|zhavesh|hoolshiin)|focus_shared_(gwyrrith|streimai|ulazek|meqqar|venkir|iselwen|nuurlen|baazir|nurioth|suunaq|zhavesh|hoolshiin)|kinds_b)/.test(rel)) base.files.delete(rel);
  return base;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv[2] === 'check') {
  const only = process.argv.slice(3).filter(Boolean);
  const staged = modScripts();
  const r = await analyseKindsB(staged, { only: only.length ? only : undefined });
  if (r.empty) { console.log('no tree files'); process.exit(0); }
  const loc = {};
  const probs = [...r.problems];
  if (!probs.length) {
    for (const tree of r.a.list) Object.assign(loc, compileTree(tree, r.a.ctx).loc);
    if (r.decisions.groups.length) Object.assign(loc, decisionFiles(r.decisions, r.rows, r.a.trees).loc);
    probs.push(...await scanBanned(loc, { severities: ['error', 'review'] }));
  }
  for (const t of r.a.list) console.log(`${t.id}: ${t.focuses.length} focuses, ${Object.keys(t.spirits ?? {}).length} spirits, ${Object.keys(t.events ?? {}).length} events, ${(t.ai_strategies ?? []).length} ai strategies, realms ${[...new Set(r.rows.filter(c => c.people === t.id.replace(/^shared_/, '')).map(c => c.name))].length}`);
  if (probs.length) { console.log(`${probs.length} problem(s):\n${probs.map(p => p.message).join('\n')}`); process.exit(1); }
  console.log('clean');
}
