// Tests the approved ZIN interface pictograms (owner decision K82): data/ui/pictograms.json against the tracked art and the vanilla
// inventory, the planned rows in data/ui/reskin.json, the frame fit of lib/ui_pictograms.mjs, the validation of a pictogram row and the
// writer in modules/ui_reskin.mjs on a synthetic texture.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { loadPictograms, pictogramEntry, pictogramProblems, pictogramFiles, fitPictogram, PICTOGRAM_FIT, PICTOGRAM_DIR, SIGN_PX } from './lib/ui_pictograms.mjs';
import { makeImg } from './lib/fit.mjs';
import { decodeRgba } from './lib/image_codec.mjs';
import { Staged } from './lib/core.mjs';
import { loadInventory } from './modules/ui_inventory.mjs';
import { loadReskin, validateReskin, buildReskin } from './modules/ui_reskin.mjs';
import { ZIN } from './lib/paths.mjs';
import { cutEqual, cutCells } from './pictogram_sheets.mjs';
import { KIT_TEXTURES } from './lib/ui_plan.mjs';

const sha256 = b => createHash('sha256').update(b).digest('hex');
const pictograms = loadPictograms(), inventory = loadInventory(), reskin = loadReskin();
const rowsByName = new Map(reskin.rows.map(r => [r.name, r]));
const spritesOf = texture => inventory.sprites.filter(s => s.texture && s.texture.toLowerCase() === texture.toLowerCase());
const framesOf = sprites => Math.max(...sprites.map(s => (s.frames > 1 && s.width % s.frames === 0 ? s.frames : 1)));

test('every pictogram entry resolves to tracked art with the recorded sha256', () => {
  const entries = Object.entries(pictograms.textures);
  assert.ok(entries.length > 0);
  for (const [texture, e] of entries) {
    for (const rel of pictogramFiles(e)) {
      assert.ok(rel.startsWith(PICTOGRAM_DIR), `${texture}: ${rel} lies outside ${PICTOGRAM_DIR}`);
      assert.ok(!rel.includes('docs/assets/'), `${texture}: a runtime source may not point into docs/assets/`);
      const file = path.join(ZIN, rel);
      assert.ok(existsSync(file), `${texture}: ${rel} is missing`);
      assert.equal(sha256(readFileSync(file)), e.art[rel], `${texture}: ${rel} does not have the recorded sha256`);
    }
    assert.deepEqual(Object.keys(e.art).sort(), pictogramFiles(e).sort(), `${texture}: art lists other files than frames`);
  }
});

test('every pictogram texture exists in the vanilla inventory with the recorded size and frames', () => {
  for (const [texture, e] of Object.entries(pictograms.textures)) {
    const sprites = spritesOf(texture);
    assert.ok(sprites.length, `${texture} is not in the inventory`);
    const s = sprites[0];
    // an entry that lists one art file for each of the inventory's frames takes that count even when the width does not divide by it
    // (the decision timer strip, 106 px in 4 frames: frames of 26 px); others take the whole-frame count
    const raw = Math.max(...sprites.map(x => (x.frames > 1 ? x.frames : 1))), frames = e.frameCount > 1 && e.frameCount === raw ? raw : framesOf(sprites);
    assert.deepEqual(pictogramProblems(e, { width: s.width, height: s.height, frames }), [], texture);
    assert.deepEqual(e.frameSize, [Math.floor(s.width / frames), s.height], `${texture}: frameSize`);
  }
});

