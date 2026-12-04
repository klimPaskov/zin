// The ZIN window kit (interface round 3, K156; data/ui/kit.json; docs/plans/interface_r3/kit.md): the carved walnut family every window
// is built from, after event window layout C. Each piece is cut from a generated sheet drawn on solid black (data/ui/kit.json `sheets`)
// at the boxes measured on that sheet (`cells`); this module only cuts, mattes the black ground reached from a cell's border, resizes,
// lays frames side by side and converts:
//   gfx/interface/zin/kit/<key>.dds      one texture per piece; a piece with states holds its frames left to right
//   interface/zin_kit.gfx                corneredTileSpriteType (border fixed, centre tiling) or spriteType per piece, with noOfFrames
//   interface/zin_kit.gui                scrollbarType zin_kit_vertical_slider, once its four pieces are shipped
//   art/source/<sheet>                   each sheet, staged for the asset provenance check
//   art/source/kit_manifest.json         one line per texture: its sheet, the cuts, both hashes
// Until a piece's own art is cut (its sheet's cells are measured), its sprite points at the nearest texture the mod already ships
// (`standin` in data/ui/kit.json: that texture's own size, border and frames), so every kit name is defined from the start and a window
// wired today takes the kit's look when the art lands, with no change to the window (the lead, docs/plans/interface_r3/kit_names.md).
//
//   kitGfx(defs)                            -> the .gfx text: one sprite per piece, from its own art or its stand-in
//   kitGui({ horizontal })                   -> the .gui text of the kit scrollbars (the horizontal one once its pieces are cut)
//   buildKit(staged, { data, file })         -> { shipped: [key], standin: [key], textures: [path] }
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { rawFile, GAME } from '../lib/paths.mjs';
import { ddsInfo } from '../lib/dds_info.mjs';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { matteDark } from './ui_topbar.mjs';
import { WINDOW_TOP } from './ui_layout.mjs';

export const DATA = JSON.parse(readFileSync(new URL('../data/ui/kit.json', import.meta.url), 'utf8'));
// The top bar's height (K174): every window opens at this y or lower and the map's top edge sits here; the window line of
// modules/ui_layout.mjs (WINDOW_TOP), re-exported. Read it, never write the number.
export const TOP_BAR_HEIGHT = WINDOW_TOP;
export const MANIFEST = 'art/source/kit_manifest.json';
export const GUI_FILE = 'interface/zin_kit.gui';
export const SCROLLBAR = 'zin_kit_vertical_slider';
// how far in from its container's right edge the vertical slider stands (kitGui)
export const SLIDER_OFFSET = 5;
export const HSCROLLBAR = 'zin_kit_horizontal_slider';
// A text box's scrollbar (owner answer 219): a text box takes a plain scrollbarType, never an extendedScrollbarType (kit.md, L13; the
// twentieth build crashed at load on the kit slider there), so the kit's text slider is the base game's standardtext_slider
// (interface/core.gui) key by key with the kit's track, thumb and arrows, the bar as wide as the kit's pieces (TEXT_SLIDER_W)
export const TEXT_SCROLLBAR = 'zin_kit_text_slider';
export const TEXT_SLIDER_W = 18;
// the scrollbar's track element: a transparent picture the technology module ships (modules/technologies.mjs, BLANK_TEXTURE)
export const SCROLL_RAIL = 'GFX_zin_technology_blank';
const shaOf = b => createHash('sha256').update(b).digest('hex');
const frameCount = p => (p.frames ?? [null]).length;
// the sprite of one state of a nine-slice with states (its first state keeps the piece's own name)
export const stateSprite = (p, state) => `${p.sprite}_${state}`;

// One sprite definition per piece: { sprite, kind, texture, size, border, frames, standin }.
export function kitGfx(defs) {
  const block = d => {
    const frames = d.frames > 1 ? `\n\t\tnoOfFrames = ${d.frames}` : '', note = d.standin ? '\t# stand-in until the kit art is cut\n' : '';
    if (d.kind === 'cornered') return `${note}\tcorneredTileSpriteType = {\n\t\tname = "${d.sprite}"\n\t\tsize = { x = ${d.size[0]} y = ${d.size[1]} }\n\t\ttexturefile = "${d.texture}"\n\t\tborderSize = { x = ${d.border[0]} y = ${d.border[1]} }\n\t\ttilingCenter = ${d.stretch ? 'no' : 'yes'}${frames}${d.effect ? `\n\t\teffectFile = "${d.effect}"` : ''}\n\t}`;
    return `${note}\tspriteType = {\n\t\tname = "${d.sprite}"\n\t\ttexturefile = "${d.texture}"${frames}${d.effect ? `\n\t\teffectFile = "${d.effect}"` : ''}\n\t}`;
  };
  return `# The ZIN window kit (modules/ui_kit.mjs; data/ui/kit.json; docs/plans/interface_r3/kit.md). Do not edit by hand.\nspriteTypes = {\n${defs.map(block).join('\n')}\n}\n`;
}

// A piece's sprite from its stand-in: the shipped texture's own size, border (a cornered piece without one keeps a quarter of each side)
// and frames.
export function standinDef(p) {
  const sd = p.standin, border = p.kind === 'cornered' ? (sd.border ?? sd.size.map(v => Math.floor(v / 4))) : undefined;
  return { sprite: p.sprite, kind: p.kind, texture: sd.texture, size: sd.size, border, frames: sd.frames ?? 1, standin: true };
}

