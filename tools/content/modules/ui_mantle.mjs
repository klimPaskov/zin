// The Mantle of Aen display (interface lane D, 27 November 2026; docs/plans/aenor_rework/mantle_display.md is the hand-over, plan.md section 5.2
// the design, docs/plans/aenor_rework/mantle_display_ui.md this display's own page).
//
//   buildMantleDisplay(staged, { file })  -> { files, textures }
//
// A scripted GUI attached to the decision category `zin_aenor_cat_mantle` (the category names it: `scripted_gui = zin_mantle_display`,
// context_type = decision_category, the vanilla precedents sov_paranoia_system_ui and MTG_naval_treaties_ui). It shows the seven old crowns
// around Parim in a 500 x 256 window, three columns and three rows: Leimon, Arcedor and Merandor on the left, Eronola, Avenora and Torenor on
// the right, the Parim arch over Aenoro in the middle. Every crown is a plaque of 148 x 76 px: its mark, its name, its standing word, a
// Mantle-right gauge (ticks at 50, where the crown takes the holder's side, and at 100, where it can be taken under the Mantle) and the number.
// The display only reads. It reads the focus lane's globals (zin_mantle_right_<n> 0 to 100, zin_mantle_standing_<n> 0 to 6, zin_mantle_count,
// zin_mantle_needed, the flags zin_mantle_open and zin_mantle_proclaimed and the country flag zin_mantle_holder) and computes no game state.
//
// How a value reaches the screen (docs: common/scripted_guis/_documentation.md; the wiki's Properties section):
//   - the plaque's frame is one of seven sprites, one per standing (seven forms of their own, not one frame recoloured): the property
//     `image` takes a scripted localisation that names the sprite from the crown's standing (common/scripted_localisation/zin_mantle_display.txt);
//   - the standing word is the same scripted localisation over the focus lane's names zin_mantle_standing_name_<k>;
//   - the gauge is the court meters' technique (lib/mech_court_gui.mjs meterAt): a clipping well, a strip inside it and a fill on the strip whose
//     x is the property `x = global.zin_mantle_right_<n>`: the well is exactly 100 px, so the share and the offset are the same number;
//     a Mantled crown shows the gilt fill whole (its standing, not its number);
//   - the six threads from the arch to the plaques are two icons each (dim, bright); the outer crown's standing picks one;
//   - the closed ring and the banner of the Second Mantling show while the global flag `zin_mantle_proclaimed` holds.
// The engine ignores a container's visible trigger in places (kit.md, build 14), so every trigger sits on a leaf (an icon or a text box).
// The window refreshes off `global.zin_mantle_ui_version` (the focus lane's helper adds 1 to it whenever a value changes).
//
// Art: every sprite is cut by crop and resize from an accepted generated source in art/source/ui/mantle/ (provenance in art/source/provenance.jsonl),
// written as an uncompressed DDS under gfx/interface/zin/mantle/. Nothing is drawn in code.
// A crown's mark is that realm's own flag (owner answer 368: "use real flags, instead of invented symbols"): the engine draws the realm's current
// flag (the property `image = "[<TAG>.GetFlag]"`, the base game's MTG_naval_treaties_ui and ROM diplomacy precedent) in a masked flag sprite of the
// mark's width, so the plaque follows the realm's flag as it changes. The sprite's mask and overlay are no visible art: the mask is white over the
// flag's box, the overlay clear (the top bar's GFX_zin_tb_flag does the same). A crown with no realm yet (Merandor and Avenora are released only
// in the fall and have no tag) keeps its drawn mark until its realm exists.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { rawFile, ZIN } from '../lib/paths.mjs';
import { ddsA8R8G8B8Mips } from '../lib/map_raster.mjs';
import { INK_FORM } from '../lib/ink_faces.mjs';
import { countryTable } from '../lib/roster.mjs';

const sha256 = b => createHash('sha256').update(b).digest('hex');

