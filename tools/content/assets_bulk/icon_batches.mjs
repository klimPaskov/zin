// Bulk asset redraw, icon families in production (the lead's order of 23 November 2026, after the owner approved every family's
// first ten in answer 179): plans a family's production sheets from the mod's own entries and writes them as lane batches in the
// icon method of batch.mjs. Each entry with a localised name gets one icon; entries that share a name share one icon (the first
// entry's id is the key, the others are listed in `also`). The approved first-ten items are left out. Sheets hold one item each
// (owner answer 232, one_asset.mjs); a batch keeps a realm's or file's items together so a lane's subjects stay in one context,
// and batches are dealt round the lanes.
// The lanes write the subjects (LANES step 2a) into each batch's subjects file; the family's style anchor and gate come from
// icon_style_calibrate.mjs.
//
//   node tools/content/assets_bulk/icon_batches.mjs <family> <first batch id> <icons per batch> <lane> [lane ...]
//   node tools/content/assets_bulk/icon_batches.mjs <family> --list            prints the family's entries, nothing written
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSpec } from './icon_sheets.mjs';
import { singles } from './one_asset.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const BATCHES = path.join(ROOT, 'docs/plans/assets_bulk/batches');
const walk = d => (existsSync(d) ? readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; }) : []);

// English localisation, the replace folder included (it carries the names of overridden base-game entries).
let LOC = null;
export function loc() {
  if (LOC) return LOC;
  LOC = new Map();
  for (const f of walk(path.join(ROOT, 'localisation')).filter(f => f.endsWith('.yml') && /english|_en_/i.test(path.basename(f)))) {
    for (const line of readFileSync(f, 'utf8').split('\n')) { const m = line.match(/^\s*([A-Za-z0-9_.\-]+):\d*\s*"(.*)"\s*$/); if (m) LOC.set(m[1], m[2]); }
  }
  // A name given only as a scripted-localisation call ("[ROOT.GetDeepKaliothTitle]") reads as the call's default text: the text
  // block without a trigger, or its first one (the six deep-past and Afrit categories read as unnamed before, 23 November 2026).
  const defined = new Map();
  for (const f of walk(path.join(ROOT, 'common/scripted_localisation')).filter(f => f.endsWith('.txt'))) {
    const t = readFileSync(f, 'latin1').replace(/#[^\n]*/g, '');
    for (const block of t.split(/defined_text\s*=\s*\{/).slice(1)) {
      const name = block.match(/^\s*name\s*=\s*"?([A-Za-z0-9_]+)/)?.[1];
      const texts = [...block.matchAll(/text\s*=\s*\{([\s\S]*?localization_key\s*=\s*"?([A-Za-z0-9_.\-]+)"?[\s\S]*?)\}/g)].map(m => ({ trig: /trigger\s*=/.test(m[1]), key: m[2] }));
      if (name && texts.length && !defined.has(name)) defined.set(name, (texts.find(x => !x.trig) ?? texts[0]).key);
    }
  }
  for (const [k, v] of LOC) {
    const call = v.match(/^\s*\[(?:[A-Za-z]+\.)?([A-Za-z0-9_]+)\]\s*$/)?.[1];
    const key = call && defined.get(call);
    if (key && LOC.has(key)) LOC.set(k, LOC.get(key));
  }
  return LOC;
}
const clean = s => (s ?? '').replace(/§[A-Za-z!]|£\w+|\$[^$]*\$|\[[^\]]*\]|\\n/g, ' ').replace(/\s+/g, ' ').trim();

// The blocks at one depth of a Clausewitz file: [{ id, parent }].
function blocks(file, depth) {
  const t = readFileSync(file, 'latin1').replace(/#[^\n]*/g, '');
  const out = [], stack = [];
  const re = /([A-Za-z0-9_.\-]+)\s*=\s*\{|\{|\}/g; let m;
  while ((m = re.exec(t))) {
    if (m[0] === '}') { stack.pop(); continue; }
    const id = m[0] === '{' ? null : m[1];
    if (id && stack.length === depth) out.push({ id, parent: stack[0] ?? null });
    stack.push(id);
  }
  return out;
}
const SKIP = new Set(['allowed', 'allow', 'available', 'visible', 'modifier', 'ai_will_do', 'complete_effect', 'remove_effect', 'cost', 'target_trigger', 'targets', 'on_map_area', 'icon', 'picture', 'priority', 'cancel_trigger', 'activation', 'custom_cost_trigger', 'state_target', 'target_array', 'targeted_modifier', 'days_remove', 'fire_only_once', 'war_with_on_remove']);

// Each family's entries: [{ id, realm }].
const READERS = {
  decision: () => walk(path.join(ROOT, 'common/decisions')).filter(f => f.endsWith('.txt') && !f.includes('categories')).flatMap(f => blocks(f, 1).map(b => ({ id: b.id, realm: b.parent }))),
  decision_category_icon: () => walk(path.join(ROOT, 'common/decisions/categories')).filter(f => f.endsWith('.txt')).flatMap(f => blocks(f, 0).map(b => ({ id: b.id, realm: path.basename(f, '.txt') }))),
  state_modifier: () => walk(path.join(ROOT, 'common/dynamic_modifiers')).filter(f => f.endsWith('.txt')).flatMap(f => blocks(f, 0).map(b => ({ id: b.id, realm: path.basename(f, '.txt') }))),
  operation_icon: () => walk(path.join(ROOT, 'common/operations')).filter(f => f.endsWith('.txt')).flatMap(f => blocks(f, 0).map(b => ({ id: b.id, realm: path.basename(f, '.txt') }))),
  agency_upgrade: () => walk(path.join(ROOT, 'common/intelligence_agency_upgrades')).filter(f => f.endsWith('.txt')).flatMap(f => blocks(f, 1).filter(b => /^upgrade_|_upgrade|^zin_/.test(b.id)).map(b => ({ id: b.id, realm: b.parent }))),
  // Commander traits: the leader_traits of common/unit_leader (each shows as GFX_trait_<id>).
  commander_trait: () => walk(path.join(ROOT, 'common/unit_leader')).filter(f => f.endsWith('.txt')).flatMap(f => blocks(f, 1).filter(b => b.parent === 'leader_traits').map(b => ({ id: b.id, realm: path.basename(f, '.txt') }))),
  // Officer corps spirits: the ideas of common/ideas/zin_officer_corps.txt (ideas = { <category> = { <id> = { ... } } }).
  officer_corps_spirit: () => blocks(path.join(ROOT, 'common/ideas/zin_officer_corps.txt'), 2).map(b => ({ id: b.id, realm: 'officer_corps' })),
  special_project_icon: () => walk(path.join(ROOT, 'common/special_projects/projects')).filter(f => f.endsWith('.txt')).flatMap(f => blocks(f, 0).map(b => ({ id: b.id, realm: path.basename(f, '.txt') }))),
};

export function entries(family) {
  const read = READERS[family];
  if (!read) throw new Error(`no entry reader for ${family}; known: ${Object.keys(READERS).join(', ')}`);
  const L = loc();
  const seen = new Set();
  return read().filter(e => !SKIP.has(e.id) && !seen.has(e.id) && seen.add(e.id)).map(e => ({ ...e, name: clean(L.get(e.id)) || null, text: clean(L.get(`${e.id}_desc`)) || null }));
}

export function planFamily(family, { exclude = new Set() } = {}) {
  const fam = loadSpec().families.find(f => f.id === family);
  if (!fam) throw new Error(`no family ${family} in first_ten_families.json`);
  const done = new Set([...fam.items.map(i => i.key), ...exclude]);
  // One icon per distinct name; an entry without a name is reported, never invented.
  const groups = new Map(), unnamed = [];
  for (const e of entries(family)) {
    if (done.has(e.id)) continue;
    if (!e.name) { unnamed.push(e.id); continue; }
    const k = e.name.toLowerCase();
    if (!groups.has(k)) groups.set(k, { key: e.id, name: e.name, text: e.text, realm: e.realm, also: [] });
    else groups.get(k).also.push(e.id);
  }
  const items = [...groups.values()].filter(g => !done.has(g.key)).sort((a, b) => (a.realm ?? '').localeCompare(b.realm ?? '') || a.key.localeCompare(b.key));
  // Owner answer 232: one icon per request, so every sheet holds one item (one_asset.mjs).
  return { fam, sheets: singles(items), unnamed };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [family, first, perBatch, ...lanes] = process.argv.slice(2);
  if (first === '--list') { const p = planFamily(family); console.log(JSON.stringify({ items: p.sheets.flat().length, sheets: p.sheets.length, unnamed: p.unnamed }, null, 1)); process.exit(0); }
  if (!family || !/^b\d{3}$/.test(first ?? '') || !Number(perBatch) || !lanes.length) { console.log('usage: icon_batches.mjs <family> <first batch id> <icons per batch> <lane> [lane ...] | <family> --list'); process.exit(1); }
  const { sheets, unnamed } = planFamily(family);
  let n = Number(first.slice(1)), made = [];
  for (let i = 0, b = 0; i < sheets.length; i += Number(perBatch), b++) {
    const id = `b${String(n++).padStart(3, '0')}`;
    if (existsSync(path.join(BATCHES, `${id}.json`))) throw new Error(`${id} exists already`);
    const chunk = sheets.slice(i, i + Number(perBatch)).map((items, j) => ({ sheet: `${family.replace(/_/g, '-')}-${String(i + j + 1).padStart(2, '0')}`, keys: items.map(x => x.key), items }));
    writeFileSync(path.join(BATCHES, `${id}.json`), JSON.stringify({ batch: id, lane: lanes[b % lanes.length], family, method: 'icon', single: true, note: `Production of ${family} after the approved first ten (answer 179): the family's first-ten sheet is the style anchor and its gate bounds hold every sheet (icon_style_calibrate.mjs). One icon per request (answer 232). Write a subject for every item (LANES step 2a) into ${id}.subjects.json.`, sheets: chunk }, null, 1) + '\n');
    made.push(`${id} ${lanes[b % lanes.length]} ${chunk.map(c => `${c.sheet}(${c.keys.length})`).join(' ')}`);
  }
  console.log(made.join('\n'));
  if (unnamed.length) console.log(`no localised name, left out: ${unnamed.join(', ')}`);
}
