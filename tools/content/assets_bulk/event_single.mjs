// Bulk asset redraw, owner answer 223 (24 November 2026): event pictures one per request. "Generate images one by one,
// otherwise they'll be too low quality and similar if you ask to generate multiple at the same time (on one sheet)." Each event
// picture is drawn alone as a full-bleed scene on the provider's landscape canvas (1536 x 1024), cut by a centre crop to the
// event window's 6:5 and resized to 420 x 352. Batches of this route use the method `event1` in batch.mjs; each sheet holds one key.
//
// The brief follows the character-art skill (hoi4-character-art-direction, steps 2, 6 and 8): every non-human people present comes
// first with its anatomy and its must-not-look line (tools/content/data/event_figures.json, from the portrait anatomy data), then
// the scene, then the style; each people sends two of its accepted portraits as subject anchors, each named figure its portrait.
// Code here never paints: it crops and resizes.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { STYLE, styleRefs, figureAnchors, peopleAnchors, EVENT_W, EVENT_H } from './event_sheets.mjs';
import { panelStyle, judgeStyle } from '../lib/event_style.mjs';
import { isEmber, EMBER_BRIEF, DEMON_KINDS_BRIEF } from './ember.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
export const REVIEWS_FILE = path.join(ROOT, 'docs/plans/assets_bulk/event_reviews.json');
const sha256 = b => createHash('sha256').update(b).digest('hex');
export const CANVAS = [1536, 1024];
// The share of the canvas width the 6:5 crop keeps (1229 of 1536); the brief keeps every figure inside it.
export const KEEP = (CANVAS[1] * EVENT_W / EVENT_H) / CANVAS[0];
export const MAX_REFS = 8;

const FRAME = 'One event picture for an original high-fantasy grand-strategy game: a single full-bleed painted scene filling the whole landscape canvas, with no frame, border, panel, caption, text or second picture. Keep the subject and every figure that matters inside the middle four fifths of the width, clear of the left and right edges.';
const CLOSE = 'No text, runes, watermark or signature. No firearms, spyglasses or modern objects. No crosses and no real-world religious, national or political symbols or rites. Only a figure named Aurevan wears his white-and-gold look. Men are weathered and marked by their own culture, never handsome court folk. An original world, nothing like the Lord of the Rings or World of Warcraft. Colour: the scene\'s own named palette, rich and clearly coloured, never an overall brown, sepia or grey-brown wash (owner answer 231 refused dull events).';

// The people's accepted looks that fit the scene (the peoples lane, 27 November 2026: "pick the variant that fits"): a body look whose
// file name words (look_06_boar_netherborn: boar, netherborn) the scene names comes first, then the people's default anchors.
export function lookAnchors(people, scene, defaults = []) {
  const words = String(scene ?? '').toLowerCase();
  const hit = (people?.body_looks ?? []).filter(f => {
    // the people's own name (look_04_demon_lord's "demon") is in every scene of that people and tells nothing
    const own = people?.match ? new RegExp(`^(?:${people.match})$`, 'i') : null;
    const tokens = path.basename(f, '.png').replace(/^look_\d+_?/, '').split('_').filter(t => t.length > 2 && !/^card\d+$/.test(t) && !(own && own.test(t)));
    return tokens.length && tokens.some(t => words.includes(t.replace(/s$/, '')));
  });
  return [...new Set([...hit, ...defaults])];
}

export function singleBrief(key, scene) {
  if (!scene) throw new Error(`${key}: no scene`);
  const anchors = figureAnchors([scene]);
  const peoples = peopleAnchors([scene]);
  // The skill's prompt order: the inhuman anatomy first, the must-not-look line with it, then the scene, then style and frame.
  const figuresData = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/event_figures.json'), 'utf8')).peoples;
  const lines = [];
  for (const p of peoples) {
    const d = figuresData.find(x => x.name === p.name) ?? {};
    if (d.men) lines.push(`${p.name}: ${d.look}.`);
    else lines.push(`${p.name}, drawn exactly as in their reference portraits: ${d.anatomy ?? d.look}.${d.must_not ? ` They must not look human: ${d.must_not}.` : ''}`);
  }
  for (const a of anchors) lines.push(`${a.name}: ${a.look}.`);
  if (peoples.some(p => p.name === 'Demons')) lines.push(DEMON_KINDS_BRIEF);
  if (isEmber(key)) lines.push(EMBER_BRIEF);
  const brief = [...lines, `The scene: ${scene}`, STYLE.replace(/^Four separate event pictures for an original high-fantasy grand-strategy game, painted/, 'Painted'), FRAME, CLOSE].join('\n');
  if (brief.length > 4000) throw new Error(`${key}: the brief is ${brief.length} characters, over the tool's 4000`);
  const per = peoples.length > 2 ? 1 : 2;
  // A people with many accepted kinds (the demons' twelve) sends three looks, the ones the scene names first and then kinds picked by
  // the key, never the boar unless the scene names it (owner answer 272: "why are all demons depicted as boars?").
  const looksOf = p => {
    const d = figuresData.find(x => x.name === p.name);
    const kinds = d?.body_looks ?? [];
    if (kinds.length < 6) return lookAnchors(d, scene, p.paths).slice(0, per);
    const named = lookAnchors(d, scene, []);
    const pool = kinds.filter(f => !named.includes(f) && !/boar/.test(path.basename(f)));
    const start = parseInt(sha256(key).slice(0, 8), 16) % pool.length;
    const spread = pool.map((_, i) => pool[(start + i * 5) % pool.length]);
    return [...new Set([...named, ...spread])].slice(0, Math.max(per, 3));
  };
  let subj = [...new Set([...anchors.map(a => a.path), ...peoples.flatMap(looksOf)])];
  // Over the tool's limit (b192 dark-40 and b202 einar-96 were refused, 28 November): keep every named figure and one look per people,
  // and one style anchor, before the scene itself has to lose a people.
  if (subj.length + 2 > MAX_REFS) subj = [...new Set([...anchors.map(a => a.path), ...peoples.map(p => looksOf(p)[0]).filter(Boolean)])];
  const style = styleRefs([scene], Math.max(1, Math.min(3, MAX_REFS - subj.length)));
  const references = [...style.map(r => ({ path: r, role: 'style_anchor' })), ...subj.map(r => ({ path: r, role: 'subject_anchor' }))];
  if (references.length > MAX_REFS) throw new Error(`${key}: ${references.length} references, over the tool's ${MAX_REFS}`);
  return { brief, references, peoples: peoples.map(p => p.name), figures: anchors.map(a => a.name) };
}

