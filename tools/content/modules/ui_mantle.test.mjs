// The Mantle of Aen display (modules/ui_mantle.mjs): its geometry, its names and the contract with the focus lane's variables and keys.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { Staged } from '../lib/core.mjs';
import { parse } from '../lib/clausewitz.mjs';
import * as M from './ui_mantle.mjs';

const gui = M.mantleGui(), gfx = M.mantleGfx(), scripted = M.mantleScripted(), sloc = M.mantleScriptedLoc(), loc = M.mantleLoc();

// every element of the parsed window, with its absolute position and its parent chain
function elements(text) {
  const out = [];
  const walk = (list, ox, oy, chain) => {
    for (const e of list) {
      if (!Array.isArray(e.v)) continue;
      const get = k => e.v.find(x => String(x.k).toLowerCase() === k);
      const num = (blk, k) => Number(blk?.v?.find(x => String(x.k) === k)?.v);
      const name = String(get('name')?.v ?? '').replace(/"/g, '');
      const p = get('position'), s = get('size');
      const x = ox + (num(p, 'x') || 0), y = oy + (num(p, 'y') || 0);
      if (name) out.push({ type: String(e.k), name, x, y, w: num(s, 'width') || num(s, 'x'), h: num(s, 'height') || num(s, 'y'), block: e, chain });
      walk(e.v, x, y, [...chain, name]);
    }
  };
  walk(parse(text), 0, 0, []);
  return out;
}
const els = elements(gui);
const byName = Object.fromEntries(els.map(e => [e.name, e]));
const val = (e, k) => String(e.block.v.find(x => String(x.k).toLowerCase() === k.toLowerCase())?.v ?? '').replace(/"/g, '');

test('the window is 500 x 264 and every name in it is unique', () => {
  assert.equal(els.length, new Set(els.map(e => e.name)).size);
  const win = byName[M.WINDOW];
  assert.deepEqual([win.w, win.h], [500, 264]);
});

test('seven plaques of 148 x 80 stand in three columns and three rows, clear of each other and of the arch', () => {
  const boxes = M.CROWNS.map(c => { const e = byName[`zin_mantle_p${c.n}`]; return { n: c.n, x: e.x, y: e.y, w: e.w, h: e.h }; });
  const arch = byName.zin_mantle_arch;
  boxes.push({ n: 'arch', x: arch.x, y: arch.y, w: arch.w, h: arch.h });
  for (const b of boxes) { assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.w <= 500 && b.y + b.h <= 264, `${b.n} inside the window`); }
  for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1)) assert.ok(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y, `${a.n} and ${b.n} do not overlap`);
  for (const b of boxes.filter(x => x.n !== 'arch')) assert.deepEqual([b.w, b.h], [148, 80]);
  assert.deepEqual([...new Set(boxes.map(b => b.x))].sort((a, c) => a - c), M.COL_X);
  // the middle column holds the arch over Aenoro; the arch spans rows one and two
  assert.equal(arch.x, M.COL_X[1]);
  assert.equal(byName.zin_mantle_p7.x, M.COL_X[1]);
  assert.equal(arch.y + arch.h + 4, byName.zin_mantle_p7.y);
});

test('each thread lies in the 16 px gap beside its plaque and under it, on the plaque\'s middle line', () => {
  for (const c of M.CROWNS.filter(x => x.side)) {
    const pl = byName[`zin_mantle_p${c.n}`];
    for (const kind of ['faint', 'bright']) {
      const t = byName[`zin_mantle_thread_${kind}_${c.n}`];
      assert.equal(t.y + M.THREAD.h / 2, pl.y + M.ORN + (pl.h - M.ORN) / 2, `thread ${c.n} on the middle line of the plaque's body`);
      const gapStart = c.side === 'L' ? pl.x + pl.w : pl.x - 16;
      assert.equal(t.x + M.THREAD.w / 2, gapStart + 8, `thread ${c.n} centred in its gap`);
      assert.ok(els.indexOf(t) < els.indexOf(pl), 'a thread is drawn under the plaques');
    }
  }
});

