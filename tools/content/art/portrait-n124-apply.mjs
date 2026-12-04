// Installs and wires the portraits of the Lands of the Sun, the angels and the elves (owner answers 110 and 124; the lead's acceptance of
// f6fe7fb13; docs/plans/portraits_sun_elves/TEMPLATE.md).
//   node tools/content/art/portrait-n124-apply.mjs [--check]
// Reads docs/plans/portraits_sun_elves/n124_record.json (the 42 picks, each with its face-crop box from .tools/portrait_crop/face_crop.py)
// and docs/plans/portraits_sun_elves/n124_wiring.json (which picks are wired and how, which are held). For every pick it
//   1. copies the accepted picture unchanged from docs/assets/portraits_sun_elves/source_png/ to art/source/portraits/v5/ (named/ for a
//      ruler, sun_elves/ for a pool member, held_n124/ for a picture installed but not wired), checking its sha256 against provenance;
//   2. for a ruler: takes it out of any held entry whose portrait was owed (k128_new_realms), adds the named portrait <TAG>_zin_ruler (crop = the face-crop box, fit 'exact': modules/art.mjs slices the box and
//      resizes it to 156x210) to data/world/portrait_pools.json and takes the ruler out of its culture pool; when the pool would then have
//      fewer characters than portraits, the member the ruler wore leaves the pool (the lead's ruling on King Smash, bebb4e1b3), its picture
//      staying in art/source;
//   3. for a pool member: appends it to its pool (size + 1).
// With --provenance, every installed picture gets a generation line (route hoi4_imagegen, the plan's prompt text, its references) and
// an acceptance line for its exact bytes under its art/source path, in both copies of the provenance file (lib/paths.mjs provenanceFile()
// and art/source/provenance.jsonl), once.
// The builder makes the DDS files; nothing under gfx/ is written here. Idempotent: a second run changes nothing. --check writes nothing.
import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync, appendFileSync } from 'node:fs';
import { provenanceFile } from '../lib/paths.mjs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { assignPortraits } from '../modules/portraits.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const POOLS = path.join(here, '../data/world/portrait_pools.json');
const RECORD = path.join(ROOT, 'docs/plans/portraits_sun_elves/n124_record.json');
const WIRING = path.join(ROOT, 'docs/plans/portraits_sun_elves/n124_wiring.json');
const SRC = 'docs/assets/portraits_sun_elves/source_png';
const check = process.argv.includes('--check');
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');

const record = new Map(JSON.parse(readFileSync(RECORD, 'utf8')).picks.map(p => [p.id, p]));
const wiring = JSON.parse(readFileSync(WIRING, 'utf8'));
const plan = JSON.parse(readFileSync(POOLS, 'utf8'));
const before = assignPortraits(plan);
const provenance = new Map();
for (const l of readFileSync(path.join(ROOT, 'art/source/provenance.jsonl'), 'utf8').split('\n')) {
  if (!l.includes('portraits-sun-elves-n110_')) continue;
  try { const r = JSON.parse(l); provenance.set(r.out, r); } catch { /* not a record */ }
}
const report = [], installed = [];
function install(pick, dir, name) {
  const from = `${SRC}/${pick.pick}.png`, to = `art/source/portraits/v5/${dir}/${name}.png`;
  const row = provenance.get(from), want = row?.sha256;
  if (!want) throw new Error(`${pick.id}: no provenance row for ${from}`);
  installed.push({ pick, to, row });
  if (!existsSync(path.join(ROOT, from)) || sha(path.join(ROOT, from)) !== want) throw new Error(`${pick.id}: ${from} is missing or does not match its provenance hash`);
  if (!existsSync(path.join(ROOT, to)) || sha(path.join(ROOT, to)) !== want) {
    if (!check) { mkdirSync(path.join(ROOT, path.dirname(to)), { recursive: true }); copyFileSync(path.join(ROOT, from), path.join(ROOT, to)); }
    report.push(`install ${to}`);
  }
  return to;
}
const exact = pick => { const [x0, y0, x1, y1] = pick.crop.box; return { x0, y0, x1, y1, fit: 'exact' }; };

