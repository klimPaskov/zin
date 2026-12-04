// Shared helpers of the focus compiler and its checks: tree files, compiled ids, event numbers, absolute focus
// positions, effect and condition walkers, and the expansion of `copy` blocks (decision F1). Nothing here writes.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export const prefixOf = tree => `zin_${tree.id}_`;
export const prefixesOf = tree => [prefixOf(tree), ...(tree.name_prefixes ?? [])];
export const namespaceOf = tree => tree.event_namespace ?? `zin_${tree.id}`;
export const isFull = ref => ref.startsWith('zin_');

export const focusId = (tree, key) => `${prefixOf(tree)}${key}`;
export const spiritId = (tree, ref) => isFull(ref) ? ref : `${prefixOf(tree)}${ref}`;
export const opinionId = (tree, ref) => isFull(ref) ? ref : `${prefixOf(tree)}${ref}`;
export const helperId = tree => `${prefixOf(tree)}opinion`;
// The text of an opinion modifier that names none: its key in title case.
export const titleCase = key => key.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');

// Event numbers: explicit `n` on every event, or 1..k in file order when none carries it. An id is namespace.(base + n).
export function eventNumbers(tree) {
  const out = new Map(), keys = Object.keys(tree.events ?? {});
  keys.forEach((k, i) => out.set(k, 'n' in tree.events[k] ? tree.events[k].n : i + 1));
  return out;
}
export function eventId(tree, ref, numbers = eventNumbers(tree)) {
  if (ref.includes('.')) return ref;
  if (!numbers.has(ref)) return `${namespaceOf(tree)}.?${ref}`;
  return `${namespaceOf(tree)}.${(tree.event_base ?? 0) + numbers.get(ref)}`;
}
export const ownEventIds = tree => { const n = eventNumbers(tree); return new Map(Object.keys(tree.events ?? {}).map(k => [k, eventId(tree, k, n)])); };

// ------------------------------------------------------------------------------------------------ realms of a tree
// ctx: { roster: country table rows (name, tag, people, focusTree), additions: roster additions rows (name, tag, people) }.
// The realms a tree serves, name -> tag: its countries; and, for a tree that names kinds, every roster realm whose focusTree is
// the tree and every addition whose people is one of the kinds (a realm moves from the additions to the realms once its package
// exists, so the tree keeps loading for it).
export function treeRealms(tree, ctx) {
  const roster = ctx.roster ?? [], out = new Map(), byName = new Map([...(ctx.additions ?? []), ...roster].map(c => [c.name, c]));
  for (const n of tree.countries ?? []) if (byName.get(n)?.tag) out.set(n, byName.get(n).tag);
  // a realm that came from the roster additions names its tree in its row (focusTree): a tree of men's or elves' realms serves it without listing it
  for (const c of roster) if (c.addition && c.focusTree === tree.id) out.set(c.name, c.tag);
  if (tree.kinds?.length) {
    for (const c of roster) if (c.focusTree === tree.id) out.set(c.name, c.tag);
    for (const a of ctx.additions ?? []) if (tree.kinds.includes(a.people)) out.set(a.name, a.tag);
  }
  return out;
}
// Every realm of a kind (the people id), roster realms and additions alike, name -> tag. Fixed at game start.
export function kindRealms(kind, ctx) {
  const out = new Map();
  for (const c of [...(ctx.roster ?? []), ...(ctx.additions ?? [])]) if (c.people === kind) out.set(c.name, c.tag);
  return out;
}
// The kind ids a roster knows: the people of every realm and addition.
export const knownKinds = ctx => new Set([...(ctx.roster ?? []), ...(ctx.additions ?? [])].map(c => c.people).filter(Boolean));

