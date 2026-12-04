// Event, news, pause-menu, options and Gathering Dark windows (UI overhaul lane W5, docs/plans/ui_overhaul/02_plan.md phase 2;
// design system docs/specs/07_interface/07_design_system.md §1.3 to §1.5, §2, §3, §5, §6.1 to §6.3, §7; K69, K70).
//
//   buildDialogs(staged, { rawPath, provenance, game })  -> { sprites, overrides, manifest, counts }
//
// Sprites: every texture of data/ui/dialogs.json is cut from an accepted lane C1 chrome sheet (art/source/ui/reskin/<sheet>.png): code
// crops, reduces, repeats and places generated pixels (lib/fit.mjs) and clears the inside of a picture frame; nothing is painted. The
// sprites go to interface/zin_dialogs.gfx and their lineage to art/source/dialogs_manifest.json.
//
// Overrides (closed list of lib/ui_plan.mjs OVERRIDE_FILES): each file is the installed vanilla file with some top-level windows
// replaced by the ZIN layouts below and, for the options, sprite names swapped. Every element name of the vanilla file is kept (builder
// check 8), so the engine finds each control it binds by name. A window draws only its own textures, so it takes its own theme even
// where vanilla shares a texture across areas (lane C1 handoff, renders/C1/theme_conflicts.json).
//   interface/eventwindow.gui            EventWindow, EventWindow_leader, EventWindow_News, event_option_entry (Chancery; options neutral)
//   interface/ingamemenu.gui             ingamemenu re-flowed and neutral; ingamemenu_load and ingamemenu_save drawn by neutral pieces
//   interface/worldtensionwindowpopup.gui  world_tension_popup (Chronicle)
//   interface/settings.gui               sprite swap only (neutral options panel and rows)
// EventWindow_Operative stays as vanilla: ZIN has no operative events (reskin reason operative_event).
import { INK_FORM } from '../lib/ink_faces.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { GAME, rawFile, provenanceFile } from '../lib/paths.mjs';
import { runFit, crop, makeImg } from '../lib/fit.mjs';
import { dds, fromRaw } from '../lib/raster.mjs';
import { acceptance } from './presentation.mjs';
import { readSheetCells, loadSheets, SHEET_RAW_DIR } from './ui_reskin.mjs';
import { DATA as EVENT_C, BODY_SPRITE as EVENT_BODY_SPRITE, VELLUM_SPRITE as EVENT_VELLUM_SPRITE } from './ui_event_window.mjs';
import { sizedKitSprite, setKeys } from './ui_layout.mjs';
import { toneCode } from '../lib/value_colours.mjs';
import { TEXT_SCROLLBAR } from './ui_kit.mjs';
import { plateSprite } from './ui_plates.mjs';

export const DIALOGS_FILE = fileURLToPath(new URL('../data/ui/dialogs.json', import.meta.url));
export const DIALOGS_GFX = 'interface/zin_dialogs.gfx';
export const DIALOGS_MANIFEST = 'art/source/dialogs_manifest.json';
export const loadDialogs = (file = DIALOGS_FILE) => JSON.parse(readFileSync(file, 'utf8'));
const sha256 = b => createHash('sha256').update(b).digest('hex');
const ord = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const pair = v => (Array.isArray(v) ? v : [v, v]);
// The minimise button of the event, news and leader windows: the kit's square carved plaque with a gilt bar (data/ui/kit.json piece
// zoom_out, 28 x 28, resting, lit and pressed), the close button's family. The round iron coin cut from ui-controls-small broke K152
// (no round frames; interface audit of 21 November 2026, rank 23).
export const MINIMIZE_SPRITE = 'GFX_zin_kit_zoom_out';

// ==================================================================================================== sprites
// Clears the inside of a frame (inside `rim` pixels from every edge): the picture drawn under it shows through.
export function hollow(img, rim) {
  const out = makeImg(img.w, img.h, Buffer.from(img.data));
  for (let y = rim; y < img.h - rim; y++) for (let x = rim; x < img.w - rim; x++) out.data[(y * img.w + x) * 4 + 3] = 0;
  return out;
}

async function fitSprite(s, cellOf, sheets) {
  const sheet = sheets.get(s.sheet);
  const border = key => { const def = sheet.cells.find(c => c.key === key); return def?.border ?? sheet.cellBorder ?? 0.06; };
  const cells = s.cells.map(k => cellOf(s.sheet, k));
  const frames = cells.length, [w, h] = s.size;
  const cellBorder = c => Math.max(1, Math.round(border(s.cells[cells.indexOf(c)]) * Math.min(c.w, c.h)));
  const target = { width: w * frames, height: h, frames, ...(s.kind === 'cornered' ? { borderSize: pair(s.border) } : {}) };
  const opts = { frame: s.frame, cellBorder, padding: s.padding, seed: `${s.texture}`, alpha: s.kind === 'button' && s.fit === 'contain' ? 'cell' : 'opaque' };
  const r = frames > 1 ? await runFit('strip', cells, target, { ...opts, frameFit: s.fit }) : await runFit(s.fit, cells, target, opts);
  let img = r.img;
  const ops = [...r.ops];
  if (s.hollow) { img = hollow(img, s.frame); ops.push(`hollow inside ${s.frame} px`); }
  return { img, ops };
}

export async function buildDialogSprites({ spec = loadDialogs(), sheets = loadSheets(), provenance, rawPath = rawFile } = {}) {
  const lines = provenance ?? (existsSync(provenanceFile()) ? readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : []);
  const state = new Map();
  for (const id of spec.sheets) {
    const rel = `${SHEET_RAW_DIR}/${id}.png`, file = rawPath(rel);
    if (!file || !existsSync(file)) throw new Error(`dialogs: no raw sheet ${rel}`);
    const bytes = readFileSync(file), acc = acceptance(lines, rel, bytes);
    if (!acc.ok) throw new Error(`dialogs: ${rel} is not accepted (${acc.why})`);
    state.set(id, { rel, sha: acc.sha, cells: await readSheetCells(sheets.get(id), file) });
  }
  const cellOf = (id, key) => { const c = state.get(id)?.cells.get(key); if (!c) throw new Error(`dialogs: no cell ${id}.${key}`); return c; };
  const plates = new Map();
  for (const [k, p] of Object.entries(spec.plates ?? {})) plates.set(k, { p, ...(await fitSprite({ ...p, kind: 'sprite', texture: `plate_${k}` }, cellOf, sheets)) });
  const out = [];
  for (const s of spec.sprites) {
    let img, ops, src;
    if (s.kind === 'slice') {
      const pl = plates.get(s.plate);
      if (!pl) throw new Error(`dialogs: ${s.name} names no plate ${s.plate}`);
      const [x, y, w, h] = s.crop;
      if (x + w > pl.img.w || y + h > pl.img.h) throw new Error(`dialogs: ${s.name} crop ${s.crop} leaves the ${pl.img.w}x${pl.img.h} plate`);
      img = crop(pl.img, x, y, w, h); ops = [...pl.ops, `crop ${w}x${h} at ${x},${y} of the ${s.plate} plate`]; src = pl.p;
    } else ({ img, ops } = await fitSprite(s, cellOf, sheets), src = s);
    const st = state.get(src.sheet);
    out.push({ ...s, texture: `${spec.dir}/${s.texture}`, img, ops, source: `art/source/${st.rel}`, sourceSha256: st.sha, sheetId: src.sheet, cellKeys: src.cells, frames: s.kind === 'button' ? s.cells.length : 1 });
  }
  return { sprites: out, sources: [...state.values()].map(s => s.rel) };
}

export function dialogsGfx(sprites) {
  const blocks = sprites.map(s => {
    if (s.kind === 'cornered') { const [bx, by] = pair(s.border); return `\tcorneredTileSpriteType = {\n\t\tname = "${s.name}"\n\t\tsize = { x = ${s.size[0]} y = ${s.size[1]} }\n\t\ttexturefile = "${s.texture}"\n\t\tborderSize = { x = ${bx} y = ${by} }\n\t\ttilingCenter = yes\n\t\teffectFile = "gfx/FX/buttonstate_nodowneffect.lua"\n\t}`; }
    const extra = s.kind === 'button' ? `\n\t\tnoOfFrames = ${s.frames}\n\t\teffectFile = "gfx/FX/buttonstate.lua"` : '';
    return `\tspriteType = {\n\t\tname = "${s.name}"\n\t\ttexturefile = "${s.texture}"${extra}\n\t}`;
  });
  return `# Generated by the ZIN content builder (modules/ui_dialogs.mjs, UI overhaul lane W5): sprites of the event, news, pause-menu, options and\n# Gathering Dark windows, cut from the accepted chrome sheets (data/ui/dialogs.json).\nspriteTypes = {\n${blocks.join('\n')}\n}\n`;
}