// The cut: a centre crop to 6:5, resized to the event window, with the per-picture style rules and a check that the strips the
// crop drops do not carry the subject.
export async function singleCut(rawFile, key, outDir) {
  mkdirSync(outDir, { recursive: true });
  const raw = readFileSync(rawFile);
  const { data, info } = await sharp(raw).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const w = info.width, h = info.height, fails = [];
  let cw = Math.round(h * EVENT_W / EVENT_H), ch = h, cy = 0;
  if (cw > w) { cw = w; ch = Math.round(w * EVENT_H / EVENT_W); cy = Math.round((h - ch) / 2); }
  const cx = Math.round((w - cw) / 2);
  // Detail energy per column: the dropped strips may not hold far more than their share (a figure cut by the crop).
  const col = new Float64Array(w);
  for (let y = 1; y < h - 1; y += 2) for (let x = 1; x < w - 1; x++) {
    const i = (y * w + x) * 3, g = v => 0.299 * data[v] + 0.587 * data[v + 1] + 0.114 * data[v + 2];
    col[x] += Math.abs(g(i + 3) - g(i - 3)) + Math.abs(g(i + w * 3) - g(i - w * 3));
  }
  const total = col.reduce((s, v) => s + v, 0) || 1, kept = col.slice(cx, cx + cw).reduce((s, v) => s + v, 0);
  const dropShare = (total - kept) / total, areaShare = (w - cw) / w;
  if (dropShare > areaShare * 1.6) fails.push(`${key}: edge: the cropped side strips hold ${Math.round(dropShare * 100)}% of the detail for ${Math.round(areaShare * 100)}% of the width (a figure may be cut); redraw with the subject centred`);
  const buf = await sharp(raw).removeAlpha().extract({ left: cx, top: cy, width: cw, height: ch }).resize(EVENT_W, EVENT_H, { kernel: 'lanczos3' }).png().toBuffer();
  writeFileSync(path.join(outDir, `${key}.png`), buf);
  const m = { key, ...(await panelStyle(buf)) };
  fails.push(...judgeStyle([m]));
  const report = { key, raw: path.relative(ROOT, path.resolve(rawFile)).replace(/\\/g, '/'), raw_sha256: sha256(raw), gate: fails.length ? 'fail' : 'pass', fails, crop: [cx, cy, cw, ch], style: m };
  writeFileSync(path.join(outDir, `${key}.cut.json`), JSON.stringify(report, null, 1) + '\n');
  return report;
}

// A set of single pictures is still judged together for light and colour variety (answer 221's sheet rules), as a check on the
// batch, not on one picture.
export function setStyle(measures) { return judgeStyle(measures).filter(f => /^style: /.test(f)); }

export function recordSingleReview(key, rawFile, reviewer, match, note = '') {
  const store = existsSync(REVIEWS_FILE) ? JSON.parse(readFileSync(REVIEWS_FILE, 'utf8')) : { reviews: [] };
  const rec = { sheet: `single:${key}`, raw_sha256: sha256(readFileSync(rawFile)), reviewer, panels: { [key]: match ? 'match' : 'mismatch' }, note };
  store.reviews = store.reviews.filter(r => !(r.sheet === rec.sheet && r.raw_sha256 === rec.raw_sha256)).concat(rec);
  writeFileSync(REVIEWS_FILE, JSON.stringify(store, null, 1) + '\n');
  return rec;
}