test('every sprite of a pictogram texture is planned with the pictogram fit, never a socket', () => {
  let rows = 0;
  // a texture the kit writes (the picture-button plate under the fleets' missions and the battle plan's orders, the lead, 17 November 2026)
  // lays the same approved pictogram on the kit's plate: the kit's entry names the art of its first frame; or it lays the kit's own gold
  // glyphs on the plate in its place (the air and fleet toolbars and the land and sea sheet, accepted by the lead on 17 and 18 November
  // 2026: a kit glyph sheet of art/source/ui/kit)
  const kit = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8'));
  for (const texture of Object.keys(pictograms.textures).filter(t => KIT_TEXTURES.has(t.toLowerCase()))) {
    const e = kit.engine.find(x => x.texture.toLowerCase() === texture.toLowerCase()), art = [].concat(pictograms.textures[texture].frames[0]).at(-1);
    const KIT_GLYPHS = /^ui\/kit\/kit_[a-z_]+_glyphs(_[a-z])?\.png$/;
    if (KIT_GLYPHS.test(e.glyphs?.file ?? '')) continue;
    // the same, written as a layer of each frame (the fleets' theatre priority toggle: a kit_marks_glyphs cell laid at its own place)
    if (e.frames.every(f => f.some(l => KIT_GLYPHS.test(l.image ?? '')))) continue;
    assert.ok(e.frames.every(f => f.some(l => `art/source/${l.image}` === art)), `${texture}: the kit lays ${art} in every frame`);
  }
  for (const texture of Object.keys(pictograms.textures).filter(t => !KIT_TEXTURES.has(t.toLowerCase()))) {
    for (const s of spritesOf(texture)) {
      const r = rowsByName.get(s.name);
      assert.ok(r, `${s.name} has no row`);
      assert.equal(r.disposition, 'R', `${s.name}: ${r.disposition}`);
      assert.equal(r.fit, PICTOGRAM_FIT, `${s.name} (${texture}) is planned with fit ${r.fit}`);
      assert.equal(r.alpha, 'cell');
      assert.equal(r.luma, 'free');
      assert.equal(r.sheet, undefined, `${s.name} names a sheet`);
      assert.ok(![].concat(r.sheet ?? []).includes('ui-sockets'), `${s.name} is drawn from ui-sockets`);
      rows++;
    }
  }
  assert.ok(rows >= Object.keys(pictograms.textures).length);
});

test('no pictogram texture is drawn from ui-sockets and only listed textures use the pictogram fit', () => {
  const listed = new Set(Object.keys(pictograms.textures).map(t => t.toLowerCase()));
  const byName = new Map(inventory.sprites.map(s => [s.name, s]));
  for (const r of reskin.rows) {
    const t = byName.get(r.name)?.texture?.toLowerCase();
    if (r.fit === PICTOGRAM_FIT) assert.ok(listed.has(t), `${r.name} uses the pictogram fit but ${t} is not in pictograms.json`);
    if (listed.has(t)) assert.ok(![].concat(r.sheet ?? []).includes('ui-sockets'), `${r.name} (${t}) is drawn from ui-sockets`);
  }
});

test('pending pictogram textures are not wired', () => {
  for (const p of pictograms.pending ?? []) {
    assert.equal(pictogramEntry(pictograms, p.texture), undefined, `${p.texture} is both pending and wired`);
    assert.ok(typeof p.why === 'string' && p.why.length > 20, `${p.texture} needs a reason`);
    for (const s of spritesOf(p.texture)) assert.notEqual(rowsByName.get(s.name)?.fit, PICTOGRAM_FIT, `${s.name} is pending but planned as a pictogram`);
  }
});

// A solid test image: w x h, colour per pixel from (x, y), alpha a.
const testImg = (w, h, a = 255) => { const img = makeImg(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; img.data[i] = x * 7 % 256; img.data[i + 1] = y * 11 % 256; img.data[i + 2] = 90; img.data[i + 3] = a; } return img; };

test('fitPictogram keeps art of the frame size byte for byte', async () => {
  const art = testImg(12, 9, 200), r = await fitPictogram([art], { width: 12, height: 9, frames: 1 });
  assert.ok(r.img.data.equals(art.data));
  assert.ok(r.ops.includes('scale 1'));
});

test('fitPictogram places frames of a width the frames do not divide inside the engine\'s slices (the decision timer strip, 106 px in 4)', async () => {
  const r = await fitPictogram([0, 1, 2, 3].map(() => testImg(26, 28)), { width: 106, height: 28, frames: 4 });
  assert.equal(r.img.w, 106);
  const opaqueCol = x => { for (let y = 0; y < 28; y++) if (r.img.data[(y * 106 + x) * 4 + 3]) return true; return false; };
  // the engine reads frame i from texels 26.5 * i to 26.5 * (i + 1): each 26 px frame lies inside its own slice, and the columns on the
  // slice edges that no whole frame owns stay clear
  for (let i = 0; i < 4; i++) for (let x = Math.ceil(26.5 * i); x < Math.ceil(26.5 * i) + 26; x++) {
    assert.ok(x >= 26.5 * i && x + 1 <= 26.5 * (i + 1) + 0.5, `frame ${i + 1} column ${x} lies in its slice`);
    assert.ok(opaqueCol(x), `frame ${i + 1} column ${x} is drawn`);
  }
  assert.ok(!opaqueCol(26) && !opaqueCol(79), 'the slice-edge columns stay clear');
  assert.ok(r.ops.some(o => o.includes('frames of 26.5 texels')));
  // the decision timer strip is a 4-frame pictogram and passes the table checks
  const entry = pictogramEntry(loadPictograms(), 'gfx/interface/decisionview/decision_timer_icon_strip.dds');
  assert.deepEqual(pictogramProblems(entry, { width: 106, height: 28, frames: 4 }), []);
});

