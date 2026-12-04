// Focus art (UI overhaul lane I4; plan in docs/plans/ui_overhaul/handoffs/I4_plan.md). Every focus has its own picture (K69):
// one picture per focus, and one per genuinely general group (icon_shares.json, general_focus; design system §4.5).
// The picture is a framed badge (K159; docs/plans/zin-art/icon_families.md): the frame family follows the focus's branch
// (tools/content/data/focus_badges.json), cut along its own outline (lib/badge_cut.mjs) from a gpt-6-luna sheet of 12 (4 × 3) on
// magenta, 100 × 88. The round slate-ringed plates of K69 (method medallion) stay accepted until their keys' badges are accepted.
// The cell map tools/content/data/focus_art_cells.json lists every sheet in production order with its status. Only an "accepted"
// sheet is cut and shipped, and only when its generation has a review line in the provenance log; the compiler then names the
// per-focus sprite for the focuses on that sheet. Every other focus keeps its catalogue icon, so the build stays whole while the trees
// are replaced one by one (an accepted sheet with no art fails the build).
//
//   focusIconKey(treeId, focusKey)      the sprite key of a focus: general groups share general_<slug>, else <tree>_<focus key>
//   focusArtAccepted(treeId, focusKey)  true when the focus's sheet is accepted (the compiler uses the per-focus sprite)
//   focusFamilies(tree)                 the frame family of each focus of a tree (its branch's)
//   planFocusSheets(trees)              the badge sheets in production order (12 per sheet in branch order, one tree per run of sheets)
//   focusBadgeBriefs(sheets, subjects, tree)  the imagegen brief of each planned badge sheet
//   buildFocusArt(staged, opts)         cuts the accepted sheets into DDS pictures and writes the two sprite files
//   CLI: node tools/content/modules/focus_art.mjs plan                              rewrites the cell map (existing sheet status is kept)
//        node tools/content/modules/focus_art.mjs preview <sheet>                   cuts one raw sheet into a contact sheet for review
//        node tools/content/modules/focus_art.mjs badge-briefs <tree> <briefs.json> the briefs of a tree's planned badge sheets
//        node tools/content/modules/focus_art.mjs badge-pack                        writes the style pack zin_focus_badges
import { rowPlan } from '../lib/row_plan.mjs';
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ART, rawFile, provenanceFile } from '../lib/paths.mjs';
import { findRegionsAdaptive } from '../lib/sheets.mjs';
import { cutBadgeSheet, BADGE } from '../lib/badge_cut.mjs';
import { keyCleanup } from '../lib/key_residue.mjs';
import { fromRaw, dds } from '../lib/raster.mjs';
import { acceptance } from './presentation.mjs';
import { PIECES_ROUTE, loadPiece } from '../lib/accepted_pieces.mjs';

const sha256 = b => createHash('sha256').update(b).digest('hex');
const here = path.dirname(fileURLToPath(import.meta.url));
export const CELLS_FILE = path.join(here, '..', 'data', 'focus_art_cells.json');
export const SUBJECTS_FILE = path.join(here, '..', 'data', 'focus_art_subjects.json');
export const BADGES_FILE = path.join(here, '..', 'data', 'focus_badges.json');
export const SHARES_FILE = path.join(here, '..', 'data', 'ui', 'icon_shares.json');
export const FOCUS_DIR = 'gfx/interface/goals/zin/focus';
export const FOCUS_W = 100, FOCUS_H = 88, PAD_X = 6, INSET = 2, PER_SHEET = 12, COLS = 4;
export const MAJOR_ORDER = ['aenor', 'lerendor', 'magical_forest', 'worshipdom', 'mirolon', 'goldoroth', 'gala', 'gunwaith', 'noris', 'coldor', 'volgan', 'stabilo', 'zol'];

// ------------------------------------------------------------------------------------------------ keys and acceptance
// Focus id of a focus (the name the engine and the share list use): zin_<tree>_<focus key>.
export const focusId = (treeId, focusKey) => `zin_${treeId}_${focusKey}`;

// Focus id -> general group key (general_<slug>), from the general_focus entries of icon_shares.json.
export function generalGroups(shares) {
  const out = new Map();
  for (const s of shares.shares ?? []) {
    if (s.kind !== 'general_focus') continue;
    const key = s.id.replace(/^general_focus:/, 'general_');
    for (const c of s.concepts) out.set(c.replace(/^focus:/, ''), key);
  }
  return out;
}
const SHARES = existsSync(SHARES_FILE) ? generalGroups(JSON.parse(readFileSync(SHARES_FILE, 'utf8'))) : new Map();

