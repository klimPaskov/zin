// Event pictures of the bulk redraw (docs/plans/assets_bulk/README.md, "Wiring"; owner answers 223 and 232: one picture per request).
// tools/content/data/event_bulk_pictures.json lists each accepted picture (written by tools/content/assets_bulk/accept_events.mjs from the
// reviewed event rounds): its key, the events that show it, and its source under art/source/events/bulk/. A picture ships only with an
// accepting review line for its exact bytes in the provenance log. Code only crops and converts: the centre 6:5 crop the round was
// reviewed at, resized to the event window (420 x 352, DXT1).
//
// For every shipped picture the module writes
//   gfx/event_pictures/zin/bulk/<key>.dds         420 x 352, DXT1
//   interface/zin_event_bulk_pictures.gfx         GFX_zin_evt_bulk_<key>
//   art/source/event_bulk_art_manifest.json       the source, the crop, both hashes
// and points each listed event's `picture = ` line at its sprite in the staged events/ files. It runs after every event writer.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { rawFile, provenanceFile } from '../lib/paths.mjs';
import { ddsDxt1 } from '../lib/map_raster.mjs';
import { acceptance, EVENT } from './presentation.mjs';

export const DATA_FILE = fileURLToPath(new URL('../data/event_bulk_pictures.json', import.meta.url));
export const GFX_FILE = 'interface/zin_event_bulk_pictures.gfx';
export const MANIFEST = 'art/source/event_bulk_art_manifest.json';
export const sprite = key => `GFX_zin_evt_bulk_${key}`;
export const texture = key => `gfx/event_pictures/zin/bulk/${key}.dds`;
const sha = b => createHash('sha256').update(b).digest('hex');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Points one event's picture at a sprite in a staged event file's text; returns the new text, or null when the event is not in it.
export function setEventPicture(text, id, spriteName) {
  const head = new RegExp(`^[ \\t]*id = ${esc(id)}[ \\t]*$`, 'm').exec(text);
  if (!head) return null;
  // The event's block runs to the next top-level event (or the end): the first plain picture line inside it is the event's own.
  const rest = text.slice(head.index);
  const next = /\n(?:country_event|news_event|state_event|unit_leader_event|operative_leader_event|character_event)\s*=\s*\{/.exec(rest.slice(1));
  const block = next ? rest.slice(0, next.index + 1) : rest;
  const pic = /^([ \t]*)picture = (GFX_[A-Za-z0-9_]+)[ \t]*$/m.exec(block);
  const newBlock = pic
    ? block.slice(0, pic.index) + `${pic[1]}picture = ${spriteName}` + block.slice(pic.index + pic[0].length)
    : block.replace(head[0], `${head[0]}\n${head[0].match(/^[ \t]*/)[0]}picture = ${spriteName}`);
  return text.slice(0, head.index) + newBlock + rest.slice(block.length);
}

export async function applyEventBulkArt(staged, { file = rawFile, provenance, data } = {}) {
  const list = data ?? (existsSync(DATA_FILE) ? JSON.parse(readFileSync(DATA_FILE, 'utf8')) : { pictures: [] });
  const lines = provenance ?? readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const eventFiles = [...staged.files.keys()].filter(r => /^events\/.+\.txt$/.test(r));
  const shipped = [], manifest = [], held = [];
  for (const p of list.pictures ?? []) {
    const src = file(p.source);
    if (!src || !existsSync(src)) { held.push(`${p.key}: no source art/source/${p.source}`); continue; }
    const bytes = readFileSync(src);
    const acc = acceptance(lines, `art/source/${p.source}`, bytes);
    if (!acc.ok) { held.push(`${p.key}: art/source/${p.source} is not accepted (${acc.why})`); continue; }
    const meta = await sharp(bytes).metadata();
    // The centre crop to the event window's shape, as the round was cut and reviewed (event_single.mjs singleCut).
    const cw = Math.min(meta.width, Math.round(meta.height * EVENT.w / EVENT.h)), ch = Math.min(meta.height, Math.round(cw * EVENT.h / EVENT.w));
    const crop = { left: Math.floor((meta.width - cw) / 2), top: Math.floor((meta.height - ch) / 2), width: cw, height: ch };
    const px = await sharp(bytes).removeAlpha().extract(crop).resize(EVENT.w, EVENT.h, { kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer();
    const dds = ddsDxt1(px, EVENT.w, EVENT.h);
    staged.add(texture(p.key), dds);
    staged.add(`art/source/${p.source}`, bytes);
    manifest.push({ out: texture(p.key), source: `art/source/${p.source}`, sourceSha256: acc.sha, approval: acc.id, ops: [`centre crop ${cw}x${ch}`, `lanczos3 ${EVENT.w}x${EVENT.h}`, 'dds dxt1'], sha256: sha(dds) });
    for (const id of p.events) {
      let done = false;
      for (const rel of eventFiles) {
        const text = staged.files.get(rel).toString('utf8');
        const out = setEventPicture(text, id, sprite(p.key));
        if (out === null) continue;
        staged.files.set(rel, Buffer.from(out, 'utf8'));
        done = true;
        break;
      }
      if (!done) held.push(`${p.key}: event ${id} is not in any staged event file`);
    }
    shipped.push(p.key);
  }
  if (shipped.length) {
    staged.add(GFX_FILE, Buffer.from(`# Generated by the ZIN content builder (modules/event_bulk_art.mjs): the bulk redraw's event pictures, one per event or event group.\nspriteTypes = {\n${shipped.map(k => `\tspriteType = {\n\t\tname = "${sprite(k)}"\n\t\ttexturefile = "${texture(k)}"\n\t}`).join('\n')}\n}\n`));
    staged.add(MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/event_bulk_art.mjs', files: manifest }, null, 1) + '\n'));
  }
  return { shipped: shipped.length, held };
}