// ==================================================================================================== .gui text
// Top-level windows of a .gui file: [{ name, start, end }] for every block opened at depth 1 (inside guiTypes). Comments are skipped.
export function topWindows(text) {
  const out = [];
  let depth = 0, lineStart = 0, blockStart = -1;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '\n') { lineStart = i + 1; continue; }
    if (c === '#') { while (i < text.length && text[i] !== '\n') i++; lineStart = i + 1; continue; }
    if (c === '"') { i++; while (i < text.length && text[i] !== '"') i++; continue; }
    if (c === '{') { if (depth === 1) blockStart = lineStart; depth++; }
    else if (c === '}') {
      depth--;
      if (depth === 1 && blockStart >= 0) {
        const block = text.slice(blockStart, i + 1), m = /name\s*=\s*"?([A-Za-z0-9_]+)"?/.exec(block.replace(/#[^\n]*/g, ''));
        out.push({ name: m?.[1] ?? null, start: blockStart, end: i + 1 });
        blockStart = -1;
      }
    }
  }
  return out;
}
// Replaces the named top-level windows; every name must exist exactly once.
export function replaceWindows(text, blocks) {
  const wins = topWindows(text);
  let out = text;
  for (const [name, block] of Object.entries(blocks).sort(([a], [b]) => wins.findIndex(w => w.name === b) - wins.findIndex(w => w.name === a))) {
    const hits = wins.filter(w => w.name === name);
    if (hits.length !== 1) throw new Error(`dialogs: ${hits.length} top-level windows named ${name}`);
    out = out.slice(0, hits[0].start) + block.replace(/^\n+|\n+$/g, '') + out.slice(hits[0].end);
  }
  return out;
}
const HEAD = file => `# ${file}: generated by the ZIN content builder (modules/ui_dialogs.mjs, UI overhaul lane W5) from the installed vanilla file.\n# The windows named in the module are ZIN layouts; every vanilla element name is kept so the engine binds each control.\n`;

// ---------------------------------------------------------------------------------------------------- the event windows
// Grid 4 px (design system §3); frame 16, title band 40, gutter 8. Faces (design system §2.1, lane C2 aliases): event titles in Garamond 24
// light (hoi4_typewriter22_inverted, title case, narrow enough for the longest ZIN title of 45 characters), bodies in Garamond 16 ink
// (hoi4_typewriter16) on the vellum; 1.19.4.1 has no bitmap font named garamond_16, only these aliases of its glyph files. Engine-sized: the engine grows `midsection` to its Description
// (position plus text height) and moves `bottom_Window` under it; the options grid grows downwards. Description pads its text by its
// own borderSize, so the reading plate keeps its margin whatever the engine sets.
const titleBand = (w, { titleFont = 'hoi4_typewriter22_inverted' } = {}) => `
		containerWindowType = {
			name = "top_Window"
			position = { x = 16 y = 16 }
			size = { width = ${w} height = 40 }
			moveable = yes
			clipping = no
			Orientation = UPPER_LEFT

			background = {
				name = "Background"
				quadTextureSprite = "GFX_zin_event_title"
			}
			instantTextBoxType = {
				name = "Title"
				position = { x = 44 y = 8 }
				font = "${titleFont}"
				borderSize = { x = 0 y = 0 }
				text = "Title text here!"
				maxWidth = ${w - 88}
				maxHeight = 24
				fixedsize = yes
				format = centre
			}
			buttonType = {
				name = "btn_minimize"
				position = { x = 4 y = 4 }
				spriteType = "${MINIMIZE_SPRITE}"
				clicksound = click_default
				pdx_tooltip = "MINIMIZE_EVENT"
			}
__EXTRA__
		}`;

// The event window, layout C (interface round 3, K156; data/ui/event_window_c.json, chosen and approved by the lead on 15 November 2026):
// one carved walnut body (modules/ui_event_window.mjs) with the title on its plate, the event picture at 420 x 352 in its recess on the left,
// and on the right the description on the vellum (it scrolls when it is long, so the options never move) over the option tablets in one
// column. Hung from the top centre under the top bar and the age strip. Every element name the engine binds is kept; the old picture
// frame is parked off screen as the base game parks unused elements.
// The engine lays the window out top to bottom: it places bottom_Window right under midsection (the vellum container), whatever position
// the file gives it (the build 13 capture: the picture and the options 204 px low), and it binds event_picture only inside bottom_Window
// (the fifteenth build: "Could not find event_picture in window bottom_Window", and the seat showed the icon's default sprite, the pale
// card of GFX_report_event_001). So bottom_Window is declared where the engine puts it (EVENT_BOTTOM; its x stays 0) and the picture and
// the options grid sit in it at their places in the window less that: the picture lands in its seat by a negative y (EVENT_PICTURE_AT),
// the options under the vellum.
// The nineteenth build (d27): a long description grew midsection, and bottom_Window took the picture 190 px below its seat and the third
// option under the bottom rail. So the description has the vellum's fixed height (fixedsize): midsection never grows, the picture keeps
// its seat and up to four options stand inside the frame (EVENT_OPTIONS_MAX; ui_dialogs.test.mjs). Whether the engine then scrolls a
// longer text in midsection or cuts it at the vellum is for the capture to show.
export const EVENT_OPTIONS_MAX = EVENT_C.options.max;
// midsection, in the form event_window_c.json descriptionScroll chooses: the trial (scroll: Description in zin_event_text, a container of
// the vellum's size with the kit scrollbar, inside midsection) or the fixed-height form (Description at the vellum's height in midsection)
const descriptionBox = (maxHeight, fixed, indent, slider = false) => `${indent}instantTextBoxType = {
${indent}	name = "Description"
${indent}	position = { x = 0 y = 0 }
${indent}	font = "${DESCRIPTION_FACE}"
${indent}	text_color_code = "b"
${indent}	borderSize = { x = 0 y = 0 }
${indent}	text = "Long text here!"
${indent}	maxWidth = ${EW.vellum.textWidth}
${indent}	maxHeight = ${maxHeight}${fixed ? `\n${indent}	fixedsize = yes` : ''}
${indent}	format = left${slider ? `\n${indent}	scrollbartype = "${TEXT_SCROLLBAR}"` : ''}
${indent}}`;
// The direct form (event_window_c.json descriptionDirect, the trial of the twenty-second build): Description a direct child of the event
// window at the vellum's place and size with the base game's plain text scrollbar (a text box takes a scrollbarType: L13), as the base
// popups scroll a long text; midsection holds no text, so it never grows and bottom_Window never moves
export const eventDescriptionDirect = (indent = '		') => `${indent}instantTextBoxType = {
${indent}	name = "Description"
${indent}	position = { x = ${EW.vellum.at[0]} y = ${EW.vellum.at[1]} }
${indent}	font = "${DESCRIPTION_FACE}"
${indent}	text_color_code = "b"
${indent}	borderSize = { x = 0 y = 0 }
${indent}	text = "Long text here!"
${indent}	maxWidth = ${EW.vellum.textWidth}
${indent}	maxHeight = ${EW.vellum.size[1]}
${indent}	format = left
${indent}	scrollbartype = "${TEXT_SCROLLBAR}"
${indent}}`;
export function eventMidsection(scroll = EW.descriptionScroll?.on === true, direct = EW.descriptionDirect?.on === true, slider = EW.descriptionSlider?.on === true) {
  const head = `		containerWindowType = {
			name = "midsection"
			position = { x = ${EW.vellum.at[0]} y = ${EW.vellum.at[1]} }
			size = { width = ${EW.vellum.size[0]} height = ${EW.vellum.size[1]} }
			moveable = yes
			clipping = yes
			Orientation = UPPER_LEFT`;
  if (direct) return `${head}
		}`;
  // the twenty-third build's trial (event_window_c.json descriptionSlider, the lead, 18 November 2026): Description where the engine finds
  // it, directly in midsection, at the vellum's height with the base game's plain text scrollbar on the text box itself; midsection at
  // the vellum's fixed size with no scrollbar of its own
  if (!scroll && slider) return `${head}

${descriptionBox(EVENT_TEXT_HEIGHT, false, '\t\t\t', true)}
		}`;
  if (!scroll) return `${head}
			verticalScrollbar = "zin_kit_vertical_slider"
			scroll_wheel_factor = 20
			smooth_scrolling = yes

${descriptionBox(EW.vellum.size[1], true, '\t\t\t')}
		}`;
  return `${head}

			containerWindowType = {
				name = "zin_event_text"
				position = { x = 0 y = 0 }
				size = { width = ${EW.vellum.size[0]} height = ${EW.vellum.size[1]} }
				clipping = yes
				verticalScrollbar = "zin_kit_vertical_slider"
				scroll_wheel_factor = 20
				smooth_scrolling = yes

${descriptionBox(1000, false, '\t\t\t\t')}
			}
		}`;
}
const EW = EVENT_C, ew = { w: EW.window.size[0], h: EW.window.size[1] };
// The description is ink on the vellum, so it draws in the ink form of the reading face (lib/ink_faces.mjs): the same glyphs, every
// colour code in ink (long-run fault L5). EW.description.font stays the glyph face the padding measures.
const DESCRIPTION_FACE = INK_FORM[EW.description.font] ?? EW.description.font;
// The padded form (event_window_c.json descriptionPad, the twenty-fourth build): every description is padded to the vellum's line count
// (modules/event_text_pad.mjs), the text box's maxHeight is that count of lines, and the engine, which puts bottom_Window under midsection
// by the text's real height, puts it the same distance down for every event. The twenty-third build (d27) showed where: a text of
// seatLines lines put the picture in its seat with bottom_Window declared at the vellum's foot; a text of `lines` lines puts it so many
// lines lower, so the window is laid out for that.
const PAD = EW.descriptionPad?.on === true && EW.descriptionSlider?.on === true && !EW.descriptionScroll?.on && !EW.descriptionDirect?.on ? EW.descriptionPad : null;
export const EVENT_TEXT_HEIGHT = PAD ? PAD.lines * PAD.line : EW.vellum.size[1];
// The seat is measured, not derived from the vellum: the engine places bottom_Window by the text's real height, so a text of seatLines lines
// puts it at seatBottom whatever the vellum's declared size (descriptionPad.seatBottom; the tall form of K196 makes the vellum 32 px taller).
export const EVENT_BOTTOM = PAD ? PAD.seatBottom + (PAD.lines - PAD.seatLines) * PAD.line : EW.vellum.at[1] + EW.vellum.size[1];
export const EVENT_PICTURE_AT = [EW.picture.at[0], EW.picture.at[1] - EVENT_BOTTOM];
export const EVENT_WINDOW = `
	containerWindowType = {
		name = "EventWindow"
		position = { x = -${ew.w / 2} y = ${EW.window.top} }
		size = { width = ${ew.w} height = ${ew.h} }
		moveable = yes
		Orientation = ${EW.window.anchor}

		show_sound = event_popup
		hide_sound = menu_close_window

		background = {
			name = "Background"
			spriteType = "${EVENT_BODY_SPRITE}"
		}

		containerWindowType = {
			name = "top_Window"
			position = { x = 0 y = 0 }
			size = { width = ${ew.w} height = ${ew.h} }
			moveable = yes
			clipping = no
			Orientation = UPPER_LEFT

			iconType = {
				name = "zin_event_vellum"
				spriteType = "${EVENT_VELLUM_SPRITE}"
				position = { x = ${EW.vellumGround.at[0]} y = ${EW.vellumGround.at[1]} }
				alwaystransparent = yes
			}
			instantTextBoxType = {
				name = "Title"
				position = { x = ${EW.title.at[0]} y = ${EW.title.at[1]} }
				font = "hoi4_typewriter22_inverted"
				borderSize = { x = 0 y = 0 }
				text = "Title text here!"
				maxWidth = ${EW.title.size[0]}
				maxHeight = ${EW.title.size[1]}
				fixedsize = yes
				format = centre
			}
			buttonType = {
				name = "btn_minimize"
				position = { x = ${EW.minimize.at[0]} y = ${EW.minimize.at[1]} }
				spriteType = "${MINIMIZE_SPRITE}"
				clicksound = click_default
				pdx_tooltip = "MINIMIZE_EVENT"
			}
		}

${eventMidsection()}
${EW.descriptionDirect?.on === true ? eventDescriptionDirect() + '\n' : ''}
		containerWindowType = {
			name = "bottom_Window"
			position = { x = 0 y = ${EVENT_BOTTOM} }
			size = { width = ${ew.w} height = ${ew.h - EVENT_BOTTOM} }
			moveable = yes
			clipping = no
			Orientation = UPPER_LEFT

			iconType = {
				name = "event_picture"
				spriteType = "GFX_report_event_001"
				position = { x = ${EVENT_PICTURE_AT[0]} y = ${EVENT_PICTURE_AT[1]} }
				Orientation = "UPPER_LEFT"
				alwaystransparent = yes
			}
			iconType = {
				name = "event_pic_clip"
				spriteType = "GFX_zin_event_picture_frame"
				position = { x = -9000 y = -9000 }
				Orientation = "UPPER_LEFT"
				alwaystransparent = yes
			}
			gridBoxType = {
				name = "options_grid"
				position = { x = ${EW.options.at[0]} y = ${EW.options.at[1] - EVENT_BOTTOM} }
				size = { width = ${EW.options.slot[0]} height = ${EW.options.height} }
				slotsize = { width = ${EW.options.slot[0]} height = ${EW.options.slot[1]} }
				max_slots_horizontal = 1
				format = "UPPER_LEFT"
			}
		}
	}`;

