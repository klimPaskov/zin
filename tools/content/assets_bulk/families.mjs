// Bulk asset redraw (owner answers 169 and 170): every picture family of the applied mod, counted. For each family it lists the
// content slots (which content names which sprite), resolves each sprite to its texture through the mod's and the base game's
// .gfx files (the mod's definition wins), and counts uses, distinct sprites and textures, the share still drawn from base-game
// textures, and the worst reuse. Writes docs/plans/assets_bulk/families.json (sorted, no timestamps) and prints one line per family.
//
//   node tools/content/assets_bulk/families.mjs
//
// Focus, idea and event pictures have their own inventories (scan.mjs); they are summed here from those. Portraits and flags
// belong to their own lanes and are listed for completeness only.
import { readFileSync, readdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const GAME = 'C:/Program Files (x86)/Steam/steamapps/common/Hearts of Iron IV';
const DIR = path.join(ROOT, 'docs/plans/assets_bulk');
const read = f => readFileSync(f, 'latin1');
const files = (dir, ext = '.txt') => existsSync(dir) ? readdirSync(dir).filter(n => n.endsWith(ext)).sort().map(n => path.join(dir, n)) : [];
const exists = rel => existsSync(path.join(ROOT, rel));
const inGame = rel => existsSync(path.join(GAME, rel));

// sprite name -> { texture, layer } where layer is 'mod' when the mod defines the sprite, else 'base'.
function gfxIndex() {
  const idx = new Map();
  const scan = (root, layer) => {
    const walk = d => { for (const n of readdirSync(d)) { const p = path.join(d, n); if (statSync(p).isDirectory()) walk(p); else if (n.endsWith('.gfx')) parse(p); } };
    const parse = p => {
      const t = read(p);
      for (const m of t.matchAll(/name\s*=\s*"?([A-Za-z0-9_.-]+)"?[^}]*?texture[Ff]ile\s*=\s*"([^"]+)"/gs)) {
        if (layer === 'base' && idx.has(m[1])) continue;
        idx.set(m[1], { texture: m[2].replace(/\\/g, '/').replace(/\/\//g, '/'), layer });
      }
    };
    if (existsSync(path.join(root, 'interface'))) walk(path.join(root, 'interface'));
  };
  scan(ROOT, 'mod');
  scan(GAME, 'base');
  return idx;
}

// Values of `key = X` lines in a set of files, with the content id taken from the nearest top-level block.
function slots(fileList, keyRe, toSprite) {
  const out = [];
  for (const f of fileList) {
    const lines = read(f).split(/\r?\n/);
    let depth = 0, owner = null, stack = [];
    for (const raw of lines) {
      const line = raw.replace(/#.*/, '');
      const open = /^\s*([A-Za-z0-9_.@-]+)\s*=\s*\{/.exec(line);
      if (open) stack[depth] = open[1];
      const m = keyRe.exec(line);
      if (m && m[2] && !/^(yes|no)$/.test(m[2])) out.push({ owner: stack.slice(0, Math.max(1, depth)).filter(Boolean).slice(-1)[0] ?? path.basename(f), file: path.relative(ROOT, f).replace(/\\/g, '/'), key: m[1], sprite: toSprite(m[2], m[1]) });
      for (const c of line) { if (c === '{') depth++; else if (c === '}') { depth--; stack.length = depth; } }
    }
  }
  return out;
}

const full = (prefix) => v => (v.startsWith('GFX_') ? v : `${prefix}${v}`);
const C = p => path.join(ROOT, p);

const FAMILIES = [
  { id: 'decision', tool: 'icon', canvas: '33x32', from: () => slots(files(C('common/decisions')), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_decision_')) },
  { id: 'decision_category_icon', tool: 'icon', canvas: 'vanilla 52x40 class', from: () => slots(files(C('common/decisions/categories')), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_decision_category_')) },
  { id: 'decision_category_picture', tool: 'picture', canvas: 'decision category picture', from: () => slots(files(C('common/decisions/categories')), /^\s*(picture)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'state_modifier', tool: 'icon', canvas: 'state modifier', from: () => slots(files(C('common/dynamic_modifiers')), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'operation_icon', tool: 'icon', canvas: 'operation', from: () => slots(files(C('common/operations')), /^\s*(icon|map_icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'agency_upgrade', tool: 'icon', canvas: 'agency upgrade', from: () => slots(files(C('common/intelligence_agency_upgrades')), /^\s*(picture)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'agency_logo', tool: 'unit', canvas: 'agency logo', from: () => slots(files(C('common/intelligence_agencies')), /^\s*(picture)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'faction_logo', tool: 'unit', canvas: 'faction logo', from: () => slots(files(C('common/factions')).concat(files(C('common/factions/templates'))), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'special_project_icon', tool: 'icon', canvas: 'special project', from: () => slots(files(C('common/special_projects/projects')), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'mio_department', tool: 'icon', canvas: 'MIO organisation', from: () => slots(files(C('common/military_industrial_organization/organizations')), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'mio_policy', tool: 'icon', canvas: 'MIO policy', from: () => slots(files(C('common/military_industrial_organization/policies')), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'bop_side', tool: 'icon', canvas: 'balance of power side', from: () => slots(files(C('common/bop')), /^\s*(icon)\s*=\s*"?([A-Za-z0-9_]+)/, full('GFX_')) },
  { id: 'counter', tool: 'unit', canvas: 'counter_large 152x42 strip, counter_small 60x12', from: () => slots(files(C('common/units')), /^\s*(sprite)\s*=\s*"?([A-Za-z0-9_]+)/, v => `GFX_unit_${v}_icon_medium`) },
];

function summarise(id, list, idx, extra = {}) {
  const tex = new Map(), spr = new Map();
  let base = 0, missing = 0;
  for (const s of list) {
    spr.set(s.sprite, (spr.get(s.sprite) ?? 0) + 1);
    const g = idx.get(s.sprite);
    if (!g) { missing++; continue; }
    if (g.layer === 'base' || (!exists(g.texture) && inGame(g.texture))) base++;
    tex.set(g.texture, (tex.get(g.texture) ?? 0) + 1);
  }
  const worst = [...tex.entries()].sort((a, b) => b[1] - a[1])[0] ?? [null, 0];
  // A slot already has its own picture when its texture serves only that slot and is neither base art nor another family's art
  // (the old catalog emblems under gfx/interface/ideas/zin serve ideas; any other family using them borrows them).
  const borrowed = t => id !== 'idea_spirit' && /gfx\/interface\/ideas\/zin/.test(t);
  let own = 0, borrowedUses = 0;
  for (const s of list) { const g = idx.get(s.sprite); if (!g) continue; if (borrowed(g.texture)) borrowedUses++; else if (tex.get(g.texture) === 1 && g.layer === 'mod') own++; }
  return { family: id, uses: list.length, sprites: spr.size, textures: tex.size, base_art_uses: base, borrowed_idea_art_uses: borrowedUses, own_already: own, unresolved: missing, worst_texture: worst[0], worst_uses: worst[1], ...extra };
}

const idx = gfxIndex();
const out = [];
for (const f of FAMILIES) {
  const list = f.from();
  out.push({ ...summarise(f.id, list, idx, { tool: f.tool, canvas: f.canvas }), slots: list.map(s => ({ owner: s.owner, file: s.file, sprite: s.sprite, texture: idx.get(s.sprite)?.texture ?? null, layer: idx.get(s.sprite)?.layer ?? null })) });
}
// The three families with their own inventories.
const inv = n => JSON.parse(readFileSync(path.join(DIR, 'data', n), 'utf8'));
const fi = inv('focus_inventory.json'), ii = inv('idea_inventory.json'), ei = inv('event_inventory.json');
const fl = fi.trees.flatMap(t => t.focuses.map(f => ({ sprite: f.icon })));
const il = ii.filter(i => i.kind !== 'hidden').map(i => ({ sprite: i.picture }));
const el = ei.filter(e => !e.hidden).flatMap(e => e.pictures.map(p => ({ sprite: p })));
out.push(summarise('focus', fl, idx, { tool: 'icon', canvas: '100x88' }));
out.push(summarise('idea_spirit', il, idx, { tool: 'icon', canvas: '65x67 slot' }));
out.push(summarise('event_picture', el, idx, { tool: 'picture', canvas: '420x352' }));
out.sort((a, b) => (a.family < b.family ? -1 : 1));
writeFileSync(path.join(DIR, 'families.json'), JSON.stringify({ about: 'Every picture family of the applied mod, counted by tools/content/assets_bulk/families.mjs. base_art_uses: slots whose texture is the base game\'s.', families: out }, null, 1) + '\n');
for (const f of out) console.log(`${f.family}: ${f.uses} uses, ${f.textures} textures, ${f.own_already} already own, ${f.borrowed_idea_art_uses} borrow idea art, ${f.base_art_uses} base art, worst ${f.worst_uses} on ${f.worst_texture}`);
