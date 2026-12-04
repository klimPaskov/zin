// Frames the accepted K118 pictures of a batch and writes their receipt (docs/plans/owner_review_20261105/portraits_k103.md, K118).
//   node tools/content/art/portrait-k118-finalize.mjs <batch.json> [--headroom=0.03] [--check]
// An entry of a pool picture may carry `people` (the folder under art/source/portraits/v5/, for peoples whose name has an underscore, e.g. dark_elves); the default is the first word of the id.
// <batch.json> is a batch file written by the portrait worker (docs/plans/owner_review_20261105/portrait_k118_batches/R0N_*.json):
//   { tranche, accepted: [{ sprite, id, candidate, candidate_id, plan_id, prompt, references, reference_urls, attempts, note, ... }] }.
// For each accepted picture the script
//   1. finds the crown of the head (or takes the batch entry's `crown: { headroom, centre }`, measured by eye): the first row whose darkest central pixels fall below 70 percent of the backdrop's brightness (the
//      backdrop is the painted taupe, brighter than the dark hide, hair or helm; the builder's own mask misses it on dark heads);
//   2. when the crown lies more than HEADROOM + 0.02 below the top edge, crops the picture to a window of the leader aspect (156 x 210)
//      that puts the crown HEADROOM (default 0.03, vanilla's measured median) below the top, running to the bottom of the picture and centred
//      on the head, so the face grows by at most 12 percent (a picture that would grow more is reported, not cropped);
//   3. writes the framed picture to art/source/portraits/v5/<people>/<id>_k118.png (rulers: art/source/portraits/v5/additions/<people>/<id>_k118.png);
//   4. writes docs/plans/owner_review_20261105/portrait_receipts/R0N.json in the format of portrait-k103-apply.mjs (the batch's `dropped` generations that carry a candidate and a sha256 go into `discarded`, so that apply --provenance records them as not accepted), with the sha256 of the
//      written picture and of the exact brief, and the references (paths and URLs) the picture used.
// Nothing is written with --check. Idempotent: a re-run rewrites the same bytes.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const [batchFile] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const HEADROOM = Number(process.argv.find(a => a.startsWith('--headroom='))?.slice(11) ?? 0.03);
const check = process.argv.includes('--check');
const MAX_GROW = Number(process.argv.find(a => a.startsWith('--max-grow='))?.slice(11) ?? 1.12), SLACK = 0.02;
if (!batchFile) throw new Error('usage: portrait-k118-finalize.mjs <batch.json> [--headroom=0.03] [--check]');
const batch = JSON.parse(readFileSync(path.resolve(batchFile), 'utf8'));
const sha = b => createHash('sha256').update(b).digest('hex');
// The people of a ruler picture: the batch entry's `people`, else the first of the picture's reference folders (k118_refs/<people>/...).
const batchPeople = a => (a.references ?? []).map(r => /k118_refs\/([a-z_]+)\//.exec(r.replaceAll('\\', '/'))?.[1]).find(Boolean) ?? 'misc';
const peopleOf = id => id.startsWith('ruler_') ? null : id.split('_')[0];

// Crown row and the horizontal centre of the head from raw RGB.
function crown(raw, w, h) {
  const lum = (x, y) => { const i = (y * w + x) * 3; return 0.299 * raw[i] + 0.587 * raw[i + 1] + 0.114 * raw[i + 2]; };
  const x0 = Math.round(w * 0.25), x1 = Math.round(w * 0.75);
  const rowLow = y => { const v = []; for (let x = x0; x < x1; x += 2) v.push(lum(x, y)); v.sort((a, b) => a - b); return v[Math.floor(v.length * 0.05)]; };
  const back = []; for (let y = 2; y < 22; y++) { const v = []; for (let x = x0; x < x1; x += 4) v.push(lum(x, y)); v.sort((a, b) => a - b); back.push(v[v.length >> 1]); }
  back.sort((a, b) => a - b); const bl = back[back.length >> 1];
  let top = 0; for (let y = 0; y < h * 0.5; y++) if (rowLow(y) < bl * 0.7) { top = y; break; }
  const xs = []; const ya = Math.round(top + h * 0.12), yb = Math.round(top + h * 0.3);
  for (let y = ya; y < yb; y += 3) for (let x = 0; x < w; x += 3) if (lum(x, y) < bl * 0.7) xs.push(x);
  xs.sort((a, b) => a - b);
  return { top, centre: xs.length ? xs[xs.length >> 1] : w / 2, backdrop: bl };
}

const results = [], accepted = [];
for (const a of batch.accepted) {
  const src = path.join(ROOT, a.candidate), img = sharp(src);
  const { width: w, height: h } = await img.metadata();
  const raw = await img.removeAlpha().raw().toBuffer();
  // A batch entry may carry `crown: { headroom, centre }` (a measure by eye, for pale hair or hoods the finder cannot see).
  const c = a.crown ? { top: a.crown.headroom * h, centre: a.crown.centre } : crown(raw, w, h), headroom = c.top / h;
  let box = { left: 0, top: 0, width: w, height: h }, note = 'kept whole';
  if (headroom > HEADROOM + SLACK) {
    const nh = Math.min(h, Math.round((h - c.top) / (1 - HEADROOM))), nw = Math.round(nh * 156 / 210), grow = h / nh;
    if (grow <= MAX_GROW && nw <= w) {
      const left = Math.min(Math.max(0, Math.round(c.centre - nw / 2)), w - nw), topPx = Math.max(0, Math.round(c.top - HEADROOM * nh));
      box = { left, top: Math.min(topPx, h - nh), width: nw, height: nh }; note = `cropped, the face grows by ${(grow * 100 - 100).toFixed(1)} percent`;
    } else note = `NOT cropped: the face would grow by ${(grow * 100 - 100).toFixed(1)} percent`;
  }
  const people = (a.id.startsWith('ruler_') ? null : a.people) ?? peopleOf(a.id) ?? a.sprite.replace(/^GFX_zin_portrait_ruler_/, '').toUpperCase();
  const rel = a.id.startsWith('ruler_') ? `art/source/portraits/v5/additions/${a.people ?? batchPeople(a)}/${a.id}_k118.png` : `art/source/portraits/v5/${people}/${a.id}_k118.png`;
  const out = path.join(ROOT, rel);
  const bytes = await sharp(src).extract(box).png().toBuffer();
  if (!check) { mkdirSync(path.dirname(out), { recursive: true }); writeFileSync(out, bytes); }
  results.push({ id: a.id, crown: +headroom.toFixed(3), centre: Math.round(c.centre), result: note, out: rel });
  accepted.push({ sprite: a.sprite, id: a.id, out: rel, candidate_id: a.candidate_id, plan_id: a.plan_id ?? null, sha256: sha(bytes),
    prompt_sha256: sha(Buffer.from(a.prompt ?? '')), prompt: a.prompt, references: (a.references ?? []).filter(r => !/style_anchor/.test(r)),
    reference_urls: a.reference_urls ?? [], attempts: a.attempts, kind: 'generate', reviewer: 'hoi4_portrait_creator', note: [a.note, a.reference_status, a.kept_because].filter(Boolean).join(' ') });
}
if (!check) {
  const dir = path.join(ROOT, 'docs/plans/owner_review_20261105/portrait_receipts');
  writeFileSync(path.join(dir, `${batch.tranche}.json`), JSON.stringify({ tranche: batch.tranche, worker: 'hoi4_portrait_creator', accepted, discarded: (batch.dropped ?? []).filter(d => d.candidate && d.sha256) }, null, 2) + '\n');
}
console.log(JSON.stringify({ tranche: batch.tranche, check, results }, null, 1));