// The kit scrollbar: the base game's right_vertical_slider (interface/core.gui, an extendedScrollbarType) key by key, with the kit's track,
// thumb and arrows. A plain scrollbarType takes another body (slider, track, leftbutton, rightbutton, maxValue, stepSize); this body under
// that type loaded a scrollbar with no step and crashed the game at load (build 12, SIGFPE). The kit's pieces are as wide as the bar (18 px),
// so they sit at 0 where the base game's 16 px pieces sit 2 or 3 px in: the arrows cover the bar's square ends, the thumb runs the bar's
// width. The track picture is the background alone; the track element draws nothing (SCROLL_RAIL), as a second copy of it doubled its
// edges 3 px apart and put its ends beside the arrows.
// The horizontal one (`horizontal`, once its pieces are cut) is the base game's bottom_horizontal_slider key by key in the same way: the
// track picture as its background, the 18 px arrows on its square ends, the thumb as tall as the bar.
export function kitGui({ horizontal = false } = {}) {
  return `# The ZIN window kit's scrollbars (modules/ui_kit.mjs). A window scrolls with verticalScrollbar = "${SCROLLBAR}"${horizontal ? ` and horizontalScrollbar = "${HSCROLLBAR}"` : ''}.
guiTypes = {
	extendedScrollbarType = {
		name = "${SCROLLBAR}"
		position = { x = -${SLIDER_OFFSET} y = 0 }
		size = { width = 18 height = 18 }
		startValue = 0
		orientation = upper_right
		origo = upper_right
		smooth_scrolling = 0.25

		background = {
			name = "Background"
			quadTextureSprite = "GFX_zin_kit_scroll_track"
		}
		slider = {
			name = "Slider"
			quadTextureSprite = "GFX_zin_kit_scroll_thumb"
			position = { x = 0 y = 0 }
		}
		track = {
			name = "Track"
			quadTextureSprite = "${SCROLL_RAIL}"
			position = { x = 0 y = 0 }
			alwaystransparent = yes
		}
		decreaseButton = {
			name = "Decrease"
			quadTextureSprite = "GFX_zin_kit_scroll_up"
			position = { x = 0 y = 0 }
		}
		increaseButton = {
			name = "Increase"
			quadTextureSprite = "GFX_zin_kit_scroll_down"
			position = { x = -18 y = -18 }
		}
	}
${horizontal ? `	extendedScrollbarType = {
		name = "${HSCROLLBAR}"
		position = { x = 0 y = -6 }
		size = { width = 18 height = 18 }
		tileSize = { width = 12 height = 12 }
		maxValue = 1
		minValue = 0
		stepSize = 0.01
		startValue = 0
		horizontal = yes
		orientation = lower_left
		origo = lower_left

		background = {
			name = "Background"
			quadTextureSprite = "GFX_zin_kit_scroll_track_h"
		}
		slider = {
			name = "Slider"
			quadTextureSprite = "GFX_zin_kit_scroll_thumb_h"
			position = { x = 0 y = 0 }
		}
		track = {
			name = "Track"
			quadTextureSprite = "${SCROLL_RAIL}"
			position = { x = 0 y = 0 }
			alwaystransparent = yes
		}
		decreaseButton = {
			name = "Decrease"
			quadTextureSprite = "GFX_zin_kit_scroll_left"
			position = { x = 0 y = 0 }
		}
		increaseButton = {
			name = "Increase"
			quadTextureSprite = "GFX_zin_kit_scroll_right"
			position = { x = -18 y = -18 }
		}
	}
` : ''}
	scrollbarType = {
		name = "${TEXT_SCROLLBAR}"
		slider = "zin_kit_text_thumb"
		track = "zin_kit_text_track"
		leftbutton = "zin_kit_text_down"
		rightbutton = "zin_kit_text_up"
		size = { x = ${TEXT_SLIDER_W} y = ${TEXT_SLIDER_W} }
		position = { x = 0 y = 0 }
		priority = 100
		borderSize = { x = ${TEXT_SLIDER_W} y = ${TEXT_SLIDER_W} }
		maxValue = 1
		minValue = 0
		stepSize = 8
		startValue = 0
		horizontal = 0

		guiButtonType = {
			name = "zin_kit_text_thumb"
			quadTextureSprite = "GFX_zin_kit_scroll_thumb"
			position = { x = 0 y = 0 }
		}
		guiButtonType = {
			name = "zin_kit_text_track"
			quadTextureSprite = "GFX_zin_kit_scroll_track"
			position = { x = ${TEXT_SLIDER_W} y = ${TEXT_SLIDER_W} }
		}
		guiButtonType = {
			parent = "zin_kit_text_thumb"
			name = "zin_kit_text_up"
			quadTextureSprite = "GFX_zin_kit_scroll_up"
			position = { x = 0 y = 0 }
		}
		guiButtonType = {
			parent = "zin_kit_text_thumb"
			name = "zin_kit_text_down"
			quadTextureSprite = "GFX_zin_kit_scroll_down"
			position = { x = 0 y = 120 }
		}
	}
}
`;
}

// The first `l` and last `r` columns of a box of a sheet, side by side: a PNG of (l + r) x box.height. The two parts meet in a linear
// cross-fade over `fade` columns (each part reaches fade / 2 past the join), so a light that falls across the long piece leaves no step.
export async function joinEnds(bytes, box, [l, r], fade = 24) {
  const h = box.height, half = fade / 2, W = l + r;
  const part = async (left, width) => sharp(bytes).extract({ left, top: box.top, width, height: h }).ensureAlpha().raw().toBuffer();
  const L = await part(box.left, l + half), R = await part(box.left + box.width - r - half, r + half);
  const out = Buffer.alloc(W * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) {
    const lx = x, rx = x - (l - half), wL = x < l - half ? 1 : x >= l + half ? 0 : (l + half - x) / fade;
    for (let ch = 0; ch < 4; ch++) {
      const a = lx < l + half ? L[(y * (l + half) + lx) * 4 + ch] : 0, b = rx >= 0 ? R[(y * (r + half) + rx) * 4 + ch] : 0;
      out[(y * W + x) * 4 + ch] = Math.round(a * wL + b * (1 - wL));
    }
  }
  return sharp(out, { raw: { width: W, height: h, channels: 4 } }).png().toBuffer();
}

// One frame of a piece laid as a nine-slice at another size: the piece's corners (`border`, in the piece's pixels) drawn at `to`, its edges
// and middle stretched between them; `hollow` leaves the middle out (a rim laid over something). Returns raw RGBA at w x h.
export async function nineAt(px, [pw, ph], [bx, by], [w, h], [tx, ty], hollow = false) {
  const out = Buffer.alloc(w * h * 4), sx = [0, bx, pw - bx, pw], sy = [0, by, ph - by, ph], dx = [0, tx, w - tx, w], dy = [0, ty, h - ty, h];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
    const sw = sx[i + 1] - sx[i], sh = sy[j + 1] - sy[j], dw = dx[i + 1] - dx[i], dh = dy[j + 1] - dy[j];
    if (sw <= 0 || sh <= 0 || dw <= 0 || dh <= 0 || (hollow && i === 1 && j === 1)) continue;
    const part = await sharp(px, { raw: { width: pw, height: ph, channels: 4 } }).extract({ left: sx[i], top: sy[j], width: sw, height: sh }).resize(dw, dh, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer();
    for (let y = 0; y < dh; y++) part.copy(out, ((dy[j] + y) * w + dx[i]) * 4, y * dw * 4, (y + 1) * dw * 4);
  }
  return out;
}

// `over`: src (raw RGBA, sw x sh) laid over dst (raw RGBA, dw wide) at x, y, by its alpha.
function over(dst, dw, src, sw, sh, x, y) {
  for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) {
    const s = (j * sw + i) * 4, d = ((y + j) * dw + x + i) * 4, a = src[s + 3] / 255, b = dst[d + 3] / 255, o = a + b * (1 - a);
    if (!a) continue;
    for (let c = 0; c < 3; c++) dst[d + c] = Math.round((src[s + c] * a + dst[d + c] * b * (1 - a)) / o);
    dst[d + 3] = Math.round(o * 255);
  }
}

