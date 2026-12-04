// The sub-doctrine slot of the doctrine window's track cards (modules/ui_doctrine_slot.mjs, the doctrines_view.gui entry of data/ui/military_ui.json):
// run with `node --test tools/content/ui_doctrine_slot.test.mjs`.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { militaryOverrides } from './modules/ui_military.mjs';
import { SLOT_SEAL, sealPixels, buildDoctrineSlot } from './modules/ui_doctrine_slot.mjs';
import { DOCTRINE_XP_COST } from './modules/technologies.mjs';

const VIEW = 'interface/doctrines/doctrines_view.gui';
const view = () => militaryOverrides().files.get(VIEW);
// the whole block of the element `name` (from its opening line to its closing brace)
function block(text, name) {
  const at = text.search(new RegExp(`name\\s*=\\s*"${name}"`));
  assert.ok(at >= 0, `${name} is in the window`);
  const open = text.lastIndexOf('{', at);
  let depth = 0, i = open;
  for (; i < text.length; i++) { if (text[i] === '{') depth++; else if (text[i] === '}' && --depth === 0) break; }
  return { at: open, text: text.slice(open, i + 1) };
}
const key = (b, k) => new RegExp(`\\b${k}\\s*=\\s*("[^"]*"|\\{[^}]*\\}|[^\\s]+)`).exec(b)?.[1];
// an element's own lines: the block up to its first child element
const own = b => b.split(/\n\s*(?:containerWindowType|iconType|buttonType|instantTextBoxType|positionType|gridBoxType|background)\s*=\s*\{/)[0];
const pos = b => { const m = /position\s*=\s*\{\s*x\s*=\s*(-?\d+)\s*y\s*=\s*(-?\d+)/.exec(b); return [Number(m[1]), Number(m[2])]; };

test('Doctrine slot: the seal lies over the slot\'s card and under the engine\'s medallion, at the medallion\'s place', () => {
  const t = view(), slot = block(t, 'sub_doctrine');
  const order = n => slot.text.indexOf(`name = "${n}"`);
  assert.ok(order('sub_doctrine_button') >= 0 && order('zin_doctrine_slot_seal') > order('sub_doctrine_button'), 'drawn after the slot\'s card');
  assert.ok(order('zin_doctrine_slot_seal') < order('sub_doctrine_icon'), 'drawn before the engine\'s medallion, which covers it');
  const seal = block(slot.text, 'zin_doctrine_slot_seal'), icon = block(slot.text, 'sub_doctrine_icon');
  assert.equal(key(seal.text, 'quadTextureSprite'), `"${SLOT_SEAL.sprite}"`);
  assert.deepEqual(pos(seal.text), pos(icon.text), 'the same place as the medallion');
  assert.equal(key(seal.text, 'orientation'), key(icon.text, 'orientation'));
  assert.match(seal.text, /alwaystransparent\s*=\s*yes/, 'a click goes through to the slot');
});

test('Doctrine slot: the slot and the marks beside it stand 16 px lower to leave the caption its line, the caption clears the title and the card', () => {
  const t = view(), cap = block(t, 'zin_doctrine_slot_caption');
  assert.deepEqual(pos(own(block(t, 'sub_doctrine').text)), [-100, 131]);
  assert.deepEqual(pos(own(block(t, 'mastery_text_container').text)), [232, 112]);
  assert.deepEqual(pos(own(block(t, 'rewards_container').text)), [18, 196]);
  assert.deepEqual(pos(block(t, 'lock_icon').text), [-84, 113]);
  // the caption: inside the slot's container, above the slot's card (top at y -36) with room, not clipped by the box height
  const [cx, cy] = pos(cap.text), h = Number(key(cap.text, 'maxHeight')), w = Number(key(cap.text, 'maxWidth'));
  assert.ok(cy + h <= -36 - 2, `the caption's bottom (${cy + h}) is above the slot's card top (-36) by at least 2 px`);
  assert.equal(cx, -w / 2, 'centred on the slot');
  assert.equal(key(cap.text, 'text'), '"zin_doctrine_slot_caption"');
  assert.equal(key(cap.text, 'pdx_tooltip'), '"zin_doctrine_slot_tt"');
  // the title's own line ends where the caption's begins: the title box is 52 px high from y 24 in the card's content, its text centred
  const title = block(t, 'track_name'), ty = pos(title.text)[1], th = Number(key(title.text, 'maxHeight'));
  const titleTextBottom = ty + th / 2 + 14, captionTop = 131 + cy;
  assert.ok(titleTextBottom + 6 <= captionTop, `the title text (to ${titleTextBottom}) clears the caption (from ${captionTop})`);
});

test('Doctrine slot: the caption fits its box with 2 px of slack', { skip: !existsSync(new URL('../../gfx/fonts/hoi_16mbs.fnt', import.meta.url)) && 'no font metrics for hoi_16mbs' }, async () => {
  const { loadFont } = await import('./lib/fontmetrics.mjs');
  const f = await loadFont('hoi_16mbs', fileURLToPath(new URL('../../', import.meta.url)));
  // zin_ink_16mbs draws with hoi_16mbs's glyphs (interface/zz_zin_textcolors.gfx), in the ink colour
  const cap = block(view(), 'zin_doctrine_slot_caption');
  assert.ok(f.width('Chosen with experience') <= Number(key(cap.text, 'maxWidth')) - 2, 'inside its box with 2 px to spare');
});

test('Doctrine slot: the seal is a disc inside the medallion\'s opaque disc, so the engine\'s medallion covers all of it', async () => {
  const px = await sealPixels(), { size, disc, medallionOpaqueRadius } = SLOT_SEAL, c = (size - 1) / 2;
  assert.equal(px.width, 64); assert.equal(px.height, 64);
  let opaque = 0, outside = 0;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const a = px.data[(y * size + x) * 4 + 3];
    if (a > 0) { opaque++; if (Math.hypot(x - c, y - c) > medallionOpaqueRadius) outside++; }
  }
  assert.equal(outside, 0, 'nothing of the seal lies outside the medallion\'s opaque disc (30.7 px)');
  assert.ok(opaque > 0.7 * Math.PI * (disc / 2) ** 2, 'the disc is solid, not a ring');
  assert.ok(px.data[(32 * size + 32) * 4 + 3] >= 240, 'the middle is opaque');
});

test('Doctrine slot: the build writes the seal\'s texture and its sprite, and the window names that sprite', async () => {
  const added = new Map();
  const r = await buildDoctrineSlot({ add: (rel, bytes) => added.set(rel, bytes) });
  assert.equal(r.sprites, 1);
  const dds = added.get(SLOT_SEAL.texture);
  assert.equal(dds.toString('ascii', 0, 4), 'DDS ');
  assert.equal(dds.readUInt32LE(12), 64); assert.equal(dds.readUInt32LE(16), 64);
  const gfx = added.get(SLOT_SEAL.gfx).toString('utf8');
  assert.match(gfx, new RegExp(`name = "${SLOT_SEAL.sprite}"\\s*\\n\\s*texturefile = "${SLOT_SEAL.texture}"`));
  assert.ok(view().includes(`"${SLOT_SEAL.sprite}"`));
  const manifest = JSON.parse(added.get(SLOT_SEAL.manifest).toString('utf8'));
  assert.equal(manifest.files.length, 1);
  assert.equal(manifest.files[0].out, SLOT_SEAL.texture);
  assert.equal(manifest.files[0].source, `art/source/${SLOT_SEAL.source}`);
  assert.equal(manifest.files[0].sha256, (await import('node:crypto')).createHash('sha256').update(dds).digest('hex'), 'the manifest names the texture it describes');
});

test('Doctrine slot: the experience cost is one constant, the one the tooltip and the definitions read', () => {
  assert.equal(DOCTRINE_XP_COST, 100, 'the spec\'s cost of a choice (warfare section 12)');
});
