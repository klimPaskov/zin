// Sprite art (modules/sprite_art.mjs): the texture rewrite, the acceptance gate and the size gate.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { Staged } from './lib/core.mjs';
import { applySpriteArt, rewriteSpriteTexture, artTexture, acceptedSizes, readRows } from './modules/sprite_art.mjs';

const sha256 = b => createHash('sha256').update(b).digest('hex');
const GFX = 'spriteTypes = {\n\tspriteType = {\n\t\tname = "GFX_zin_tech_dike_craft_medium"\n\t\ttexturefile = "gfx/interface/zin/unknown/technology.dds"\n\t}\n\tspriteType = {\n\t\tname = "GFX_zin_tech_dike_craft_medium_x"\n\t\ttexturefile = "gfx/interface/zin/unknown/technology.dds"\n\t}\n}\n';

async function fixture(w = 64, h = 64) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'sprite-art-'));
  const png = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 120, g: 90, b: 40, alpha: 0.5 } } }).png().toBuffer();
  mkdirSync(path.join(root, 'art/source/sprite_art/technology'), { recursive: true });
  const source = 'art/source/sprite_art/technology/zin_tech_dike_craft_medium.png';
  writeFileSync(path.join(root, source), png);
  const row = { sprite: 'GFX_zin_tech_dike_craft_medium', family: 'technology', status: 'accepted', source, sha256: sha256(png), approval: 'apr-test' };
  return { root, row, png };
}

test('the rewrite touches only the named sprite', () => {
  const r = rewriteSpriteTexture(GFX, 'GFX_zin_tech_dike_craft_medium', 'gfx/x.dds');
  assert.equal(r.hits, 1);
  assert.match(r.text, /"GFX_zin_tech_dike_craft_medium"\n\t\ttexturefile = "gfx\/x\.dds"/);
  assert.match(r.text, /"GFX_zin_tech_dike_craft_medium_x"\n\t\ttexturefile = "gfx\/interface\/zin\/unknown\/technology\.dds"/);
});

test('an accepted, reviewed picture is shipped and wired', async () => {
  const { root, row } = await fixture();
  const staged = new Staged();
  staged.text('interface/zin_technologies.gfx', GFX);
  const res = await applySpriteArt(staged, { rows: [row], provenance: [{ sha256: row.sha256, reviewer: 'agent', accepted: true, id: 'review-x' }], root });
  assert.equal(res.rewritten, 1);
  const out = artTexture('technology', row.sprite);
  assert.equal(out, 'gfx/interface/zin/art/technology/zin_tech_dike_craft_medium.dds');
  assert.equal(staged.files.get(out).subarray(0, 4).toString('latin1'), 'DDS ');
  assert.ok(staged.files.get('interface/zin_technologies.gfx').toString().includes(out));
  assert.ok(staged.files.has(row.source));
});

test('a picture without an accepting review line fails the build', async () => {
  const { root, row } = await fixture();
  const staged = new Staged();
  staged.text('interface/zin_technologies.gfx', GFX);
  await assert.rejects(applySpriteArt(staged, { rows: [row], provenance: [], root }), /no review line/);
});

test('a picture of another size fails the build', async () => {
  const { root, row } = await fixture(60, 68);
  const staged = new Staged();
  staged.text('interface/zin_technologies.gfx', GFX);
  await assert.rejects(applySpriteArt(staged, { rows: [row], provenance: [{ sha256: row.sha256, reviewer: 'agent', accepted: true }], root }), /expected one of/);
});

test('an undeclared sprite fails the build', async () => {
  const { root, row } = await fixture();
  await assert.rejects(applySpriteArt(new Staged(), { rows: [row], provenance: [{ sha256: row.sha256, reviewer: 'agent', accepted: true }], root }), /declared 0 times/);
});

test('every row of the tracked table names a family with accepted sizes', () => {
  for (const r of readRows()) assert.ok(acceptedSizes(r.family), `${r.sprite}: ${r.family}`);
  assert.deepEqual(acceptedSizes('technology')[0], [64, 64]);
});

test('a strip family (the agency logo, two frames) is accepted as the whole strip and its sprite gains noOfFrames', async () => {
  const { profileFrames } = await import('./modules/sprite_art.mjs');
  assert.equal(profileFrames('agency_logo'), 2);
  assert.equal(profileFrames('technology'), 1);
  const gfx = 'spriteTypes = {\n\tspriteType = {\n\t\tname = "GFX_zin_agency_logo_x"\n\t\ttexturefile = "gfx/old.dds"\n\t}\n\tspriteType = {\n\t\tname = "GFX_other"\n\t\ttexturefile = "gfx/o.dds"\n\t}\n}\n';
  const r = rewriteSpriteTexture(gfx, 'GFX_zin_agency_logo_x', 'gfx/new.dds', 2);
  assert.equal(r.hits, 1);
  assert.match(r.text, /name = "GFX_zin_agency_logo_x"\n\t\ttexturefile = "gfx\/new.dds"\n\t\tnoOfFrames = 2\n\t\}/);
  assert.doesNotMatch(r.text.split('GFX_other')[1], /noOfFrames/);
  const again = rewriteSpriteTexture(r.text, 'GFX_zin_agency_logo_x', 'gfx/new.dds', 2);
  assert.equal((again.text.match(/noOfFrames/g) ?? []).length, 1);
});
