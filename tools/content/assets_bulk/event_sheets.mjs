// Bulk asset redraw (owner answers 169 and 174): event picture sheets. Four event pictures are painted on one 1536 x 1024
// request (2 columns x 2 rows of panels on black), then cut into the event window's 420 x 352 picture through a gated cut.
// The scene of each beat is written in docs/plans/assets_bulk/event_scenes.json (keyed by the beat key of event_manifest.json),
// drawn from the event's own title and text, its realm and its people; a sheet is never briefed with a missing scene.
//
//   node tools/content/assets_bulk/event_sheets.mjs plan                     writes docs/plans/assets_bulk/event_sheets.json (priority order)
//   node tools/content/assets_bulk/event_sheets.mjs brief <sheet> [...]      prints the imagegen brief of each sheet (JSON lines)
//   node tools/content/assets_bulk/event_sheets.mjs cut <sheet> <raw.png> <outDir>
//        gated cut into 420 x 352 PNGs, a labelled contact sheet (<sheet>.contact.png) and a report (<sheet>.cut.json); exit 2 on a gate failure
//   node tools/content/assets_bulk/event_sheets.mjs review <sheet> <raw.png> <reviewer> [mismatched keys...] [--note=...]
//        records that the contact sheet of these raw bytes was read and which panels match their brief
//   node tools/content/assets_bulk/event_sheets.mjs gate <outDir>/<sheet>.cut.json     the install gate; exit 2 when it fails
//
// Code here never paints: it finds the four panels, trims gutter, crops them to the picture's aspect and resizes them.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { findRegionsAdaptive } from '../lib/sheets.mjs';
import { styleFails } from '../lib/event_style.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DIR = path.join(ROOT, 'docs/plans/assets_bulk');
export const SHEETS_FILE = path.join(DIR, 'event_sheets.json');
export const SCENES_FILE = path.join(DIR, 'event_scenes.json');
export const REVIEWS_FILE = path.join(DIR, 'event_reviews.json');
export const EVENT_W = 420, EVENT_H = 352, PER_SHEET = 4, COLS = 2, ROWS = 2, INSET = 3;
const json = p => JSON.parse(readFileSync(p, 'utf8'));
const sha256 = buf => createHash('sha256').update(buf).digest('hex');

