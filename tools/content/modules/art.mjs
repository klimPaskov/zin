// Generated art → game assets. Every picture in ZIN is painted by the image model (owner rule, 2026-10-17); this
// module only finds the painted items on each generated sheet, crops, resizes and converts them. A missing sheet
// or a sheet that does not yield exactly the expected items stops the build — there is no code-drawn fallback.
// Sheets come from the copies tracked under art/source/; the art working directory (ZIN_ART) is read only with ZIN_ART_WORKING=1, so a
// build of one commit is the same bytes anywhere (lib/paths.mjs).
import { existsSync } from 'node:fs';
import { readFile, readdir, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ART, ART_SOURCE, ZIN, rawFile, provenanceFile, workingFile } from '../lib/paths.mjs';
import { findRegionsAdaptive as findRegions, cropRegion } from '../lib/sheets.mjs';
import { framePortrait, gridCell } from '../lib/portrait_frame.mjs';
import { fromRaw, tga, dds } from '../lib/raster.mjs';
import { readEmblemSheet, emblemCell, fitEmblem } from '../lib/emblem.mjs';
import { loadZinChrome } from '../lib/zin_chrome.mjs';
import { PEOPLES } from './peoples.mjs';
import { loadPortraitPools, tablePortraits } from './portraits.mjs';

export { ART };

async function regions(file, expected, opts) {
  const r = await findRegions(file, expected, opts);
  if (!r.ok) throw new Error(`${path.basename(file)}: found ${r.found} items, expected ${expected}`);
  return r.regions;
}