for (const w of wiring.rulers) {
  const pick = record.get(w.pick); const id = `${w.tag}_zin_ruler`;
  const source = install(pick, 'named', `${id}_n124`);
  const entry = { id, name: w.name, sprite: `GFX_zin_portrait_${id}`, file: `gfx/leaders/zin/lore/${id}.dds`, source,
    owner: 'owner-approved (answer 124 of 22 November 2026: redrawn like the three of answer 110); accepted by the lead at full size (f6fe7fb13)',
    note: `Candidate ${pick.num} (${pick.pick}); framed by the face crop step${pick.crop.manual_reframe ? ' (a recorded manual re-frame)' : pick.crop.zoom !== 0.9 ? ` at zoom ${pick.crop.zoom}` : ''}.`,
    crop: exact(pick) };
  const at = plan.named.findIndex(n => n.id === id);
  if (at < 0) { plan.named.push(entry); report.push(`named ${id}`); }
  else if (JSON.stringify(plan.named[at]) !== JSON.stringify(entry)) { plan.named[at] = entry; report.push(`named ${id} updated`); }
  // A ruler whose portrait was owed (a held entry, e.g. k128_new_realms) leaves that entry: the named portrait is the one owed.
  for (const h of plan.held ?? []) {
    const i = h.characters.findIndex(c => c.id === id);
    if (i >= 0) { h.characters.splice(i, 1); report.push(`${id} leaves held ${h.id}`); }
  }
  for (const pool of plan.pools) {
    const i = pool.characters.findIndex(c => c.id === id);
    if (i < 0) continue;
    pool.characters.splice(i, 1); report.push(`${id} leaves ${pool.key}`);
    if (pool.characters.length < pool.size) {
      const worn = before.get(id), m = pool.members.findIndex(x => x.sprite === worn);
      if (m < 0) throw new Error(`${pool.key}: ${id} wore ${worn}, which is not a member`);
      pool.members.splice(m, 1); pool.size -= 1; report.push(`  ${worn} leaves ${pool.key} (size ${pool.size})`);
    }
  }
}
for (const w of wiring.members) {
  const pick = record.get(w.pick), pool = plan.pools.find(p => p.key === w.pool);
  if (!pool) throw new Error(`no pool ${w.pool}`);
  const n = Math.max(...pool.members.map(m => m.n)) + 1, base = `${pool.people}_${pool.culture}_${pool.sex}`;
  const have = pool.members.find(m => m.origin?.includes(pick.pick));
  if (have) { install(pick, pool.people, path.basename(have.source, '.png')); continue; }
  const source = install(pick, pool.people, `${base}_${n}`);
  pool.members.push({ n, sprite: `GFX_zin_portrait_${base}_${n}`, file: `gfx/leaders/zin/pools/${base}_${n}.dds`, source, cell: null,
    origin: `answer 124 (${pick.pick}), lead-accepted f6fe7fb13`, crop: exact(pick) });
  pool.size += 1; report.push(`member ${base}_${n} joins ${pool.key} (size ${pool.size})`);
}
for (const h of wiring.held) install(record.get(h.pick), 'held_n124', record.get(h.pick).pick);

if (!check) writeFileSync(POOLS, JSON.stringify(plan, null, 1) + '\n');

if (process.argv.includes('--provenance')) {
  const FILES = [...new Set([provenanceFile(), path.join(ROOT, 'art/source/provenance.jsonl')].map(f => path.resolve(f)))];
  const keyOf = r => `${typeof r.prompt === 'string' ? 'gen' : 'review'}#${r.out}#${r.sha256}`;
  const held = FILES.map(f => new Set(readFileSync(f, 'utf8').split('\n').filter(Boolean).flatMap(l => { try { const r = JSON.parse(l); return r.route === 'hoi4_imagegen' ? [keyOf(r)] : []; } catch { return []; } })));
  const lines = FILES.map(() => []), at = '2026-11-22T16:00:00.000Z';
  const wired = new Set([...wiring.rulers, ...wiring.members].map(w => w.pick));
  for (const { pick, to, row } of installed) {
    const p = JSON.parse(readFileSync(path.join(ROOT, '.hoi4-imagegen/plans', `${row.imagegen.plan}.json`), 'utf8'));
    const role = wired.has(pick.id) ? 'wired' : 'installed, held for the joint apply (n124_wiring.json)';
    const gen = { id: `portraits_sun_elves.${pick.id}`, out: to, route: 'hoi4_imagegen', provider: 'chatgpt_login', model: 'gpt-6-luna', family: 'leader_portrait',
      candidate_id: row.imagegen.candidate, plan_id: row.imagegen.plan, prompt_sha256: p.prompt.sha256, providerRequestId: row.providerRequestId,
      references: p.request.references.map(r => r.path), prompt: p.prompt.text, sha256: row.sha256, kind: 'portrait',
      note: `Owner answer 124, candidate ${pick.num}: the accepted ${row.out} copied unchanged; ${role}. The game crop is the face crop step's box (n124_record.json).`, at };
    const review = { id: `portraits_sun_elves.${pick.id}`, out: to, route: 'hoi4_imagegen', sha256: row.sha256, accepted: true,
      reviewer: 'the ZIN lead, at full size with its 156x210 crop (accepted f6fe7fb13, 22 November 2026; owner answer 124)', kind: 'portrait', at };
    for (const rec of [gen, review]) for (const [i] of FILES.entries()) if (!held[i].has(keyOf(rec))) { held[i].add(keyOf(rec)); lines[i].push(JSON.stringify(rec)); }
  }
  if (!check) for (const [i, f] of FILES.entries()) if (lines[i].length) appendFileSync(f, lines[i].join('\n') + '\n');
  report.push(`provenance: ${lines.map((l, i) => `${l.length} lines to ${path.relative(ROOT, FILES[i])}`).join(', ')}`);
}
console.log(report.join('\n') || 'nothing to do');
