// Bulk asset redraw (owner answer 169): the scanner. It reads the applied game files of this repository (focus trees,
// ideas, events, country history and English localisation) and writes one deterministic JSON inventory per family:
// every piece of content with the picture it shows today, its own name and text, its realm, and what kind of content
// it is. The manifests (manifest.mjs) are built from these inventories; nothing here writes game files.
//
//   node tools/content/assets_bulk/scan.mjs            writes docs/plans/assets_bulk/data/{focus,idea,event}_inventory.json
//
// Output is sorted and carries no timestamps, so two runs on the same tree give the same bytes.
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, scriptText } from '../lib/clausewitz.mjs';
import { readLocDir } from '../lib/loc_parse.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const OUT = path.join(ROOT, 'docs/plans/assets_bulk/data');

const val = (block, key) => Array.isArray(block) ? block.find(e => e.k === key)?.v : undefined;
const all = (block, key) => Array.isArray(block) ? block.filter(e => e.k === key) : [];
async function readScript(file) { return parse(scriptText(await readFile(file))); }
async function txtFiles(dir) { return existsSync(dir) ? (await readdir(dir)).filter(n => n.endsWith('.txt')).sort() : []; }

// Every string value of a key anywhere under a block (for `icon = { value = X }` style dynamic pictures).
function deepValues(block, key, out = []) {
  if (!Array.isArray(block)) return out;
  for (const e of block) {
    if (e.k === key && typeof e.v === 'string') out.push(e.v);
    // A two-face focus icon is a block of `GFX_x = { trigger }` entries ending in `GFX_y = yes`.
    if (e.k === key && Array.isArray(e.v)) { const v = val(e.v, 'value'); if (v) out.push(v); for (const x of e.v) if (/^GFX_/.test(x.k ?? '')) out.push(x.k); deepValues(e.v, key, out); }
    else if (Array.isArray(e.v)) deepValues(e.v, key, out);
  }
  return out;
}

// Every tag named by tag / original_tag inside a block.
function tagsIn(block, out = new Set()) {
  if (!Array.isArray(block)) return out;
  for (const e of block) {
    if ((e.k === 'tag' || e.k === 'original_tag') && typeof e.v === 'string' && /^[A-Z][A-Z0-9]{2}$/.test(e.v)) out.add(e.v);
    if (Array.isArray(e.v)) tagsIn(e.v, out);
  }
  return out;
}

const clean = s => s == null ? null : String(s).replace(/§./g, '').replace(/£[A-Za-z0-9_|]+£?/g, '').replace(/\s+/g, ' ').trim();

async function loadLoc() {
  const map = new Map();
  // The English files of localisation/replace first: they override the base game's keys (received_attache, "Foreign Captains at
  // Court", was read as unnamed while only localisation/english was read).
  for (const [name, entries] of await readLocDir(path.join(ROOT, 'localisation/replace'))) if (/_l_english\.yml$/.test(name)) for (const e of entries) if (!map.has(e.key)) map.set(e.key, e.value);
  for (const [, entries] of await readLocDir(path.join(ROOT, 'localisation/english'))) for (const e of entries) if (!map.has(e.key)) map.set(e.key, e.value);
  // Expand plain $key$ references one level, so a title that points at another key reads as words.
  const get = k => {
    if (k == null) return null;
    let v = map.get(k);
    if (v == null) return null;
    v = v.replace(/\$([A-Za-z0-9_.]+)\$/g, (m, r) => map.has(r) ? map.get(r) : m);
    return clean(v);
  };
  return get;
}