// The reading text of the leader and news windows (owner answer 219: every event text scrolls when it is longer than its plate): each text box
// bounded to its reading plate (midsection, GFX_zin_event_reading) with the kit's text slider (ui_kit.mjs TEXT_SCROLLBAR), which the engine
// draws at the box's right edge; `plate` is the reading plate in its window (midsection's place and size) and `pad` the room kept inside the
// plate's rim (3 px on event_reading.dds) round the text and the slider (ui_dialogs.test.mjs: the slider stands inside the plate)
export const EVENT_TEXT = {
  leader: { at: [200, 16], size: [336, 212], plate: [16, 64, 568, 244], pad: 8 },
  news: { at: [24, 196], size: [472, 96], plate: [16, 64, 528, 300], pad: 8 },
};
// the base game's operative window keeps its own layout; its text takes the kit's text slider too (operativeText)
export function operativeText(text) {
  const w = topWindows(text).find(x => x.name === 'EventWindow_Operative');
  if (!w) throw new Error('dialogs: no EventWindow_Operative');
  const block = text.slice(w.start, w.end), m = /(name = "Description"[^]*?format = left)(\s*\})/.exec(block);
  if (!m || /scrollbartype/i.test(m[1])) throw new Error('dialogs: the operative window\'s Description not in its known form');
  const fixed = block.slice(0, m.index) + m[1] + `\n\t\t\t\tscrollbartype = "${TEXT_SCROLLBAR}"` + m[2] + block.slice(m.index + m[0].length);
  return text.slice(0, w.start) + fixed + text.slice(w.end);
}

export const EVENT_WINDOW_LEADER = `
	containerWindowType = {
		name = "EventWindow_leader"
		position = { x = -300 y = -312 }
		size = { width = 600 height = 392 }
		moveable = yes
		Orientation = CENTER

		show_sound = event_popup
		hide_sound = menu_close_window

		background = {
			name = "Background"
			spriteType = "GFX_zin_event_window"
		}
${titleBand(568).replace('__EXTRA__\n', '')}

		containerWindowType = {
			name = "midsection"
			position = { x = 16 y = 64 }
			size = { width = 568 height = 244 }
			moveable = yes
			clipping = no
			Orientation = UPPER_LEFT

			background = {
				name = "Background"
				quadTextureSprite = "GFX_zin_event_reading"
			}
			containerWindowType = {
				name = "leader_picture_container"
				position = { x = 12 y = 12 }
				size = { width = 100% height = 100% }

				iconType = {
					name = "leader"
					position = { x = 8 y = 8 }
					spriteType = "GFX_leader_unknown"
					Orientation = "UPPER_LEFT"
					alwaystransparent = yes
				}
				iconType = {
					name = "leader_frame"
					spriteType = "GFX_zin_leader_picture_frame"
					position = { x = 0 y = 0 }
					Orientation = "UPPER_LEFT"
					alwaystransparent = yes
				}
			}
			instantTextBoxType = {
				name = "Description"
				position = { x = ${EVENT_TEXT.leader.at[0]} y = ${EVENT_TEXT.leader.at[1]} }
				font = "hoi4_typewriter16"
				text_color_code = "b"
				borderSize = { x = 0 y = 0 }
				text = "Long text here!"
				maxWidth = ${EVENT_TEXT.leader.size[0]}
				maxHeight = ${EVENT_TEXT.leader.size[1]}
				format = left
				scrollbartype = "${TEXT_SCROLLBAR}"
			}
		}

		containerWindowType = {
			name = "bottom_Window"
			position = { x = 16 y = 316 }
			size = { width = 568 height = 60 }
			moveable = yes
			clipping = no
			Orientation = UPPER_LEFT

			gridBoxType = {
				name = "options_grid"
				position = { x = ${(568 - EVENT_C.options.slot[0]) / 2} y = 4 }
				size = { width = ${EVENT_C.options.slot[0]} height = 40 }
				slotsize = { width = ${EVENT_C.options.slot[0]} height = 44 }
				max_slots_horizontal = 1
				format = "UPPER_LEFT"
			}
		}

		containerWindowType = {
			name = "bottom_window_end"
			position = { x = 16 y = 376 }
			size = { width = 568 height = 0 }
			moveable = yes
			Orientation = UPPER_LEFT
		}
	}`;