export const FILES = { gui: 'interface/zin_mantle_display.gui', gfx: 'interface/zin_mantle_display.gfx', scripted: 'common/scripted_guis/zin_mantle_display.txt', scriptedLoc: 'common/scripted_localisation/zin_mantle_display.txt', loc: 'zin_mantle_display', manifest: 'art/source/mantle_display_manifest.json' };
export const GUI_NAME = 'zin_mantle_display';
export const WINDOW = 'zin_mantle_display_window';
// the focus lane's names (docs/plans/aenor_rework/mantle_display.md)
export const READS = { right: n => `global.zin_mantle_right_${n}`, standing: n => `global.zin_mantle_standing_${n}`, count: 'global.zin_mantle_count', needed: 'global.zin_mantle_needed', dirty: 'global.zin_mantle_ui_version', open: 'zin_mantle_open', proclaimed: 'zin_mantle_proclaimed', holder: 'zin_mantle_holder' };
export const STANDINGS = ['folded', 'crowned', 'free', 'lamp', 'heir', 'claimant', 'mantled'];
export const MANTLED = 6;

// The window's geometry in px (the decision list's category rows are 500 wide).
export const WIN = { w: 500, h: 264 };
// A plaque is 148 x 76: its body starts ORN px down, and a frame's top ornament (the crown, the lamp, the spear) stands in the strip above it.
export const ORN = 8;
export const PLAQUE = { w: 148, h: 80 };
export const COL_X = [12, 176, 340];
export const ROW_Y = [8, 92, 176];
export const ARCH = { x: COL_X[1], y: ROW_Y[0], w: PLAQUE.w, h: ROW_Y[1] + PLAQUE.h - ROW_Y[0] };
// Inside a plaque: the mark, the name, the standing word with the number at the end of its row, and the gauge under them (a Mantled frame carries its own clasp pin).
export const IN = {
  mark: { x: 8, y: 12, w: 50, h: 42 },
  name: { x: 65, y: 11, w: 78, h: 18, font: 'hoi_18mbs' },
  // the standing word stands on a vellum plate of the kit (the concept's small tablet), in the ink face
  wordPlate: { x: 65, y: 29, w: 76, h: 22 },
  word: { x: 69, y: 31, w: 68, h: 18, font: INK_FORM.hoi_16mbs },
  gauge: { x: 6, y: 54, w: 112, h: 22, wellX: 6, wellY: 5, wellW: 100, wellH: 12 },
  value: { x: 118, y: 57, w: 24, h: 18, font: 'hoi_16mbs' },
  ticks: [50, 100],
  tick: { w: 8, h: 26 },
};
// Inside the arch (148 x 164; the field is about 110 px wide from y 30 to y 150): the name, then the crown seal between two laurel sprays, then the two lines of the count.
export const ARCH_IN = {
  name: { y: 30, h: 28, font: 'hoi_24header' },
  laurels: { x: 26, y: 64, w: 96, h: 48 },
  seal: { x: 54, y: 68, w: 40, h: 40 },
  count: { y: 118, h: 18, font: 'hoi_16mbs' },
  needed: { y: 136, h: 18, font: 'hoi_16mbs' },
  textX: 9, textW: 130,
};
// The proclaimed state's banner crowns the arch (it covers the arch's top fleur) and stands clear of the top plaques at their corners.
export const BANNER = { x: 172, y: 0, w: 156, h: 26 };
export const THREAD = { w: 32, h: 24 };
export const CLIP_SPRITE = 'GFX_blank_leader_portrait';
export const GROUND = 'GFX_zin_kit_well';

// The seven crowns, in the focus lane's fixed order. col/row place the plaque; side is the thread's side (arch left or right of the plaque).
export const CROWNS = [
  { n: 1, key: 'leimon', name: 'Leimon', col: 0, row: 0, side: 'L' },
  { n: 2, key: 'arcedor', name: 'Arcedor', col: 0, row: 1, side: 'L' },
  { n: 3, key: 'merandor', name: 'Merandor', col: 0, row: 2, side: 'L' },
  { n: 4, key: 'eronola', name: 'Eronola', col: 2, row: 0, side: 'R' },
  { n: 5, key: 'avenora', name: 'Avenora', col: 2, row: 1, side: 'R' },
  { n: 6, key: 'torenor', name: 'Torenor', col: 2, row: 2, side: 'R' },
  { n: 7, key: 'aenoro', name: 'Aenoro', col: 1, row: 2, side: null },
];
// A flag mark: the realm's flag at its own aspect (82 x 52), as wide as the mark's place and centred in its height.
export const FLAG = { w: IN.mark.w, h: Math.round(IN.mark.w * 52 / 82) };
FLAG.x = IN.mark.x; FLAG.y = IN.mark.y + Math.round((IN.mark.h - FLAG.h) / 2);

