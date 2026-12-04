// Finishes the flags of the roster additions (wave W2): from the reviewed candidates of the hoi4_imagegen MCP
// (docs/assets/additions_flags/source_png/<TAG>-v<n>.png, 1619x971) it cuts the tracked 492x312 flag previews
// (art/source/flags/additions/realm-flags-add-<TAG>.png, trimmed to 41:26),
// writes the cell map tools/content/data/additions-flags-cells.json (same shape as realm-flags-cells.json; wave W5 merges it into
// the realm cell map when a row moves to `realms`), appends the generation and review lines to both provenance logs, sets
// `heraldry` (the culture id, as the realms name their grammar) on the roster rows, and removes the loose gfx/flags/*/<TAG>.tga that
// hoi4_image_install wrote for tags that are not realms yet (the builder makes the TGAs from the slices once a row is a realm).
//   node tools/content/art/additions-flags-finish.mjs [--apply]
import { readFileSync, writeFileSync, existsSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FLAG_RATIO } from './slice-flags.mjs';
import { ART } from '../lib/paths.mjs';
import { rewriteFile } from '../lib/safe_rewrite.mjs';
import { carryW1 } from '../../migrations/roster_additions.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const W2 = path.join(ROOT, 'docs/plans/owner_review_20261105/additions_w2');
const SRC = path.join(ROOT, 'docs/assets/additions_flags/source_png');
const OUT_DIR = path.join(ROOT, 'art/source/flags/additions');
const CELLS = path.join(ROOT, 'tools/content/data/additions-flags-cells.json');
const designs = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry_additions.json'), 'utf8')).designs;
// The generated picture is not always 41:26 (the model paints 5:3, sometimes square or 2:1). A wider one is trimmed evenly at both sides
// (the device is centred; the hem runs along the bottom); a narrower one loses at most 8 percent of its height, top and bottom evenly, and
// is otherwise resized to 41:26 as the game's flag is (the cloth is plain, so a small squash is not visible).
async function cut(src, out) {
  const { width: W, height: H } = await sharp(src).metadata();
  let box = { left: 0, top: 0, width: W, height: H };
  if (W / H > FLAG_RATIO) { const w = Math.round(H * FLAG_RATIO); box = { left: Math.floor((W - w) / 2), top: 0, width: w, height: H }; }
  else if (H - Math.round(W / FLAG_RATIO) <= H * 0.08) { const h = Math.round(W / FLAG_RATIO); box = { left: 0, top: Math.floor((H - h) / 2), width: W, height: h }; }
  await sharp(src).extract(box).resize(492, 312, { fit: 'fill', kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(out);
  return { source: `${W}x${H}`, squashed: !(W / H >= FLAG_RATIO || H - Math.round(W / FLAG_RATIO) <= H * 0.08) };
}
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');

const results = new Map();
for (const f of readdirSync(W2).filter((n) => /^results_.*\.json$/.test(n)).sort()) for (const r of JSON.parse(readFileSync(path.join(W2, f), 'utf8'))) results.set(r.tag, r);

const apply = process.argv.includes('--apply');
const cells = [], prov = [], missing = [];
for (const d of designs) {
  const r = results.get(d.tag);
  if (!r || !['approved', 'needs_user_review'].includes(r.status)) { missing.push(`${d.tag}:${r?.status ?? 'none'}`); continue; }
  const n = /-v(\d+)$/.exec(r.candidate_id)?.[1];
  const src = path.join(SRC, `${d.tag}-v${n}.png`);
  const id = `realm-flags-add-${d.tag}`, out = path.join(OUT_DIR, `${id}.png`);
  if (!existsSync(src)) { missing.push(`${d.tag}:no source ${src}`); continue; }
  cells.push({ sheet: `additions/${id}`, index: 0, row: 0, col: 0, rows: 1, tag: d.tag, name: d.name, design: d.design_hash, accepted: r.status === 'approved' });
  if (apply) {
    mkdirSync(OUT_DIR, { recursive: true });
    const cutInfo = await cut(src, out);
    const at = new Date().toISOString(), rel = `art/source/flags/additions/${id}.png`;
    prov.push({ id, out: rel, model: 'gpt-6-luna', provider: 'chatgpt_login', size: cutInfo.source, via: 'hoi4_imagegen hoi4_image_flag (additions_flags)', candidate: r.candidate_id, candidate_sha256: r.sha256_candidate ?? sha(src), prompt: d.brief, design: d.design_hash, attempts: r.attempts, at });
    prov.push({ id, out: rel, sha256: sha(out), accepted: r.status === 'approved', reviewer: 'zin-additions-w2', kind: 'flag', actualSize: '492x312', source_sha256: sha(src), approval_id: r.approval_id ?? null, at, note: `W2 addition flag ${d.tag} (${d.name}). ${r.note ?? ''} Tracked file: 492x312 preview (41:26, ${cutInfo.squashed ? 'resized from a picture that was not 41:26' : 'trimmed to 41:26'}); the ${cutInfo.source} generated source stays in docs/assets/additions_flags/source_png (not tracked).` });
    for (const dir of ['', 'medium/', 'small/']) { const f = path.join(ROOT, `gfx/flags/${dir}${d.tag}.tga`); if (existsSync(f)) rmSync(f); }
  }
}
if (process.argv.includes('--sheets')) {
  const dir = process.argv[process.argv.indexOf('--sheets') + 1], W = 300, H = 190, cols = 4;
  mkdirSync(dir, { recursive: true });
  const only = process.env.ONLY_TAGS?.split(','), shown = only ? cells.filter((c) => only.includes(c.tag)) : cells;
  for (let k = 0; k * 28 < shown.length; k++) {
    const part = shown.slice(k * 28, (k + 1) * 28), layers = [];
    for (const [i, c] of part.entries()) {
      const left = (i % cols) * W + 4, top = Math.floor(i / cols) * H;
      layers.push({ input: await sharp(path.join(ROOT, 'art/source/flags', `${c.sheet}.png`)).resize(W - 8, H - 28).toBuffer(), left, top: top + 24 });
      layers.push({ input: Buffer.from(`<svg width="${W}" height="20" xmlns="http://www.w3.org/2000/svg"><text x="4" y="15" font-size="14" fill="#fff" font-family="Arial">${c.tag} ${c.name}${c.accepted ? '' : ' (review)'}</text></svg>`), left: left - 4, top });
    }
    await sharp({ create: { width: W * cols, height: H * 7, channels: 3, background: '#222' } }).composite(layers).png().toFile(path.join(dir, `additions_flags_sheet_${k + 1}.png`));
  }
}
console.log(JSON.stringify({ designs: designs.length, cells: cells.length, missing }));
if (apply) {
  writeFileSync(CELLS, `${JSON.stringify(cells, null, 1)}\n`);
  // a rerun replaces the provenance lines of the flags it writes again (a regenerated flag) and leaves every other line as it is
  const idOf = (l) => /"id":"(realm-flags-add-[A-Z]+)"/.exec(l)?.[1];
  const ids = new Set(prov.map((p) => p.id));
  const rewrite = (file) => {
    if (!existsSync(file)) return;
    // read first, atomic replace, refuses to lose more lines than the flags it replaces (lib/safe_rewrite.mjs)
    rewriteFile(file, (text) => `${[...text.split('\n').filter((l) => l && !ids.has(idOf(l))), ...prov.map((x) => JSON.stringify(x))].join('\n')}\n`, { mayDrop: ids.size });
  };
  rewrite(path.join(ROOT, 'art/source/provenance.jsonl'));
  rewrite(`${ART}/jobs/provenance.jsonl`);
  // heraldry grammar id on the roster rows (the culture), written in the roster's own indentation
  const rp = path.join(ROOT, 'tools/content/data/world/roster.json'), text = readFileSync(rp, 'utf8'), roster = JSON.parse(text);
  const indent = /^\s+/m.exec(text.slice(text.indexOf('\n') + 1))?.[0].length ?? 2;
  for (const a of roster.additions) a.heraldry = a.culture;
  roster.additions = carryW1(roster.additions, roster.additions); // the roster's own key order
  writeFileSync(rp, `${JSON.stringify(roster, null, indent)}\n`);
}