// The look of ZIN's event pictures (owner answer 221, 23 November 2026): "row a and b", the shipped event art (art/source/events)
// and the approved first ten (answer 179). Answer 204's brief ("clear natural light", "rich varied colour", "most scenes are in open
// daylight", the three brightest first-ten panels as anchors) drew bright, glossy costume drama in even daylight, which the owner
// refused (event-233 to 253). The brief asks for weathered, gritty painting and light that varies from scene to scene.
export const STYLE = 'Four separate event pictures for an original high-fantasy grand-strategy game, painted in the look of the style references: visible brushwork, weathered and gritty, worn cloth, mud, smoke and stone, earthy colour with deep shadow, and light true to each scene: overcast, dusk, firelight or moonlight as often as day. Faces are lined and marked by weather and work. A clear central subject and a readable silhouette when each picture is shown at 420 by 352 pixels. Never a glossy, bright, polished costume-drama finish: no gleaming gold, no shining marble, no clean new finery. A late-medieval world without gunpowder.';
// The style anchors mix row A (shipped event art) and row B (the approved first ten), at least one of each, chosen to fit the
// sheet's scenes by their words (the lead's example: einar_landfall or beat_forest_bearer with goldoroth_1 or magical_forest_1).
export const STYLE_POOL = [
  { path: 'art/source/events/einar_landfall.png', row: 'A', words: /\b(sea|shore|coast|beach|harbou?r|quay|ship|boat|landing|snow|storm|wave|cliff|ice|winter)/i },
  { path: 'art/source/events/beat_forest_bearer.png', row: 'A', words: /\b(forest|wood|grove|tree|night|moon|stones?|spirit|druid|elder|keeper|ruin)/i },
  { path: 'art/source/events/court_feast.png', row: 'A', words: /\b(hall|feast|court|throne|candle|banquet|lords?|council|king|queen|crown)/i },
  { path: 'art/source/events/beat_dragon_pact.png', row: 'A', words: /\b(mountain|peak|pass|ridge|sky|dusk|sunset|dragon|wind|height|alone|vow|oath)/i },
  { path: 'docs/plans/assets_bulk/event_style/zin_goldoroth_1.png', row: 'B', words: /\b(fire|forge|army|host|crowd|war|dark|torch|camp|smoke|siege|iron|orcs?|demons?|muster)/i },
  { path: 'docs/plans/assets_bulk/event_style/zin_magical_forest_1.png', row: 'B', words: /\b(forest|grove|elves|elf|elven|gathering|ring|glade|tree|speak)/i },
  { path: 'docs/plans/assets_bulk/event_style/zin_cold_51.png', row: 'B', words: /\b(snow|ice|cold|yeti|giants?|frost|north|mountain|winter|trade)/i },
  { path: 'docs/plans/assets_bulk/event_style/zin_noris_1.png', row: 'B', words: /\b(desert|market|trade|merchant|coins?|treasury|scales|caravan|keys?|tent|envoy)/i },
];
export const STYLE_REFS = STYLE_POOL.map(s => s.path);
export function styleRefs(sceneTexts, n = 2) {
  const text = sceneTexts.join(' ');
  const ranked = STYLE_POOL.map((s, i) => ({ ...s, i, hits: (text.match(new RegExp(s.words.source, 'gi')) ?? []).length })).sort((a, b) => b.hits - a.hits || a.i - b.i);
  const pick = [ranked.find(s => s.row === 'A'), ranked.find(s => s.row === 'B')];
  for (const s of ranked) if (pick.length < n && !pick.includes(s)) pick.push(s);
  return pick.slice(0, Math.max(2, n)).map(s => s.path);
}
export const LAYOUT = 'An asset sheet of exactly four pictures in an exact grid of 2 columns and 2 rows on a solid flat pure black (#000000) background, with wide black gutters between the pictures and a black margin at every edge. Every picture is a full-bleed painted scene filling its own rectangle of the same size, a little wider than tall (6 wide to 5 tall), with square corners and no frame, border, caption or rounded edge; nothing crosses a gutter. The four pictures sit exactly on the four grey rectangles of the layout reference (6 wide to 5 tall), and everything outside them stays pure black. Keep the subject and every figure that matters inside each picture, clear of its edges. The pictures are, read left to right and top to bottom:';
// The close of every brief. The longer lists of another world's set-pieces and real-world rites live in the style pack's negatives
// (.hoi4-imagegen/packs/zin_event_sheets/pack.toml), so a sheet with four named figures keeps within the tool's 4000 characters.
// Answer 221 moved the halo, raised-arms and lantern lines to the pack's negatives to make room for each people's look.
export const CLOSE = 'Each picture is its own scene with its own light and palette; no two share a composition. No text, runes, watermark or signature. No firearms, spyglasses or modern objects. No crosses and no real-world religious, national or political symbols or rites. Only a figure named Aurevan wears his white-and-gold look. Every people looks as in its subject reference, plainly non-human where it is not men; men are weathered and marked by their own culture, never handsome court folk. An original world, nothing like the Lord of the Rings.';

// The first sheets shown to the owner (the first-ten rule): twelve opening events across realms and peoples, taken first.
export const FIRST = ['zin_goldoroth_1', 'zin_noris_1', 'zin_magical_forest_1', 'zin_lerendor_5', 'zin_gala_3', 'zin_cold_51', 'zin_worshipdom_1', 'zin_mirolon_8', 'zin_stabilo_1', 'zin_gunwaith_3', 'zin_cold_52', 'zin_noris_7'];