// The crowns' tags, as the rework resolves them (modules/aenor_rework.mjs): a crown's realm by its roster name, or a pending crown's place
// (data/aenor_places.json realms.<key>.tag), null while it has none. Resolved once per run.
let tagCache = null;
export function crownTags({ countries } = {}) {
  if (tagCache && !countries) return tagCache;
  const rows = countries ?? countryTable();
  const byName = new Map(rows.map(c => [c.name, c.tag]));
  const D = JSON.parse(readFileSync(`${ZIN}/tools/content/data/aenor_rework.json`, 'utf8'));
  const places = JSON.parse(readFileSync(`${ZIN}/tools/content/data/aenor_places.json`, 'utf8'));
  const tags = new Map(D.mantle.crowns.map(c => [c.n, (c.realm ? byName.get(c.realm) : places.realms[c.pending]?.tag) ?? null]));
  if (!countries) tagCache = tags;
  return tags;
}

export const tagOf = c => crownTags().get(c.n) ?? null;
// the crowns whose mark is the drawn sign (no realm yet), and the masked flag sprite of the others
export const markCrowns = () => CROWNS.filter(c => !tagOf(c));
export const FLAG_SPRITE = 'GFX_zin_mantle_flag';
export const FLAG_TEX = { mask: 'gfx/interface/zin/mantle/flag_mask.dds', overlay: 'gfx/interface/zin/mantle/flag_overlay.dds' };

export const at = c => ({ x: COL_X[c.col], y: ROW_Y[c.row] });
// a thread joins a side plaque to the column next to it (the arch in rows 1 and 2, Aenoro in row 3); it lies in the 16 px gap
export const threadAt = c => { const p = at(c), gap = COL_X[1] - (COL_X[0] + PLAQUE.w); const x = c.side === 'L' ? COL_X[0] + PLAQUE.w + gap / 2 - THREAD.w / 2 : COL_X[2] - gap / 2 - THREAD.w / 2; return { x, y: p.y + ORN + (PLAQUE.h - ORN) / 2 - THREAD.h / 2 }; };

// The gauge fills are full-canvas textures (the family refuses an opaque strip, so the accepted sources are the raw 2172 x 724 pictures); the band
// that holds the highlight line is cut from the middle: a crop of 8.33 : 1, the aspect of the 100 x 12 well.
export const FILL_BOX = { left: 0, top: 100, width: 2172, height: 261 };
// The art: sprite name, source (art/source/ui/mantle/<file>.png) and final size; the sources are 2x (the fills: a crop of the raw picture).
const ASSETS = () => [
  ...markCrowns().map(c => ({ sprite: `GFX_zin_mantle_mark_${c.n}`, file: `mantle_mark_${c.n}_${c.key}`, size: [IN.mark.w, IN.mark.h] })),
  ...STANDINGS.map((s, k) => ({ sprite: `GFX_zin_mantle_plaque_${k}`, file: `plaque_${k}_${s}`, size: [PLAQUE.w, PLAQUE.h], plaque: true })),
  { sprite: 'GFX_zin_mantle_arch', file: 'arch_plain', size: [ARCH.w, ARCH.h] },
  { sprite: 'GFX_zin_mantle_seal', file: 'arch_seal', size: [ARCH_IN.seal.w, ARCH_IN.seal.h] },
  { sprite: 'GFX_zin_mantle_laurels', file: 'arch_laurels', size: [ARCH_IN.laurels.w, ARCH_IN.laurels.h] },
  { sprite: 'GFX_zin_mantle_ring', file: 'ring_closed', size: [WIN.w, WIN.h] },
  { sprite: 'GFX_zin_mantle_banner', file: 'banner_proclaimed', size: [BANNER.w, BANNER.h], trim: true },
  { sprite: 'GFX_zin_mantle_thread_faint', file: 'thread_faint', size: [THREAD.w, THREAD.h] },
  { sprite: 'GFX_zin_mantle_thread_bright', file: 'thread_bright', size: [THREAD.w, THREAD.h] },
  { sprite: 'GFX_zin_mantle_groove', file: 'gauge_groove', size: [IN.gauge.w, IN.gauge.h] },
  { sprite: 'GFX_zin_mantle_fill_blue', file: 'gauge_fill_blue', size: [IN.gauge.wellW, IN.gauge.wellH], box: FILL_BOX },
  { sprite: 'GFX_zin_mantle_fill_gilt', file: 'gauge_fill_gilt', size: [IN.gauge.wellW, IN.gauge.wellH], box: FILL_BOX },
  { sprite: 'GFX_zin_mantle_tick', file: 'gauge_tick', size: [IN.tick.w, IN.tick.h] },
];
export const assets = () => ASSETS().map(a => ({ ...a, tex: `gfx/interface/zin/mantle/${a.file.replace(/^mantle_/, '')}.dds`, source: `ui/mantle/${a.file}.png` }));

