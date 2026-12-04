// The emblems of the forms of rule (modules/form_emblems.mjs): every one of the eight forms has its sprite on a texture that exists,
// the four reskin emblems are the reskin's own cells, the four drawn here come only from accepted sources, a source not drawn yet is
// declared pending (in the gfx file and the manifest, never silent), and a source without an accepting review stops the build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { Staged } from './lib/core.mjs';
import { ddsInfo } from './lib/dds_info.mjs';
import { FORM_KEYS, formIcon } from './modules/ideologies.mjs';
import { buildFormEmblems, RESKIN_EMBLEM, DRAWN_FORMS, SIZE, GFX_FILE, MANIFEST, emblemTexture, sourceOf } from './modules/form_emblems.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..');
const sha = b => createHash('sha256').update(b).digest('hex');

// Stand-in sources in a scratch folder (each its own colour, so each has its own hash), each with an accepting review line, so the build step is tested apart from the drawn art.
async function fakeSources({ accept = DRAWN_FORMS, skip = [] } = {}) {
  const dir = mkdtempSync(path.join(tmpdir(), 'zin-form-emblems-')), provenance = [];
  for (const k of DRAWN_FORMS) {
    if (skip.includes(k)) continue;
    const bytes = await sharp({ create: { width: SIZE[0] * 4, height: SIZE[1] * 4, channels: 4, background: { r: 100 + 20 * DRAWN_FORMS.indexOf(k), g: 90, b: 40, alpha: 1 } } }).png().toBuffer();
    writeFileSync(path.join(dir, `${k}.png`), bytes);
    if (accept.includes(k)) provenance.push({ id: `test-${k}`, sha256: sha(bytes), reviewer: 'test', accepted: true });
  }
  return { file: rel => path.join(dir, path.basename(rel)), provenance };
}

test('all eight forms have an emblem sprite, the drawn four at the base game size', async () => {
  const staged = new Staged();
  const r = await buildFormEmblems(staged, await fakeSources());
  assert.equal(r.forms, 8);
  assert.deepEqual([...r.reskin, ...r.drawn].sort(), [...FORM_KEYS].sort());
  assert.deepEqual(r.pending, []);
  const gfx = staged.files.get(GFX_FILE).toString();
  for (const k of FORM_KEYS) assert.match(gfx, new RegExp(`name = "${formIcon(k)}"\\s*texturefile = "${emblemTexture(k)}"`), k);
  for (const k of DRAWN_FORMS) {
    const info = ddsInfo(staged.files.get(emblemTexture(k)));
    assert.deepEqual([info.width, info.height], SIZE, k);
  }
  assert.equal(JSON.parse(staged.files.get(MANIFEST).toString()).files.length, DRAWN_FORMS.length);
});

test('the reskin four are the reskin sheet cells and their textures are in the mod', () => {
  const rows = readFileSync(path.join(HERE, 'data/ui/reskin.json'), 'utf8').split('\n').filter(l => l.startsWith('{"name"')).map(l => JSON.parse(l.replace(/,$/, '')));
  for (const [k, file] of Object.entries(RESKIN_EMBLEM)) {
    assert(rows.some(r => r.name === `GFX_ideology_${file}` && r.sheet === 'icons-ideologies'), `${k}: no reskin row for ${file}`);
    assert(existsSync(path.join(ROOT, emblemTexture(k))), `${emblemTexture(k)} is not in the mod`);
  }
});

test('a source not drawn yet is declared pending; an unaccepted one stops the build', async () => {
  const staged = new Staged(), r = await buildFormEmblems(staged, await fakeSources({ skip: ['grave'] }));
  assert.deepEqual(r.pending, ['grave']);
  const gfx = staged.files.get(GFX_FILE).toString();
  assert.match(gfx, /# Pending art .*: grave\./);
  assert.doesNotMatch(gfx, /name = "GFX_ideology_grave_group"/);
  assert.deepEqual(JSON.parse(staged.files.get(MANIFEST).toString()).pending.map(p => p.form), ['grave']);
  await assert.rejects(buildFormEmblems(new Staged(), await fakeSources({ accept: DRAWN_FORMS.filter(k => k !== 'council') })), /ui\/forms\/council\.png \(no review line\)/);
});

test('the repository: each drawn emblem source is accepted, the rest are declared pending', async () => {
  const r = await buildFormEmblems(new Staged());
  assert.deepEqual([...r.drawn, ...r.pending].sort(), [...DRAWN_FORMS].sort());
  for (const k of r.pending) assert(!existsSync(path.join(ROOT, 'art/source', sourceOf(k))), k);
});
