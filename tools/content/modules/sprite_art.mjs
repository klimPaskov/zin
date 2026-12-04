// Sprite art (art-debt lane, docs/plans/art_debt/README.md): own pictures for sprites that still draw a placeholder, a shared catalogue
// picture or another family's art (technology placeholders, decision categories, modifiers, institutions and the like).
//
// Each picture is one hoi4-imagegen asset (one generation per call, provider chatgpt_login, gpt-6-luna) processed by its own family,
// validated, previewed beside vanilla at native size and approved by review. The processed PNG is copied to art/source/sprite_art/<family>/
// and its generation and review lines are appended to art/source/provenance.jsonl. tools/content/data/sprite_art.json lists one row per
// sprite: { sprite, family, status, source, sha256, subject, approval }. Only an "accepted" row is shipped, and only when its bytes match
// the row and carry an accepting review line in the provenance log; "planned" rows are ignored.
//
// applySpriteArt runs after every writer of interface/*.gfx: for each accepted row it finds the one spriteType of that name in the staged
// interface files, ships the picture as gfx/interface/zin/art/<family>/<key>.dds (A8R8G8B8, the processed size unchanged) and rewrites that
// sprite's texturefile. A row whose sprite is not declared, or is declared twice, fails the build, as does a picture whose size is not
// one of the family's accepted sizes in the mod's hoi4-imagegen profile.
import { readFileSync, existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { fromRaw, dds } from '../lib/raster.mjs';
import { acceptance } from './presentation.mjs';

const sha256 = b => createHash('sha256').update(b).digest('hex');
const here = path.dirname(fileURLToPath(import.meta.url));
export const ROWS_FILE = path.join(here, '..', 'data', 'sprite_art.json');
export const ZIN_ROOT = path.join(here, '..', '..', '..');
export const ART_DIR = 'gfx/interface/zin/art';
export const MANIFEST_FILE = 'art/source/sprite_art_manifest.json';

// Accepted sizes of each family: the mod's hoi4-imagegen profile (.tools/gfx/profiles.json), the same table the tool processes to.
export const PROFILES_FILE = path.join(ZIN_ROOT, '.tools', 'gfx', 'profiles.json');
const PROFILE_KEY = { idea_spirit: 'idea', decision_category_icon: 'category', report_event: 'report', news_event: 'news' };
export function acceptedSizes(family, file = PROFILES_FILE) {
  const p = JSON.parse(readFileSync(file, 'utf8')).profiles?.[PROFILE_KEY[family] ?? family];
  return p?.accepted?.length ? p.accepted : null;
}
// A family drawn as a strip of frames (the intelligence agency logo: two 117 x 119 frames, `frames` in the profile): the processed
// picture is the whole strip and its sprite carries noOfFrames.
export function profileFrames(family, file = PROFILES_FILE) {
  return JSON.parse(readFileSync(file, 'utf8')).profiles?.[PROFILE_KEY[family] ?? family]?.frames ?? 1;
}

export const readRows = (file = ROWS_FILE) => existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')).sprites : [];
// The shipped texture of a sprite: the sprite name without GFX_, lowercase, in its family folder.
export const artTexture = (family, sprite) => `${ART_DIR}/${family}/${sprite.replace(/^GFX_/, '').toLowerCase()}.dds`;

function repoProvenance(root) {
  const file = path.join(root, 'art', 'source', 'provenance.jsonl');
  if (!existsSync(file)) return [];
  return readFileSync(file, 'utf8').split(/\r?\n/).filter(l => l.trim()).map(l => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
}

// Rewrites the texturefile of the spriteType named `sprite` in one .gfx text. Returns { text, hits }. The texturefile belongs to the closest
// name before it (the \b keeps animationtexturefile out); a frame-animated or masked sprite keeps its other keys.
export function rewriteSpriteTexture(text, sprite, texture, frames = 1) {
  let hits = 0;
  const name = sprite.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(\\bname\\s*=\\s*"${name}"[^{}]*?\\btexturefile\\s*=\\s*")([^"]+)(")`, 'g');
  const olds = [];
  let out = text.replace(re, (m, pre, old, post) => { hits++; olds.push(old); return `${pre}${texture}${post}`; });
  // A strip of frames: the sprite's block gains noOfFrames (or has its count set), so the engine draws one frame, not the strip.
  if (hits && frames > 1) {
    const block = new RegExp(`(\\{[^{}]*?\\bname\\s*=\\s*"${name}"[^{}]*?)(\\})`, 'g');
    out = out.replace(block, (m, body, close) => (/\bnoOfFrames\s*=/i.test(body)
      ? body.replace(/\bnoOfFrames\s*=\s*\d+/i, `noOfFrames = ${frames}`) + close
      : `${body.replace(/\s*$/, '')}\n\t\tnoOfFrames = ${frames}\n\t${close}`));
  }
  return { text: out, hits, olds };
}

// A decision seal (modules/decision_art.mjs) left behind when its sprite moves to its accepted picture: dropped from the staged files
// and from the seal manifest once no staged text file names it (the asset gate's ORPHAN_ASSET on 111 old seals, 28 November 2026).
const SEAL_DIR = 'gfx/interface/decisions/zin/';
const SEAL_MANIFEST = 'art/source/decision_art_manifest.json';
function dropOrphanSeals(staged, replaced) {
  const candidates = [...replaced].filter(t => t.startsWith(SEAL_DIR) && staged.files.has(t));
  if (!candidates.length) return [];
  const texts = [...staged.files].filter(([k]) => /\.(gfx|gui|txt|asset|yml)$/.test(k)).map(([, v]) => v.toString('utf8'));
  const dropped = candidates.filter(t => !texts.some(x => x.includes(t)));
  for (const t of dropped) staged.files.delete(t);
  if (dropped.length && staged.files.has(SEAL_MANIFEST)) {
    const m = JSON.parse(staged.files.get(SEAL_MANIFEST).toString('utf8'));
    m.files = (m.files ?? []).filter(f => !dropped.includes(f.out));
    staged.files.set(SEAL_MANIFEST, Buffer.from(JSON.stringify(m, null, 1) + '\n'));
  }
  return dropped;
}

// rows: the sprite table. provenance: log lines the accepted pictures are checked against. Returns { rewritten, planned, manifest }.
export async function applySpriteArt(staged, { rows = readRows(), provenance, root = ZIN_ROOT } = {}) {
  const prov = provenance ?? repoProvenance(root);
  const gfx = [...staged.files.keys()].filter(k => /^interface\/[^/]+\.gfx$/.test(k)).sort((a, b) => a.localeCompare(b, 'en'));
  const manifest = [];
  let planned = 0;
  const seen = new Set(), replaced = new Set();
  for (const r of rows) {
    if (seen.has(r.sprite)) throw new Error(`sprite art: ${r.sprite} has two rows`);
    seen.add(r.sprite);
    if (r.status === 'planned') { planned++; continue; }
    if (r.status !== 'accepted') throw new Error(`sprite art ${r.sprite}: unknown status ${r.status}`);
    const frames = profileFrames(r.family), sizes = acceptedSizes(r.family)?.map(([w, h]) => [w * frames, h]);
    if (!sizes) throw new Error(`sprite art ${r.sprite}: family ${r.family} has no accepted size in ${PROFILES_FILE}`);
    const bytes = await readFile(path.join(root, r.source)).catch(() => null);
    if (!bytes) throw new Error(`sprite art ${r.sprite}: ${r.source} is missing`);
    if (sha256(bytes) !== r.sha256) throw new Error(`sprite art ${r.sprite}: ${r.source} changed since its row`);
    const acc = acceptance(prov, r.source, bytes);
    if (!acc.ok) throw new Error(`sprite art ${r.sprite}: ${acc.why}`);
    const { data, info } = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    if (info.channels !== 4 || !sizes.some(([w, h]) => w === info.width && h === info.height)) throw new Error(`sprite art ${r.sprite}: ${info.width}x${info.height}x${info.channels}, expected one of ${sizes.map(s => s.join('x')).join(', ')} with alpha`);
    const out = artTexture(r.family, r.sprite);
    let hits = 0;
    for (const rel of gfx) {
      const res = rewriteSpriteTexture(staged.files.get(rel).toString('utf8'), r.sprite, out, frames);
      if (res.hits) { staged.files.set(rel, Buffer.from(res.text, 'utf8')); hits += res.hits; for (const o of res.olds) replaced.add(o); }
    }
    if (hits !== 1) throw new Error(`sprite art ${r.sprite}: declared ${hits} times in the staged interface files, expected once`);
    const data2 = dds(fromRaw(data, info.width, info.height));
    staged.add(out, data2);
    if (!staged.files.has(r.source)) staged.add(r.source, bytes);
    manifest.push({ out, sprite: r.sprite, family: r.family, source: r.source, sourceSha256: r.sha256, approval: r.approval, ops: [`hoi4-imagegen ${r.family} recipe (processed by the tool)`, 'dds a8r8g8b8 from the processed picture'], sha256: sha256(data2) });
  }
  if (manifest.length) staged.add(MANIFEST_FILE, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/sprite_art.mjs', files: manifest.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  const droppedSeals = dropOrphanSeals(staged, replaced);
  return { rewritten: manifest.length, planned, manifest, droppedSeals };
}