const HEAD = '# Generated by the ZIN content builder (tools/content/modules/ui_mantle.mjs, interface lane D). Do not edit by hand.';
const tabs = (s, n) => s.split('\n').map(l => (l ? '\t'.repeat(n) + l : l)).join('\n');
const pos = (x, y) => `position = { x = ${x} y = ${y} }`;
const icon = (name, sprite, x, y, extra = '') => `iconType = {\n\tname = "${name}"\n\tspriteType = "${sprite}"\n\t${pos(x, y)}\n\talwaystransparent = yes${extra ? `\n\t${extra}` : ''}\n}`;
const text = (name, key, box, { format = 'left', color } = {}) => `instantTextboxType = {\n\tname = "${name}"\n\t${pos(box.x, box.y)}\n\tfont = "${box.font}"\n\ttext = "${key}"\n\tmaxWidth = ${box.w}\n\tmaxHeight = ${box.h}\n\tfixedsize = yes\n\tformat = ${format}${color ? `\n\ttext_color_code = "${color}"` : ''}\n\talwaystransparent = yes\n}`;

// One plaque: frame (the sprite its standing picks, the whole plaque's tooltip), mark, name, standing word, number, gauge.
function plaque(c) {
  const p = at(c), id = `zin_mantle_p${c.n}`, g = IN.gauge;
  const parts = [
    `iconType = {\n\tname = "${id}_frame"\n\tspriteType = "GFX_zin_mantle_plaque_2"\n\t${pos(0, 0)}\n\tpdx_tooltip = "zin_mantle_ui_tt_${c.n}"\n}`,
    tagOf(c) ? `iconType = {\n\tname = "${id}_mark"\n\tquadTextureSprite = "${FLAG_SPRITE}"\n\t${pos(FLAG.x, FLAG.y)}\n\talwaystransparent = yes\n}` : icon(`${id}_mark`, `GFX_zin_mantle_mark_${c.n}`, IN.mark.x, IN.mark.y),
    text(`${id}_name`, `zin_mantle_crown_${c.n}`, IN.name, { color: 'W' }),
    icon(`${id}_word_plate`, 'GFX_zin_mantle_word_plate', IN.wordPlate.x, IN.wordPlate.y),
    text(`${id}_word`, `zin_mantle_ui_word_${c.n}`, IN.word, { format: 'center', color: 'b' }),
    icon(`${id}_groove`, 'GFX_zin_mantle_groove', g.x, g.y),
    `containerWindowType = {\n\tname = "${id}_well"\n\t${pos(g.x + g.wellX, g.y + g.wellY)}\n\tsize = { width = ${g.wellW} height = ${g.wellH} }\n\tclipping = yes\n\tbackground = {\n\t\tname = "${id}_well_bg"\n\t\tspriteType = "${CLIP_SPRITE}"\n\t}\n\tcontainerWindowType = {\n\t\tname = "${id}_strip"\n\t\t${pos(-g.wellW, 0)}\n\t\tsize = { width = ${g.wellW * 2} height = ${g.wellH} }\n\t\tclipping = no\n\t\t${tabs(icon(`${id}_fill_blue`, 'GFX_zin_mantle_fill_blue', 0, 0), 2).trimStart()}\n\t\t${tabs(icon(`${id}_fill_gilt`, 'GFX_zin_mantle_fill_gilt', g.wellW, 0), 2).trimStart()}\n\t}\n}`,
    ...IN.ticks.map(t => icon(`${id}_tick_${t}`, 'GFX_zin_mantle_tick', Math.round(g.x + g.wellX + t * g.wellW / 100 - IN.tick.w / 2) - (t === 100 ? 2 : 0), g.y - (IN.tick.h - g.h) / 2)),
    text(`${id}_value`, `zin_mantle_ui_value_${c.n}`, IN.value, { format: 'right' }),
  ];
  return `containerWindowType = {\n\tname = "${id}"\n\t${pos(p.x, p.y)}\n\tsize = { width = ${PLAQUE.w} height = ${PLAQUE.h} }\n\tclipping = no\n${parts.map(s => tabs(s, 1)).join('\n')}\n}`;
}

