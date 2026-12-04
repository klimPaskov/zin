// Decisions and art subjects of the shared focus trees of the creature kinds, lane W4a (docs/design/stage2/focus_kinds_a.md): Kuthar,
// Nyelith, Taxum, Chalgwyn, Troll Lands, the yeti clans, Giant Holds, Warrens, Orc Warbands, Lone Powers and the Arcanists. The trees
// themselves (docs/design/focus/shared_<kind>.json, naming `kinds`) are compiled by the focus compiler like every other tree; the
// compiler writes no decisions, so the decisions that a tree's unlock flags open are data here: one file per tree,
// data/decisions_kinds_a/<tree id minus shared_>.json (a group: tree, category, loc, decisions), compiled to
// common/decisions/categories/zin_kinds_a.txt, common/decisions/zin_kinds_a.txt and localisation zin_decisions_kinds_a.
// Decision ids are zin_kind_<kind>_<name>, where <kind> is the tree id without `shared_`.
//
// The art lane's subject list for the trees' focus plates (the format of data/focus_art_subjects.json) is data too:
// data/focus_art_subjects_kinds_a/<kind>.json; `kindsASubjects()` merges them.
//
//   const out = await buildFocusKindsA(staged);                      // build.mjs, right after buildFocusTrees
//   node tools/content/modules/focus_kinds_a.mjs check [kind ...]    // analyse, decisions, subjects and text scan; writes nothing
import { readFile, readdir } from 'node:fs/promises';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Staged } from '../lib/core.mjs';
import { ZIN } from '../lib/paths.mjs';
import { additionRows, countryTable } from '../lib/roster.mjs';
import { readTreeFiles } from '../lib/focus_model.mjs';
import { analyseTrees, compileTree } from './focus_compiler.mjs';
import { isCp1252 } from '../checks/focus_checks.mjs';
import { loadRuleSet, compileBanned, findBanned } from '../lib/banned.mjs';
import { displayText } from '../lib/loc_parse.mjs';
import { loadGlossary } from '../lib/text_engine.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const TREE_DIR = `${ZIN}/docs/design/focus`;
export const DECISIONS_DIR = path.join(here, '../data/decisions_kinds_a');
export const SUBJECTS_DIR = path.join(here, '../data/focus_art_subjects_kinds_a');
export const KINDS_A = ['kuthar', 'nyelith', 'taxum', 'chalgwyn', 'troll_lands', 'yeti_clans', 'giant_holds', 'warrens', 'orc_warbands', 'lone_powers', 'arcanists'];
export const treeIdOf = kind => `shared_${kind}`;
export const EQUIPMENT_FILE = path.join(here, '../data/focus_kinds_a_equipment.json');

// A decision or category icon is the idea sprite of a catalogue icon key (GFX_idea_zin_<key>), as every other decision of the mod does.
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

// The realms a tree serves, by tag: its additions and realms of its kinds (the compiler's own binding).
const tagsOf = (tree, rows, additions) => [...new Set([
  ...(tree.countries ?? []).map(n => rows.find(c => c.name === n)?.tag),
  ...additions.filter(a => (tree.kinds ?? []).includes(a.people)).map(a => a.tag),
  ...rows.filter(c => c.focusTree === tree.id).map(c => c.tag),
].filter(Boolean))].sort();

