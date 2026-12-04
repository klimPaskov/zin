// Bulk asset redraw: installs reviewed icons onto their sprites through the art-debt route (modules/sprite_art.mjs), after the
// owner passed the families (answer 225). For every icon of a reviewed sheet of the icon method that is not held (a repair sheet's
// later accepted version replaces a held one):
//   1. find the entry's sprite (decision icon, category icon, agency upgrade picture, the MIO effect sprites);
//   2. install only when that sprite is the entry's own (no other entry of any family names it) and is declared once in
//      interface/*.gfx; otherwise list it as waiting for the content lane's per-entry sprites;
//   3. run the family's own processing in hoi4-imagegen (hoi4.image_process import of the large cut) and its validation;
//   4. copy the processed picture to art/source/sprite_art/<family>/<key>.png, append a generation and an accepting review line to
//      art/source/provenance.jsonl and an accepted row to tools/content/data/sprite_art.json.
// The integration build ships each row (sprite_art.mjs rewrites the sprite's texturefile and writes the DDS).
//
//   node tools/content/assets_bulk/install_icons.mjs <family> [--dry]     family: decision | decision_category_icon | agency_upgrade | mio_trait
import { readFileSync, writeFileSync, appendFileSync, readdirSync, existsSync, mkdirSync, copyFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { imagegenCli, assetName } from './batch.mjs';
import { generationLine } from './icon_generation.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const BATCHES = path.join(ROOT, 'docs/plans/assets_bulk/batches');
const ROWS = path.join(ROOT, 'tools/content/data/sprite_art.json');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const PENDING = path.join(ROOT, 'docs/plans/assets_bulk/install_pending.json');
const json = f => JSON.parse(readFileSync(f, 'utf8'));
const sha256 = b => createHash('sha256').update(b).digest('hex');
const walk = d => readdirSync(d).flatMap(n => { const p = path.join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const strip = t => t.replace(/#[^\n]*/g, '');

// Every content use of a sprite name across the families' folders, to tell an entry's own sprite from a shared one.
function spriteUses() {
  const uses = new Map(), add = (s, who) => (uses.get(s) ?? uses.set(s, []).get(s)).push(who);
  for (const dir of ['common/decisions', 'common/intelligence_agency_upgrades', 'common/military_industrial_organization', 'common/ideas', 'common/dynamic_modifiers', 'common/operations', 'common/special_projects', 'common/intelligence_agencies', 'common/bop']) {
    for (const f of walk(path.join(ROOT, dir)).filter(f => f.endsWith('.txt'))) {
      const t = strip(readFileSync(f, 'latin1'));
      for (const m of t.matchAll(/\b(?:icon|picture)\s*=\s*"?([A-Za-z0-9_]+)"?/g)) add(spriteName(m[1], f), path.relative(ROOT, f));
    }
  }
  return uses;
}
function spriteName(v, file) {
  if (v.startsWith('GFX_')) return v;
  if (file.replace(/\\/g, '/').includes('decisions/categories')) return `GFX_decision_category_${v}`;
  if (file.replace(/\\/g, '/').includes('common/decisions')) return `GFX_decision_${v}`;
  return `GFX_${v}`;
}
const gfxCount = (() => {
  const text = readdirSync(path.join(ROOT, 'interface')).filter(f => f.endsWith('.gfx')).map(f => readFileSync(path.join(ROOT, 'interface', f), 'latin1')).join('\n');
  return s => (text.match(new RegExp(`name\\s*=\\s*"${s}"`, 'g')) ?? []).length;
})();

const FIRST_TEN = json(path.join(ROOT, 'docs/plans/assets_bulk/first_ten_families.json'));
// The content lane's map of own sprites (docs/plans/assets_bulk/sprite_map.json, modules/own_sprites.mjs): for its families an entry's
// sprite is the map's, matched by any id of the entry's name group, and is its own by construction.
const MAP_FILE = path.join(ROOT, 'docs/plans/assets_bulk/sprite_map.json');
const SPRITE_MAP = existsSync(MAP_FILE) ? json(MAP_FILE) : {};
const mapped = (family, key) => (SPRITE_MAP[family] ?? []).find(r => r.artKey === key || (r.entries ?? []).includes(key))?.sprite ?? null;
// The other families' sprites from the family inventory (docs/plans/assets_bulk/families.json, families.mjs): the slot owner's sprite of
// the family's own kind (an operation's icon, not its map icon).
const SLOTS = new Map();
for (const f of json(path.join(ROOT, 'docs/plans/assets_bulk/families.json')).families) for (const s of f.slots ?? []) {
  const k = `${f.family}:${s.owner}`;
  if (!SLOTS.has(k)) SLOTS.set(k, []);
  SLOTS.get(k).push(s.sprite);
}
const PREFIX = { decision: /^GFX_decision_(?!category_)/, decision_category_icon: /^GFX_decision_category_/, agency_upgrade: /^GFX_zin_agency_upgrade_/, mio_trait: /^GFX_zin_(mio|workshop)_/, mio_department: /^GFX_zin_workshop_/, mio_policy: /^GFX_zin_mio_/, agency_logo: /^GFX_zin_agency_logo_/, special_project_icon: /^GFX_zin_sp_/, operation_icon: /^GFX_zin_op_(?!.*_map$)/, operation_map_icon: /^GFX_zin_op_.*_map$/, commander_trait: /^GFX_trait_/, officer_corps_spirit: /^GFX_idea_zin_oc_/, decision_category_picture: /^GFX_decision_cat_picture_/, state_modifier: /^GFX_modifiers_/, bop_side: /^GFX_bop_/ };
// First-ten items held for a look the owner has not approved yet: elves wait for the peoples lane (answer 231 refused their look).
const LOOK_HOLD = { decision_category_picture: new Set(['zin_elves_wanderers', 'zin_elves_roosts']) };
// Families whose sprite is the entry's own by its name (an MIO effect, an officer-corps idea's default GFX_idea_<id>): no content line names it.
const OWN_BY_NAME = new Set(['mio_trait', 'officer_corps_spirit']);
const FAMILIES = Object.keys(PREFIX);

// The entry's sprite for each family.
function entrySprite(family, key) {
  const m = mapped(family, key);
  if (m) return m;
  // An operation's map icon: its own GFX_zin_op_*_map sprite from the operation's slots (the batch key carries a _map suffix).
  if (family === 'operation_map_icon') return (SLOTS.get(`operation_icon:${key.replace(/_map$/, '')}`) ?? []).find(s => PREFIX[family].test(s)) ?? null;
  if (family === 'mio_trait') return `GFX_${key}`;
  if (family === 'officer_corps_spirit') return `GFX_idea_${key}`;
  // Balance-of-power sides and state modifiers name their sprite after the entry (GFX_bop_<id>_side, GFX_modifiers_<id>), as the
  // mod's .gfx declares them (interface/zin_own_sprites.gfx, interface/zz_zin_aenor_rework.gfx).
  if (family === 'bop_side') return `GFX_bop_${key}_side`;
  if (family === 'state_modifier') return `GFX_modifiers_${key}`;
  if (['mio_department', 'mio_policy', 'agency_logo', 'special_project_icon', 'operation_icon', 'decision_category_picture'].includes(family)) {
    const fromSlots = (SLOTS.get(`${family}:${key}`) ?? []).find(s => PREFIX[family].test(s));
    return fromSlots ?? (family === 'agency_logo' || family === 'special_project_icon' ? `GFX_${key}` : null);
  }
  const dirs = { decision: 'common/decisions', decision_category_icon: 'common/decisions/categories', agency_upgrade: 'common/intelligence_agency_upgrades' }[family];
  if (!dirs) return null;
  for (const f of walk(path.join(ROOT, dirs)).filter(f => f.endsWith('.txt') && (family !== 'decision' || !f.includes('categories')))) {
    const t = strip(readFileSync(f, 'latin1'));
    const i = t.search(new RegExp(`(^|\\s)${key}\\s*=\\s*\\{`));
    if (i < 0) continue;
    const body = t.slice(i, i + 4000);
    const m = body.match(family === 'agency_upgrade' ? /\bpicture\s*=\s*"?([A-Za-z0-9_]+)/ : /\n\s*icon\s*=\s*"?([A-Za-z0-9_]+)/);
    if (m) return spriteName(m[1], f);
  }
  return null;
}

// The reviewed, not held icons of a family, latest batch first.
function accepted(family) {
  const out = new Map();
  for (const f of readdirSync(BATCHES).filter(n => /^b\d+\.json$/.test(n)).sort().reverse()) {
    const b = json(path.join(BATCHES, f));
    if (b.method !== 'icon' || b.family !== family) continue;
    const stFile = path.join(BATCHES, `${b.batch}.status.json`);
    if (!existsSync(stFile)) continue;
    const st = json(stFile).sheets;
    for (const s of b.sheets) {
      const v = st[s.sheet];
      if (!v?.reviewed || !/^pass/.test(v.reviewed.result)) continue;
      const held = new Set((v.hold ?? []).map(h => h.key));
      for (const it of s.items) {
        if (held.has(it.key) || out.has(it.key)) continue;
        const src = path.join(ROOT, v.dir, 'src', `${it.key}.png`);
        if (existsSync(src)) out.set(it.key, { item: it, batch: b.batch, sheet: s.sheet, raw: v.raw, src });
      }
    }
    // A held key whose newest sheet held it stays held even when an older sheet passed it.
    for (const s of b.sheets) for (const h of st[s.sheet]?.hold ?? []) if (!out.has(h.key)) out.set(h.key, null);
  }
  for (const [k, v] of out) if (!v) out.delete(k);
  // The owner-approved first ten of the family (answer 179), cut in docs/assets/assets_bulk/ft_preview/<family>/src: a production or
  // repair cut of the same key wins.
  const ft = FIRST_TEN.families.find(f => f.id === family);
  const raws = readdirSync(path.join(ROOT, 'docs/assets/assets_bulk/source_png')).filter(n => n.startsWith(`${family}_first_ten-v`)).sort((a, b) => Number(a.match(/-v(\d+)/)[1]) - Number(b.match(/-v(\d+)/)[1]));
  for (const it of ft?.items ?? []) {
    const src = path.join(ROOT, 'docs/assets/assets_bulk/ft_preview', family, 'src', `${it.key}.png`);
    if (!out.has(it.key) && existsSync(src) && !LOOK_HOLD[family]?.has(it.key)) out.set(it.key, { item: { key: it.key, name: it.label ?? it.key }, batch: 'first_ten', sheet: `${family}_first_ten`, raw: raws.length ? `docs/assets/assets_bulk/source_png/${raws.at(-1)}` : null, src, firstTen: true });
  }
  return out;
}

// OneDrive can refuse a write for a moment (UNKNOWN or EINVAL on open; 27 November 2026 it lost a whole category run's rows at
// the final write): retry before giving up.
function writeRetry(file, text) {
  for (let i = 0; ; i++) {
    try { return writeFileSync(file, text); }
    catch (e) { if (i >= 20) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500); }
  }
}
// The reviews this script already appended, by id: a run that died before writing its rows is recovered from them (the art file
// with the same hash is the processed picture), never processed and recorded twice.
const reviewed = new Map();
for (const line of readFileSync(PROV, 'utf8').split('\n')) {
  if (!line.includes('"id":"review-assets_bulk.')) continue;
  try { const r = JSON.parse(line); reviewed.set(r.id, r); } catch { /* a line another writer is appending */ }
}

const call = (op, args) => JSON.parse(execFileSync(imagegenCli().exe, ['--project-root', ROOT, '--json', 'call', op, JSON.stringify(args)], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }));

const [family, ...flags] = process.argv.slice(2), flag = flags.find(f => f === '--dry');
// --shard=i/n: this run takes every n-th key from the i-th (0-based), so n runs install one family side by side.
const [shardI, shardN] = (flags.find(f => f.startsWith('--shard='))?.slice(8).split('/').map(Number)) ?? [0, 1];
if (!FAMILIES.includes(family)) { console.log(`usage: install_icons.mjs ${FAMILIES.join('|')} [--dry]`); process.exit(1); }
const dry = flag === '--dry';
const uses = spriteUses();
const rowsDoc = json(ROWS);
// Only an accepted row counts as installed: a planned row (another lane's placeholder) gives way to the accepted picture.
const have = new Set(rowsDoc.sprites.filter(r => r.status === 'accepted').map(r => r.sprite));
const dropPlanned = sprite => { rowsDoc.sprites = rowsDoc.sprites.filter(r => !(r.sprite === sprite && r.status !== 'accepted')); };
const pending = existsSync(PENDING) ? json(PENDING) : { about: 'Reviewed icons waiting for a sprite of their own (the content lane gives every entry its own spriteType); install_icons.mjs installs them once the sprite exists.', items: {} };
const report = { installed: [], waiting: [], skipped: [] };
const mine = [], done = new Set();   // this run's accepted rows and installed keys, merged into the files at the end
let idx = -1;
for (const [key, a] of accepted(family)) {
  if (++idx % shardN !== shardI) continue;
  const sprite = entrySprite(family, key);
  const users = sprite ? (uses.get(sprite) ?? []) : [];
  // Only a sprite of the family's own kind: a decision that shows an idea's picture keeps it until it has its own sprite.
  // A sprite from the content lane's map is the entry's own (a name group of several ids shares it on purpose).
  const own = sprite && PREFIX[family].test(sprite) && (OWN_BY_NAME.has(family) || mapped(family, key) || users.length === 1) && (mapped(family, key) ? true : gfxCount(sprite) === 1);
  // A mapped sprite is declared at build time by modules/own_sprites.mjs (interface/zin_own_sprites.gfx), not in interface/ here.
  if (!own) { report.waiting.push(`${key} (${sprite ?? 'no sprite'}: ${users.length} uses, declared ${sprite ? gfxCount(sprite) : 0} times)`); pending.items[`${family}:${key}`] = { family, key, sprite, src: path.relative(ROOT, a.src).replace(/\\/g, '/'), batch: a.batch, sheet: a.sheet }; continue; }
  if (have.has(sprite)) { report.skipped.push(`${key} (${sprite} has a row)`); continue; }
  if (dry) { report.installed.push(`${key} -> ${sprite}`); continue; }
  const prior = reviewed.get(`review-assets_bulk.${family}.${key}`);
  if (prior && existsSync(path.join(ROOT, prior.out)) && sha256(readFileSync(path.join(ROOT, prior.out))) === prior.sha256) {
    { const row = { sprite, family, status: 'accepted', source: prior.out, sha256: prior.sha256, subject: a.item.name, approval: prior.id }; dropPlanned(sprite); rowsDoc.sprites.push(row); mine.push(row); done.add(`${family}:${key}`); }
    have.add(sprite); delete pending.items[`${family}:${key}`];
    report.installed.push(`${key} -> ${sprite} (recovered from its review line)`);
    continue;
  }
  // One item's tool error (a refused name, a lock timeout) skips that item; the run goes on and a rerun picks it up.
  let proc;
  try { proc = call('hoi4.image_process', { import: { path: path.relative(ROOT, a.src).replace(/\\/g, '/'), family, feature_slug: 'assets_bulk', asset: assetName(`${family}_${key}`) } }); }
  catch (e) { report.skipped.push(`${key} (process: ${String(e.stdout ?? e.message).match(/"message": "([^"]*)/)?.[1] ?? 'failed'})`); continue; }
  const val = call('hoi4.image_validate', { targets: [proc.artifact_id] });
  if (val.failed || val.results?.[0]?.status !== 'pass') { report.skipped.push(`${key} (validation ${val.results?.[0]?.status ?? 'failed'}: ${(val.results?.[0]?.findings ?? []).map(f => f.code).join(', ')})`); continue; }
  const dir = path.join(ROOT, 'art/source/sprite_art', family);
  mkdirSync(dir, { recursive: true });
  const out = path.join(dir, `${key}.png`);
  copyFileSync(path.join(ROOT, proc.path), out);
  const bytes = readFileSync(out), sha = sha256(bytes), rel = path.relative(ROOT, out).replace(/\\/g, '/'), at = new Date().toISOString();
  appendFileSync(PROV, JSON.stringify({ id: `assets_bulk.${family}.${key}`, out: rel, sha256: sha, model: 'gpt-6-luna', provider: 'chatgpt_login', source_sheet: a.raw, batch: a.batch, sheet: a.sheet, cut: path.relative(ROOT, a.src).replace(/\\/g, '/'), processed: { artifact_id: proc.artifact_id, recipe: proc.recipe }, kind: 'icon', accepted: false, note: `Bulk asset redraw: ${a.item.name}, cut from its reviewed sheet and processed by its family`, at }) + '\n');
  // the generation record the asset gate reads (a string prompt: the sheet's prompt record), beside the cut's install and review lines
  { const g = generationLine({ family, key, out: rel, sha, raw: a.raw, batch: a.batch, sheet: a.sheet, at }); if (g) appendFileSync(PROV, JSON.stringify(g) + '\n'); }
  appendFileSync(PROV, JSON.stringify({ id: `review-assets_bulk.${family}.${key}`, out: rel, sha256: sha, accepted: true, reviewer: a.firstTen ? `owner (answer 179 approved the family's first ten, ${a.sheet}); answer 225 passed the family for installs` : `assets lead (sheet ${a.sheet} of ${a.batch} reviewed beside the approved first ten; owner answer 225 passed the family)`, kind: 'icon', at }) + '\n');
  { const row = { sprite, family, status: 'accepted', source: rel, sha256: sha, subject: a.item.name, approval: `review-assets_bulk.${family}.${key}` }; dropPlanned(sprite); rowsDoc.sprites.push(row); mine.push(row); done.add(`${family}:${key}`); }
  have.add(sprite);
  delete pending.items[`${family}:${key}`];
  report.installed.push(`${key} -> ${sprite}`);
}
// Merge on write: the files are read again and only this run's rows and keys change, so shards running side by side keep each
// other's work.
if (!dry) {
  const rowsNow = json(ROWS);
  for (const row of mine) {
    rowsNow.sprites = rowsNow.sprites.filter(r => !(r.sprite === row.sprite && r.status !== 'accepted'));
    if (!rowsNow.sprites.some(r => r.sprite === row.sprite && r.status === 'accepted')) rowsNow.sprites.push(row);
  }
  writeRetry(ROWS, JSON.stringify(rowsNow, null, 1) + '\n');
  const pendNow = existsSync(PENDING) ? json(PENDING) : { about: pending.about, items: {} };
  for (const k of done) delete pendNow.items[k];
  for (const [k, v] of Object.entries(pending.items)) if (!done.has(k) && k.startsWith(`${family}:`)) pendNow.items[k] = v;
  writeRetry(PENDING, JSON.stringify(pendNow, null, 1) + '\n');
}
console.log(JSON.stringify({ family, installed: report.installed.length, waiting: report.waiting.length, skipped: report.skipped, sampleInstalled: report.installed.slice(0, 5), sampleWaiting: report.waiting.slice(0, 5) }, null, 1));