// One glyph of a sheet of free-standing glyphs on transparency, in a grid: the cell cut to the bounds of its opaque pixels and fitted
// inside w x h, centred. Returns raw RGBA at w x h.
export async function glyphAt(bytes, [cols, rows], k, [w, h]) {
  const meta = await sharp(bytes).metadata(), cw = Math.floor(meta.width / cols), ch = Math.floor(meta.height / rows);
  const cell = await sharp(bytes).extract({ left: (k % cols) * cw, top: Math.floor(k / cols) * ch, width: cw, height: ch }).ensureAlpha().raw().toBuffer();
  let x0 = cw, y0 = ch, x1 = -1, y1 = -1;
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (cell[(y * cw + x) * 4 + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) throw new Error(`glyph ${k + 1}: an empty cell`);
  return sharp(cell, { raw: { width: cw, height: ch, channels: 4 } }).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .resize(w, h, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }).raw().toBuffer();
}

// The rule pass (the lead, 17 November 2026): `rules` in kit.json name a base chrome sprite and the kit piece that takes it by rule (the
// court lane's kitSwaps choices, made global). Each rule becomes an engine entry for the sprite's texture at the base file's size, frames
// and mip levels (the base game's inventory and the installed file): frame k of the base strip takes the piece's frame frames[k] (by
// default frame k, or the piece's last), laid as a nine-slice at the piece's own border (a button piece at a third of its size) scaled to
// `to` (by default the border, at most a third of the frame). A texture an engine entry already writes is left to it.
const INVENTORY = new URL('../data/ui/vanilla_inventory.json', import.meta.url);
const SMALL_PIECES = new Set(['tablet', 'tablet_small', 'tab', 'tab_engine']);
let invCache = null;
export function ruleEntries(data = DATA, { inventory = null, game = GAME } = {}) {
  const list = data.rules?.list ?? [];
  if (!list.length) return [];
  invCache ??= inventory ?? JSON.parse(readFileSync(INVENTORY, 'utf8'));
  const inv = new Map(invCache.sprites.map(s => [s.name, s])), have = new Set((data.engine ?? []).map(e => e.texture)), out = [];
  const wellBorder = data.pieces.find(q => q.key === 'well')?.border ?? [14, 12], hasGround = data.pieces.some(q => q.key === 'ground');
  const rim = data.rules?.rim ?? [6, 6];
  for (const r of list) {
    const s = inv.get(r.sprite), p = data.pieces.find(q => q.key === r.piece);
    if (!s) throw new Error(`kit rules: ${r.sprite} is not a base sprite`);
    if (!p) continue;   // a piece this data does not have (a test's own pieces) leaves the rule waiting, as an engine entry's missing cut does
    if (have.has(s.texture) || out.some(e => e.texture === s.texture)) continue;
    const n = s.frames || 1, w = Math.round(s.width / n), h = s.height, pf = (p.frames ?? [0]).length;
    const src = p.border ?? [Math.floor(p.size[0] / 3), Math.floor(p.size[1] / 3)];
    // a control under `rules.small.height` (about 30 px; the lead, 17 November 2026, K183) takes a plain thin line: the piece's ends drawn
    // at `small.to`, so no end ornament shows (a rule's `smallTo` sets its own)
    const small = data.rules?.small, isSmall = small && SMALL_PIECES.has(r.piece) && h < small.height;
    const to = isSmall ? (r.smallTo ?? small.to) : r.to ?? [Math.max(1, Math.min(src[0], Math.floor(w / 3))), Math.max(1, Math.min(src[1], Math.floor(h / 3)))];
    const baseFile = `${game}/${s.texture}`, base = existsSync(baseFile) ? ddsInfo(readFileSync(baseFile)) : null;
    // A ground (the well, or a window `body`; the lead's rulings of 17 November 2026): the kit's woad cloth tiled with no direction, never
    // the well's middle stretched (a stretched 12 px middle bakes vertical streaks the engine then repeats), and the well's rim over it
    // drawn thin (`rules.rim`, a gilt line of 4 to 6 px with small corners; a rule's `to` sets its own). Under a base nine-slice whose middle
    // the engine repeats, the cloth is laid at the period of that middle and in phase with it.
    const ground = hasGround && (r.piece === 'well' || r.body);
    const [bx, by] = s.borderSize ?? [0, 0], mw = w - 2 * bx, mh = h - 2 * by, period = s.borderSize && mw > 0 && mh > 0 ? [mw, mh] : null;
    const rimTo = r.to ?? rim, thin = [Math.max(1, Math.min(rimTo[0], Math.floor(w / 3))), Math.max(1, Math.min(rimTo[1], Math.floor(h / 3)))];
    out.push({ texture: s.texture, family: 'rules', rule: r.sprite, about: `the rule pass: ${r.sprite} takes the kit's ${ground ? 'woad ground under the well\'s thin rim' : r.piece}${r.why ? ` (${r.why})` : ''}`, size: [w, h],
      ...(base?.mips > 1 ? { mips: base.mips } : {}), ...(n * w !== s.width ? { width: s.width } : {}),
      // a rim of 0 (`to` [0, 0]: a window drawing the sprite keeps a child within 4 px of its edge, where no gilt line fits) leaves the plain
      // ground; `shift` moves the cloth's phase so two same-size grounds are not the same bytes
      frames: [...Array(n).keys()].map(k => ground
        ? [{ piece: 'ground', frame: 0, tile: true, tileTo: period ?? [128, 128], phase: [(period ? bx : 0) + (r.shift ?? 0), (period ? by : 0) + (r.shift ?? 0)] },
          ...(rimTo[0] > 0 && rimTo[1] > 0 ? [{ piece: 'well', frame: 0, border: wellBorder, to: thin, hollow: true }] : [])]
        : [{ piece: r.piece, frame: r.frames?.[k] ?? Math.min(k, pf - 1), border: src, to, ...(r.hollow ? { hollow: true } : {}) }]) });
  }
  return out;
}