// News: one vellum page under the title band, the picture in its bronze moulding at the head of the page and the text below it. The
// page (midsection) is defined before top_Window so that the picture, which vanilla keeps in top_Window, is drawn over the page.
export const EVENT_WINDOW_NEWS = `
	containerWindowType = {
		name = "EventWindow_News"
		position = { x = -280 y = -304 }
		size = { width = 560 height = 444 }
		moveable = yes
		Orientation = CENTER

		show_sound = event_popup
		hide_sound = menu_close_window

		background = {
			name = "Background"
			spriteType = "GFX_zin_event_window"
		}

		containerWindowType = {
			name = "midsection"
			position = { x = 16 y = 64 }
			size = { width = 528 height = 300 }
			moveable = yes
			clipping = no
			Orientation = UPPER_LEFT

			background = {
				name = "Background"
				quadTextureSprite = "GFX_zin_event_reading"
			}
			instantTextBoxType = {
				name = "Description"
				position = { x = ${EVENT_TEXT.news.at[0]} y = ${EVENT_TEXT.news.at[1]} }
				font = "hoi4_typewriter16"
				text_color_code = "b"
				borderSize = { x = 0 y = 0 }
				text = "Long text here!"
				maxWidth = ${EVENT_TEXT.news.size[0]}
				maxHeight = ${EVENT_TEXT.news.size[1]}
				format = left
				scrollbartype = "${TEXT_SCROLLBAR}"
			}
		}
${titleBand(528).replace('__EXTRA__', `
			iconType = {
				name = "event_picture"
				spriteType = "GFX_news_event_001"
				position = { x = 64 y = 68 }
				Orientation = "UPPER_LEFT"
				alwaystransparent = yes
			}
			iconType = {
				name = "event_picture_overlay"
				spriteType = "GFX_zin_news_picture_frame"
				position = { x = 56 y = 60 }
				Orientation = "UPPER_LEFT"
				alwaystransparent = yes
			}`)}

		containerWindowType = {
			name = "bottom_Window"
			position = { x = 16 y = 372 }
			size = { width = 528 height = 56 }
			moveable = yes
			clipping = no
			Orientation = UPPER_LEFT

			gridBoxType = {
				name = "options_grid"
				position = { x = ${(528 - EVENT_C.options.slot[0]) / 2} y = 4 }
				size = { width = ${EVENT_C.options.slot[0]} height = 40 }
				slotsize = { width = ${EVENT_C.options.slot[0]} height = 44 }
				max_slots_horizontal = 1
				format = "UPPER_LEFT"
			}
		}
	}`;

// An option: a neutral iron plate (design system §6.1); the label in the label face, two lines at most.
// Every event option is the kit tablet (data/ui/kit.json, docs/plans/interface_r3/kit.md), its label in the kit woad label face.
export const EVENT_OPTION_ENTRY = `
	containerWindowType = {
		name = "event_option_entry"
		size = { width = ${EVENT_C.options.slot[0]} height = 40 }
		clipping = no

		background = {
			name = "event_option_background"
			quadTextureSprite = "GFX_zin_kit_tablet"
		}
		instantTextBoxType = {
			name = "Name"
			position = { x = 12 y = 0 }
			font = "hoi_18mbs"
			maxWidth = ${EVENT_C.options.slot[0] - 24}
			maxHeight = 40
			format = center
			vertical_alignment = center
			alwaystransparent = yes
		}
	}`;

// ---------------------------------------------------------------------------------------------------- the pause menu
// Spec 06 §5: Load, Save, Options, Annals (the playthrough overview, which lists the mod's deeds: owner answer 230), Resign, Quit and Close; the wiki,
// the base game's list of achievements (it holds none of the mod's deeds) and the seven community
// and marketing links are hidden; the homepage and the privacy policy stay. A hidden control keeps its name and its vanilla parent (the
// engine may look a control up through its row), carries `hide = yes` and sits below the window, whose clipping cuts it even if the engine
// shows it again.
// The menu is drawn in the window kit (K174, the build 13 review): the kit frame, kit tablets for the six commands, and the homepage
// and privacy links as small kit tablets with their names, all clear of the frame's corner carving (kit.json titleRow: 50 px down).
// The title (the fourteenth build: the band above the commands stood empty): "Paused" (the base game's CORE_PAUSED, as the menu pauses
// the game) on the kit's title plate between the two upper corner carvings, centred, in the kit's title face and gold. The link labels
// are in the commands' face (they stood small against the six above).
const HIDDEN_Y = 2000;
// The frame's field is the kit's carved panel (the lead, 17 November 2026): the tablets stand inside its gilt bead (about 40 px from the sides
// and 54 px from the top and bottom), so the bead runs clean down both sides. Each link's tablet is its longest label (ZIN Homepage, 104 px
// in hoi_20bs at the text size of 7c27796c6) and the small tablet's carved ends (22 px a side); the two links and their gap set the
// commands' width, and the frame keeps its 44 px side margins round them, the title plate centred.
export const MENU = { w: 400, h: 456, x: 44, top: 64, pitch: 40, button: [312, 36], closeGap: 12, link: [148, 28], linkGap: 16,
  title: { x: 96, y: 12, w: 208, h: 36, text: 'CORE_PAUSED', font: 'hoi_24header', textH: 28 }, font: 'hoi_20bs' };
const MENU_Y = i => MENU.top + i * MENU.pitch, MENU_CLOSE_Y = MENU_Y(5) + MENU.pitch + MENU.closeGap, MENU_LINK_Y = MENU_CLOSE_Y + MENU.button[1] + MENU.closeGap;
const menuButton = (name, y, text, extra = '') => `
		buttonType = {
			name = "${name}"
			position = { x = ${MENU.x} y = ${y} }
			quadTextureSprite = "GFX_zin_kit_tablet"
			size = { x = ${MENU.button[0]} y = ${MENU.button[1]} }
			buttonText = "${text}"
			buttonFont = "${MENU.font}"
			clicksound = click_default
			oversound = ui_menu_over${extra}
		}`;
// a link kept on the menu: a small kit tablet with the link's name (its localisation key is its tooltip's)
const linkTablet = (name, x, text, extra = '') => `
				buttonType = {
					name = "${name}"
					position = { x = ${x} y = 0 }
					quadTextureSprite = "GFX_zin_kit_tablet_small"
					size = { x = ${MENU.link[0]} y = ${MENU.link[1]} }
					buttonText = "${text}"
					buttonFont = "${MENU.font}"
					pdx_tooltip = "${text}"${extra}
				}`;
const link = (name, x, sprite, tooltip, extra = '') => `
				buttonType = {
					name = "${name}"
					position = { x = ${x} y = 0 }
					quadTextureSprite = "${sprite}"
					pdx_tooltip = "${tooltip}"${extra}
					scale = 0.9
				}`;
export const INGAME_MENU = `
	containerWindowType = {
		name = "ingamemenu"
		position = { x = 0 y = 0 }
		size = { width = ${MENU.w} height = ${MENU.h} }
		Orientation = center
		Origo = center
		fade_time = 500
		fade_type = linear
		show_sound = click_expand

		background = {
			name = "Background"
			quadTextureSprite = "${plateSprite([MENU.w, MENU.h])}"
		}

		containerWindowType = {
			name = "zin_menu_title"
			position = { x = ${MENU.title.x} y = ${MENU.title.y} }
			size = { width = ${MENU.title.w} height = ${MENU.title.h} }
			background = {
				name = "zin_menu_title_bg"
				quadTextureSprite = "GFX_zin_kit_title"
				alwaystransparent = yes
			}
			instantTextBoxType = {
				name = "zin_menu_title_text"
				position = { x = 0 y = ${(MENU.title.h - MENU.title.textH) / 2} }
				font = "${MENU.title.font}"
				text = "${MENU.title.text}"
				text_color_code = "Y"
				maxWidth = ${MENU.title.w}
				maxHeight = ${MENU.title.textH}
				format = centre
				fixedsize = yes
				alwaystransparent = yes
			}
		}
${menuButton('menu_load_button', MENU_Y(0), 'MENU_BAR_LOAD_GAME')}
${menuButton('menu_save_button', MENU_Y(1), 'MENU_BAR_SAVE_GAME')}
${menuButton('menu_gamesettings_button', MENU_Y(2), 'MENU_BAR_GAME_OPTIONS')}
${menuButton('menu_playthrough_stats_button', MENU_Y(3), 'MENU_BAR_PLAYTHROUGH_STATS')}
${menuButton('menu_resign_button', MENU_Y(4), 'MENU_BAR_GAME_RESIGN')}
${menuButton('menu_quit_button', MENU_Y(5), 'MENU_BAR_QUIT')}
${menuButton('menu_close_button', MENU_CLOSE_Y, 'CLOSE', '\n\t\t\tshortcut = "ESCAPE"')}

		containerWindowType = {
			name = "first_row"
			position = { x = ${MENU.x} y = ${MENU_LINK_Y} }
			size = { width = ${MENU.button[0]} height = ${MENU.link[1]} }
${linkTablet('homepage_button', 0, 'MENU_HOMEPAGE', '\n\t\t\t\t\tclicksound = click_default')}
${linkTablet('privacy_policy_button', MENU.link[0] + MENU.linkGap, 'MENU_PRIVACY_POLICY')}
${link('forum_button', 0, 'forum', 'MENU_FORUM', `\n\t\t\t\t\tclicksound = click_default\n\t\t\t\t\tweb_link = ""\n\t\t\t\t\thide = yes`).replace('y = 0 }', `y = ${HIDDEN_Y} }`)}
${link('discord_button', 0, 'discord', 'MENU_DISCORD', `\n\t\t\t\t\tweb_link = ""\n\t\t\t\t\thide = yes`).replace('y = 0 }', `y = ${HIDDEN_Y} }`)}
		}

		containerWindowType = {
			name = "second_row"
			position = { x = 0 y = ${HIDDEN_Y} }
			hide = yes
${link('bluesky_button', 0, 'bluesky', 'MENU_BLUESKY', '\n\t\t\t\t\tweb_link = ""')}
${link('twitter_button', 0, 'x', 'MENU_X', '\n\t\t\t\t\tweb_link = ""')}
${link('facebook_button', 0, 'facebook', 'MENU_FACEBOOK', '\n\t\t\t\t\tclicksound = click_default\n\t\t\t\t\tweb_link = ""')}
${link('instagram_button', 0, 'instagram', 'MENU_INSTAGRAM', '\n\t\t\t\t\tweb_link = ""')}
${link('youtube_button', 0, 'youtube', 'MENU_YOUTUBE', '\n\t\t\t\t\tweb_link = ""')}
		}
		iconType = {
			name = "menu_playthrough_stats_button_star"
			position = { x = 16 y = ${HIDDEN_Y} }
			spriteType = "GFX_icon_best_in_career"
			alwaysTransparent = yes
			hide = yes
		}
${menuButton('menu_wiki_button', HIDDEN_Y, 'MENU_BAR_GAME_WIKI', '\n\t\t\tweb_link = ""\n\t\t\thide = yes')}
		ButtonType = {
			name = "achievements_button"
			position = { x = 16 y = ${HIDDEN_Y} }
			quadTextureSprite = "achievements"
			pdx_tooltip = "MENU_ACHIEVEMENTS"
			hide = yes
		}
	}`;
