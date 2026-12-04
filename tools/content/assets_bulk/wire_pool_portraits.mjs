// Wires reviewed pool portrait redraws (the K233 ice-clan method the owner passed in answer 260, and the full-figure method of answer 266):
// each member of a record file takes its chosen candidate, copied to art/source/portraits/v5/<people>/<people>_<culture>_<sex>_<n>_<tag>.png,
// sliced to the leader frame by the record's 26:35 `crop` box (a full figure) or whole (a 1081 x 1455 bust), crop fit exact, with a generation line and an accepting review line in the
// provenance log. Members not in the record keep their picture.
//
//   node tools/content/assets_bulk/wire_pool_portraits.mjs <record.json> <pool key> <tag> "<reviewer>" [--dry]
//   e.g. docs/plans/assets_bulk/men_pools/chart_islanders.json chart_islanders.men.male k260 "owner (answer 260: the method); assets lead review"
import { readFileSync, writeFileSync, copyFileSync, appendFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const POOLS = path.join(ROOT, 'tools/content/data/world/portrait_pools.json');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
export const FRAME = [1081, 1455];

const [recFile, poolKey, tag, reviewer, flag] = process.argv.slice(2);
if (!recFile || !poolKey || !tag || !reviewer) { console.log('usage: wire_pool_portraits.mjs <record.json> <pool key> <tag> "<reviewer>" [--dry]'); process.exit(1); }
const rec = JSON.parse(readFileSync(path.resolve(ROOT, recFile), 'utf8'));
const pools = JSON.parse(readFileSync(POOLS, 'utf8'));
const pool = pools.pools.find(p => p.key === poolKey);
if (!pool) throw new Error(`no pool ${poolKey}`);
const [culture, people, sex] = poolKey.split('.');
const at = new Date().toISOString(), done = [];
// Every member is checked before anything is written, so a fault never leaves half a culture wired. A candidate within 1% of the
// frame's 26:35 (the provider returns 1080 x 1456 now and then) is sliced whole; a squeeze that small does not show.
const checked = [];
for (const r of rec.members) {
  const src = path.resolve(ROOT, r.source_png ?? r.chosen_png);
  if (!existsSync(src)) throw new Error(`member ${r.n}: missing ${src}`);
  const meta = await sharp(src).metadata();
  // A full-figure record (owner answer 266) carries its portrait crop; a bust record is sliced whole.
  const box = r.crop ? { x0: r.crop.x0, y0: r.crop.y0, x1: r.crop.x1, y1: r.crop.y1 } : { x0: 0, y0: 0, x1: meta.width, y1: meta.height };
  if (box.x0 < 0 || box.y0 < 0 || box.x1 > meta.width || box.y1 > meta.height) throw new Error(`member ${r.n}: crop leaves the ${meta.width}x${meta.height} picture`);
  if (Math.abs((box.x1 - box.x0) / (box.y1 - box.y0) / (FRAME[0] / FRAME[1]) - 1) > 0.01) throw new Error(`member ${r.n}: the portrait box ${box.x1 - box.x0}x${box.y1 - box.y0} is not the frame's 26:35`);
  const m = pool.members.find(x => x.n === r.n);
  if (!m) throw new Error(`member ${r.n} is not in ${poolKey}`);
  checked.push({ r, src, meta, m, box });
}
for (const { r, src, meta, m, box } of checked) {
  const out = `art/source/portraits/v5/${people}/${people}_${culture}_${sex}_${r.n}_${tag}.png`;
  done.push(`${r.n} ${out}`);
  if (flag === '--dry') continue;
  mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
  copyFileSync(src, path.join(ROOT, out));
  const h = sha(path.join(ROOT, out));
  Object.assign(m, { source: out, cell: null, crop: { ...box, fit: 'exact' }, origin: `${tag.toUpperCase()} redraw (${reviewer})` });
  const promptFile = r.prompt_file && path.resolve(ROOT, r.prompt_file);
  const prompt = promptFile && existsSync(promptFile) ? readFileSync(promptFile, 'utf8') : r.prompt;
  appendFileSync(PROV, JSON.stringify({ id: m.sprite, out, route: 'hoi4_imagegen', provider: 'chatgpt_login', model: 'gpt-6-luna', family: 'leader_portrait', candidate_id: r.candidate_id, plan_id: r.plan_id, idempotency_key: r.idempotency_key, references: [...(r.reference_files ?? []), r.style_anchor].filter(Boolean), reference_source_urls: r.reference_source_urls ?? [], prompt: String(prompt ?? '').slice(0, 6000), sha256: h, kind: 'portrait', note: `${poolKey} ${r.n}: ${r.role ?? ''}${r.age ? `, ${r.age}` : ''} (${tag}, one per request)`, at }) + '\n');
  appendFileSync(PROV, JSON.stringify({ id: m.sprite, out, route: 'hoi4_imagegen', sha256: h, accepted: true, reviewer, kind: 'portrait', at }) + '\n');
}
if (flag !== '--dry') writeFileSync(POOLS, JSON.stringify(pools, null, 1) + '\n');
console.log(done.join('\n'));