// The tree id and the focus key are joined by a double underscore, so no key can read as a culture or tag id (the roster migration
// renames single-underscore culture ids; a focus key must not carry one).
export function focusIconKey(treeId, focusKey, groups = SHARES) {
  return groups.get(focusId(treeId, focusKey)) ?? `${treeId}__${focusKey}`;
}

const CELLS = existsSync(CELLS_FILE) ? JSON.parse(readFileSync(CELLS_FILE, 'utf8')) : { sheets: [] };
// The frame families, materials and bans of the focus badges (K159), and the family of every branch.
export const BADGES = existsSync(BADGES_FILE) ? JSON.parse(readFileSync(BADGES_FILE, 'utf8')) : { families: {}, materials: {}, bans: [], trees: {} };
// The keys an accepted sheet ships: all its keys but those the review held back (`exclude`, K159: a badge that failed the lead's gate
// keeps its present icon until its repair is accepted).
export const shippedKeys = s => (s.status === 'accepted' ? s.keys.filter(k => !(s.exclude ?? []).includes(k)) : []);
// The keys that have an accepted badge (K159); their round K69 plates are no longer cut.
export const badgedKeys = sheets => new Set(sheets.filter(s => s.method === 'badge').flatMap(shippedKeys));
const ACCEPTED = new Set(CELLS.sheets.flatMap(shippedKeys));
// True when the focus's picture is accepted: the compiler then names the per-focus sprite instead of the catalogue key.
export const focusArtAccepted = (treeId, focusKey) => ACCEPTED.has(focusIconKey(treeId, focusKey));
// The picture key a focus names, or null (it keeps its catalogue icon): its own accepted picture first; a focus of a copied block
// (expandCopies marks it copied_from '<shared tree>:<module>') otherwise shows its shared tree's accepted picture, as the plan says
// (PLANNED_NOTE). Without this the copies of 20 regional trees fell back to the round catalogue icons (answer 408, 4 December 2026).
export function focusArtKey(treeId, focus, isAccepted = k => ACCEPTED.has(k), groups = SHARES) {
  const own = focusIconKey(treeId, focus.key, groups);
  if (isAccepted(own)) return own;
  const src = typeof focus.copied_from === 'string' ? focus.copied_from.split(':')[0] : null;
  const copied = src ? focusIconKey(src, focus.key, groups) : null;
  return copied && isAccepted(copied) ? copied : null;
}
export const focusSpriteName = key => `GFX_focus_zin_${key}`;
// Every accepted picture key (the sprites a per-focus icon line may name).
export const focusArtAcceptedKeys = () => new Set(ACCEPTED);
// The picture keys the compiler named in this build: only these plates are cut and shipped (a plate nothing names is not shipped).
const USED = new Set();
export const resetFocusPlates = () => USED.clear();
export const noteFocusPlate = key => USED.add(key);

// ------------------------------------------------------------------------------------------------ plan
// Production order: the major trees first (the lead's list plus volgan, stabilo and zol), then regional, then shared, each alphabetical.
export function productionOrder(treeIds) {
  const ids = [...treeIds];
  const major = MAJOR_ORDER.filter(t => ids.includes(t));
  const rest = ids.filter(t => !major.includes(t));
  return [...major, ...rest.filter(t => t.startsWith('regional_')).sort(), ...rest.filter(t => !t.startsWith('regional_')).sort()];
}

// The frame family of every focus (K159): a focus takes the family of the nearest branch head up its first-prerequisite chain
// (focus_badges.json trees.<tree>.branches); a focus under no listed head takes the tree's most common family.
export function focusFamilies(tree, badges = BADGES) {
  const t = badges.trees?.[tree.id];
  if (!t) throw new Error(`focus badges: no branch families for tree ${tree.id} (tools/content/data/focus_badges.json)`);
  const by = new Map(tree.focuses.map(f => [f.key, f])), out = new Map();
  const count = {}; for (const fam of Object.values(t.branches)) count[fam] = (count[fam] ?? 0) + 1;
  const fallback = Object.entries(count).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0];
  const rules = (badges.subjectFamilies ?? []).map(r => [new RegExp(r.match, 'i'), r.family]);
  for (const f of tree.focuses) {
    let c = f, fam;
    for (let n = 0; c && n < 200 && !fam; n++) { fam = t.branches[c.key]; c = by.get(c.prerequisite?.[0]?.[0]); }
    // A focus's own subject overrides its branch (focus_badges.json subjectFamilies): a treasury under a sea branch is still the court's.
    const own = rules.find(([re]) => re.test(`${f.key.replace(/_/g, ' ')} ${f.name ?? ''}`));
    out.set(f.key, own ? own[1] : (fam ?? fallback));
  }
  return out;
}

