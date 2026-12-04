// Tests of the engine-default portraits (lib/ui_portraits.mjs, data/ui/portrait_defaults.json): the tracked entries, the planned rows in
// data/ui/reskin.json, the crop window, the validation of a portrait row, the check that no unknown-portrait slot is a cloth plate, and the
// build of a portrait texture from reviewed art.
//   node --test tools/content/ui_portraits.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { loadPortraits, portraitEntry, portraitProblems, portraitWindow, fitPortrait, PORTRAIT_FIT, PORTRAIT_DIR } from './lib/ui_portraits.mjs';
import { makeImg } from './lib/fit.mjs';
import { decodeRgba } from './lib/image_codec.mjs';
import { Staged } from './lib/core.mjs';
import { loadInventory } from './modules/ui_inventory.mjs';
import { loadReskin, loadSheets, validateReskin, buildReskin, UNKNOWN_PORTRAIT } from './modules/ui_reskin.mjs';
import { ZIN } from './lib/paths.mjs';

const sha256 = b => createHash('sha256').update(b).digest('hex');
const portraits = loadPortraits(), inventory = loadInventory(), reskin = loadReskin();
const rowOf = new Map(reskin.rows.map(r => [r.name, r]));

test('every portrait entry resolves to tracked art with the recorded sha256 and an accepted review line', () => {
  const prov = readFileSync(path.join(ZIN, 'art/source/provenance.jsonl'), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  for (const [texture, e] of Object.entries(portraits.textures)) {
    assert.deepEqual(portraitProblems(e), [], texture);
    const file = path.join(ZIN, e.art);
    assert.ok(existsSync(file), `${e.art} is tracked`);
    const sha = sha256(readFileSync(file));
    assert.equal(sha, e.sha256, `${e.art} bytes`);
    assert.ok(prov.some(l => l.sha256 === sha && l.accepted === true), `${e.art} has an accepted review line`);
  }
});

test('every unknown-portrait slot is a ZIN portrait or listed as pending; none is a cloth plate', () => {
  const slots = inventory.sprites.filter(s => s.texture && UNKNOWN_PORTRAIT.test(s.texture));
  assert.ok(slots.length >= 7, 'the unknown leader, marshal and operative sprites are found');
  for (const s of slots) {
    const row = rowOf.get(s.name), pending = portraits.pending?.[s.texture];
    if (pending) { assert.ok(pending.length > 20, `${s.texture} gives a reason`); continue; }
    assert.equal(row.fit, PORTRAIT_FIT, `${s.name} (${s.texture}) is a portrait`);
    assert.ok(portraitEntry(portraits, s.texture), `${s.texture} has an entry`);
  }
  for (const texture of Object.keys(portraits.pending ?? {})) assert.ok(!portraits.textures[texture], `${texture} is either pending or drawn`);
});

test('a stand-in portrait is named as a swap: drawn now, with the reason and the portrait that replaces it', () => {
  for (const [texture, why] of Object.entries(portraits.swaps ?? {})) {
    assert.ok(portraits.textures[texture], `${texture} is drawn while it waits for its own portrait`);
    assert.ok(why.length > 40 && /replaces it/.test(why), `${texture} says what replaces it`);
  }
  // Today: the faceless figure stands in for the cowled operative (K136).
  assert.ok(portraits.swaps?.['gfx/leaders/operative_unknown.dds'], 'the operative swap is recorded by name');
  assert.match(portraits.textures['gfx/leaders/operative_unknown.dds'].art, /unknown_faceless/);
});

test('the crop window is the whole picture when the aspects match, and a zoom stays inside the picture around its focus', () => {
  assert.deepEqual(portraitWindow(1081, 1455, 156, 210), { left: 0, top: 0, width: 1081, height: 1455 });
  const marshal = portraitWindow(1081, 1455, 155, 212);
  assert.equal(marshal.height, 1455); assert.ok(marshal.width < 1081 && Math.abs(marshal.width / marshal.height - 155 / 212) < 0.002);
  const tight = portraitWindow(1000, 1000, 100, 100, { focus: [0.5, 0.3], zoom: 2 });
  assert.deepEqual(tight, { left: 250, top: 50, width: 500, height: 500 });
  const edge = portraitWindow(1000, 1000, 100, 100, { focus: [0, 0], zoom: 2 });
  assert.deepEqual([edge.left, edge.top], [0, 0]);
});

test('fitPortrait fills the slot and makes every pixel opaque', async () => {
  const img = makeImg(40, 54, Buffer.alloc(40 * 54 * 4, 90));
  const { img: out, ops } = await fitPortrait(img, { width: 20, height: 27 });
  assert.deepEqual([out.w, out.h], [20, 27]);
  for (let k = 3; k < out.data.length; k += 4) assert.equal(out.data[k], 255);
  assert.match(ops[0], /^portrait cover crop 40x54 at 0,0$/);
});

// A one-sprite synthetic inventory and table.
const synth = (texture = 'gfx/leaders/test_unknown.dds', row = {}) => {
  const inv = { sprites: [{ name: 'GFX_test_unknown', kind: 'sprite', texture, ext: 'dds', width: 20, height: 27, frames: 1, luminance: 'dark', alpha: 'opaque' }] };
  const table = { format: 1, textures: { [texture]: { art: `${PORTRAIT_DIR}v5/unknown/test.png`, sha256: 'a'.repeat(64) } } };
  return { inv, table, reskin: { format: 1, header: { reasons: {} }, rows: [{ name: 'GFX_test_unknown', disposition: 'R', family: 'politics_diplomacy', fit: PORTRAIT_FIT, alpha: 'opaque', luma: 'free', ...row }] } };
};

test('validateReskin accepts a portrait row and refuses a cloth plate on an unknown-portrait slot unless it is pending', () => {
  const ok = synth();
  assert.deepEqual(validateReskin({ inventory: ok.inv, reskin: ok.reskin, sheets: new Map(), portraits: ok.table }), []);
  const sheeted = synth(undefined, { sheet: 'ui-chrome-banner-hall', cells: ['section'] });
  assert.ok(validateReskin({ inventory: sheeted.inv, reskin: sheeted.reskin, sheets: new Map(), portraits: sheeted.table }).some(p => p.code === 'row.portrait'));
  const outside = synth(); outside.table.textures['gfx/leaders/test_unknown.dds'].art = 'art/source/ui/reskin/x.png';
  assert.ok(validateReskin({ inventory: outside.inv, reskin: outside.reskin, sheets: new Map(), portraits: outside.table }).some(p => /lies outside/.test(p.message)));
  // The real cloth plate: frame_tile of the banner-hall section on the unknown leader.
  const sheets = loadSheets(), plate = { fit: 'frame_tile', sheet: 'ui-chrome-banner-hall', cells: ['section'] };
  const cloth = synth(undefined, plate);
  assert.ok(validateReskin({ inventory: cloth.inv, reskin: cloth.reskin, sheets, portraits: { format: 1, textures: {} } }).some(p => p.code === 'row.unknown_portrait'));
  const pending = synth(undefined, plate);
  assert.ok(!validateReskin({ inventory: pending.inv, reskin: pending.reskin, sheets, portraits: { format: 1, textures: {}, pending: { 'gfx/leaders/test_unknown.dds': 'waiting for its accepted portrait from the portraits lane' } } }).some(p => p.code === 'row.unknown_portrait'));
  // Any other texture may still be a plate.
  const other = synth('gfx/interface/test_plate.dds', plate);
  assert.ok(!validateReskin({ inventory: other.inv, reskin: other.reskin, sheets, portraits: { format: 1, textures: {} } }).some(p => p.code === 'row.unknown_portrait'));
});

test('buildReskin writes a portrait at the vanilla size from reviewed art and stages its source', async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'zin-portrait-'));
  try {
    const rel = `${PORTRAIT_DIR}v5/unknown/test.png`;
    const bytes = await sharp({ create: { width: 40, height: 54, channels: 3, background: { r: 60, g: 50, b: 40 } } }).png().toBuffer();
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    writeFileSync(path.join(root, rel), bytes);
    const { inv, table, reskin: rs } = synth();
    table.textures['gfx/leaders/test_unknown.dds'].sha256 = sha256(bytes);
    const reviewed = [{ id: 'GFX_test_unknown', out: rel, sha256: sha256(bytes), accepted: true, reviewer: 'lead' }];
    const staged = new Staged();
    const r = await buildReskin(staged, { inventory: inv, reskin: rs, sheets: new Map(), provenance: reviewed, portraits: table, artRoot: root });
    assert.equal(r.counts.built, 1, JSON.stringify(r.pending));
    const out = await decodeRgba(staged.files.get('gfx/leaders/test_unknown.dds'), 'dds');
    assert.deepEqual([out.width, out.height], [20, 27]);
    assert.equal(out.data[3], 255);
    assert.ok(staged.files.get(rel).equals(bytes), 'the source is staged');
    const line = JSON.parse(staged.files.get('art/source/reskin_manifest.json')).files[0];
    assert.equal(line.source, rel); assert.equal(line.sourceSha256, sha256(bytes));
    assert.ok(line.ops.includes('alpha opaque') && !line.ops.some(o => /^repeat [xy]/.test(o)), 'a portrait, not a stretched plate');
    // Unreviewed bytes stay pending.
    const none = await buildReskin(new Staged(), { inventory: inv, reskin: rs, sheets: new Map(), provenance: [], portraits: table, artRoot: root });
    assert.equal(none.counts.built, 0);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
