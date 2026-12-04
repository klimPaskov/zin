// Cuts each drawn first-ten candidate to the crop standard (docs/plans/people_looks/crop.py, run with the project's own venv),
// then pages the ten beside two rejected fall portraits read from git history (commit cbd53d4eb, since the working tree is being
// cleared for roster v2). Writes the page at 156x210 with each man's 65x67 card beneath.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../../../../..');
const CUT = path.join(HERE, 'cut');
const PY = path.join(ROOT, '.tools/portrait_crop/.venv/Scripts/python.exe');
const req = createRequire(path.join(ROOT, 'tools/content/package.json'));
const sharp = req('sharp');
mkdirSync(CUT, { recursive: true });

// 1. cut every result that has a candidate
const cuts = [];
for (const f of readdirSync(HERE).filter(n => /\.result-v\d+\.json$/.test(n)).sort((a, b) => Number(a.match(/v(\d+)/)[1]) - Number(b.match(/v(\d+)/)[1]))) {
  const t = readFileSync(path.join(HERE, f), 'utf8');
  const d = JSON.parse(t.slice(t.indexOf('{')));
  const id = f.replace(/\.result-v\d+\.json$/, '');
  const cand = (d.generation ? d.generation.candidates : d.candidates)[0].path; // a generation, or an image edit's own result
  const out = path.join(CUT, `${id}.crop.png`);
  execFileSync(PY, ['-B', path.join(ROOT, 'docs/plans/people_looks/crop.py'), path.join(ROOT, cand), out], { cwd: ROOT, stdio: ['ignore', 'ignore', 'pipe'] });
  const prev = cuts.findIndex(c => c.id === id);
  if (prev >= 0) cuts.splice(prev, 1); // the latest result per man (an edit replaces its source)
  cuts.push({ id, out, cand });
}
console.log('cut', cuts.length);

// 2. the page: the ten new crops, then two rejected portraits from git history
const rejected = [
  ['REJECTED ruler_draneras_behind (cbd53d4eb)', 'art/source/portraits/v5/aenor_fall/ruler_draneras_behind.png', 'cbd53d4eb'],
  ['REJECTED zin_dolard_derrin (cbd53d4eb)', 'art/source/portraits/v5/aenor_fall/zin_dolard_derrin.png', 'cbd53d4eb'],
];
const entries = [];
for (const c of cuts) entries.push({ label: c.id, buf: readFileSync(c.out) });
for (const [label, p, rev] of rejected) {
  const buf = execFileSync('git', ['-c', 'core.autocrlf=false', 'show', `${rev}:${p}`], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 });
  entries.push({ label, buf });
}
const W = 156, H = 210, SW = 65, SH = 67, PAD = 10, LAB = 30, COLS = 6;
const cellW = W + PAD, cellH = H + SH + LAB + PAD;
const rows = Math.ceil(entries.length / COLS);
const comps = [];
for (let i = 0; i < entries.length; i++) {
  const e = entries[i];
  const x = PAD + (i % COLS) * cellW, y = PAD + Math.floor(i / COLS) * cellH;
  const big = await sharp(e.buf).resize(W, H, { fit: 'cover', position: 'attention' }).png().toBuffer();
  const small = await sharp(e.buf).resize(SW, SH, { fit: 'cover', position: 'attention' }).png().toBuffer();
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const lab = Buffer.from(`<svg width="${W}" height="${LAB}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#222"/><text x="3" y="12" font-size="10" fill="#eee" font-family="Arial">${esc(e.label.slice(0, 40))}</text><text x="3" y="25" font-size="9" fill="#aaa" font-family="Arial">65x67 card at right</text></svg>`);
  comps.push({ input: big, left: x, top: y });
  comps.push({ input: lab, left: x, top: y + H });
  comps.push({ input: small, left: x, top: y + H + LAB });
}
const width = PAD + COLS * cellW, height = PAD + rows * cellH;
await sharp({ create: { width, height, channels: 3, background: '#111' } }).composite(comps).jpeg({ quality: 88 }).toFile(path.join(HERE, 'fall_first10_page.jpg'));
console.log('page', entries.length, 'entries', width, height);
