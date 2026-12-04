// ZIN pictogram sheets (owner decision K82): one generated sheet holds a grid of distinct pictograms, each the ZIN mark of a vanilla texture
// that the reskin had drawn as an empty socket. This script slices every reviewed sheet into its pictograms and wires them.
//
//   node content/pictogram_sheets.mjs [sheet id ...]        (from tools/; no id: every sheet in data/ui/pictogram_sheets/)
//
// A sheet spec (data/ui/pictogram_sheets/<id>.json) records the hoi4-imagegen candidate and processed artifact, the review approval, the
// style anchors, the grid, one { key, subject } per cell in reading order, and the vanilla textures it serves: per texture one art key per
// vanilla frame (null for a frame vanilla leaves empty), or [plate key, pictogram key] for a frame that shows the pictogram on a state plate, or
// { art, sign } for a pictogram with a corner sign (lib/ui_pictograms.mjs); a spec may carry its own `prompt` and `derivation` for the provenance. A key names
// art/source/ui/pictograms/<key>.png, cut from this sheet or from an earlier one.
//
// For each approved sheet the script:
//   1. copies the processed sheet into art/source/ui/pictograms/sheets/<id>.png once (sha256 from the spec) and reads only that copy;
//   2. finds the grid gutters from the alpha profile, cuts each cell, clears its alpha haze and loose specks (matteCell) and trims it to its
//      subject, and writes the cells the sheet keeps as art/source/ui/pictograms/<key>.png (code only crops and mattes: art pipeline rule 1);
//   3. writes the textures' entries into data/ui/pictograms.json (sizes and frames from the vanilla inventory) and drops them from pending;
//   4. appends the sheet's generation and review line and one accepted review line per pictogram to art/source/provenance.jsonl, once.
// The result is a pure function of the spec, the sheet and the inventory.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, copyFileSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import sharp from 'sharp';
import { ZIN, ART_SOURCE, provenanceFile } from './lib/paths.mjs';
import { PICTOGRAMS_FILE, PICTOGRAM_DIR, loadPictograms, pictogramProblems } from './lib/ui_pictograms.mjs';
import { loadInventory } from './modules/ui_inventory.mjs';
import { alphaBox } from './lib/fit.mjs';

export const SHEETS_DIR = path.join(ZIN, 'tools/content/data/ui/pictogram_sheets');
export const SHEET_ART_DIR = `${PICTOGRAM_DIR}sheets/`;
// The build reads the art working log ($ZIN_ART/jobs/provenance.jsonl, lib/paths.mjs provenanceFile) and stages it as the repository's copy;
// both logs get every line, once each.
// PICTOGRAM_PROVENANCE_HOLD names one file that takes the new lines instead, while another lane's Linux window freezes both logs; the lines
// are appended to both logs from it once the window closes.
const PROVENANCE_FILES = process.env.PICTOGRAM_PROVENANCE_HOLD ? [process.env.PICTOGRAM_PROVENANCE_HOLD] : [...new Set([`${ART_SOURCE}/provenance.jsonl`, provenanceFile()])];
export const MIN_ALPHA = 16;        // the alpha a pixel needs to count as subject (the imagegen margin checks use 16)
const SEARCH = 0.3;                 // a gutter is looked for within this share of a cell around its even position
const sha256 = b => createHash('sha256').update(b).digest('hex');

export function loadSheet(id) {
  const spec = JSON.parse(readFileSync(path.join(SHEETS_DIR, `${id}.json`), 'utf8'));
  if (spec.id !== id) throw new Error(`${id}.json names sheet ${spec.id}`);
  const [cols, rows] = spec.grid;
  if (!Array.isArray(spec.cells) || spec.cells.length !== cols * rows) throw new Error(`${id}: ${spec.cells?.length} cells for a ${cols}x${rows} grid`);
  return spec;
}
export const sheetIds = () => readdirSync(SHEETS_DIR).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort();

// Gutters of one axis: the cut nearest each even division where the fewest pixels are subject. profile[i] counts subject pixels of line i.
export function gutters(profile, n) {
  const len = profile.length, step = len / n, cuts = [0];
  for (let k = 1; k < n; k++) {
    const want = Math.round(k * step), lo = Math.max(1, Math.round(want - step * SEARCH)), hi = Math.min(len - 1, Math.round(want + step * SEARCH));
    let best = want;
    for (let i = lo; i <= hi; i++) if (profile[i] < profile[best] || (profile[i] === profile[best] && Math.abs(i - want) < Math.abs(best - want))) best = i;
    cuts.push(best);
  }
  cuts.push(len);
  return cuts;
}