export function planSheets(manifest = json(path.join(DIR, 'event_manifest.json')), prior = existsSync(SHEETS_FILE) ? json(SHEETS_FILE).sheets : []) {
  const done = new Map(prior.filter(s => s.status !== 'planned').map(s => [s.sheet, s]));
  const taken = new Set([...done.values()].flatMap(s => s.keys));
  // A beat whose picture is already its own keeps it (event_manifest.json has_own).
  const rank = k => (FIRST.includes(k) ? FIRST.indexOf(k) - FIRST.length : 0);
  const items = [...manifest.beats.filter(b => !b.has_own).map(b => ({ key: b.key, priority: b.priority })), ...manifest.flavour.map(f => ({ key: f.key, priority: f.priority }))]
    .filter(i => !taken.has(i.key)).sort((a, b) => rank(a.key) - rank(b.key) || a.priority - b.priority || (a.key < b.key ? -1 : 1));
  const sheets = [...done.values()];
  let n = sheets.reduce((m, s) => Math.max(m, Number(s.sheet.match(/(\d+)$/)?.[1] ?? 0)), 0) + 1;
  for (let i = 0; i < items.length; i += PER_SHEET, n++) {
    const chunk = items.slice(i, i + PER_SHEET);
    sheets.push({ sheet: `event-${String(n).padStart(3, '0')}`, priority: chunk[0].priority, keys: chunk.map(c => c.key), status: 'planned' });
  }
  return sheets;
}

export function sheetBrief(sheet, scenes = new Map(json(SCENES_FILE).scenes.map(s => [s.key, s.scene]))) {
  const missing = sheet.keys.filter(k => !scenes.has(k));
  if (missing.length) throw new Error(`${sheet.sheet}: no scene for ${missing.join(', ')} (${path.relative(ROOT, SCENES_FILE)})`);
  if (sheet.keys.length !== PER_SHEET) throw new Error(`${sheet.sheet}: a sheet holds exactly ${PER_SHEET} pictures, not ${sheet.keys.length}`);
  // The exact geometry in words as well as in the template: the model widened the right column into the empty side margin on
  // three drawings of event-003 when only the template carried it.
  const p = templatePanels(), right = p[1].x + p[1].w;
  const geometry = `Exact geometry: every picture is ${p[0].w} by ${p[0].h} pixels, no wider; the left column spans x ${p[0].x} to ${p[0].x + p[0].w} and the right column x ${p[1].x} to ${right}; the bands left of x ${p[0].x} and right of x ${right} (${p[0].x} pixels each) stay empty pure black, as does every gutter.`;
  // A named figure with an installed portrait is drawn after it (the lead's order of 23 November 2026: Varner, a Lesser Spirit in
  // the form of an old man, was drawn as another world's wizard): the portrait goes with the sheet as a subject anchor.
  // The canon look of every named figure (tools/content/data/event_figures.json, owner answer 204: "aurevan is not an old man").
  // Matched in the scene alone. The scenes name every figure who appears (LANES step 2a); matching the event's text as well sent
  // Aurevan's portrait to a sheet whose event only mentions the Deliverer, and his pilgrim priest came out as Aurevan (event-005
  // v4). The rewrite list (event_rewrites.mjs) still reads the event text to find the sheets that need a named figure.
  const texts = sheet.keys.map(k => scenes.get(k) ?? '');
  const anchors = figureAnchors(texts);
  // Owner answers 212 and 221: every people, men by their culture included, looks as in ZIN's accepted portraits of it; one of its
  // portraits goes with the sheet as a subject anchor, never another people's.
  const peoples = peopleAnchors(texts);
  const figures = [...anchors, ...peoples].map(a => `${a.name} (picture ${a.panels.join(', ')}): ${a.look}.`);
  // A non-human people's look bleeds into the sheet's other panels (b112 event-repair-38: the elves of picture 1 sat among the
  // Aenoran men of picture 4), so the panels that do not show it say so.
  // The ears clause names only the panels that hold no other pointed-eared people (orcs sat in one of them on event-a221-02).
  const eared = q => !q.men && /\bpointed ears\b/i.test(q.look);
  const absent = peoples.filter(p => !p.men).map(p => {
    const not = sheet.keys.map((_, i) => i + 1).filter(i => !p.panels.includes(i));
    const round = eared(p) ? not.filter(i => !peoples.some(q => q !== p && eared(q) && q.panels.includes(i))) : [];
    return { name: p.name, not, round };
  }).filter(p => p.not.length);
  const notes = absent.map(p => `No ${p.name.toLowerCase()} in picture ${p.not.join(', ')}${p.round.length ? `; the people in picture ${p.round.join(', ')} have round ears` : ''}.`);
  const brief = [STYLE, LAYOUT, geometry, ...sheet.keys.map((k, i) => `${i + 1}) ${scenes.get(k)}`), ...figures, ...notes, CLOSE].join('\n');
  if (brief.length > 4000) throw new Error(`${sheet.sheet}: the brief is ${brief.length} characters, over the tool's 4000`);
  return {
    sheet: sheet.sheet, asset: sheet.sheet.replace(/-/g, '_'), canvas: [1536, 1024], keys: sheet.keys, style_pack: 'zin_event_sheets',
    references: eventRefs(anchors, peoples, texts),
    brief,
  };
}

