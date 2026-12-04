// Shared focus trees of the creature kinds, lane W4c (docs/plans/owner_review_20261105/creature_realms.md, "Kinds"; spec
// docs/specs/05_focus_trees/shared/kinds_c.md): Selaar, Ushkaal, Rundhrem, Lumwen, Tzurkan, Esiroth, Dunorar, Chorwyn, Ulvkarn,
// Rudthel, Tzorrin, the Kaar and Shemaar. One tree per kind, `shared_<kind>`, listing the realms of that kind.
//
// The realms of these kinds sit in roster.json `additions` until their whole package exists. Each tree names `kinds: [<people id>]`
// (compiler seam of commit 41b7e44c), so it serves every addition and every realm whose roster people is the kind, whatever list the
// roster holds it in. The trees live in their own folder, docs/design/focus_kinds_c/, and this module compiles them with the focus
// compiler's own analysis and writer (`analyseTrees`, `compileTree`). When a realm moves to `realms` nothing here changes; once every
// realm of a kind has moved, `git mv` its tree file into docs/design/focus/ and drop it from this folder (the data keeps working).
//
// The focus compiler writes no decisions, so the decisions of the trees' unlock flags are data (data/decisions_kinds_c/<kind>.json) compiled
// here to common/decisions/categories/zin_kinds_c.txt, common/decisions/zin_kinds_c.txt and localisation zin_decisions_kinds_c.
//
//   const out = await buildFocusKindsC(staged);     // build.mjs, right after buildFocusTrees
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { ZIN } from '../lib/paths.mjs';
import { readTreeFiles, treeRealms } from '../lib/focus_model.mjs';
import { analyseTrees, compileTree } from './focus_compiler.mjs';
import { assertClean, gateWarnings, isCp1252 } from '../checks/focus_checks.mjs';

export const KINDS_C_DIR = `${ZIN}/docs/design/focus_kinds_c`;
export const DECISIONS_DIR = new URL('../data/decisions_kinds_c/', import.meta.url);
export const KINDS_C = ['selaar', 'ushkaal', 'rundhrem', 'lumwen', 'tzurkan', 'esiroth', 'dunorar', 'chorwyn', 'ulvkarn', 'rudthel', 'tzorrin', 'kaar', 'shemaar'];

// ------------------------------------------------------------------------------------------------ decisions
const ID = /^zin_kind_[a-z0-9_]+$/, SPRITE = /^GFX_[A-Za-z0-9_]+$/;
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

// Problems of the decision data as { code, message }; nothing is written. `trees` is the Map of effective trees (tree id -> tree).
export function validateDecisions(data, { trees, realms, catalog = null }) {
  const out = [], add = (code, message) => out.push({ code, message }), ids = new Set();
  if (!data || data.schema !== 1 || !Array.isArray(data.groups)) { add('schema', 'the data needs schema 1 and a groups list'); return out; }
  // A decision or category icon is the idea sprite of a catalog icon key (GFX_idea_zin_<key>), as every other decision of the mod does.
  const icon = (w, v) => {
    if (!SPRITE.test(v ?? '')) return add('icon_shape', `${w}: icon must be a sprite name`);
    const key = /^GFX_idea_zin_([a-z0-9_]+)$/.exec(v)?.[1];
    if (catalog && !(key && catalog.icons.has(key))) add('icon_unknown', `${w}: ${v} is not the idea sprite of a catalog icon key`);
  };
  const text = (w, v) => { if (typeof v !== 'string' || !v.trim()) add('text_empty', `${w} is empty`); else if (!isCp1252(v)) add('text_charset', `${w} holds a character outside Windows-1252`); };
  const frags = (w, list, required) => {
    if (list === undefined) { if (required) add('fragment_missing', `${w} is required`); return; }
    if (!Array.isArray(list) || !list.length || list.some(f => typeof f !== 'string' || !f.trim())) return add('fragment_shape', `${w} must be a non-empty list of script fragments`);
    for (const f of list) if (!balanced(f)) add('fragment_braces', `${w} has unbalanced braces: ${JSON.stringify(f.slice(0, 60))}`);
  };
  for (const [gi, g] of data.groups.entries()) {
    const gw = `groups[${gi}]`;
    if (!trees.has(g.tree)) add('tree_unknown', `${gw}.tree ${JSON.stringify(g.tree)} is not a tree of this lane`);
    else if (!realms(trees.get(g.tree)).size) add('realms_none', `${gw}: tree ${g.tree} serves no realm of the roster`);
    const cat = g.category;
    if (!ID.test(cat?.id ?? '')) add('id_shape', `${gw}.category.id must start with zin_kind_`);
    else { if (ids.has(cat.id)) add('id_duplicate', `${cat.id} is used twice`); ids.add(cat.id); }
    icon(`${gw} category`, cat?.icon);
    text(`${gw} category name`, cat?.name); text(`${gw} category desc`, cat?.desc);
    frags(`${gw} category visible`, cat?.visible);
    for (const [k, v] of Object.entries(g.loc ?? {})) text(`${gw} loc ${k}`, v);
    for (const d of g.decisions ?? []) {
      const w = `${gw} decision ${d.id}`;
      if (!ID.test(d.id ?? '')) { add('id_shape', `${w}: the id must start with zin_kind_`); continue; }
      if (ids.has(d.id)) add('id_duplicate', `${w}: the id is used twice`);
      ids.add(d.id);
      icon(w, d.icon);
      text(`${w}.name`, d.name); text(`${w}.desc`, d.desc);
      if (!Number.isInteger(d.cost) || d.cost < 0) add('cost', `${w}: cost must be a whole number from 0`);
      frags(`${w}.complete_effect`, d.complete_effect, true); frags(`${w}.ai_will_do`, d.ai_will_do, true);
      for (const k of ['available', 'visible', 'cancel_trigger']) frags(`${w}.${k}`, d[k]);
      if (d.days_remove !== undefined && !Number.isInteger(d.days_remove)) add('days', `${w}: days_remove must be a whole number`);
    }
  }
  return out;
}