test('fitPictogram fits larger art inside the frame, centred, with transparent padding', async () => {
  const r = await fitPictogram([testImg(40, 20)], { width: 20, height: 20, frames: 1 });
  assert.equal(r.img.w, 20); assert.equal(r.img.h, 20);
  const alphaAt = (x, y) => r.img.data[(y * 20 + x) * 4 + 3];
  assert.equal(alphaAt(10, 0), 0, 'top padding is transparent');
  assert.equal(alphaAt(10, 19), 0, 'bottom padding is transparent');
  assert.ok(alphaAt(10, 10) > 250, 'the art fills the middle');
  assert.ok(r.ops.includes('scale 0.5'));
});

test('fitPictogram centres art drawn off-centre on its canvas', async () => {
  const art = makeImg(10, 10); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) art.data[(y * 10 + x) * 4 + 3] = 255;   // a 4x4 subject in the top-left corner
  const r = await fitPictogram([art], { width: 10, height: 10, frames: 1 });
  const alphaAt = (x, y) => r.img.data[(y * 10 + x) * 4 + 3];
  assert.equal(alphaAt(0, 0), 0);
  assert.equal(alphaAt(3, 3), 255); assert.equal(alphaAt(6, 6), 255); assert.equal(alphaAt(7, 7), 0);
});

test('fitPictogram never enlarges small art and places one art per frame', async () => {
  const a = testImg(4, 4), b = testImg(6, 6, 128);
  const r = await fitPictogram([a, b], { width: 20, height: 10, frames: 2 });
  const px = (x, y) => r.img.data.subarray((y * 20 + x) * 4, (y * 20 + x) * 4 + 4);
  assert.equal(px(0, 0)[3], 0);
  assert.equal(px(3, 3)[3], 255);                 // frame 1: 4x4 at (3, 3)
  assert.equal(px(12, 2)[3], 128);                // frame 2: 6x6 at (12, 2)
  assert.equal(px(18, 2)[3], 0);
  assert.ok(r.ops.includes('scale 1'));
  await assert.rejects(fitPictogram([a], { width: 20, height: 10, frames: 2 }));
});

test('a layered frame stretches its plate over the frame and lays the same pictogram inside the rim', async () => {
  const plate = testImg(8, 8, 255), pic = makeImg(4, 4);
  for (let i = 0; i < 16; i++) { pic.data[i * 4] = 250; pic.data[i * 4 + 3] = 255; }
  const r = await fitPictogram([pic, [plate, pic]], { width: 40, height: 20, frames: 2 });
  const px = (x, y) => r.img.data.subarray((y * 40 + x) * 4, (y * 40 + x) * 4 + 4);
  assert.equal(px(0, 0)[3], 0, 'the bare frame has no plate');
  assert.equal(px(20, 0)[3], 255, 'the plate fills the layered frame to its corner');
  assert.equal(px(39, 19)[3], 255);
  assert.equal(px(30, 10)[0], 250, 'the pictogram lies over the plate in the middle');
  assert.ok(r.ops.includes('plate'));
  assert.deepEqual(pictogramProblems({ size: [40, 20], frameCount: 2, frames: ['art/source/ui/pictograms/a.png', ['art/source/ui/pictograms/p.png', 'art/source/ui/pictograms/a.png']], art: { 'art/source/ui/pictograms/a.png': 'a'.repeat(64), 'art/source/ui/pictograms/p.png': 'b'.repeat(64) } }, { width: 40, height: 20, frames: 2 }), []);
  assert.ok(pictogramProblems({ size: [40, 20], frameCount: 2, frames: ['art/source/ui/pictograms/a.png', ['art/source/ui/pictograms/a.png']], art: { 'art/source/ui/pictograms/a.png': 'a'.repeat(64) } }, { width: 40, height: 20, frames: 2 }).some(p => p.includes('[plate, pictogram]')));
});

