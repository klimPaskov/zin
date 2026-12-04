// Every focus does something real (owner answers 273 and 274 of 27 November 2026: "Every focus does something real; generic bonuses only
// on the side"; hoi4-focus-trees, reward diversity and reward dumps). Over the staged common/national_focus/ files this check reads each
// focus's completion_reward, follows the scripted effects it calls (common/scripted_effects/, five calls deep), and sorts what it finds:
//   map        claims, cores, war goals, annexation, subjects, autonomy, state transfer, release, declared war
//   diplomacy  factions joined, founded or invited, guarantees, non-aggression and access pacts
//   identity   cosmetic tags (formables, renamed realms), government, party names, a new leader, a new focus tree, a moved capital
//   event      an event fired (country, news or state event): a story beat with its own choices
//   unlock     a mission or decision activated or shown, or a flag set that a decision, mission, event, on_action or scripted GUI reads
//              (or a scripted effect they call reads, five calls deep),
//              or the focus itself read by a decision, mission, event, on_action or scripted GUI (has_completed_focus)
//   mechanic   a variable changed that a decision, mission, event, on_action or scripted GUI reads (a mechanic's meter or state)
// A focus with none of these is generic: political power, stability, war support, experience, manpower, ideas and spirits, buildings,
// research bonuses, equipment, opinion, popularity, a flag or variable nothing reads. The data file data/focus_substance.json lists the
// enforced trees: a generic focus in an enforced tree fails the build. While the trees are reworked (owner answer 274) every other tree
// is reported only.
//
//   checkFocusSubstance(files)    -> { trees: [{ id, focuses, generic: [...], counts, claims, cores, wargoals, ... }], enforced, errors }
//   assertFocusSubstance(result)  throws on an enforced tree's generic focus
//   substanceTable(result)        the per-tree report as a Markdown table (strict: substantive without the focuses whose only reach is a meter)
//   routeTable(result, treeId)    one tree's report by route (claims, cores, war goals, subjects, identity and unlocks per route)
//   CLI: node tools/content/checks/focus_substance.mjs [modRoot] [--tree zin_<id>] [--md out.md]   the report over a built mod folder
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const DATA_FILE = path.join(here, '..', 'data', 'focus_substance.json');
export const CATEGORIES = ['map', 'diplomacy', 'identity', 'event', 'unlock', 'mechanic'];
// The effects that count, by category (installed documentation: effects_documentation.md).
export const SUBSTANCE = {
  map: ['add_state_claim', 'add_claim_by', 'add_core_of', 'add_state_core', 'create_wargoal', 'annex_country', 'puppet', 'set_autonomy',
    'transfer_state', 'set_state_owner', 'release', 'release_puppet', 'release_autonomy', 'declare_war_on', 'add_to_war', 'start_border_war',
    'set_demilitarized_zone', 'set_state_category', 'become_exiled_in'],
  diplomacy: ['create_faction', 'add_to_faction', 'join_faction', 'give_guarantee', 'diplomatic_relation', 'set_faction_leader', 'dismantle_faction',
    'add_faction_goal', 'set_faction_rule', 'set_faction_name', 'set_faction_manifest', 'leave_faction', 'give_resource_rights'],
  identity: ['set_cosmetic_tag', 'drop_cosmetic_tag', 'set_politics', 'set_party_name', 'create_country_leader', 'add_country_leader_role',
    'load_focus_tree', 'set_capital', 'retire_country_leader', 'add_advisor_role', 'remove_advisor_role'],
  event: ['country_event', 'news_event', 'state_event'],
  unlock: ['activate_mission', 'activate_decision', 'unlock_decision_tooltip', 'unlock_decision_category_tooltip', 'activate_targeted_decision',
    'create_intelligence_agency'],
};
const CMD = new Map(Object.entries(SUBSTANCE).flatMap(([k, list]) => list.map(c => [c, k])));
// The files whose triggers turn a flag, a variable or a completed focus into play: decisions and missions, events, on_actions, scripted
// GUIs, and the systems a focus can open (MIOs, raids, special projects, balance of power, factions, intelligence agencies).
const READERS = /^(common\/decisions\/|events\/|common\/on_actions\/|common\/scripted_guis\/|common\/military_industrial_organization\/|common\/raids\/|common\/special_projects\/|common\/bop\/|common\/factions\/|common\/intelligence_agencies\/)/;
const VAR_SETTERS = ['set_variable', 'add_to_variable', 'subtract_from_variable', 'multiply_variable', 'divide_variable', 'clamp_variable',
  'set_global_variable', 'add_to_global_variable', 'set_temp_variable'];

