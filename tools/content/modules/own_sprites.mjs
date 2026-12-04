// Own sprites (sprites content lane, owner answer 225 passed the new decision, decision-category and commander-trait icons): every entry whose
// icon is to be drawn gets a spriteType of its own, so the art install (modules/sprite_art.mjs) can rewrite that one sprite's texture without
// touching any other entry. Until the art arrives each new sprite points at the texture its entry shows today, so nothing changes in game.
//
//   decisions            one sprite per distinct localised name (decisions of the same name share one drawing on purpose):
//                        GFX_decision_zin_d_<key>, key = the first decision of that name in file order. A name whose decisions already
//                        share one sprite that is theirs alone (declared once, named by no other decision) keeps it, so accepted seals and
//                        installed art stay valid. Decisions of one name on different sprites move to the group's sprite (the texture of
//                        the first decision); the others show that texture from now on.
//   decision categories  GFX_decision_category_<id> (every ZIN category id starts with zin_). A category whose sprite is already its own
//                        (a GFX_decision_category_ sprite declared once, named by no other category) keeps it.
//   commander traits     GFX_trait_<id>, the name the engine looks up for a unit-leader trait. Declared in ZIN's own file with the base
//                        game's texture; a trait the base game has no sprite for shows GFX_trait_unknown today and points at its texture.
//
// applyOwnSprites runs after the decision seals and before the sprite art (so a sprite art row can target a new sprite), reads the staged
// tree, rewrites the decision and category icon lines, declares the new sprites in interface/zin_own_sprites.gfx and stages the plan as
// art/source/own_sprites_manifest.json. The CLI `node tools/content/modules/own_sprites.mjs map [stagedDir]` copies that manifest to
// docs/plans/assets_bulk/sprite_map.json, the name list the assets lead installs by.
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GAME } from '../lib/paths.mjs';
import { readRows, artTexture, ZIN_ROOT } from './sprite_art.mjs';

export const GFX_FILE = 'interface/zin_own_sprites.gfx';
export const MANIFEST_FILE = 'art/source/own_sprites_manifest.json';
export const MAP_FILE = path.join(ZIN_ROOT, 'docs', 'plans', 'assets_bulk', 'sprite_map.json');
export const DECISION_PREFIX = 'GFX_decision_zin_d_';
export const CATEGORY_PREFIX = 'GFX_decision_category_';
export const TRAIT_PREFIX = 'GFX_trait_';
export const TRAIT_FALLBACK = 'GFX_trait_unknown';
export const MODIFIER_PREFIX = 'GFX_modifiers_';
export const BOP_PREFIX = 'GFX_bop_';

const ord = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const lower = s => String(s).toLowerCase();
const text = b => (Buffer.isBuffer(b) ? b.toString('utf8') : String(b));

// ------------------------------------------------------------------------------------------------ script scanning
// Comments become spaces and string interiors become x, so braces and keys are found by structure while every offset stays valid in the original.
export function mask(src) {
  let out = '', inStr = false;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (inStr) { if (c === '"') { inStr = false; out += c; } else out += c === '\n' ? '\n' : 'x'; continue; }
    if (c === '"') { inStr = true; out += c; continue; }
    if (c === '#') { while (i < src.length && src[i] !== '\n') { out += ' '; i++; } if (i < src.length) out += '\n'; continue; }
    out += c;
  }
  return out;
}
const closeOf = (m, open) => { let d = 0; for (let j = open; j < m.length; j++) { if (m[j] === '{') d++; else if (m[j] === '}' && !--d) return j; } return m.length - 1; };

