// Tests of the flag designs of the roster additions (tools/content/heraldry/additions_designs.mjs, wave W2).
//   node --test tools/content/heraldry/additions_designs.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { build, ADAPT, OUT } from './additions_designs.mjs';
import { ROOT } from './build_heraldry.mjs';
import { additionRowsOf } from '../lib/addition_rows.mjs';

const roster = JSON.parse(fs.readFileSync(`${ROOT}/tools/content/data/world/roster.json`, 'utf8'));
const additions = additionRowsOf(roster), { records, problems } = build(roster);

test('every roster addition has one design, in roster order, and the vocabulary scan is clean', () => {
  assert.equal(records.length, additions.length);
  assert.deepEqual(records.map((r) => r.tag), additions.map((a) => a.tag));
  assert.deepEqual(problems, []);
});

test('a design keeps the sign device unless a flag-only adaptation says why', () => {
  for (const r of records) {
    if (r.adapted) assert.ok(r.adapted.length > 3, r.tag);
    else assert.equal(`${r.device}.`, `${r.sign_device.replace(/\.$/, '')}.`, r.tag);
  }
  for (const tag of Object.keys(ADAPT)) assert.ok(records.some((r) => r.tag === tag), `adaptation for unknown tag ${tag}`);
});

test('no brief carries a cross, a star or lettering as a device, and every design names its hand and hem', () => {
  for (const r of records) {
    assert.match(r.brief, /no cross, no star/);
    assert.ok(r.hand && r.hem && r.style_text, r.tag);
    assert.doesNotMatch(r.device, /\b(cross|crosses|star|stars|crescent|letter|rune)\b/i, `${r.tag}: ${r.device}`);
  }
});

test('the written table matches the generator', () => {
  const written = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  assert.deepEqual(written.designs, records);
});

test('the banner file gives every design a ground colour, as the generator reads it from the flag previews', async () => {
  const { banners, OUT: BANNERS } = await import('./additions_banners.mjs');
  const written = JSON.parse(fs.readFileSync(BANNERS, 'utf8')).banners;
  assert.deepEqual(Object.keys(written), records.map((r) => r.tag));
  for (const hex of Object.values(written)) assert.match(hex, /^#[0-9a-f]{6}$/);
  assert.deepEqual(written, await banners());
});