export async function loadArt(countries) {
  const art = { emblems: new Map(), ideaEmblems: new Map(), focusEmblems: new Map(), portraits: new Map(), sources: [] };
  const source = rel => { art.sources.push(rel); return rawFile(rel); };
  // People emblems: 5 x 2 round medallions, in PEOPLES order. The medallion's outline is the alpha (docs/design/validation/gfx_standard.md): the idea
  // picture fills the base game's idea slot, 65 x 67 (the lead's ruling 7 of 22 November 2026), the strip emblem is 64 x 64 and the focus icon
  // 100 x 88, all with a transparent ground, never an opaque square.
  const keys = Object.keys(PEOPLES), emblemSheet = source('emblems/emblems-peoples.png');
  const er = await regions(emblemSheet, keys.length, { cols: 5, rows: 2, aspect: [0.75, 1.33], minAreaFraction: 0.25 });
  const emblemPixels = await readEmblemSheet(emblemSheet);
  // A people emblem redrawn on its own (canon-art fixes; data/icon_overrides.json "emblems") replaces its sheet cell.
  const overrideFile = fileURLToPath(new URL('../data/icon_overrides.json', import.meta.url));
  const emblemOverrides = existsSync(overrideFile) ? JSON.parse(await readFile(overrideFile, 'utf8')).emblems ?? {} : {};
  for (const [i, k] of keys.entries()) {
    let cell = emblemCell(emblemPixels, er[i]);
    if (emblemOverrides[k] && existsSync(rawFile(emblemOverrides[k]))) {
      const single = source(emblemOverrides[k]), sr = await regions(single, 1, { cols: 1, rows: 1, aspect: [0.75, 1.33], minAreaFraction: 0.25 });
      cell = emblemCell(await readEmblemSheet(single), sr[0]);
    }
    art.emblems.set(k, fromRaw(await fitEmblem(cell, 64, 64, 1), 64, 64));
    art.ideaEmblems.set(k, fromRaw(await fitEmblem(cell, 65, 67, 1), 65, 67));
    art.focusEmblems.set(k, fromRaw(await fitEmblem(cell, 100, 88, 3), 100, 88));
  }
  // Portraits: per people, 2 x 2 — top row male 1 / female 1, bottom row male 2 / female 2.
  // The redraws of the owner review (5 November 2026) replace a people's sheet with four single pictures, portraits/v5/legacy/<people>_<sex>_<n>.png,
  // once all four exist (tools/content/art/portrait-redraw-jobs.mjs).
  const order = [['male', 1], ['female', 1], ['male', 2], ['female', 2]];
  for (const k of keys) {
    const singles = order.map(([sex, n]) => `portraits/v5/legacy/${k}_${sex}_${n}.png`);
    if (singles.every(rel => existsSync(rawFile(rel)))) {
      for (const [i, [sex, n]] of order.entries()) art.portraits.set(`${k}_${sex}_${n}`, fromRaw((await framePortrait(source(singles[i]))).rgba, 156, 210));
      continue;
    }
    const sheet = source(`portraits/portraits-${k}.png`), pr = await regions(sheet, 4, { cols: 2, rows: 2, aspect: [0.45, 1.0], minAreaFraction: 0.3 });
    for (const [i, [sex, n]] of order.entries()) art.portraits.set(`${k}_${sex}_${n}`, fromRaw((await framePortrait(sheet, await gridCell(sheet, pr[i]))).rgba, 156, 210));
  }
  // Culture pools and named portraits (data/world/portrait_pools.json, modules/portraits.mjs): sliced from their accepted sheets.
  const pools = loadPortraitPools();
  await slicePoolPortraits(art, source, pools);
  // Kept sources (portrait_pools.json `kept`): accepted portraits no pool or named portrait uses now, staged as sources only so an apply
  // keeps them in the tree for future pools; no sprite ships from them.
  for (const k of pools.kept ?? []) {
    const rel = k.source.replace(/^art\/source\//, '');
    if (!art.sources.includes(rel)) source(rel);
  }
  // Interface: the design-system cells of ZIN's own windows (frames, button, tabs, rows, meters, rules, accents, unknown icons).
  art.chrome = await loadZinChrome(source);
  return art;
}

// Each pool sheet is a 2 x 2 grid read in reading order (the cell index of the table); each named portrait is one image, cropped to the
// whole picture. Every sheet is read once, so the staged source list names it once.
async function slicePoolPortraits(art, source, plan) {
  const sheets = new Map(), singles = new Map();
  const sheetOf = async rel => {
    if (!sheets.has(rel)) {
      const file = source(rel), r = await regions(file, 4, { cols: 2, rows: 2, aspect: [0.45, 1.0], minAreaFraction: 0.3 });
      sheets.set(rel, { file, cells: [...r].sort((a, b) => (Math.abs(a.y0 - b.y0) > 40 ? a.y0 - b.y0 : a.x0 - b.x0)) });
    }
    return sheets.get(rel);
  };
  for (const [sprite, t] of tablePortraits(plan)) {
    const rel = t.source.replace(/^art\/source\//, '');
    if (t.cell === null) {
      if (!singles.has(rel)) singles.set(rel, source(rel));
      const file = singles.get(rel), meta = await (await import('sharp')).default(file).metadata();
      // A named portrait is the whole picture unless the table declares a crop (portrait_pools.json, crop: the box and the fit).
      const box = t.crop ? { x0: t.crop.x0, y0: t.crop.y0, x1: t.crop.x1, y1: t.crop.y1 } : { x0: 0, y0: 0, x1: meta.width, y1: meta.height };
      const fit = t.crop?.fit ?? 'cover', background = t.crop?.fit === 'contain' ? { r: 14, g: 11, b: 10, alpha: 1 } : undefined;
      // fit 'exact' (K129, the cinematic portraits): the box is sliced and resized to the frame as it is, with no head-finding window,
      // because the figure mask misreads a painted scene behind the figure. The box must have the frame's 156:210 shape.
      if (t.crop?.fit === 'exact') {
        const sharp = (await import('sharp')).default;
        const rgba = await sharp(file).flatten({ background: '#000000' }).extract({ left: box.x0, top: box.y0, width: box.x1 - box.x0, height: box.y1 - box.y0 })
          .resize(156, 210, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer();
        art.portraits.set(sprite, fromRaw(rgba, 156, 210));
        continue;
      }
      art.portraits.set(sprite, fromRaw((await framePortrait(file, t.crop ? box : null)).rgba, 156, 210));
    } else {
      const s = await sheetOf(rel);
      if (!s.cells[t.cell]) throw new Error(`${sprite}: ${rel} has no cell ${t.cell}`);
      art.portraits.set(sprite, fromRaw((await framePortrait(s.file, await gridCell(s.file, s.cells[t.cell]))).rgba, 156, 210));
    }
  }
}

// The per-country flag slices are cut from the tracked flag sheets by art/slice-flags.mjs into a content-addressed folder under the OS
// temp directory (never inside the repository), using the tracked cell map data/flags-cells.json (the retired roster's sheets;
// art/flag-jobs.mjs writes the jobs of the realms' new sheets) and the tracked cell boxes data/flag-slice-boxes.json. With ZIN_ART_WORKING=1
// a lane's own <ZIN_ART>/flags/ slices and <ZIN_ART>/jobs/flags-cells.json are used instead.
export const FLAG_CELLS = fileURLToPath(new URL('../data/flags-cells.json', import.meta.url));
// The realms' own flags: the heraldry sheets of art/flag-jobs.mjs. The tracked cell map (data/realm-flags-cells.json, no images) lists
// every realm flag with its sheet and index; a cell serves its flag only once its sheet is accepted (accepted: true).
export const REALM_FLAG_CELLS = fileURLToPath(new URL('../data/realm-flags-cells.json', import.meta.url));
// Where the cells of a sheet were found when its accepted slices were cut (sheet id -> one { x0, y0, x1, y1 } per cell index). Flag sheet 05 is
// transparent with matte residue; the detector that cut its accepted slices read the residue, the present one flattens the sheet on black and
// finds boxes 4 to 8 px tighter. The boxes pin the accepted cut, so the shipped flags stay the ones the owner saw (art/slice-flags.mjs sliceSheet).
export const FLAG_BOXES = fileURLToPath(new URL('../data/flag-slice-boxes.json', import.meta.url));
let flagsReady, realmFlagsReady;
export function flagsDir() { return flagsReady ??= sliceFlagsIfMissing(); }
export function realmFlagsDir() { return realmFlagsReady ??= sliceRealmFlags(); }
export async function acceptedRealmCells() {
  return JSON.parse(await readFile(REALM_FLAG_CELLS, 'utf8')).filter(c => c.accepted === true);
}
async function sliceFlagsIfMissing() {
  const slices = workingFile('flags');
  if (slices) return slices;
  const cellsFile = workingFile('jobs/flags-cells.json') ?? FLAG_CELLS;
  return sliceSheetsCached(JSON.parse(await readFile(cellsFile, 'utf8')), JSON.parse(await readFile(FLAG_BOXES, 'utf8')));
}
async function sliceRealmFlags() { return sliceSheetsCached(await acceptedRealmCells()); }
// Cuts the sheets named by the cells into a content-addressed folder (the hash covers the cells, the boxes and the sheet bytes).
async function sliceSheetsCached(cells, boxes = {}) {
  const bySheet = new Map(); for (const c of cells) (bySheet.get(c.sheet) ?? bySheet.set(c.sheet, []).get(c.sheet)).push(c);
  const h = createHash('sha256').update(JSON.stringify(cells)).update(JSON.stringify(boxes));
  for (const sheet of [...bySheet.keys()].sort()) h.update(sheet).update(await readFile(rawFile(`flags/${sheet}.png`)));
  const dir = path.join(os.tmpdir(), 'zin-content-flags', h.digest('hex').slice(0, 16));
  if (existsSync(`${dir}/.complete`)) return dir;
  const { sliceSheet } = await import('../art/slice-flags.mjs'), work = `${dir}.partial-${process.pid}`;
  await rm(work, { recursive: true, force: true });
  try { for (const [sheet, group] of bySheet) await sliceSheet(rawFile(`flags/${sheet}.png`), group, work, boxes[sheet]); } catch (e) { await rm(work, { recursive: true, force: true }); throw e; }
  await writeFile(`${work}/.complete`, '');
  await mkdir(path.dirname(dir), { recursive: true });
  try { await rename(work, dir); } catch (e) { if (!existsSync(`${dir}/.complete`)) throw e; await rm(work, { recursive: true, force: true }); }
  return dir;
}

// A flag slice at the three HOI4 sizes (492x312 in, 82x52, 41x26 and 10x7 out).
async function tgasOf(file) {
  const sharp = (await import('sharp')).default;
  const [large, medium, small] = await Promise.all([[82, 52], [41, 26], [10, 7]].map(async ([w, h]) => tga(fromRaw(await sharp(file).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer(), w, h))));
  return { large, medium, small };
}

// A country's flag at the three HOI4 sizes, from its generated sheet slice flags/<name key>.png (492x312).
export async function flagTgas(name) {
  const { flagKey } = await import('../art/slice-flags.mjs');
  return tgasOf(`${await flagsDir()}/${flagKey(name)}.png`);
}

// A realm's flags v3 start flag at the three sizes, or null: the flag family's install record (.hoi4-imagegen/records/flags_v3.<TAG>.json,
// last_install) must name gfx/flags/<TAG>.tga, medium and small, and the repository's three files must have exactly the recorded bytes.
async function flagsV3Start(tag) {
  const rec = `${ZIN}/.hoi4-imagegen/records/flags_v3.${tag}.json`;
  if (!existsSync(rec)) return null;
  let files;
  try { files = JSON.parse(await readFile(rec, 'utf8')).last_install?.files ?? []; } catch { return null; }
  const out = {};
  for (const [key, rel] of [['large', `gfx/flags/${tag}.tga`], ['medium', `gfx/flags/medium/${tag}.tga`], ['small', `gfx/flags/small/${tag}.tga`]]) {
    const want = files.find(f => f.path === rel)?.sha256;
    const file = `${ZIN}/${rel}`;
    if (!want || !existsSync(file)) return null;
    const bytes = await readFile(file);
    if (createHash('sha256').update(bytes).digest('hex') !== want) return null;
    out[key] = bytes;
  }
  return out;
}

// The realms' flags at the three sizes. A realm flies its own heraldry flag once its sheet is accepted (acceptedRealmCells). Until then it
// flies the old flag of its main former row (flagFrom, lib/roster.mjs), and a realm with neither has no flag yet (a pending art row in
// docs/plans/zin-art/pending_from_integration.md). Returns { kept: [{ tag, name, from }], none: [{ tag, name }] }, where from is the sheet
// cell (sheet#index) or the old row's name.
export async function stageRealmFlags(staged, countries) {
  const kept = [], none = [], own = new Map((await acceptedRealmCells()).map(c => [c.tag, c]));
  const { flagKey } = await import('../art/slice-flags.mjs');
  for (const c of countries) {
    // Flags v3 (owner answer 247): a realm whose start flag was installed through the hoi4-imagegen flag family flies those bytes. The
    // family's record names the three installed files and their sha256; when the repository's files still match it, they are staged as
    // they are instead of the old sheet slice (zin-build's note of 28 November 2026: every apply otherwise replaced them).
    const v3 = await flagsV3Start(c.tag);
    if (v3) {
      staged.add(`gfx/flags/${c.tag}.tga`, v3.large);
      staged.add(`gfx/flags/medium/${c.tag}.tga`, v3.medium);
      staged.add(`gfx/flags/small/${c.tag}.tga`, v3.small);
      kept.push({ tag: c.tag, name: c.name, from: 'flags_v3' });
      continue;
    }
    const cell = own.get(c.tag);
    let t, from;
    if (cell) { t = await tgasOf(`${await realmFlagsDir()}/${flagKey(cell.name)}.png`); from = `${cell.sheet}#${cell.index}`; }
    else if (c.flagFrom) { t = await flagTgas(c.flagFrom); from = c.flagFrom; }
    else { none.push({ tag: c.tag, name: c.name }); continue; }
    staged.add(`gfx/flags/${c.tag}.tga`, t.large);
    staged.add(`gfx/flags/medium/${c.tag}.tga`, t.medium);
    staged.add(`gfx/flags/small/${c.tag}.tga`, t.small);
    kept.push({ tag: c.tag, name: c.name, from });
  }
  return { kept, none };
}

// The generated sources and their provenance travel with the mod so every asset can be traced to its prompt.
export async function stageArtSources(staged, art) {
  for (const rel of art.sources) staged.add(`art/source/${rel}`, await readFile(rawFile(rel)));
  const flagSheets = workingFile('raw/flags') ?? `${ART_SOURCE}/flags`;
  for (const f of (await readdir(flagSheets)).filter(f => /^((realm-)?flags-sheet-\d+|realm-flags-one-[A-Z]{3})\.png$/.test(f)).sort()) staged.add(`art/source/flags/${f}`, await readFile(`${flagSheets}/${f}`));
  staged.add('art/source/provenance.jsonl', await readFile(provenanceFile()));
}
export { dds };
