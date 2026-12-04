// ZIN's own fonts (owner decisions K130 and K136: pairing A, Cormorant with Alegreya; data/ui/fonts.json; docs/plans/interface_r3/fonts_proposal.md).
// tools/fonts/build_fonts.py renders the approved font files into BMFont faces under art/source/fonts/zin/ with fonts_manifest.json (every input
// and output sha256, the library versions and the invocation). This module only checks and places them:
//   gfx/fonts/<face>.fnt        the face's glyph table at the vanilla face's own path, so every vanilla bitmapfont block that names the face (and
//                               the text colours file, and the language override blocks that list it) draws ZIN's glyphs
//   gfx/fonts/<face>.dds|.tga   the face's atlas under the face's own name, in each extension the installed game has for it (the engine pairs
//                               a table with the texture of its own base name; see atlasExtensions)
// No .gfx file is written: no bitmapfont is defined twice and no Paradox file is patched (the owner declined a patched core.gfx, spec 02
// section 3.4; the asset check forbids a second definition of a vanilla font, FONT_DUPLICATE). Faces of a role left null in fonts.json (the map
// names until the Woven World plan) and faces fonts.json does not list (the movement arrows, the CJK faces, the _cryllic companions, which a
// ZIN face makes unused because it carries Cyrillic itself) keep their installed files.
//
//   loadFontBuild({ dir })        -> { manifest, faces: Set } after checking every hash (throws when the build is stale)
//   atlasExtensions(face, game)   -> the extensions the installed game has for the face's texture (dds, tga or both)
//   shippedFont(face, fnt, exts)  -> { fnt: [path, text], atlases: [paths] } the shipped paths and the .fnt with its page set to its own atlas
//   vanillaFontBlocks(game)       -> [{ file, name, text }] the bitmapfont blocks of the installed interface/*.gfx (for the tests)
//   buildFonts(staged, opts)      -> { faces, files }
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { ZIN, GAME } from '../lib/paths.mjs';
import { tga, fromRaw } from '../lib/raster.mjs';

export const FONT_SPEC = path.join(ZIN, 'tools/content/data/ui/fonts.json');
export const FONT_BUILD = path.join(ZIN, 'art/source/fonts/zin');
const sha = b => createHash('sha256').update(b).digest('hex');
const strip = src => src.replace(/@[^+]*/, '').replace(/(\+\w+)+$/, '');

export function loadFontBuild({ dir = FONT_BUILD, spec = FONT_SPEC, root = ZIN } = {}) {
  const file = path.join(dir, 'fonts_manifest.json');
  if (!existsSync(file)) throw new Error(`fonts: no ${path.relative(root, file)}; run python -B tools/fonts/build_fonts.py --out art/source/fonts/zin`);
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  const specBytes = readFileSync(spec), stale = [];
  if (manifest.specSha256 !== sha(specBytes)) stale.push('data/ui/fonts.json changed since the faces were built');
  const families = JSON.parse(specBytes.toString('utf8')).families;
  for (const [role, v] of Object.entries(families)) {
    if (role === 'about' || !v) continue;
    for (const [i, src] of (Array.isArray(v) ? v : [v]).entries()) {
      const rec = manifest.fonts?.[role]?.[i], bytes = readFileSync(path.join(root, strip(src)));
      if (!rec || rec.sha256 !== sha(bytes)) stale.push(`${role} font ${path.basename(strip(src))} differs from the manifest`);
    }
  }
  for (const f of manifest.faces) for (const k of ['fnt', 'dds']) {
    const p = path.join(dir, f[k]);
    if (!existsSync(p) || sha(readFileSync(p)) !== f[`${k}Sha256`]) stale.push(`${f[k]} differs from the manifest`);
  }
  if (stale.length) throw new Error(`fonts: the generated faces are stale (${stale.slice(0, 3).join('; ')}); run python -B tools/fonts/build_fonts.py --out art/source/fonts/zin`);
  return { manifest, faces: new Set(manifest.faces.map(f => f.face)) };
}