// The focus keys of a tree in branch order: the branches in the order of the data file, the focuses of each in file order.
function branchOrder(tree, badges = BADGES) {
  const heads = Object.keys(badges.trees[tree.id].branches), by = new Map(tree.focuses.map(f => [f.key, f]));
  const headOf = f => { let c = f; for (let n = 0; c && n < 200; n++) { if (heads.includes(c.key)) return c.key; c = by.get(c.prerequisite?.[0]?.[0]); } return null; };
  const rank = new Map(tree.focuses.map((f, i) => [f.key, [(h => (h === null ? heads.length : heads.indexOf(h)))(headOf(f)), i]]));
  return [...tree.focuses].sort((a, b) => rank.get(a.key)[0] - rank.get(b.key)[0] || rank.get(a.key)[1] - rank.get(b.key)[1]);
}

// trees: [{ id, focuses: [{ key, prerequisite }] }] in file order. Returns the badge sheets (K159): one picture per focus, a general group
// once (at its first member in production order), the cells in branch order, 12 pictures per sheet and per tree, each cell's frame family
// in `frames`, sheet names focus-<tree>-b<nn>. `prior` is the current cell map's sheets: an accepted badge sheet stays as it is, and the
// tree's other keys (its held-back cells among them) are planned on the sheets after it, numbered on from the last accepted one.
export function planFocusSheets(trees, groups = SHARES, badges = BADGES, prior = []) {
  const byId = new Map(trees.map(t => [t.id, t]));
  const seen = new Set(), sheets = [];
  for (const id of productionOrder(byId.keys())) {
    const t = byId.get(id), fams = focusFamilies(t, badges), keys = [], frames = [];
    for (const f of branchOrder(t, badges)) {
      const key = focusIconKey(t.id, f.key, groups);
      if (key.startsWith('general_')) { if (seen.has(key)) continue; seen.add(key); }
      keys.push(key); frames.push(fams.get(f.key));
    }
    const kept = prior.filter(s => s.tree === t.id && s.method === 'badge' && s.status === 'accepted');
    const done = new Set(kept.flatMap(shippedKeys));
    sheets.push(...kept);
    const todo = keys.map((k, i) => [k, frames[i]]).filter(([k]) => !done.has(k));
    let nn = kept.reduce((m, s) => Math.max(m, Number(s.sheet.match(/-b(\d+)$/)?.[1] ?? 0)), 0) + 1;
    for (let i = 0; i < todo.length; i += PER_SHEET, nn++) {
      const chunk = todo.slice(i, i + PER_SHEET);
      sheets.push({ sheet: `focus-${t.id}-b${String(nn).padStart(2, '0')}`, tree: t.id, method: 'badge', cols: COLS, rows: Math.ceil(chunk.length / COLS), keys: chunk.map(c => c[0]), frames: chunk.map(c => c[1]), status: 'planned' });
    }
  }
  return sheets;
}

// The focus trees of docs/design/focus (file order), for the planner and the CLI.
export function readFocusTrees(dir = path.join(here, '..', '..', '..', 'docs', 'design', 'focus')) {
  return readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => {
    const d = JSON.parse(readFileSync(path.join(dir, f), 'utf8'));
    return { id: d.id, focuses: d.focuses.map(x => ({ key: x.key, name: x.name, prerequisite: x.prerequisite })) };
  });
}

// K195 (owner, 18 November 2026): one icon hand for every realm. The scope question it left open is settled by answers 169, 174 and
// 179 (23 November 2026): every unique focus tree gets its own icon per focus, the general groups share one, and production runs on
// the owner's approval of the first tens. Every tree is open (PLANNED_OPEN null); the note records where the scope comes from.
export const PLANNED_NOTE = "in production on the owner's word (answers 169, 174 and 179, 23 November 2026): every unique focus tree gets its own icon per focus, general groups share one, copied blocks show their shared tree's icons. docs/plans/assets_bulk/README.md";
export const PLANNED_OPEN = null;