function arch() {
  const A = ARCH, t = ARCH_IN;
  const parts = [
    `iconType = {\n\tname = "zin_mantle_arch_frame"\n\tspriteType = "GFX_zin_mantle_arch"\n\t${pos(0, 0)}\n\tpdx_tooltip = "zin_mantle_ui_tt_arch"\n}`,
    icon('zin_mantle_arch_laurels', 'GFX_zin_mantle_laurels', t.laurels.x, t.laurels.y),
    icon('zin_mantle_arch_seal', 'GFX_zin_mantle_seal', t.seal.x, t.seal.y),
    text('zin_mantle_arch_name', 'zin_mantle_ui_parim', { x: t.textX, y: t.name.y, w: t.textW, h: t.name.h, font: t.name.font }, { format: 'center', color: 'W' }),
    text('zin_mantle_arch_count', 'zin_mantle_ui_arch_count', { x: t.textX, y: t.count.y, w: t.textW, h: t.count.h, font: t.count.font }, { format: 'center' }),
    text('zin_mantle_arch_needed', 'zin_mantle_ui_arch_needed', { x: t.textX, y: t.needed.y, w: t.textW, h: t.needed.h, font: t.needed.font }, { format: 'center' }),
  ];
  return `containerWindowType = {\n\tname = "zin_mantle_arch"\n\t${pos(A.x, A.y)}\n\tsize = { width = ${A.w} height = ${A.h} }\n\tclipping = no\n${parts.map(s => tabs(s, 1)).join('\n')}\n}`;
}

export function mantleGui() {
  const sides = CROWNS.filter(c => c.side);
  const threads = sides.flatMap(c => { const t = threadAt(c); return [icon(`zin_mantle_thread_faint_${c.n}`, 'GFX_zin_mantle_thread_faint', t.x, t.y), icon(`zin_mantle_thread_bright_${c.n}`, 'GFX_zin_mantle_thread_bright', t.x, t.y)]; });
  const proclaimed = [
    icon('zin_mantle_ring', 'GFX_zin_mantle_ring', 0, 0),
    icon('zin_mantle_banner', 'GFX_zin_mantle_banner', BANNER.x, BANNER.y),
    text('zin_mantle_banner_text', 'zin_mantle_ui_proclaimed', { x: BANNER.x + 8, y: BANNER.y + 2, w: BANNER.w - 16, h: 18, font: INK_FORM.hoi_16mbs }, { format: 'center', color: 'b' }).replace('alwaystransparent = yes', 'alwaystransparent = yes\n\tpdx_tooltip = "zin_mantle_ui_tt_proclaimed"'),
  ];
  // the closed ring lies under the plaques (its rim shows in their margins), the banner over them
  const [ring, ...banner] = proclaimed;
  const body = [...threads, ring, ...CROWNS.map(plaque), arch(), ...banner];
  return `${HEAD}\nguiTypes = {\n\tcontainerWindowType = {\n\t\tname = "${WINDOW}"\n\t\t${pos(0, 0)}\n\t\tsize = { width = ${WIN.w} height = ${WIN.h} }\n\t\tclipping = no\n\t\tbackground = {\n\t\t\tname = "zin_mantle_display_ground"\n\t\t\tquadTextureSprite = "${GROUND}"\n\t\t}\n\n${body.map(s => tabs(s, 2)).join('\n\n')}\n\t}\n}\n`;
}