// ------------------------------------------------------------------------------------------------ files
export async function readTreeFiles(dir) {
  let names;
  try { names = (await readdir(dir)).filter(n => n.endsWith('.json')).sort(); } catch (e) { if (e.code === 'ENOENT') return []; throw e; }
  const out = [];
  for (const name of names) {
    const file = path.join(dir, name), entry = { file, name: name.slice(0, -5) };
    try { entry.data = JSON.parse(await readFile(file, 'utf8')); } catch (e) { entry.error = `invalid JSON: ${e.message}`; }
    out.push(entry);
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ positions
// Absolute grid position of every focus; a focus with relative_to is placed relative to that focus (engine
// relative_position_id). Returns { pos: Map key -> {x, y}, problems: [message] }.
export function absolutePositions(tree) {
  const byKey = new Map();
  for (const f of tree.focuses) if (!byKey.has(f.key)) byKey.set(f.key, f);
  const pos = new Map(), problems = [], state = new Map();
  const resolve = key => {
    if (pos.has(key)) return pos.get(key);
    const f = byKey.get(key);
    if (state.get(key) === 'busy') { problems.push(`relative_to forms a loop at ${key}`); return { x: f.x, y: f.y }; }
    state.set(key, 'busy');
    let p = { x: f.x, y: f.y };
    if (f.relative_to !== undefined) {
      if (!byKey.has(f.relative_to)) problems.push(`${key}: relative_to ${f.relative_to} is not a focus of the tree`);
      else if (f.relative_to === key) problems.push(`${key}: relative_to names the focus itself`);
      else { const base = resolve(f.relative_to); p = { x: base.x + f.x, y: base.y + f.y }; }
    }
    state.set(key, 'done'); pos.set(key, p);
    return p;
  };
  for (const key of byKey.keys()) resolve(key);
  return { pos, problems };
}

// ------------------------------------------------------------------------------------------------ walkers
// Calls cb(effect, info) for every effect object, in order. info.known is the set of global flags certain to be set
// when the effect runs: flags tested by the enclosing `if` limits, by `base` (the focus's available and allow_branch),
// and flags set by earlier effects of the same list (decision E5). info.path is a JSON-style path.
export function walkEffects(effects, cb, { known = new Set(), path = '' } = {}) {
  const seen = new Set(known);
  (effects ?? []).forEach((e, i) => {
    const here = `${path}[${i}]`;
    cb(e, { known: new Set(seen), path: here });
    if (e.if) {
      const inner = new Set(seen); for (const f of requiredGlobalFlags(e.if.limit)) inner.add(f);
      walkEffects(e.if.then, cb, { known: inner, path: `${here}.if.then` });
      walkEffects(e.if.else, cb, { known: new Set(seen), path: `${here}.if.else` });
    }
    if (e.for_country) walkEffects(e.for_country.effects, cb, { known: new Set(seen), path: `${here}.for_country.effects` });
    if (e.global_flag) seen.add(e.global_flag);
  });
}
// Global flags that every passing check must have: top-level (and `and`-nested) global_flag conditions.
export function requiredGlobalFlags(conds) {
  const out = new Set();
  const visit = list => { for (const c of list ?? []) { if (c.global_flag) out.add(c.global_flag); if (c.and) visit(c.and); } };
  visit(conds);
  return out;
}
// Calls cb(condition) for every condition object, descending into not, or and and.
export function walkConditions(conds, cb) {
  for (const c of conds ?? []) {
    cb(c);
    for (const k of ['not', 'or', 'and']) if (c[k]) walkConditions(c[k], cb);
  }
}
// Every condition list of an effect list (the limits of if blocks), for reference checks.
export function walkEffectConditions(effects, cb) {
  walkEffects(effects, e => { if (e.if) walkConditions(e.if.limit, cb); });
}
// Calls cb(condition) for every condition anywhere in a tree.
export function allConditions(tree, cb) {
  for (const f of tree.focuses) {
    for (const k of ['available', 'bypass', 'allow_branch']) walkConditions(f[k], cb);
    for (const m of f.ai?.modifiers ?? []) walkConditions(m.if, cb);
    walkEffectConditions(f.effects, cb);
  }
  for (const s of Object.values(tree.spirits ?? {})) walkConditions(s.cancel, cb);
  for (const e of Object.values(tree.events ?? {})) for (const o of e.options) {
    walkEffectConditions(o.effects, cb);
    for (const m of o.ai_chance?.modifiers ?? []) walkConditions(m.if, cb);
  }
  for (const e of Object.values(tree.scripted_effects ?? {})) walkEffectConditions(e.effects, cb);
  for (const t of Object.values(tree.scripted_triggers ?? {})) walkConditions(t.conditions, cb);
  for (const s of tree.ai_strategies ?? []) walkConditions(s.if, cb);
}
// Calls cb(effect, owner) for every effect anywhere in a tree; owner is { kind, key } (focus, event or effect).
export function allEffects(tree, cb) {
  for (const f of tree.focuses) walkEffects(f.effects, (e, info) => cb(e, { kind: 'focus', key: f.key, ...info }), { known: focusKnown(f) });
  for (const [k, ev] of Object.entries(tree.events ?? {})) ev.options.forEach((o, i) => walkEffects(o.effects, (e, info) => cb(e, { kind: 'event', key: k, option: i, ...info })));
  for (const [id, se] of Object.entries(tree.scripted_effects ?? {})) walkEffects(se.effects, (e, info) => cb(e, { kind: 'effect', key: id, ...info }));
}
// Global flags a focus's effects may rely on: its available and allow_branch conditions.
export const focusKnown = f => new Set([...requiredGlobalFlags(f.available), ...requiredGlobalFlags(f.allow_branch)]);

// ------------------------------------------------------------------------------------------------ copies
function rewrite(node, fn) {
  if (Array.isArray(node)) return node.map(x => rewrite(x, fn));
  if (node && typeof node === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(node)) out[k] = fn(k, v) ?? rewrite(v, fn);
    return out;
  }
  return node;
}

// Expands every tree's `copy` entries (F1). Returns { trees: Map id -> effective tree, problems: [{ tree, message }] }.
// A copy takes each focus of the shared tree tagged with the module, gives it this tree's ids (ids are computed from
// the tree, so only keys are carried), moves it by the offset between the module's root and root_at (or to the position
// the copy's `positions` gives it), replaces the root's prerequisite, and re-declares the module's spirits, opinion modifiers and scripted effects and triggers
// under this tree's prefix.
// Pending rows (the lead's ruling of 27 November 2026, Aenor's rework). A tree may name a pending table (`"pending": "<file>"`, a file of
// tools/content/data/ with `realms` and `places`, each entry with a `tag` or a `site` that its owner fills once the realm or place
// exists). A focus, an event, a spirit or a scripted effect may carry `needs`: ["realm:<key>", "place:<key>"]. An item whose need is
// still empty is left out of the compiled game; so is a focus left with an empty prerequisite group, and exclusions with dropped focuses
// are pruned. Nothing is shown in its place: the design keeps the row, the game gets it when the table is filled. Returns the tree to
// compile (without `pending` and `needs`) and the dropped items, for the test that lists them.
// A hook (hook:<key>) is another lane's system the row calls that is not built yet (Coldor's rework: the peoples' systems); its owner sets
// `ready` in the table's hooks once it exists.
export function needIsMissing(need, table, treeId = '?') {
  const m = /^(realm|place|hook):([a-z0-9_]+)$/.exec(String(need));
  if (!m) throw new Error(`${treeId}: a need must read realm:<key>, place:<key> or hook:<key> (got ${JSON.stringify(need)})`);
  const entry = (m[1] === 'realm' ? table.realms : m[1] === 'place' ? table.places : table.hooks)?.[m[2]];
  if (!entry) throw new Error(`${treeId}: ${need} is not in the pending table`);
  return m[1] === 'realm' ? !entry.tag : m[1] === 'place' ? !entry.site : entry.ready !== true;
}
// nameOfTag gives the roster name of a filled realm's tag (prepareTrees passes the roster's), so that realm:<key> reads as a country name.
// The focuses each tree holds out for now (tree id -> count), so that size rules count the whole design (focus_checks tier_range).
export const PENDING_FOCUSES = new Map();
export function dropPending(tree, table, nameOfTag = tag => tag) {
  if (!table) return { tree, dropped: [] };
  const t = structuredClone(tree), dropped = [];
  const gone = item => (item?.needs ?? []).some(n => needIsMissing(n, table, tree.id));
  // An effect, an event option or an if-branch may carry its own needs: it is left out alone, and the rest of its focus or event stays.
  const prune = (list, where) => {
    if (!Array.isArray(list)) return list;
    const out = [];
    for (const [i, e] of list.entries()) {
      if (gone(e)) { dropped.push(`${where}[${i}]`); continue; }
      if (e && typeof e === 'object') {
        delete e.needs;
        for (const v of Object.values(e)) if (v && typeof v === 'object' && !Array.isArray(v)) for (const sub of ['then', 'else', 'effects']) if (Array.isArray(v[sub])) v[sub] = prune(v[sub], `${where}[${i}].${sub}`);
      }
      out.push(e);
    }
    return out;
  };
  for (const sect of ['events', 'spirits', 'scripted_effects']) {
    for (const [k, v] of Object.entries(t[sect] ?? {})) {
      if (gone(v)) { delete t[sect][k]; dropped.push(`${sect}.${k}`); continue; }
      if (!v || typeof v !== 'object') continue;
      delete v.needs;
      if (Array.isArray(v.effects)) v.effects = prune(v.effects, `${sect}.${k}`);
      if (Array.isArray(v.options)) {
        v.options = v.options.filter((o, i) => { if (gone(o)) { dropped.push(`${sect}.${k}.option ${i + 1}`); return false; } delete o.needs; if (Array.isArray(o.effects)) o.effects = prune(o.effects, `${sect}.${k}.option ${i + 1}`); return true; });
        if (!v.options.length) { delete t[sect][k]; dropped.push(`${sect}.${k} (every option is left out)`); }
      }
    }
  }
  for (const f of t.focuses ?? []) if (!gone(f) && Array.isArray(f.effects)) f.effects = prune(f.effects, `focus.${f.key}`);
  // Only what is left out is pruned from prerequisites and exclusions: a key that names no focus at all stays, for the checks to report.
  const out = new Set();
  // A left-out focus named in an `or` of `available` is pruned like a member of an OR prerequisite group (a cross-route OR moved into
  // `available` keeps its pending member); an `or` left with one member is that member. A bare one stays, for the checks to report.
  const isOut = c => c && typeof c === 'object' && Object.keys(c).length === 1 && typeof c.focus_done === 'string' && out.has(c.focus_done);
  const pruneOr = c => {
    if (!c || typeof c !== 'object' || !Array.isArray(c.or)) return c;
    const kept = c.or.filter(x => !isOut(x)).map(pruneOr);
    if (!kept.length) return c;
    return kept.length === 1 && Object.keys(c).length === 1 ? kept[0] : { ...c, or: kept };
  };
  let focuses = (t.focuses ?? []).filter(f => { if (gone(f)) { dropped.push(`focus.${f.key}`); out.add(f.key); return false; } return true; });
  for (let changed = true; changed;) {
    changed = false;
    focuses = focuses.filter(f => {
      if ((f.prerequisite ?? []).some(g => g.length && g.every(k => out.has(k)))) { dropped.push(`focus.${f.key} (its prerequisite is left out)`); out.add(f.key); changed = true; return false; }
      return true;
    });
  }
  for (const f of focuses) {
    // pending_at: [{ while: [needs], x, y }] is the focus's place while every one of those needs is still missing (the tree laid out
    // without its pending rows); once any of them is filled the design's own x and y hold again, so a partial fill leaves holes, never overlaps.
    const alt = (f.pending_at ?? []).find(a => a.while.length && a.while.every(n => needIsMissing(n, table, tree.id)));
    if (alt) { f.x = alt.x; f.y = alt.y; }
    delete f.pending_at;
    if (f.prerequisite) f.prerequisite = f.prerequisite.map(g => g.filter(k => !out.has(k)));
    if (Array.isArray(f.available)) f.available = f.available.map(pruneOr);
    if (f.mutually_exclusive) { f.mutually_exclusive = f.mutually_exclusive.filter(k => !out.has(k)); if (!f.mutually_exclusive.length) delete f.mutually_exclusive; }
    delete f.needs;
  }
  PENDING_FOCUSES.set(tree.id, out.size);
  t.focuses = focuses;
  delete t.pending;
  // A country named as realm:<key> is the table's realm once its tag is filled (an empty one left here fails the roster check).
  const named = v => {
    if (typeof v === 'string') { const m = /^realm:([a-z0-9_]+)$/.exec(v); return m && table.realms?.[m[1]]?.tag ? nameOfTag(table.realms[m[1]].tag) : v; }
    if (Array.isArray(v)) return v.map(named);
    if (v && typeof v === 'object') { for (const k of Object.keys(v)) if (k !== 'needs') v[k] = named(v[k]); }
    return v;
  };
  for (const k of ['focuses', 'events', 'spirits', 'scripted_effects']) if (t[k]) t[k] = named(t[k]);
  return { tree: t, dropped };
}

export function expandCopies(trees) {
  const problems = [], byId = new Map(trees.map(t => [t.id, t])), out = new Map();
  for (const tree of trees) {
    const eff = structuredClone(tree);
    for (const [index, cp] of (tree.copy ?? []).entries()) {
      const where = `copy[${index}]`, fail = message => problems.push({ tree: tree.id, message: `${where}: ${message}` });
      const src = byId.get(cp.from);
      if (!src) { fail(`${cp.from} is not a tree`); continue; }
      if (src.tier !== 'shared') { fail(`${cp.from} is not a shared tree`); continue; }
      const mod = src.focuses.filter(f => f.module === cp.module);
      if (!mod.length) { fail(`${cp.from} has no focus tagged module ${cp.module}`); continue; }
      const keys = new Set(mod.map(f => f.key));
      const roots = mod.filter(f => !(f.prerequisite ?? []).flat().some(k => keys.has(k)));
      if (roots.length !== 1) { fail(`module ${cp.module} of ${cp.from} needs exactly one root (a focus with no prerequisite inside the module), found ${roots.length}`); continue; }
      const root = roots[0];
      if (root.relative_to !== undefined) { fail(`the root ${root.key} must have an absolute position`); continue; }
      for (const k of Object.keys(cp.positions ?? {})) if (!keys.has(k)) fail(`positions.${k} is not a focus of module ${cp.module}`);
      const dx = cp.root_at[0] - root.x, dy = cp.root_at[1] - root.y;
      // Names of the module's effects and triggers move to this tree's prefix.
      const renames = new Map();
      const prefixes = prefixesOf(src);
      for (const group of ['scripted_effects', 'scripted_triggers']) for (const [id, def] of Object.entries(src[group] ?? {})) {
        if (def.module !== cp.module) continue;
        const p = prefixes.find(x => id.startsWith(x));
        renames.set(id, p ? `${prefixOf(tree)}${id.slice(p.length)}` : id);
      }
      const moduleSpirits = new Map(Object.entries(src.spirits ?? {}).filter(([, s]) => s.module === cp.module).map(([k]) => [`${prefixOf(src)}${k}`, k]));
      const moduleOpinions = new Map(Object.entries(src.opinion_modifiers ?? {}).filter(([, s]) => s.module === cp.module).map(([k]) => [`${prefixOf(src)}${k}`, k]));
      const fix = (k, v) => {
        if ((k === 'call' || k === 'check') && renames.has(v)) return renames.get(v);
        if ((k === 'add_spirit' || k === 'remove_spirit') && moduleSpirits.has(v)) return moduleSpirits.get(v);
        if (k === 'key' && moduleSpirits.has(v)) return moduleSpirits.get(v);
        if (k === 'swap_spirit' && Array.isArray(v)) return v.map(x => moduleSpirits.get(x) ?? x);
        if (k === 'modifier' && typeof v === 'string' && moduleOpinions.has(v)) return moduleOpinions.get(v);
        return undefined;
      };
      for (const f of mod) {
        const c = rewrite(structuredClone(f), fix);
        delete c.module; c.copied_from = `${cp.from}:${cp.module}`;
        if (c.relative_to === undefined) { c.x += dx; c.y += dy; }
        else if (!keys.has(c.relative_to)) fail(`${c.key}: relative_to ${c.relative_to} is outside the module`);
        // A tree may place the module's focuses itself; the position is absolute in this tree.
        const at = cp.positions?.[f.key];
        if (at) { c.x = at[0]; c.y = at[1]; delete c.relative_to; }
        if (f === root) { if (cp.root_prerequisite) c.prerequisite = structuredClone(cp.root_prerequisite); else delete c.prerequisite; }
        else if ((f.prerequisite ?? []).flat().some(k => !keys.has(k))) fail(`${c.key}: a prerequisite lies outside module ${cp.module}`);
        if ((f.mutually_exclusive ?? []).some(k => !keys.has(k))) fail(`${c.key}: an exclusive lies outside module ${cp.module}`);
        eff.focuses.push(c);
      }
      const take = (group, newKey = k => k) => {
        for (const [k, def] of Object.entries(src[group] ?? {})) {
          if (def.module !== cp.module) continue;
          const c = rewrite(structuredClone(def), fix); delete c.module;
          eff[group] ??= {};
          const nk = newKey(k);
          if (nk in eff[group]) fail(`${group} ${nk} already exists in this tree`); else eff[group][nk] = c;
        }
      };
      take('spirits'); take('opinion_modifiers'); take('scripted_effects', k => renames.get(k) ?? k); take('scripted_triggers', k => renames.get(k) ?? k);
    }
    out.set(tree.id, eff);
  }
  return { trees: out, problems };
}