// Rewrites the cell map. A sheet that keeps its name and keys keeps its status (accepted sheets stay accepted). An accepted round
// sheet (K69, method medallion) stays, first in the map, until every one of its keys is on an accepted badge sheet (K159).
export function writeCellMap(sheets, file = CELLS_FILE) {
  const old = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { sheets: [] };
  const prior = new Map(old.sheets.map(s => [s.sheet, s]));
  const fresh = sheets.map(s => {
    const p = prior.get(s.sheet);
    // An accepted sheet keeps its route and its held keys (the pieces route, lib/accepted_pieces.mjs).
    return p && JSON.stringify(p.keys) === JSON.stringify(s.keys) ? { ...s, status: p.status, ...(p.review ? { review: p.review } : {}), ...(p.route ? { route: p.route } : {}), ...(p.exclude ? { exclude: p.exclude } : {}) } : s;
  });
  const badged = badgedKeys(fresh);
  const kept = old.sheets.filter(s => s.method === 'medallion' && s.status === 'accepted' && !s.keys.every(k => badged.has(k)) && !sheets.some(n => n.sheet === s.sheet));
  const merged = [...kept, ...fresh];
  const cells = {
    source: 'Layouts of the focus icon sheets (art store raw/focus/<sheet>.png, generated with gpt-6-luna). Numbers and ids only; the builder reads this file and the accepted sheets (tools/content/modules/focus_art.mjs). A focus keeps its catalogue icon until its sheet is accepted.',
    complete: merged.every(s => s.status === 'accepted'),
    planned: PLANNED_NOTE,
    sheets: merged,
  };
  writeFileSync(file, JSON.stringify(cells, null, 1) + '\n');
  return cells;
}

// ------------------------------------------------------------------------------------------------ imagegen briefs (K159 badges)
export const BADGE_PACK = 'zin_focus_badges';

// The grid row by row for a sheet with empty places (lib/row_plan.mjs).
export { rowPlan };
const tomlStr = v => JSON.stringify(v);

// The style pack of the badge sheets (.hoi4-imagegen/packs/zin_focus_badges/pack.toml), written from focus_badges.json so the look, the
// sheet form and the bans have one source. The briefs carry the families, the material and the subjects of each sheet.
export function badgePack(badges = BADGES) {
  const form = [
    'An asset sheet of national focus badges seen straight on, in the exact grid of 4 columns that the sheet\'s list gives, row by row, on a perfectly flat, uniform pure magenta (#FF00FF) background that fills the whole {w}x{h} canvas, with wide magenta gutters and a magenta margin at every edge.',
    'Every badge is clearly wider than tall (about 9 wide to 8 tall), fills most of its own grid cell, and stands alone with its own irregular outline; nothing touches another badge or the edge of the canvas.',
    'Each badge has a deep, many-layered frame of real depth and a strongly coloured core field; its subject is ONE big simple object with a bold silhouette that reads at 64 pixels, and breaks out of the frame at the top or the sides.',
    'Badges of the same frame family share their family\'s materials but never the same outline: within a family every frame differs, like the base game\'s focus badges, never one plaque repeated.',
    'The magenta is a flat key colour only: no shadow, glow, gradient, texture or reflection on it, and no magenta, pink, violet or purple anywhere inside a badge, not even in small berries, flowers, gems, cloth or shadows.',
  ];
  const neg = [...badges.bans, 'watermark or signature', 'a plain thin border or a plain rectangular plate', 'the same frame repeated', 'a polished, glossy, game-store sheen', 'magenta, pink or purple inside a badge', 'a drawn checkerboard pattern'];
  return ['schema = 1', `name = ${tomlStr(BADGE_PACK)}`, `description = ${tomlStr('ZIN focus badges (K159): sheets of twelve framed focus badges on a flat magenta key, cut along their own outline by tools/content/lib/badge_cut.mjs. Written by tools/content/modules/focus_art.mjs badge-pack from tools/content/data/focus_badges.json; do not edit.')}`, '',
    '[families.gui_texture]', `look = ${tomlStr(badges.look)}`, 'form = [', ...form.map(f => `    ${tomlStr(f)},`), ']', 'negative = [', ...neg.map(n => `    ${tomlStr(n)},`), ']', '',
    '[families.gui_texture.processing]', 'fill_canvas = true', ''].join('\n');
}

