// ZIN's own fonts (modules/ui_fonts.mjs, tools/fonts/build_fonts.py, data/ui/fonts.json; owner decisions K130 and K136).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';
import { loadFontBuild, shippedFont, vanillaFontBlocks, buildFonts, atlasExtensions, ddsToTga, ATLAS_EXTS } from './modules/ui_fonts.mjs';

const spec = JSON.parse(readFileSync(new URL('./data/ui/fonts.json', import.meta.url), 'utf8'));

test('the approved families are the K136 pairing, each with lining figures', () => {
  const f = spec.families;
  assert.match(f.text, /Alegreya\[wght\]\.ttf@wght=400\+lnum$/);
  assert.match(f.text_bold, /Alegreya\[wght\]\.ttf@wght=700\+lnum$/);
  assert.match(f.display[0], /Cormorant\[wght\]\.ttf@wght=600\+lnum$/);
  assert.equal(f.map, null, 'the map names wait for the map plan');
});

test('the generated faces match their manifest, carry every glyph and keep the vanilla line metrics', () => {
  const { manifest, faces } = loadFontBuild();
  assert.equal(faces.size, spec.faces.filter(f => spec.families[f.role]).length);
  assert.deepEqual(manifest.keptVanilla, spec.faces.filter(f => !spec.families[f.role]).map(f => f.name));
  for (const f of manifest.faces) {
    assert.equal(f.missing, 0, `${f.face} misses no glyph`);
    if (f.vanillaCap) assert.ok(Math.abs(f.cap - f.vanillaCap) <= 1, `${f.face}: capital ${f.cap} px against vanilla ${f.vanillaCap}`);
    const fnt = readFileSync(new URL(`../../art/source/fonts/zin/${f.fnt}`, import.meta.url), 'latin1');
    assert.match(fnt, new RegExp(`lineHeight=${f.lineHeight} base=${f.base} `));
  }
});

test('a face ships its glyph table and its atlas under its own name; only the page line changes', () => {
  const fnt = 'info face="Alegreya" size=11\ncommon lineHeight=18 base=14 scaleW=512 scaleH=256 pages=1\npage id=0 file="hoi_18_0.dds"\nchars count=1\n';
  const s = shippedFont('garamond_12', fnt, ['dds', 'tga']);
  assert.equal(s.fnt[0], 'gfx/fonts/garamond_12.fnt');
  assert.deepEqual(s.atlases, ['gfx/fonts/garamond_12.dds', 'gfx/fonts/garamond_12.tga']);
  assert.equal(s.fnt[1], fnt.replace('file="hoi_18_0.dds"', 'file="garamond_12.dds"'));
  assert.throws(() => shippedFont('x', 'common pages=1\n'), /0 pages/);
});

test('a TGA atlas holds the same pixels as the generated DDS', () => {
  const w = 2, h = 2, dds = Buffer.alloc(128 + w * h * 4);
  dds.writeUInt32LE(h, 12); dds.writeUInt32LE(w, 16);
  for (let i = 0; i < w * h; i++) dds.set([10 * i, 20, 30, 255 - i], 128 + i * 4);   // B, G, R, A
  const t = ddsToTga(dds);
  assert.equal(t[2], 2); assert.equal(t.readUInt16LE(12), w); assert.equal(t.readUInt16LE(14), h); assert.equal(t[16], 32);
  // bottom-left origin: the TGA's first row is the DDS's last
  assert.deepEqual([...t.subarray(18, 22)], [...dds.subarray(128 + 2 * 4, 128 + 3 * 4)]);
});

test('every vanilla font definition draws ZIN glyphs through its own files, and each glyph table has textures of its own base name in every extension vanilla has', { skip: !existsSync(`${GAME}/interface/core.gfx`) && 'no installed game' }, () => {
  const build = loadFontBuild(), files = new Map();
  buildFonts({ add: (p, b) => files.set(p, b) }, { build });
  assert.ok([...files.keys()].every(p => /^gfx\/fonts\/[A-Za-z0-9_]+\.(fnt|dds|tga)$/.test(p)), 'only font files at vanilla names, no .gfx');
  for (const [p, b] of files) if (p.endsWith('.fnt')) {
    // a face of ZIN's own (fonts.json 'own', a size no vanilla face has: the main menu name; or 'like', a vanilla face's metrics with its own
    // effect: the focus names) ships at its own name, defined by its alias
    const face = p.slice('gfx/fonts/'.length, -4), text = b.toString('latin1'), own = spec.faces.some(f => f.name === face && (f.own || f.like));
    assert.ok(own !== existsSync(`${GAME}/${p}`), own ? `${p} is not a vanilla name` : `${p} is a vanilla glyph table`);
    const [, sw, sh] = /scaleW=(\d+) scaleH=(\d+)/.exec(text).map(Number);
    const vanillaExts = atlasExtensions(face);
    for (const e of vanillaExts) {
      const a = files.get(`gfx/fonts/${face}.${e}`);
      assert.ok(a, `${face}.${e} ships beside ${face}.fnt`);
      const [w, h] = e === 'dds' ? [a.readUInt32LE(16), a.readUInt32LE(12)] : [a.readUInt16LE(12), a.readUInt16LE(14)];
      assert.deepEqual([w, h], [sw, sh], `${face}.${e} is the size its table declares`);
    }
    for (const e of ATLAS_EXTS) if (!vanillaExts.includes(e)) assert.ok(!files.has(`gfx/fonts/${face}.${e}`), `no ${face}.${e} where vanilla has none`);
  }
  // a definition draws ZIN glyphs when its first file is a generated face (glyphs come from the first file that has them; a ZIN face carries
  // Cyrillic, so a vanilla _cryllic companion after it goes unused)
  const vanillaOnly = vanillaFontBlocks().filter(b => b.kind === 'bitmapfont' && b.files.length && !build.faces.has(b.files[0])).map(b => b.name).sort();
  assert.deepEqual(vanillaOnly, ['hoi_arrow_font', 'tahoma_60']);
});
