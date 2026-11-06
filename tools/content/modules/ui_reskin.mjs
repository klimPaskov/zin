// Interface reskin builder (spec docs/specs/07_interface/02_full_ui_reskin.md, Implementation).
//
//   validateReskin({ inventory, reskin, sheets })   -> problems (builder check 2 and the row rules)
//   buildReskin(staged, { inventory, reskin, sheets, ... }) -> { built, pending, delegated, sources, counts }
//   planReskin(inventory)                           -> { reskin, sheets } derived by rules (lib/ui_plan.mjs)
//
// The disposition table (data/ui/reskin.json) classifies every inventory entry. For each `R` row the builder cuts the
// listed cells out of an accepted generated sheet, runs the fit on a target whose size, frames and border come only
// from the inventory, and writes the result at the vanilla path with the vanilla extension. A row with no accepted
// source stays pending and is reported; nothing fails for want of art. Rows owned by another writer (the loading
// chrome by presentation.mjs, cursors by ui_cursors, the minimap by ui_minimap) are reported as delegated. A row with fit `pictogram`
// takes no sheet cell: its art files are the approved ZIN pictograms of data/ui/pictograms.json (lib/ui_pictograms.mjs).
//
// CLI (from tools/):  node content/modules/ui_reskin.mjs measure | plan | validate | report
//   measure  reads the accepted raw sheets and writes data/ui/cell_luma.json (the measured luminance of every cell); run it after a sheet is
//            accepted or replaced and before plan, which picks cells and records the sheet classes by what was measured.
import { existsSync, readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { GAME, ZIN, rawFile, provenanceFile } from '../lib/paths.mjs';
import { findRegionsAdaptive, onBlack } from '../lib/sheets.mjs';
import { runFit, FITS, FRAME_FITS, TRANSFORMS, FitError, makeImg, toCanvas, medallionMask, alphaBox, outlineOf, alphaOf, crop } from '../lib/fit.mjs';
import { dds, tga, png } from '../lib/raster.mjs';
import { decodeRgba, extOf, measure, LUMA } from '../lib/image_codec.mjs';
import { acceptance } from './presentation.mjs';
import { layoutCheck, validateSheet } from '../lib/ui_sheets.mjs';
import { buildPlan, serializeReskin, sheetJson, framesOf, DISPOSITIONS, REASON_REQUIRED, OVERRIDE_FILES, WRITERS } from '../lib/ui_plan.mjs';
import { loadInventory, INVENTORY_FILE } from './ui_inventory.mjs';
import { loadPictograms, pictogramEntry, pictogramProblems, pictogramFiles, fitPictogram, PICTOGRAM_FIT } from '../lib/ui_pictograms.mjs';

export const RESKIN_FILE = fileURLToPath(new URL('../data/ui/reskin.json', import.meta.url));
export const SHEETS_DIR = fileURLToPath(new URL('../data/ui/sheets/', import.meta.url));
export const ALERT_FRAMES_FILE = fileURLToPath(new URL('../data/ui/alert_frames.json', import.meta.url));
export const CELL_LUMA_FILE = fileURLToPath(new URL('../data/ui/cell_luma.json', import.meta.url));
export const SHEET_RAW_DIR = 'ui/reskin';                      // raw sheets live in $ZIN_ART/raw/ui/reskin/<sheet id>.png
export const MANIFEST_FILE = 'art/source/reskin_manifest.json';
export const FAMILIES = ['chrome_panels', 'chrome_controls', 'chrome_bars', 'topbar', 'map_interface', 'alerts', 'events', 'politics_diplomacy', 'focus', 'research_production', 'military', 'frontend', 'loading_frame', 'cursors', 'texticons'];
const ALPHA = /^(opaque|cell|shape|soft|uniform:\d{1,3})$/;
const SIZE_FIELDS = ['width', 'height', 'size', 'borderSize', 'format', 'ext', 'texture'];
const sha256 = b => createHash('sha256').update(b).digest('hex');
const ord = (a, b) => a < b ? -1 : a > b ? 1 : 0;

// ---------------------------------------------------------------------------------------------------- data files
export function loadReskin(file = RESKIN_FILE) {
  const r = JSON.parse(readFileSync(file, 'utf8'));
  if (r.format !== 1 || !Array.isArray(r.rows)) throw new Error(`${file}: not a reskin table (format ${r.format})`);
  return r;
}
export function loadSheets(dir = SHEETS_DIR) {
  const sheets = new Map();
  for (const f of readdirSync(dir).filter(n => n.endsWith('.json')).sort(ord)) { const s = JSON.parse(readFileSync(path.join(dir, f), 'utf8')); sheets.set(s.id, s); }
  return sheets;
}
export function loadAlertFrames(file = ALERT_FRAMES_FILE) { return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : undefined; }
export function loadCellLuma(file = CELL_LUMA_FILE) { return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : undefined; }

// Derive the table and the sheet maps from the inventory and write them (node content/modules/ui_reskin.mjs plan).
export function planReskin(inventory, { alertFrames = loadAlertFrames(), cellLuma = loadCellLuma() } = {}) {
  const plan = buildPlan(inventory, { alertFrames, cellLuma });
  return { reskin: { format: 1, header: plan.header, rows: plan.rows }, sheets: new Map(plan.sheets.map(s => [s.id, s])), text: serializeReskin(plan) };
}
export function writePlan(inventory, { file = RESKIN_FILE, dir = SHEETS_DIR } = {}) {
  const { reskin, sheets, text } = planReskin(inventory);
  mkdirSync(dir, { recursive: true });
  for (const f of readdirSync(dir).filter(n => n.endsWith('.json'))) rmSync(path.join(dir, f));
  for (const [id, s] of sheets) writeFileSync(path.join(dir, `${id}.json`), sheetJson(s));
  writeFileSync(file, text);
  return { reskin, sheets };
}

// ---------------------------------------------------------------------------------------------------- validation
// The texture-level facts a row is judged against: sprites that share a texture share one file.
export function textureIndex(inventory) {
  const byTexture = new Map();
  for (const s of inventory.sprites) {
    if (!s.texture || s.missing) continue;
    const k = s.texture.toLowerCase();
    if (!byTexture.has(k)) byTexture.set(k, { texture: s.texture, sprites: [], frames: 1, borderSize: null });
    const t = byTexture.get(k);
    t.sprites.push(s.name);
    if (framesOf(s) > t.frames) t.frames = framesOf(s);
    if (s.borderSize && !t.borderSize) t.borderSize = s.borderSize;
  }
  return byTexture;
}

// Problems as { code, name, message }. Codes: coverage.*, reason.*, row.* and sheet.*.
export function validateReskin({ inventory, reskin, sheets, pictograms = loadPictograms() }) {
  const problems = [], add = (code, name, message) => problems.push({ code, name, message });
  const byName = new Map(inventory.sprites.map(s => [s.name, s])), seen = new Map();
  for (const sh of sheets.values()) for (const p of validateSheet(sh)) add('sheet.invalid', sh.id, p);
  const cellOwner = new Map(); // cell key -> sheet ids
  for (const sh of sheets.values()) for (const c of sh.cells) { if (!cellOwner.has(c.key)) cellOwner.set(c.key, []); cellOwner.get(c.key).push(sh.id); }
  const tex = textureIndex(inventory), treatments = new Map();
  const reasons = reskin.header?.reasons ?? {};
  const reasonText = r => (typeof r === 'string' && (reasons[r] ?? (r.length >= 20 && /\s/.test(r) ? r : null))) || null;

  for (const row of reskin.rows) {
    const where = row.name;
    if (seen.has(row.name)) { add('coverage.duplicate', where, `${where} has more than one row`); continue; }
    seen.set(row.name, row);
    const s = byName.get(row.name);
    if (!s) { add('coverage.unknown', where, `${where} is not in the inventory`); continue; }
    if (!DISPOSITIONS.includes(row.disposition)) { add('row.disposition', where, `unknown disposition ${row.disposition}`); continue; }
    if (row.disposition === 'D') add('row.derived_override', where, 'D (derived override) is reserved and needs the owner\'s approval');
    if (REASON_REQUIRED.includes(row.disposition) && !reasonText(row.reason)) add('reason.missing', where, `${row.disposition} row without a reason (a key of header.reasons or a sentence)`);
    if (row.disposition === 'O' && !OVERRIDE_FILES.includes(row.override)) add('row.override', where, `O row names ${row.override ?? 'no file'}, which is not on the closed list of overrides`);
    if (row.luma !== undefined && (row.luma !== 'free' || row.disposition !== 'R')) add('row.luma', where, `luma ${row.luma} is not allowed here; only an R row may say free (an emblem that carries no text)`);
    for (const f of SIZE_FIELDS) if (row[f] !== undefined) add('row.size_field', where, `row carries ${f}; sizes, frames and borders come only from the inventory`);
    if (row.disposition !== 'R') continue;

    // R rows.
    if (!FAMILIES.includes(row.family)) add('row.family', where, `unknown family ${row.family}`);
    const writer = row.writer ?? 'reskin';
    if (!WRITERS.includes(writer)) { add('row.writer', where, `unknown writer ${writer}`); continue; }
    if (s.missing || !s.texture) { add('row.no_texture', where, 'an R row needs a texture that exists in the install'); continue; }
    if (writer === 'presentation' || writer === 'minimap') continue;
    const t = tex.get(s.texture.toLowerCase());
    // An approved ZIN pictogram: no sheet and no cells; its entry must match the inventory's size and frames.
    if (row.fit === PICTOGRAM_FIT) {
      if (writer !== 'reskin') add('row.writer', where, 'a pictogram row is written by the reskin');
      if (row.sheet !== undefined || row.cells !== undefined || row.frames !== undefined || row.frameFit !== undefined) add('row.pictogram', where, 'a pictogram row names no sheet, cells or frame labels; its art is in data/ui/pictograms.json');
      if (row.alpha !== 'cell') add('row.alpha', where, 'a pictogram keeps its own alpha (cell)');
      for (const p of pictogramProblems(pictogramEntry(pictograms, s.texture), { width: s.width, height: s.height, frames: t.frames })) add('row.pictogram', where, `${s.texture}: ${p}`);
      const key = JSON.stringify([PICTOGRAM_FIT, row.alpha, writer]), prior = treatments.get(s.texture.toLowerCase());
      if (prior && prior.key !== key) add('row.shared_texture', where, `${s.texture} is also the texture of ${prior.name}, which has another treatment`);
      else if (!prior) treatments.set(s.texture.toLowerCase(), { key, name: where });
      continue;
    }
    if (!Array.isArray(row.cells) || !row.cells.length) { add('row.cells', where, 'R row without cells'); continue; }
    if (!FITS.includes(row.fit)) { add('row.fit', where, `unknown fit ${row.fit}`); continue; }
    if (row.transform !== undefined && !TRANSFORMS.includes(row.transform)) add('row.transform', where, `unknown transform ${row.transform}`);
    if (!ALPHA.test(row.alpha ?? '')) add('row.alpha', where, `unknown alpha policy ${row.alpha}`);
    if (row.fit === 'same_shape' && row.alpha !== 'shape' && row.alpha !== 'soft') add('row.alpha', where, 'same_shape needs alpha shape or soft');
    const sheetIds = [].concat(row.sheet ?? []);
    if (!sheetIds.length || sheetIds.some(id => !sheets.has(id))) add('row.sheet', where, `unknown sheet ${sheetIds.join(',') || '(none)'}`);
    else for (const key of row.cells) if (!sheetIds.some(id => sheets.get(id).cells.some(c => c.key === key))) add('row.cell', where, `cell ${key} is in none of ${sheetIds.join(', ')}`);
    // A file another module writes is judged by its writer; only the cells are checked here.
    if (writer !== 'reskin') continue;
    // Frames come from the inventory: the most the sprites of this texture cut it into.
    const frames = t.frames;
    if (frames > 1) {
      if (row.fit !== 'strip') add('row.frames', where, `the texture has ${frames} frames, so the fit must be strip`);
      if (!Array.isArray(row.frames) || row.frames.length !== frames) add('row.frames', where, `frames lists ${row.frames?.length ?? 0} labels, the inventory has ${frames}`);
      if (row.cells.length !== frames) add('row.frames', where, `${row.cells.length} cells for ${frames} frames`);
    } else {
      if (row.fit === 'strip') add('row.frames', where, 'strip on a one-frame texture');
      if (row.cells.length !== 1) add('row.frames', where, `${row.cells.length} cells for one frame`);
      if (row.frames !== undefined) add('row.frames', where, 'a one-frame texture lists no frames');
    }
    const inner = row.fit === 'strip' ? row.frameFit : row.fit;
    if (row.fit === 'strip' && !FRAME_FITS.includes(row.frameFit)) add('row.fit', where, `strip needs a frameFit of ${FRAME_FITS.join(', ')}`);
    if (inner === 'nine_slice' && !t.borderSize) add('row.border', where, 'nine_slice needs a borderSize in the inventory (a corneredTileSpriteType)');
    // One file, one treatment.
    const key = JSON.stringify([row.sheet, row.cells, row.fit, row.frames, row.frameFit, row.alpha, row.transform, writer]);
    const prior = treatments.get(s.texture.toLowerCase());
    if (prior && prior.key !== key) add('row.shared_texture', where, `${s.texture} is also the texture of ${prior.name}, which has another treatment`);
    else if (!prior) treatments.set(s.texture.toLowerCase(), { key, name: where });
  }
  for (const s of inventory.sprites) if (!seen.has(s.name)) add('coverage.missing', s.name, `${s.name} has no row`);
  return problems;
}

// ---------------------------------------------------------------------------------------------------- sheets
// The cell images of one raw sheet: Map(key -> Img). Grid sheets are found on their black ground (a sheet that does
// not yield exactly the expected cells is refused); outline sheets take each cell's own outline as alpha (A3).
export async function readSheetCells(sheet, file) {
  const check = layoutCheck(sheet);
  const r = await findRegionsAdaptive(file, check.expected, { cols: check.cols, rows: check.rows, aspect: check.aspect, minAreaFraction: check.minAreaFraction, sizeTolerance: check.sizeTolerance, mergeGrid: check.mergeGrid });
  if (!r.ok) throw new FitError('layout', `${sheet.id}: found ${r.found ?? 0} cells, expected ${check.expected}`);
  const cells = new Map(), inset = 4;
  if (sheet.matte === 'outline') {
    const { data, info } = await onBlack(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    sheet.cells.forEach((c, i) => {
      const m = medallionMask(data, info.width, r.regions[i]), box = alphaBox(m.buf, m.w, m.h);
      if (box.width < 2 || box.height < 2) throw new FitError('layout', `${sheet.id}.${c.key}: empty cell`);
      cells.set(c.key, crop(makeImg(m.w, m.h, m.buf), box.left, box.top, box.width, box.height));
    });
    return cells;
  }
  const { data, info } = await onBlack(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const full = makeImg(info.width, info.height, data);
  sheet.cells.forEach((c, i) => {
    const g = r.regions[i], left = g.x0 + inset, top = g.y0 + inset, w = g.x1 - g.x0 - 2 * inset, h = g.y1 - g.y0 - 2 * inset;
    const cell = crop(full, left, top, w, h);
    for (let k = 3; k < cell.data.length; k += 4) cell.data[k] = 255;   // a black-ground cell is opaque
    cells.set(c.key, cell);
  });
  return cells;
}

// The measured luminance of every cell of every accepted raw sheet, for the plan (data/ui/cell_luma.json): the mean luma of the cell as
// the builder sees it (flattened onto black, outline cells weighted by their own matte), per sheet and cell key. A sheet with no accepted
// raw file, or one the layout check refuses, is left out; the plan then trusts its design classes. Stable order, one decimal.
export async function measureSheets({ sheets, provenance, rawPath = rawFile, warn = () => {} }) {
  const lines = provenance ?? (existsSync(provenanceFile()) ? readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : []);
  const out = {};
  for (const [id, sheet] of [...sheets].sort(([a], [b]) => ord(a, b))) {
    const rel = `${SHEET_RAW_DIR}/${id}.png`, file = rawPath(rel);
    if (!file || !existsSync(file)) continue;
    const bytes = readFileSync(file), acc = acceptance(lines, rel, bytes);
    if (!acc.ok) { warn(`${id}: ${acc.why}`); continue; }
    let cells;
    try { cells = await readSheetCells(sheet, file); } catch (e) { warn(`${id}: ${e.message}`); continue; }
    out[id] = { sha256: acc.sha.slice(0, 16), cells: Object.fromEntries([...cells].map(([key, img]) => [key, Math.round((measure(img.data, img.w, img.h).luma ?? 0) * 10) / 10]).sort(([a], [b]) => ord(a, b))) };
  }
  return { format: 1, limits: { dark: LUMA.dark, light: LUMA.light }, sheets: out };
}

const encode = (ext, img, row) => {
  const canvas = toCanvas(img);
  if (ext === 'dds') return dds(canvas);
  if (ext === 'tga') return tga(canvas, { origin: row.origin ?? 'bottom' });
  if (ext === 'png') return png(canvas);
  throw new Error(`cannot write a .${ext} texture`);
};

// The binary outline of the vanilla texture (read-only evidence; only the outline is kept, never a colour).
export function vanillaFileOf(row, game = GAME) {
  const rootDir = !row.root || row.root === 'base' ? game : `${game}/${row.root}`;
  return `${rootDir}/${row.texture}`;
}
export async function vanillaOutline(row, game = GAME) {   // row.soft: the alpha channel (0 to 255) instead of the binary outline
  const file = vanillaFileOf(row, game);
  if (!existsSync(file)) return null;
  const bytes = readFileSync(file), ext = extOf(row.texture), px = await decodeRgba(bytes, ext);
  return px && px.width === row.width && px.height === row.height ? (row.soft ? alphaOf : outlineOf)(px.data, px.width, px.height) : null;
}

// ---------------------------------------------------------------------------------------------------- build
// options: provenance (parsed review lines; default the tracked log), rawPath(rel) (default rawFile), shapeFor(invRow)
// (default the installed game), warn(msg). Nothing here fails for want of art.
export async function buildReskin(staged, { inventory, reskin, sheets, provenance, rawPath = rawFile, shapeFor = row => vanillaOutline(row), warn = () => {}, validate = true, pictograms = loadPictograms(), artRoot = ZIN } = {}) {
  if (validate) {
    const problems = validateReskin({ inventory, reskin, sheets, pictograms });
    if (problems.length) throw new Error(`reskin.json: ${problems.length} problems, first: ${problems.slice(0, 5).map(p => `${p.code} ${p.name}: ${p.message}`).join('; ')}`);
  }
  const lines = provenance ?? (existsSync(provenanceFile()) ? readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : []);
  const invByName = new Map(inventory.sprites.map(s => [s.name, s])), tex = textureIndex(inventory);
  const sheetState = new Map(), sources = new Map();
  const state = async id => {
    if (sheetState.has(id)) return sheetState.get(id);
    const sheet = sheets.get(id), rel = `${SHEET_RAW_DIR}/${id}.png`, file = rawPath(rel);
    let st;
    if (!file || !existsSync(file)) st = { ok: false, why: `no raw sheet ${rel}` };
    else {
      const bytes = readFileSync(file), acc = acceptance(lines, rel, bytes);
      if (!acc.ok) st = { ok: false, why: `${rel}: ${acc.why}` };
      else {
        try { st = { ok: true, rel, sha: acc.sha, bytes, cells: await readSheetCells(sheet, file) }; sources.set(rel, { bytes, sha: acc.sha }); }
        catch (e) { st = { ok: false, why: e.message }; }
      }
    }
    sheetState.set(id, st);
    return st;
  };

  // One build per texture: the first R row of each texture (by sprite name) speaks for all sprites that share it.
  const built = [], pending = [], delegated = [], manifest = [];
  const groups = new Map();
  for (const row of reskin.rows) {
    if (row.disposition !== 'R') continue;
    const s = invByName.get(row.name), k = s.texture.toLowerCase();
    if (!groups.has(k)) groups.set(k, { s, row, names: [] });
    groups.get(k).names.push(row.name);
  }
  for (const [, g] of [...groups].sort(([a], [b]) => ord(a, b))) {
    const { s, row } = g, writer = row.writer ?? 'reskin';
    if (writer !== 'reskin') { delegated.push({ texture: s.texture, writer, names: g.names }); continue; }
    if (row.fit === PICTOGRAM_FIT) {
      const r = await buildPictogram(staged, { s, t: tex.get(s.texture.toLowerCase()), entry: pictogramEntry(pictograms, s.texture), lines, artRoot });
      if (r.pending) { pending.push({ texture: s.texture, names: g.names, why: r.pending }); continue; }
      for (const [rel, src] of r.sources) sources.set(rel, src);
      built.push({ out: s.texture, names: g.names });
      manifest.push(r.line);
      continue;
    }
    const t = tex.get(s.texture.toLowerCase()), sheetIds = [].concat(row.sheet);
    const states = await Promise.all(sheetIds.map(state)), bad = states.find(x => !x.ok);
    if (bad) { pending.push({ texture: s.texture, names: g.names, why: bad.why }); continue; }
    const pool = new Map();
    sheetIds.forEach((id, i) => { for (const [key, img] of states[i].cells) if (!pool.has(key)) pool.set(key, { img, sheet: id, rel: states[i].rel, sha: states[i].sha }); });
    const picked = row.cells.map(key => pool.get(key));
    if (picked.some(x => !x)) { pending.push({ texture: s.texture, names: g.names, why: `cell ${row.cells[picked.findIndex(x => !x)]} is not in an accepted sheet` }); continue; }
    let mask;
    if (row.alpha === 'shape' || row.alpha === 'soft') {
      mask = await shapeFor({ ...s, root: s.root, soft: row.alpha === 'soft' });
      if (!mask) { pending.push({ texture: s.texture, names: g.names, why: 'the vanilla outline is not readable (installed game missing)' }); continue; }
    }
    const sheetOf = key => sheets.get(pool.get(key).sheet);
    const cellBorder = cell => {
      const key = row.cells[picked.findIndex(p => p.img === cell)], sh = sheetOf(key), def = sh.cells.find(c => c.key === key);
      return Math.max(1, Math.round((def?.border ?? sh.cellBorder ?? 0.15) * Math.min(cell.w, cell.h)));
    };
    const target = { width: s.width, height: s.height, frames: t.frames, borderSize: t.borderSize };
    let result;
    try { result = await runFit(row.fit, picked.map(p => p.img), target, { frameFit: row.frameFit, alpha: row.alpha === 'cell' ? 'cell' : row.alpha, mask, transform: row.transform, cellBorder, padding: 0.06, seed: s.texture.toLowerCase() }); }
    catch (e) { if (e instanceof FitError) { pending.push({ texture: s.texture, names: g.names, why: `fit refused: ${e.message}` }); continue; } throw e; }
    // Engine text colours are bound to the luminance class of a surface (spec 02, rule 2), and no tone is ever applied by code: an output that
    // is not of its vanilla class is not shipped, it waits for a cell of the class (check 7 would fail it).
    if (row.luma !== 'free' && ['dark', 'mid', 'light'].includes(s.luminance)) {
      const m = measure(result.img.data, result.img.w, result.img.h);
      if (m.luminance !== s.luminance) { pending.push({ texture: s.texture, names: g.names, why: `luminance: the output is ${m.luminance} (mean ${m.luma}), the vanilla class is ${s.luminance}; the accepted sheets have no better cell` }); continue; }
    }
    const bytes = encode(s.ext, result.img, s);
    staged.add(s.texture, bytes);
    const first = picked[0];
    built.push({ out: s.texture, names: g.names });
    manifest.push({ out: s.texture, source: `art/source/${first.rel}`, sourceSha256: first.sha, cells: [...new Set(row.cells)].sort(ord), sheets: [...new Set(picked.map(p => p.sheet))].sort(ord), ops: [...result.ops, `${s.ext} ${s.ext === 'dds' ? 'a8r8g8b8' : s.ext === 'tga' ? `32-bit ${s.origin ?? 'bottom'}-left` : '32-bit'}`], sha256: sha256(bytes) });
  }
  for (const [rel, src] of [...sources].sort(([a], [b]) => ord(a, b))) staged.add(`art/source/${rel}`, src.bytes);
  staged.add(MANIFEST_FILE, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_reskin.mjs', files: manifest.sort((a, b) => ord(a.out, b.out)) }, null, 1) + '\n'));
  for (const p of pending) warn(`pending ${p.texture}: ${p.why}`);
  const counts = { r: [...groups.values()].length, built: built.length, pending: pending.length, delegated: delegated.length };
  return { built, pending, delegated, sources, manifest, counts };
}

// One pictogram texture: every frame's art file must have the sha256 of data/ui/pictograms.json and an accepted review line in the provenance
// log; the frames are fitted by lib/ui_pictograms.mjs and the texture is written at the vanilla path in the vanilla format.
async function buildPictogram(staged, { s, t, entry, lines, artRoot }) {
  const files = pictogramFiles(entry), images = new Map(), sources = new Map();
  if (!files.length) return { pending: 'no pictogram entry in data/ui/pictograms.json' };
  for (const rel of files) {
    const file = path.join(artRoot, rel);
    if (!existsSync(file)) return { pending: `pictogram art ${rel} is missing` };
    const bytes = readFileSync(file), sha = sha256(bytes);
    if (sha !== entry.art?.[rel]) return { pending: `pictogram art ${rel} is ${sha.slice(0, 12)}, data/ui/pictograms.json records ${String(entry.art?.[rel]).slice(0, 12)}` };
    const raw = rel.replace(/^art\/source\//, ''), acc = acceptance(lines, raw, bytes);
    if (!acc.ok) return { pending: `pictogram art ${rel}: ${acc.why}` };
    sources.set(raw, { bytes, sha });
    const { data, info } = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    images.set(rel, makeImg(info.width, info.height, data));
  }
  // One image per frame, or the [plate, pictogram] pair of a layered frame.
  const arts = entry.frames.map(f => (f === null ? null : Array.isArray(f) ? f.map(rel => images.get(rel)) : images.get(f)));
  const { img, ops } = await fitPictogram(arts, { width: s.width, height: s.height, frames: t.frames });
  const bytes = encode(s.ext, img, s);
  staged.add(s.texture, bytes);
  const first = files[0];
  return { sources, line: { out: s.texture, source: first, sourceSha256: entry.art[first], pictogram: files, ops: [...ops, `${s.ext} ${s.ext === 'dds' ? 'a8r8g8b8' : s.ext === 'tga' ? `32-bit ${s.origin ?? 'bottom'}-left` : '32-bit'}`], sha256: sha256(bytes) } };
}

// The review copy of the plan (spec "Files": the builder publishes data/ui under docs/design/ui/, as it does for
// data/vanilla/): the table, the sheet maps and a report by family, tranche and sheet. The inventory is not copied;
// it is a 12 MB data file of its own and is already tracked.
export function publishUiData(staged, { reskin, sheets }) {
  staged.add('docs/design/ui/reskin.json', Buffer.from(serializeReskin({ rows: reskin.rows, header: reskin.header })));
  for (const [id, sheet] of [...sheets].sort(([a], [b]) => ord(a, b))) staged.add(`docs/design/ui/sheets/${id}.json`, Buffer.from(sheetJson(sheet)));
  const usage = {};
  for (const r of reskin.rows) if (r.disposition === 'R') for (const id of [].concat(r.sheet ?? [])) usage[id] = (usage[id] ?? 0) + 1;
  staged.add('docs/design/ui/report.json', Buffer.from(JSON.stringify({ ...summarize(reskin), sheets: Object.fromEntries(Object.entries(usage).sort(([a], [b]) => ord(a, b))), decisions: reskin.header.decisions }, null, 1) + '\n'));
}

// A readable summary of the table and the build: dispositions, families and tranches.
export function summarize(reskin, result) {
  const by = (rows, f) => Object.fromEntries(Object.entries(rows.reduce((m, r) => { const k = f(r); m[k] = (m[k] ?? 0) + 1; return m; }, {})).sort(([a], [b]) => ord(a, b)));
  const R = reskin.rows.filter(r => r.disposition === 'R');
  return { dispositions: by(reskin.rows, r => r.disposition), rByFamily: by(R, r => r.family), rByTranche: by(R, r => String(r.tranche ?? '?')), ...(result ? { build: result.counts } : {}) };
}

// ---------------------------------------------------------------------------------------------------- CLI
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const cmd = process.argv[2] ?? 'validate';
  const inventory = loadInventory(INVENTORY_FILE);
  if (cmd === 'plan') {
    const { reskin, sheets } = writePlan(inventory);
    console.log(JSON.stringify({ wrote: RESKIN_FILE, sheets: sheets.size, ...summarize(reskin) }));
  } else if (cmd === 'measure') {
    const m = await measureSheets({ sheets: loadSheets(), warn: msg => console.error(`skipped ${msg}`) });
    writeFileSync(CELL_LUMA_FILE, JSON.stringify(m, null, 1) + '\n');
    console.log(JSON.stringify({ wrote: CELL_LUMA_FILE, sheets: Object.keys(m.sheets).length, cells: Object.values(m.sheets).reduce((n, s) => n + Object.keys(s.cells).length, 0) }));
  } else if (cmd === 'validate') {
    const reskin = loadReskin(), sheets = loadSheets(), problems = validateReskin({ inventory, reskin, sheets });
    console.log(JSON.stringify({ problems: problems.length, first: problems.slice(0, 10) }));
    process.exitCode = problems.length ? 1 : 0;
  } else if (cmd === 'report') {
    console.log(JSON.stringify(summarize(loadReskin()), null, 1));
  } else throw new Error(`unknown command ${cmd}; use plan, measure, validate or report`);
}