export function mantleGfx() {
  const one = a => `\tspriteType = {\n\t\tname = "${a.sprite}"\n\t\ttexturefile = "${a.tex}"\n\t}`;
  // the standing word's plate: the kit's small vellum plate (data/ui/kit.json `vellum_plate`, border 10) laid at the plate's size
  const plate = `\tcorneredTileSpriteType = {\n\t\tname = "GFX_zin_mantle_word_plate"\n\t\tsize = { x = ${IN.wordPlate.w} y = ${IN.wordPlate.h} }\n\t\ttexturefile = "gfx/interface/zin/kit/vellum_plate.dds"\n\t\tborderSize = { x = 10 y = 10 }\n\t\ttilingCenter = no\n\t}`;
  const flag = `\tmaskedShieldType = {\n\t\tname = "${FLAG_SPRITE}"\n\t\ttextureFile1 = "${FLAG_TEX.overlay}"\n\t\ttextureFile2 = "${FLAG_TEX.mask}"\n\t\teffectFile = "gfx/FX/maskedflag.lua"\n\t}`;
  return `${HEAD}\nspriteTypes = {\n${assets().map(one).join('\n')}\n${plate}\n${flag}\n}\n`;
}

// The scripted GUI: attached to the category, shown to the holder while the Mantle is open; gates on leaves; the properties of the frames and fills.
export function mantleScripted() {
  const std = n => READS.standing(n);
  const isMantled = n => `check_variable = { ${std(n)} = ${MANTLED} }`;
  const trig = [];
  const gate = (name, body) => trig.push(`\t\t\t${name}_visible = {\n\t\t\t\t${body}\n\t\t\t}`);
  for (const c of CROWNS) {
    gate(`zin_mantle_p${c.n}_fill_blue`, `NOT = { ${isMantled(c.n)} }`);
    gate(`zin_mantle_p${c.n}_fill_gilt`, isMantled(c.n));
    if (c.side) { gate(`zin_mantle_thread_faint_${c.n}`, `NOT = { ${isMantled(c.n)} }`); gate(`zin_mantle_thread_bright_${c.n}`, isMantled(c.n)); }
  }
  for (const n of ['zin_mantle_ring', 'zin_mantle_banner', 'zin_mantle_banner_text']) gate(n, `has_global_flag = ${READS.proclaimed}`);
  gate('zin_mantle_arch_needed', `NOT = { has_global_flag = ${READS.proclaimed} }`);
  const props = [];
  for (const c of CROWNS) {
    props.push(`\t\t\tzin_mantle_p${c.n}_frame = {\n\t\t\t\timage = "[zin_mantle_plaque_sprite_${c.n}]"\n\t\t\t}`);
    props.push(`\t\t\tzin_mantle_p${c.n}_fill_blue = {\n\t\t\t\tx = ${READS.right(c.n)}\n\t\t\t}`);
    if (tagOf(c)) props.push(`\t\t\tzin_mantle_p${c.n}_mark = {\n\t\t\t\timage = "[${tagOf(c)}.GetFlag]"\n\t\t\t}`);
  }
  return `${HEAD}\nscripted_gui = {\n\t${GUI_NAME} = {\n\t\tcontext_type = decision_category\n\t\twindow_name = "${WINDOW}"\n\t\tdirty = ${READS.dirty}\n\t\tai_enabled = { always = no }\n\t\tvisible = {\n\t\t\thas_country_flag = ${READS.holder}\n\t\t\thas_global_flag = ${READS.open}\n\t\t}\n\t\ttriggers = {\n${trig.join('\n')}\n\t\t}\n\t\tproperties = {\n${props.join('\n')}\n\t\t}\n\t}\n}\n`;
}

// Scripted localisation: the plaque sprite and the standing word of each crown, chosen by its standing (0 folded to 6 Mantled).
export function mantleScriptedLoc() {
  const defs = [];
  for (const c of CROWNS) {
    const entries = (k, key) => `\t\ttext = {\n\t\t\ttrigger = { check_variable = { ${READS.standing(c.n)} = ${k} } }\n\t\t\tlocalization_key = ${key}\n\t\t}`;
    defs.push(`defined_text = {\n\tname = zin_mantle_plaque_sprite_${c.n}\n${STANDINGS.map((_, k) => entries(k, `GFX_zin_mantle_plaque_${k}`)).join('\n')}\n}`);
    defs.push(`defined_text = {\n\tname = zin_mantle_standing_word_${c.n}\n${STANDINGS.map((_, k) => entries(k, `zin_mantle_standing_name_${k}`)).join('\n')}\n}`);
  }
  return `${HEAD}\n${defs.join('\n\n')}\n`;
}