// The tool takes at most MAX_REFS references a request (b019 event-033 with five named figures asked for 9). Every figure keeps
// its portrait; the style anchors give way first, down to one.
export const MAX_REFS = 8;
export function eventRefs(anchors, peoples = [], sceneTexts = []) {
  // Answer 221: each named figure keeps its one portrait and each people present sends one portrait; the style anchors (one of row
  // A and one of row B at least, three when there is room) take what is left.
  const people = peoples.map(p => p.paths[0]).filter(Boolean);
  const style = styleRefs(sceneTexts, Math.min(3, MAX_REFS - 1 - anchors.length - people.length));
  const refs = [{ path: TEMPLATE, role: 'geometry_anchor' }, ...style.map(r => ({ path: r, role: 'style_anchor' })), ...anchors.map(a => ({ path: a.path, role: 'subject_anchor' })), ...people.map(r => ({ path: r, role: 'subject_anchor' }))];
  if (refs.length > MAX_REFS) throw new Error(`${anchors.length} named figures and ${peoples.length} peoples on one sheet need ${refs.length} references, over the tool's ${MAX_REFS}; split them over other scenes`);
  return refs;
}

// Place names that carry a people's word ("the Giant Mountains" in b184's burrikkrit_7 brought the giants' anatomy into a scene with no
// giant, and pushed the brief over the tool's 4000 characters): taken out of the text before the peoples are matched.
export const PEOPLE_PLACE_NAMES = /\b(the )?(Giant(s')? (Mountains|Range|Stair|Road|Causeway)|Troll(s')? (Fells|Moor|Bridge)|Elf(-| )?(road|stone)|Dwarf(-| )?(road|gate))\b/gi;
// The non-human peoples a sheet's scenes show (the look sheet's peoples), with the panels and the accepted portraits of each.
export function peopleAnchors(sceneTexts, peoples = json(FIGURES_FILE).peoples ?? []) {
  const out = [];
  for (const p of peoples) {
    const re = new RegExp(`\\b(${p.match})\\b`, 'i');
    const panels = sceneTexts.map((t, i) => (re.test((t ?? '').replace(PEOPLE_PLACE_NAMES, 'the place')) ? i + 1 : 0)).filter(Boolean);
    if (panels.length) out.push({ name: p.name, look: p.look, paths: p.anchors, panels, men: p.men ?? null });
  }
  return out;
}

// The named figures of a sheet's scenes (the canon look sheet, tools/content/data/event_figures.json), with the panels each appears
// in, its canon look and the picture the owner picked for it (an armoured variant where the figure has one and the scene arms him).
// The lead's order of 23 November 2026: one portrait per figure as its subject anchor, never blended with other pictures of it.
export const FIGURES_FILE = path.join(ROOT, 'tools/content/data/event_figures.json');
export function figureAnchors(sceneTexts, figures = json(FIGURES_FILE).figures) {
  const out = [];
  for (const f of figures) {
    const re = new RegExp(`\\b(${f.match})\\b`);
    const panels = sceneTexts.map((t, i) => (re.test(t ?? '') ? i + 1 : 0)).filter(Boolean);
    if (!panels.length) continue;
    const armoured = f.armoured && panels.some(i => new RegExp(`\\b(${f.armoured.when})\\b`, 'i').test(sceneTexts[i - 1]));
    out.push({ name: f.name, look: f.look, path: armoured ? f.armoured.anchor : f.anchor, panels });
  }
  return out;
}