export async function buildKit(staged, { data = DATA, file = rawFile } = {}) {
  const cells = data.cells ?? {}, shipped = [], standin = [], textures = [], lines = [], sheetsUsed = new Map(), defs = [], cut = new Map(), stateFiles = new Map();   // stateFiles: sha256 -> the texture of a per-state nine-slice already written
  for (const p of data.pieces) {
    const c = cells[p.key];
    if (!c || !existsSync(file(c.file))) {
      if (p.standin) { defs.push(standinDef(p)); standin.push(p.key); }
      continue;
    }
    const bytes = sheetsUsed.get(c.file) ?? readFileSync(file(c.file));
    sheetsUsed.set(c.file, bytes);
    // `canvas`: the texture is larger than the piece's size (the sprite keeps the piece's size as its default): the piece is cut at its
    // size and laid out at the canvas as the engine lays the nine-slice (its border at its own size), so the middle the engine stretches is
    // wide and a field laid into it (`panel`) keeps its figure at near its own scale in a large window
    const n = frameCount(p), [w, h] = c.canvas ?? p.size;
    if (c.boxes.length !== n) throw new Error(`kit ${p.key}: ${c.boxes.length} boxes for ${n} frames`);
    const strip = Buffer.alloc(w * n * h * 4);
    for (const [k, box] of c.boxes.entries()) {
      // `ends`: the first and last source columns of the box joined, a short piece cut from a long one with its carved ends whole
      const src = c.ends ? await joinEnds(bytes, box, c.ends) : bytes, cropBox = c.ends ? { left: 0, top: 0, width: c.ends[0] + c.ends[1], height: box.height } : box;
      const big = await sharp(src).extract(cropBox).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const cut = c.matte === false ? big.data : matteDark(big.data, big.info.width, big.info.height, c.matte ?? data.matte ?? 40);
      let { data: px } = await sharp(cut, { raw: { width: big.info.width, height: big.info.height, channels: 4 } }).resize(p.size[0], p.size[1], { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer({ resolveWithObject: true });
      if (c.canvas) px = await nineAt(px, p.size, p.border, [w, h], p.border);
      // `centre`: the piece's dark field laid from a seamless tile of another sheet. Inside `inset` (the gilded inner rule), every pixel
      // darker than `under` (the field, not the carving or the rule) takes the tile's pixel, the tile sized to the nine-slice middle and
      // laid in phase with it, so the engine's tiled middle continues the field the border band shows: no step at the border line.
      if (c.centre) {
        const cb = readFileSync(file(c.centre.file)), mw = w - 2 * p.border[0], mh = h - 2 * p.border[1];
        const tile = await sharp(cb).resize(mw, mh, { fit: 'fill', kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer();
        const [ix, iy] = c.centre.inset, under = c.centre.under;
        for (let y = iy; y < h - iy; y++) for (let x = ix; x < w - ix; x++) {
          const i = (y * w + x) * 4;
          if (0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2] >= under) continue;
          const tx = (((x - p.border[0]) % mw) + mw) % mw, ty = (((y - p.border[1]) % mh) + mh) % mh;
          tile.copy(px, i, (ty * mw + tx) * 4, (ty * mw + tx) * 4 + 4);
        }
        sheetsUsed.set(c.centre.file, cb);
      }
      // `field` (one frame): the field inside the frame's rule (`inset`, output pixels) laid from the box's own source columns `from`
      // (a band where the colour is even), stretched to the inside width at the box's full height, so a state whose colour fades out
      // toward the ends of the sheet's long piece reaches the border at every width
      // `panel`: the field laid from a carved panel of another sheet (kit_frame_panel: a raised margin, a gilt bead, a recessed inner panel),
      // the panel laid as a nine-slice over the field's rectangle (inside `inset`), its margin and bead (`border`, in the panel's pixels)
      // drawn at `to`; inside the inset every pixel darker than `under` (the field, not the carving or the rule) takes the panel's pixel,
      // opaque (the panel's own alpha, 204 to 251 from the provider, is not kept)
      if (c.panel) {
        const pb = sheetsUsed.get(c.panel.file) ?? readFileSync(file(c.panel.file)), [ix, iy] = c.panel.inset, fw = w - 2 * ix, fh = h - 2 * iy;
        sheetsUsed.set(c.panel.file, pb);
        const src = await sharp(pb).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        const laid = await nineAt(src.data, [src.info.width, src.info.height], c.panel.border, [fw, fh], c.panel.to);
        for (let y = iy; y < h - iy; y++) for (let x = ix; x < w - ix; x++) {
          const i = (y * w + x) * 4;
          if (0.3 * px[i] + 0.59 * px[i + 1] + 0.11 * px[i + 2] >= c.panel.under) continue;
          laid.copy(px, i, ((y - iy) * fw + x - ix) * 4, ((y - iy) * fw + x - ix) * 4 + 3);
          px[i + 3] = 255;
        }
      }
      if (box.field) {
        const [x0, x1] = box.field.from, [ix, iy] = box.field.inset, iw = w - 2 * ix;
        const band = await sharp(bytes).extract({ left: x0, top: box.top, width: x1 - x0, height: box.height }).ensureAlpha().resize(iw, h, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer();
        for (let y = iy; y < h - iy; y++) band.copy(px, (y * w + ix) * 4, (y * iw) * 4, (y * iw + iw) * 4);
      }
      for (let y = 0; y < h; y++) px.copy(strip, (y * w * n + k * w) * 4, y * w * 4, (y + 1) * w * 4);
    }
    cut.set(p.key, { strip, w, h, n, file: c.file, sha: shaOf(bytes) });
    const tex = `${data.dir}/${p.key}.dds`, dds = ddsA8R8G8B8Mips(strip, w * n, h);
    staged.add(tex, dds);
    textures.push(tex); shipped.push(p.key);
    // `stretch`: the middle is stretched, not tiled (a plate, tablet, tab, row or bar has rails and a light along it that a repeat breaks)
    if (p.kind === 'cornered' && n > 1) {
      // The engine does not pick a frame of a nine-slice (build 13: a two-frame tab drew its first frame in both states, a four-frame
      // tablet was cut as one picture across its frames). So a nine-slice with states ships one single-frame nine-slice per state: the
      // piece's own name draws its first state, with the base game's button shader (hover and press) when it is pressed; the others are
      // GFX_zin_kit_<piece>_<state>. The strip stays at <piece>.dds for a plain sprite of its frames at its exact size (an engine tab).
      for (const [k, state] of p.frames.entries()) {
        const one = Buffer.alloc(w * h * 4);
        for (let y = 0; y < h; y++) strip.copy(one, y * w * 4, (y * w * n + k * w) * 4, (y * w * n + (k + 1) * w) * 4);
        // a state whose picture another piece already wrote (the engine-ordered tab's states are the tab's) draws that texture: no twin file
        const d1 = ddsA8R8G8B8Mips(one, w, h), same = stateFiles.get(shaOf(d1)), t1 = same ?? `${data.dir}/${p.key}_${state}.dds`;
        if (!same) { stateFiles.set(shaOf(d1), t1); staged.add(t1, d1); textures.push(t1); }
        defs.push({ sprite: k === 0 ? p.sprite : stateSprite(p, state), kind: 'cornered', texture: t1, size: p.size, border: p.border, frames: 1, stretch: c.stretch === true, effect: k === 0 && p.frames.includes('hover') ? 'gfx/FX/buttonstate.lua' : null });
        if (!same) lines.push({ out: t1, sources: [`art/source/${c.file}`], source: `art/source/${c.file}`, sourceSha256: shaOf(bytes), ops: [`frame ${k + 1} (${state}) of ${tex}`, 'dds A8R8G8B8, no mipmaps'], sha256: shaOf(d1) });
      }
      defs.push({ sprite: `${p.sprite}_frames`, kind: 'sprite', texture: tex, frames: n });
    } else defs.push({ sprite: p.sprite, kind: p.kind, texture: tex, size: p.size, border: p.border, frames: n, stretch: c.stretch === true });
    // the canvas texture is cut (`cut`) at the canvas: an engine entry's layer reads its border in the piece's pixels, which the canvas keeps
    lines.push({ out: tex, sources: [`art/source/${c.file}`, ...(c.centre ? [`art/source/${c.centre.file}`] : []), ...(c.panel ? [`art/source/${c.panel.file}`] : [])], source: `art/source/${c.file}`, sourceSha256: shaOf(bytes),
      ops: [...c.boxes.map((b, k) => `frame ${k + 1}: crop ${b.left},${b.top} ${b.width} x ${b.height}${c.ends ? ` keeping its first ${c.ends[0]} and last ${c.ends[1]} columns side by side` : ''}${b.field ? `; its field inside ${b.field.inset.join(' x ')} laid from source columns ${b.field.from.join(' to ')} stretched to the inside width` : ''}`), c.matte === false ? 'no matte (the sheet carries its own transparency)' : 'the black ground reached from the border made transparent', `resize ${p.size[0]} x ${p.size[1]} each (lanczos3)`,
        ...(c.canvas ? [`laid out at ${w} x ${h} as a nine-slice, its ${p.border.join(' x ')} border at its own size (lanczos3)`] : []),
        ...(c.centre ? [`inside the inset ${c.centre.inset.join(' x ')}, the pixels darker than ${c.centre.under} laid from art/source/${c.centre.file} (resized to the ${w - 2 * p.border[0]} x ${h - 2 * p.border[1]} middle, in phase with it)`] : []),
        ...(c.panel ? [`inside the inset ${c.panel.inset.join(' x ')}, the pixels darker than ${c.panel.under} laid opaque from art/source/${c.panel.file} as a nine-slice over the field (its ${c.panel.border.join(' x ')} border drawn at ${c.panel.to.join(' x ')}; lanczos3)`] : []),
        ...(c.ends ? ['the two ends joined in a 24 px cross-fade'] : []), `dds A8R8G8B8, ${n} frame${n > 1 ? 's' : ''}, no mipmaps`], sha256: shaOf(dds) });
  }
  // `engine`: base-game textures the engine names (the map-mode column), composed from the kit's pieces at the base game's size and
  // written at the base game's path, so its own sprites draw them (ui_plan.mjs KIT_TEXTURES gives these rows to the kit, not the reskin).
  // A piece frame is laid as a nine-slice (`border` in the piece's pixels, drawn at `to`); with `glyphs`, one frame per glyph of that sheet,
  // each glyph fitted inside `inset` and laid over the ground.
  // `hold`: an entry whose art awaits the lead's look is not written; the reskin keeps the texture (ui_plan.mjs KIT_TEXTURES)
  // `frames`: a texture with states, each frame a list of layers laid in order (a layer is { piece, frame, border, to, at }, as an entry).
  // One layer: frame `frame` of a piece laid as a nine-slice; `at` [x, y, w, h] lays it in that box of a transparent texture (a socket the
  // engine overlaps with the next one, a well inside a ground). Returns the w x h layer, its piece's cut and the op line.
  const layerOf = async (l, w, h) => {
    // `image`: a transparent picture of art/source (a mark over a ground: the blocked decision's stamp), cut to its drawing (alpha over 24)
    // and fitted inside its `at` box, centred (lanczos3)
    if (l.image) {
      // a picture that is not there (a test's own sheet folder) leaves the entry unwritten, as a piece without its cut does
      if (!sheetsUsed.has(l.image) && !existsSync(file(l.image))) return null;
      const bytes = sheetsUsed.get(l.image) ?? readFileSync(file(l.image));
      sheetsUsed.set(l.image, bytes);
      const [ax, ay, aw, ah] = l.at;
      // `grid` and `cell`: one glyph of a sheet of glyphs on transparency (the kit's gilt plus of kit_slot_glyphs, an emblem of
      // kit_tray_glyphs), cut to its opaque bounds and fitted inside the box, centred (glyphAt)
      if (l.grid) {
        const g = await glyphAt(bytes, l.grid, l.cell, [aw, ah]), px = Buffer.alloc(w * h * 4);
        for (let y = 0; y < ah; y++) g.copy(px, ((ay + y) * w + ax) * 4, y * aw * 4, (y + 1) * aw * 4);
        return { px, pc: { file: l.image, sha: shaOf(bytes) }, op: `glyph ${l.cell + 1} of the ${l.grid.join(' x ')} grid of art/source/${l.image}, cut to its opaque bounds (alpha over 24) and fitted inside ${aw} x ${ah} at ${ax},${ay} (lanczos3)` };
      }
      // `box` [x0, y0, x1, y1]: that box of the sheet resized to fill the `at` box (the army tray's plinths: the top bar's lower tier and
      // its carved end), mirrored left to right with `mirror`; alpha under 40 cleared, as the top bar cuts its pieces
      if (l.box) {
        const [x0, y0, x1, y1] = l.box;
        let img = sharp(bytes).extract({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }).resize(aw, ah, { fit: 'fill', kernel: 'lanczos3' });
        if (l.mirror) img = img.flop();
        const fit = await img.ensureAlpha().raw().toBuffer(), px = Buffer.alloc(w * h * 4);
        for (let i = 3; i < fit.length; i += 4) if (fit[i] < 40) fit[i] = 0;
        for (let y = 0; y < ah; y++) fit.copy(px, ((ay + y) * w + ax) * 4, y * aw * 4, (y + 1) * aw * 4);
        return { px, pc: { file: l.image, sha: shaOf(bytes) }, op: `crop ${l.box.join(',')} of art/source/${l.image}, resized to ${aw} x ${ah} (lanczos3)${l.mirror ? ', mirrored' : ''}, alpha under 40 cleared, at ${ax},${ay}` };
      }
      const solid = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), { width: iw, height: ih } = solid.info;
      let x0 = iw, y0 = ih, x1 = -1, y1 = -1;
      for (let y = 0; y < ih; y++) for (let x = 0; x < iw; x++) if (solid.data[(y * iw + x) * 4 + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const fit = await sharp(bytes).extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 }).resize(aw, ah, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer();
      const px = Buffer.alloc(w * h * 4);
      for (let y = 0; y < ah; y++) fit.copy(px, ((ay + y) * w + ax) * 4, y * aw * 4, (y + 1) * aw * 4);
      return { px, pc: { file: l.image, sha: shaOf(bytes) }, op: `art/source/${l.image} cut to its drawing (alpha over 24) and fitted inside ${aw} x ${ah} at ${ax},${ay} (lanczos3)` };
    }
    const pc = cut.get(l.piece), p = data.pieces.find(q => q.key === l.piece);
    // a piece without the layer's frame (a test's own two-frame pieces) leaves the entry unwritten, as a piece without its cut does
    if (!pc || (l.frame ?? 0) >= pc.n) return null;
    const one = Buffer.alloc(pc.w * pc.h * 4);
    for (let y = 0; y < pc.h; y++) pc.strip.copy(one, y * pc.w * 4, (y * pc.w * pc.n + l.frame * pc.w) * 4, (y * pc.w * pc.n + (l.frame + 1) * pc.w) * 4);
    const [ax, ay, aw, ah] = l.at ?? [0, 0, w, h];
    // `tile`: a seamless piece (the cloth) repeated at its own size from the box's corner, never resized, so its weave keeps its scale;
    // `tileTo` [w, h] resizes the tile first and `phase` [x, y] starts a whole tile there: a ground under a base nine-slice whose middle the
    // engine repeats (tilingCenter) is laid at the period of that middle and in phase with it, so the engine's repeat shows no seam
    let laid;
    if (l.tile) {
      const [tw, th] = l.tileTo ?? [pc.w, pc.h], [fx, fy] = l.phase ?? [0, 0];
      const t = l.tileTo ? await sharp(one, { raw: { width: pc.w, height: pc.h, channels: 4 } }).resize(tw, th, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer() : one;
      laid = Buffer.alloc(aw * ah * 4);
      for (let y = 0; y < ah; y++) for (let x = 0; x < aw; x++) {
        const sx = (((x - fx) % tw) + tw) % tw, sy = (((y - fy) % th) + th) % th;
        t.copy(laid, (y * aw + x) * 4, (sy * tw + sx) * 4, (sy * tw + sx) * 4 + 4);
      }
    } else laid = await nineAt(one, [pc.w, pc.h], l.border, [aw, ah], l.to, l.hollow === true);
    const px = l.at ? Buffer.alloc(w * h * 4) : laid;
    if (l.at) for (let y = 0; y < ah; y++) laid.copy(px, ((ay + y) * w + ax) * 4, y * aw * 4, (y + 1) * aw * 4);
    const how = l.tile ? (l.tileTo ? `resized to ${l.tileTo.join(' x ')} (lanczos3) and tiled from ${(l.phase ?? [0, 0]).join(',')} over ${aw} x ${ah}` : `tiled at its own size over ${aw} x ${ah}`) : `laid as a nine-slice at ${aw} x ${ah}`;
    return { px, pc, op: `frame ${l.frame + 1} (${p.frames?.[l.frame] ?? 'the piece'}) of the kit piece ${l.piece} (${pc.w} x ${pc.h}) ${how}${l.at ? ` at ${ax},${ay} of a transparent ${w} x ${h}` : ''}${l.tile ? '' : `, its ${l.border.join(' x ')} border drawn at ${l.to.join(' x ')}${l.hollow ? ', its middle left out' : ''} (lanczos3)`}` };
  };
  for (const e of [...(data.engine ?? []), ...ruleEntries(data)].filter(e => !e.hold)) {
    // `clear`: no kit piece under the glyphs (the fleets' mission glyphs stand free, the lead, 17 November 2026: no discs)
    const [w, h] = e.size, stack = e.clear ? [[]] : (e.frames ?? [[e]]), frames = [], sourceSet = new Set(), ops = [];
    let first = null, missing = false;
    for (const [k, layers] of stack.entries()) {
      const fr = Buffer.alloc(w * h * 4);
      for (const l of layers) {
        const L = await layerOf(l, w, h);
        if (!L) { missing = true; break; }
        over(fr, w, L.px, w, h, 0, 0);
        sourceSet.add(`art/source/${L.pc.file}`); first ??= L.pc;
        ops.push(`${stack.length > 1 ? `frame ${k + 1}: ` : ''}${L.op}`);
      }
      frames.push(fr);
    }
    // a clear entry has no piece to miss: like an entry whose piece is not cut, it waits while its glyph sheet is absent
    if (missing || (e.clear && !sheetsUsed.has(e.glyphs.file) && !existsSync(file(e.glyphs.file)))) continue;
    const pc = first, sources = [...sourceSet], ground = frames[0];
    let strip = ground, n = frames.length;
    if (n > 1) {
      strip = Buffer.alloc(w * n * h * 4);
      for (const [k, fr] of frames.entries()) for (let y = 0; y < h; y++) fr.copy(strip, (y * w * n + k * w) * 4, y * w * 4, (y + 1) * w * 4);
    }
    if (e.glyphs) {
      const gb = sheetsUsed.get(e.glyphs.file) ?? readFileSync(file(e.glyphs.file)), [gx, gy] = e.glyphs.inset, gw = w - 2 * gx, gh = h - 2 * gy;
      sheetsUsed.set(e.glyphs.file, gb);
      // `pick`: only these glyphs of the grid, one frame each (the medal button takes the plus of kit_slot_glyphs alone)
      const pick = e.glyphs.pick ?? [...Array(e.glyphs.grid[0] * e.glyphs.grid[1]).keys()];
      n = pick.length;
      strip = Buffer.alloc(w * n * h * 4);
      // a pick may name a glyph of another sheet ({ file, grid, cell }: a redrawn glyph, the fleets' convoy raiding and reserve fleet)
      // each glyph on its own ground where the entry gives one frame per glyph (a toggle's resting and chosen plate), else on the first
      // (the twenty-third build: every glyph was laid on the first ground, so a chosen toggle showed its resting plate)
      for (let k = 0; k < n; k++) {
        const frame = Buffer.from(frames.length === n ? frames[k] : ground), p = pick[k];
        if (p !== null && typeof p === 'object') {
          const ob = sheetsUsed.get(p.file) ?? readFileSync(file(p.file));
          sheetsUsed.set(p.file, ob);
          if (!sources.includes(`art/source/${p.file}`)) sources.push(`art/source/${p.file}`);
          over(frame, w, await glyphAt(ob, p.grid, p.cell, [gw, gh]), gw, gh, gx, gy);
        } else if (p !== null) over(frame, w, await glyphAt(gb, e.glyphs.grid, p, [gw, gh]), gw, gh, gx, gy);   // null: an empty frame
        for (let y = 0; y < h; y++) frame.copy(strip, (y * w * n + k * w) * 4, y * w * 4, (y + 1) * w * 4);
      }
      sources.unshift(`art/source/${e.glyphs.file}`);
      const pickText = i => i === null ? 'none' : typeof i === 'object' ? `glyph ${i.cell + 1} of the ${i.grid.join(' x ')} grid of art/source/${i.file}` : String(i + 1);
      ops.push(`${n} frames: glyph${e.glyphs.pick ? `s ${e.glyphs.pick.map(pickText).join(", ")}` : " k"} of the ${e.glyphs.grid.join(' x ')} grid of art/source/${e.glyphs.file}, cut to its opaque bounds (alpha over 24), fitted inside ${gw} x ${gh} (lanczos3) and laid over the ground at ${gx},${gy}`);
    }
    // `width`: a base file wider than its frames (army_group_back_bg.dds: two frames of 87 in a file of 175), the strip padded with clear
    // columns on the right to that width, so the file keeps the base shape and each frame its place
    let SW = w * n;
    if (e.width && e.width > SW) { const pad = Buffer.alloc(e.width * h * 4); for (let y = 0; y < h; y++) strip.copy(pad, y * e.width * 4, y * SW * 4, (y + 1) * SW * 4); strip = pad; ops.push(`padded with clear columns to the base width ${e.width}`); SW = e.width; }
    // `mips`: the base file's mip levels (the asset check holds a replaced base file to its shape); none unless the entry names them
    const levels = e.mips ?? 1, dds = ddsA8R8G8B8Mips(strip, SW, h, levels);
    staged.add(e.texture, dds); textures.push(e.texture);
    // `noDisable`: a twin sprite of the texture with the no-disable shader, for a slot the engine draws disabled (the tray's empty slots:
    // the button shader greys a disabled button whole, the nineteenth build); the windows name the twin (military_ui.json swaps)
    if (e.noDisable) defs.push({ sprite: e.noDisable, kind: 'sprite', texture: e.texture, frames: n, effect: 'gfx/FX/buttonstate_nodownordisableeffect.lua' });
    // `sprite`: a texture of the kit's own (not a base file's) gets its sprite in the kit's .gfx (the air toolbar's own controls, where the
    // base sprite is shared with land and sea windows; the lead, 17 November 2026)
    // an engine entry's own sprite: a plain sprite, or with `cornered` [x, y] a nine-slice the engine lays at the size of what draws it (the
    // thin frame of the large work windows: the kit frame's 96 px border drawn at 24 px; the lead, 18 November 2026)
    // `effect`: the sprite's shader (gfx/FX/buttonstate.lua: a button that lights under the pointer, the division list's rows)
    if (e.sprite) defs.push(e.cornered ? { sprite: e.sprite, kind: 'cornered', texture: e.texture, size: e.size, border: e.cornered, stretch: true, frames: n } : { sprite: e.sprite, kind: 'sprite', texture: e.texture, frames: n, ...(e.effect ? { effect: e.effect } : {}) });
    // each source with its own hash: the first is the glyph sheet where the entry lays glyphs, else the first piece's sheet (the twenty-first
    // build: a glyph entry recorded its plate's hash as its glyph sheet's)
    const srcSha = src => { const f = src.replace(/^art\/source\//, ''); return sheetsUsed.has(f) ? shaOf(sheetsUsed.get(f)) : null; };
    lines.push({ out: e.texture, sources, sourcesSha256: sources.map(srcSha), source: sources[0], sourceSha256: srcSha(sources[0]) ?? pc?.sha, ops: [...ops, `dds A8R8G8B8, ${n} frame${n > 1 ? 's' : ''}, ${levels > 1 ? `${levels} mip levels (box-filtered)` : 'no mipmaps'}`], sha256: shaOf(dds) });
  }
  // `kept`: accepted sources the kit retired from the build (a picture an engine entry replaced) stay in art/source: staged as they are,
  // nothing cut from them, refused when their bytes differ from the recorded hash
  for (const k of data.kept ?? []) {
    if (sheetsUsed.has(k.file) || !existsSync(file(k.file))) continue;
    const bytes = readFileSync(file(k.file));
    if (shaOf(bytes) !== k.sha256) throw new Error(`kit: kept source ${k.file} is ${shaOf(bytes).slice(0, 12)}, data/ui/kit.json records ${k.sha256.slice(0, 12)}`);
    sheetsUsed.set(k.file, bytes);
  }
  // a source another module has already staged (a pictogram laid on a kit plate) is staged once; differing bytes are a fault
  for (const [rel, bytes] of sheetsUsed) {
    const to = `art/source/${rel}`, had = staged.files?.get(to);
    if (had) { if (!had.equals(bytes)) throw new Error(`kit: ${to} is staged twice with different bytes`); continue; }
    staged.add(to, bytes);
  }
  staged.add(data.gfx, Buffer.from(kitGfx(defs)));
  if (shipped.length) {
    staged.add(MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_kit.mjs', files: lines.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  }
  const defined = new Set(defs.map(d => d.sprite));
  if (['GFX_zin_kit_scroll_track', 'GFX_zin_kit_scroll_thumb', 'GFX_zin_kit_scroll_up', 'GFX_zin_kit_scroll_down'].every(n => defined.has(n))) staged.add(GUI_FILE, Buffer.from(kitGui({ horizontal: ['GFX_zin_kit_scroll_track_h', 'GFX_zin_kit_scroll_thumb_h', 'GFX_zin_kit_scroll_left', 'GFX_zin_kit_scroll_right'].every(n => defined.has(n)) })));
  return { shipped, standin, textures };
}

// ---------------------------------------------------------------------------------------------------- the well and its slider (`wellScroll`)
// The kit slider spans its whole container (SLIDER_OFFSET px in from the container's right edge, 18 px wide, its arrow plates at the head and the
// foot), and a well the container draws as its own ground has a carved rim about WELL_RIM px thick, so the slider's arrow plates lay on the
// rim, off the well's gilt line by a pixel or two (measured on the 1x render, 23 November 2026). A scrolling container whose ground is a kit
// well therefore takes the plate-and-inset form: the well becomes a sibling plate of its own (same sprite, place and size, drawn first) and the
// container, now without a ground, stands inset inside it so that the slider's plates are WELL_PAD px from the well's outer edge on the three
// sides the slider touches: WELL_INSET = { top, bottom: WELL_PAD; right: WELL_PAD less SLIDER_OFFSET; left: 0 }. The left side needs none (no
// slider there): the entries keep the 10 px or so the windows already leave on the left, and a whole inset of WELL_PAD on the right as well
// would push every entry 9 to 17 px into the slider's strip. Sizes keep their meaning: a number loses its two insets, a negative size (fill
// from its own place, less N) takes the far inset on top of N, `100%%` (fill from its own place) becomes minus the far inset and `100%` at place
// 0 does too. The container's children keep their places inside it, and the inset takes over its own `margin` (which kept its rows off the
// rim): each side's margin loses that side's inset, never below 0. A container this cannot move (another orientation, a percent size from a
// place other than 0, an expandedWindow) is reported in `skipped` and left as it was; modules/ui_kit.test.mjs names the ones left on purpose.
// `WELL_RIM`: the carved rim's thickness on the 1x render of GFX_zin_kit_well (the nine-slice border of kit.json is the corner cut, 14 x 12).
export const WELL_RIM = 6;
export const WELL_PAD = 8;
export const WELL_INSET = { top: WELL_PAD, bottom: WELL_PAD, left: 0, right: WELL_PAD - SLIDER_OFFSET };
// Tab pages the engine shows and hides by name: a sibling plate would stay on screen over the other tabs' lists (capture boot A, 29 November
// 2026: the Wings plate lay over the Host and Navy lists, d11 and d12), so their well stays their own ground.
export const TAB_PAGES = new Set(['army_units', 'navy_units', 'air_units']);
export const WELL_GROUND = /^(?:GFX_zin_kit_well|GFX_econ_well_\d+x\d+(?:_ground)?)$/;
const closeOf = (text, open) => {
  let d = 0;
  for (let i = open; i < text.length; i++) {
    const c = text[i];
    if (c === '#') { while (i < text.length && text[i] !== '\n') i++; continue; }
    if (c === '"') { i = text.indexOf('"', i + 1); if (i < 0) return -1; continue; }
    if (c === '{') d++; else if (c === '}' && --d === 0) return i;
  }
  return -1;
};
// the entries at depth 1 of the block whose `{` is at `open`: key, whole-entry start, value span and text
function ownEntries(text, open) {
  const end = closeOf(text, open), out = [];
  let i = open + 1;
  while (i < end) {
    while (i < end && /\s/.test(text[i])) i++;
    if (i >= end) break;
    if (text[i] === '#') { while (i < end && text[i] !== '\n') i++; continue; }
    const m = /^([A-Za-z_][\w.]*)\s*=\s*/.exec(text.slice(i, end));
    if (!m) { i++; continue; }
    const start = i, valueStart = i + m[0].length;
    let valueEnd;
    if (text[valueStart] === '{') valueEnd = closeOf(text, valueStart) + 1;
    else if (text[valueStart] === '"') valueEnd = text.indexOf('"', valueStart + 1) + 1;
    else valueEnd = valueStart + (/^[^\s{}#]+/.exec(text.slice(valueStart, end))?.[0].length ?? 0);
    out.push({ key: m[1].toLowerCase(), start, valueStart, valueEnd, value: text.slice(valueStart, valueEnd) });
    i = valueEnd;
  }
  return out;
}
const unquote = v => v?.replace(/^"|"$/g, '');
const sizeForm = v => (/^-?\d+$/.test(v) ? { kind: 'px', n: Number(v) } : v === '100%%' ? { kind: 'fill' } : v === '100%' ? { kind: 'percent' } : null);

/** The scrolling containers of one .gui text that carry the kit slider over a kit well: `{ text, converted, skipped }`. */
export function wellScroll(text, { inset: ins = WELL_INSET } = {}) {
  const converted = [], skipped = [];
  const used = new Set([...text.matchAll(/name\s*=\s*"([^"]+)"/g)].map(m => m[1]));
  const blocks = [...text.matchAll(/(containerWindowType|expandedWindow)\s*=\s*\{/gi)].map(m => ({ type: m[1].toLowerCase(), start: m.index, open: m.index + m[0].length - 1 }));
  // the last block first: an edit leaves every earlier block's offsets as they were
  for (const b of blocks.sort((x, y) => y.start - x.start)) {
    const own = ownEntries(text, b.open), at = k => own.find(e => e.key === k);
    if (unquote(at('verticalscrollbar')?.value) !== SCROLLBAR) continue;
    const name = unquote(at('name')?.value) ?? '?';
    // every ground the container draws as a kit well (a vanilla file's and one a window adds can both be there); an overlay stays
    const grounds = own.filter(e => e.key === 'background').map(e => ({ e, sprite: unquote(ownEntries(text, e.valueStart).find(f => f.key === 'quadtexturesprite' || f.key === 'spritetype')?.value) })).filter(g => g.sprite && WELL_GROUND.test(g.sprite));
    if (!grounds.length) continue;
    const sprite = grounds[0].sprite;
    const skip = why => skipped.push({ name, why });
    const orient = unquote(at('orientation')?.value)?.toLowerCase();
    const posE = at('position'), sizeE = at('size');
    const pos = posE && /^\{\s*x\s*=\s*(-?\d+)\s+y\s*=\s*(-?\d+)\s*\}$/.exec(posE.value);
    const size = sizeE && /^\{\s*(width|x)\s*=\s*(-?[\d%]+)\s+(?:height|y)\s*=\s*(-?[\d%]+)\s*\}$/.exec(sizeE.value);
    const lineStart = text.lastIndexOf('\n', b.start) + 1, indent = text.slice(lineStart, b.start);
    if (b.type === 'expandedwindow') { skip('an expandedWindow'); continue; }
    if (TAB_PAGES.has(name)) { skip('a tab page the engine hides'); continue; }
    if (orient && orient !== 'upper_left') { skip(`orientation ${orient}`); continue; }
    if (!pos || !size) { skip(`position or size not in the px forms: ${posE?.value} ${sizeE?.value}`); continue; }
    if (!/^[\t ]*$/.test(indent)) { skip('its block shares a line'); continue; }
    const x = Number(pos[1]), y = Number(pos[2]), w = sizeForm(size[2]), h = sizeForm(size[3]);
    // one axis: the near and far inset; a number loses both, a negative size takes the far inset on top of N, a fill takes minus the far inset
    const axis = (f, place, near, far) => {
      if (!f) return null;
      if (f.kind === 'px') return f.n < 0 ? f.n - far : f.n >= near + far + 16 ? f.n - near - far : null;
      return f.kind === 'fill' || place === 0 ? -far : null;
    };
    const nw = axis(w, x, ins.left, ins.right), nh = axis(h, y, ins.top, ins.bottom);
    if (nw == null || nh == null) { skip(`size ${sizeE.value} at ${posE.value} cannot take the inset`); continue; }
    let plate = `zin_well_${name}`;
    for (let k = 2; used.has(plate); k++) plate = `zin_well_${name}_${k}`;
    used.add(plate);
    const t = indent + '\t';
    const block = [`containerWindowType = {`, `${t}name = "${plate}"`, `${t}position = ${posE.value}`, `${t}size = ${sizeE.value}`, `${t}background = {`, `${t}\tname = "${plate}_bg"`, `${t}\tquadTextureSprite = "${sprite}"`, `${t}\talwaystransparent = yes`, `${t}}`, `${indent}}`].join('\n');
    // the container's own edits, last position first: the ground leaves, the size and the place take the inset
    const edits = [
      ...grounds.map(({ e: bg }) => {
        const gone = text.lastIndexOf('\n', bg.start) + 1, goneEnd = text.indexOf('\n', bg.valueEnd) + 1;
        return { s: /^[\t ]*$/.test(text.slice(gone, bg.start)) ? gone : bg.start, e: /^[\t ]*$/.test(text.slice(bg.valueEnd, goneEnd)) ? goneEnd : bg.valueEnd, put: '' };
      }),
      { s: sizeE.valueStart, e: sizeE.valueEnd, put: `{ ${size[1] === 'x' ? 'x' : 'width'} = ${nw}${size[1] === 'x' ? ' y' : ' height'} = ${nh} }` },
      { s: posE.valueStart, e: posE.valueEnd, put: `{ x = ${x + ins.left} y = ${y + ins.top} }` },
    ];
    // the inset takes over the container's own margin, which kept its rows off the rim: each side's margin loses the inset of that side (never
    // below 0), so the content stays where it stood in the well
    const marginE = at('margin');
    if (marginE) edits.push({ s: marginE.valueStart, e: marginE.valueEnd, put: marginE.value.replace(/\b(top|bottom|left|right)(\s*=\s*)(\d+)/g, (_, side, eq, n) => `${side}${eq}${Math.max(0, Number(n) - ins[side])}`) });
    edits.sort((a, c) => c.s - a.s);
    // `removed`: the names of the grounds that leave the container (a window's element-name check reads them)
    const removed = grounds.map(g => unquote(ownEntries(text, g.e.valueStart).find(f => f.key === 'name')?.value)).filter(Boolean);
    let out = text;
    for (const e of edits) out = out.slice(0, e.s) + e.put + out.slice(e.e);
    text = out.slice(0, b.start) + block + '\n' + indent + out.slice(b.start);
    converted.push({ name, plate, sprite, at: [x, y], size: [size[2], size[3]], inner: [nw, nh], removed });
  }
  return { text, converted: converted.reverse(), skipped: skipped.reverse() };
}
