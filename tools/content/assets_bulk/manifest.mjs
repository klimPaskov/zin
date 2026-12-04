// Bulk asset redraw (owner answer 169): the manifest builder. It reads the inventories written by scan.mjs and the design
// data, and writes one manifest per family under docs/plans/assets_bulk/: what picture each piece of content needs, the
// brief seed drawn from the content's own name and text, its realm, people and region, and its priority by when a player
// first sees it. Deterministic: sorted output, no timestamps.
//
//   node tools/content/assets_bulk/scan.mjs && node tools/content/assets_bulk/manifest.mjs
//
// The rules it applies (docs/plans/assets_bulk/README.md):
//   focus  (answer 174) every unique tree has its own icon per focus; a focus a regional tree copies from a shared tree shows the
//          shared tree's icon; the library holds only the genuinely general focuses (icon_shares.json general_focus); no icon
//          repeats inside a tree; Aenor's accepted badges are kept (K195).
//   idea   start spirits, laws, lasting spirits and unreferenced visible ideas each get their own picture; timed focus rewards
//          share a themed set (one picture per theme, the theme being the reward's current picture subject).
//   event  every story event gets its own picture, except outcomes of one moment (siblings fired by the same event), which
//          share a beat; flavour events (the scheduled lore flavour pool and repeating random events) share a generic set
//          per region and theme.
//   priority 1 the first hours (start spirits, laws, opening events, the first rows of the major trees), 2 the rest of the
//          major realms, 3 regional realms and world stories, 4 shared trees and the late game.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DIR = path.join(ROOT, 'docs/plans/assets_bulk');
const DATA = path.join(DIR, 'data');
const json = p => JSON.parse(readFileSync(p, 'utf8'));
const write = (name, data) => writeFileSync(path.join(DIR, name), JSON.stringify(data, null, 1) + '\n');

export const MAJOR_TREES = ['aenor', 'lerendor', 'magical_forest', 'worshipdom', 'mirolon', 'goldoroth', 'gala', 'gunwaith', 'noris', 'coldor', 'volgan', 'stabilo', 'zol'];
// Trees whose own icons are kept as drawn (K195: Aenor's painted badges are the standard).
const KEPT_TREES = ['aenor'];
// Trees with own icons that K195 sends back for a redraw in the one hand.
const REDRAW_OWN = ['lerendor', 'regional_oxur'];
// Rows of a major tree a player meets in the first hours.
const FIRST_ROWS = 2;
// Namespaces of the late game (endings, the last war, the fall): seen last.
const LATE_NS = /^zin_(ending|lastwar|fall|epilogue|world_reach)/;
const SHEET = { focus: 12, idea: 12, event: 4 };

const inv = {
  focus: json(path.join(DATA, 'focus_inventory.json')),
  idea: json(path.join(DATA, 'idea_inventory.json')),
  event: json(path.join(DATA, 'event_inventory.json')),
};
const roster = json(path.join(ROOT, 'tools/content/data/world/roster.json'));
const realms = new Map((roster.realms ?? []).map(r => [r.tag, r]));
const realmOf = tag => realms.get(tag);
const treeKey = id => id.replace(/^zin_/, '');