// The brief of each planned badge sheet of a tree: the families on the sheet with their colours and their variants taken in turn (so no
// family repeats one outline on a sheet), the tree's material, and the subject of every cell (focus_art_subjects.json, keyed by icon key).
// The bans reach the prompt through the pack's avoid list. Throws on a missing subject or a people with no material, so a sheet is
// never briefed with a gap.
export function focusBadgeBriefs(sheets, subjects, tree, badges = BADGES) {
  const t = badges.trees[tree];
  if (!t) throw new Error(`focus badges: no tree ${tree}`);
  const people = t.people[0] ?? 'men';
  if (!(people in badges.materials)) throw new Error(`focus badges: no material for the people ${people} (tree ${tree}); set it from the people's lore in focus_badges.json`);
  const material = badges.materials[people];
  return sheets.map(s => {
    const missing = s.keys.filter(k => !subjects.has(k));
    if (missing.length) throw new Error(`${s.sheet}: no subject for ${missing.join(', ')}`);
    const turn = {}, cells = s.keys.map((k, i) => {
      const fam = badges.families[s.frames[i]];
      if (!fam) throw new Error(`${s.sheet}: unknown frame family ${s.frames[i]}`);
      // A single badge (answer 232) has no neighbours to turn the variant: it takes the variant its key hashes to, so a tree's single
      // badges of one family do not all wear the same frame (b168, 27 November 2026: 42 identical frames).
      const n = s.keys.length === 1 ? parseInt(sha256(k).slice(0, 8), 16) : (turn[s.frames[i]] = (turn[s.frames[i]] ?? -1) + 1);
      const v = fam.variants[n % fam.variants.length];
      return `${i + 1} (${fam.name}: ${v}): ${subjects.get(k)}.`;
    });
    const palettes = [...new Set(s.frames)].map(f => `${badges.families[f].name}: ${badges.families[f].palette}`).join('; ');
    // Owner answer 232: one badge per request, alone and large in the middle of the canvas (assets_bulk/one_asset.mjs).
    const brief = s.keys.length === 1 ? [
      'ONE NATIONAL FOCUS BADGE for an original high-fantasy grand-strategy game, on flat magenta, alone in the middle of the canvas and filling most of its height, with a wide empty magenta margin round it.',
      material ? `Its frame is made of this people's own material: ${material}. The frame's form stays its family's.` : '',
      `The frame family and its colours: ${palettes}.`,
      cells[0].replace(/^1 /, 'The badge '),
      'No figure shows a face. No text, letters, numbers, runes or writing anywhere. An original world: nothing from any existing film, book or game, nothing like the Lord of the Rings. No modern objects, no firearms. Nothing purple, violet or pink, not even a berry, flower, fletching or cushion; no fleur-de-lis or scallop shell on the frame. The frame is never a ring, disc, wreath or round porthole: its outline is the form its family names. No lamp or lantern unless the badge names one; nothing hangs from an upright post with a crossbar; a crown ends in points or leaves, never a cross. Only this one badge: no second badge, no copies, no sketches round it.',
    ].filter(Boolean).join('\n') : [
      `${s.keys.length} NATIONAL FOCUS BADGES for an original high-fantasy grand-strategy game, on flat magenta, in ${s.cols} columns and ${s.rows} rows, read left to right and top to bottom.`,
      rowPlan(s.keys.length, s.cols, s.rows, 'badge'),
      material ? `Every frame is made of this people's own material: ${material}. The frame's form stays its family's.` : '',
      `The frame families on this sheet and their colours: ${palettes}.`,
      'Each badge below names its frame family and the frame to draw. Where two badges share a frame, they differ in their crest, ornament and colour, so no two frames on the sheet look alike.',
      ...cells,
      'Colour varies by badge; no two neighbours share a palette. No figure shows a face. No text, letters, numbers, runes or writing anywhere. An original world: nothing from any existing film, book or game, nothing like the Lord of the Rings. No modern objects, no firearms. Nothing purple, violet or pink, not even a berry, flower, fletching or cushion; no fleur-de-lis or scallop shell on any frame. No frame is a ring, disc, wreath or round porthole: each outline is the form its family names. No lamp or lantern unless the badge names one; nothing hangs from an upright post with a crossbar; a crown ends in points or leaves, never a cross.',
    ].filter(Boolean).join('\n');
    if (brief.length > 4000) throw new Error(`${s.sheet}: the brief is ${brief.length} characters, over the tool's 4000`);
    return { sheet: s.sheet, tree, asset: s.sheet.replace(/-/g, '_'), canvas: [1536, 1024], style_pack: BADGE_PACK, keys: s.keys, frames: s.frames, brief };
  });
}

