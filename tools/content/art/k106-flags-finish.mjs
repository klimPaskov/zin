// Finishes the six realm flags redrawn after K106 (the old signs showed animals in human form): STE, DRN, SAE, ILA, KAA, ISM.
// From the reviewed hoi4_imagegen candidates (docs/assets/additions_flags/source_png/<TAG>-v<n>.png, about 1600x1000) it cuts the tracked
// 492x312 previews (art/source/flags/additions/realm-flags-add-<TAG>.png), sets the new design hash on the flag cells of
// tools/content/data/additions-flags-cells.json and realm-flags-cells.json, and replaces the generation and review lines of those ids in
// the provenance logs. The loose gfx/flags TGAs are built from the previews and stay as they are.
//   node tools/content/art/k106-flags-finish.mjs [--apply] [--head-variants <dir>]
// --head-variants writes the realm cell map and art/source/provenance.jsonl as "HEAD plus this change" into <dir>, for a commit that
// must leave other sessions' uncommitted hunks of the same files alone.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FLAG_RATIO } from './slice-flags.mjs';
import { ART } from '../lib/paths.mjs';
import { rewriteFile } from '../lib/safe_rewrite.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const SRC = path.join(ROOT, 'docs/assets/additions_flags/source_png');
const OUT_DIR = path.join(ROOT, 'art/source/flags/additions');
const rel = (p) => path.relative(ROOT, p).replaceAll('\\', '/');
const sha = (f) => createHash('sha256').update(readFileSync(f)).digest('hex');
const designs = new Map(JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/heraldry_additions.json'), 'utf8')).designs.map((d) => [d.tag, d]));

// tag -> the reviewed candidate, its approval, and a note
export const REDRAWN = {
  DRN: { n: 2, approval: 'apr-356e21f0b58bdb7c', note: 'Two faceted bone antler-crowns locked at their points, on forest green; scallop hem.' },
  SAE: { n: 2, approval: 'apr-9fb45cb07b774735', note: 'White faceted antler-crown rising from a black wave-band, on dark green; scallop hem.' },
  STE: { n: 2, approval: 'apr-427c3c518b69e3a6', note: 'Black pointed hood with one white light under an arc of seven gold lights, on night blue; vine hem runs round all four edges; the lights are small at 10x7.' },
  ISM: { n: 3, approval: 'apr-80864207976d1aff', note: 'Black ink-pot with a pale quill on dark teal-green; vine hem round all four edges. The quill is a feather, not a reed.' },
  ILA: { n: 2, approval: 'apr-62e868c41c179396', note: 'Grey spiral shell, a vapour curl holding a white salt-crystal, fine rays, linked-ring hem; the device fills about 90 percent of the height.' },
  KAA: { n: 2, approval: 'apr-4b2b1f1d57368b48', note: 'Black jointed charm on one long gold thread, on jungle green, scale hem; it reads as a totem pendant rather than a plain knot. A literal bead-knot attempt (v3) was too small to read. Worth the owner\'s eye.' },
};

async function cut(src, out) {
  const { width: W, height: H } = await sharp(src).metadata();
  let box = { left: 0, top: 0, width: W, height: H };
  if (W / H > FLAG_RATIO) { const w = Math.round(H * FLAG_RATIO); box = { left: Math.floor((W - w) / 2), top: 0, width: w, height: H }; }
  else if (H - Math.round(W / FLAG_RATIO) <= H * 0.08) { const h = Math.round(W / FLAG_RATIO); box = { left: 0, top: Math.floor((H - h) / 2), width: W, height: h }; }
  await sharp(src).extract(box).resize(492, 312, { fit: 'fill', kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(out);
  return `${W}x${H}`;
}

const apply = process.argv.includes('--apply');
const hv = process.argv.includes('--head-variants') ? process.argv[process.argv.indexOf('--head-variants') + 1] : null;
const at = new Date().toISOString(), prov = [];
for (const [tag, r] of Object.entries(REDRAWN)) {
  const d = designs.get(tag), id = `realm-flags-add-${tag}`, src = path.join(SRC, `${tag}-v${r.n}.png`), out = path.join(OUT_DIR, `${id}.png`);
  if (!existsSync(src)) throw new Error(`no source ${src}`);
  if (apply) {
    mkdirSync(OUT_DIR, { recursive: true });
    const size = await cut(src, out), o = rel(out), cand = `additions_flags.${tag}-v${r.n}`;
    prov.push({ id, out: o, model: 'gpt-6-luna', provider: 'chatgpt_login', size, via: 'hoi4_imagegen hoi4_image_flag (additions_flags, K106 redraw)', candidate: cand, candidate_sha256: sha(src), prompt: d.brief, design: d.design_hash, at });
    prov.push({ id, out: o, sha256: sha(out), accepted: true, reviewer: 'zin-k106-flags', kind: 'flag', actualSize: '492x312', source_sha256: sha(src), approval_id: r.approval, at, note: `K106 redraw of ${tag} (${d.name}): the old sign showed an animal in human form. ${r.note} Tracked file: 492x312 preview; the ${size} generated source stays in docs/assets/additions_flags/source_png (not tracked).` });
  }
}

const idOf = (l) => /"id":"(realm-flags-add-[A-Z]+)"/.exec(l)?.[1];
const ids = new Set(Object.keys(REDRAWN).map((t) => `realm-flags-add-${t}`));
const provText = (text) => `${[...text.split('\n').filter((l) => l && !ids.has(idOf(l))), ...prov.map((x) => JSON.stringify(x))].join('\n')}\n`;
const recell = (text, indent) => `${JSON.stringify(JSON.parse(text).map((c) => (REDRAWN[c.tag] ? { ...c, design: designs.get(c.tag).design_hash, accepted: true } : c)), null, indent)}
`;
const git = (...a) => execFileSync('git', ['-c', 'core.autocrlf=false', ...a], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });

if (apply) {
  const files = { adds: 'tools/content/data/additions-flags-cells.json', realms: 'tools/content/data/realm-flags-cells.json', prov: 'art/source/provenance.jsonl' };
  for (const [k, f] of Object.entries(files)) {
    const p = path.join(ROOT, f);
    // read first, atomic replace, refuses to lose more lines than the flags it replaces (lib/safe_rewrite.mjs)
    rewriteFile(p, (text) => (k === 'prov' ? provText(text) : recell(text, k === 'adds' ? 1 : 2)), { mayDrop: k === 'prov' ? ids.size : 0 });
    if (hv && k !== 'adds') {
      mkdirSync(hv, { recursive: true });
      const head = git('show', `HEAD:${f}`);
      writeFileSync(path.join(hv, path.basename(f)), k === 'prov' ? provText(head) : recell(head, 2));
    }
  }
  const jp = `${ART}/jobs/provenance.jsonl`;
  if (existsSync(jp)) rewriteFile(jp, provText, { mayDrop: ids.size });
}
console.log(JSON.stringify({ tags: Object.keys(REDRAWN), apply }));