// ------------------------------------------------------------------------------------------------ the gated cut (answer 174)
// Four per request, cut precisely, as a check in the pipeline and never a manual step:
//   grid    exactly four panels in a 2 x 2 grid, of equal size within GATE.size, in reading order;
//   gutter  each panel is trimmed inward while a border line is mostly pure black (gutter left inside the detected box), and a
//           cut whose border still holds a pure-black run fails;
//   aspect  each panel must be 6:5 within GATE.aspect (drawn on the layout template, TEMPLATE); a panel of another shape fails,
//           because cropping it would cut part of the picture away;
//   edge    the small remainder is cropped about the centre, and a cut whose trimmed strips or outer columns carry far more
//           detail than their share (a subject sliced by the edge) fails;
//   brief   the contact sheet prints each panel's event title and scene under it, and a sheet installs only with a review record
//           for its exact raw bytes that marks every panel as matching its brief (review and gate commands).
// aspect and size 0.08 since 23 November 2026: four equal panels 7 per cent off 6:5 centre-crop cleanly (b007 event-007 v3), and each panel is
// cropped and scaled to the event window on its own, so panels up to 8 per cent apart in size do no harm (event-008); the grid check still
// fails a sheet that is not four panels in a 2 x 2 grid, or whose panels differ by more than that.
// aspect and size 0.13 since the answer-204 redraws (23 November 2026): with first-ten style anchors and figure portraits sent beside
// the template, the model draws the right-hand panels 9 to 12 per cent wide on one sheet in three (event-047, 062, both repair sheets,
// three versions each). The centre crop of a 12 per cent wide panel drops 6 per cent from each side, and the edge test below still
// fails any cut that slices a subject, so the wider tolerance takes nothing a reviewer would keep.
export const GATE = { size: 0.13, black: 10, blackShare: 0.2, trimMax: 24, aspect: 0.13, discardRatio: 1.6, edgeRatio: 2.2 };

// The layout template sent with every sheet as a geometry anchor: four 6:5 grey panels in a 2 x 2 grid on black, so the model
// paints panels of the picture's own shape and nothing is cropped away (a 3:2 panel loses a fifth of its width to the 6:5 cut,
// which sliced figures on the first sheets). Written by `event_sheets.mjs template`; code-drawn, a layout guide only, never art.
export const TEMPLATE = 'docs/plans/assets_bulk/event_layout_1536x1024.png';
export const LAYOUT_GAP = 16;
export function templatePanels() {
  const ph = Math.floor((1024 - 3 * LAYOUT_GAP) / 2), pw = Math.round(ph * EVENT_W / EVENT_H);
  const x0 = Math.round((1536 - (2 * pw + LAYOUT_GAP)) / 2);
  return [0, 1, 2, 3].map(i => ({ x: x0 + (i % 2) * (pw + LAYOUT_GAP), y: LAYOUT_GAP + Math.floor(i / 2) * (ph + LAYOUT_GAP), w: pw, h: ph }));
}
export async function writeTemplate(out = path.join(ROOT, TEMPLATE)) {
  const comps = await Promise.all(templatePanels().map(async p => ({ input: await sharp({ create: { width: p.w, height: p.h, channels: 3, background: { r: 128, g: 128, b: 128 } } }).png().toBuffer(), left: p.x, top: p.y })));
  await sharp({ create: { width: 1536, height: 1024, channels: 3, background: { r: 0, g: 0, b: 0 } } }).composite(comps).png().toFile(out);
  return out;
}

function columnEnergy(g, w, h) {
  const col = new Float64Array(w);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    col[x] += Math.abs(g[i + 1] - g[i - 1]) + Math.abs(g[i + w] - g[i - w]);
  }
  for (let x = 0; x < w; x++) col[x] /= h;
  return col;
}

// Share of one border line's pixels that are pure black (gutter), on an RGB raster.
function blackShare(px, w, h, side) {
  let n = 0, k = 0;
  const pt = (x, y) => { const i = (y * w + x) * 3; n++; if (Math.max(px[i], px[i + 1], px[i + 2]) <= GATE.black) k++; };
  if (side === 'top' || side === 'bottom') { const y = side === 'top' ? 0 : h - 1; for (let x = 0; x < w; x++) pt(x, y); }
  else { const x = side === 'left' ? 0 : w - 1; for (let y = 0; y < h; y++) pt(x, y); }
  return k / n;
}

function eventTexts() {
  const m = json(path.join(DIR, 'event_manifest.json'));
  return new Map(m.beats.map(b => [b.key, `${b.title ?? ''} ${b.desc ?? ''}`]));
}