// Problems of the decision data as { code, message }; nothing is written. `trees` is the Map of effective trees (tree id -> tree).
export function validateDecisions(data, { trees, catalog }) {
  const icons = catalog?.icons;
  const out = [], add = (code, message) => out.push({ code, message }), ids = new Set();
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
    if (!KINDS_A.includes(kind)) add('tree_unknown', `${gw}.tree ${JSON.stringify(g.tree)} is not a tree of lane W4a`);
    else if (!trees.has(g.tree)) add('tree_missing', `${gw}.tree ${g.tree} has decisions but no tree file`);
    const cat = g.category;
    if (!idRe.test(cat?.id ?? '')) add('id_shape', `${gw}.category.id must start with zin_kind_${kind}_`);
    else { if (ids.has(cat.id)) add('id_duplicate', `${cat.id} is used twice`); ids.add(cat.id); }
    if (!iconKey(cat?.icon) || (icons && !icons.has(iconKey(cat.icon)))) add('icon_shape', `${gw} category icon must be GFX_idea_zin_<icon catalogue key>`);
    text(`${gw} category name`, cat?.name); text(`${gw} category desc`, cat?.desc);
    frags(`${gw} category visible`, cat?.visible);
    // `loc`: further localisation keys of the group (the texts of custom_effect_tooltip and custom_trigger_tooltip), keyed like the ids.
    for (const [k, v] of Object.entries(g.loc ?? {})) { if (!idRe.test(k)) add('id_shape', `${gw}.loc key ${k} must start with zin_kind_${kind}_`); text(`${gw}.loc ${k}`, v); }
    // `dynamic_modifiers`: timed modifiers a focus or decision grants to ANOTHER country. A dynamic modifier holds no idea slot, so it can never push the receiver past three spirits.
    for (const m of g.dynamic_modifiers ?? []) {
      const w = `${gw} dynamic modifier ${m.id}`;
      if (!idRe.test(m.id ?? '')) { add('id_shape', `${w}: the id must start with zin_kind_${kind}_`); continue; }
      if (ids.has(m.id)) add('id_duplicate', `${w}: the id is used twice`);
      ids.add(m.id); text(`${w}.name`, m.name); text(`${w}.desc`, m.desc);
      if (!m.modifier || typeof m.modifier !== 'object' || !Object.keys(m.modifier).length || Object.values(m.modifier).some(v => typeof v !== 'number')) add('modifier_shape', `${w}: modifier must be a record of numbers`);
    }
    if (!Array.isArray(g.decisions) || !g.decisions.length) add('decisions_missing', `${gw} has no decisions`);
    for (const d of g.decisions ?? []) {
      const w = `${gw} decision ${d.id}`;
      if (!idRe.test(d.id ?? '')) { add('id_shape', `${w}: the id must start with zin_kind_${kind}_`); continue; }
      if (ids.has(d.id)) add('id_duplicate', `${w}: the id is used twice`);
      ids.add(d.id);
      if (!iconKey(d.icon) || (icons && !icons.has(iconKey(d.icon)))) add('icon_shape', `${w}: icon must be GFX_idea_zin_<icon catalogue key>`);
      text(`${w}.name`, d.name); text(`${w}.desc`, d.desc);
      if (!Number.isInteger(d.cost) || d.cost < 0) add('cost', `${w}: cost must be a whole number from 0`);
      frags(`${w}.complete_effect`, d.complete_effect, true); frags(`${w}.ai_will_do`, d.ai_will_do, true);
      for (const k of ['available', 'visible', 'cancel_trigger']) frags(`${w}.${k}`, d[k]);
      if (d.days_remove !== undefined && !Number.isInteger(d.days_remove)) add('days', `${w}: days_remove must be a whole number`);
    }
  }
  return out;
}

