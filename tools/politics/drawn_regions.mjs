// The named drawn regions of the owner's drawing (map rebuild M11, owner K96 of 8 November 2026): every crayon patch of the
// drawing surface that a drawn label names, in world pixels, with the realm that holds it on the map in the mod.
//
// A region is the land of one drawn colour class connected to its label (4-connected), bounded by the colour edges, the
// drawn rivers and brown ranges, and the water; a patch that carries several labels is shared between them by the nearest
// label. The label's class is the commonest land class within LABEL_REACH_PX of the label (the lettering was inpainted
// from the patch around it). The holder is the state owner (history/states) of most of the region's pixels on
// map/provinces.bmp; a roster realm whose name or former label matches the drawn name is listed beside it.
//
//   node tools/politics/drawn_regions.mjs            -> tools/politics/data/drawn_regions.json (numbers and names only),
//                                                     the table docs/plans/owner_review_20261105/drawn_regions.md
//                                                     and the private masks in .tmp/drawing_surface/drawn_regions.u16
//
// Reads the private drawing surface (.tmp/drawing_surface/class.u8 and owner.u8, drawing_surface.mjs), the drawn labels
// (docs/name_table.md through drawnLabelPoints), the map in the mod and the roster. Nothing derived from the drawing's
// pixels but counts, points and boxes is written to the repository.
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { W, H, CLASSES, CLASS, isLandClass, drawnLabelPoints } from '../content/geography/drawing_surface.mjs';
// the realms named by a region are the site realms: an addition is seated on its region, not named by it, in either section
import { siteRealms } from '../migrations/roster_additions.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
export const OUT = path.join(here, 'data/drawn_regions.json');
export const OUT_MD = path.join(ZIN, 'docs/plans/owner_review_20261105/drawn_regions.md');
const PRIVATE = path.join(ZIN, '.tmp/drawing_surface');
/** The private mask: per world pixel the 1-based row of its named region (0 outside every named region). */
export const MASK = path.join(PRIVATE, 'drawn_regions.u16');
/** Drawn label kinds that name land a realm can hold (seas, rivers, ranges, settlements and sheet titles do not). */
export const REGION_KINDS = Object.freeze(['region', 'land_region', 'island', 'islands', 'island_group', 'forest', 'desert', 'grassland', 'hills', 'uplands', 'swamp']);
export const TUNING = Object.freeze({ labelReachPx: 8, minRegionPx: 64, minUnnamedPx: 1500 });
/** Classes that bound a region rather than belong to one. */
const BOUNDS = new Set(['river', 'brown_range', 'sea', 'lake']);

const norm = s => (s ?? '').normalize('NFD').replace(/[̀-ͯ]/gu, '').toLowerCase().replace(/^the\s+/u, '').replace(/[^a-z]/gu, '');

/** The map in the mod: the owner tag of every pixel (via provinces.bmp, definition.csv and history/states). */
function ownerRaster() {
  const def = new Map();
  for (const l of readFileSync(path.join(ZIN, 'map/definition.csv'), 'utf8').split(/\r?\n/)) {
    const f = l.split(';'); if (f.length < 5 || !/^\d+$/.test(f[0])) continue;
    def.set((+f[1] << 16) | (+f[2] << 8) | +f[3], +f[0]);
  }
  const ownerOfProvince = new Map(), tags = ['none'];
  for (const file of readdirSync(path.join(ZIN, 'history/states'))) {
    const t = readFileSync(path.join(ZIN, 'history/states', file), 'utf8');
    const owner = /\bowner\s*=\s*([A-Z0-9]{3})/.exec(t)?.[1];
    const ps = /provinces\s*=\s*\{([^}]*)\}/.exec(t)?.[1];
    if (!owner || !ps) continue;
    if (!tags.includes(owner)) tags.push(owner);
    for (const p of ps.trim().split(/\s+/)) ownerOfProvince.set(+p, tags.indexOf(owner));
  }
  const bmp = readFileSync(path.join(ZIN, 'map/provinces.bmp')), off = bmp.readUInt32LE(10), row = Math.ceil((W * 3) / 4) * 4;
  const out = new Uint16Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = off + (H - 1 - y) * row + x * 3, id = def.get((bmp[o + 2] << 16) | (bmp[o + 1] << 8) | bmp[o]);
    out[y * W + x] = id === undefined ? 0 : ownerOfProvince.get(id) ?? 0;
  }
  return { owner: out, tags };
}

