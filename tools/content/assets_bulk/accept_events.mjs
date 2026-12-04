// Accepts the reviewed event pictures of event1 rounds for the game (docs/plans/assets_bulk/README.md, "Wiring").
//
//   node tools/content/assets_bulk/accept_events.mjs <batch> [<batch> ...] --basis="<who accepted, which answer>" [--hold=<key>,<key>] [--dry]
//
// For every sheet of the batches whose cut passed its gate and whose review (status `reviewed.result`) is "pass", and whose key is not
// held: the raw picture is copied to art/source/events/bulk/<key>.png, an accepting review line for its exact bytes goes into
// art/source/provenance.jsonl (id review-assets_bulk.event.<key>), and tools/content/data/event_bulk_pictures.json lists the key with
// the events that show it (docs/plans/assets_bulk/event_manifest.json: a beat's events, or a flavour picture's event group).
// modules/event_bulk_art.mjs ships them. Nothing is accepted without --basis.
import { readFileSync, writeFileSync, existsSync, mkdirSync, copyFileSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { eventGenerationLine } from './event_generation.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const DATA = path.join(ROOT, 'tools/content/data/event_bulk_pictures.json');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const sha = b => createHash('sha256').update(b).digest('hex');
const json = f => JSON.parse(readFileSync(f, 'utf8'));

export function eventsOfKey(manifest, key) {
  const beat = manifest.beats.find(b => b.key === key);
  if (beat) return beat.events;
  const fl = (manifest.flavour ?? []).find(f => f.key === key);
  return fl ? fl.events : null;
}

const args = process.argv.slice(2);
const opt = k => (args.find(a => a.startsWith(`--${k}=`)) ?? '').slice(k.length + 3);
const batches = args.filter(a => !a.startsWith('--'));
const basis = opt('basis'), hold = new Set(opt('hold').split(',').filter(Boolean)), dry = args.includes('--dry');
if (!batches.length || !basis) { console.error('usage: accept_events.mjs <batch> ... --basis="<acceptance basis>" [--hold=k,k] [--dry]'); process.exit(1); }

const manifest = json(path.join(ROOT, 'docs/plans/assets_bulk/event_manifest.json'));
const data = existsSync(DATA) ? json(DATA) : { about: 'Accepted event pictures of the bulk redraw: key, the events that show it, source. Written by tools/content/assets_bulk/accept_events.mjs; shipped by tools/content/modules/event_bulk_art.mjs.', pictures: [] };
const accepted = [], skipped = [];
for (const b of batches) {
  const st = json(path.join(ROOT, `docs/plans/assets_bulk/batches/${b}.status.json`));
  const plan = json(path.join(ROOT, `docs/plans/assets_bulk/batches/${b}.json`));
  if (plan.method !== 'event1') throw new Error(`${b} is not an event1 batch`);
  for (const s of plan.sheets) {
    const key = s.keys[0], v = st.sheets[s.sheet];
    if (hold.has(key)) { skipped.push(`${key}: held`); continue; }
    if (!v || v.gate !== 'pass' || v.reviewed?.result !== 'pass') { skipped.push(`${key}: ${v ? `gate ${v.gate}, review ${v.reviewed?.result ?? 'none'}` : 'not drawn'}`); continue; }
    const events = eventsOfKey(manifest, key);
    if (!events?.length) { skipped.push(`${key}: no events in the event manifest`); continue; }
    const raw = readFileSync(path.join(ROOT, v.raw));
    const rel = `events/bulk/${key}.png`;
    // Already accepted with these bytes (a rerun after one sheet was redrawn): nothing to copy or log again.
    const target = path.join(ROOT, 'art/source', rel);
    if (existsSync(target) && sha(readFileSync(target)) === sha(raw) && data.pictures.some(p => p.key === key)) { skipped.push(`${key}: already accepted`); continue; }
    accepted.push({ key, events, source: rel, sha256: sha(raw), raw: v.raw, note: v.reviewed.note ?? '' });
    if (dry) continue;
    mkdirSync(path.join(ROOT, 'art/source/events/bulk'), { recursive: true });
    copyFileSync(path.join(ROOT, v.raw), path.join(ROOT, 'art/source', rel));
    // the generation line the asset gate reads (the raw sheet's prompt record), beside the accepting review line below
    { const g = eventGenerationLine({ key, out: `art/source/${rel}`, sha256: sha(raw), raw: v.raw, batch: b }); if (g) appendFileSync(PROV, JSON.stringify(g) + '\n'); }
    appendFileSync(PROV, JSON.stringify({ id: `review-assets_bulk.event.${key}`, out: `art/source/${rel}`, sha256: sha(raw), from: v.raw, kind: 'event-picture', accepted: true, reviewer: basis, note: `${b} ${s.sheet}: ${v.reviewed.note ?? ''}`.trim(), at: new Date().toISOString() }) + '\n');
    data.pictures = data.pictures.filter(p => p.key !== key).concat({ key, events, source: rel });
  }
}
if (!dry) {
  data.pictures.sort((a, b) => a.key.localeCompare(b.key, 'en'));
  writeFileSync(DATA, JSON.stringify(data, null, 1) + '\n');
}
console.log(JSON.stringify({ accepted: accepted.map(a => `${a.key} -> ${a.events.length} event(s)`), skipped }, null, 1));