// ------------------------------------------------------------------------------------------------ cutting and shipping
// A round alpha mask: the circle of the medallion, antialiased at its rim (same form as the technology plates).
function roundMask(buf, w, h) {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = ((x + 0.5) / w) * 2 - 1, dy = ((y + 0.5) / h) * 2 - 1, d = Math.sqrt(dx * dx + dy * dy);
    const a = d <= 0.97 ? 255 : d >= 1 ? 0 : Math.round(255 * (1 - d) / 0.03);
    buf[(y * w + x) * 4 + 3] = Math.min(buf[(y * w + x) * 4 + 3], a);
  }
  return buf;
}

// The manifest ops of a sheet's cut, by its method.
const CUT_OPS = {
  medallion: () => ['detect medallion', `cut ${INSET}px inset`, `contain ${FOCUS_H}x${FOCUS_H}`, 'circle alpha', `pad ${PAD_X}px each side`],
  badge: alpha => [alpha === 'sheet' ? 'sheet alpha' : 'chroma key', 'defringe', 'pieces by grid cell', 'trim', `contain ${FOCUS_W - 2 * BADGE.margin}x${FOCUS_H - 2 * BADGE.margin}`, `centre in ${FOCUS_W}x${FOCUS_H}`, 'key cleanup'],
};

// Cuts one accepted sheet into its focus pictures. A badge sheet (K159) is cut along the painting's own outline (lib/badge_cut.mjs);
// a medallion sheet (K69, the round plates the badges replace) by detection of the 12 (or fewer) medallions, the medallion fitted to
// the height, the circle alpha, and transparent margins to the 100 × 88 frame.
async function cutFocusSheet(file, sheet) {
  if (sheet.method === 'badge') {
    const { pieces, report } = await cutBadgeSheet(file, sheet, { w: FOCUS_W, h: FOCUS_H });
    // The same key cleanup as the review cut (batch.mjs), so the game gets what was reviewed: soft key-tinted edges and the
    // enclosed key gaps between leaves (pink dots) are cleared.
    for (const p of pieces) keyCleanup(p.buf);
    return pieces.map(p => ({ ...p, ops: CUT_OPS.badge(report.alpha) }));
  }
  if (sheet.method !== 'medallion') throw new Error(`${sheet.sheet}: unknown cut method ${sheet.method}`);
  const n = sheet.keys.length;
  const r = await findRegionsAdaptive(file, n, { cols: sheet.cols, rows: sheet.rows, aspect: [0.75, 1.33], minAreaFraction: 0.25 });
  if (!r.ok) throw new Error(`${sheet.sheet}: found ${r.found ?? '?'} medallions, expected ${n}`);
  const pieces = [];
  for (const [i, key] of sheet.keys.entries()) {
    const b = r.regions[i];
    const m = await sharp(file).removeAlpha()
      .extract({ left: b.x0 + INSET, top: b.y0 + INSET, width: b.x1 - b.x0 - 2 * INSET, height: b.y1 - b.y0 - 2 * INSET })
      .resize(FOCUS_H, FOCUS_H, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 1 }, kernel: 'lanczos3' })
      .ensureAlpha().raw().toBuffer();
    const disc = roundMask(m, FOCUS_H, FOCUS_H);
    const framed = await sharp(disc, { raw: { width: FOCUS_H, height: FOCUS_H, channels: 4 } })
      .extend({ top: 0, bottom: 0, left: PAD_X, right: PAD_X, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .ensureAlpha().raw().toBuffer();
    pieces.push({ key, buf: framed, cell: i, ops: CUT_OPS.medallion() });
  }
  return pieces;
}

const spriteBlock = (name, file) => `\tspriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${file}"\n\t}`;
const shineBlock = (name, file) => {
  const anim = rot => `\t\tanimation = {\n\t\t\tanimationmaskfile = "${file}"\n\t\t\tanimationtexturefile = "gfx/interface/goals/shine_overlay.dds"\n\t\t\tanimationrotation = ${rot}\n\t\t\tanimationlooping = no\n\t\t\tanimationtime = 0.75\n\t\t\tanimationdelay = 0\n\t\t\tanimationblendmode = "add"\n\t\t\tanimationtype = "scrolling"\n\t\t\tanimationrotationoffset = { x = 0.0 y = 0.0 }\n\t\t\tanimationtexturescale = { x = 1.0 y = 1.0 }\n\t\t}`;
  return `\tSpriteType = {\n\t\tname = "${name}_shine"\n\t\ttexturefile = "${file}"\n\t\teffectFile = "gfx/FX/buttonstate.lua"\n${anim('-90.0')}\n${anim('90.0')}\n\t\tlegacy_lazy_load = no\n\t}`;
};
const gfxFile = (comment, blocks) => `# Generated by the ZIN content builder (modules/focus_art.mjs). ${comment}\nspriteTypes = {\n${blocks.join('\n')}\n}\n`;