test('inside a plaque everything stands within it, and the 100 px well is exactly the gauge\'s fill range', () => {
  const g = M.IN.gauge;
  assert.equal(g.wellW, 100, 'x = the share, so the well must be 100 px');
  for (const c of M.CROWNS) {
    const pl = byName[`zin_mantle_p${c.n}`];
    for (const e of els.filter(x => x.chain.includes(`zin_mantle_p${c.n}`) && Number.isFinite(x.w) && !/_(strip|fill_blue|fill_gilt)$/.test(x.name))) { assert.ok(e.x >= pl.x && e.x + e.w <= pl.x + pl.w, `${e.name} inside its plaque`); }
    for (const part of ['name', 'word', 'value']) { const e = byName[`zin_mantle_p${c.n}_${part}`]; assert.ok(e.x + Number(val(e, 'maxwidth')) <= pl.x + pl.w, `${part} text box ends inside the plaque`); }
    const well = byName[`zin_mantle_p${c.n}_well`], groove = byName[`zin_mantle_p${c.n}_groove`];
    assert.deepEqual([well.x - groove.x, well.y - groove.y, well.w, well.h], [g.wellX, g.wellY, g.wellW, g.wellH]);
    assert.equal(val(well, 'clipping'), 'yes');
    assert.ok(well.block.v.some(x => String(x.k).toLowerCase() === 'background'), 'a clipping container needs a background');
  }
});

test('the name, word and number boxes keep 2 px of slack over the widest real text (engine text zero slack)', async () => {
  const { faceFont } = await import('../lib/gui_lint.mjs');
  const f18 = await faceFont(M.IN.name.font), f16 = await faceFont(M.IN.word.font);
  for (const c of M.CROWNS) assert.ok(f18.width(c.name) + 2 <= M.IN.name.w, `${c.name} fits ${M.IN.name.w}`);
  for (const w of ['Folded', 'Crowned', 'Free', 'Lamp', 'Heir', 'Claimant', 'Mantled']) assert.ok(f16.width(w) + 2 <= M.IN.word.w, `${w} fits ${M.IN.word.w}`);
  assert.ok(f16.width('100') + 2 <= M.IN.value.w);
  for (const s of ['7 of 7 mantled', '4 needed']) assert.ok(f16.width(s) + 2 <= M.ARCH_IN.textW, `${s} fits the arch`);
  assert.ok(f16.width('The Second Mantling') + 2 <= M.BANNER.w - 16, 'the banner line fits its box');
});