test('a signed frame fits the object left of the sign and lays the sign in its own corner square', async () => {
  const obj = makeImg(40, 40), sign = makeImg(20, 20);
  for (let i = 0; i < 1600; i++) { obj.data[i * 4] = 200; obj.data[i * 4 + 3] = 255; }
  for (let i = 0; i < 400; i++) { sign.data[i * 4 + 1] = 210; sign.data[i * 4 + 3] = 255; }
  const r = await fitPictogram([{ art: obj, sign }], { width: 30, height: 20, frames: 1 });
  const px = (x, y) => r.img.data.subarray((y * 30 + x) * 4, (y * 30 + x) * 4 + 4);
  assert.equal(px(30 - SIGN_PX, 0)[1], 210, 'the sign fills its corner square');
  assert.equal(px(29, SIGN_PX - 1)[1], 210);
  assert.equal(px(29, SIGN_PX)[3], 0, 'below the sign the corner stays clear');
  assert.equal(px(0, 0)[0], 200, 'the object fills the frame left of the sign');
  assert.equal(px(30 - SIGN_PX - 1, 19)[0], 200);
  assert.ok(r.ops.includes(`sign ${SIGN_PX}x${SIGN_PX}`));
  const art = { 'art/source/ui/pictograms/o.png': 'a'.repeat(64), 'art/source/ui/pictograms/s.png': 'b'.repeat(64) };
  const signed = { art: 'art/source/ui/pictograms/o.png', sign: 'art/source/ui/pictograms/s.png' };
  assert.deepEqual(pictogramProblems({ size: [30, 20], frameCount: 1, frames: [signed], art }, { width: 30, height: 20, frames: 1 }), []);
  assert.deepEqual(pictogramFiles({ frames: [signed] }), [signed.art, signed.sign]);
  assert.ok(pictogramProblems({ size: [30, 20], frameCount: 1, frames: [{ art: signed.art }], art }, { width: 30, height: 20, frames: 1 }).some(p => p.includes('{ art, sign }')));
});

// A one-sprite synthetic inventory and table.
const synth = (frames, entryFrames, extra = {}) => {
  const inv = { sprites: [{ name: 'GFX_test_mark', kind: 'sprite', texture: 'gfx/interface/test_mark.dds', ext: 'dds', width: 10 * frames, height: 8, frames, luminance: 'dark', alpha: 'shaped' }] };
  const table = { format: 1, textures: { 'gfx/interface/test_mark.dds': { size: [10 * frames, 8], frameCount: frames, frameSize: [10, 8], frames: entryFrames, art: Object.fromEntries(entryFrames.map(f => [f, 'a'.repeat(64)])), ...extra } } };
  return { inv, table, reskin: { format: 1, header: { reasons: {} }, rows: [{ name: 'GFX_test_mark', disposition: 'R', family: 'military', fit: PICTOGRAM_FIT, alpha: 'cell', luma: 'free' }] } };
};

test('validateReskin accepts a matching pictogram row and refuses mismatches', () => {
  const ok = synth(1, [`${PICTOGRAM_DIR}test_mark.png`]);
  assert.deepEqual(validateReskin({ inventory: ok.inv, reskin: ok.reskin, sheets: new Map(), pictograms: ok.table }), []);
  const frames = synth(2, [`${PICTOGRAM_DIR}test_mark.png`]);
  assert.ok(validateReskin({ inventory: frames.inv, reskin: frames.reskin, sheets: new Map(), pictograms: frames.table }).some(p => p.code === 'row.pictogram'));
  const repeated = synth(2, [`${PICTOGRAM_DIR}a.png`, `${PICTOGRAM_DIR}a.png`]);
  assert.ok(validateReskin({ inventory: repeated.inv, reskin: repeated.reskin, sheets: new Map(), pictograms: repeated.table }).some(p => /sameSubjectFrames/.test(p.message)));
  const same = synth(2, [`${PICTOGRAM_DIR}a.png`, `${PICTOGRAM_DIR}a.png`], { sameSubjectFrames: true });
  assert.deepEqual(validateReskin({ inventory: same.inv, reskin: same.reskin, sheets: new Map(), pictograms: same.table }), []);
  const socket = synth(1, [`${PICTOGRAM_DIR}test_mark.png`]);
  socket.reskin.rows[0] = { ...socket.reskin.rows[0], sheet: 'ui-sockets', cells: ['socket_round'] };
  assert.ok(validateReskin({ inventory: socket.inv, reskin: socket.reskin, sheets: new Map(), pictograms: socket.table }).some(p => p.code === 'row.pictogram'));
  const outside = synth(1, ['docs/assets/interface_pictograms/processed_png/x.png']);
  assert.ok(validateReskin({ inventory: outside.inv, reskin: outside.reskin, sheets: new Map(), pictograms: outside.table }).some(p => /lies outside/.test(p.message)));
});