// Writes the accepted focus plates (DDS, a8r8g8b8 like every ZIN picture) and their two sprite files into the staged tree.
// Returns the keys shipped. Throws when an accepted sheet has no raw picture or no accepted review line.
export async function buildFocusArt(staged, { cells = CELLS, provenance, warn = () => {} } = {}) {
  const prov = provenance ?? (existsSync(provenanceFile()) ? (await readFile(provenanceFile(), 'utf8')).split('\n').filter(Boolean).map(l => JSON.parse(l)) : []);
  const shipped = [], manifest = [], sources = new Map();
  const badged = badgedKeys(cells.sheets);
  for (const sheet of cells.sheets) {
    if (sheet.status !== 'accepted') continue;
    // The pieces route (lib/accepted_pieces.mjs): the reviewed cut pieces ship, each checked against the sheet's acceptance line.
    if (sheet.route === PIECES_ROUTE) {
      for (const key of shippedKeys(sheet).filter(k => USED.has(k))) {
        const p = await loadPiece('focus', sheet.sheet, key, prov, { size: [FOCUS_W, FOCUS_H] });
        const out = `${FOCUS_DIR}/${key}.dds`, data = dds(fromRaw(p.rgba, FOCUS_W, FOCUS_H));
        staged.add(out, data);
        staged.add(`art/source/${p.rel}`, p.bytes);
        shipped.push(key);
        manifest.push({ out, source: `art/source/${p.rel}`, sourceSha256: p.sha, sheet: sheet.sheet, rawSheet: p.line.raw ?? null, rawSha256: p.line.rawSha256 ?? null, approval: p.line.id, ops: ['the reviewed cut piece (magenta key, cut along the outline, fit 100x88, key cleanup)', 'dds a8r8g8b8'], sha256: sha256(data) });
      }
      continue;
    }
    const rel = `focus/${sheet.sheet}.png`;
    let bytes;
    try { bytes = await readFile(rawFile(rel)); } catch { throw new Error(`accepted focus sheet ${sheet.sheet} has no raw picture (${rel})`); }
    const acc = acceptance(prov, rel, bytes);
    if (!acc.ok) throw new Error(`accepted focus sheet ${sheet.sheet}: ${acc.why}`);
    // A key on an accepted badge sheet takes its badge: the round plate of the same key is not cut (K159 replaces K69's plates).
    const held = new Set(sheet.exclude ?? []);
    const pieces = (await cutFocusSheet(rawFile(rel), sheet)).filter(p => USED.has(p.key) && !held.has(p.key) && (sheet.method === 'badge' || !badged.has(p.key)));
    if (!pieces.length) continue;
    // The accepted source sheet travels with the build (art/source/focus, like the technology sheets), so every plate traces to its generation.
    sources.set(`focus/${sheet.sheet}.png`, { bytes, sha: acc.sha });
    for (const p of pieces) {
      const out = `${FOCUS_DIR}/${p.key}.dds`, data = dds(fromRaw(p.buf, FOCUS_W, FOCUS_H));
      staged.add(out, data);
      shipped.push(p.key);
      manifest.push({ out, source: `art/source/focus/${sheet.sheet}.png`, sourceSha256: acc.sha, cell: p.cell, ops: p.ops, sha256: sha256(data) });
    }
  }
  for (const [rel, s] of [...sources].sort(([a], [b]) => a.localeCompare(b, 'en'))) staged.add(`art/source/${rel}`, s.bytes);
  if (shipped.length) {
    staged.text('interface/zin_focus_art.gfx', gfxFile('Focus plates of the Chronicle (one per focus, one per general group; lane I4).', shipped.map(k => spriteBlock(focusSpriteName(k), `${FOCUS_DIR}/${k}.dds`))));
    staged.text('interface/zin_focus_art_shine.gfx', gfxFile('Shine sprites of the focus plates (vanilla goals_shine.gfx structure).', shipped.map(k => shineBlock(focusSpriteName(k), `${FOCUS_DIR}/${k}.dds`))));
  }
  if (manifest.length) staged.add('art/source/focus_art_manifest.json', Buffer.from(JSON.stringify({ generator: 'tools/content/modules/focus_art.mjs', files: manifest.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  if (!cells.complete) warn(`focus art: ${shipped.length} plates shipped; the other focuses keep their catalogue icon`);
  return new Set(shipped);
}

// ------------------------------------------------------------------------------------------------ CLI
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, tree, out] = process.argv.slice(2);
  if (cmd === 'plan') {
    const cells = writeCellMap(planFocusSheets(readFocusTrees(), SHARES, BADGES, existsSync(CELLS_FILE) ? JSON.parse(readFileSync(CELLS_FILE, 'utf8')).sheets : []));
    console.log(JSON.stringify({ sheets: cells.sheets.length, accepted: cells.sheets.filter(s => s.status === 'accepted').length, pictures: cells.sheets.reduce((a, s) => a + s.keys.length, 0) }));
  } else if (cmd === 'preview') {
    // Review aid: cuts one raw sheet into its final-size plates and writes a contact sheet at 1x (the real size) and 3x.
    const sheetName = tree;
    const cells = JSON.parse(readFileSync(CELLS_FILE, 'utf8'));
    const sheet = cells.sheets.find(s => s.sheet === sheetName);
    if (!sheet) throw new Error(`no sheet ${sheetName} in the cell map`);
    const raw = rawFile(`focus/${sheetName}.png`);
    const pieces = await cutFocusSheet(raw, sheet);
    const dir = `${ART}/processed/focus`;
    mkdirSync(dir, { recursive: true });
    const gap = 8, cols = sheet.cols, rows = sheet.rows, W = cols * (FOCUS_W + gap) + gap, H = rows * (FOCUS_H + gap) + gap;
    for (const scale of [1, 3]) {
      const base = Buffer.alloc(W * H * 4);
      for (let i = 0; i < base.length; i += 4) { base[i] = 60; base[i + 1] = 62; base[i + 2] = 66; base[i + 3] = 255; }
      const comp = [];
      for (const p of pieces) {
        const c = p.cell % cols, r = Math.floor(p.cell / cols);
        const img = await sharp(p.buf, { raw: { width: FOCUS_W, height: FOCUS_H, channels: 4 } }).resize(FOCUS_W * scale, FOCUS_H * scale, { kernel: 'lanczos3' }).png().toBuffer();
        comp.push({ input: img, left: (gap + c * (FOCUS_W + gap)) * scale, top: (gap + r * (FOCUS_H + gap)) * scale });
      }
      await sharp(base, { raw: { width: W, height: H, channels: 4 } }).resize(W * scale, H * scale, { kernel: 'nearest' }).composite(comp).png().toFile(`${dir}/${sheetName}.contact-${scale}x.png`);
    }
    for (const p of pieces) await sharp(p.buf, { raw: { width: FOCUS_W, height: FOCUS_H, channels: 4 } }).png().toFile(`${dir}/${p.key}.png`);
    console.log(JSON.stringify({ sheet: sheetName, plates: pieces.length, dir }));
  } else if (cmd === 'badge-briefs') {
    if (PLANNED_OPEN && !PLANNED_OPEN.includes(tree)) throw new Error(`the planned sheets of ${tree} are held: ${PLANNED_NOTE}`);
    const cells = JSON.parse(readFileSync(CELLS_FILE, 'utf8'));
    const subjects = new Map(JSON.parse(readFileSync(SUBJECTS_FILE, 'utf8')).subjects.map(x => [x.key, x.subject]));
    const sheets = cells.sheets.filter(s => s.tree === tree && s.method === 'badge' && s.status !== 'accepted');
    if (!sheets.length) throw new Error(`no planned badge sheets for tree ${tree}`);
    const briefs = focusBadgeBriefs(sheets, subjects, tree);
    writeFileSync(out, JSON.stringify(briefs, null, 1) + '\n');
    console.log(JSON.stringify({ tree, briefs: briefs.map(b => `${b.sheet} (${b.brief.length} chars)`) }));
  } else if (cmd === 'badge-pack') {
    const dir = path.join(here, '..', '..', '..', '.hoi4-imagegen', 'packs', BADGE_PACK);
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, 'pack.toml'), badgePack());
    console.log(JSON.stringify({ pack: BADGE_PACK, dir }));
  } else {
    console.log('usage: focus_art.mjs plan | preview <sheet> | badge-briefs <tree> <briefs.json> | badge-pack');
  }
}