export function decisionFiles(data, trees, realms) {
  const loc = {}, files = new Map();
  const head = '# Generated by the ZIN content builder (modules/focus_kinds_c.mjs) from data/decisions_kinds_c/. Do not edit.';
  const cats = [], decs = [];
  for (const g of data.groups) {
    const tagList = [...realms(trees.get(g.tree)).values()].sort();
    const allowed = tagList.length === 1 ? [`original_tag = ${tagList[0]}`] : block('OR', tagList.map(t => `original_tag = ${t}`));
    const c = g.category;
    loc[c.id] = c.name; loc[`${c.id}_desc`] = c.desc;
    for (const [k, v] of Object.entries(g.loc ?? {})) loc[k] = v;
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
  files.set('common/decisions/categories/zin_kinds_c.txt', [head, ...cats.flat()].join('\n'));
  files.set('common/decisions/zin_kinds_c.txt', [head, ...decs.flat()].join('\n'));
  return { files, loc };
}

// Every data/decisions_kinds_c/<kind>.json ({ schema: 1, groups: [...] }) merged in file-name order.
export async function loadDecisions(dir = DECISIONS_DIR) {
  const out = { schema: 1, groups: [] };
  if (!existsSync(dir)) return out;
  for (const n of (await readdir(dir)).filter(x => x.endsWith('.json')).sort()) out.groups.push(...JSON.parse(await readFile(new URL(n, dir), 'utf8')).groups);
  return out;
}

// ------------------------------------------------------------------------------------------------ gate tooltips
// A focus that waits for the standing value reads `check_variable = { zin_<kind>_<value> > N }` in its `available`; the player must be told what it asks, so the
// module wraps each in a custom_trigger_tooltip whose text names the value in the voice of the kind.
const WORDS = { 5: 'five', 10: 'ten', 15: 'fifteen', 20: 'twenty', 25: 'twenty-five', 30: 'thirty', 35: 'thirty-five', 40: 'forty', 45: 'forty-five', 50: 'fifty', 55: 'fifty-five', 60: 'sixty' };
export const GATE_TEXT = {
  selaar: n => `The crowns of the moot must stand above ${n} points.`, ushkaal: n => `The web must reach beyond ${n} strands.`, rundhrem: n => `The roads must run deeper than ${n} measures.`,
  lumwen: n => `The hive must glow brighter than ${n}.`, tzurkan: n => `The maze must hold more than ${n} turnings.`, esiroth: n => `The herds must number more than ${n} mares.`,
  dunorar: n => `The forges must burn hotter than ${n} measures.`, chorwyn: n => `The revel must stand above ${n} cups.`, ulvkarn: n => `The hold of the moon must stand above ${n}.`,
  rudthel: n => `The veil must be thicker than ${n}.`, tzorrin: n => `The mastery of the gaze must stand above ${n}.`, kaar: n => `More than ${n} of the Kaar must be awake.`,
  shemaar: n => `The pride must stand above ${n} manes.`,
};
// The focus compiler already writes every variable test of a visible block as a custom_trigger_tooltip of its own (a `cond_var_` key whose
// sentence names the variable); a gate takes that tooltip over with the kind's sentence instead of nesting a second one inside it, and
// `replaced` lists the compiler keys the gates retired.
export function wrapGates(treeId, text) {
  const kind = treeId.replace(/^shared_/, ''), loc = {}, replaced = new Set();
  const gate = (tabs, name, n) => {
    const key = `zin_shared_${kind}_gate_${n}_tt`;
    loc[key] = GATE_TEXT[kind](WORDS[n] ?? n);
    return [`${tabs}custom_trigger_tooltip = {`, `${tabs}\ttooltip = ${key}`, `${tabs}\tcheck_variable = { ${name} > ${n} }`, `${tabs}}`].join('\n');
  };
  const out = text
    .replace(/^(\t+)custom_trigger_tooltip = \{\r?\n\1\ttooltip = (\w+_cond_var_\w+)\r?\n\1\tcheck_variable = \{ (zin_\w+) > (\d+) \}\r?\n\1\}$/gm,
      (m, tabs, old, name, n) => { replaced.add(old); return gate(tabs, name, n); })
    .replace(/^(\t+)check_variable = \{ (zin_\w+) > (\d+) \}$/gm, (m, tabs, name, n, at, all) => {
      const before = all.slice(0, at).split('\n').slice(-2, -1)[0] ?? '';
      return /^\t+tooltip = \w+_gate_\d+_tt\r?$/.test(before) ? m : gate(tabs, name, n);
    });
  return { text: out, loc, replaced };
}

// ------------------------------------------------------------------------------------------------ build
// opts: dir (the tree folder), countries (the roster rows; default the compiler's own), decisions (the data object; default the data file),
// warn, plus any option of analyseTrees (registry, catalog, game, isValidModifier ...).
export async function buildFocusKindsC(staged, opts = {}) {
  const warn = opts.warn ?? (m => process.stderr.write(`focus kinds c: ${m}\n`));
  const entries = await readTreeFiles(opts.dir ?? KINDS_C_DIR);
  if (!entries.length) return { trees: 0, focuses: 0, spirits: 0, events: 0, decisions: 0, files: 0 };
  const { countries, ...rest } = opts;
  const a = await analyseTrees(entries, staged, { expected: [], ...rest, ...(countries ? { countries } : {}) });
  const realms = tree => treeRealms(tree, { roster: a.roster, additions: a.ctx.additions });
  const decisions = opts.decisions ?? await loadDecisions();
  const dp = validateDecisions(decisions, { trees: a.trees, realms, catalog: a.ctx.catalog }).map(p => ({ code: p.code, tree: null, message: `${p.code}: ${p.message}` }));
  // The layout refresh file belongs to the main compiler; a tree of this lane reads no refreshed condition, so its refresh problem is none.
  assertClean([...a.problems, ...dp], 'The kind focus trees (lane W4c) have problems');
  const total = { trees: a.list.length, focuses: 0, spirits: 0, events: 0, decisions: 0, files: 0 };
  const gateLoc = {};
  for (const tree of a.list) {
    for (const w of gateWarnings(tree, a.ctx)) warn(w);
    const out = compileTree(tree, a.ctx), bodies = [], retired = new Set();
    for (const [rel, body0] of out.files) {
      let body = body0;
      if (rel.startsWith('common/national_focus/')) { const w = wrapGates(tree.id, body); body = w.text; Object.assign(gateLoc, w.loc); for (const k of w.replaced) retired.add(k); }
      bodies.push(body);
      staged.text(rel, body.replace('modules/focus_compiler.mjs) from docs/design/focus/', 'modules/focus_kinds_c.mjs) from docs/design/focus_kinds_c/')); total.files++; }
    // A compiler key a gate took over leaves the localisation once no file of the tree names it.
    const loc = Object.fromEntries(Object.entries(out.loc).filter(([k]) => !retired.has(k) || bodies.some(b => new RegExp(`\\b${k}\\b`).test(b))));
    staged.loc(`zin_focus_${tree.id}`, loc); total.files++;
    total.focuses += out.stats.focuses; total.spirits += out.stats.spirits; total.events += out.stats.events;
  }
  staged.loc('zin_focus_kinds_c_gates', gateLoc); total.files++;
  if (decisions.groups.length) {
    const d = decisionFiles(decisions, a.trees, realms);
    for (const [rel, body] of d.files) { staged.text(rel, body); total.files++; }
    staged.loc('zin_decisions_kinds_c', d.loc); total.files++;
    total.decisions = decisions.groups.reduce((n, g) => n + g.decisions.length, 0);
  }
  return total;
}