export function drawnRegions({ cls = readFileSync(path.join(PRIVATE, 'class.u8')), sheetOwner = readFileSync(path.join(PRIVATE, 'owner.u8')), labels = drawnLabelPoints(), sheets = JSON.parse(readFileSync(path.join(ZIN, 'tools/content/data/geography/import/aoaz.sheets.json'), 'utf8')).sheets, roster = siteRealms(JSON.parse(readFileSync(path.join(ZIN, 'tools/content/data/world/roster.json'), 'utf8'))), map = ownerRaster() } = {}) {
  const n = W * H, bound = new Uint8Array(CLASSES.length);
  for (const c of CLASSES) bound[c.code] = BOUNDS.has(c.id) || !isLandClass[c.code] ? 1 : 0;
  const named = labels.filter(l => REGION_KINDS.includes(l.kind) && l.at);
  // the patch under each label: the commonest region class near it, then the connected land of that class
  const patchOf = new Int32Array(n).fill(-1), patches = [];
  const regionOfLabel = named.map(l => {
    const [lx, ly] = l.at.map(Math.round), count = new Map(), r = TUNING.labelReachPx;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const x = lx + dx, y = ly + dy; if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const c = cls[y * W + x]; if (!bound[c]) count.set(c, (count.get(c) ?? 0) + 1);
    }
    const best = [...count].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
    if (!best) return null;
    // the nearest pixel of that class to the label seeds the patch
    let seed = -1, bd = Infinity;
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const x = lx + dx, y = ly + dy; if (x < 0 || y < 0 || x >= W || y >= H) continue;
      if (cls[y * W + x] === best[0] && dx * dx + dy * dy < bd) { bd = dx * dx + dy * dy; seed = y * W + x; }
    }
    if (patchOf[seed] < 0) {
      const id = patches.length, q = [seed]; patchOf[seed] = id; let size = 0;
      while (q.length) {
        const c = q.pop(); size++;
        const x = c % W;
        for (const d of [x > 0 ? c - 1 : -1, x + 1 < W ? c + 1 : -1, c >= W ? c - W : -1, c + W < n ? c + W : -1]) if (d >= 0 && patchOf[d] < 0 && cls[d] === best[0]) { patchOf[d] = id; q.push(d); }
      }
      patches.push({ id, cls: best[0], size, labels: [] });
    }
    patches[patchOf[seed]].labels.push(named.indexOf(l));
    return patchOf[seed];
  });
  // each patch pixel to its nearest label of that patch; per region: area, box, centroid, sheet, holder
  const region = new Uint16Array(n), stats = named.map(() => ({ px: 0, sx: 0, sy: 0, box: [W, H, 0, 0], sheets: new Map(), holders: new Map() }));
  for (let i = 0; i < n; i++) {
    const p = patchOf[i]; if (p < 0) continue;
    const ls = patches[p].labels, x = i % W, y = (i - x) / W;
    let k = ls[0];
    if (ls.length > 1) { let bd = Infinity; for (const j of ls) { const d = (named[j].at[0] - x) ** 2 + (named[j].at[1] - y) ** 2; if (d < bd) { bd = d; k = j; } } }
    region[i] = k + 1;
    const s = stats[k]; s.px++; s.sx += x; s.sy += y;
    s.box = [Math.min(s.box[0], x), Math.min(s.box[1], y), Math.max(s.box[2], x), Math.max(s.box[3], y)];
    s.sheets.set(sheetOwner[i], (s.sheets.get(sheetOwner[i]) ?? 0) + 1);
    s.holders.set(map.owner[i], (s.holders.get(map.owner[i]) ?? 0) + 1);
  }
  const byName = new Map();
  for (const r of roster) for (const nm of [r.name, r.endonym, ...(r.formerLabels ?? [])]) if (nm) byName.set(norm(nm.replace(/\s*\(.*\)$/u, '')), r);
  const nameOfTag = new Map(roster.map(r => [r.tag, r.name]));
  const rows = named.map((l, k) => {
    const s = stats[k], top = [...s.holders].sort((a, b) => b[1] - a[1]);
    const sheetIdx = [...s.sheets].sort((a, b) => b[1] - a[1])[0]?.[0];
    const holder = top[0] && map.tags[top[0][0]] !== 'none' ? map.tags[top[0][0]] : null;
    const match = byName.get(norm(l.name));
    return {
      name: l.name, kind: l.kind, reading: l.reading ?? null, sheet: l.sheet, label: l.at.map(Math.round), patch: regionOfLabel[k],
      areaPx: s.px, centroid: s.px ? [Math.round(s.sx / s.px), Math.round(s.sy / s.px)] : null, box: s.px ? s.box : null,
      outline: regionOfLabel[k] === null ? 'none: no land class at the label' : `${CLASSES[patches[regionOfLabel[k]].cls].id} patch of ${patches[regionOfLabel[k]].size} px${patches[regionOfLabel[k]].labels.length > 1 ? `, shared by ${patches[regionOfLabel[k]].labels.length} labels` : ''}, drawn on ${sheetIdx === 255 || sheetIdx === undefined ? 'the layout' : sheets[sheetIdx]?.id ?? `sheet ${sheetIdx}`}`,
      holder, holderName: holder ? nameOfTag.get(holder) ?? holder : null, holderShare: s.px && top[0] ? +(top[0][1] / s.px).toFixed(3) : 0,
      holders: top.slice(0, 3).map(([t, c]) => ({ tag: map.tags[t], share: +(c / s.px).toFixed(3) })),
      realmByName: match ? match.tag : null,
      tooSmall: s.px < TUNING.minRegionPx,
    };
  });
  // drawn patches no label names (a reading the name table lacks, or land the drawing leaves unnamed): every other
  // connected patch of one region class of at least TUNING.minUnnamedPx, so the list covers the whole drawing
  const unnamed = [];
  for (let s = 0; s < n; s++) {
    if (patchOf[s] >= 0 || bound[cls[s]]) continue;
    const id = patches.length, q = [s], c0 = cls[s];
    patchOf[s] = id; patches.push({ id, cls: c0, size: 0, labels: [] });
    let px = 0, sx = 0, sy = 0, box = [W, H, 0, 0];
    const sh = new Map(), ho = new Map();
    while (q.length) {
      const c = q.pop(), x = c % W, y = (c - x) / W;
      px++; sx += x; sy += y; box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)];
      sh.set(sheetOwner[c], (sh.get(sheetOwner[c]) ?? 0) + 1); ho.set(map.owner[c], (ho.get(map.owner[c]) ?? 0) + 1);
      for (const d of [x > 0 ? c - 1 : -1, x + 1 < W ? c + 1 : -1, c >= W ? c - W : -1, c + W < n ? c + W : -1]) if (d >= 0 && patchOf[d] < 0 && cls[d] === c0) { patchOf[d] = id; q.push(d); }
    }
    if (px < TUNING.minUnnamedPx) continue;
    const top = [...ho].sort((a, b) => b[1] - a[1]), sheetIdx = [...sh].sort((a, b) => b[1] - a[1])[0][0];
    const holder = map.tags[top[0][0]] !== 'none' ? map.tags[top[0][0]] : null;
    unnamed.push({
      name: null, kind: 'unnamed patch', reading: null, sheet: sheetIdx === 255 ? 'layout' : sheets[sheetIdx]?.id ?? `sheet ${sheetIdx}`, label: null, patch: id,
      areaPx: px, centroid: [Math.round(sx / px), Math.round(sy / px)], box,
      outline: `${CLASSES[c0].id} patch of ${px} px with no drawn label`,
      holder, holderName: holder ? nameOfTag.get(holder) ?? holder : null, holderShare: +(top[0][1] / px).toFixed(3),
      holders: top.slice(0, 3).map(([t, c]) => ({ tag: map.tags[t], share: +(c / px).toFixed(3) })), realmByName: null, tooSmall: false,
    });
  }
  unnamed.sort((a, b) => b.areaPx - a.areaPx);
  return { rows: [...rows, ...unnamed], region };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { rows, region } = drawnRegions();
  writeFileSync(MASK, Buffer.from(region.buffer));
  const summary = { regions: rows.filter(r => r.name).length, unnamedPatches: rows.filter(r => !r.name).length, unnamedPx: rows.filter(r => !r.name).reduce((s, r) => s + r.areaPx, 0), withHolderByName: rows.filter(r => r.realmByName).length, heldByNamedRealm: rows.filter(r => r.realmByName && r.realmByName === r.holder).length, noRealmByName: rows.filter(r => r.name && !r.realmByName).length, tooSmall: rows.filter(r => r.tooSmall).length };
  writeFileSync(OUT, `${JSON.stringify({ note: 'The named drawn regions of the owner\'s drawing (map rebuild M11, K96), in world pixels on the 5,120 x 2,560 frame: each drawn label of a region kind, the land of its colour patch (bounded by colour edges, drawn rivers and brown ranges, the water; a patch with several labels shared by the nearest label), the realm holding most of it on the map in the mod, and the roster realm whose name or former label matches. tools/politics/drawn_regions.mjs; numbers and names only.', tuning: TUNING, kinds: REGION_KINDS, summary, regions: rows }, null, 1)}\n`);
  writeFileSync(OUT_MD, markdown(rows, summary));
  console.log(JSON.stringify(summary));
}