// The cells of a sheet image: [{ index, row, col, box, subjectBox }], and the subject pixels on each cut line (crossing). The rows are cut
// on the sheet's row profile, then each row's columns on that row's own column profile, so a wide item in one row does not move the cuts
// of another.
export function cutCells(data, w, h, [cols, rows]) {
  const rowProfile = new Array(h).fill(0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] >= MIN_ALPHA) rowProfile[y]++;
  const ys = gutters(rowProfile, rows), cells = [], crossing = { x: [], y: ys.slice(1, -1).map(y => rowProfile[y]) };
  for (let r = 0; r < rows; r++) {
    const y0 = ys[r], y1 = ys[r + 1], colProfile = new Array(w).fill(0);
    for (let y = y0; y < y1; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] >= MIN_ALPHA) colProfile[x]++;
    const xs = gutters(colProfile, cols);
    crossing.x.push(xs.slice(1, -1).map(x => colProfile[x]));
    for (let c = 0; c < cols; c++) {
      const x0 = xs[c], x1 = xs[c + 1];
      let bx0 = x1, by0 = y1, bx1 = -1, by1 = -1;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (data[(y * w + x) * 4 + 3] >= MIN_ALPHA) { if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y; }
      cells.push({ index: r * cols + c, row: r, col: c, box: [x0, y0, x1 - x0, y1 - y0], subjectBox: bx1 < 0 ? null : [bx0, by0, bx1 - bx0 + 1, by1 - by0 + 1] });
    }
  }
  return { cells, ys, crossing };
}

// Equal cells: a strip of animation frames or a sheet the generator made as one picture (spec cut "equal") is cut at even positions, cols
// by rows, with no gutter search. Cut points are rounded, so the cells of a size that does not divide evenly differ by at most one pixel.
export function cutEqual(w, h, [cols, rows]) {
  const xs = Array.from({ length: cols + 1 }, (_, i) => Math.round((i * w) / cols)), ys = Array.from({ length: rows + 1 }, (_, i) => Math.round((i * h) / rows)), cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push({ index: r * cols + c, row: r, col: c, box: [xs[c], ys[r], xs[c + 1] - xs[c], ys[r + 1] - ys[r]] });
  return { cells, ys, crossing: { x: [], y: [] } };
}

// The matte of one cell (owner review of the pilot sheet, 6 November 2026: the generator's alpha leaves a faint coloured haze round each
// subject and loose specks between them). Alpha below HAZE_ALPHA becomes 0, and every 8-connected island of remaining pixels smaller
// than SPECK_SHARE of the cell's area is cleared. Colour is never changed: this only removes alpha (a matte, art pipeline rule 1).
export const HAZE_ALPHA = 48;
export const SPECK_SHARE = 0.0025;
export function matteCell(cell) {
  const { w, h, data } = cell, px = w * h, label = new Int32Array(px), stack = [];
  for (let i = 0; i < px; i++) if (data[i * 4 + 3] < HAZE_ALPHA) data[i * 4 + 3] = 0;
  const min = Math.max(1, Math.round(px * SPECK_SHARE));
  let next = 0, cleared = 0;
  for (let i = 0; i < px; i++) {
    if (label[i] || !data[i * 4 + 3]) continue;
    const members = []; label[i] = ++next; stack.push(i);
    while (stack.length) {
      const p = stack.pop(); members.push(p);
      const x = p % w, y = (p - x) / w;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const q = ny * w + nx; if (!label[q] && data[q * 4 + 3]) { label[q] = next; stack.push(q); }
      }
    }
    if (members.length < min) { for (const p of members) data[p * 4 + 3] = 0; cleared += members.length; }
  }
  return cleared;
}

async function sliceSheet(spec, file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const equal = spec.cut === 'equal', cut = equal ? cutEqual(info.width, info.height, spec.grid) : cutCells(data, info.width, info.height, spec.grid), out = new Map();
  for (const cell of cut.cells) {
    const meta = spec.cells[cell.index];
    if (!meta || (spec.reject ?? []).includes(meta.key)) continue;
    // The cell's own pixels, matted, then cropped to what is left of the subject.
    const [x0, y0, cw, ch] = cell.box, buf = Buffer.alloc(cw * ch * 4);
    for (let y = 0; y < ch; y++) data.copy(buf, y * cw * 4, ((y0 + y) * info.width + x0) * 4, ((y0 + y) * info.width + x0 + cw) * 4);
    const img = { w: cw, h: ch, data: buf };
    // An equal cut is a whole frame: its pixels are kept as generated, with no matte and no crop, so the frames of a strip stay aligned.
    if (!equal) matteCell(img);
    const box = equal ? { left: 0, top: 0, width: cw, height: ch } : alphaBox(img.data, cw, ch);
    if (box.width < 1) throw new Error(`${spec.id}: cell ${cell.index + 1} (${meta.key}) is empty`);
    const png = await sharp(img.data, { raw: { width: cw, height: ch, channels: 4 } }).extract({ left: box.left, top: box.top, width: box.width, height: box.height }).png({ compressionLevel: 9, adaptiveFiltering: false }).toBuffer();
    out.set(meta.key, { png, cell, meta });
  }
  return { out, crossing: cut.crossing };
}