// The load and save panels keep the vanilla layout; their pieces are cut from one neutral dialog plate each (data/ui/dialogs.json plates).
// ---------------------------------------------------------------------------------------------------- save and load
// The save and load windows in the window kit (the lead, 17 November 2026): one size for both, the kit frame (its carved panel), the
// title on the kit title plate between the upper carvings, the local and cloud tabs the engine switches (the kit tab, kit.json engine
// save_load_file_disconnected_3frames.dds: normal, chosen, cloud not reached), the list of saves on a kit well with the kit scrollbar
// (each entry the kit row, kit.json engine load_save_entry2.dds), the save's file name in a kit well, and Back and Save or Load a pair
// of kit tablet strips. Everything stands inside the frame's gilt bead (about 40 px from the sides, 54 from the top and bottom). The base
// game's top and bottom pictures and the save-folder line (drawn at x 10, outside its frame) are parked.
// The tabs lie flush over the list's left corner like a folder's (the engine draws them at the base texture's 123 px, so they cannot
// span the list); the cloud quota has its own line between the tabs and the list's well (the engine binds disk_quota inside games, so
// games reaches up to that line with a clear ground and the well is a ground of its own under the list); the save's file name follows
// the list in one rhythm: 12 px to the label, 12 to the field, 16 to the buttons.
export const SAVE_LOAD = { w: 464, h: 600, title: { w: 260, h: 36, y: 12, textH: 28 }, tabs: { y: 62, w: 123, h: 34, gap: 4 },
  quota: { y: 100, h: 16 }, list: { w: 350, y: 120, grid: { x: 20, y: 8, w: 280, slot: 55 } }, name: { labelH: 18, h: 42 },
  rhythm: [12, 12, 16], buttons: { y: 504, w: 150, h: 36, gap: 16 } };
const SL = SAVE_LOAD, slListX = (SL.w - SL.list.w) / 2, slTabsX = slListX, slTablet = 'GFX_zin_frontend_tablet_150x36';
// the save's file name and field from the buttons up, and each list's bottom
export const SAVE_LOAD_PLACES = (() => {
  const [toLabel, toField, toButtons] = SL.rhythm, fieldY = SL.buttons.y - toButtons - SL.name.h, labelY = fieldY - toField - SL.name.labelH;
  return { fieldY, labelY, listBottom: { save: labelY - toLabel, load: SL.buttons.y - toButtons } };
})();
const SLP = SAVE_LOAD_PLACES;
const slButton = (name, x, text, extra) => `
		buttonType = {
			name = "${name}"
			position = { x = ${x} y = ${SL.buttons.y} }
			quadTextureSprite ="${slTablet}"
			buttonText = "${text}"
			buttonFont = "hoi_20bs"
			Orientation = "UPPER_LEFT"${extra}
		}`;
const slTab = (name, label, text, i) => { const x = slTabsX + i * (SL.tabs.w + SL.tabs.gap); return `
		checkboxType = {
			name = "${name}"
			position = { x = ${x}  y = ${SL.tabs.y} }
			quadTextureSprite ="GFX_save_load_file_btn"
			Orientation = "UPPER_LEFT"
		}
		instantTextBoxType = {
			name = "${label}"
			position = { x = ${x} y = ${SL.tabs.y + 7} }
			textureFile = ""
			font = "hoi_20bs"
			borderSize = {x = 0 y = 0}
			text = "${text}"
			maxWidth = ${SL.tabs.w}
			maxHeight = 20
			fixedsize = yes
			Orientation = "UPPER_LEFT"
			format = centre
		}`; };
export function saveLoadWindow(kind) {
  const save = kind === 'save', listH = SLP.listBottom[kind] - SL.list.y, gamesH = SLP.listBottom[kind] - SL.quota.y, back = SL.w / 2 - SL.buttons.gap / 2 - SL.buttons.w, go = SL.w / 2 + SL.buttons.gap / 2;
  return `
	containerWindowType = {
		name ="ingamemenu_${kind}"
		position = { x = ${-SL.w / 2} y = ${-SL.h / 2} }
		size = { width = ${SL.w} height = ${SL.h} }
		Orientation = center

		background = {
			name = "Background"
			quadTextureSprite = "GFX_zin_kit_frame"
		}
		containerWindowType = {
			name = "zin_${kind}_title_plate"
			position = { x = ${(SL.w - SL.title.w) / 2} y = ${SL.title.y} }
			size = { width = ${SL.title.w} height = ${SL.title.h} }
			background = {
				name = "Background"
				quadTextureSprite = "GFX_zin_kit_title"
				alwaystransparent = yes
			}
		}
		instantTextBoxType = {
			name = "zin_${kind}_title"
			position = { x = ${(SL.w - SL.title.w) / 2} y = ${SL.title.y + (SL.title.h - SL.title.textH) / 2} }
			font = "hoi_24header"
			borderSize = {x = 0 y = 0}
			text = "${save ? 'MENU_BAR_SAVE_GAME' : 'MENU_BAR_LOAD_GAME'}"
			maxWidth = ${SL.title.w}
			maxHeight = ${SL.title.textH}
			fixedsize = yes
			format = centre
		}
		iconType =
		{
			name ="menu"
			spriteType = "GFX_zin_menu_list_${kind}_top"
			position = { x= 0 y = ${HIDDEN_Y} }
			Orientation = "UPPER_LEFT"
			hide = yes
		}
		iconType =
		{
			name ="menu_bottom"
			spriteType = "GFX_zin_menu_list_${kind}_bottom"
			position = { x= 0 y = ${HIDDEN_Y} }
			Orientation = "UPPER_LEFT"
			hide = yes
		}
		instantTextBoxType =
		{
			name = "saves_dirs"
			position = { x = 0 y = ${HIDDEN_Y} }
			textureFile = ""
			font = "hoi_20bs"
			borderSize = {x = 0 y = 4}
			text = ""
			maxWidth = 120
			maxHeight = 16
			format = left
			fixedsize = yes
			truncate = yes
			hide = yes
		}${slTab('localgames_tab', 'localgames_label', 'MENU_BAR_LOCALGAMES', 0)}${slTab('remotegames_tab', 'cloudgames_label', 'MENU_BAR_CLOUDGAMES', 1)}
		containerWindowType = {
			name = "zin_${kind}_list_well"
			position = { x = ${slListX} y = ${SL.list.y} }
			size = { width = ${SL.list.w} height = ${listH} }
			background = {
				name = "Background"
				quadTextureSprite = "GFX_zin_kit_well"
				alwaystransparent = yes
			}
		}
		containerWindowType = {
			name ="games"
			position = { x = ${slListX} y = ${SL.quota.y} }
			size = { width = ${SL.list.w} height = ${gamesH}}
			verticalScrollbar = "zin_kit_vertical_slider"
			vertical_scroll_step = 5
			background = {
				name = "Background"
				quadTextureSprite ="GFX_tiled_window_transparent"
			}
			instantTextBoxType={
				position = { x = ${SL.list.grid.x} y = 0 }
				name = "disk_quota"
				textureFile = ""
				font = "hoi_16mbs"
				borderSize = { x = 8 y = 5 }
				maxWidth = ${SL.list.w - 2 * SL.list.grid.x}
				maxHeight = 10
				text = "${save ? 'REMOTE_STORAGE_USAGE' : ''}"
				orientation = "UPPER_LEFT"
				format = centre
				fixedsize = yes
			}
			gridBoxType = {
				name = "games_grid"
				position = { x=${SL.list.grid.x} y=${SL.list.y - SL.quota.y + SL.list.grid.y}}
				size = { width =${SL.list.grid.w} height = ${listH - SL.list.grid.y}}
				slotsize = { width = ${SL.list.grid.w} height = ${SL.list.grid.slot} }
				format = "UPPER_LEFT"
				max_slots_horizontal = 1
			}
		}${save ? `
		instantTextBoxType={
			position = {x = ${slListX} y = ${SLP.labelY} }
			name = "filename_label"
			font = "hoi_16mbs"
			borderSize = {x = 8 y = 0}
			maxWidth = ${SL.list.w}
			maxHeight = ${SL.name.labelH}
			text = "MENU_BAR_SAVE_GAME_FILENAME"
			orientation = "UPPER_LEFT"
			format = centre
		}
		containerWindowType = {
			name = "zin_save_name_ground"
			position = { x = ${slListX} y = ${SLP.fieldY} }
			size = { width = ${SL.list.w} height = ${SL.name.h} }
			background = {
				name = "Background"
				quadTextureSprite = "GFX_zin_kit_well"
				alwaystransparent = yes
			}
		}
		editBoxType = {
			position = { x = ${slListX + 12} y = ${SLP.fieldY} }
			name = "game_name"
			font = "hoi_16mbs"
			borderSize = { x = 4 y = 8  }
			size = { x=${SL.list.w - 24} y=${SL.name.h} }
			text = ""
			orientation = "UPPER_LEFT"
		}` : ''}${slButton('cancel', back, 'BACK', '\n\t\t\tclicksound = click_close\n\t\t\toversound = ui_menu_over\n\t\t\tshortcut = "ESCAPE"')}${save
    ? slButton('save', go, 'MENU_BAR_SAVE', '\n\t\t\tclicksound = click_close\n\t\t\toversound = ui_menu_over\n\t\t\tshortcut = "RETURN"')
    : slButton('load', go, 'MENU_BAR_LOAD', '\n\t\t\tclicksound = click_default\n\t\t\toversound = ui_menu_over')}
	}`;
}