// The `key = { ... }` blocks directly inside [from, to) of a masked text: [{ id, open, close }] (offsets of the braces).
export function childBlocks(m, from = 0, to = m.length) {
  const out = [], re = /([^\s={}]+)\s*=\s*\{/g;
  re.lastIndex = from;
  let hit;
  while ((hit = re.exec(m)) && hit.index < to) {
    const open = hit.index + hit[0].length - 1, close = closeOf(m, open);
    out.push({ id: hit[1], open, close });
    re.lastIndex = close + 1;
  }
  return out;
}
// The value of `key = value` written directly in the block (not in a nested one): { value, start, end } in the text, or null.
export function directScalar(m, open, close, key, src = m) {
  const re = new RegExp(`\\{|\\}|(?<![\\w.])${key}\\s*=\\s*([^\\s{}]+)`, 'g');
  re.lastIndex = open;
  let depth = 0, hit;
  while ((hit = re.exec(m)) && hit.index <= close) {
    if (hit[0] === '{') depth++;
    else if (hit[0] === '}') { if (!--depth) return null; }
    else if (depth === 1) {
      const start = hit.index + hit[0].length - hit[1].length, end = hit.index + hit[0].length;
      return { value: src.slice(start, end).replace(/^"|"$/g, ''), start, end };
    }
  }
  return null;
}

// ------------------------------------------------------------------------------------------------ sprites
const SPRITE_BLOCK = /\b(\w*[Ss]prite[Tt]ype)\s*=\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g;
// Every sprite declaration of one .gfx text: [{ name, type, texture, lazy }]; the texture is kept as written.
export function declarations(src) {
  const out = [], m = mask(src);
  for (const hit of m.matchAll(SPRITE_BLOCK)) {
    const body = src.slice(hit.index + hit[0].indexOf('{') + 1, hit.index + hit[0].lastIndexOf('}'));
    const n = /\bname\s*=\s*"([^"]+)"/.exec(body), t = /\btexture[Ff]ile\s*=\s*"([^"]+)"/.exec(body);
    if (n) out.push({ name: n[1], type: hit[1], texture: t ? t[1] : null, lazy: /\blegacy_lazy_load\s*=\s*(\w+)/.exec(body)?.[1] ?? null });
  }
  return out;
}
const vanillaCache = new Map();
export function vanillaDeclarations(game = GAME) {
  if (vanillaCache.has(game)) return vanillaCache.get(game);
  const map = new Map();
  const walk = d => {
    if (!existsSync(d)) return;
    for (const n of readdirSync(d).sort(ord)) {
      const p = `${d}/${n}`;
      if (statSync(p).isDirectory()) walk(p);
      else if (n.toLowerCase().endsWith('.gfx')) for (const s of declarations(readFileSync(p, 'utf8'))) map.set(lower(s.name), s);
    }
  };
  walk(`${game}/interface`);
  vanillaCache.set(game, map);
  return map;
}

// ------------------------------------------------------------------------------------------------ localised names
const NAME_CLEAN = s => (s ?? '').replace(/§[A-Za-z!]|£\w+|\$[^$]*\$|\[[^\]]*\]|\\n/g, ' ').replace(/\s+/g, ' ').trim();
// English names of the staged tree, scripted-localisation calls read as their default text (the assets lead's icon_batches.mjs reads the
// same names, so a decision's group is the same on both sides).
export function localisedNames(files) {
  const loc = new Map();
  for (const [k, v] of [...files].filter(([k]) => /^localisation\/.+_l_english\.yml$/i.test(k)).sort(([a], [b]) => ord(a, b))) {
    for (const line of text(v).split('\n')) { const m = line.match(/^\s*([A-Za-z0-9_.\-]+):\d*\s*"(.*)"\s*$/); if (m) loc.set(m[1], m[2]); }
  }
  const defined = new Map();
  for (const [k, v] of [...files].filter(([k]) => /^common\/scripted_localisation\/.+\.txt$/.test(k)).sort(([a], [b]) => ord(a, b))) {
    for (const block of mask(text(v)).split(/defined_text\s*=\s*\{/).slice(1)) {
      const name = block.match(/^\s*name\s*=\s*"?([A-Za-z0-9_]+)/)?.[1];
      const texts = [...block.matchAll(/text\s*=\s*\{([\s\S]*?localization_key\s*=\s*"?([A-Za-z0-9_.\-]+)"?[\s\S]*?)\}/g)].map(x => ({ trig: /trigger\s*=/.test(x[1]), key: x[2] }));
      if (name && texts.length && !defined.has(name)) defined.set(name, (texts.find(x => !x.trig) ?? texts[0]).key);
    }
  }
  for (const [k, v] of loc) {
    const call = v.match(/^\s*\[(?:[A-Za-z]+\.)?([A-Za-z0-9_]+)\]\s*$/)?.[1];
    const key = call && defined.get(call);
    if (key && loc.has(key)) loc.set(k, loc.get(key));
  }
  return id => NAME_CLEAN(loc.get(id)) || null;
}

// ------------------------------------------------------------------------------------------------ the plan
const fileList = (files, re) => [...files.keys()].filter(k => re.test(k)).sort(ord);
const normalise = (raw, prefix) => /^gfx_/i.test(raw) ? raw : `${prefix}${raw}`;

// Reads the staged tree and returns the plan: { decision, category, trait } rows, the sprites to declare and the icon-line rewrites.
export function planOwnSprites(files, { rows = readRows(), game = GAME } = {}) {
  const gfxFiles = fileList(files, /^interface\/.*\.gfx$/).filter(k => k !== GFX_FILE);
  const zin = new Map(), declaredIn = new Map();
  for (const rel of gfxFiles) for (const s of declarations(text(files.get(rel)))) {
    zin.set(lower(s.name), s);
    declaredIn.set(lower(s.name), (declaredIn.get(lower(s.name)) ?? 0) + 1);
  }
  const vanilla = vanillaDeclarations(game);
  const accepted = new Map(rows.filter(r => r.status === 'accepted').map(r => [lower(r.sprite), r]));
  const source = name => zin.get(lower(name)) ?? vanilla.get(lower(name)) ?? null;
  // The texture a sprite shows once the whole build has run: its sprite art row's picture, else the declared texture.
  const textureOf = name => {
    const row = accepted.get(lower(name));
    if (row) return { texture: artTexture(row.family, name), lazy: null };
    const s = source(name);
    if (!s) return null;
    if (!/^spritetype$/i.test(s.type) || !s.texture) throw new Error(`own sprites: ${name} is a ${s.type} ${s.texture ? '' : 'without a texturefile '}and cannot be copied as a plain sprite`);
    return { texture: s.texture, lazy: s.lazy };
  };
  // The texture an existing own sprite is declared with: a kept row shows it until its art is installed (the map does not follow the install rows).
  const declaredTexture = name => source(name)?.texture ?? null;
  const declare = new Map(), rewrites = new Map();
  const declareSprite = (sprite, texture, lazy = null) => {
    if (declare.has(lower(sprite))) throw new Error(`own sprites: ${sprite} would be declared twice`);
    if (zin.has(lower(sprite))) throw new Error(`own sprites: ${sprite} is declared already in the staged interface files`);
    declare.set(lower(sprite), { sprite, texture, lazy });
  };
  const rewrite = (rel, at, sprite) => (rewrites.get(rel) ?? rewrites.set(rel, []).get(rel)).push({ start: at.start, end: at.end, sprite });

  // ---- decisions
  const nameOf = localisedNames(files);
  const decisions = [];
  for (const rel of fileList(files, /^common\/decisions\/[^/]+\.txt$/)) {
    const src = text(files.get(rel)), m = mask(src);
    for (const cat of childBlocks(m)) for (const d of childBlocks(m, cat.open + 1, cat.close)) {
      const icon = directScalar(m, d.open, d.close, 'icon', src);
      if (!icon) throw new Error(`own sprites: decision ${d.id} (${rel}) has no icon line`);
      decisions.push({ id: d.id, rel, icon, sprite: normalise(icon.value, 'GFX_decision_'), name: nameOf(d.id) });
    }
  }
  const ids = new Set();
  for (const d of decisions) { if (ids.has(d.id)) throw new Error(`own sprites: decision ${d.id} is defined twice`); ids.add(d.id); }
  const groups = new Map();
  for (const d of decisions) {
    const k = d.name ? `n:${lower(d.name)}` : `i:${d.id}`;
    if (!groups.has(k)) groups.set(k, { key: d.id, name: d.name, members: [] });
    groups.get(k).members.push(d);
  }
  const uses = new Map();
  for (const d of decisions) uses.set(lower(d.sprite), (uses.get(lower(d.sprite)) ?? 0) + 1);
  const decisionRows = [];
  for (const g of groups.values()) {
    const first = g.members[0], sprites = new Set(g.members.map(m => lower(m.sprite)));
    const own = sprites.size === 1 && /^GFX_decision_(?!category_)/i.test(first.sprite) && declaredIn.get(lower(first.sprite)) === 1 && uses.get(lower(first.sprite)) === g.members.length;
    const was = [...new Set(g.members.map(m => m.sprite))];
    if (own) {
      decisionRows.push({ artKey: g.key, name: g.name, sprite: first.sprite, entries: g.members.map(m => m.id), texture: declaredTexture(first.sprite), new: false });
      continue;
    }
    const sprite = `${DECISION_PREFIX}${g.key}`, t = textureOf(first.sprite);
    if (!t) throw new Error(`own sprites: ${first.sprite} (decision ${first.id}) is declared nowhere, the texture it shows is unknown`);
    declareSprite(sprite, t.texture, t.lazy);
    for (const m of g.members) rewrite(m.rel, m.icon, sprite);
    decisionRows.push({ artKey: g.key, name: g.name, sprite, entries: g.members.map(m => m.id), texture: t.texture, new: true, was });
  }

  // ---- decision categories
  const cats = [];
  for (const rel of fileList(files, /^common\/decisions\/categories\/[^/]+\.txt$/)) {
    const src = text(files.get(rel)), m = mask(src);
    for (const c of childBlocks(m)) {
      const icon = directScalar(m, c.open, c.close, 'icon', src);
      if (!icon) throw new Error(`own sprites: decision category ${c.id} (${rel}) has no icon line`);
      cats.push({ id: c.id, rel, icon, sprite: normalise(icon.value, CATEGORY_PREFIX) });
    }
  }
  const catIds = new Set();
  for (const c of cats) { if (catIds.has(c.id)) throw new Error(`own sprites: decision category ${c.id} is defined twice`); catIds.add(c.id); }
  const catUses = new Map();
  for (const c of cats) catUses.set(lower(c.sprite), (catUses.get(lower(c.sprite)) ?? 0) + 1);
  const categoryRows = [];
  for (const c of cats) {
    const own = /^GFX_decision_category_/i.test(c.sprite) && declaredIn.get(lower(c.sprite)) === 1 && catUses.get(lower(c.sprite)) === 1;
    if (own) { categoryRows.push({ artKey: c.id, sprite: c.sprite, entries: [c.id], texture: declaredTexture(c.sprite), new: false }); continue; }
    const sprite = `${CATEGORY_PREFIX}${/^zin_/.test(c.id) ? c.id : `zin_${c.id}`}`, t = textureOf(c.sprite);
    if (!t) throw new Error(`own sprites: ${c.sprite} (category ${c.id}) is declared nowhere, the texture it shows is unknown`);
    declareSprite(sprite, t.texture, t.lazy);
    rewrite(c.rel, c.icon, sprite);
    categoryRows.push({ artKey: c.id, sprite, entries: [c.id], texture: t.texture, new: true, was: [c.sprite] });
  }

  // ---- commander traits: leader_traits of common/unit_leader, shown as GFX_trait_<id>
  const traitRows = [];
  const traitIds = new Set();
  for (const rel of fileList(files, /^common\/unit_leader\/[^/]+\.txt$/)) {
    const m = mask(text(files.get(rel)));
    for (const lb of childBlocks(m).filter(b => b.id === 'leader_traits')) for (const t of childBlocks(m, lb.open + 1, lb.close)) {
      if (traitIds.has(t.id)) throw new Error(`own sprites: commander trait ${t.id} is defined twice`);
      traitIds.add(t.id);
      const sprite = `${TRAIT_PREFIX}${t.id}`;
      if (declaredIn.get(lower(sprite)) === 1) { traitRows.push({ artKey: t.id, sprite, entries: [t.id], texture: declaredTexture(sprite), new: false }); continue; }
      if (declaredIn.get(lower(sprite)) > 1) throw new Error(`own sprites: ${sprite} is declared ${declaredIn.get(lower(sprite))} times in the staged interface files`);
      const base = source(sprite), fall = textureOf(base ? sprite : TRAIT_FALLBACK);
      if (!fall) throw new Error(`own sprites: ${base ? sprite : TRAIT_FALLBACK} has no texture`);
      declareSprite(sprite, fall.texture, fall.lazy);
      traitRows.push({ artKey: t.id, sprite, entries: [t.id], texture: fall.texture, new: true, was: [base ? sprite : `${TRAIT_FALLBACK} (the base game has no ${sprite})`] });
    }
  }
  // ---- state modifiers: the dynamic modifiers of common/dynamic_modifiers, one sprite each. A modifier without an icon line is hidden in the
  // interface (modifiers.md: "if the icon is not specified, it will be hidden"): it keeps no sprite, and its row says so.
  const mods = [];
  for (const rel of fileList(files, /^common\/dynamic_modifiers\/[^/]+\.txt$/)) {
    const src = text(files.get(rel)), m = mask(src);
    for (const d of childBlocks(m)) mods.push({ id: d.id, rel, icon: directScalar(m, d.open, d.close, 'icon', src) });
  }
  const modIds = new Set(), modUses = new Map();
  for (const d of mods) {
    if (modIds.has(d.id)) throw new Error(`own sprites: dynamic modifier ${d.id} is defined twice`);
    modIds.add(d.id);
    if (d.icon) modUses.set(lower(d.icon.value), (modUses.get(lower(d.icon.value)) ?? 0) + 1);
  }
  const modifierRows = [];
  for (const d of mods) {
    if (!d.icon) { modifierRows.push({ artKey: d.id, sprite: null, entries: [d.id], texture: null, new: false, hidden: true }); continue; }
    const cur = d.icon.value;
    if (!/^GFX_idea_/i.test(cur) && declaredIn.get(lower(cur)) === 1 && modUses.get(lower(cur)) === 1) { modifierRows.push({ artKey: d.id, sprite: cur, entries: [d.id], texture: declaredTexture(cur), new: false }); continue; }
    const sprite = `${MODIFIER_PREFIX}${d.id}`, t = textureOf(cur);
    if (!t) throw new Error(`own sprites: ${cur} (dynamic modifier ${d.id}) is declared nowhere, the texture it shows is unknown`);
    declareSprite(sprite, t.texture, t.lazy);
    rewrite(d.rel, d.icon, sprite);
    modifierRows.push({ artKey: d.id, sprite, entries: [d.id], texture: t.texture, new: true, was: [cur] });
  }

  // ---- balance-of-power sides: the `side = { id = ... icon = ... }` blocks of common/bop, the base game's GFX_bop_<id>_side
  const sides = [];
  for (const rel of fileList(files, /^common\/bop\/[^/]+\.txt$/)) {
    const src = text(files.get(rel)), m = mask(src);
    for (const bop of childBlocks(m)) for (const side of childBlocks(m, bop.open + 1, bop.close).filter(b => b.id === 'side')) {
      const id = directScalar(m, side.open, side.close, 'id', src)?.value, icon = directScalar(m, side.open, side.close, 'icon', src);
      if (!id || !icon) throw new Error(`own sprites: a side of the balance of power ${bop.id} (${rel}) has no id or no icon line`);
      sides.push({ id, rel, icon, sprite: icon.value });
    }
  }
  const sideIds = new Set(), sideUses = new Map();
  for (const x of sides) { if (sideIds.has(x.id)) throw new Error(`own sprites: balance-of-power side ${x.id} is defined twice`); sideIds.add(x.id); sideUses.set(lower(x.sprite), (sideUses.get(lower(x.sprite)) ?? 0) + 1); }
  const sideRows = [];
  for (const x of sides) {
    if (/^GFX_bop_/i.test(x.sprite) && declaredIn.get(lower(x.sprite)) === 1 && sideUses.get(lower(x.sprite)) === 1) { sideRows.push({ artKey: x.id, sprite: x.sprite, entries: [x.id], texture: declaredTexture(x.sprite), new: false }); continue; }
    const sprite = `${BOP_PREFIX}${x.id}_side`, t = textureOf(x.sprite);
    if (!t) throw new Error(`own sprites: ${x.sprite} (side ${x.id}) is declared nowhere, the texture it shows is unknown`);
    declareSprite(sprite, t.texture, t.lazy);
    rewrite(x.rel, x.icon, sprite);
    sideRows.push({ artKey: x.id, sprite, entries: [x.id], texture: t.texture, new: true, was: [x.sprite] });
  }
  return { decision: decisionRows, decision_category_icon: categoryRows, commander_trait: traitRows, state_modifier: modifierRows, bop_side: sideRows, declare: [...declare.values()].sort((a, b) => ord(a.sprite, b.sprite)), rewrites };
}

// ------------------------------------------------------------------------------------------------ apply
export const gfxText = declare => `# Generated by the ZIN content builder (modules/own_sprites.mjs): one sprite of its own for every decision name, decision category, commander trait, state modifier and balance-of-power side whose icon is drawn separately. Each keeps the texture its entry showed before; sprite art (modules/sprite_art.mjs) rewrites the texture once a picture is accepted. Do not edit by hand.\nspriteTypes = {\n${declare.map(d => `\tspriteType = {\n\t\tname = "${d.sprite}"\n\t\ttexturefile = "${d.texture}"${d.lazy ? `\n\t\tlegacy_lazy_load = ${d.lazy}` : ''}\n\t}`).join('\n')}\n}\n`;

export function manifestOf(plan) {
  const strip = r => r.map(x => ({ artKey: x.artKey, ...(x.name ? { name: x.name } : {}), sprite: x.sprite, entries: x.entries, texture: x.texture, new: x.new, ...(x.hidden ? { hidden: true } : {}), ...(x.was ? { was: x.was } : {}) }));
  const count = r => { const hidden = r.filter(x => x.hidden).length; return { entries: r.reduce((a, x) => a + x.entries.length, 0), sprites: r.length - hidden, new: r.filter(x => x.new).length, kept: r.filter(x => !x.new && !x.hidden).length, ...(hidden ? { hidden } : {}) }; };
  return {
    generator: 'tools/content/modules/own_sprites.mjs',
    about: 'One sprite of its own per decision name, decision category, commander trait, state modifier (dynamic modifier) and balance-of-power side (sprites content lane, owner answer 225). artKey is the key the assets lead draws under (a decision name group: its first decision; a category, trait, modifier or side: its id); entries are every id the sprite serves; new = declared in interface/zin_own_sprites.gfx, else an existing sprite that already was the entry\'s own and stays. texture is what the sprite shows until its art is installed. hidden = a dynamic modifier with no icon line, which the interface hides: it has no sprite (sprite null) until someone decides to show it.',
    counts: { decision: count(plan.decision), decision_category_icon: count(plan.decision_category_icon), commander_trait: count(plan.commander_trait), state_modifier: count(plan.state_modifier ?? []), bop_side: count(plan.bop_side ?? []) },
    decision: strip(plan.decision), decision_category_icon: strip(plan.decision_category_icon), commander_trait: strip(plan.commander_trait), state_modifier: strip(plan.state_modifier ?? []), bop_side: strip(plan.bop_side ?? []),
  };
}

// Rewrites the icon lines, declares the new sprites and stages the manifest. Uses staged.files directly (Staged.add refuses to replace a file).
export function applyOwnSprites(staged, { rows, game, warn = () => {} } = {}) {
  const plan = planOwnSprites(staged.files, { rows, game });
  for (const [rel, list] of plan.rewrites) {
    let src = text(staged.files.get(rel));
    for (const r of [...list].sort((a, b) => b.start - a.start)) src = src.slice(0, r.start) + r.sprite + src.slice(r.end);
    staged.files.set(rel, Buffer.from(src, 'utf8'));
  }
  if (plan.declare.length) staged.add(GFX_FILE, Buffer.from(gfxText(plan.declare), 'utf8'));
  const manifest = manifestOf(plan);
  staged.add(MANIFEST_FILE, Buffer.from(JSON.stringify(manifest, null, 1) + '\n'));
  if (existsSync(MAP_FILE) && readFileSync(MAP_FILE, 'utf8') !== JSON.stringify(manifest, null, 1) + '\n') warn(`${path.relative(ZIN_ROOT, MAP_FILE).replace(/\\/g, '/')} is out of date: run node tools/content/modules/own_sprites.mjs map <staged dir>`);
  return { plan, manifest, declared: plan.declare.length, counts: manifest.counts };
}

// ------------------------------------------------------------------------------------------------ CLI
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, dir] = process.argv.slice(2);
  if (cmd === 'map' && dir) {
    const from = path.join(dir, MANIFEST_FILE);
    if (!existsSync(from)) throw new Error(`${from} is missing: build first, then map the staged directory`);
    writeFileSync(MAP_FILE, readFileSync(from));
    console.log(JSON.stringify(JSON.parse(readFileSync(from, 'utf8')).counts));
  } else console.log('usage: own_sprites.mjs map <stagedDir>   copies the staged manifest to docs/plans/assets_bulk/sprite_map.json');
}