// The display's own English text (keys zin_mantle_ui_*); the crown, law, seat and standing names are the focus lane's.
export function mantleLoc() {
  const loc = { zin_mantle_ui_parim: 'Parim', zin_mantle_ui_arch_count: '§Y[?global.zin_mantle_count|0]§! of 7 mantled', zin_mantle_ui_arch_needed: '§Y[?global.zin_mantle_needed|0]§! needed', zin_mantle_ui_proclaimed: 'The Second Mantling' };
  for (const c of CROWNS) {
    loc[`zin_mantle_ui_word_${c.n}`] = `[zin_mantle_standing_word_${c.n}]`;
    loc[`zin_mantle_ui_value_${c.n}`] = `[?global.zin_mantle_right_${c.n}|0]`;
    loc[`zin_mantle_ui_tt_${c.n}`] = `§Y$zin_mantle_crown_${c.n}$§!, $zin_mantle_law_${c.n}$. Seat: $zin_mantle_seat_${c.n}$.\\nStanding: §Y[zin_mantle_standing_word_${c.n}]§!. Mantle-right: §Y[?global.zin_mantle_right_${c.n}|0]§! of 100.\\nFrom 50 the crown takes the holder's side at the next crack; at 100 it can be taken under the Mantle.`;
  }
  loc.zin_mantle_ui_tt_arch = 'Parim, held by the Mantle\'s holder. Crowns under the Mantle: §Y[?global.zin_mantle_count|0]§! of 7. §Y[?global.zin_mantle_needed|0]§! are needed to proclaim the Second Mantling.';
  loc.zin_mantle_ui_tt_proclaimed = 'The Second Mantling is proclaimed: the crowns kneel again, each under its own law.';
  return loc;
}

// The focus lane's keys as the plan words them (section 5.2): the preview stage lends these until the lane's own text is in the repository;
// the build never writes them.
const LAWS = ['the Shares', 'the Shield', 'the Ship', 'the Stone Oath', 'the Bride', 'the Pass', 'the Tide-Moot'];
const SEATS = ['Tavunel', 'Rodenel', 'Calaron', 'Belmora', 'Merezon', 'Tellaron', 'Suvaira'];
export function laneStandIns() {
  const loc = {};
  for (const c of CROWNS) { loc[`zin_mantle_crown_${c.n}`] = c.name; loc[`zin_mantle_law_${c.n}`] = LAWS[c.n - 1]; loc[`zin_mantle_seat_${c.n}`] = SEATS[c.n - 1]; }
  ['Folded', 'Crowned', 'Free', 'Lamp', 'Heir', 'Claimant', 'Mantled'].forEach((w, k) => { loc[`zin_mantle_standing_name_${k}`] = w; });
  return loc;
}