const framesOfSprite = s => (s.frames > 1 && s.width % s.frames === 0 ? s.frames : 1);
const keyFile = key => `${PICTOGRAM_DIR}${key}.png`;

export async function ingest(ids = sheetIds(), { log = console.log } = {}) {
  const inventory = loadInventory(), pictograms = loadPictograms();
  const byTexture = new Map();
  // A texture drawn by several sprites takes the sprite with the most frames, as the plan does (one sprite may read the whole strip as one frame).
  for (const s of inventory.sprites) if (s.texture) { const t = s.texture.toLowerCase(), had = byTexture.get(t); if (!had || framesOfSprite(s) > framesOfSprite(had)) byTexture.set(t, s); }
  const append = [];
  const addLine = line => append.push(line);
  mkdirSync(path.join(ZIN, SHEET_ART_DIR), { recursive: true });
  const specs = [];
  for (const id of ids) {
    const spec = loadSheet(id);
    if (!spec.approval) { log(`${id}: not approved, skipped`); continue; }
    const sheetRel = `${SHEET_ART_DIR}${id}.png`, sheetFile = path.join(ZIN, sheetRel);
    if (!existsSync(sheetFile)) copyFileSync(path.join(ZIN, spec.processed), sheetFile);
    const sheetBytes = readFileSync(sheetFile);
    if (sha256(sheetBytes) !== spec.sha256) throw new Error(`${id}: ${sheetRel} is ${sha256(sheetBytes).slice(0, 12)}, the spec records ${String(spec.sha256).slice(0, 12)}`);
    const at = spec.reviewedAt;
    addLine({ id: `pictogram-sheet-gen-${id}`, out: `../raw/ui/pictograms/sheets/${id}.png`, sha256: spec.sha256, model: spec.model, provider: spec.provider, providerRequestId: spec.providerRequest, candidate: spec.candidate, artifact: spec.artifact, references: spec.anchors, kind: 'pictogram_sheet', grid: spec.grid, prompt: spec.prompt ?? `K82 pictogram sheet ${id}, ${spec.grid[0]} by ${spec.grid[1]} cells in reading order: ${spec.cells.map((c, n) => (c ? `${n + 1} ${c.subject}` : `${n + 1} empty`)).join('; ')}`, derivation: spec.derivation ?? `hoi4-imagegen ${spec.artifact} (family gui_texture: defringe, trim, fit), copied byte-identical`, at });
    addLine({ id: `pictogram-sheet-${id}`, out: `../raw/ui/pictograms/sheets/${id}.png`, sha256: spec.sha256, model: spec.model, provider: spec.provider, providerRequestId: spec.providerRequest, candidate: spec.candidate, artifact: spec.artifact, references: spec.anchors, accepted: true, reviewer: spec.reviewer, approval: spec.approval, kind: 'pictogram_sheet', grid: spec.grid, note: `K82 pictogram sheet ${id}: ${spec.cells.filter(Boolean).length} cells, reviewed through hoi4.image_review at native size; rejected cells: ${(spec.reject ?? []).join(', ') || 'none'}.`, at });
    const { out, crossing } = await sliceSheet(spec, sheetFile);
    const crossed = [...crossing.x.flat(), ...crossing.y].filter(n => n > 0).length;
    if (crossed) log(`${id}: ${crossed} cut lines cross subject pixels (${JSON.stringify(crossing)})`);
    for (const [key, { png, cell, meta }] of out) {
      const rel = keyFile(key), file = path.join(ZIN, rel), sha = sha256(png);
      if (existsSync(file) && sha256(readFileSync(file)) !== sha) throw new Error(`${id}: ${rel} exists with other pixels; a key is cut from one sheet only`);
      writeFileSync(file, png);
      addLine({ id: `pictogram-gen-${key}`, out: `../raw/ui/pictograms/${key}.png`, sha256: sha, model: spec.model, provider: spec.provider, providerRequestId: spec.providerRequest, references: spec.anchors, kind: 'pictogram', sheet: id, cell: [cell.row + 1, cell.col + 1], prompt: `Cell ${cell.index + 1} of K82 pictogram sheet ${id}: ${meta.subject}`, derivation: `cut from art/source/ui/pictograms/sheets/${id}.png (${spec.artifact}): cell by gutters, alpha below ${HAZE_ALPHA} and islands under ${SPECK_SHARE * 100}% of the cell cleared, cropped to the subject`, at });
      addLine({ id: `pictogram-${key}`, out: `../raw/ui/pictograms/${key}.png`, sha256: sha, accepted: true, reviewer: spec.reviewer, approval: spec.approval, kind: 'pictogram', sheet: id, cell: [cell.row + 1, cell.col + 1], note: `Cell ${cell.index + 1} of K82 pictogram sheet ${id} (${spec.artifact}), cropped to its subject: ${meta.subject}`, at });
    }
    log(`${id}: ${out.size} pictograms`);
    specs.push([id, spec]);
  }
  // Textures are wired after every sheet is cut, so a texture may name a key from any sheet of the run.
  for (const [id, spec] of specs) {
    for (const [texture, t] of Object.entries(spec.textures ?? {})) {
      const s = byTexture.get(texture.toLowerCase());
      if (!s) throw new Error(`${id}: ${texture} is not in the vanilla inventory`);
      const frames = framesOfSprite(s);
      // A frame is a key, null, a [plate, pictogram] pair of keys, or a signed pictogram { art, sign } of keys (lib/ui_pictograms.mjs).
      const files = (Array.isArray(t) ? t : t.frames).map(f => (f === null ? null : Array.isArray(f) ? f.map(keyFile) : typeof f === 'object' ? { art: keyFile(f.art), sign: keyFile(f.sign) } : keyFile(f)));
      const art = {};
      for (const rel of [...new Set(files.flatMap(f => (f && typeof f === 'object' && !Array.isArray(f) ? [f.art, f.sign] : [f])).flat().filter(Boolean))].sort()) {
        const file = path.join(ZIN, rel);
        if (!existsSync(file)) throw new Error(`${id}: ${texture} names ${rel}, which no sheet has cut`);
        art[rel] = sha256(readFileSync(file));
      }
      const keys = files.map(f => JSON.stringify(f));
      const entry = { size: [s.width, s.height], frameCount: frames, frameSize: [s.width / frames, s.height], frames: files, ...(new Set(keys).size < keys.length ? { sameSubjectFrames: true } : {}), art, candidate: `${spec.artifact} (sheet ${id})`, approval: `hoi4.image_review ${spec.approval} (${spec.reviewer}); docs/plans/owner_review_20261105/pictograms_log.md` };
      const problems = pictogramProblems(entry, { width: s.width, height: s.height, frames });
      if (problems.length) throw new Error(`${id}: ${texture}: ${problems.join('; ')}`);
      const existing = Object.keys(pictograms.textures).find(k => k.toLowerCase() === texture.toLowerCase());
      if (existing && existing !== s.texture) delete pictograms.textures[existing];
      pictograms.textures[s.texture] = entry;
      pictograms.pending = (pictograms.pending ?? []).filter(p => p.texture.toLowerCase() !== texture.toLowerCase());
    }
    log(`${id}: ${Object.keys(spec.textures ?? {}).length} textures`);
  }
  pictograms.textures = Object.fromEntries(Object.entries(pictograms.textures).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  delete pictograms._lower;
  writeFileSync(PICTOGRAMS_FILE, `${JSON.stringify(pictograms, null, 1)}\n`);
  for (const file of PROVENANCE_FILES) {
    const seen = new Set((existsSync(file) ? readFileSync(file, 'utf8').split('\n') : []).filter(Boolean).map(l => { try { const j = JSON.parse(l); return `${j.id}|${j.sha256}`; } catch { return ''; } }));
    const lines = append.filter(l => { const k = `${l.id}|${l.sha256}`; if (seen.has(k)) return false; seen.add(k); return true; });
    if (lines.length) appendFileSync(file, lines.map(l => JSON.stringify(l)).join('\n') + '\n');
    log(`provenance ${process.env.PICTOGRAM_PROVENANCE_HOLD ? 'held' : file.includes('/jobs/') ? 'jobs' : 'repository'}: ${lines.length} lines appended`);
  }
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/').replace(/^\//, '')}` || process.argv[1]?.endsWith('pictogram_sheets.mjs')) {
  await ingest(process.argv.slice(2).length ? process.argv.slice(2) : undefined);
}