// ------------------------------------------------------------------------------------------------ focus
async function scanFocus(loc) {
  const dir = path.join(ROOT, 'common/national_focus');
  const shared = new Map();      // shared focus id -> record
  const trees = [];
  const focusRecord = (b, file) => {
    const id = val(b, 'id');
    const icons = deepValues(all(b, 'icon').length ? b.filter(e => e.k === 'icon') : [], 'icon');
    const iconDirect = val(b, 'icon');
    const iconList = typeof iconDirect === 'string' ? [iconDirect] : icons;
    const prereq = [];
    for (const p of all(b, 'prerequisite')) for (const f of all(p.v, 'focus')) prereq.push(f.v);
    const excl = [];
    for (const p of all(b, 'mutually_exclusive')) for (const f of all(p.v, 'focus')) excl.push(f.v);
    return {
      id, file, icon: iconList[0] ?? null, icons: [...new Set(iconList)],
      x: Number(val(b, 'x') ?? 0), y: Number(val(b, 'y') ?? 0), cost: Number(val(b, 'cost') ?? 0),
      prerequisite: prereq, mutually_exclusive: excl,
      name: loc(id), desc: loc(`${id}_desc`),
    };
  };
  for (const name of await txtFiles(dir)) {
    const file = `common/national_focus/${name}`;
    const doc = await readScript(path.join(dir, name));
    for (const e of doc) {
      if (e.k === 'shared_focus' && Array.isArray(e.v)) { const r = focusRecord(e.v, file); shared.set(r.id, r); }
      if (e.k === 'focus_tree' && Array.isArray(e.v)) {
        const id = val(e.v, 'id');
        const tags = [...tagsIn(val(e.v, 'country'))].sort();
        const focuses = all(e.v, 'focus').map(f => focusRecord(f.v, file));
        const sharedRoots = all(e.v, 'shared_focus').map(s => s.v).filter(s => typeof s === 'string');
        trees.push({ id, file, tags, focuses, sharedRoots });
      }
    }
  }
  // A shared focus belongs to a tree when its root is named by the tree, and so do the shared focuses that follow it.
  const children = new Map();
  for (const s of shared.values()) for (const p of s.prerequisite) { if (!children.has(p)) children.set(p, []); children.get(p).push(s.id); }
  const reach = roots => {
    const seen = new Set(); const stack = [...roots];
    while (stack.length) { const id = stack.pop(); if (seen.has(id) || !shared.has(id)) continue; seen.add(id); for (const c of children.get(id) ?? []) stack.push(c); }
    return [...seen].sort();
  };
  const out = trees.map(t => ({
    id: t.id, file: t.file, tags: t.tags,
    focuses: [...t.focuses, ...reach(t.sharedRoots).map(id => ({ ...shared.get(id), shared: true }))].sort((a, b) => a.id < b.id ? -1 : 1),
  })).sort((a, b) => a.id < b.id ? -1 : 1);
  return { trees: out, sharedFocuses: shared.size };
}

// ------------------------------------------------------------------------------------------------ ideas
// Who adds an idea, and how: start (country history), timed (add_timed_idea), lasting (add_ideas in focus, event,
// decision or effect), plus the files that do it.
async function ideaUses() {
  const uses = new Map();
  const note = (idea, kind, file) => {
    if (!uses.has(idea)) uses.set(idea, { start: new Set(), kinds: new Set(), files: new Set() });
    const u = uses.get(idea); u.kinds.add(kind); u.files.add(file);
    return u;
  };
  const walkAdds = (block, file, kind) => {
    if (!Array.isArray(block)) return;
    for (const e of block) {
      if (e.k === 'add_ideas' || e.k === 'swap_ideas' && false) {
        if (typeof e.v === 'string') note(e.v, kind, file);
        else for (const x of e.v) if (x.k == null && typeof x.v === 'string') note(x.v, kind, file);
      }
      if (e.k === 'add_timed_idea' && Array.isArray(e.v)) { const i = val(e.v, 'idea'); if (i) note(i, 'timed', file); }
      if (e.k === 'swap_ideas' && Array.isArray(e.v)) { const i = val(e.v, 'add_idea'); if (i) note(i, kind, file); }
      if (Array.isArray(e.v)) walkAdds(e.v, file, kind);
    }
  };
  // Country history: ideas held at the start.
  const hdir = path.join(ROOT, 'history/countries');
  for (const name of await txtFiles(hdir)) {
    const tag = name.slice(0, 3);
    const doc = await readScript(path.join(hdir, name));
    const visit = block => {
      for (const e of block) {
        if (e.k === 'add_ideas') {
          const list = typeof e.v === 'string' ? [e.v] : e.v.filter(x => x.k == null).map(x => x.v);
          for (const i of list) note(i, 'start', `history/countries/${name}`).start.add(tag);
        }
        if (Array.isArray(e.v) && !/^\d+\.\d+\.\d+$/.test(e.k ?? '')) visit(e.v);
      }
    };
    visit(doc);
  }
  // Scripted effects by name, so the start hook can follow the effects it calls.
  const effects = new Map();
  const edir = path.join(ROOT, 'common/scripted_effects');
  for (const name of await txtFiles(edir)) for (const e of await readScript(path.join(edir, name))) if (Array.isArray(e.v)) effects.set(e.k, { block: e.v, file: `common/scripted_effects/${name}` });
  // The start: every add_ideas reached from on_startup (directly or through scripted effects), with the tag of the
  // TAG = { } block it sits in when there is one.
  const startSeen = new Set();
  const walkStart = (block, file, tag) => {
    if (!Array.isArray(block)) return;
    for (const e of block) {
      const t = /^[A-Z][A-Z0-9]{2}$/.test(e.k ?? '') ? e.k : tag;
      if (e.k === 'add_ideas') {
        const list = typeof e.v === 'string' ? [e.v] : e.v.filter(x => x.k == null).map(x => x.v);
        for (const i of list) { const u = note(i, 'start', file); if (t) u.start.add(t); }
      }
      if (e.k && effects.has(e.k) && e.v === 'yes' && !startSeen.has(e.k)) { startSeen.add(e.k); walkStart(effects.get(e.k).block, effects.get(e.k).file, t); }
      if (Array.isArray(e.v)) walkStart(e.v, file, t);
    }
  };
  const odir = path.join(ROOT, 'common/on_actions');
  for (const name of await txtFiles(odir)) for (const top of await readScript(path.join(odir, name))) {
    if (top.k === 'on_actions' && Array.isArray(top.v)) for (const oa of top.v) if (oa.k === 'on_startup') walkStart(oa.v, `common/on_actions/${name}`, null);
  }
  for (const [sub, kind] of [['common/national_focus', 'focus'], ['events', 'event'], ['common/decisions', 'decision'], ['common/scripted_effects', 'effect'], ['common/on_actions', 'on_action']]) {
    const dir = path.join(ROOT, sub);
    const files = sub === 'common/decisions' ? [...(await txtFiles(dir)), ...(await txtFiles(path.join(dir, 'categories'))).map(n => `categories/${n}`)] : await txtFiles(dir);
    for (const name of files) walkAdds(await readScript(path.join(dir, name)), `${sub}/${name}`, kind);
  }
  return uses;
}