// ---------------------------------------------------------------------------------------------------- the message setting dialog
// The dialog a message of the log opens (MessageSettingWindow, interface/messagesettings.gui: whether the message goes to the log, pops
// up, shows on the map, pauses the game or shows an icon) in the window kit (the lead, 17 November 2026): the window's Background button
// draws the kit frame at the window's size and the title plate is an icon of the kit plate at its size (sized copies, ui_layout.mjs; the
// engine refuses a containerWindowType inside this old windowType, the layout lint L9), the message's name on the kit
// title plate, the five switches as kit checkboxes on one step with their labels, Cancel and OK a pair of kit tablet strips, all inside
// the frame's gilt bead. (menubar.gui's menu_message_settings is the base game's unused list, Dynasty to Religion: it stays as it is.)
const MS_ROWS = [['log', 'LOG_SETTING_LOG'], ['popup', 'LOG_SETTING_POPUP'], ['onmap', 'LOG_SETTING_MAP'], ['pause', 'LOG_SETTING_PAUSE'], ['icon', 'LOG_SETTING_ICON']];
// The size follows from the content: the frame's gilt bead stands 40 px in from the sides and 54 from the top and bottom (the kit frame at
// any size, its 96 px corners), everything keeps `pad` clear of it, the window is as wide as the button pair and as tall as the five rows,
// one gap and the buttons.
export const MESSAGE_SETTING = (() => {
  const bead = { side: 40, end: 54 }, pad = 16, rows = { step: 36, check: 28, gap: 12, labelW: 220, toButtons: 24 }, buttons = { w: 150, h: 36, gap: 12 };
  rows.y = bead.end + pad;
  buttons.y = rows.y + (MS_ROWS.length - 1) * rows.step + rows.check + rows.toButtons;
  return { bead, pad, w: 2 * (bead.side + pad) + 2 * buttons.w + buttons.gap, h: buttons.y + buttons.h + pad + bead.end,
    title: { w: 260, h: 36, y: 12, textH: 28 }, rows, buttons };
})();
const MS = MESSAGE_SETTING, msRowX = (MS.w - (MS.rows.check + MS.rows.gap + MS.rows.labelW)) / 2;
export const MESSAGE_SETTING_WINDOW = `
	windowType = {
		name = "MessageSettingWindow"
		backGround="Background"
		position = { x=0 y=0 }
		size = { x = ${MS.w} y = ${MS.h} }
		moveable = 1
		dontRender = ""
		horizontalBorder= ""
		verticalBorder= ""
		fullScreen = no

		guiButtonType = {
			name = "Background"
			quadTextureSprite ="${sizedKitSprite('frame', MS.w, MS.h)}"
		}
		iconType = {
			name = "zin_message_setting_title_plate"
			spriteType = "${sizedKitSprite('title', MS.title.w, MS.title.h)}"
			position = { x = ${(MS.w - MS.title.w) / 2} y = ${MS.title.y} }
			alwaystransparent = yes
		}
		instantTextBoxType =
		{
			name = "title_text"
			position = { x = ${(MS.w - MS.title.w) / 2} y = ${MS.title.y + (MS.title.h - MS.title.textH) / 2} }
			font = "hoi_24header"
			borderSize = { x = 0 y = 0 }
			text = ""
			maxWidth = ${MS.title.w}
			maxHeight = ${MS.title.textH}
			fixedsize = yes
			format = centre
		}${MS_ROWS.map(([k, text], i) => { const y = MS.rows.y + i * MS.rows.step; return `
		instantTextBoxType =
		{
			name = "${k}_text"
			position = { x = ${msRowX + MS.rows.check + MS.rows.gap} y = ${y + 4} }
			font = "hoi_20bs"
			borderSize = { x = 0 y = 0 }
			text = "${text}"
			maxWidth = ${MS.rows.labelW}
			maxHeight = 22
			fixedsize = yes
		}
		checkboxType = {
			name = "${k}_button"
			position = { x = ${msRowX} y = ${y} }
			quadTextureSprite = "GFX_zin_kit_check"
		}`; }).join('')}
		guiButtonType = {
			name = "ok_button"
			position = { x = ${MS.w / 2 + MS.buttons.gap / 2} y = ${MS.buttons.y} }
			quadTextureSprite = "GFX_zin_frontend_tablet_150x36"
			buttonText = "PDXO_OK"
			buttonFont = "hoi_20bs"
		}
		guiButtonType = {
			name = "close_button"
			position = { x = ${MS.w / 2 - MS.buttons.gap / 2 - MS.buttons.w} y = ${MS.buttons.y} }
			quadTextureSprite = "GFX_zin_frontend_tablet_150x36"
			buttonText = "PDXO_CANCEL"
			buttonFont = "hoi_20bs"
		}
	}`;