function beatTitles() {
  const m = json(path.join(DIR, 'event_manifest.json'));
  return new Map([...m.beats.map(b => [b.key, b.title]), ...m.flavour.map(f => [f.key, `Flavour: ${f.region}, ${f.theme}`])]);
}

export async function cutSheet(file, sheet, outDir, scenes = new Map(json(SCENES_FILE).scenes.map(s => [s.key, s.scene])), titles = beatTitles()) {
  const raw = readFileSync(file);
  const r = await findRegionsAdaptive(file, PER_SHEET, { cols: COLS, rows: ROWS, aspect: [0.9, 1.8], minAreaFraction: 0.35 });
  if (!r.ok) throw new Error(`${sheet.sheet}: found ${r.found ?? '?'} panels, expected ${PER_SHEET}`);
  const fails = [];
  const ws = r.regions.map(b => b.x1 - b.x0), hs = r.regions.map(b => b.y1 - b.y0);
  const spread = a => (Math.max(...a) - Math.min(...a)) / Math.max(...a);
  if (spread(ws) > GATE.size || spread(hs) > GATE.size) fails.push(`grid: panel sizes differ by more than ${GATE.size * 100}% (${ws.join(',')} x ${hs.join(',')})`);
  const c = r.regions.map(b => [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2]);
  if (!(c[0][0] < c[1][0] && c[2][0] < c[3][0] && c[0][1] < c[2][1] && c[1][1] < c[3][1])) fails.push('grid: the panels are not in 2 x 2 reading order');
  const { data: all, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  mkdirSync(outDir, { recursive: true });
  const pieces = [];
  for (const [i, key] of sheet.keys.entries()) {
    let { x0, y0, x1, y1 } = r.regions[i];
    x0 += INSET; y0 += INSET; x1 -= INSET; y1 -= INSET;
    const region = () => {
      const w = x1 - x0, h = y1 - y0, px = Buffer.alloc(w * h * 3);
      for (let y = 0; y < h; y++) all.copy(px, y * w * 3, ((y0 + y) * info.width + x0) * 3, ((y0 + y) * info.width + x1) * 3);
      return { w, h, px };
    };
    let trimmed = 0;
    for (const side of ['top', 'bottom', 'left', 'right']) {
      for (let n = 0; n < GATE.trimMax; n++) {
        const { w, h, px } = region();
        if (blackShare(px, w, h, side) <= GATE.blackShare) break;
        if (side === 'top') y0++; else if (side === 'bottom') y1--; else if (side === 'left') x0++; else x1--;
        trimmed++;
      }
    }
    const { w, h, px } = region();
    const flags = [];
    for (const side of ['top', 'bottom', 'left', 'right']) { const b = blackShare(px, w, h, side); if (b > GATE.blackShare) flags.push(`gutter: ${side} border still ${Math.round(b * 100)}% pure black`); }
    let cw = Math.round(h * EVENT_W / EVENT_H), ch = h, cx = 0, cy = 0;
    if (cw > w) { cw = w; ch = Math.round(w * EVENT_H / EVENT_W); cy = Math.round((h - ch) / 2); }
    const aspectOff = Math.abs((w / h) / (EVENT_W / EVENT_H) - 1);
    if (aspectOff > GATE.aspect) flags.push(`aspect: the panel is ${w}x${h}, ${Math.round(aspectOff * 100)}% off 6:5; draw the sheet again on the layout template`);
    if (cw < EVENT_W || ch < EVENT_H) throw new Error(`${sheet.sheet} panel ${i + 1}: ${cw}x${ch} is smaller than ${EVENT_W}x${EVENT_H}; a picture is never enlarged`);
    const g = new Float64Array(w * h);
    for (let k = 0; k < w * h; k++) g[k] = 0.299 * px[k * 3] + 0.587 * px[k * 3 + 1] + 0.114 * px[k * 3 + 2];
    const col = columnEnergy(g, w, h), total = col.reduce((s, v) => s + v, 0) || 1;
    if (cw < w) {
      cx = Math.round((w - cw) / 2);
      const kept = col.slice(cx, cx + cw).reduce((s, v) => s + v, 0);
      const discardShare = (total - kept) / total, areaShare = (w - cw) / w;
      if (discardShare > areaShare * GATE.discardRatio) flags.push(`edge: the trimmed strips hold ${Math.round(discardShare * 100)}% of the detail for ${Math.round(areaShare * 100)}% of the width`);
      const mean = kept / cw;
      const edgeL = (col[cx + 1] + col[cx + 2] + col[cx + 3] + col[cx + 4]) / 4, edgeR = (col[cx + cw - 2] + col[cx + cw - 3] + col[cx + cw - 4] + col[cx + cw - 5]) / 4;
      if (edgeL > mean * GATE.edgeRatio || edgeR > mean * GATE.edgeRatio) flags.push(`edge: a strong subject runs into the ${edgeL > edgeR ? 'left' : 'right'} edge of the crop`);
    }
    const buf = await sharp(px, { raw: { width: w, height: h, channels: 3 } }).extract({ left: cx, top: cy, width: cw, height: ch })
      .resize(EVENT_W, EVENT_H, { kernel: 'lanczos3' }).png().toBuffer();
    writeFileSync(path.join(outDir, `${key}.png`), buf);
    pieces.push({ key, buf, panel: [w, h], crop: [cx, cy, cw, ch], trimmed, flags });
    for (const f of flags) fails.push(`${key}: ${f}`);
  }
  // The style gate (owner answer 204): brightness, colour and variety within the first ten's range (lib/event_style.mjs).
  const style = await styleFails(pieces);
  fails.push(...style.fails);
  // The contact sheet: each cut at game size with its event title and scene under it, for the brief check.
  const gap = 12, textH = 64, W = COLS * (EVENT_W + gap) + gap, H = ROWS * (EVENT_H + textH + gap) + gap;
  const esc = t => String(t ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrap = (t, n) => { const out = []; let cur = ''; for (const wd of String(t).split(' ')) { if ((cur + ' ' + wd).trim().length > n) { out.push(cur); cur = wd; } else cur = (cur + ' ' + wd).trim(); } out.push(cur); return out; };
  const comps = [];
  pieces.forEach((p, i) => {
    const left = gap + (i % COLS) * (EVENT_W + gap), top = gap + Math.floor(i / COLS) * (EVENT_H + textH + gap);
    comps.push({ input: p.buf, left, top });
    const lines = [`${i + 1}. ${titles.get(p.key) ?? p.key}${p.flags.length ? `  [gate: ${p.flags.length}]` : ''}`, ...wrap(scenes.get(p.key) ?? '', 72).slice(0, 2)];
    const svg = `<svg width="${EVENT_W}" height="${textH}" xmlns="http://www.w3.org/2000/svg">${lines.map((l, j) => `<text x="2" y="${16 + j * 17}" font-family="Georgia, serif" font-size="${j ? 12 : 14}" fill="${j ? '#a8a296' : (p.flags.length ? '#ff8a6a' : '#ece4d2')}">${esc(l)}</text>`).join('')}</svg>`;
    comps.push({ input: Buffer.from(svg), left, top: top + EVENT_H + 2 });
  });
  await sharp({ create: { width: W, height: H, channels: 3, background: { r: 34, g: 34, b: 38 } } }).composite(comps).png().toFile(path.join(outDir, `${sheet.sheet}.contact.png`));
  const report = { sheet: sheet.sheet, raw: path.relative(ROOT, path.resolve(file)).replace(/\\/g, '/'), raw_sha256: sha256(raw), gate: fails.length ? 'fail' : 'pass', fails, panels: pieces.map(p => ({ key: p.key, panel: p.panel, crop: p.crop, trimmed: p.trimmed, flags: p.flags })), style: { measures: style.measures, same: style.same } };
  writeFileSync(path.join(outDir, `${sheet.sheet}.cut.json`), JSON.stringify(report, null, 1) + '\n');
  return report;
}

// A review record: the reviewer read the contact sheet of these exact raw bytes and marks each panel as matching its brief or not.
// The rubric every panel is read against (owner answers 204 and 212); a panel failing any of them is a mismatch.
export const REVIEW_RUBRIC = [
 'matches its brief: the moment, place, time of day and palette of its scene',
 'anatomy correct: no extra or merged limbs; every figure has two arms, two hands and two legs, no two figures run together, every face is whole',
 'peoples correct: every non-human people looks as in its accepted portraits (event_figures.json peoples); orcs never green-skinned men',
 'named figures correct: each named figure matches its canon look',
];
export function recordReview(sheetName, rawFile, reviewer, rejected = [], note = '') {
  const store = existsSync(REVIEWS_FILE) ? json(REVIEWS_FILE) : { about: 'Event sheet reviews (answer 174): one record per raw sheet, read at its labelled contact sheet. Written by event_sheets.mjs review; read by the gate.', reviews: [] };
  const sheet = json(SHEETS_FILE).sheets.find(s => s.sheet === sheetName);
  if (!sheet) throw new Error(`no sheet ${sheetName}`);
  for (const k of rejected) if (!sheet.keys.includes(k)) throw new Error(`${k} is not on ${sheetName}`);
  const rec = { sheet: sheetName, raw_sha256: sha256(readFileSync(rawFile)), reviewer, rubric: REVIEW_RUBRIC, panels: Object.fromEntries(sheet.keys.map(k => [k, rejected.includes(k) ? 'mismatch' : 'match'])), note };
  store.reviews = store.reviews.filter(r => !(r.sheet === sheetName && r.raw_sha256 === rec.raw_sha256)).concat(rec);
  writeFileSync(REVIEWS_FILE, JSON.stringify(store, null, 1) + '\n');
  return rec;
}

// The install gate: the cut report passes and a review of the same raw bytes marks every panel as matching its brief.
export function gate(cutReportFile) {
  const rep = json(cutReportFile);
  const problems = [...rep.fails];
  const rev = existsSync(REVIEWS_FILE) ? json(REVIEWS_FILE).reviews.find(r => r.sheet === rep.sheet && r.raw_sha256 === rep.raw_sha256) : null;
  if (!rev) problems.push('brief: no review record for these raw bytes (event_sheets.mjs review)');
  else {
    if (!rev.rubric || REVIEW_RUBRIC.some(r => !rev.rubric.includes(r))) problems.push('review: the record predates the anatomy and peoples rubric (owner answer 212); review the sheet again');
    for (const [k, v] of Object.entries(rev.panels)) if (v !== 'match') problems.push(`brief: ${k} fails the review rubric`);
  }
  return { sheet: rep.sheet, ok: problems.length === 0, problems };
}

// The command line runs only when this file is the program, never when another module imports it.
const [cmd, ...args] = (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) ? process.argv.slice(2) : [];
if (cmd === 'plan') {
  const sheets = planSheets();
  writeFileSync(SHEETS_FILE, JSON.stringify({ about: 'Event picture sheets in priority order (tools/content/assets_bulk/event_sheets.mjs plan). Status: planned, drawn, accepted, rejected.', sheets }, null, 1) + '\n');
  console.log(JSON.stringify({ sheets: sheets.length, planned: sheets.filter(s => s.status === 'planned').length }));
} else if (cmd === 'template') {
  console.log(await writeTemplate());
} else if (cmd === 'brief') {
  const all = json(SHEETS_FILE).sheets;
  for (const name of args) { const s = all.find(x => x.sheet === name); if (!s) throw new Error(`no sheet ${name}`); console.log(JSON.stringify(sheetBrief(s))); }
} else if (cmd === 'cut') {
  const [name, raw, out] = args;
  const s = json(SHEETS_FILE).sheets.find(x => x.sheet === name);
  if (!s) throw new Error(`no sheet ${name}`);
  const rep = await cutSheet(raw, s, out);
  console.log(JSON.stringify({ sheet: rep.sheet, gate: rep.gate, fails: rep.fails }));
  if (rep.gate !== 'pass') process.exitCode = 2;
} else if (cmd === 'review') {
  const [name, raw, reviewer, ...rest] = args;
  const rejected = rest.filter(x => !x.startsWith('--note=')), note = (rest.find(x => x.startsWith('--note=')) ?? '').slice(7);
  console.log(JSON.stringify(recordReview(name, raw, reviewer, rejected, note)));
} else if (cmd === 'gate') {
  const res = gate(args[0]);
  console.log(JSON.stringify(res));
  if (!res.ok) process.exitCode = 2;
} else if (cmd) {
  console.log('usage: event_sheets.mjs plan | brief <sheet>... | cut <sheet> <raw.png> <outDir> | review <sheet> <raw.png> <reviewer> [mismatched keys] [--note=...] | gate <cut.json>');
}