test('every sprite the window names is defined here, a kit piece or the clip blank', () => {
  const defined = new Set([...gfx.matchAll(/name = "(GFX_[^"]+)"/g)].map(m => m[1]));
  const named = new Set([...gui.matchAll(/(?:spriteType|quadTextureSprite)\s*=\s*"([^"]+)"/g)].map(m => m[1]));
  for (const s of named) assert.ok(defined.has(s) || s === M.GROUND || s === M.CLIP_SPRITE, `${s} is defined`);
  for (const s of defined) assert.ok(named.has(s) || /^GFX_zin_mantle_plaque_[013-6]$/.test(s), `${s} is used (the plaque frames are chosen by the scripted localisation)`);
  assert.equal(defined.size, M.markCrowns().length + 7 + 11 + 1 + 1, 'the drawn marks, the frames and the rest of the art (the arch\'s seal and laurels included), the standing word\'s plate and the flag sprite');
});

test('the scripted GUI is the category\'s decision_category display and gates only leaves that exist', () => {
  assert.match(scripted, /context_type = decision_category/);
  assert.match(scripted, new RegExp(`window_name = "${M.WINDOW}"`));
  assert.match(scripted, /dirty = global\.zin_mantle_ui_version/);
  assert.match(scripted, /has_country_flag = zin_mantle_holder/);
  assert.match(scripted, /has_global_flag = zin_mantle_open/);
  for (const m of scripted.matchAll(/^\t\t\t(\w+)_visible = \{/gm)) {
    const e = byName[m[1]];
    assert.ok(e, `${m[1]} is an element`);
    assert.ok(['iconType', 'instantTextboxType'].includes(e.type), `${m[1]} is a leaf (the engine ignores a container's trigger)`);
  }
  for (const m of scripted.split('properties = {')[1].matchAll(/^\t\t\t(zin_mantle_\w+) = \{$/gm)) assert.ok(byName[m[1]], `${m[1]} property target exists`);
  assert.ok(!/<=|>=/.test(scripted + sloc));
});

test('the gauge fill takes its x from the crown\'s Mantle-right and each plaque\'s frame its sprite from the scripted localisation', () => {
  for (const c of M.CROWNS) {
    assert.match(scripted, new RegExp(`zin_mantle_p${c.n}_fill_blue = \\{\\s*x = global\\.zin_mantle_right_${c.n}\\s*\\}`));
    assert.match(scripted, new RegExp(`zin_mantle_p${c.n}_frame = \\{\\s*image = "\\[zin_mantle_plaque_sprite_${c.n}\\]"`));
    const def = sloc.split('defined_text').find(b => b.includes(`name = zin_mantle_plaque_sprite_${c.n}\n`));
    assert.equal([...def.matchAll(/localization_key = (GFX_zin_mantle_plaque_\d)/g)].map(m => m[1]).join(), [0, 1, 2, 3, 4, 5, 6].map(k => `GFX_zin_mantle_plaque_${k}`).join());
    const word = sloc.split('defined_text').find(b => b.includes(`name = zin_mantle_standing_word_${c.n}\n`));
    assert.equal([...word.matchAll(/localization_key = (\w+)/g)].map(m => m[1]).join(), [0, 1, 2, 3, 4, 5, 6].map(k => `zin_mantle_standing_name_${k}`).join());
  }
});

test('every text key of the window is this display\'s own or one of the focus lane\'s, and each of ours has English', () => {
  const lane = new Set([...M.CROWNS.flatMap(c => [`zin_mantle_crown_${c.n}`, `zin_mantle_law_${c.n}`, `zin_mantle_seat_${c.n}`]), ...[0, 1, 2, 3, 4, 5, 6].map(k => `zin_mantle_standing_name_${k}`)]);
  for (const m of gui.matchAll(/\btext = "([^"]+)"/g)) assert.ok(lane.has(m[1]) || loc[m[1]], `${m[1]} has text`);
  for (const m of gui.matchAll(/pdx_tooltip = "([^"]+)"/g)) assert.ok(loc[m[1]], `${m[1]} has text`);
  for (const k of Object.keys(loc)) assert.match(k, /^zin_mantle_ui_/, 'the display writes only zin_mantle_ui_ keys');
  for (const [k, v] of Object.entries(loc)) for (const m of v.matchAll(/\$(\w+)\$/g)) assert.ok(lane.has(m[1]), `${k} embeds ${m[1]}, a focus lane key`);
});

test('the art cutter writes one DDS of its final size per sprite and refuses a missing source', async () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'mantle-'));
  mkdirSync(path.join(dir, 'ui/mantle'), { recursive: true });
  // the fills' sources are the raw 2172 x 724 pictures a band is cut from; every other source is the sprite at twice its size
  for (const a of M.assets()) writeFileSync(path.join(dir, a.source), await sharp({ create: { width: a.box ? 2172 : a.size[0] * 2, height: a.box ? 724 : a.size[1] * 2, channels: 4, background: { r: 20, g: 30, b: 60, alpha: 1 } } }).png().toBuffer());
  const staged = new Staged();
  const n = await M.cutArt(staged, { file: rel => path.join(dir, rel) });
  assert.equal(n, M.assets().length + 2, 'every drawn sprite, and the flag sprite\'s mask and overlay');
  for (const a of [...M.assets(), ...Object.values(M.FLAG_TEX).map(tex => ({ tex, size: [M.FLAG.w, M.FLAG.h] }))]) { const dds = staged.files.get(a.tex); assert.equal(dds.readUInt32LE(16), a.size[0]); assert.equal(dds.readUInt32LE(12), a.size[1]); }
  assert.ok(staged.files.has(M.FILES.manifest));
  await assert.rejects(M.cutArt(new Staged(), { file: rel => path.join(dir, 'nowhere', rel) }), /accepted sources are missing/);
});

test('the layout lint finds only what the design does on purpose: the arch two rows tall and each gauge strip sliding under its clipping well', async () => {
  const { lintGui, spriteIndex, locStrings } = await import('../lib/gui_lint.mjs');
  const sprites = spriteIndex(), strings = locStrings();
  // the lint reads the applied mod, which has none of this display yet: lend its sprites and words
  for (const m of gfx.matchAll(/name = "(GFX_[^"]+)"/g)) sprites.set(m[1], {});
  for (const [k, v] of Object.entries({ ...loc, ...M.laneStandIns() })) strings.set(k, v);
  const found = await lintGui(gui, { file: M.FILES.gui, sprites, strings, screen: { w: 1600, h: 900 } });
  const odd = found.filter(f => !((f.rule === 'L2' && f.element === 'zin_mantle_arch') || (f.rule === 'L6' && /^zin_mantle_p\d_strip$/.test(f.element))));
  assert.deepEqual(odd.map(f => `${f.rule} ${f.element} ${f.message}`), []);
  assert.equal(found.filter(f => f.rule === 'L6').length, M.CROWNS.length);
});

test('a standing frame\'s body lies at the same rows whatever ornament its picture carries, and the ornament stands in the strip above', async () => {
  // a picture 288 x 152: a narrow 40-row ornament over a full-width body (the claimant's spear), and one with no ornament
  const body = (w, h) => ({ create: { width: w, height: h, channels: 4, background: { r: 120, g: 70, b: 30, alpha: 1 } } });
  const withOrn = await sharp({ create: { width: 288, height: 152, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([
    { input: await sharp(body(8, 40)).png().toBuffer(), left: 140, top: 0 }, { input: await sharp(body(288, 112)).png().toBuffer(), left: 0, top: 40 }]).png().toBuffer();
  const plain = await sharp(body(288, 152)).png().toBuffer();
  const alphaAt = (raw, x, y) => raw.data[(y * M.PLAQUE.w + x) * 4 + 3];
  const a = await M.plaqueRaster(withOrn, M.PLAQUE.w, M.PLAQUE.h), b = await M.plaqueRaster(plain, M.PLAQUE.w, M.PLAQUE.h);
  for (const r of [a, b]) {
    assert.equal(alphaAt(r, 3, M.ORN + 2), 255, 'the body is opaque from the ORN row');
    assert.equal(alphaAt(r, 3, M.ORN - 2), 0, 'the strip over the body is clear beside the ornament');
    assert.equal(alphaAt(r, 3, M.PLAQUE.h - 2), 255, 'and runs to the plaque foot');
  }
  assert.ok(alphaAt(a, 74, 1) > 200, 'the ornament stands in the strip over the body, at the centre');
  assert.equal(alphaAt(b, 74, 1), 0, 'a picture with no ornament leaves the strip clear');
});

test('the proclaimed banner lies inside the window, over the arch and clear of the plaques, in the ink face on its gilt', () => {
  const b = byName.zin_mantle_banner, t = byName.zin_mantle_banner_text, arch = byName.zin_mantle_arch;
  assert.ok(b.x >= 0 && b.y >= 0 && b.x + M.BANNER.w <= 500, 'inside the window');
  assert.ok(b.x >= M.COL_X[0] + M.PLAQUE.w && b.x + M.BANNER.w <= M.COL_X[2], 'between the two outer columns');
  assert.ok(b.y + M.BANNER.h <= 28, 'it ends above the throne seal of the arch');
  assert.ok(b.x + M.BANNER.w / 2 === arch.x + M.PLAQUE.w / 2, 'centred on the arch');
  assert.match(val(t, 'font'), /^zin_ink_/, 'ink face on gilt');
  assert.equal(val(t, 'text_color_code'), 'b');
});

test('a frame rim keeps no pixel of the keyed magenta backdrop', async () => {
  const sheet = await sharp({ create: { width: 288, height: 152, channels: 4, background: { r: 120, g: 70, b: 30, alpha: 1 } } })
    .composite([{ input: await sharp({ create: { width: 288, height: 3, channels: 4, background: { r: 200, g: 60, b: 190, alpha: 1 } } }).png().toBuffer(), left: 0, top: 149 }]).png().toBuffer();
  const r = await M.plaqueRaster(sheet, M.PLAQUE.w, M.PLAQUE.h);
  for (let x = 0; x < M.PLAQUE.w; x += 17) {
    const i = ((M.PLAQUE.h - 1) * M.PLAQUE.w + x) * 4;
    assert.ok(r.data[i + 3] < 128 || !(r.data[i + 2] > r.data[i + 1] * 1.25 && r.data[i] > r.data[i + 1] * 1.25), `no magenta at the foot, column ${x}`);
  }
  assert.ok(r.ops.some(o => /magenta/.test(o)), 'the cut records the clean-up');
});

test('a plaque\'s parts keep their places: the mark and the name above the gauge, the word inside its vellum plate, the number clear of the rim', () => {
  const I = M.IN;
  assert.ok(I.mark.y + I.mark.h <= I.gauge.y, 'the mark ends above the gauge');
  assert.ok(I.name.y + I.name.h <= I.wordPlate.y && I.wordPlate.y + I.wordPlate.h <= I.gauge.y, 'the name, the plate and the gauge stand one over the other');
  assert.ok(I.mark.x + I.mark.w <= I.name.x && I.mark.x + I.mark.w <= I.wordPlate.x, 'the mark is left of the name and the plate');
  assert.ok(I.word.x >= I.wordPlate.x + 2 && I.word.x + I.word.w <= I.wordPlate.x + I.wordPlate.w - 2 && I.word.y >= I.wordPlate.y && I.word.y + I.word.h <= I.wordPlate.y + I.wordPlate.h, 'the word box is inside its plate');
  assert.ok(I.gauge.y + I.gauge.h <= M.PLAQUE.h - 4, 'the gauge ends inside the frame\'s rim');
  assert.ok(I.value.x + I.value.w <= M.PLAQUE.w - 4, 'the number ends clear of the right rim and the clasp pin');
  assert.ok(I.gauge.wellH >= 12 && I.mark.w >= 50, 'the gauge well is 12 px and the mark 50 px wide, as the concept draws them');
  const plate = byName.zin_mantle_p1_word_plate, word = byName.zin_mantle_p1_word;
  assert.ok(els.indexOf(plate) < els.indexOf(word), 'the plate is drawn under its word');
  assert.match(val(word, 'text_color_code'), /^b$/); assert.match(val(word, 'font'), /^zin_ink_/);
});

test('Parim\'s arch: the seal between its laurels, under the name and over the count, inside the arch', () => {
  const A = M.ARCH, I = M.ARCH_IN;
  const centre = r => r.x + r.w / 2;
  assert.equal(centre(I.seal), A.w / 2, 'the seal is centred in the arch');
  assert.equal(centre(I.laurels), A.w / 2, 'the laurels are centred in the arch');
  assert.ok(I.laurels.x >= 0 && I.laurels.x + I.laurels.w <= A.w, 'the laurels stand inside the arch');
  assert.ok(I.name.y + I.name.h <= I.laurels.y && I.laurels.y + I.laurels.h <= I.count.y, 'the name, the laurels and the count stand one over the other');
  assert.ok(I.count.y + I.count.h <= I.needed.y && I.needed.y + I.needed.h <= A.h - 10, 'the two count lines end in the arch\'s field');
  assert.ok(I.seal.y >= I.laurels.y && I.seal.y + I.seal.h <= I.laurels.y + I.laurels.h, 'the seal sits in the laurels\' height');
  for (const n of ['zin_mantle_arch_laurels', 'zin_mantle_arch_seal']) assert.ok(byName[n], `${n} is an element`);
  assert.ok(els.indexOf(byName.zin_mantle_arch_laurels) < els.indexOf(byName.zin_mantle_arch_seal), 'the seal is drawn over the laurels');
});

test('a crown with a realm shows that realm\'s own flag (answer 368); a crown with none yet keeps its drawn mark', () => {
  const tags = M.crownTags();
  assert.deepEqual(M.CROWNS.map(c => tags.get(c.n)), ['LEI', 'ARO', null, 'ERO', null, 'IFO', 'ORH'], 'the crowns\' tags as the rework resolves them');
  for (const c of M.CROWNS) {
    const mark = byName[`zin_mantle_p${c.n}_mark`], tag = tags.get(c.n);
    if (tag) {
      assert.equal(val(mark, 'quadTextureSprite'), M.FLAG_SPRITE);
      assert.deepEqual([mark.x - byName[`zin_mantle_p${c.n}`].x, mark.y - byName[`zin_mantle_p${c.n}`].y], [M.FLAG.x, M.FLAG.y]);
      assert.match(scripted, new RegExp(`zin_mantle_p${c.n}_mark = \\{\\s*image = "\\[${tag}\\.GetFlag\\]"\\s*\\}`));
      assert.ok(!M.assets().some(a => a.sprite === `GFX_zin_mantle_mark_${c.n}`), `${c.key} has no drawn mark`);
    } else {
      assert.equal(val(mark, 'spriteType'), `GFX_zin_mantle_mark_${c.n}`);
      assert.ok(!new RegExp(`zin_mantle_p${c.n}_mark = `).test(scripted));
    }
  }
  // the flag keeps the realm flags' 82 x 52 aspect, as wide as the mark's place and centred in its height
  const I = M.IN.mark, F = M.FLAG;
  assert.equal(F.w, I.w); assert.equal(Math.round(F.w * 52 / 82), F.h);
  assert.ok(F.y >= I.y && F.y + F.h <= I.y + I.h && Math.abs((F.y - I.y) - (I.y + I.h - F.y - F.h)) <= 1);
  assert.match(gfx, new RegExp(`maskedShieldType = \\{\\s*name = "${M.FLAG_SPRITE}"\\s*textureFile1 = "${M.FLAG_TEX.overlay}"\\s*textureFile2 = "${M.FLAG_TEX.mask}"\\s*effectFile = "gfx/FX/maskedflag.lua"`));
});