// the save and load windows are ZIN layouts (saveLoadWindow); no window of ingamemenu.gui takes a sprite swap any more
export const MENU_SPRITE_SWAPS = {};
// The options window (menu_settings_ingame) in the window kit (the lead, 17 November 2026; a solid plate since lane C2, 29 November): the kit frame's plate, 540 x 584 so the 417 px option rows
// stand inside its gilt bead (about 40 px from the sides, 54 from the top and bottom) and it fits a 720 px screen; "Options" on the kit
// title plate between the upper carvings; the four tabs the engine switches on the kit tab (gfx/interface/tab_small_110.dds, kit.json
// engine: the open tab first); the tab body a kit well; each option row the kit row (a sized ground copy); Back and Apply a pair of kit
// tablet strips under the body, and the music player's button a kit tablet strip too. Every vanilla name is kept; the old tab bar's dark band is parked.
export const SETTINGS_SPRITE_SWAPS = { GFX_generic_bg_417: 'GFX_econ_row_417x29_ground', GFX_button_261x34_2: 'GFX_zin_frontend_tablet_260x36' };
// the body holds each tab's last row (the Game tab's reaches y 472), Back and Apply 8 px under it and clear of the bead
export const SETTINGS = { w: 540, h: 584, shift: 30, title: { w: 260, h: 36, y: 12, textH: 28 }, body: { x: 49, y: 105, w: 442, h: 375 }, buttons: { y: 488, inset: 64, w: 124 } };
const SW = SETTINGS, settingsTablet = 'GFX_zin_frontend_tablet_124x36';
// [what, text, replacement]: each must match exactly once inside menu_settings_ingame
export const SETTINGS_PATCHES = [
  ['size', /size = \{ width=480 height = 600 \}/, `size = { width=${SW.w} height = ${SW.h} }`],
  // the Game tab's last row ("Open the offline Chronicle of Aoaz first", 259 px at the 1.2 type size) wraps to two lines inside the tab's
  // 240 px body, beside its checkbox (interface audit sweep, docs/plans/ui_fixes/README.md section 5)
  ['home wiki', /name = "home_wiki_title"\s*position = \{ x = 74 y = 273 \}(\s*textureFile = ""\s*font = "hoi_18mbs"\s*borderSize = \{x = 0 y =0\}\s*text = "HOME_WIKI"\s*)maxWidth = 138\s*maxHeight = 20/,
    'name = "home_wiki_title"\n\t\t\t\t\tposition = { x = 74 y = 266 }$1maxWidth = 160\n\t\t\t\t\tmaxHeight = 36'],
  ['position', /position = \{ x= -240 y = -200 \}/, `position = { x= ${-SW.w / 2} y = ${-SW.h / 2} }`],
  ['frame', /quadTextureSprite ="GFX_settings_popup_bg"/, `quadTextureSprite ="${plateSprite([SW.w, SW.h])}"`],
  ['title', /instantTextBoxType=\{\s*position = \{x = 105 y = 25 \}\s*name = "settings_label"\s*font = "hoi_36header"\s*borderSize = \{x = 0 y = 0\}\s*maxWidth = 250\s*maxHeight = 18/,
    `containerWindowType = {
				name = "zin_settings_title_plate"
				position = { x = ${(SW.w - SW.title.w) / 2} y = ${SW.title.y} }
				size = { width = ${SW.title.w} height = ${SW.title.h} }
				background = {
					name = "Background"
					quadTextureSprite = "GFX_zin_kit_title"
					alwaystransparent = yes
				}
			}

			instantTextBoxType={
				position = {x = ${(SW.w - SW.title.w) / 2} y = ${SW.title.y + (SW.title.h - SW.title.textH) / 2} }
				name = "settings_label"
				font = "hoi_24header"
				borderSize = {x = 0 y = 0}
				maxWidth = ${SW.title.w}
				maxHeight = ${SW.title.textH}`],
  ['old tab band', /name = "tabs_background"\s*quadTextureSprite ="GFX_diplo_popup_bottom"\s*position = \{ x = -7 y = 53 \}/, `name = "tabs_background"
				quadTextureSprite ="GFX_diplo_popup_bottom"
				position = { x = -7 y = ${HIDDEN_Y} }
				hide = yes`],
  ['body', /spriteType = "GFX_settings_tabs_bottom"\s*position = \{ x = 6 y = 92 \}\s*size = \{ x = 466 y = 430 \}/, `quadTextureSprite = "GFX_zin_kit_well"
				position = { x = ${SW.body.x} y = ${SW.body.y} }
				size = { x = ${SW.body.w} y = ${SW.body.h} }`],
  ...[25, 132, 240, 347].map((x, i) => [`tab ${i + 1}`, new RegExp(`name = "settings_tab_${i + 1}"\\s*position = \\{ x = ${x} y = 68 \\}`), `name = "settings_tab_${i + 1}"
				position = { x = ${x + SW.shift} y = 68 }`]),
  ['apply', /name = "ApplyButton"\s*position = \{ x = 324 y = 470 \}\s*quadTextureSprite ="GFX_button_123x34"/, `name = "ApplyButton"
					position = { x = ${SW.w - SW.buttons.inset - SW.buttons.w} y = ${SW.buttons.y} }
					quadTextureSprite ="${settingsTablet}"`],
  ['back', /name = "BackButton"\s*position = \{ x = 34 y = 470 \}\s*quadTextureSprite ="GFX_button_123x34"/, `name = "BackButton"
				position = { x = ${SW.buttons.inset} y = ${SW.buttons.y} }
				quadTextureSprite ="${settingsTablet}"`],
];
export const SETTINGS_VALUES = ['mode_value', 'resolution_value', 'refreshrate_value', 'multisample_value', 'tex_quality_value', 'ui_scaling_value', 'autosave_value'];
// the four tab bodies (menu_settings_AUDIO, _CONTROLS, _VIDEO, _GAME) at x 10 move with the tabs
const SETTINGS_BODY_X = [/(name = "menu_settings_(?:AUDIO|CONTROLS|VIDEO|GAME)"\s*position = \{ x= )10( y = 100 \})/g, `$1${10 + SW.shift}$2`];
export function settingsWindow(text) {
  const win = topWindows(text).find(x => x.name === 'menu_settings_ingame');
  if (!win) throw new Error('dialogs: no menu_settings_ingame');
  let block = text.slice(win.start, win.end);
  for (const [what, re, rep] of SETTINGS_PATCHES) {
    const g = new RegExp(re.source, 'g');
    if ((block.match(g) ?? []).length !== 1) throw new Error(`dialogs: the options ${what} patch does not match once`);
    block = block.replace(g, rep);
  }
  if ((block.match(SETTINGS_BODY_X[0]) ?? []).length !== 4) throw new Error('dialogs: expected four tab bodies of the options window');
  block = block.replace(SETTINGS_BODY_X[0], SETTINGS_BODY_X[1]);
  // the engine fills each setting's value between its arrows: the neutral value tone sets it apart from its label (owner answer 194, kit.md "Values in text")
  for (const name of SETTINGS_VALUES) block = setKeys(block, `menu_settings_ingame/${name}`, { text_color_code: toneCode('neutral') });
  return text.slice(0, win.start) + block + text.slice(win.end);
}

// ---------------------------------------------------------------------------------------------------- the Gathering Dark history
// The Gathering Dark's history in the kit (the lead, 23 November 2026: walnut and woad like every other window, the warning kept as a red
// title; owner answer 199: every edge on one grid, the four heads kit pieces that span their columns, each head's words centred in its own tab
// and its column's content centred under the same axis). The thin frame of a window with a wide list (content 32 px in on the sides, 40 at the
// foot: the frame's bands are 24 and 32 px, so each leaves 8 px of air), the title on the kit plate with its words in the danger red, the list
// well a plate of its own with the scrolling container inset 8 px inside its rim (so the kit slider stands inside the rim), four kit tabs seated
// on the well's top edge that tile the well's width less the slider zone, and Close the kit's tablet strip. The base game's names are kept, so
// the engine binds every control.
export const TENSION = {
  w: 600, h: 560, margin: 32, foot: 40,
  title: { w: 296, h: 40, y: 12, textH: 32 },
  list: { x: 32, y: 108, w: 536, h: 352 },   // the well
  pad: 8,                                    // the scrolling container stands this far inside the well's rim
  sb: 32,                                    // the slider zone: from the last head's right edge to the well's right edge (the kit slider is 18 px, 5 px inside the container's edge)
  sort: { h: 32, labelW: [88, 96, 96, 96] },
  cols: [104, 168, 120, 112],                // Date, Realm, Gathering Dark, Wars Waged: they sum to list.w - sb
  flag: { frame: 52, gap: 4, name: 112 },    // the realm column's unit: the flag in its frame and the name, centred together under the head
  close: { w: 152, h: 36 },
  entry: { h: 41, slot: 504, date: 88, value: 64, reason: 104 },
};
// the columns' spans (window coordinates) and the axis each column's content is centred on: the centre of its head
export const TENSION_COLS = (() => {
  let x = TENSION.list.x;
  return TENSION.cols.map(w => { const c = { x, w, axis: x + w / 2 }; x += w; return c; });
})();
export const TENSION_AXES = TENSION_COLS.map(c => c.axis);
// the scrolling container and where a row begins (the container's left edge, the grid at its origin)
export const TENSION_SCROLL = { x: TENSION.list.x + TENSION.pad, y: TENSION.list.y + TENSION.pad, w: TENSION.list.w - 2 * TENSION.pad, h: TENSION.list.h - 2 * TENSION.pad };
const TENSION_ENTRY_X = TENSION_SCROLL.x;
export const TENSION_ROW_W = TENSION.list.x + TENSION.list.w - TENSION.sb - TENSION_ENTRY_X;   // rows end where the last head ends
// the realm unit: frame, gap and name box, centred on the realm column's axis
export const TENSION_REALM = (() => {
  const w = TENSION.flag.frame + TENSION.flag.gap + TENSION.flag.name, x = TENSION_AXES[1] - w / 2;
  return { x, w, frameX: x, nameX: x + TENSION.flag.frame + TENSION.flag.gap };
})();
const tensionRel = x => x - TENSION_ENTRY_X;
// a column head is a kit tab seated on the list well's top edge (owner answer 194: tabs never float); it spans its column, and its words are a
// text of their own centred in the tab
const sortHead = (name, i, tooltip) => `
		buttonType = {
			name = "${name}"
			quadTextureSprite = "GFX_zin_kit_tab"
			size = { x = ${TENSION_COLS[i].w} y = ${TENSION.sort.h} }
			clicksound = click_default
			position = { x = ${TENSION_COLS[i].x} y = ${TENSION.list.y - TENSION.sort.h} }
			pdx_tooltip = ${tooltip}
		}`;
const sortLabel = (name, i, text) => `
		instantTextboxType = {
			name = "${name}_label"
			position = { x = ${TENSION_AXES[i] - TENSION.sort.labelW[i] / 2} y = ${TENSION.list.y - TENSION.sort.h + (TENSION.sort.h - 16) / 2} }
			font = "hoi_16mbs"
			text = ${text}
			maxWidth = ${TENSION.sort.labelW[i]}
			maxHeight = 16
			fixedsize = yes
			format = centre
			alwaystransparent = yes
		}`;
// the rows of the list: the base game's entry with its elements in the four columns (the realm and the date no longer stack)
export const TENSION_ENTRY = `
	containerWindowType = {
		name = "world_tension_entry"
		position = { x=0 y=0 }
		size = { width = ${TENSION_ROW_W} height = ${TENSION.entry.h} }
		orientation = upper_left

		background = {
			name = "Background"
			quadTextureSprite ="GFX_world_tension_entry"
		}

		iconType = {
			name = "country_flag"
			quadTextureSprite ="GFX_flag_small2"
			position = { x= ${tensionRel(TENSION_REALM.frameX) + 5} y = 6 }
			Orientation = "UPPER_LEFT"
		}

		iconType = {
			name = "country_flag_frame"
			spriteType = "GFX_diplo_countrylist_flag_frame"
			position = { x = ${tensionRel(TENSION_REALM.frameX)} y = 2 }
			alwaystransparent = yes
		}

		instantTextboxType = {
			name = "country_name"
			position = { x=${tensionRel(TENSION_REALM.nameX)} y=12 }
			font = "hoi_16mbs"
			maxWidth = ${TENSION.flag.name}
			maxHeight = 20
			fixedsize = yes
			format = centre
		}

		instantTextboxType = {
			name = "date"
			position = { x=${tensionRel(TENSION_AXES[0] - TENSION.entry.date / 2)} y=12 }
			font = "hoi_16mbs"
			maxWidth = ${TENSION.entry.date}
			maxHeight = 20
			fixedsize = yes
			format = centre
		}

		iconType = {
			name = "tracking_icon"
			position = {x=${tensionRel(TENSION_COLS[2].x + 4)} y=7}
			quadTextureSprite ="GFX_leader_en_route"
			alwaystransparent = yes
		}

		instantTextboxType = {
			name = "value"
			position = {x=${tensionRel(TENSION_AXES[2] - TENSION.entry.value / 2)} y=12}
			font = "hoi_16mbs"
			maxWidth = ${TENSION.entry.value}
			maxHeight = 20
			format = centre
		}

		instantTextboxType = {
			name = "reason"
			position = {x=${tensionRel(TENSION_AXES[3] - TENSION.entry.reason / 2)} y=4}
			font = "hoi_16mbs"
			maxWidth = ${TENSION.entry.reason}
			maxHeight = 32
			format = centre
		}
	}`;
export const TENSION_POPUP = `
	containerWindowType = {
		name = "world_tension_popup"
		position = { x = -${TENSION.w / 2} y = -${TENSION.h / 2} }
		size = { width = ${TENSION.w} height = ${TENSION.h} }
		orientation = center
		moveable = yes
		fade_time = 200
		fade_type = linear
		click_to_front = yes

		background = {
			name = "Background"
			quadTextureSprite = "GFX_zin_kit_frame_thin"
		}
		containerWindowType = {
			name = "zin_tension_title"
			position = { x = ${(TENSION.w - TENSION.title.w) / 2} y = ${TENSION.title.y} }
			size = { width = ${TENSION.title.w} height = ${TENSION.title.h} }
			background = {
				name = "zin_tension_title_bg"
				quadTextureSprite = "GFX_zin_kit_title"
				alwaystransparent = yes
			}
		}
		instantTextboxType = {
			name = "window_name"
			position = { x = ${(TENSION.w - TENSION.title.w) / 2} y = ${TENSION.title.y + (TENSION.title.h - TENSION.title.textH) / 2} }
			font = "hoi_24header"
			text = THREAT_WINDOW_NAME
			text_color_code = "R"
			maxWidth = ${TENSION.title.w}
			maxHeight = ${TENSION.title.textH}
			fixedsize = yes
			format = centre
			alwaystransparent = yes
		}
		buttonType = {
			name = "close_button"
			position = { x = ${(TENSION.w - TENSION.close.w) / 2} y = ${TENSION.h - TENSION.foot - TENSION.close.h} }
			quadTextureSprite = "GFX_zin_kit_tablet"
			size = { x = ${TENSION.close.w} y = ${TENSION.close.h} }
			buttonFont = "hoi_20bs"
			shortcut = "ESCAPE"
			Orientation = "UPPER_LEFT"
			buttonText = "DIPLOMACY_CLOSE"
			pdx_tooltip = "CLOSE"
			clicksound = click_close
		}
${sortHead('sort_date_button', 0, 'SORT_BY_DATE')}
${sortHead('sort_country_button', 1, 'SORT_BY_COUNTRY')}
${sortHead('sort_value_button', 2, 'SORT_BY_TENSION')}
${sortHead('show_wars_button', 3, 'SHOW_WARS')}
${sortLabel('sort_date_button', 0, 'DATE_NAME')}
${sortLabel('sort_country_button', 1, 'country')}
${sortLabel('sort_value_button', 2, 'WORLD_TENSION_NAME')}
${sortLabel('show_wars_button', 3, 'WORLD_TENSION_WARS')}

		containerWindowType = {
			name = "zin_tension_well"
			position = { x = ${TENSION.list.x} y = ${TENSION.list.y} }
			size = { width = ${TENSION.list.w} height = ${TENSION.list.h} }
			background = {
				name = "zin_tension_well_bg"
				quadTextureSprite = "GFX_zin_kit_well"
				alwaystransparent = yes
			}
		}

		containerWindowType = {
			name = "tension_entries_wnd"
			position = { x = ${TENSION_SCROLL.x} y = ${TENSION_SCROLL.y} }
			orientation = upper_left
			size = { width = ${TENSION_SCROLL.w} height = ${TENSION_SCROLL.h} }
			margin = { top = 8 left = 0 bottom = 8 right = ${TENSION_SCROLL.x + TENSION_SCROLL.w - (TENSION.list.x + TENSION.list.w - TENSION.sb)} }
			verticalScrollbar = "zin_kit_vertical_slider"
			scroll_wheel_factor = 44
			smooth_scrolling = yes

			gridBoxType = {
				name = "list"
				position = { x = 0 y = 4 }
				size = { width = ${TENSION_ROW_W} height = 100%% }
				max_slots_horizontal = 1
				slotsize = { width = ${TENSION_ROW_W} height = ${TENSION.entry.h + 3} }
			}
			instantTextboxType = {
				name = "no_surces_info"
				position = { x = 0 y = 48 }
				font = "hoi_18mbs"
				text = NO_THREAT_SOURCES_WINDOW
				maxWidth = ${TENSION_SCROLL.w}
				maxHeight = 100
				format = center
			}
		}
	}`;

// Swaps sprite references (`spriteType = "X"` or `quadTextureSprite = "X"`) inside the named top-level windows (or the whole file).
export function swapSprites(text, swaps, windows) {
  const re = new RegExp(`((?:spriteType|quadTextureSprite)\\s*=\\s*"?)(${Object.keys(swaps).join('|')})("?)`, 'g');
  let n = 0;
  const sub = s => s.replace(re, (_, a, name, b) => { n++; return `${a}${swaps[name]}${b}`; });
  if (!windows) return { text: sub(text), n };
  const wins = topWindows(text).filter(w => windows.includes(w.name)).sort((a, b) => b.start - a.start);
  let out = text;
  for (const w of wins) out = out.slice(0, w.start) + sub(out.slice(w.start, w.end)) + out.slice(w.end);
  return { text: out, n };
}

export function dialogOverrides(read = f => readFileSync(`${GAME}/${f}`, 'latin1')) {
  const files = new Map();
  const ev = operativeText(replaceWindows(read('interface/eventwindow.gui'), { EventWindow: EVENT_WINDOW, EventWindow_leader: EVENT_WINDOW_LEADER, EventWindow_News: EVENT_WINDOW_NEWS, event_option_entry: EVENT_OPTION_ENTRY }));
  files.set('interface/eventwindow.gui', HEAD('interface/eventwindow.gui') + ev);
  let menu = replaceWindows(read('interface/ingamemenu.gui'), { ingamemenu: INGAME_MENU, ingamemenu_load: saveLoadWindow('load'), ingamemenu_save: saveLoadWindow('save') });
  for (const [win, swaps] of Object.entries(MENU_SPRITE_SWAPS)) {
    const r = swapSprites(menu, swaps, [win]);
    if (r.n !== Object.keys(swaps).length) throw new Error(`dialogs: ${win} swapped ${r.n} sprites, expected ${Object.keys(swaps).length}`);
    menu = r.text;
  }
  files.set('interface/ingamemenu.gui', HEAD('interface/ingamemenu.gui') + menu);
  files.set('interface/worldtensionwindowpopup.gui', HEAD('interface/worldtensionwindowpopup.gui') + replaceWindows(read('interface/worldtensionwindowpopup.gui'), { world_tension_popup: TENSION_POPUP, world_tension_entry: TENSION_ENTRY }));
  files.set('interface/messagesettings.gui', HEAD('interface/messagesettings.gui') + replaceWindows(read('interface/messagesettings.gui'), { MessageSettingWindow: MESSAGE_SETTING_WINDOW }));
  const st = swapSprites(settingsWindow(read('interface/settings.gui')), SETTINGS_SPRITE_SWAPS);
  if (st.n < 1) throw new Error(`dialogs: settings.gui swapped ${st.n} sprites`);
  files.set('interface/settings.gui', HEAD('interface/settings.gui') + st.text);
  return files;
}

// ==================================================================================================== build
export async function buildDialogs(staged, opts = {}) {
  const { sprites, sources } = await buildDialogSprites(opts);
  const manifest = [];
  const written = new Set();
  for (const s of sprites) {
    if (written.has(s.texture)) continue;
    written.add(s.texture);
    const bytes = dds(fromRaw(s.img.data, s.img.w, s.img.h));
    staged.add(s.texture, bytes);
    manifest.push({ out: s.texture, source: s.source, sourceSha256: s.sourceSha256, cells: [...new Set(s.cellKeys)].sort(ord), sheets: [s.sheetId], ops: [...s.ops, 'dds a8r8g8b8'], sha256: sha256(bytes) });
  }
  staged.add(DIALOGS_GFX, Buffer.from(dialogsGfx(sprites)));
  const overrides = dialogOverrides(opts.read);
  for (const [rel, text] of overrides) staged.add(rel, Buffer.from(text, 'latin1'));
  staged.add(DIALOGS_MANIFEST, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_dialogs.mjs', files: manifest.sort((a, b) => ord(a.out, b.out)) }, null, 1) + '\n'));
  return { sprites, sources, overrides: [...overrides.keys()], manifest, counts: { sprites: sprites.length, textures: manifest.length, overrides: overrides.size } };
}