/** The list as a table per sheet for the roster work. */
function markdown(rows, summary) {
  const cell = s => String(s ?? '').replace(/\|/gu, '/');
  const holder = r => (r.holder ? `${r.holderName} (${r.holder}) ${Math.round(r.holderShare * 100)}%` : 'none');
  const sheets = [...new Set(rows.map(r => r.sheet))];
  let md = `# Named drawn regions (map rebuild M11)\n\nGenerated by \`tools/politics/drawn_regions.mjs\` from the private drawing surface and the map in the mod; the data is \`tools/politics/data/drawn_regions.json\`. Each row is a drawn label that names land (kinds ${REGION_KINDS.join(', ')}) with the land of its colour patch, bounded by colour edges, drawn rivers, brown ranges and the water; a patch with several labels is shared by the nearest label, so a shared patch's split is provisional until the borders follow the drawn region edges. The label names are the owner's readings in \`docs/name_table.md\`: a drawn name the table lacks is not listed, and its land is inside a neighbouring label's share or among the unnamed patches. Points and boxes are world pixels on the 5,120 x 2,560 frame. "Holder" is the realm owning most of the region on the map in the mod; "Roster by name" is the realm whose name or former label matches the drawn name.\n\nSummary: ${summary.regions} named regions (${summary.noRealmByName} with no roster realm of that name, ${summary.tooSmall} under ${TUNING.minRegionPx} px); ${summary.withHolderByName} named after a roster realm, ${summary.heldByNamedRealm} of them held by that realm; ${summary.unnamedPatches} unnamed patches of ${TUNING.minUnnamedPx} px or more (${summary.unnamedPx} px).\n`;
  for (const s of sheets) {
    const named = rows.filter(r => r.sheet === s && r.name).sort((a, b) => b.areaPx - a.areaPx), un = rows.filter(r => r.sheet === s && !r.name);
    md += `\n## Sheet ${s}\n\n| Region | Kind | Reading | Area px | Label | Outline | Holder now | Roster by name |\n| --- | --- | --- | ---: | --- | --- | --- | --- |\n`;
    for (const r of named) md += `| ${cell(r.name)} | ${r.kind} | ${r.reading ?? ''} | ${r.areaPx} | ${r.label.join(', ')} | ${cell(r.outline)} | ${holder(r)} | ${r.realmByName ?? 'none'} |\n`;
    if (un.length) { md += `\nUnnamed patches:\n\n| Area px | Centre | Outline | Holder now |\n| ---: | --- | --- | --- |\n`; for (const r of un) md += `| ${r.areaPx} | ${r.centroid.join(', ')} | ${cell(r.outline)} | ${holder(r)} |\n`; }
  }
  return md;
}