// Catalog concept families (docs/plans/zin-art/k195_one_hand.md, "Which frame goes with which kind of focus").
function catalogFamilies() {
  const md = readFileSync(path.join(ROOT, 'docs/plans/zin-art/k195_one_hand.md'), 'utf8');
  const out = new Map();
  const NAME = { 'Court': 'court', 'War': 'war', 'Dark powers': 'dark', 'Trade and sea': 'sea', 'Faith': 'faith', 'Old powers': 'old', 'Craft and land': 'craft', 'Far roads': 'far', 'Lore': 'lore' };
  for (const line of md.split('\n')) {
    const m = /^\| (Court|War|Dark powers|Trade and sea|Faith|Old powers|Craft and land|Far roads|Lore) \| \d+ \| (.+) \|$/.exec(line);
    if (!m) continue;
    for (const k of m[2].matchAll(/`([a-z0-9_]+)`/g)) out.set(k[1], NAME[m[1]]);
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ focus
function focusManifest() {
  const fams = catalogFamilies();
  // Focuses a regional tree copies from a shared tree (design `copy` blocks, lib/focus_model.mjs expandCopies): they show the shared
  // tree's own icons, so they need none of their own (answer 174).
  const design = new Map();
  for (const n of readdirSync(path.join(ROOT, 'docs/design/focus')).filter(f => f.endsWith('.json'))) {
    const d = json(path.join(ROOT, 'docs/design/focus', n));
    design.set(d.id, d);
  }
  const copied = new Map();   // tree key -> Map(copied focus key -> 'shared_tree__key')
  for (const d of design.values()) for (const cp of d.copy ?? []) {
    const src = design.get(cp.from);
    if (!src) continue;
    if (!copied.has(d.id)) copied.set(d.id, new Map());
    for (const f of src.focuses.filter(x => x.module === cp.module)) copied.get(d.id).set(f.key, `${cp.from}__${f.key}`);
  }
  // Genuinely general focuses (icon_shares.json general_focus: the same name and template in two or more trees) are the library.
  const shares = json(path.join(ROOT, 'tools/content/data/ui/icon_shares.json'));
  const general = new Map();
  for (const s of shares.shares ?? []) if (s.kind === 'general_focus') for (const c of s.concepts) general.set(c.replace(/^focus:/, ''), s.id.replace(/^general_focus:/, 'general_'));
  const trees = inv.focus.trees.map(t => {
    const key = treeKey(t.id);
    const tier = MAJOR_TREES.includes(key) ? 'major' : key.startsWith('shared_') ? 'shared' : 'regional';
    return { ...t, key, tier, mode: KEPT_TREES.includes(key) ? 'kept' : 'own' };
  });
  const own = [], library = new Map(), assignment = {};
  let copiedCount = 0;
  for (const t of trees) {
    const top = Math.min(...t.focuses.map(f => f.y));
    const cp = copied.get(t.key) ?? new Map();
    for (const f of t.focuses) {
      const fkey = f.id.replace(`zin_${t.key}_`, '');
      if (cp.has(fkey)) { assignment[f.id] = cp.get(fkey); copiedCount++; continue; }
      const g = general.get(f.id);
      if (g) {
        if (!library.has(g)) library.set(g, { key: g, family: null, trees: new Set(), names: new Set(), concept: f.icon });
        const l = library.get(g); l.trees.add(t.key); l.names.add(f.name);
        assignment[f.id] = g;
        continue;
      }
      const k = `${t.key}__${fkey}`;
      assignment[f.id] = k;
      if (t.mode === 'kept') continue;
      own.push({
        key: k, tree: t.key, tier: t.tier, focus: f.id, current: f.icon, name: f.name, desc: f.desc?.slice(0, 400) ?? null, tags: t.tags,
        priority: t.tier === 'major' && f.y - top < FIRST_ROWS ? 1 : t.tier === 'major' ? 2 : t.tier === 'regional' ? 3 : 4,
      });
    }
  }
  // No icon may repeat inside a tree: a general group used twice in one tree would break it.
  const repeats = [];
  for (const t of trees) {
    const seen = new Map();
    for (const f of t.focuses) { const a = assignment[f.id]; if (!a) continue; seen.set(a, (seen.get(a) ?? 0) + 1); }
    for (const [a, n] of seen) if (n > 1) repeats.push({ tree: t.key, icon: a, uses: n });
  }
  const lib = [...library.values()].sort((a, b) => (a.key < b.key ? -1 : 1)).map(l => {
    const concept = String(l.concept).replace(/^GFX_focus_zin_/, '');
    return { key: l.key, family: fams.get(concept) ?? null, current: l.concept, trees: [...l.trees].sort(), sample_names: [...l.names].sort().slice(0, 6), priority: [...l.trees].some(x => MAJOR_TREES.includes(x)) ? 2 : 3 };
  });
  return {
    rules: 'answer 174: every unique tree has its own icon per focus; a focus a regional tree copies from a shared tree shows the shared tree\'s icon; the library holds only the genuinely general focuses (the same name and template in two or more trees, icon_shares.json); no icon repeats inside a tree; Aenor kept (K195)',
    totals: {
      trees: trees.length, placements: trees.reduce((s, t) => s + t.focuses.length, 0), copied_placements: copiedCount,
      own_pictures: own.length, library_pictures: lib.length, kept_trees: KEPT_TREES, repeats_in_a_tree: repeats.length,
      sheets: Math.ceil(own.length / SHEET.focus) + Math.ceil(lib.length / SHEET.focus),
      own_by_tier: { major: own.filter(o => o.tier === 'major').length, regional: own.filter(o => o.tier === 'regional').length, shared: own.filter(o => o.tier === 'shared').length },
    },
    trees: trees.map(t => ({ id: t.id, key: t.key, tier: t.tier, mode: t.mode, tags: t.tags, focuses: t.focuses.length, copied: (copied.get(t.key)?.size ?? 0), icons_today: new Set(t.focuses.map(f => f.icon)).size })),
    repeats, own: own.sort((a, b) => a.priority - b.priority || (a.key < b.key ? -1 : 1)), library: lib, assignment,
  };
}

// ------------------------------------------------------------------------------------------------ idea
function ideaManifest() {
  const vis = inv.idea.filter(i => i.kind !== 'hidden');
  const unique = [], themed = new Map();
  for (const i of vis) {
    const tags = i.start_tags.length ? i.start_tags : i.tags;
    const majorTree = MAJOR_TREES.find(t => i.id.startsWith(`zin_${t}_`));
    const people = [...new Set(tags.map(t => realmOf(t)?.people).filter(Boolean))].sort();
    const region = [...new Set(tags.map(t => realmOf(t)?.region).filter(Boolean))].sort();
    if (i.kind === 'timed') {
      const theme = i.picture.replace(/^GFX_idea_(zin_)?/, '').replace(/^round_/, '');
      if (!themed.has(theme)) themed.set(theme, []);
      themed.get(theme).push({ id: i.id, name: i.name });
      continue;
    }
    unique.push({
      key: i.id.replace(/^zin_/, ''), id: i.id, kind: i.kind, category: i.category, current: i.picture,
      name: i.name, desc: i.desc?.slice(0, 400) ?? null, tags: tags.slice(0, 8), people, region,
      frame: i.kind === 'law' ? 'round (K156)' : 'none (K156)',
      priority: ['start_spirit', 'law'].includes(i.kind) ? 1 : majorTree ? 2 : /_(shared|common)_/.test(i.id) ? 4 : 3,
    });
  }
  const sets = [...themed.entries()].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([theme, ideas]) => ({ key: `timed__${theme}`, theme, ideas: ideas.length, sample: ideas.slice(0, 6).map(x => x.name), priority: 3 }));
  const pc = p => unique.filter(u => u.priority === p).length;
  return {
    rules: 'start spirits, laws, lasting spirits and visible unreferenced ideas each get their own picture (laws keep a round frame, spirits none, K156); timed focus rewards share one picture per theme',
    totals: { visible: vis.length, unique: unique.length, themed_sets: sets.length, timed_ideas: vis.filter(i => i.kind === 'timed').length, by_priority: { 1: pc(1), 2: pc(2), 3: pc(3), 4: pc(4) }, sheets: Math.ceil((unique.length + sets.length) / SHEET.idea) },
    unique: unique.sort((a, b) => a.priority - b.priority || (a.id < b.id ? -1 : 1)), themed_sets: sets,
  };
}

// ------------------------------------------------------------------------------------------------ event
function eventManifest() {
  const all = inv.event;
  const byId = new Map(all.map(e => [e.id, e]));
  // Distance from the start: events fired by on_startup are 0, the events they fire 1, and so on (hidden events pass it on).
  const dist = new Map();
  const queue = all.filter(e => e.fired_by.some(f => f === 'on_action:on_startup')).map(e => [e.id, 0]);
  while (queue.length) {
    const [id, d] = queue.shift();
    if (dist.has(id) && dist.get(id) <= d) continue;
    dist.set(id, d);
    for (const t of byId.get(id)?.fires ?? []) if (byId.has(t)) queue.push([t, d + 1]);
  }
  // Major-tree focuses of the first rows, which fire opening events.
  const firstFocus = new Set();
  for (const t of inv.focus.trees) if (MAJOR_TREES.includes(treeKey(t.id))) {
    const top = Math.min(...t.focuses.map(f => f.y));
    for (const f of t.focuses) if (f.y - top < FIRST_ROWS) firstFocus.add(f.id);
  }
  const vis = all.filter(e => !e.hidden);
  const isFlavour = e => e.fired_by.some(f => /flavour/.test(f)) || (e.mtth && !e.fire_only_once && !e.fires.length);
  const nsMajor = ns => MAJOR_TREES.some(t => ns === `zin_${t}` || ns.startsWith(`zin_${t}_`)) || ['zin_reign', 'zin_einar', 'zin_leren'].includes(ns);
  // Beats: outcomes of one moment (siblings fired by the same visible event) share a picture; every other story event is its own beat.
  const beatOf = new Map();
  for (const e of vis) {
    if (isFlavour(e)) continue;
    const parents = e.fired_by.filter(f => f.startsWith('event:')).map(f => f.slice(6)).filter(p => byId.has(p) && !byId.get(p).hidden).sort();
    const sibs = parents.length === 1 ? byId.get(parents[0]).fires.filter(s => byId.has(s) && !byId.get(s).hidden && !isFlavour(byId.get(s))) : [];
    beatOf.set(e.id, sibs.length > 1 && !e.fires.some(f => sibs.includes(f)) ? `${parents[0]}>outcome` : e.id);
  }
  const beats = new Map();
  for (const e of vis) {
    if (isFlavour(e)) continue;
    const b = beatOf.get(e.id);
    if (!beats.has(b)) beats.set(b, []);
    beats.get(b).push(e);
  }
  // Pictures used by exactly one beat already belong to that story (court_feast on Aenor's feast): such a beat keeps its picture.
  const picBeats = new Map();
  for (const [key, evs] of beats) for (const p of new Set(evs.flatMap(e => e.pictures))) { if (!picBeats.has(p)) picBeats.set(p, new Set()); picBeats.get(p).add(key); }
  for (const e of vis) if (isFlavour(e)) for (const p of e.pictures) { if (!picBeats.has(p)) picBeats.set(p, new Set()); picBeats.get(p).add(`flavour:${e.id}`); }
  const story = [...beats.entries()].map(([key, evs]) => {
    const e0 = evs[0];
    const opening = evs.some(e => (dist.get(e.id) ?? 99) <= 3 || e.fired_by.some(f => firedFirst(f, firstFocus)));
    const late = LATE_NS.test(e0.namespace);
    const tags = [...new Set(evs.flatMap(e => e.tags))].sort();
    return {
      key: key.replace(/[.>]/g, '_'), events: evs.map(e => e.id), namespace: e0.namespace, story: e0.story, type: e0.type,
      current: [...new Set(evs.flatMap(e => e.pictures))], title: e0.title, desc: e0.desc?.slice(0, 500) ?? null,
      options: e0.options, tags: tags.slice(0, 6), region: [...new Set(tags.map(t => realmOf(t)?.region).filter(Boolean))].sort(),
      fired_by: e0.fired_by.slice(0, 4),
      has_own: evs.every(e => e.pictures.length > 0 && e.pictures.every(p => picBeats.get(p)?.size === 1)),
      priority: opening ? 1 : late ? 4 : nsMajor(e0.namespace) ? 2 : 3,
      canvas: e0.type === 'news_event' ? 'news 397x153 (cut from the event picture)' : 'event 420x352',
    };
  }).sort((a, b) => a.priority - b.priority || (a.key < b.key ? -1 : 1));
  // Flavour: one generic picture per region and theme (theme = the subject of the current generic picture).
  const flav = new Map();
  for (const e of vis.filter(isFlavour)) {
    const theme = (e.pictures[0] ?? 'GFX_zin_evt_generic').replace(/^GFX_zin_evt_(generic_)?/, '');
    const region = [...new Set(e.tags.map(t => realmOf(t)?.region).filter(Boolean))][0] ?? 'any';
    const k = `${region}__${theme}`;
    if (!flav.has(k)) flav.set(k, { key: `flavour__${k}`, region, theme, events: [] });
    flav.get(k).events.push(e.id);
  }
  const flavour = [...flav.values()].sort((a, b) => a.key < b.key ? -1 : 1).map(f => ({ ...f, priority: 3 }));
  const pc = p => story.filter(s => s.priority === p).length;
  return {
    rules: 'each story event its own picture, outcomes of one moment share a beat; flavour events share one picture per region and theme',
    totals: { visible: vis.length, beats_with_own_picture: story.filter(s => s.has_own).length, story_events: vis.filter(e => !isFlavour(e)).length, beats: story.length, flavour_events: vis.filter(isFlavour).length, flavour_sets: flavour.length, by_priority: { 1: pc(1), 2: pc(2), 3: pc(3), 4: pc(4) }, sheets: Math.ceil((story.filter(s => !s.has_own).length + flavour.length) / SHEET.event) },
    beats: story, flavour,
  };
}
function firedFirst(f, firstFocus) { return f.startsWith('focus:') && firstFocus.has(f.slice(6)); }

const focus = focusManifest(), idea = ideaManifest(), event = eventManifest();
write('focus_manifest.json', focus);
write('idea_manifest.json', idea);
write('event_manifest.json', event);
console.log('focus', JSON.stringify(focus.totals));
console.log('idea', JSON.stringify(idea.totals));
console.log('event', JSON.stringify(event.totals));
