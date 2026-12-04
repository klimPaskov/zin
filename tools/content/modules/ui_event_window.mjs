// The event window, layout C (interface round 3, K156; data/ui/event_window_c.json; docs/plans/interface_r3/RESUME.md).
// The window's carved walnut body is one generated picture (an edit of the approved composition with the title, the painting, the text and
// the option tablets taken out, so the game fills them in). This module only resizes and converts it:
//   gfx/interface/zin/event/window_c.dds     the body at the window's size, opaque A8R8G8B8
//   interface/zin_event_window.gfx           the sprite GFX_zin_event_window_c
//   art/source/<sheet>                       the generated picture, staged for the asset provenance check
//   art/source/event_window_manifest.json    one line per texture: its sources, the resize, both hashes
// The layout that draws it is modules/ui_dialogs.mjs EVENT_WINDOW (interface/eventwindow.gui), from the same data file.
//
//   buildEventWindow(staged, { data, file })   -> { textures: [path], sprites: [name] }
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { rawFile } from '../lib/paths.mjs';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { matteDark } from './ui_topbar.mjs';
import { DATA as KIT } from './ui_kit.mjs';

// `tall` (seven lines; the lead, 18 November 2026): when on, the vellum, its ground and the options take the tall form's places
export const withTall = (d, on = d.tall?.on === true) => on ? { ...d, vellum: { ...d.vellum, size: d.tall.vellum }, vellumGround: { ...d.vellumGround, size: d.tall.vellumGround }, options: { ...d.options, at: d.tall.options } } : d;
export const DATA = withTall(JSON.parse(readFileSync(new URL('../data/ui/event_window_c.json', import.meta.url), 'utf8')));
export const MANIFEST = 'art/source/event_window_manifest.json';
export const GFX_FILE = 'interface/zin_event_window.gfx';
export const DIR = 'gfx/interface/zin/event';
export const BODY_SPRITE = 'GFX_zin_event_window_c';
// the kit vellum at the size of the body's painted vellum (data.vellumGround)
export const VELLUM_SPRITE = 'GFX_zin_event_vellum';
const shaOf = b => createHash('sha256').update(b).digest('hex');

// The painting's recess fitted to the picture (owner answer 214): the frame's band round the opening (fit.band px outside it on every side)
// is drawn pulled in onto the picture's box, so the gilt bead meets the picture on every side and no dark strip of the recess shows. Each
// axis is mapped on its own (a corner takes both): a pixel between the band's outer edge and the picture's edge samples the band between
// its outer edge and the opening's edge, stretched; everything outside the band, and the picture's box, is left as it was.
export function fitOpening(px, w, h, { at, size, fit }) {
  const [ox, oy, ow, oh] = fit.opening, b = fit.band, [px0, py0] = at, px1 = at[0] + size[0], py1 = at[1] + size[1];
  const axis = (v, o0, o1, p0, p1) => {
    if (v < o0 - b || v >= o1 + b) return v;
    if (v < p0) return o0 - b + (v - (o0 - b)) * (o0 - (o0 - b)) / (p0 - (o0 - b));
    if (v >= p1) return o1 + b - (o1 + b - v) * (o1 + b - o1) / (o1 + b - p1);
    return v;
  };
  const out = Buffer.from(px);
  for (let y = oy - b; y < oy + oh + b; y++) for (let x = ox - b; x < ox + ow + b; x++) {
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const inPic = x >= px0 && x < px1 && y >= py0 && y < py1;
    if (inPic) continue;
    const sx = Math.min(w - 1, Math.max(0, Math.round(axis(x, ox, ox + ow, px0, px1)))), sy = Math.min(h - 1, Math.max(0, Math.round(axis(y, oy, oy + oh, py0, py1))));
    px.copy(out, (y * w + x) * 4, (sy * w + sx) * 4, (sy * w + sx) * 4 + 4);
  }
  return out;
}

export async function buildEventWindow(staged, { data = DATA, file = rawFile } = {}) {
  const rel = data.sheets.body, bytes = readFileSync(file(rel));
  const [w, h] = data.window.size;
  const { data: rgba } = await sharp(bytes).resize(w, h, { kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  // the body is opaque inside its carved frame; the generated picture's black ground round the frame, reached from the border, is made
  // transparent (data.matte), so no black slab shows round the window (the build 13 capture)
  for (let i = 3; i < rgba.length; i += 4) rgba[i] = 255;
  const body = data.picture.fit ? fitOpening(matteDark(rgba, w, h, data.matte.threshold), w, h, data.picture) : matteDark(rgba, w, h, data.matte.threshold);
  const texture = `${DIR}/window_c.dds`, dds = ddsA8R8G8B8Mips(body, w, h);
  staged.add(texture, dds);
  staged.add(`art/source/${rel}`, bytes);
  // the vellum of the description: the kit's vellum piece at the size of the body's painted vellum, which it covers (the body's vellum
  // carries a painted scrollbar track; the engine draws its own scrollbar only when the text needs it)
  const v = KIT.pieces.find(p => p.key === 'vellum'), vg = data.vellumGround;
  const vellum = `\tcorneredTileSpriteType = {\n\t\tname = "${VELLUM_SPRITE}"\n\t\tsize = { x = ${vg.size[0]} y = ${vg.size[1]} }\n\t\ttexturefile = "${KIT.dir}/${v.key}.dds"\n\t\tborderSize = { x = ${v.border[0]} y = ${v.border[1]} }\n\t\ttilingCenter = ${KIT.cells?.[v.key]?.stretch ? 'no' : 'yes'}\n\t}`;
  staged.add(GFX_FILE, Buffer.from(`# The event window, layout C (modules/ui_event_window.mjs; data/ui/event_window_c.json), drawn by interface/eventwindow.gui.\nspriteTypes = {\n\tspriteType = {\n\t\tname = "${BODY_SPRITE}"\n\t\ttexturefile = "${texture}"\n\t}\n${vellum}\n}\n`));
  const line = { out: texture, sources: [`art/source/${rel}`], source: `art/source/${rel}`, sourceSha256: shaOf(bytes),
    ops: [`resize ${w} x ${h} (lanczos3)`, 'alpha set to full', `the black ground reached from the border (every channel under ${data.matte.threshold}) made transparent`, ...(data.picture.fit ? [`the frame's band (${data.picture.fit.band} px round the recess ${data.picture.fit.opening.join(', ')}) drawn pulled in onto the picture's box ${[...data.picture.at, ...data.picture.size].join(', ')}`] : []), 'dds A8R8G8B8, no mipmaps'], sha256: shaOf(dds) };
  staged.add(MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_event_window.mjs', files: [line] }, null, 1) + '\n'));
  return { textures: [texture], sprites: [BODY_SPRITE] };
}