// The box of the pixels that are not clear (alpha over 20) in a picture.
async function opaqueBox(bytes) {
  const { data, info } = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return x1 < 0 ? null : { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

// A standing frame in the plaque's canvas: the picture's body (every row from the first one that is as wide as the frame itself, 90 percent of its widest
// row, down) is resized to the rows ORN to the plaque's foot; the rows above it (a crown, a lamp, a spear: none when the picture starts at its body, within
// 8 rows) are resized into the ORN strip over the body, at most ORN tall, the rest of the canvas clear. Only crop, resize and compose of the one picture.
export async function plaqueRaster(bytes, w, h) {
  // the keyed backdrop's colour can stay on a frame's rim (the lamp frame had 440 magenta-tinted rim pixels): such a pixel is cleared before anything is cut
  const read = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = read.info;
  const px = Buffer.from(read.data);
  let cleared = 0;
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i], g = px[i + 1], bl = px[i + 2];
    if (px[i + 3] > 10 && bl > 60 && r > bl * 0.6 && bl > g * 1.25 && r > g * 1.25) { px[i + 3] = 0; cleared++; }
  }
  const src = () => sharp(px, { raw: { width, height, channels: 4 } });
  const rows = Array.from({ length: height }, (_, y) => { let n = 0; for (let x = 0; x < width; x++) if (px[(y * width + x) * 4 + 3] > 128) n++; return n; });
  const widest = Math.max(...rows);
  let top = rows.findIndex(n => n >= 0.9 * widest);
  if (top <= 8) top = 0;
  const body = await src().extract({ left: 0, top, width, height: height - top }).resize(w, h - ORN, { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer();
  const layers = [{ input: body, left: 0, top: ORN }];
  const ops = [...(cleared ? [`${cleared} magenta-tinted rim pixels of the keyed backdrop cleared`] : []), `body: rows ${top} to ${height - 1} of ${height} resized to ${w} x ${h - ORN}, laid ${ORN} px from the top (lanczos3)`];
  if (top > 0) {
    const ornH = Math.max(2, Math.min(ORN, Math.round(top * (w / width))));
    layers.push({ input: await src().extract({ left: 0, top: 0, width, height: top }).resize(w, ornH, { fit: 'fill', kernel: 'lanczos3' }).png().toBuffer(), left: 0, top: ORN - ornH });
    ops.push(`ornament: rows 0 to ${top - 1} resized to ${w} x ${ornH}, laid over the body's top`);
  }
  const { data } = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(layers).raw().toBuffer({ resolveWithObject: true });
  return { data, ops };
}

// The art cutter: one DDS per sprite, cut by resize from its accepted source (art/source/ui/mantle/<file>.png), and the manifest.
export async function cutArt(staged, { file = rawFile } = {}) {
  const lines = [], missing = [];
  for (const a of assets()) {
    const path = file(a.source);
    if (!existsSync(path)) { missing.push(a.source); continue; }
    const bytes = readFileSync(path);
    const [w, h] = a.size;
    let data, plaqueOps = [], trimOps = [];
    if (a.plaque) ({ data, ops: plaqueOps } = await plaqueRaster(bytes, w, h));
    else {
      // `trim`: the picture's opaque box is cut first (the processed banner kept a third of its canvas clear at the sides, and its gilt came out narrower than its line)
      const box = a.box ?? (a.trim ? await opaqueBox(bytes) : null) ?? { left: 0, top: 0, width: (await sharp(bytes).metadata()).width, height: (await sharp(bytes).metadata()).height };
      if (a.trim) trimOps = [`crop the opaque box ${box.left},${box.top} ${box.width} x ${box.height}`];
      ({ data } = await sharp(bytes).ensureAlpha().extract(box).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).raw().toBuffer({ resolveWithObject: true }));
    }
    const dds = ddsA8R8G8B8Mips(data, w, h);
    staged.add(a.tex, dds);
    staged.add(`art/source/${a.source}`, bytes);
    lines.push({ out: a.tex, sprite: a.sprite, source: `art/source/${a.source}`, sourceSha256: sha256(bytes), ops: [...(a.box ? [`crop ${a.box.left},${a.box.top} ${a.box.width} x ${a.box.height}`] : []), ...trimOps, ...(a.plaque ? plaqueOps : [`resize ${w} x ${h} (stretched; lanczos3)`]), 'dds A8R8G8B8, no mipmaps'], sha256: sha256(dds) });
  }
  if (missing.length) throw new Error(`Mantle display: ${missing.length} accepted sources are missing from art/source/: ${missing.join(', ')}`);
  // the flag sprite's mask (white over the flag's box) and overlay (clear): no visible art, the engine draws the realm's flag through them
  for (const [kind, fill] of [['mask', 255], ['overlay', 0]]) {
    const dds = ddsA8R8G8B8Mips(Buffer.alloc(FLAG.w * FLAG.h * 4, fill), FLAG.w, FLAG.h);
    staged.add(FLAG_TEX[kind], dds);
    lines.push({ out: FLAG_TEX[kind], sprite: FLAG_SPRITE, source: lines[0].source, sourceSha256: lines[0].sourceSha256, ops: [kind === 'mask' ? `mask: white over the flag's whole ${FLAG.w} x ${FLAG.h} box` : 'overlay: fully clear', 'dds A8R8G8B8, no mipmaps'], sha256: sha256(dds) });
  }
  staged.add(FILES.manifest, Buffer.from(JSON.stringify({ generator: 'tools/content/modules/ui_mantle.mjs', files: lines.sort((a, b) => a.out.localeCompare(b.out, 'en')) }, null, 1) + '\n'));
  return lines.length;
}

export async function buildMantleDisplay(staged, opts = {}) {
  const textures = await cutArt(staged, opts);
  staged.text(FILES.gui, mantleGui());
  staged.text(FILES.gfx, mantleGfx());
  staged.text(FILES.scripted, mantleScripted());
  staged.text(FILES.scriptedLoc, mantleScriptedLoc());
  staged.loc(FILES.loc, mantleLoc());
  return { files: 5, textures };
}