async function scanIdeas(loc) {
  const dir = path.join(ROOT, 'common/ideas');
  const uses = await ideaUses();
  const ideas = [];
  for (const name of await txtFiles(dir)) {
    const file = `common/ideas/${name}`;
    const doc = await readScript(path.join(dir, name));
    for (const top of doc.filter(e => e.k === 'ideas' && Array.isArray(e.v))) {
      for (const cat of top.v.filter(e => Array.isArray(e.v))) {
        const isLaw = val(cat.v, 'law') === 'yes';
        for (const idea of cat.v.filter(e => Array.isArray(e.v) && !['law', 'use_list_view'].includes(e.k))) {
          const b = idea.v;
          const pic = val(b, 'picture');
          const u = uses.get(idea.k);
          const kinds = u ? [...u.kinds].sort() : [];
          const kind = cat.k === 'hidden_ideas' ? 'hidden'
            : isLaw ? 'law'
            : kinds.includes('start') ? 'start_spirit'
            : kinds.length && kinds.every(k => k === 'timed') ? 'timed'
            : kinds.length ? 'lasting'
            : 'unreferenced';
          ideas.push({
            id: idea.k, file, category: cat.k, kind, adders: kinds,
            start_tags: u ? [...u.start].sort() : [],
            from_files: u ? [...u.files].sort().slice(0, 6) : [],
            tags: [...tagsIn(val(b, 'allowed'))].sort(),
            picture: pic ? `GFX_idea_${pic}` : `GFX_idea_${idea.k}`,
            picture_key: pic ?? null,
            name: loc(idea.k), desc: loc(`${idea.k}_desc`),
          });
        }
      }
    }
  }
  return ideas.sort((a, b) => a.id < b.id ? -1 : 1);
}

// ------------------------------------------------------------------------------------------------ events
const EVENT_KEYS = ['country_event', 'news_event', 'state_event', 'unit_leader_event', 'operative_leader_event'];

function firedEvents(block, out = new Set()) {
  if (!Array.isArray(block)) return out;
  for (const e of block) {
    if (EVENT_KEYS.includes(e.k)) {
      if (typeof e.v === 'string') out.add(e.v);
      else { const id = val(e.v, 'id'); if (id) out.add(id); }
    }
    if (Array.isArray(e.v)) firedEvents(e.v, out);
  }
  return out;
}