export function decisionFiles(data, trees, rows, additions) {
  const loc = {}, files = new Map();
  const head = '# Generated by the ZIN content builder (modules/focus_kinds_a.mjs) from data/decisions_kinds_a/. Do not edit.';
  const cats = [], decs = [], dyn = [];
  for (const g of data.groups) {
    const tags = tagsOf(trees.get(g.tree), rows, additions);
    const allowed = tags.length === 1 ? [`original_tag = ${tags[0]}`] : tags.length ? block('OR', tags.map(t => `original_tag = ${t}`)) : ['always = no'];
    const c = g.category;
    loc[c.id] = c.name; loc[`${c.id}_desc`] = c.desc;
    Object.assign(loc, g.loc ?? {});
    for (const m of g.dynamic_modifiers ?? []) { loc[m.id] = m.name; loc[`${m.id}_desc`] = m.desc; dyn.push(block(m.id, Object.entries(m.modifier).map(([k, v]) => `${k} = ${v}`)).flat()); }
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
  files.set('common/decisions/categories/zin_kinds_a.txt', [head, ...cats.flat(), ''].join('\n'));
  if (dyn.length) files.set('common/dynamic_modifiers/zin_kinds_a.txt', [head, ...dyn.flat(), ''].join('\n'));
  files.set('common/decisions/zin_kinds_a.txt', [head, ...decs.flat(), ''].join('\n'));
  return { files, loc };
}

// ------------------------------------------------------------------------------------------------ art subjects
// The subject list of the trees' focus plates in the art lane's format (data/focus_art_subjects.json): key `<tree>__<focus>`.
export function kindsASubjects(dir = SUBJECTS_DIR) {
  if (!existsSync(dir)) return { format: 1, tree: '', subjects: [] };
  const subjects = readdirSync(dir).filter(n => n.endsWith('.json')).sort().flatMap(n => JSON.parse(readFileSync(path.join(dir, n), 'utf8')).subjects);
  return { format: 1, tree: KINDS_A.map(treeIdOf).join(', '), subjects };
}
// Problems of the subject lists against the trees: one subject per focus, none for an unknown focus, no subject used twice in a tree.
export function checkSubjects(trees, subjects = kindsASubjects().subjects) {
  const out = [], have = new Map(subjects.map(s => [s.key, s]));
  for (const [id, tree] of trees) {
    const seen = new Set();
    for (const f of tree.focuses) {
      const key = `${id}__${f.key}`, s = have.get(key);
      if (!s) out.push({ code: 'subject_missing', message: `subject_missing: ${id}: focus ${f.key} has no art subject (${key})` });
      else if (typeof s.subject !== 'string' || s.subject.trim().length < 20) out.push({ code: 'subject_short', message: `subject_short: ${key}: the subject must describe a picture in one sentence` });
      else if (seen.has(s.subject)) out.push({ code: 'subject_repeat', message: `subject_repeat: ${key}: the subject repeats another of ${id}` });
      else seen.add(s.subject);
    }
    const keys = new Set(tree.focuses.map(f => `${id}__${f.key}`));
    for (const s of subjects) if (s.key.startsWith(`${id}__`) && !keys.has(s.key)) out.push({ code: 'subject_extra', message: `subject_extra: ${s.key} names no focus of ${id}` });
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ text scan
export async function scanBanned(loc, { severities = ['error'] } = {}) {
  const compiled = compileBanned(await loadRuleSet({ glossary: await loadGlossary() }));
  const out = [];
  for (const [key, value] of Object.entries(loc)) {
    for (const h of findBanned(displayText(value), compiled)) if (severities.includes(h.severity)) out.push({ code: `banned_${h.severity}`, message: `banned_${h.severity}: ${key}: "${h.word}" (${h.id}) in ${String(value).slice(0, 90)}` });
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ equipment constants
// data/focus_kinds_a_equipment.json holds every amount of equipment that a repeating grant of the lane gives, as script constants
// (set zin_kind_equipment), and the vanilla pace those grants stay under: at most pace.beCap battalions' worth per grant (the amount over
// the ZIN battalion need of the type), a cooldown of at least pace.cooldownDays, and a price of at least ppPerBe political power per battalion's worth (never under ppFloor).
export const loadEquipment = (file = EQUIPMENT_FILE) => JSON.parse(readFileSync(file, 'utf8'));
export function equipmentConstants(eq) {
  const head = '# Generated by the ZIN content builder (modules/focus_kinds_a.mjs) from data/focus_kinds_a_equipment.json. Do not edit.';
  const lines = Object.entries(eq.amounts).map(([k, v]) => `\t${k} = ${v}`);
  return [head, 'zin_kind_equipment = {', '\tschema = {', '\t\tany_key = yes', '\t\tdata = fixed_point', '\t}', ...lines, '}', ''].join('\n');
}
// Problems of the equipment data against the decision data and the tree text; `sources` is the text that may name a constant.
export function checkEquipment(eq, decisions, sources) {
  const out = [], add = (code, message) => out.push({ code, message: `${code}: ${message}` });
  const text = sources.join('\n');
  const refs = new Set([...text.matchAll(/constant:zin_kind_equipment\.([a-z0-9_]+)/g)].map(m => m[1]));
  for (const k of refs) if (!(k in eq.amounts)) add('equipment_unknown', `the constant zin_kind_equipment.${k} is used but not defined`);
  for (const k of Object.keys(eq.amounts)) if (!refs.has(k)) add('equipment_unused', `the constant zin_kind_equipment.${k} is defined but used nowhere`);
  const byId = new Map(decisions.groups.flatMap(g => g.decisions).map(d => [d.id, d]));
  const { beCap, cooldownDays, ppPerBe, ppFloor } = eq.pace;
  for (const g of eq.grants) {
    const d = byId.get(g.decision);
    if (!d) { add('equipment_decision', `${g.decision} is no decision of the lane`); continue; }
    let worst = 0;
    for (const path of g.paths) {
      let be = 0;
      for (const part of path) {
        const need = eq.need[part.type];
        if (!need) { add('equipment_need', `${g.decision}: no battalion need for ${part.type}`); continue; }
        for (const k of part.keys) { if (!(k in eq.amounts)) add('equipment_unknown', `${g.decision}: ${k} is not defined`); else be += eq.amounts[k] / need; }
      }
      worst = Math.max(worst, be);
    }
    if (worst > beCap) add('equipment_pace', `${g.decision} grants ${worst.toFixed(2)} battalions' worth, over the vanilla pace of ${beCap}`);
    if ((d.days_remove ?? 0) < cooldownDays) add('equipment_cooldown', `${g.decision} comes back after ${d.days_remove ?? 0} days, under the vanilla pace of ${cooldownDays}`);
    const price = Math.max(ppFloor, Math.floor(worst * ppPerBe / 5) * 5);
    if (d.cost < price) add('equipment_price', `${g.decision} costs ${d.cost} political power for ${worst.toFixed(2)} battalions' worth, under the vanilla price of ${price}`);
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ build
// opts: dir (the tree folder), only (kind names), decisions, subjects, countries, additions, plus any option of analyseTrees.
export async function analyseKindsA(staged, opts = {}) {
  const wanted = new Set((opts.only ?? KINDS_A).map(treeIdOf));
  const entries = (await readTreeFiles(opts.dir ?? TREE_DIR)).filter(e => wanted.has(e.name));
  const rows = opts.countries ?? countryTable(), additions = opts.additions ?? additionRows();
  if (!entries.length) return { empty: true, rows, additions, entries };
  const a = await analyseTrees(entries, staged, { expected: [], ...opts, countries: rows, additions });
  const decisions = opts.decisions ?? await loadDecisionGroups();
  decisions.groups = decisions.groups.filter(g => a.trees.has(g.tree));
  const dp = validateDecisions(decisions, { trees: a.trees, catalog: a.ctx.catalog }).map(p => ({ code: p.code, tree: null, message: `${p.code}: ${p.message}` }));
  const sp = checkSubjects(a.trees, (opts.subjects ?? kindsASubjects()).subjects).map(p => ({ code: p.code, tree: null, message: p.message }));
  const eqp = opts.equipment === false || !decisions.groups.length ? [] : checkEquipment(opts.equipment ?? loadEquipment(), decisions, [...entries.map(e => JSON.stringify(e.data)), ...decisions.groups.map(g => JSON.stringify(g))]).map(p => ({ code: p.code, tree: null, message: p.message }));
  return { empty: false, rows, additions, a, decisions, problems: [...a.problems, ...dp, ...sp, ...eqp] };
}

// The trees are compiled by buildFocusTrees; this writes their decisions and checks the decision data, the art subjects and the text.
export async function buildFocusKindsA(staged, opts = {}) {
  // The focus compiler has analysed the trees against every module's names already (they sit in docs/design/focus); this second look
  // checks the decision data and the subjects against the trees alone, so it starts from an empty staged set (the staged trees would collide with themselves).
  const r = await analyseKindsA(new Staged(), opts);
  if (r.empty) return { trees: 0, decisions: 0, files: 0 };
  const probs = r.problems.filter(p => !/^(coverage_|layout_refresh_missing)/.test(p.code));
  if (probs.length) throw new Error(`The kind focus trees (lane W4a) have problems (${probs.length}):\n${probs.slice(0, 60).map(p => p.message).join('\n')}`);
  const total = { trees: r.a.list.length, decisions: 0, files: 0 };
  const loc = {};
  for (const tree of r.a.list) Object.assign(loc, compileTree(tree, r.a.ctx).loc);
  if (r.decisions.groups.length) {
    const d = decisionFiles(r.decisions, r.a.trees, r.rows, r.additions);
    for (const [rel, body] of d.files) { staged.text(rel, body); total.files++; }
    staged.loc('zin_decisions_kinds_a', d.loc); total.files++;
    Object.assign(loc, d.loc);
    total.decisions = r.decisions.groups.reduce((n, g) => n + g.decisions.length, 0);
  }
  if (!opts.only) { staged.text('common/script_constants/zin_kind_equipment.txt', equipmentConstants(loadEquipment())); total.files++; }
  const banned = await scanBanned(loc);
  if (banned.length) throw new Error(`The kind focus trees (lane W4a) use banned words:\n${banned.map(b => b.message).join('\n')}`);
  return total;
}

// ------------------------------------------------------------------------------------------------ CLI
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url) && process.argv[2] === 'check') {
  const only = process.argv.slice(3).filter(Boolean);
  const r = await analyseKindsA(new Staged(), { only: only.length ? only : undefined });
  if (r.empty) { console.log('no tree files'); process.exit(0); }
  const probs = r.problems.filter(p => !/^(coverage_|layout_refresh_missing)/.test(p.code));
  if (!probs.length) {
    const loc = {};
    for (const tree of r.a.list) Object.assign(loc, compileTree(tree, r.a.ctx).loc);
    if (r.decisions.groups.length) Object.assign(loc, decisionFiles(r.decisions, r.a.trees, r.rows, r.additions).loc);
    probs.push(...await scanBanned(loc, { severities: ['error', 'review'] }));
  }
  for (const t of r.a.list) {
    const g = r.decisions.groups.find(x => x.tree === t.id);
    console.log(`${t.id}: ${t.focuses.length} focuses, ${Object.keys(t.spirits ?? {}).length} spirits, ${Object.keys(t.events ?? {}).length} events, ${g ? g.decisions.length : 0} decisions`);
  }
  if (probs.length) { console.log(`${probs.length} problem(s):\n${probs.map(p => p.message).join('\n')}`); process.exit(1); }
  console.log('clean');
}
