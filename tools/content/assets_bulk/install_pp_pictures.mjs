// The People's Ways panel pictures (owner answer 305; passed in answers 331 to 346): installs each passed picture's cut, at its panel size,
// as the art source art/source/pp_pictures/picture_<people>.png with a generation line (its prompt) and an acceptance line, and lists it in
// tools/content/data/pp_pictures.json with the sprite and the DDS path the panel wiring uses (GFX_zin_pp_picture_<people>,
// gfx/interface/zin_pp/picture_<people>.dds). The panel module ships them; this tool only installs the sources.
//
//   node tools/content/assets_bulk/install_pp_pictures.mjs <record.json> <people>,<people>... "<reviewer>" [--dry]
import { readFileSync, writeFileSync, appendFileSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const PROV = path.join(ROOT, 'art/source/provenance.jsonl');
const TABLE = path.join(ROOT, 'tools/content/data/pp_pictures.json');
const [recFile, list, reviewer] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const dry = process.argv.includes('--dry');
if (!recFile || !list || !reviewer) { console.log('usage: install_pp_pictures.mjs <record.json> <people>,... "<reviewer>" [--dry]'); process.exit(1); }
const sha = f => createHash('sha256').update(readFileSync(f)).digest('hex');
const rec = JSON.parse(readFileSync(path.resolve(ROOT, recFile), 'utf8'));
const rows = Array.isArray(rec) ? rec : Object.values(rec);
const table = existsSync(TABLE) ? JSON.parse(readFileSync(TABLE, 'utf8')) : { about: "People's Ways panel pictures (answer 305): each people's scene at its panel size. Written by tools/content/assets_bulk/install_pp_pictures.mjs; the panel module (modules/peoples_panel.mjs) ships each source as its DDS under its sprite.", pictures: [] };
const at = new Date().toISOString(), done = [];
for (const people of list.split(',')) {
  const r = rows.find(x => x.tag === people);
  if (!r) throw new Error(`${people}: not in ${recFile}`);
  const cut = path.join(ROOT, r.cut_path);
  const meta = await sharp(cut).metadata();
  if (meta.width !== r.panel_size[0] || meta.height !== r.panel_size[1]) throw new Error(`${people}: cut is ${meta.width}x${meta.height}, panel is ${r.panel_size.join('x')}`);
  if (typeof r.prompt !== 'string' || !r.prompt) throw new Error(`${people}: no prompt in the record`);
  const out = `art/source/pp_pictures/picture_${people}.png`;
  done.push(`${people} -> ${out}`);
  if (dry) continue;
  mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
  copyFileSync(cut, path.join(ROOT, out));
  const s = sha(path.join(ROOT, out));
  const refs = (r.reference_files ?? r.anchors ?? []).map(x => (typeof x === 'string' ? x : x.path)).filter(Boolean);
  appendFileSync(PROV, JSON.stringify({ id: `pp_pictures.${people}.generation`, out, sha256: s, model: 'gpt-6-luna', provider: 'chatgpt_login', candidate_id: r.candidate_id ?? null, plan: r.plan_id ?? null, idempotencyKey: r.idempotency_key ?? null, prompt: r.prompt, references: refs, from: r.candidate_path, cut: r.cut_box_px ?? null, kind: 'generation-of-cut', note: `the People's Ways panel picture of ${r.people}, cut from its candidate to the panel's ${r.panel_size.join(' x ')}`, at }) + '\n');
  appendFileSync(PROV, JSON.stringify({ id: `review-pp_pictures.${people}`, out, sha256: s, accepted: true, reviewer, kind: 'pp-picture', at }) + '\n');
  table.pictures = table.pictures.filter(p => p.people !== people);
  table.pictures.push({ people, name: r.people, size: r.panel_size, source: out, sha256: s, sprite: `GFX_zin_pp_picture_${people}`, file: `gfx/interface/zin_pp/picture_${people}.dds` });
}
if (!dry) { table.pictures.sort((a, b) => a.people.localeCompare(b.people, 'en')); writeFileSync(TABLE, JSON.stringify(table, null, 1) + '\n'); }
console.log(done.join('\n'));