async function scanEvents(loc) {
  const dir = path.join(ROOT, 'events');
  const events = [];
  for (const name of await txtFiles(dir)) {
    const file = `events/${name}`;
    const doc = await readScript(path.join(dir, name));
    for (const e of doc.filter(x => EVENT_KEYS.includes(x.k) && Array.isArray(x.v))) {
      const b = e.v;
      const id = val(b, 'id');
      const pics = [];
      for (const p of all(b, 'picture')) { if (typeof p.v === 'string') pics.push(p.v); else for (const v of deepValues([p], 'picture')) pics.push(v); }
      const titleKey = typeof val(b, 'title') === 'string' ? val(b, 'title') : deepValues(all(b, 'title'), 'text')[0] ?? `${id}.t`;
      const descKey = typeof val(b, 'desc') === 'string' ? val(b, 'desc') : deepValues(all(b, 'desc'), 'text')[0] ?? `${id}.d`;
      const fires = new Set();
      for (const part of b.filter(x => ['option', 'immediate', 'after'].includes(x.k))) firedEvents(part.v, fires);
      fires.delete(id);
      events.push({
        id, file, type: e.k, namespace: String(id).split('.')[0],
        hidden: val(b, 'hidden') === 'yes', major: val(b, 'major') === 'yes',
        triggered_only: val(b, 'is_triggered_only') === 'yes', mtth: all(b, 'mean_time_to_happen').length > 0,
        fire_only_once: val(b, 'fire_only_once') === 'yes',
        pictures: [...new Set(pics)], tags: [...tagsIn(all(b, 'trigger').map(t => t))].sort(),
        fires: [...fires].sort(),
        title: loc(titleKey), desc: loc(descKey)?.slice(0, 600) ?? null,
        options: all(b, 'option').map(o => loc(val(o.v, 'name'))).filter(Boolean).slice(0, 4),
      });
    }
  }
  // Who fires each event, from events, focuses, decisions, scripted effects and on_actions.
  const firedBy = new Map();
  for (const ev of events) for (const t of ev.fires) { if (!firedBy.has(t)) firedBy.set(t, new Set()); firedBy.get(t).add(`event:${ev.id}`); }
  for (const [sub, kind] of [['common/national_focus', 'focus'], ['common/decisions', 'decision'], ['common/scripted_effects', 'effect'], ['common/on_actions', 'on_action']]) {
    const d = path.join(ROOT, sub);
    for (const name of await txtFiles(d)) {
      const doc = await readScript(path.join(d, name));
      // Remember which top-level block fires it (an on_action name, a focus id, a decision name).
      const visit = (block, owner) => {
        for (const e of block) {
          if (EVENT_KEYS.includes(e.k)) {
            const t = typeof e.v === 'string' ? e.v : val(e.v, 'id');
            if (t) { if (!firedBy.has(t)) firedBy.set(t, new Set()); firedBy.get(t).add(`${kind}:${owner}`); }
          }
          if (e.k === 'events' && Array.isArray(e.v)) for (const x of e.v) if (x.k == null && typeof x.v === 'string') { if (!firedBy.has(x.v)) firedBy.set(x.v, new Set()); firedBy.get(x.v).add(`${kind}:${owner}`); }
          if (Array.isArray(e.v)) visit(e.v, owner);
        }
      };
      for (const top of doc) if (Array.isArray(top.v)) {
        if (kind === 'on_action' && top.k === 'on_actions') for (const oa of top.v) { if (Array.isArray(oa.v)) visit(oa.v, oa.k); }
        else if (kind === 'focus') for (const f of [...all(top.v, 'focus'), ...(top.k === 'shared_focus' ? [top] : [])]) visit(f.v, val(f.v, 'id'));
        else visit(top.v, top.k);
      }
    }
  }
  for (const ev of events) ev.fired_by = [...(firedBy.get(ev.id) ?? [])].sort().slice(0, 8);
  // Stories: events joined by one firing another, within their namespace (union-find).
  const parent = new Map(events.map(e => [e.id, e.id]));
  const find = x => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
  const byId = new Map(events.map(e => [e.id, e]));
  for (const ev of events) for (const t of ev.fires) if (byId.has(t) && byId.get(t).namespace === ev.namespace) { const a = find(ev.id), b = find(t); if (a !== b) parent.set(a < b ? b : a, a < b ? a : b); }
  for (const ev of events) ev.story = find(ev.id);
  return events.sort((a, b) => a.id < b.id ? -1 : 1);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const loc = await loadLoc();
  const focus = await scanFocus(loc);
  const ideas = await scanIdeas(loc);
  const events = await scanEvents(loc);
  const write = (n, d) => writeFile(path.join(OUT, n), JSON.stringify(d, null, 1) + '\n');
  await write('focus_inventory.json', focus);
  await write('idea_inventory.json', ideas);
  await write('event_inventory.json', events);
  const nf = focus.trees.reduce((s, t) => s + t.focuses.length, 0);
  const fi = new Set(focus.trees.flatMap(t => t.focuses.map(f => f.icon)));
  const vis = events.filter(e => !e.hidden);
  console.log(`focus: ${focus.trees.length} trees, ${nf} focus placements, ${fi.size} icons`);
  console.log(`ideas: ${ideas.length}, ${new Set(ideas.map(i => i.picture)).size} pictures`);
  console.log(`events: ${events.length} (${vis.length} visible), ${new Set(vis.flatMap(e => e.pictures)).size} pictures`);
}

main().catch(e => { console.error(e); process.exit(1); });