// The engine pairs a glyph table with the texture of its own base name beside it and does not follow the table's page line (vanilla
// gfx/fonts/Arial12.fnt names "Arial.dds", which does not exist, and the game draws Arial12.dds; a first ZIN layout that shipped the atlas as
// zin_<face>.dds drew fragments of the vanilla glyphs on Linux, 15 November 2026). So a face's atlas ships under the face's own name, in every
// extension the installed game has for that name (cg_16b only as .tga, garamond_12 as .dds and .tga), so no vanilla texture of that name is left
// to be paired with ZIN's table. The page line names the first of them.
export const ATLAS_EXTS = ['dds', 'tga'];
export function atlasExtensions(face, game = GAME) {
  const found = ATLAS_EXTS.filter(e => existsSync(path.join(game, 'gfx', 'fonts', `${face}.${e}`)));
  return found.length ? found : ['dds'];
}

export function shippedFont(face, fntText, exts = ['dds']) {
  const pages = fntText.match(/^page id=0 file="[^"]*"$/gm) ?? [];
  if (pages.length !== 1) throw new Error(`fonts: ${face}.fnt has ${pages.length} pages where one is expected`);
  return { fnt: [`gfx/fonts/${face}.fnt`, fntText.replace(/^page id=0 file="[^"]*"$/m, `page id=0 file="${face}.${exts[0]}"`)], atlases: exts.map(e => `gfx/fonts/${face}.${e}`) };
}

// The generated atlas (uncompressed A8R8G8B8 DDS, top-left origin) as a 32-bit TGA of the same pixels.
export function ddsToTga(bytes) {
  const h = bytes.readUInt32LE(12), w = bytes.readUInt32LE(16), px = bytes.subarray(128);
  if (px.length !== w * h * 4) throw new Error(`fonts: an atlas of ${w} x ${h} has ${px.length} bytes of pixels`);
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) { rgba[i * 4] = px[i * 4 + 2]; rgba[i * 4 + 1] = px[i * 4 + 1]; rgba[i * 4 + 2] = px[i * 4]; rgba[i * 4 + 3] = px[i * 4 + 3]; }
  return tga(fromRaw(rgba, w, h));
}

export function vanillaFontBlocks(game = GAME) {
  const dir = path.join(game, 'interface'), out = [];
  const files = readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? readdirSync(path.join(dir, e.name)).map(f => `${e.name}/${f}`) : [e.name]).filter(f => f.endsWith('.gfx')).sort();
  for (const f of files) {
    const t = readFileSync(path.join(dir, f), 'latin1');
    for (const m of t.matchAll(/\n([ \t]*)(bitmapfont(?:_override)?)[ \t]*=[ \t]*\{/g)) {
      let i = m.index + m[0].length, depth = 1;
      while (depth && i < t.length) { const c = t[i++]; if (c === '{') depth++; else if (c === '}') depth--; }
      const text = t.slice(m.index + 1, i);
      const name = /name\s*=\s*"([^"]+)"/.exec(text)?.[1];
      const files = [...text.replace(/#[^\n]*/g, '').matchAll(/"gfx\/fonts\/([^"]+)"/g)].map(x => x[1]);
      if (name) out.push({ file: `interface/${f}`, kind: m[2], name, files });
    }
  }
  return out;
}

export function buildFonts(staged, { build = loadFontBuild(), game = GAME } = {}) {
  const { manifest, faces } = build;
  let atlases = 0;
  for (const f of manifest.faces) {
    const s = shippedFont(f.face, readFileSync(path.join(FONT_BUILD, f.fnt), 'latin1'), atlasExtensions(f.face, game));
    staged.add(s.fnt[0], Buffer.from(s.fnt[1], 'latin1'));
    const dds = readFileSync(path.join(FONT_BUILD, f.dds));
    for (const a of s.atlases) { staged.add(a, a.endsWith('.tga') ? ddsToTga(dds) : dds); atlases++; }
  }
  return { faces: faces.size, files: faces.size + atlases, atlases };
}