const text = v => (typeof v === 'string' ? v : Buffer.isBuffer(v) ? v.toString('utf8') : String(v));
const clean = v => text(v).replace(/^﻿/, '').replace(/#[^\n]*/g, '');
function blocks(src) {
  const out = [];
  let depth = 0, start = -1, name = null;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '{') {
      if (depth === 0) { const m = /([A-Za-z0-9_.:@]+)\s*=\s*$/.exec(src.slice(Math.max(0, i - 120), i)); name = m?.[1] ?? null; start = i; }
      depth++;
    } else if (c === '}') { depth--; if (depth === 0 && start >= 0) { out.push({ name, body: src.slice(start + 1, i) }); start = -1; } }
  }
  return out;
}
const own = body => { let d = 0, out = ''; for (const c of body) { if (c === '{') d++; else if (c === '}') d--; else if (d === 0) out += c; } return out; };
const base = v => String(v).replace(/^(global|ROOT|THIS|PREV|FROM)\./, '').replace(/@.*$/, '').split('.').pop();

// What the readers (decisions, missions, events, on_actions, scripted GUIs, the scripted effects they call five deep, and the scripted
// triggers all of those call) read. A flag that a mechanic's monthly effect tests in a limit is read as surely as one in a decision.
export function readIndex(files) {
  const flags = new Set(), vars = new Set(), focuses = new Set(), triggerNames = new Set(), triggers = new Map(), effects = new Map(), effectNames = new Set();
  for (const [rel, v] of files) if (/^common\/scripted_triggers\/.*\.txt$/.test(rel)) for (const b of blocks(clean(v))) if (b.name) triggers.set(b.name, b.body);
  for (const [rel, v] of files) if (/^common\/scripted_effects\/.*\.txt$/.test(rel)) for (const b of blocks(clean(v))) if (b.name) effects.set(b.name, b.body);
  const take = t => {
    for (const m of t.matchAll(/\bhas_(?:country|global|state)_flag\s*=\s*(?:\{\s*flag\s*=\s*)?([A-Za-z0-9_@.]+)/g)) flags.add(base(m[1]));
    for (const m of t.matchAll(/\bcheck_variable\s*=\s*\{\s*(?:var\s*=\s*)?([A-Za-z0-9_@.:]+)/g)) vars.add(base(m[1]));
    for (const m of t.matchAll(/\bhas_variable\s*=\s*([A-Za-z0-9_@.:]+)/g)) vars.add(base(m[1]));
    for (const m of t.matchAll(/\bvar:([A-Za-z0-9_.]+)/g)) vars.add(base(m[1]));
    for (const m of t.matchAll(/\[\?([A-Za-z0-9_.]+)/g)) vars.add(base(m[1]));
    for (const m of t.matchAll(/\bhas_completed_focus\s*=\s*([A-Za-z0-9_]+)/g)) focuses.add(m[1]);
    for (const m of t.matchAll(/\b([a-z][a-z0-9_]*)\s*=\s*(?:yes|no)\b/g)) if (triggers.has(m[1])) triggerNames.add(m[1]);
    for (const m of t.matchAll(/\b([a-z][a-z0-9_]*)\s*=\s*(?:yes\b|\{)/g)) if (effects.has(m[1])) effectNames.add(m[1]);
  };
  for (const [rel, v] of files) if (READERS.test(rel) && /\.txt$/.test(rel)) take(clean(v));
  // the scripted effects the readers call, followed five deep (as the focus side follows its own)
  let fxTodo = [...effectNames];
  for (let d = 0; d < 5 && fxTodo.length; d++) { const next = []; for (const n of fxTodo) { const before = effectNames.size; take(effects.get(n)); if (effectNames.size > before) next.push(...[...effectNames].slice(before)); } fxTodo = next; }
  // the scripted triggers the readers call, followed three deep
  let todo = [...triggerNames];
  for (let d = 0; d < 3 && todo.length; d++) { const next = []; for (const n of todo) { const before = triggerNames.size; take(triggers.get(n)); if (triggerNames.size > before) next.push(...[...triggerNames].slice(before)); } todo = next; }
  return { flags, vars, focuses };
}

function effectIndex(files) {
  const fx = new Map();
  for (const [rel, v] of files) if (/^common\/scripted_effects\/.*\.txt$/.test(rel)) for (const b of blocks(clean(v))) if (b.name) fx.set(b.name, b.body);
  return fx;
}

// The categories one effect body reaches, with the claims, cores and war goals counted.
function classify(body, fx, R, depth = 0, seen = new Set(), acc = { cats: new Set(), claims: 0, cores: 0, wargoals: 0, subjects: 0, why: [] }) {
  const t = body;
  for (const m of t.matchAll(/\b([a-z_]+)\s*=/g)) {
    const c = CMD.get(m[1]);
    if (!c) continue;
    acc.cats.add(c);
    if (acc.why.length < 4) acc.why.push(m[1]);
    if (m[1] === 'add_state_claim' || m[1] === 'add_claim_by') acc.claims++;
    if (m[1] === 'add_core_of' || m[1] === 'add_state_core') acc.cores++;
    if (m[1] === 'create_wargoal') acc.wargoals++;
    if (['puppet', 'set_autonomy', 'annex_country', 'release_puppet'].includes(m[1])) acc.subjects++;
  }
  for (const m of t.matchAll(/\bset_(?:country|global|state)_flag\s*=\s*(?:\{\s*flag\s*=\s*)?([A-Za-z0-9_@.]+)/g)) if (R.flags.has(base(m[1]))) { acc.cats.add('unlock'); if (acc.why.length < 4) acc.why.push(`flag ${base(m[1])}`); }
  for (const s of VAR_SETTERS) for (const m of t.matchAll(new RegExp(`\\b${s}\\s*=\\s*\\{\\s*(?:var\\s*=\\s*)?([A-Za-z0-9_@.:]+)`, 'g'))) if (R.vars.has(base(m[1]))) { acc.cats.add('mechanic'); if (acc.why.length < 4) acc.why.push(`var ${base(m[1])}`); }
  // A balance of power moved is a meter the engine itself plays (its ranges carry modifiers; the bop files hold the ranges).
  for (const m of t.matchAll(/\b(add_power_balance_value|set_power_balance)\s*=/g)) { acc.cats.add('mechanic'); if (acc.why.length < 4) acc.why.push(m[1]); }
  if (depth < 5) for (const m of t.matchAll(/\b([a-z][a-z0-9_]*)\s*=\s*(?:yes\b|\{)/g)) {
    const name = m[1], b = fx.get(name);
    if (b === undefined || seen.has(name)) continue;
    seen.add(name);
    classify(b, fx, R, depth + 1, seen, acc);
  }
  return acc;
}

export function loadSubstanceData(file = DATA_FILE) { return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { enforced: [] }; }

export function checkFocusSubstance(files, { data = loadSubstanceData(), R = readIndex(files), fx = effectIndex(files) } = {}) {
  const trees = [];
  for (const [rel, v] of files) {
    if (!/^common\/national_focus\/.*\.txt$/.test(rel)) continue;
    for (const top of blocks(clean(v))) {
      if (top.name !== 'focus_tree') continue;
      const id = /\bid\s*=\s*([A-Za-z0-9_]+)/.exec(own(top.body))?.[1] ?? rel;
      const row = { id, file: rel, focuses: 0, generic: [], counts: Object.fromEntries(CATEGORIES.map(c => [c, 0])), substantive: 0, strict: 0, claims: 0, cores: 0, wargoals: 0, subjects: 0, list: [] };
      for (const f of blocks(top.body).filter(b => b.name === 'focus')) {
        const fid = /\bid\s*=\s*([A-Za-z0-9_]+)/.exec(own(f.body))?.[1] ?? '?';
        const reward = blocks(f.body).filter(b => b.name === 'completion_reward').map(b => b.body).join('\n');
        const acc = classify(reward, fx, R);
        if (R.focuses.has(fid)) acc.cats.add('unlock');
        row.focuses++;
        for (const c of acc.cats) row.counts[c]++;
        row.claims += acc.claims; row.cores += acc.cores; row.wargoals += acc.wargoals; row.subjects += acc.subjects;
        if (acc.cats.size) row.substantive++; else row.generic.push(fid);
        // the strict reading: a meter alone is not enough (the lead, 27 November 2026); a reviewer judges which meters drive real play
        if ([...acc.cats].some(c => c !== 'mechanic')) row.strict++;
        const parent = /\bprerequisite\s*=\s*\{\s*focus\s*=\s*([A-Za-z0-9_]+)/.exec(f.body)?.[1] ?? null;
        row.list.push({ id: fid, parent, cats: [...acc.cats], claims: acc.claims, cores: acc.cores, wargoals: acc.wargoals, subjects: acc.subjects });
      }
      if (row.focuses) trees.push(row);
    }
  }
  trees.sort((a, b) => a.substantive / a.focuses - b.substantive / b.focuses || a.id.localeCompare(b.id));
  const enforced = new Set(data.enforced ?? []);
  const errors = trees.filter(t => enforced.has(t.id) && t.generic.length).map(t => `${t.id}: ${t.generic.length} of ${t.focuses} focuses do nothing real (${t.generic.slice(0, 12).join(', ')}${t.generic.length > 12 ? ', ...' : ''})`);
  return { trees, enforced: [...enforced], errors };
}

export function assertFocusSubstance(r) {
  if (r.errors.length) throw new Error(`Focus reward substance (${r.errors.length} enforced trees):\n  ${r.errors.join('\n  ')}`);
}

const pct = (n, d) => `${Math.round((100 * n) / Math.max(d, 1))}%`;
export function substanceTable(r) {
  const H = ['| Tree | Focuses | Substantive | Strict | Map | Diplomacy | Identity | Event | Unlock | Mechanic | Claims | Cores | War goals | Subjects | Generic |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |'];
  const rows = r.trees.map(t => `| \`${t.id}\`${r.enforced.includes(t.id) ? ' (enforced)' : ''} | ${t.focuses} | ${pct(t.substantive, t.focuses)} | ${pct(t.strict, t.focuses)} | ${t.counts.map} | ${t.counts.diplomacy} | ${t.counts.identity} | ${t.counts.event} | ${t.counts.unlock} | ${t.counts.mechanic} | ${t.claims} | ${t.cores} | ${t.wargoals} | ${t.subjects} | ${t.generic.length} |`);
  const all = r.trees.reduce((a, t) => ({ f: a.f + t.focuses, s: a.s + t.substantive, map: a.map + t.counts.map, id: a.id + t.counts.identity, c: a.c + t.claims, co: a.co + t.cores, w: a.w + t.wargoals }), { f: 0, s: 0, map: 0, id: 0, c: 0, co: 0, w: 0 });
  return [...H, ...rows, '', `${r.trees.length} trees, ${all.f} focuses: ${all.s} substantive (${pct(all.s, all.f)}), ${all.f - all.s} generic; ${all.map} change the map, ${all.id} change identity; ${all.c} claims, ${all.co} cores, ${all.w} war goals.`].join('\n');
}

// The routes of one tree: each focus belongs to the opening focus reached by always following its first prerequisite up.
export function routeTable(r, treeId) {
  const t = r.trees.find(x => x.id === treeId);
  if (!t) throw new Error(`no tree ${treeId}`);
  const by = new Map(t.list.map(f => [f.id, f]));
  const root = f => { const seen = new Set(); while (f.parent && by.has(f.parent) && !seen.has(f.id)) { seen.add(f.id); f = by.get(f.parent); } return f.id; };
  const routes = new Map();
  for (const f of t.list) { const k = root(f); (routes.get(k) ?? routes.set(k, []).get(k)).push(f); }
  const H = ['| Route (opening focus) | Focuses | Strict | Map | Diplomacy | Identity | Event | Unlock | Meter only | Claims | Cores | War goals | Subjects | Generic |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |'];
  const rows = [...routes].map(([k, fs]) => {
    const n = c => fs.filter(f => f.cats.includes(c)).length, sum = k2 => fs.reduce((a, f) => a + f[k2], 0);
    const strict = fs.filter(f => f.cats.some(c => c !== 'mechanic')).length, meterOnly = fs.filter(f => f.cats.length && f.cats.every(c => c === 'mechanic')).length;
    return `| \`${k.replace(`${treeId}_`, '')}\` | ${fs.length} | ${pct(strict, fs.length)} | ${n('map')} | ${n('diplomacy')} | ${n('identity')} | ${n('event')} | ${n('unlock')} | ${meterOnly} | ${sum('claims')} | ${sum('cores')} | ${sum('wargoals')} | ${sum('subjects')} | ${fs.filter(f => !f.cats.length).length} |`;
  });
  return [...H, ...rows].join('\n');
}

// ------------------------------------------------------------------------------------------------ CLI
function readTree(root) {
  const files = new Map();
  const walk = (dir, rel) => {
    for (const n of readdirSync(dir)) {
      const p = path.join(dir, n), r = rel ? `${rel}/${n}` : n;
      if (statSync(p).isDirectory()) walk(p, r);
      else if (n.endsWith('.txt')) files.set(r, readFileSync(p, 'utf8'));
    }
  };
  for (const d of ['common/national_focus', 'common/scripted_effects', 'common/scripted_triggers', 'common/decisions', 'common/on_actions', 'common/scripted_guis', 'events',
    'common/military_industrial_organization', 'common/raids', 'common/special_projects', 'common/bop', 'common/factions', 'common/intelligence_agencies']) if (existsSync(path.join(root, d))) walk(path.join(root, d), d);
  return files;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2), mdAt = args.indexOf('--md'), treeAt = args.indexOf('--tree');
  const root = args.find((a, i) => !a.startsWith('--') && i !== mdAt + 1 && i !== treeAt + 1) ?? path.join(here, '..', '..', '..');
  const r = checkFocusSubstance(readTree(root));
  const table = treeAt >= 0 ? routeTable(r, args[treeAt + 1]) : substanceTable(r);
  if (mdAt >= 0) writeFileSync(args[mdAt + 1], table + '\n');
  console.log(table);
  if (r.errors.length) { console.error(r.errors.join('\n')); process.exitCode = 1; }
}