test('buildReskin writes a pictogram at the vanilla size from reviewed art and stages its source', async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), 'zin-pictogram-'));
  try {
    const rel = `${PICTOGRAM_DIR}test_mark.png`, art = testImg(10, 8, 220);
    const bytes = await sharp(art.data, { raw: { width: 10, height: 8, channels: 4 } }).png().toBuffer();
    mkdirSync(path.join(root, PICTOGRAM_DIR), { recursive: true });
    writeFileSync(path.join(root, rel), bytes);
    const { inv, table, reskin: rs } = synth(1, [rel]);
    table.textures['gfx/interface/test_mark.dds'].art[rel] = sha256(bytes);
    const reviewed = [{ id: 'pictogram-test_mark', out: '../raw/ui/pictograms/test_mark.png', sha256: sha256(bytes), accepted: true, reviewer: 'lead' }];
    const staged = new Staged();
    const r = await buildReskin(staged, { inventory: inv, reskin: rs, sheets: new Map(), provenance: reviewed, pictograms: table, artRoot: root });
    assert.equal(r.counts.built, 1, JSON.stringify(r.pending));
    const out = await decodeRgba(staged.files.get('gfx/interface/test_mark.dds'), 'dds');
    assert.equal(out.width, 10); assert.equal(out.height, 8);
    assert.ok(Buffer.from(out.data).equals(art.data), 'the DDS holds the art with its alpha');
    assert.ok(staged.files.get(`art/source/ui/pictograms/test_mark.png`).equals(bytes));
    const manifest = JSON.parse(staged.files.get('art/source/reskin_manifest.json'));
    assert.equal(manifest.files[0].source, rel);
    assert.equal(manifest.files[0].sourceSha256, sha256(bytes));
    // Unreviewed bytes stay pending.
    const pending = await buildReskin(new Staged(), { inventory: inv, reskin: rs, sheets: new Map(), provenance: [], pictograms: table, artRoot: root });
    assert.equal(pending.counts.built, 0);
    assert.match(pending.pending[0].why, /no review line/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test('an equal cut splits a strip into whole frames of even width, with no gutter search', () => {
  const strip = cutEqual(648, 72, [9, 1]);
  assert.equal(strip.cells.length, 9);
  assert.ok(strip.cells.every((c, i) => c.box[0] === i * 72 && c.box[1] === 0 && c.box[2] === 72 && c.box[3] === 72));
  // A size that does not divide evenly: the cells tile the strip without gaps or overlaps and differ by at most one pixel.
  const odd = cutEqual(100, 30, [3, 1]), widths = odd.cells.map(c => c.box[2]);
  assert.equal(widths.reduce((a, b) => a + b, 0), 100);
  assert.ok(Math.max(...widths) - Math.min(...widths) <= 1);
  assert.ok(odd.cells.every((c, i) => i === 0 || c.box[0] === odd.cells[i - 1].box[0] + odd.cells[i - 1].box[2]));
  // A vertical strip: one column of frames.
  const tall = cutEqual(32, 72 * 4, [1, 4]);
  assert.deepEqual(tall.cells.map(c => c.box), [0, 1, 2, 3].map(i => [0, i * 72, 32, 72]));
  // A gutter cut of a frame strip whose subject touches every frame edge would move cuts; the equal cut does not look at pixels.
  const full = Buffer.alloc(648 * 72 * 4, 255), searched = cutCells(full, 648, 72, [9, 1]);
  assert.equal(searched.cells.length, 9);
});

test('a texture with frame boxes fits each frame\'s art into its own box, centred across the frame and standing on its foot (K184, the victory-point ladder)', async () => {
  const art = testImg(40, 40, 200), r = await fitPictogram([art, art], { width: 40, height: 20, frames: 2, boxes: [[20, 20], [20, 10]] });
  const rows = f => { let top = 99, bot = -1, l = 99, rr = -1; for (let y = 0; y < 20; y++) for (let x = f * 20; x < f * 20 + 20; x++) if (r.img.data[(y * 40 + x) * 4 + 3] > 0) { top = Math.min(top, y); bot = Math.max(bot, y); l = Math.min(l, x - f * 20); rr = Math.max(rr, x - f * 20); } return [top, bot, l, rr]; };
  assert.deepEqual(rows(0), [0, 19, 0, 19], 'the first frame fills its 20 x 20 box');
  assert.deepEqual(rows(1), [10, 19, 5, 14], 'the second stands on the foot, 10 x 10, centred across the frame');
  // the victory points: four ranks of five, the capital the tallest box
  const e = JSON.parse(readFileSync(new URL('./data/ui/pictograms.json', import.meta.url), 'utf8')).textures['gfx/interface/onmap_victorypoints_strip.dds'];
  assert.equal(e.boxes.length, 20);
  assert.ok(e.boxes.slice(0, 5).every(b => b[1] === 27) && e.boxes.every(b => b[0] <= e.frameSize[0] && b[1] <= e.frameSize[1]));
  assert.ok(e.frames.every(f => /\/vp2_(capital|city|town|village)_(red|blue|green|yellow|white)\.png$/.test(f)), 'the K184 markers');
});
