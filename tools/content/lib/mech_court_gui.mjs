// ZIN's own panels as scripted GUIs (docs/specs/07_interface/01_interface.md sections 3 to 9; design system
// docs/specs/07_interface/07_design_system.md sections 3, 5, 6.2 and 6.4; UI overhaul lane W7). This file holds the shared panel
// layout (class Panel) and three of the panels: the Golden Court (Aenor), the Hidden Council (the Worshipdom; its launcher reads
// "The Hermitage") and the Presence (Zol). modules/mech_powers_ui.mjs, modules/mech_dark_panels.mjs and the Realm part of
// modules/ui.mjs build the other panels with the same class.
//
// Every panel is a window of the kit (docs/plans/interface_r3/kit.md; the lead, 17 November 2026: the realm page and the right roundel's
// panels as real layouts, reference docs/assets/interface_r3/source_png/court_panel_reference-v1.png): the kit frame (GFX_zin_kit_frame;
// its gilt bead runs 40 px in from the sides and 54 from the top and bottom), the title on the kit title plate in the frame's top band, the
// kit close button inside the carving, one kit woad well filling everything inside the bead (LAYOUT.body), and on it the 600 x 96 header
// picture (GFX_zin_header_<panel>, modules/zin_panel_art.mjs) in a thin gilt rule with the mechanic's 4 px accent strip
// (GFX_zin_accent_<mechanic>) under it, up to four kit tabs (the chosen one drawn by GFX_zin_kit_tab_selected), then each tab's body,
// laid out top to bottom on the 4 px grid, and a footer row for pages. Each tab opens with one primary
// value (section face); every value line carries a tooltip. A meter is the theme's groove (GFX_zin_meter_groove_chancery), a fill
// (GFX_zin_meter_fill_chancery) that slides into a clipping well by the scripted GUI property x, and threshold marks
// (GFX_zin_meter_mark_chancery) at the mechanic's band edges; the exact value is always written on the line above it. Lists are
// fixed rows (ROWS slots per page, country variables zin_ui_row_<n>) with page buttons, so every row is a plain element.
// The panels open from launcher buttons beside the Realm button until the Aoaz bar (lane W1) takes their place.
import { list, blk, format } from './mech_court_lib.mjs';
import { PANEL_FLAGS, closeOtherPanels, panelPlacement, panelParent } from './ui_layers.mjs';
import { val } from './value_colours.mjs';

// inkSmall and inkMid: the ink forms of the small and mid faces, for text on a light vellum plaque (lib/ink_faces.mjs)
export const FONT = { small: 'hoi_16mbs', mid: 'hoi_18mbs', section: 'hoi_20bs', head: 'hoi_24header', inkSmall: 'zin_ink_16mbs', inkMid: 'zin_ink_18mbs' };
const LINE = { small: 20, mid: 24, section: 28, head: 32, inkSmall: 20, inkMid: 24 };
// The kit window (kit.md, Layout rules and The title row): the frame's gilt bead 40 px in from the sides and 54 from the top and bottom; the
// title plate 12 px down in the frame's top band, 40 high; the close button at w - 48, 12. Inside the bead: the header picture, the tabs and
// the body's well 12 px in (`frame`, the well's left edge, `wellW` its width), the body's text 16 px inside the well (clear of its 14 px rim) (`x`, `cw`).
// Rows 24, gaps of 4, 8 and 12. A panel's `h` is the height its content needs in the old Chancery layout; the kit adds `grow` (the taller
// top and the bead), so a caller's body budget stays as it was.
export const LAYOUT = { w: 704, h: 600, bead: 54, frame: 52, wellW: 600, pad: 16, x: 68, cw: 568, plateY: 12, plateW: 360, plateH: 40, titleY: 16, closeX: 48, closeY: 12,
  headerY: 68, headerW: 736, headerH: 96, accentY: 164, tabsY: 176, tabW: 176, tabH: 32, tabGap: 8, seat: 4, gap: 12, foot: 32, body: 'full', fullInset: 40, grow: { tabs: 88, single: 92 } };
// The meter family of C3 (interface/zin_ui.gfx): groove 256 x 16 with a 12 x 4 casing, so the well is 232 x 8; marks 16 x 16.
export const METER = { groove: 'GFX_zin_meter_groove_chancery', fill: 'GFX_zin_meter_fill_chancery', mark: 'GFX_zin_meter_mark_chancery', w: 256, h: 16, inX: 12, inY: 4, inW: 232, inH: 8, markW: 16, row: 16 };
// The value pillar of the kit (data/ui/kit.json pieces pillar and pillar_fill; the Golden Court's B2, owner answer 173): the pillar
// 60 x 160 (the kit cuts it at that height) with its woad shaft held by a 28 x 96 well at 16, 32 (the panels' 4 px grid); the gold the
// well's size, slid up the clipped well by the property y (shaftH at 0, 0 at the full value). Nothing stands beside or across the shaft
// (owner answer 194: the rods beside the pillars looked odd): a value's bands are in its tooltip and its word. A pillar column is a figure
// line (header face, coloured by its band) over the pillar, then a vellum plaque with the name (ink, mid face) and a word (ink, small face,
// up to three lines).
export const PILLAR = { sprite: 'GFX_zin_kit_pillar', fill: 'GFX_zin_kit_pillar_fill', w: 60, h: 160, shaftX: 16, shaftY: 32, shaftW: 28, shaftH: 96,
  figureH: 28, plaqueH: 104, plaqueIn: 16, labelTop: 16, labelH: 20, wordTop: 36, sideTop: 20, vellum: 'GFX_zin_kit_vellum' };
// plaqueIn, labelTop and sideTop keep the text clear of the vellum's four brass pins (8 to 20 px in from each corner); the word's three
// lines end 8 px above the plaque's foot, inside its rim
// A fully transparent vanilla texture (gfx/interface/inner_circle/blank_leader_portrait.dds, max alpha 0): the clipping well needs a
// background to clip, and this one draws nothing.
export const CLIP_SPRITE = 'GFX_blank_leader_portrait';
// Rows of a list page: six, so that no list makes a panel taller than lib/ui_layers.mjs MAX_PANEL_H (the panels end on a 1280 x 720 screen,
// interface audit of 21 November 2026, finding 27).
export const ROWS = 6;
// The most entries a capped list (the Hidden Council's houses) gathers: its pages turn through them.
export const LIST_CAP = 10;
// The kit's pieces (interface/zin_kit.gfx): nine-slices sized by the element (a button's `size = { x y }`, a container's size)
export const KIT = { frame: 'GFX_zin_kit_frame', plate: 'GFX_zin_kit_title', close: 'GFX_zin_kit_close', well: 'GFX_zin_kit_well', tab: 'GFX_zin_kit_tab', tabOn: 'GFX_zin_kit_tab_selected', tablet: 'GFX_zin_kit_tablet', rule: 'GFX_zin_kit_rule', ground: 'GFX_zin_kit_ground' };
// The width of every panel at the main-window place (owner answer 180; ui-a, 23 November 2026): politics' width, so a panel opened over any
// base screen covers it whole; lib/ui_layers.mjs holds the place
export const PANEL_W = 840;
export const TAB_SPRITE = KIT.tab, BUTTON_SPRITE = KIT.tablet, BUTTON_SIZE = [132, 32];
const g4 = v => Math.round(v / 4) * 4;
// A key derived from another: hub-private keys keep _hub last, so the secrecy scan still reads them as private.
// One gauge of Panel.gaugeRows.
export const gaugeItem = (name, key, value, tip, meter = null) => ({ name, key, value, tip, meter });
// The width of one of two columns of the body.
export const HALF_W = (LAYOUT.cw - 16) / 2;
export const sub = (key, s) => (key.endsWith('_hub') ? `${key.slice(0, -4)}${s}_hub` : `${key}${s}`);
const GE = (v, n) => `check_variable = { var = ${v} value = ${n} compare = greater_than_or_equals }`;
// Every panel's open flag, so that opening one closes the others: the list and the layer rule live in lib/ui_layers.mjs.
const ACCENT_TILE = 128;   // width of the accent strips GFX_zin_accent_<mechanic> (gfx/interface/zin/chrome/accent_*.dds, lane C3)
export { PANEL_FLAGS };
const closeOthers = flag => closeOtherPanels(flag).join('\n');
// Panels opened from the Aoaz bar (option `bar`: the panel's key in AOAZ_PANELS of modules/ui.mjs): they write no launcher window of their
// own (spec 01 section 2), so the bar must carry their button. missingBarOpenings(bar) lists every such panel whose button the built bar
// lacks (no click effect zin_aoaz_panel_<key>_click setting the panel's flag); the Realm part of modules/ui.mjs runs it after the bar.
export const BAR_PANELS = new Map();
export function missingBarOpenings(barScriptedGui) {
  const text = barScriptedGui ?? '';
  return [...BAR_PANELS].filter(([key, { flag }]) => {
    const at = text.indexOf(`zin_aoaz_panel_${key}_click = {`);
    if (at < 0) return true;
    const next = text.indexOf('zin_aoaz_panel_', at + 1);
    return !text.slice(at, next < 0 ? undefined : next).includes(`set_country_flag = ${flag}`);
  }).map(([key, { window }]) => `${window} (Aoaz bar panel ${key})`);
}

// The effect that sets a meter's fill offset from its value: the fill strip sits at x = -232 in the well, and this offset moves it
// right, so an unset offset shows an empty meter. scale: 'pct' (0 to 100), 'signed' (-100 to 100) or a number (0 to n).
export function meterFill(value, fillVar, scale = 'pct') {
  const per = scale === 'signed' ? METER.inW / 200 : METER.inW / (scale === 'pct' ? 100 : scale);
  return list(`set_variable = { ${fillVar} = ${value} }`, scale === 'signed' ? `add_to_variable = { ${fillVar} = 100 }` : '', `multiply_variable = { ${fillVar} = ${+per.toFixed(4)} }`, `clamp_variable = { var = ${fillVar} min = 0 max = ${METER.inW} }`);
}
// The effect that sets a pillar's gold from its value (0 to 100): the gold's y in the shaft, PILLAR.shaftH at 0 (below the clipped
// shaft, nothing shows) and 0 at 100 (the shaft full).
export function pillarFill(value, fillVar) {
  return list(`set_variable = { ${fillVar} = ${value} }`, `multiply_variable = { ${fillVar} = ${-PILLAR.shaftH / 100} }`, `add_to_variable = { ${fillVar} = ${PILLAR.shaftH} }`, `clamp_variable = { var = ${fillVar} min = 0 max = ${PILLAR.shaftH} }`);
}
// Fills the fixed rows zin_ui_row_1 .. zin_ui_row_<per> from an array for page zin_ui_page, and the page counters the footer shows:
// zin_ui_rows_shown (rows on this page), zin_ui_pages, zin_ui_page_shown (1-based). The array holds countries.
export function fillRows(array, per = ROWS) {
  return list(
    // clamp_variable refuses a variable that was never set ("Unknow variable 'zin_ui_page' in this scope"): the first fill starts on page 0.
    'if = {', 'limit = { NOT = { has_variable = zin_ui_page } }', 'set_variable = { zin_ui_page = 0 }', '}',
    `set_variable = { zin_ui_rows_total = ${array}^num }`,
    'set_variable = { zin_ui_pages = 0 }', 'set_temp_variable = { zin_ui_left = zin_ui_rows_total }',
    'while_loop_effect = {', 'limit = { check_variable = { zin_ui_left > 0 } }', 'add_to_variable = { zin_ui_pages = 1 }', `subtract_from_temp_variable = { zin_ui_left = ${per} }`, '}',
    'if = {', 'limit = { check_variable = { zin_ui_page > zin_ui_pages } }', 'set_variable = { zin_ui_page = zin_ui_pages }', 'subtract_from_variable = { zin_ui_page = 1 }', '}',
    'clamp_variable = { var = zin_ui_page min = 0 }',
    'set_variable = { zin_ui_page_shown = zin_ui_page }', 'add_to_variable = { zin_ui_page_shown = 1 }',
    'set_temp_variable = { zin_ui_first = zin_ui_page }', `multiply_temp_variable = { zin_ui_first = ${per} }`,
    'set_variable = { zin_ui_rows_shown = zin_ui_rows_total }', 'subtract_from_variable = { zin_ui_rows_shown = zin_ui_first }', `clamp_variable = { var = zin_ui_rows_shown min = 0 max = ${per} }`,
    // A row past the end of the array is hidden by its gate (zin_ui_rows_shown), but the engine still resolves its text: an unused row points
    // at the panel's own country, so its hidden text resolves. The row texts read the rows as variables, `[?ROOT.zin_ui_row_<n>.…]`: without
    // the question mark the engine reads zin_ui_row_<n> as a promotion and logs "Unknown promotion" for every row (Linux run of 15 November
    // 2026, build 19572248b; hoi4_wiki/data_structures.md, variables as scopes; vanilla `[?ROOT.vaps_from.GetName]`).
    Array.from({ length: per }, (_, i) => list('set_temp_variable = { zin_ui_at = zin_ui_first }', `add_to_temp_variable = { zin_ui_at = ${i} }`,
      'if = {', 'limit = { check_variable = { zin_ui_at < zin_ui_rows_total } }', `set_variable = { zin_ui_row_${i + 1} = ${array}^zin_ui_at }`, '}',
      'else = {', `set_variable = { zin_ui_row_${i + 1} = THIS }`, '}')));
}

// defined_text with a fallback: cases are [trigger, key, text]; the last case may have no trigger.
export function definedText(name, cases, loc) {
  const body = cases.map(([trig, key, text]) => { loc.set(key, text); return trig ? `text = {\ntrigger = {\n${trig}\n}\nlocalization_key = ${key}\n}` : `text = { localization_key = ${key} }`; });
  return blk('defined_text', `name = ${name}\n${body.join('\n')}`);
}

const textBox = (id, x, y, w, h, key, font, fmt = 'left', tip) => list('instantTextBoxType = {', `name = "${id}"`, `position = { x = ${x} y = ${y} }`, `font = "${FONT[font]}"`, `text = "${key}"`, `maxWidth = ${w}`, `maxHeight = ${h}`, `format = ${fmt}`, 'fixedsize = yes', tip ? `pdx_tooltip = "${tip}"` : '', '}');

/**
 * One panel. o: { prefix, gui, window, flag, title, titleKey, accent?, header (sprite) | headerImage (scripted localisation name),
 * tabs: [{ key, label, visible? }], refresh?, visible, launcher, launcherKey, launcherTip, launcherVisible, launcherPos?, launcherGui?,
 * launcherWindow?, launcherButton?, toggle?, noLauncher?, bar? (opened from the Aoaz bar: no launcher), launcherTipKey?, h? }. Elements are placed per tab from the top of the body down; `when` adds a visibility
 * trigger. Two texts never share a slot: a line whose wording depends on the state is one element over a defined_text.
 */
export class Panel {
  constructor(o) {
    const tabbed = o.tabs.length > 1, L = LAYOUT;
    this.o = { w: L.w, ...o, h: (o.h ?? L.h) + (tabbed ? L.grow.tabs : L.grow.single), ...(o.bar ? { noLauncher: true } : {}) }; this.els = [];
    // a panel wider than the kit's 704 (option w): the body's text runs across the wider well (`cw`), and the header picture, its accent
    // and the tab row stand centred over it (`hx`; 52 at 704, so every 704 panel is drawn as before)
    this.cw = this.o.w - 2 * L.x; this.hx = (this.o.w - L.headerW) / 2;
    if (o.bar) BAR_PANELS.set(o.bar, { flag: o.flag, window: o.window }); this.loc = new Map(); this.triggers = new Map(); this.props = new Map(); this.effects = new Map(); this.sprites = new Map(); this.cursor = new Map(); this.pagers = new Set();
    // the body: inside its well's padding, under the tabs (or under the header's accent on a one-page panel), above the footer row
    this.bodyY = (tabbed ? L.tabsY + L.tabH : L.accentY + 4) + L.gap + L.pad;
    this.footY = this.o.h - g4(L.bead) - L.gap - L.foot;   // the bead's 54 px taken as 56, so the footer sits on the grid
    this.bodyEnd = this.footY - 8 - L.pad;
  }
  id(name) { return `${this.o.prefix}_${name}`; }
  sprite(name, art) { this.sprites.set(name, art); return name; }
  gate(id, tab, when) {
    const parts = [];
    if (tab && this.o.tabs.length > 1) parts.push(`check_variable = { zin_ui_tab = ${tab} }`);
    if (when) parts.push(when);
    if (parts.length) this.triggers.set(`${id}_visible`, parts.join('\n'));
  }
  // The next free row of a tab (or of the whole body for a one-page panel), and the cursor moved past h plus a gap.
  take(tab, h, gap = 4) {
    const k = this.o.tabs.length > 1 ? tab : 0, y = this.cursor.get(k) ?? this.bodyY;
    if (y + h > this.bodyEnd) throw new Error(`${this.o.window}: tab ${tab} runs past the body (${y + h} > ${this.bodyEnd})`);
    this.cursor.set(k, g4(y + h + gap));
    return y;
  }
  space(tab, h = LAYOUT.gap) { const k = this.o.tabs.length > 1 ? tab : 0; this.cursor.set(k, g4((this.cursor.get(k) ?? this.bodyY) + h)); }
  // A place given by the caller (a column laid beside another): y as given, the tab's cursor moved past it if it ends lower.
  at(tab, y, h, gap = 4) {
    const k = this.o.tabs.length > 1 ? tab : 0;
    if (y + h > this.bodyEnd) throw new Error(`${this.o.window}: tab ${tab} runs past the body (${y + h} > ${this.bodyEnd})`);
    this.cursor.set(k, Math.max(this.cursor.get(k) ?? this.bodyY, g4(y + h + gap)));
    return y;
  }
  // A text line. lines: how many lines it may wrap to. tip: the tooltip text (required for a line that shows a value). y: a place given
  // by the caller (a column), else the tab's next free row.
  text(name, tab, key, value, { font = 'mid', lines = 1, x = LAYOUT.x, w = this.cw, when, tip, fmt = 'left', gap, y: atY } = {}) {
    const id = this.id(name), h = LINE[font] * lines;
    const y = atY === undefined ? this.take(tab, h, gap) : this.at(tab, atY, h, gap);
    this.loc.set(key, value);
    if (tip) this.loc.set(sub(key, '_tt'), tip);
    this.els.push(textBox(id, x, y, w, h, key, font, fmt, tip ? sub(key, '_tt') : null));
    this.gate(id, tab, when);
    return y;
  }
  // The tab's primary value: one line in the section face, and its meter when it has one.
  primary(name, tab, key, value, tip, meter) {
    if (!tip) throw new Error(`${this.o.window}: the primary value ${name} needs a tooltip`);
    this.text(name, tab, key, value, { font: 'section', tip, gap: meter ? 4 : LAYOUT.gap });
    if (meter) this.meter(name, tab, meter);
  }
  // A labelled value with its meter under it: value line (body face, tooltip) and meter row.
  gauge(name, tab, key, value, tip, meter) {
    if (!tip) throw new Error(`${this.o.window}: the value ${name} needs a tooltip`);
    this.text(name, tab, key, value, { tip, when: meter.when, gap: 4 });
    this.meter(name, tab, meter);
  }
  // Value pillars side by side (the Golden Court's B2, owner answer 173): each column a figure line in the header face, the pillar with
  // its gold, and a vellum plaque under it with the name and a word in ink; `side`, a vellum column of the same height at the right, holds
  // lines of ink text (a note, a line shown only when its trigger holds). The figure, the pillar and the plaque carry the value's tooltip,
  // which names its bands. items: [{ name, figureKey, figure, labelKey, label, wordKey, word, tip, fill }];
  // side: { name, lines: [{ name, key, value, rows, when, tip }] }.
  pillars(tab, items, side) {
    const P = PILLAR, cols = items.length + (side ? 1 : 0), gapX = 16, colW = Math.floor((this.cw - (cols - 1) * gapX) / cols / 4) * 4;
    const plaqueW = colW - 2 * P.plaqueIn;
    const y = this.take(tab, P.figureH + 4 + P.h + 8 + P.plaqueH, LAYOUT.gap), py = y + P.figureH + 4, ly = py + P.h + 8;
    const plate = (id, x, top, h) => {
      this.els.push(list('containerWindowType = {', `name = "${id}"`, `position = { x = ${x} y = ${top} }`, `size = { width = ${colW} height = ${h} }`,
        'background = {', `name = "${id}_bg"`, `spriteType = "${P.vellum}"`, '}', '}'));
      this.gate(id, tab);
    };
    items.forEach((it, i) => {
      if (!it.tip) throw new Error(`${this.o.window}: the pillar ${it.name} needs a tooltip`);
      if (!it.fill) throw new Error(`${this.o.window}: the pillar ${it.name} has no fill variable`);
      const x = LAYOUT.x + i * (colW + gapX), id = this.id(`${it.name}_pillar`), tt = sub(it.figureKey, '_tt'), px = x + g4((colW - P.w) / 2);
      this.loc.set(it.figureKey, it.figure); this.loc.set(tt, it.tip); this.loc.set(it.labelKey, it.label); this.loc.set(it.wordKey, it.word);
      this.els.push(textBox(this.id(`${it.name}_figure`), x, y, colW, P.figureH, it.figureKey, 'head', 'centre', tt));
      this.gate(this.id(`${it.name}_figure`), tab);
      // the pillar and its clipped shaft with the gold; each leaf gated (the engine ignores a container's visibility in places, meterAt)
      this.els.push(list('iconType = {', `name = "${id}"`, `spriteType = "${P.sprite}"`, `position = { x = ${px} y = ${py} }`, `pdx_tooltip = "${tt}"`, '}'));
      this.gate(id, tab);
      this.els.push(list('containerWindowType = {', `name = "${id}_shaft"`, `position = { x = ${px + P.shaftX} y = ${py + P.shaftY} }`, `size = { width = ${P.shaftW} height = ${P.shaftH} }`, 'clipping = yes',
        'background = {', `name = "${id}_shaft_bg"`, `spriteType = "${CLIP_SPRITE}"`, '}',
        'iconType = {', `name = "${id}_fill"`, `spriteType = "${P.fill}"`, `position = { x = 0 y = ${P.shaftH} }`, '}', '}'));
      this.gate(`${id}_shaft`, tab); this.gate(`${id}_fill`, tab);
      this.props.set(`${id}_fill`, { y: it.fill });
      if (it.marks) throw new Error(`${this.o.window}: the pillar ${it.name} draws no marks (owner answer 194); name its bands in its tooltip and word`);
      // the plaque: the name and the word in ink on vellum
      plate(`${id}_plaque`, x, ly, P.plaqueH);
      this.els.push(textBox(this.id(`${it.name}_label`), x + P.plaqueIn, ly + P.labelTop, plaqueW, P.labelH, it.labelKey, 'inkMid', 'centre', tt));
      this.els.push(textBox(this.id(`${it.name}_word`), x + P.plaqueIn, ly + P.wordTop, plaqueW, 3 * LINE.inkSmall, it.wordKey, 'inkSmall', 'centre', tt));
      this.gate(this.id(`${it.name}_label`), tab); this.gate(this.id(`${it.name}_word`), tab);
    });
    if (side) {
      const x = LAYOUT.x + items.length * (colW + gapX), id = this.id(side.name), h = P.figureH + 4 + P.h + 8 + P.plaqueH;
      plate(id, x, y, h);
      let ty = y + P.sideTop;
      for (const l of side.lines) {
        const lh = (l.rows ?? 1) * LINE.inkSmall, tid = this.id(l.name);
        if (ty + lh > y + h - P.sideTop) throw new Error(`${this.o.window}: ${side.name} runs past its plaque at ${l.name}`);
        this.loc.set(l.key, l.value);
        if (l.tip) this.loc.set(sub(l.key, '_tt'), l.tip);
        this.els.push(textBox(tid, x + P.plaqueIn, ty, plaqueW, lh, l.key, 'inkSmall', 'left', l.tip ? sub(l.key, '_tt') : null));
        this.gate(tid, tab, l.when);
        ty = g4(ty + lh + 8);
      }
    }
    return y;
  }
  // A meter row: groove, a clipping well with the fill, threshold marks. m: { fill (variable), marks: [values], scale, when }.
  meter(name, tab, m = {}) {
    this.meterAt(name, tab, m.x ?? LAYOUT.x, this.take(tab, METER.row, LAYOUT.gap) + (METER.row - METER.h) / 2, m);
  }
  // Gauges two to a row (value line over its meter, each in half the body's width): a tab of several meters stays short enough for a
  // 1280 x 720 screen (lib/ui_layers.mjs MAX_PANEL_H). items: [{ name, key, value, tip, meter? }]; an item without a meter is its value line
  // alone, beside a gauge.
  gaugeRows(tab, items) {
    const colW = (this.cw - 16) / 2;
    for (let i = 0; i < items.length; i += 2) {
      const y = this.take(tab, LINE.mid + 4 + METER.row, LAYOUT.gap);
      items.slice(i, i + 2).forEach((g, j) => {
        if (!g.tip) throw new Error(`${this.o.window}: the value ${g.name} needs a tooltip`);
        const x = LAYOUT.x + j * (colW + 16);
        this.text(g.name, tab, g.key, g.value, { x, w: colW, y, tip: g.tip, when: g.meter?.when, gap: 4 });
        if (g.meter) this.meterAt(g.name, tab, x, y + LINE.mid + 4, g.meter);
      });
    }
  }
  // A value and its meter in one 24 px row: the text on the left, the meter at the right edge (short lists such as the blocs).
  rowGauge(name, tab, key, value, tip, meter, { w = this.cw - METER.w - 16 } = {}) {
    if (!tip) throw new Error(`${this.o.window}: the value ${name} needs a tooltip`);
    const y = this.text(name, tab, key, value, { tip, w, when: meter.when, gap: 8 });
    this.meterAt(name, tab, LAYOUT.x + this.cw - METER.w, y + 4, meter);
    return y;
  }
  meterAt(name, tab, x, gy, { fill, marks = [], scale = 'pct', when } = {}) {
    if (!fill) throw new Error(`${this.o.window}: meter ${name} has no fill variable`);
    const id = this.id(`${name}_meter`);
    const at = v => { const f = scale === 'signed' ? (v + 100) / 200 : v / (scale === 'pct' ? 100 : scale); return g4(METER.inX + f * METER.inW - METER.markW / 2); };
    this.els.push(list('containerWindowType = {', `name = "${id}"`, `position = { x = ${x} y = ${gy} }`, `size = { width = ${METER.w} height = ${METER.h} }`,
      'iconType = {', `name = "${id}_groove"`, `spriteType = "${METER.groove}"`, 'position = { x = 0 y = 0 }', '}',
      'containerWindowType = {', `name = "${id}_well"`, `position = { x = ${METER.inX} y = ${METER.inY} }`, `size = { width = ${METER.inW} height = ${METER.inH} }`, 'clipping = yes',
      'background = {', `name = "${id}_well_bg"`, `spriteType = "${CLIP_SPRITE}"`, '}',
      'containerWindowType = {', `name = "${id}_strip"`, `position = { x = -${METER.inW} y = 0 }`, `size = { width = ${METER.inW * 2} height = ${METER.inH} }`, 'clipping = no',
      'iconType = {', `name = "${id}_fill"`, `spriteType = "${METER.fill}"`, `position = { x = 0 y = 0 }`, '}', '}', '}',
      marks.map((v, i) => list('iconType = {', `name = "${id}_mark_${i + 1}"`, `spriteType = "${METER.mark}"`, `position = { x = ${at(v)} y = 0 }`, '}')), '}'));
    this.props.set(`${id}_fill`, { x: fill });
    // The engine ignores a container's _visible trigger here (builds 19 and 21: the Empty Throne's meters over the Court tab), while
    // icons obey theirs (vanilla RAJ_tax_fraud gates iconTypes); so the groove, the fill and each mark carry the meter's trigger too.
    for (const leaf of [id, `${id}_groove`, `${id}_fill`, ...marks.map((_, i) => `${id}_mark_${i + 1}`)]) this.gate(leaf, tab, when);
  }
  // A thin gilt rule across the body (the kit's rule piece, sized by its container): a deliberate base for a closing line.
  rule(name, tab, x, y, w) {
    const id = this.id(name);
    this.at(tab, y, 4, 4);
    this.els.push(list('containerWindowType = {', `name = "${id}"`, `position = { x = ${x} y = ${y} }`, `size = { width = ${w} height = 4 }`,
      'background = {', `name = "${id}_bg"`, `spriteType = "${KIT.rule}"`, '}', '}'));
    this.gate(id, tab);
  }
  icon(name, tab, x, y, sprite, { scale = 1, when, tip } = {}) {
    const id = this.id(name);
    if (tip) this.loc.set(`${id}_tt`, tip);
    this.els.push(list('iconType = {', `name = "${id}"`, `spriteType = "${sprite}"`, `position = { x = ${x} y = ${y} }`, scale !== 1 ? `scale = ${scale}` : '', tip ? `pdx_tooltip = "${id}_tt"` : '', '}'));
    this.gate(id, tab, when);
    return id;
  }
  // Fixed rows of a list: a heading row in the label face, then ROWS slots; each slot shows when the page holds that many rows.
  // cols: [{ head, w, text: n => loc text of slot n }]; the row country is ROOT.zin_ui_row_<n>.
  rows(name, tab, { cols: given, tip, per = ROWS, key }) {
    // the list spans the body: the first column (the row's name) takes the width a wider panel adds
    const spare = this.cw - given.reduce((a, c) => a + c.w, 0) - 8 * (given.length - 1);
    const cols = given.map((c, j) => (j === 0 && spare > 0 ? { ...c, w: c.w + spare } : c));
    const head = this.take(tab, LINE.small, 4);
    let x = LAYOUT.x;
    cols.forEach((c, j) => { const k = c.headKey ?? sub(key, `_HEAD_${j + 1}`); this.loc.set(k, c.headKey ? c.head : `§g${c.head}§!`); this.els.push(textBox(this.id(`${name}_head_${j + 1}`), x, head, c.w, LINE.small, k, 'small')); this.gate(this.id(`${name}_head_${j + 1}`), tab); x += c.w + 8; });
    const top = this.take(tab, per * LINE.mid, LAYOUT.gap);
    if (tip) this.loc.set(sub(key, '_tt'), tip);
    for (let n = 1; n <= per; n++) {
      let cx = LAYOUT.x;
      cols.forEach((c, j) => {
        const id = this.id(`${name}_${n}_${j + 1}`), k = sub(key, `_${n}_${j + 1}`);
        this.loc.set(k, c.text(n));
        this.els.push(textBox(id, cx, top + (n - 1) * LINE.mid, c.w, LINE.mid, k, j ? 'small' : 'mid', 'left', tip ? sub(key, '_tt') : null));
        this.gate(id, tab, `check_variable = { zin_ui_rows_shown > ${n - 1} }`);
        cx += c.w + 8;
      });
    }
    this.pagers.add(tab);
  }
  button(name, x, y, key, value, effect, { tab, when, tip } = {}) {
    const id = this.id(name);
    this.loc.set(key, value);
    if (tip) this.loc.set(sub(key, '_tt'), tip);
    this.els.push(list('buttonType = {', `name = "${id}"`, `position = { x = ${x} y = ${y} }`, `size = { x = ${BUTTON_SIZE[0]} y = ${BUTTON_SIZE[1]} }`, `quadTextureSprite = "${BUTTON_SPRITE}"`, `buttonText = "${key}"`, `buttonFont = "${FONT.small}"`, tip ? `pdx_tooltip = "${sub(key, '_tt')}"` : '', '}'));
    this.effects.set(`${id}_click`, effect);
    this.gate(id, tab, when);
  }
  // The footer of a tab with rows: "Page n of m" and the two page buttons, right-aligned (design system section 3 rule 2).
  footer() {
    const o = this.o, P = o.prefix, refresh = o.refresh ? `\n${o.refresh} = yes` : '';
    for (const tab of this.pagers) {
      const y = this.footOf(tab);
      const sfx = this.pagers.size > 1 ? `_${tab}` : '', more = 'check_variable = { zin_ui_pages > 1 }';
      this.loc.set(sub(o.titleKey, '_PAGE'), 'Page §Y[?ROOT.zin_ui_page_shown|0]§! of §Y[?ROOT.zin_ui_pages|0]§!');
      this.loc.set(`${sub(o.titleKey, '_PAGE_tt')}`, 'The list is longer than one page. The buttons turn the pages.');
      this.els.push(textBox(this.id(`page${sfx}`), LAYOUT.x, y + 8, 240, LINE.small, sub(o.titleKey, '_PAGE'), 'small', 'left', sub(o.titleKey, '_PAGE_tt')));
      this.gate(this.id(`page${sfx}`), tab, more);
      const nx = o.w - LAYOUT.x - 132, px = nx - 8 - 132;
      this.button(`page_prev${sfx}`, px, y, sub(o.titleKey, '_PREV'), 'Previous', `if = {\nlimit = { check_variable = { zin_ui_page > 0 } }\nsubtract_from_variable = { zin_ui_page = 1 }\n}${refresh}`, { tab, when: more });
      this.button(`page_next${sfx}`, nx, y, sub(o.titleKey, '_NEXT'), 'Next', `set_temp_variable = { zin_ui_last = zin_ui_pages }\nsubtract_from_temp_variable = { zin_ui_last = 1 }\nif = {\nlimit = { check_variable = { zin_ui_page < zin_ui_last } }\nadd_to_variable = { zin_ui_page = 1 }\n}${refresh}`, { tab, when: more });
      this.triggers.set(`${this.id(`page_prev${sfx}`)}_click_enabled`, 'check_variable = { zin_ui_page > 0 }');
      this.triggers.set(`${this.id(`page_next${sfx}`)}_click_enabled`, 'set_temp_variable = { zin_ui_last = zin_ui_pages }\nsubtract_from_temp_variable = { zin_ui_last = 1 }\ncheck_variable = { zin_ui_page < zin_ui_last }');
    }
  }
  // The footer row of a paged tab: under that tab's own last row, so a tab's pages never make the window taller than its list needs.
  footOf(tab) {
    const k = this.o.tabs.length > 1 ? tab : 0;
    return g4((this.cursor.get(k) ?? this.bodyY) - LAYOUT.gap + LAYOUT.pad + 8);
  }
  render() {
    const o = this.o, P = o.prefix, L = LAYOUT;
    // the window drawn as tall as its tallest tab: the body ends at the last element of any tab, or at a paged tab's footer row under
    // its list, then the frame's bead
    this.lastBody = Math.max(this.bodyY, ...[...this.cursor.values()].map(c => c - L.gap));
    // the body's last element stands as far from the window's foot as the body stands from its sides (68: gap and bead), the lead's
    // 23 November 2026 review (B2: the tablets' foot at the side margin)
    const wellBottom = Math.max(this.lastBody, ...[...this.pagers].map(t => this.footOf(t) + L.foot));
    o.h = Math.ceil((wellBottom + L.gap + g4(L.bead)) / 4) * 4;   // on the 4 px grid
    this.footer();
    this.loc.set(o.titleKey, o.title);
    if (!o.noLauncher) {
      this.loc.set(o.launcherKey, o.launcher);
      this.loc.set((o.launcherTipKey ?? sub(o.launcherKey, '_tt')), o.launcherTip);
    }
    const refresh = o.refresh ? `\n${o.refresh} = yes` : '';
    const tabs = o.tabs.length > 1 ? o.tabs.map((t, i) => {
      const id = `${P}_tab_${i + 1}`, x = this.hx + i * (L.tabW + L.tabGap), on = `check_variable = { zin_ui_tab = ${i + 1} }`;
      this.loc.set(t.key, t.label);
      this.loc.set(sub(t.key, '_ON'), t.label);
      this.loc.set(sub(t.key, '_tt'), t.tip ?? `Show ${t.label.replace(/^The /, 'the ')}.`);
      this.effects.set(`${id}_click`, `set_variable = { zin_ui_tab = ${i + 1} }\nset_variable = { zin_ui_page = 0 }${refresh}`);
      this.triggers.set(`${id}_visible`, list(`NOT = { ${on} }`, t.visible));
      this.triggers.set(`${id}_on_visible`, list(on, t.visible));
      this.effects.set(`${id}_on_click`, `set_variable = { zin_ui_page = 0 }${refresh}`);   // the open tab: a click turns back to its first page
      // the closed tab a kit tab button; the open one the kit's chosen tab (madder), sized by its button (an iconType would draw the
      // nine-slice at its .gfx size), carrying its own label and clicking nothing
      return list('buttonType = {', `name = "${id}"`, `position = { x = ${x} y = ${L.tabsY} }`, `size = { x = ${L.tabW} y = ${L.tabH} }`, `quadTextureSprite = "${TAB_SPRITE}"`, `buttonText = "${t.key}"`, `buttonFont = "${FONT.small}"`, `pdx_tooltip = "${sub(t.key, '_tt')}"`, '}',
        'buttonType = {', `name = "${id}_on"`, `position = { x = ${x} y = ${L.tabsY} }`, `size = { x = ${L.tabW} y = ${L.tabH + L.seat} }`, `quadTextureSprite = "${KIT.tabOn}"`, `buttonText = "${sub(t.key, '_ON')}"`, `buttonFont = "${FONT.small}"`, `pdx_tooltip = "${sub(t.key, '_tt')}"`, '}');
    }) : [];
    // the header picture in a thin gilt rule: a kit well 4 px larger on every side behind it, its rim showing round the picture
    const header = list('containerWindowType = {', `name = "${P}_header_rule"`, `position = { x = ${this.hx - 4} y = ${L.headerY - 4} }`, `size = { width = ${L.headerW + 8} height = ${L.headerH + 8} }`,
      'background = {', `name = "${P}_header_rule_bg"`, `spriteType = "${KIT.well}"`, '}', '}',
      'iconType = {', `name = "${P}_header"`, `spriteType = "${o.header}"`, `position = { x = ${this.hx} y = ${L.headerY} }`, '}');
    // the body on one kit woad well, the same for every tab: from the body's top to the tallest tab's last element, padded by the well's
    // margin (the window is as tall as its tallest tab: kit.md, Layout rules)
    // L.body: 'well' (the body's well with its gilt rim, inside the frame's walnut band), 'full' (the well filling everything inside the
    // frame's bead, so the frame's band does not show: frame, then well) or 'ground' (the plain woad cloth, no rim)
    const wellH = g4(this.lastBody - this.bodyY + 2 * L.pad), full = L.body === 'full';
    const [wx, wy, ww, wh] = full ? [L.fullInset, L.fullInset + 4, o.w - 2 * L.fullInset, o.h - 2 * L.fullInset - 8] : [L.frame, this.bodyY - L.pad, L.wellW, wellH];
    const wells = list('containerWindowType = {', `name = "${P}_well"`, `position = { x = ${wx} y = ${wy} }`, `size = { width = ${ww} height = ${wh} }`,
      'background = {', `name = "${P}_well_bg"`, `spriteType = "${L.body === 'ground' ? KIT.ground : KIT.well}"`, '}', '}');
    if (o.headerImage) this.props.set(`${P}_header`, { image: `"[${o.headerImage}]"` });
    // The accent texture is a 128 x 4 strip, and a plain sprite is drawn at its own size, never stretched: tiled across the header
    // width in a container that clips the last tile.
    const tiles = Array.from({ length: Math.ceil(L.headerW / ACCENT_TILE) }, (_, i) => list('iconType = {', `name = "${P}_accent_${i + 1}"`, `spriteType = "${o.accent}"`, `position = { x = ${i * ACCENT_TILE} y = 0 }`, 'alwaystransparent = yes', '}'));
    const accent = o.accent ? list('containerWindowType = {', `name = "${P}_accent"`, `position = { x = ${this.hx} y = ${L.accentY} }`, `size = { width = ${L.headerW} height = 4 }`, 'clipping = yes', 'background = {', `name = "${P}_accent_bg"`, `spriteType = "${CLIP_SPRITE}"`, '}', tiles, '}') : '';
    const lp = o.launcherPos ?? [148, 88], lw = o.launcherWindow ?? `${P}_button_window`, lb = o.launcherButton ?? `${P}_open`;
    // the tabs' seat (owner answer 194: the tabs floated on the woad): a gilt rule along the panel's top edge, from bead to bead, that the
    // tabs stand on; the open tab is drawn over it and runs 4 px down into the panel, so it opens into the page it shows
    const seat = o.tabs.length > 1 ? list('containerWindowType = {', `name = "${P}_tab_seat"`, `position = { x = ${L.frame} y = ${L.tabsY + L.tabH} }`, `size = { width = ${o.w - 2 * L.frame} height = ${L.seat} }`,
      'background = {', `name = "${P}_tab_seat_bg"`, `spriteType = "${KIT.rule}"`, '}', '}') : '';
    const place = panelPlacement(o.w, o.h);
    const gui = list(
      // the panel place of lib/ui_layers.mjs: where the base screens open (the left edge, the window line), a main window among them
      'containerWindowType = {', `name = "${o.window}"`, `position = { x = ${place.x} y = ${place.y} }`, `size = { width = ${o.w} height = ${o.h} }`, `orientation = ${place.orientation}`, 'moveable = yes',
      'background = {', `name = "${P}_bg"`, `spriteType = "${KIT.frame}"`, '}',
      // the title on the kit title plate, centred in the frame's top band
      'containerWindowType = {', `name = "${P}_title_plate"`, `position = { x = ${(o.w - L.plateW) / 2} y = ${L.plateY} }`, `size = { width = ${L.plateW} height = ${L.plateH} }`,
      'background = {', `name = "${P}_title_plate_bg"`, `spriteType = "${KIT.plate}"`, '}', '}',
      textBox(`${P}_title`, (o.w - L.plateW) / 2 + 16, L.titleY, L.plateW - 32, LINE.head, o.titleKey, 'head', 'centre'),
      'buttonType = {', `name = "${P}_close"`, `position = { x = ${o.w - L.closeX} y = ${L.closeY} }`, `spriteType = "${KIT.close}"`, 'shortcut = "ESCAPE"', `pdx_tooltip = "${sub(o.titleKey, '_CLOSE_tt')}"`, '}',
      wells, header, accent, seat, tabs, this.els, '}',
      o.noLauncher ? '' : list('containerWindowType = {', `name = "${lw}"`, `position = { x = ${lp[0]} y = ${lp[1]} }`, `size = { width = ${BUTTON_SIZE[0]} height = ${BUTTON_SIZE[1]} }`, 'orientation = upper_left',
        'buttonType = {', `name = "${lb}"`, 'position = { x = 0 y = 0 }', `size = { x = ${BUTTON_SIZE[0]} y = ${BUTTON_SIZE[1]} }`, `quadTextureSprite = "${BUTTON_SPRITE}"`, `buttonText = "${o.launcherKey}"`, `buttonFont = "${FONT.mid}"`, `pdx_tooltip = "${(o.launcherTipKey ?? sub(o.launcherKey, '_tt'))}"`, '}', '}'));
    this.loc.set(sub(o.titleKey, '_CLOSE_tt'), 'Close this window.');
    this.effects.set(`${P}_close_click`, `clr_country_flag = ${o.flag}`);
    const open = list(closeOthers(o.flag), `set_country_flag = ${o.flag}`, 'set_variable = { zin_ui_tab = 1 }', 'set_variable = { zin_ui_page = 0 }', o.refresh ? `${o.refresh} = yes` : '');
    const launch = o.toggle ? `if = {\nlimit = { has_country_flag = ${o.flag} }\nclr_country_flag = ${o.flag}\n}\nelse = {\n${open}\n}` : open;
    const effects = [...this.effects].map(([n, b]) => blk(n, b)).join('\n');
    const triggers = [...this.triggers].map(([n, b]) => blk(n, b)).join('\n');
    const props = [...this.props].map(([n, p]) => blk(n, Object.entries(p).map(([a, v]) => `${a} = ${v}`).join('\n'))).join('\n');
    const window = blk(o.gui, list('context_type = player_context', `window_name = "${o.window}"`, panelParent(), 'dirty = zin_ui_tick', 'ai_enabled = { always = no }',
      blk('visible', `${o.visible}\nhas_country_flag = ${o.flag}`), blk('effects', effects), triggers ? blk('triggers', triggers) : '', props ? blk('properties', props) : ''));
    const launcher = blk(o.launcherGui ?? `${o.gui}_launcher`, list('context_type = player_context', `window_name = "${lw}"`, 'dirty = zin_ui_tick', 'ai_enabled = { always = no }',
      blk('visible', o.launcherVisible), blk('effects', blk(`${lb}_click`, launch))));
    return { gui: format(gui), scripted: o.noLauncher ? window : `${window}\n${launcher}` };
  }
}

// The sprites a panel may draw besides those it registers itself: the ZIN chrome of interface/zin_ui.gfx (lane C3), the header pictures
// of interface/zin_panels.gfx, the people emblems, the vanilla close button and the transparent clipping sprite.
export const isPanelChrome = s => /^GFX_zin_(kit_(frame|title|close|well|tab|tab_selected|tablet|rule|ground|vellum|pillar|pillar_fill)|meter_(groove|fill|mark)_chancery|accent_[a-z]+|header_[a-z_]+|people_strip)$/.test(s) || s === 'GFX_closebutton' || s === CLIP_SPRITE;
// The layout grid of a rendered panel: every number a .gui file of this class writes for position and size is a multiple of 4.
// Every position and size on the 4 px grid; the panel's own place (lib/ui_layers.mjs panelPlacement: the left edge on the window line, which
// is the top bar's real foot and need not be on the grid) is left out.
export const onGrid = gui => {
  const place = panelPlacement(0, 0), own = `position = { x = ${place.x} y = ${place.y} }`;
  const rest = gui.split(own).join('');
  return !/\b(?:x|y|width|height) = (?:NaN|undefined)\b/.test(rest) && [...rest.matchAll(/\b(?:x|y|width|height) = (-?\d+)/g)].every(m => Number(m[1]) % 4 === 0);
};

// =========================================================================================================== Aenor
const D_CHARTERS = [['golden', 'Golden Charter'], ['shield', 'Shield Charter'], ['free', 'Free Charter'], ['wall', 'Wall Charter'], ['old', 'Old Charter']];
function courtPanel(D) {
  const R = D?.rates ?? {};
  // 840 wide (answer 180: a main window at the base screens' place, as wide as the widest of them, politics), its budget the panel height
  // of lib/ui_layers.mjs MAX_PANEL_H (h 576 plus the kit's 88 lets the court's pillars reach 540; the window is drawn to its content)
  const p = new Panel({ w: PANEL_W, h: 576, prefix: 'zin_court', gui: 'zin_court', window: 'zin_court_window', flag: 'zin_ui_court_open', bar: 'court',title: 'The Golden Court', titleKey: 'ZIN_COURT_TITLE', accent: 'GFX_zin_accent_court', header: 'GFX_zin_header_court',
    launcher: 'Golden Court', launcherKey: 'ZIN_COURT_BUTTON', launcherTip: 'Open the account of the court, the Oath and the succession.',
    visible: 'zin_aenor_is_realm = yes', launcherVisible: 'zin_aenor_is_realm = yes', refresh: 'zin_aenor_ui_refresh',
    tabs: [{ key: 'ZIN_COURT_TAB1', label: 'The Court', tip: 'The court, the temples and the Golden Cause.' }, { key: 'ZIN_COURT_TAB2', label: 'The Oath', tip: 'The realms of the Oath, their charters and their loyalty.' },
      { key: 'ZIN_COURT_TAB3', label: 'The Empty Throne', visible: 'has_global_flag = zin_golden_king_dead', tip: 'The camps that contend for the seals.' }, { key: 'ZIN_COURT_TAB4', label: 'The Crown', visible: 'has_global_flag = zin_einar_returned', tip: 'What the crowning of a chosen king still waits for.' }] });
  // 1: the court, as three pillars (owner answer 173: B2, the figures as "70 of 100"), each with its name and its word on a vellum
  // plaque, beside the note and the King's health on a vellum column
  p.pillars(1, [
    { name: 'corr', figureKey: 'ZIN_COURT_T1_CORR', figure: '[ROOT.zin_court_corr_figure]', labelKey: 'ZIN_COURT_T1_CORR_LABEL', label: 'The Golden Court', wordKey: 'ZIN_COURT_T1_CORR_WORD', word: '[ROOT.zin_court_corr_word]',
      tip: `How far offices, titles and charters are for sale. Below ${R.honestAt ?? 30} the court is honest; from ${R.gildedAt ?? 80} it is Gilded Rot.`, fill: 'zin_ui_corr_rise' },
    { name: 'temple', figureKey: 'ZIN_COURT_T1_TEMPLE', figure: '[ROOT.zin_court_temple_figure]', labelKey: 'ZIN_COURT_T1_TEMPLE_LABEL', label: '[ROOT.zin_court_temple_label]', wordKey: 'ZIN_COURT_T1_TEMPLE_WORD', word: '[ROOT.zin_court_temple_word]',
      tip: `How many offices are held by friends of the temples. Below ${R.brokenAt ?? 15} their hold is broken, below ${R.falteringAt ?? 35} it falters, and from ${R.dominantAt ?? 70} they hold the court.`, fill: 'zin_ui_temple_rise' },
    { name: 'cause', figureKey: 'ZIN_COURT_T1_CAUSE', figure: `${val('[?ROOT.zin_aenor_lost_cause|0]')} of 100`, labelKey: 'ZIN_COURT_T1_CAUSE_LABEL', label: 'The Golden Cause', wordKey: 'ZIN_COURT_T1_CAUSE_WORD', word: '[ROOT.zin_court_cause_path]',
      tip: 'The strength of the King\'s army of the Golden Cause, and what it serves.', fill: 'zin_ui_cause_rise' },
  ], { name: 'note_plaque', lines: [
    { name: 'note', key: 'ZIN_COURT_T1_NOTE', value: 'Offices, titles and charters are bought in the palace district of Parim. The temples help, and the court takes what it can. The kingdom runs on the habits of seventeen centuries.', rows: 9 },
    { name: 'health', key: 'ZIN_COURT_T1_HEALTH', value: 'The King\'s health: [ROOT.zin_court_health_word]', rows: 2, when: 'has_country_flag = zin_aenor_royal_physicians\nzin_aenor_king_alive = yes', tip: 'The royal physicians report on the Golden King.' }] });
  // 2: the Oath (its columns across the court's wider body)
  p.primary('avg', 2, 'ZIN_COURT_T2_AVG', 'The Oath: §Y[?ROOT.zin_aenor_concord_avg|0]§! mean loyalty',
    'Dominions by loyalty: steadfast §Y[?ROOT.zin_ui_n_steadfast|0]§!, loyal §Y[?ROOT.zin_ui_n_loyal|0]§!, restless §Y[?ROOT.zin_ui_n_restless|0]§!, defiant §Y[?ROOT.zin_ui_n_defiant|0]§!.');
  p.rows('dominions', 2, { key: 'ZIN_COURT_ROW', tip: 'A realm of the Oath: its charter and its loyalty to the crown.', cols: [
    { head: 'Realm', w: 320, text: n => `§Y[?ROOT.zin_ui_row_${n}.GetNameDef]§!` },
    { head: 'Charter', w: 180, text: n => `[?ROOT.zin_ui_row_${n}.zin_court_charter_word]` },
    { head: 'Loyalty', w: 188, text: n => `[?ROOT.zin_ui_row_${n}.zin_court_loyalty_word]` }] });
  // 3: the Empty Throne
  p.primary('ruling', 3, 'ZIN_COURT_T3_RULING', 'The seals are held by [ROOT.zin_court_ruling_word].', 'Who rules in Parim while the throne is empty.');
  const camps = [['court', 'The Golden Court'], ['faithful', '[ROOT.zin_court_faithful_name]'], ['dominions', 'The Free Dominions'], ['host', '[ROOT.zin_court_host_name]']];
  p.gaugeRows(3, camps.map(([c, label]) => {
    const when = c === 'host' ? 'zin_aenor_host_available = yes' : undefined;
    return gaugeItem(`c_${c}`, `ZIN_COURT_T3_${c.toUpperCase()}`, `${label}: §Y[?ROOT.zin_aenor_camp_${c}|0]§! of 100`, `A camp's strength. At ${R.campRise ?? 30} it rises in arms unless it holds the seals; at ${R.campRival ?? 50} it can contend for them.`, { fill: `zin_ui_${c}_fill`, marks: [R.campRise ?? 30, R.campRival ?? 50], when });
  }));
  p.text('thirty', 3, 'ZIN_COURT_T3_THIRTY', `A camp that reaches ${R.campRise ?? 30} rises in arms if it does not hold the seals. Below ${R.campRise ?? 30} it is silenced.`, { font: 'small', lines: 2, when: 'has_country_flag = zin_aenor_thirty_days' });
  // 4: the Crown
  p.primary('crown_head', 4, 'ZIN_COURT_T4_HEAD', 'The Crown of Aen waits for a king the people choose.', 'Every line below must read "yes" before the crowning.');
  const ticks = { afrit_dead: 'The false god is dead', named: 'The stranger has a name', returned: 'He has come back from the West', parim: 'This realm holds Parim', date: 'The day of the crowning has come' };
  for (const [k, t] of Object.entries(ticks)) p.text(`crown_${k}`, 4, `ZIN_COURT_T4_${k.toUpperCase()}`, `${t}: [ROOT.zin_court_tick_${k}]`, { tip: `${t}: one condition of the crowning.` });
  return p;
}

function courtLoc(loc, D) {
  const R = D?.rates ?? {}, honest = R.honestAt ?? 30, gilded = R.gildedAt ?? 80, faltering = R.falteringAt ?? 35, dominant = R.dominantAt ?? 70;
  // values in text (owner answer 194; lib/value_colours.mjs): a figure and a band word in their band's tone, gold in the safe band, amber
  // in a warning band, red in a crisis band; the band words carry their range, where the pillars once carried rods
  const fig = (v, tone) => `${val(`[?ROOT.${v}|0]`, tone)} of 100`;
  const words = [
    definedText('zin_court_corr_figure', [['zin_aenor_court_gilded = yes', 'ZIN_COURT_CORR_FIG_CRISIS', fig('zin_court_corruption', 'crisis')], ['zin_aenor_court_honest = yes', 'ZIN_COURT_CORR_FIG_SAFE', fig('zin_court_corruption', 'safe')], [null, 'ZIN_COURT_CORR_FIG_WARNING', fig('zin_court_corruption', 'warning')]], loc),
    // the band word, its range on the line under it
    definedText('zin_court_corr_word', [['zin_aenor_court_gilded = yes', 'ZIN_COURT_CORR_GILDED', `${val('Gilded Rot', 'crisis')}\\nfrom ${gilded}`], ['zin_aenor_court_honest = yes', 'ZIN_COURT_CORR_HONEST', `${val('An honest court', 'safe')}\\nbelow ${honest}`], [null, 'ZIN_COURT_CORR_MID', `${val('The ordinary rot', 'warning')}\\n${honest} to ${gilded}`]], loc),
    // the temples' hold: from dominant they hold the court (crisis), from faltering it is strong (warning), below it is safe
    definedText('zin_court_temple_figure', [[GE('zin_council_influence', dominant), 'ZIN_COURT_TEMPLE_FIG_CRISIS', fig('zin_council_influence', 'crisis')], [GE('zin_council_influence', faltering), 'ZIN_COURT_TEMPLE_FIG_WARNING', fig('zin_council_influence', 'warning')], [null, 'ZIN_COURT_TEMPLE_FIG_SAFE', fig('zin_council_influence', 'safe')]], loc),
    // One name and one word, two wordings each: the temples' favour until the hand behind them is known (never two texts in one place).
    definedText('zin_court_temple_label', [['zin_aenor_hand_known = yes', 'ZIN_COURT_T1_HAND', 'The Hidden Hand'], [null, 'ZIN_COURT_T1_TEMPLE_FAVOUR', 'Temple Favour']], loc),
    definedText('zin_court_temple_word', [['zin_aenor_hand_known = yes', 'ZIN_COURT_T1_HAND_WORD', 'The offices held by one will behind the temples.'], [null, 'ZIN_COURT_T1_TEMPLE_FAVOUR_WORD', 'How many offices are held by friends of the temples.']], loc),
    definedText('zin_court_cause_path', [['has_global_flag = zin_lost_cause_with_einar', 'ZIN_COURT_PATH_EINAR', 'It follows the stranger.'], ['has_global_flag = zin_lost_cause_shield', 'ZIN_COURT_PATH_SHIELD', 'It is the shield of the Oath.'], [null, 'ZIN_COURT_PATH_ORNAMENT', 'It is the King\'s ornament.']], loc),
    definedText('zin_court_health_word', [['check_variable = { zin_aenor_king_health = 2 }', 'ZIN_COURT_HEALTH_2', val('failing', 'crisis')], ['check_variable = { zin_aenor_king_health = 1 }', 'ZIN_COURT_HEALTH_1', val('tired', 'warning')], [null, 'ZIN_COURT_HEALTH_0', val('sound', 'safe')]], loc),
    definedText('zin_court_ruling_word', [['zin_aenor_ruled_by_court = yes', 'ZIN_COURT_RULE_1', val('the Regency of the Golden Court')], ['zin_aenor_ruled_by_faithful = yes', 'ZIN_COURT_RULE_2', val('the temples and the throne they chose')], ['zin_aenor_ruled_by_dominions = yes', 'ZIN_COURT_RULE_3', val('the Speaker of the Oath')], ['zin_aenor_ruled_by_host = yes', 'ZIN_COURT_RULE_4', val('the king the host hailed')], ['zin_aenor_ruled_by_captains = yes', 'ZIN_COURT_RULE_5', val('the Captains\' Regency')], [null, 'ZIN_COURT_RULE_0', val('the Golden King')]], loc),
    definedText('zin_court_faithful_name', [['has_global_flag = zin_afrit_revealed', 'ZIN_COURT_FAITHFUL_REVEALED_hub', 'Afrit\'s Supporters'], [null, 'ZIN_COURT_FAITHFUL', 'The Deliverer\'s Faithful']], loc),
    definedText('zin_court_host_name', [['has_global_flag = zin_einar_named', 'ZIN_COURT_HOST_NAMED', 'Einar\'s Host'], [null, 'ZIN_COURT_HOST', 'The Stranger\'s Host']], loc),
    definedText('zin_court_charter_word', D_CHARTERS.map(([k, n], i) => [i < D_CHARTERS.length - 1 ? `has_idea = zin_concord_charter_${k}` : null, `ZIN_COURT_CHARTER_${k.toUpperCase()}`, val(n)]), loc),
    definedText('zin_court_loyalty_word', [['has_country_flag = zin_aenor_free_dominion', 'ZIN_COURT_LOY_FREE', '§ga free dominion§!'], ['any_country = {\nzin_aenor_heads_prev = yes\nhas_country_flag = zin_aenor_envoys\n}\ncheck_variable = { zin_concord_loyalty > 0 }', 'ZIN_COURT_LOY_EXACT', 'loyalty §Y[?This.zin_concord_loyalty|0]§!'], ['zin_aenor_dominion_steadfast = yes', 'ZIN_COURT_LOY_STEADFAST', val('steadfast', 'safe')], ['zin_aenor_dominion_loyal = yes', 'ZIN_COURT_LOY_LOYAL', val('loyal', 'safe')], ['zin_aenor_dominion_restless = yes', 'ZIN_COURT_LOY_RESTLESS', '§Orestless§!'], [null, 'ZIN_COURT_LOY_DEFIANT', '§Rdefiant§!']], loc),
  ];
  const yesNo = (name, trig) => definedText(`zin_court_tick_${name}`, [[trig, `ZIN_COURT_TICK_${name.toUpperCase()}_Y`, val('yes', 'safe')], [null, `ZIN_COURT_TICK_${name.toUpperCase()}_N`, val('not yet', 'warning')]], loc);
  words.push(yesNo('afrit_dead', 'has_global_flag = zin_afrit_dead'), yesNo('named', 'has_global_flag = zin_einar_named'), yesNo('returned', 'has_global_flag = zin_einar_returned'), yesNo('parim', 'any_controlled_state = { zin_is_site_parim = yes }'), yesNo('date', 'zin_aenor_date_coronation = yes'));
  return words.join('\n');
}

function courtRefresh() {
  // the court's three pillars (pillarFill) and the Empty Throne's camp meters (meterFill)
  const pillars = [['zin_court_corruption', 'zin_ui_corr_rise'], ['zin_council_influence', 'zin_ui_temple_rise'], ['zin_aenor_lost_cause', 'zin_ui_cause_rise']];
  const meters = [['zin_aenor_camp_court', 'zin_ui_court_fill'], ['zin_aenor_camp_faithful', 'zin_ui_faithful_fill'], ['zin_aenor_camp_dominions', 'zin_ui_dominions_fill'], ['zin_aenor_camp_host', 'zin_ui_host_fill']];
  return list(
    '# Recomputes what the Golden Court panel shows for a realm. Pure formatting: it never changes a mechanic variable.',
    'add_to_variable = { zin_ui_tick = 1 }',
    'if = {', 'limit = { zin_aenor_is_realm = yes }', pillars.map(([v, x]) => pillarFill(v, x)), meters.map(([v, x]) => meterFill(v, x)),
    'clear_array = zin_aenor_dominion_list', ['steadfast', 'loyal', 'restless', 'defiant'].map(b => `set_variable = { zin_ui_n_${b} = 0 }`),
    // every realm of the Oath the mechanics count (the loyalty average's set): Aenor's chartered subjects and the free members of its league
    'every_country = {', 'limit = { zin_aenor_is_concord_dominion = yes zin_aenor_oath_of_prev = yes }',
    'if = {', 'limit = { zin_aenor_dominion_steadfast = yes }', 'PREV = { add_to_variable = { zin_ui_n_steadfast = 1 } }', '}',
    'else_if = {', 'limit = { zin_aenor_dominion_loyal = yes }', 'PREV = { add_to_variable = { zin_ui_n_loyal = 1 } }', '}',
    'else_if = {', 'limit = { zin_aenor_dominion_restless = yes }', 'PREV = { add_to_variable = { zin_ui_n_restless = 1 } }', '}',
    'else = {', 'PREV = { add_to_variable = { zin_ui_n_defiant = 1 } }', '}',
    'PREV = { add_to_array = { zin_aenor_dominion_list = PREV } }', '}',
    fillRows('zin_aenor_dominion_list'), '}');
}

// =========================================================================================================== Afrit
const SEATS = [['seals', 'Seals', 'Merovan keeps the seals of Aenor.'], ['censers', 'Censers', 'Ilvane keeps the temples and the public face.'], ['whispers', 'Whispers', 'Corvel keeps the couriers and the foreign agents.'], ['relics', 'Relics', 'The Reliquary keeps the artifacts.']];
const SEAT_MAX = 5, VEIL_THINS = 30;
function councilPanel() {
  const p = new Panel({ w: PANEL_W, prefix: 'zin_council', gui: 'zin_council', window: 'zin_council_window', flag: 'zin_ui_council_open', bar: 'council',title: 'The Hidden Council', titleKey: 'ZIN_COUNCIL_TITLE_hub', accent: 'GFX_zin_accent_council', header: 'GFX_zin_header_council',
    launcher: 'The Hermitage', launcherKey: 'ZIN_COUNCIL_BUTTON', launcherTip: 'Open the ledgers of the hermitage.',
    visible: 'zin_afrit_is_hub = yes\nNOT = { has_global_flag = zin_afrit_dead }', launcherVisible: 'zin_afrit_is_hub = yes\nNOT = { has_global_flag = zin_afrit_dead }', refresh: 'zin_afrit_ui_refresh',
    tabs: [{ key: 'ZIN_COUNCIL_TAB1_hub', label: 'The Veil', tip: 'The secret and the King\'s end.' }, { key: 'ZIN_COUNCIL_TAB2_hub', label: 'The Four Seats', tip: 'The four seats of the Council and their levels.' }, { key: 'ZIN_COUNCIL_TAB3_hub', label: 'The Relics', tip: 'The four artifacts of the hermitage.' }, { key: 'ZIN_COUNCIL_TAB4_hub', label: 'The Houses', tip: 'The Houses of the First Light and how deep they reach.' }] });
  p.primary('veil', 1, 'ZIN_COUNCIL_T1_VEIL_hub', '[ROOT.zin_council_veil_line]', `Charity and discretion raise the Veil; risky work lowers it. Below ${VEIL_THINS} the courts of the Light begin to watch the Houses. At 0 the name is spoken.`, { fill: 'zin_ui_veil_fill', marks: [VEIL_THINS], when: 'zin_afrit_secret_kept = yes' });
  p.gauge('plot', 1, 'ZIN_COUNCIL_T1_PLOT_hub', 'The King\'s end is prepared to §Y[?global.zin_afrit_regicide_plot|0]§! of 100.', 'How far the preparations for the Golden King\'s death have come.', { fill: 'zin_ui_plot_fill', when: 'NOT = { has_global_flag = zin_golden_king_dead }' });
  p.space(1, 8);
  p.text('veil_note', 1, 'ZIN_COUNCIL_T1_NOTE_hub', `Below ${VEIL_THINS} the Veil thins and the courts of the Light begin to watch the Houses. At 0 the name is spoken. The Council plays a patient game: charity and discretion raise the Veil, risky work lowers it.`, { font: 'small', lines: 3 });
  p.primary('seats', 2, 'ZIN_COUNCIL_T2_TOTAL_hub', 'The Four Seats: §Y[?ROOT.zin_ui_seats_total|0]§! of 20 levels', 'The sum of the levels of the four seats. Each seat rises to level 5.');
  for (const [s, name, line] of SEATS) {
    p.gauge(`seat_${s}`, 2, `ZIN_COUNCIL_T2_${s.toUpperCase()}_hub`, `The Seat of ${name}: level §Y[?global.zin_afrit_seat_${s}|0]§! of ${SEAT_MAX}`, `${line} Each level adds the effect the seat gives.`, { fill: `zin_ui_seat_${s}_fill`, scale: SEAT_MAX });
  }
  p.primary('graces', 3, 'ZIN_COUNCIL_T3_GRACES_hub', 'Artifacts held: §Y[?global.zin_afrit_artifacts|0]§! of 4', 'An artifact is held, held and attuned, or lost. A lost artifact does not come back.');
  [['necklace', 'The Necklace of the Abyss', 'necklace_deep'], ['ring', 'The Ring of Doors', 'ring_doors'], ['crown', 'The Crown of Witnesses', 'crown_witnesses'], ['bracelet', 'The Bracelet of the First Seal', 'bracelet_seal']].forEach(([a, name, art]) => {
    p.sprite(`GFX_zin_council_${a}`, art);
    const y = p.text(`art_${a}_t`, 3, `ZIN_COUNCIL_T3_${a.toUpperCase()}_hub`, `${name}: §Y[ROOT.zin_council_artifact_${a}]§!`, { x: LAYOUT.x + 44, w: p.cw - 44, tip: `${name}: whether the hermitage holds it.`, gap: 16 });
    p.icon(`art_${a}`, 3, LAYOUT.x, y - 4, `GFX_zin_council_${a}`, { scale: 0.5, when: `NOT = { has_global_flag = zin_afrit_lost_${a} }` });
  });
  p.primary('houses_n', 4, 'ZIN_COUNCIL_T4_COUNT_hub', 'The Houses: §Y[?ROOT.zin_ui_houses|0]§! realms', 'Houses by depth: one §Y[?ROOT.zin_ui_h1|0]§!, two §Y[?ROOT.zin_ui_h2|0]§!, three §Y[?ROOT.zin_ui_h3|0]§!, four §Y[?ROOT.zin_ui_h4|0]§!, five §Y[?ROOT.zin_ui_h5|0]§!. The map mode "Houses of the First Light" shows every house by depth.');
  p.rows('houses', 4, { key: 'ZIN_COUNCIL_ROW_hub', tip: 'One of the deepest houses: its depth (1 to 5) and whether the realm watches it.', cols: [
    { head: 'Realm', w: 300, text: n => `§Y[?ROOT.zin_ui_row_${n}.GetNameDef]§!` },
    { head: 'Depth', w: 100, text: n => `§Y[?ROOT.zin_ui_row_${n}.zin_footholds|0]§!` },
    { head: 'Watched', w: 152, text: n => `[?ROOT.zin_ui_row_${n}.zin_council_suspicion_word]` }] });
  return p;
}
function councilLoc(loc) {
  const art = a => definedText(`zin_council_artifact_${a}`, [[`has_global_flag = zin_afrit_lost_${a}`, `ZIN_COUNCIL_ART_${a.toUpperCase()}_LOST_hub`, 'lost'], [`has_global_flag = zin_afrit_attuned_${a}`, `ZIN_COUNCIL_ART_${a.toUpperCase()}_ATTUNED_hub`, 'held and attuned'], [null, `ZIN_COUNCIL_ART_${a.toUpperCase()}_HELD_hub`, 'held']], loc);
  return [...['necklace', 'ring', 'crown', 'bracelet'].map(art),
    definedText('zin_council_veil_line', [['has_global_flag = zin_afrit_revealed', 'ZIN_COUNCIL_T1_KNOWN_hub', 'The name is known. The Veil is gone.'], [null, 'ZIN_COUNCIL_T1_VEILED_hub', 'The Veil: §Y[?global.zin_afrit_veil|0]§! of 100. Last month: §Y[?global.zin_afrit_veil_last_change|0]§!.']], loc),
    definedText('zin_council_suspicion_word', [['has_country_flag = zin_afrit_suspicious', 'ZIN_COUNCIL_SUSPECT_hub', '§Owatched§!'], [null, 'ZIN_COUNCIL_NOSUSPECT_hub', 'unwatched']], loc)].join('\n');
}
function afritRefresh() {
  const hs = [1, 2, 3, 4].map(n => `else_if = {\nlimit = { check_variable = { zin_footholds = ${n + 1} } }\nPREV = { add_to_variable = { zin_ui_h${n + 1} = 1 } }\n}`);
  return list(
    '# Recomputes what the Hidden Council panel shows for the hub. Pure formatting: it never changes a mechanic variable.',
    'add_to_variable = { zin_ui_tick = 1 }', meterFill('global.zin_afrit_veil', 'zin_ui_veil_fill'), meterFill('global.zin_afrit_regicide_plot', 'zin_ui_plot_fill'),
    'set_variable = { zin_ui_seats_total = 0 }', SEATS.map(([s]) => list(meterFill(`global.zin_afrit_seat_${s}`, `zin_ui_seat_${s}_fill`, SEAT_MAX), `add_to_variable = { zin_ui_seats_total = global.zin_afrit_seat_${s} }`)),
    'if = {', 'limit = { has_country_flag = zin_ui_council_open }',
    [1, 2, 3, 4, 5].map(n => `set_variable = { zin_ui_h${n} = 0 }`), 'set_variable = { zin_ui_houses = 0 }', 'clear_array = zin_afrit_houses_list', 'set_temp_variable = { zin_nl = 0 }',
    'every_country = {', 'limit = { check_variable = { zin_footholds > 0 } }', 'PREV = { add_to_variable = { zin_ui_houses = 1 } }',
    'if = {', 'limit = { check_variable = { zin_footholds = 1 } }', 'PREV = { add_to_variable = { zin_ui_h1 = 1 } }', '}', hs.slice(0, 3).join('\n'),
    'else = {', 'PREV = { add_to_variable = { zin_ui_h5 = 1 } }', '}',
    'if = {', `limit = {\ncheck_variable = { zin_footholds > 3 }\ncheck_variable = { zin_nl < ${LIST_CAP} }\n}`, 'PREV = { add_to_array = { zin_afrit_houses_list = PREV } }', 'add_to_temp_variable = { zin_nl = 1 }', '}', '}',
    fillRows('zin_afrit_houses_list'), '}');
}

// =========================================================================================================== Zol
const ORDERS = [['great', 'The Great Spirits', 'order_great'], ['lesser', 'The Lesser Spirits', 'order_lesser'], ['divine', 'The New Gods', 'order_divine']];
const BOND_MAX = 5, PRESENCE_MARKS = [15, 25, 50, 75];
function presencePanel() {
  const p = new Panel({ w: PANEL_W, prefix: 'zin_mistake', gui: 'zin_panel_mistake', window: 'zin_mistake_window', flag: 'zin_ui_mistake_open', bar: 'mistake',title: 'The Presence', titleKey: 'ZIN_MISTAKE_TITLE', accent: 'GFX_zin_accent_presence', header: 'GFX_zin_header_mistake',
    launcher: 'The Presence', launcherKey: 'ZIN_MISTAKE_BUTTON', launcherTip: 'Open the account of the Presence.',
    visible: 'zin_is_zol = yes', launcherVisible: 'zin_is_zol = yes', refresh: 'zin_zol_ui_refresh', tabs: [{ key: 'ZIN_MISTAKE_TAB1', label: 'The Presence' }] });
  p.primary('power', 1, 'ZIN_MISTAKE_POWER', '[ROOT.zin_mistake_power_line]', 'How much of his presence can act in Aoaz. Not his whole power, which no one has measured.', { fill: 'zin_ui_power_fill', marks: PRESENCE_MARKS, when: 'NOT = { has_country_flag = zin_zol_presence_lapsed }' });
  p.text('serve', 1, 'ZIN_MISTAKE_SERVE', 'Those who serve', { font: 'small', gap: 4 });
  for (const [o, , art] of ORDERS) p.sprite(`GFX_zin_mistake_${o}`, art);
  p.gaugeRows(1, ORDERS.map(([o, name]) => gaugeItem(`bond_${o}`, `ZIN_MISTAKE_BOND_${o.toUpperCase()}`, `${name}: bond §Y[?ROOT.zin_zol_bond_${o}|0]§! of ${BOND_MAX}`, `How closely ${name.replace(/^The /, 'the ')} are bound to the Presence.`, { fill: `zin_ui_bond_${o}_fill`, scale: BOND_MAX })));
  p.text('isles', 1, 'ZIN_MISTAKE_ISLES', 'The black isles that stir: §Y[?ROOT.zin_zol_islands_stirring|0]§!. Hosts raised: §Y[?ROOT.zin_zol_hosts|0]§! of §Y[?ROOT.zin_zol_host_cap|0]§!.', { tip: 'The isles of the Kusmeel where the dead stir, and the hosts that walk against the number the Presence can hold.', gap: LAYOUT.gap });
  p.gauge('conv', 1, 'ZIN_MISTAKE_CONV', 'The Convergence: §Y[?ROOT.zin_zol_convergence|0]§! of 100', 'The gathering of the dead toward one end. At 100 it is complete.', { fill: 'zin_ui_conv_fill', marks: [100], when: 'has_global_flag = zin_zol_rising' });
  p.text('seat', 1, 'ZIN_MISTAKE_SEAT', 'Furviatlon, seat of Umbravel.', { font: 'small' });
  return p;
}
function presenceLoc(loc) {
  // the Presence's bands (docs/specs/04_mechanics/zols_mistake.md, "Bands"): Faint (below 25) is the warning band, where the Presence thins and the
  // warning event stands at 15; Stirring (the start band), Waking and Gathered are the neutral bands (owner answer 194; lib/value_colours.mjs)
  return [definedText('zin_mistake_band_word', [['check_variable = { zin_mistake_power < 25 }', 'ZIN_MISTAKE_BAND_FAINT', val('Faint', 'warning')], ['check_variable = { zin_mistake_power < 50 }', 'ZIN_MISTAKE_BAND_STIRRING', val('Stirring', 'neutral')], ['check_variable = { zin_mistake_power < 75 }', 'ZIN_MISTAKE_BAND_WAKING', val('Waking', 'neutral')], [null, 'ZIN_MISTAKE_BAND_GATHERED', val('Gathered', 'neutral')]], loc),
    definedText('zin_mistake_power_line', [['has_country_flag = zin_zol_presence_lapsed', 'ZIN_MISTAKE_LAPSED', 'Whether he returns is not for us to know. The servants keep faith.'], [null, 'ZIN_MISTAKE_POWER_BAND', 'His presence in Aoaz: [ROOT.zin_mistake_band_word] (§Y[?ROOT.zin_mistake_power|0]§!)']], loc)].join('\n');
}
function zolRefresh() {
  return list('# Recomputes what the Presence panel shows. Pure formatting: it never changes a mechanic variable.', 'add_to_variable = { zin_ui_tick = 1 }',
    meterFill('zin_mistake_power', 'zin_ui_power_fill'), meterFill('zin_zol_convergence', 'zin_ui_conv_fill'), ORDERS.map(([o]) => meterFill(`zin_zol_bond_${o}`, `zin_ui_bond_${o}_fill`, BOND_MAX)),
    'set_variable = { zin_zol_host_cap = zin_mistake_power }', 'divide_variable = { zin_zol_host_cap = 4 }', 'round_variable = zin_zol_host_cap', 'add_to_variable = { zin_zol_host_cap = zin_zol_host_cap_bonus }',
    'if = {', 'limit = { NOT = { has_global_flag = zin_zol_rising } }', 'clamp_variable = { var = zin_zol_host_cap max = 4 }', '}');
}

// =========================================================================================================== the three APIs
function api(name, makePanel, makeLoc, refresh, refreshName) {
  return {
    effects: () => blk(refreshName, refresh()),
    effectNames: () => [refreshName],
    scriptedLoc: (D, loc) => makeLoc(loc, D),
    panelNames: () => [name],
    build(staged, { D, loc, sprites, file }) {
      const p = makePanel(D), r = p.render();
      for (const [k, v] of p.loc) loc.set(k, v);
      for (const [n, art] of p.sprites) sprites.use(n, art);
      staged.text(`interface/zin_${file}.gui`, `guiTypes = {\n${r.gui}\n}\n`);
      staged.text(`common/scripted_guis/zin_${file}.txt`, `scripted_gui = {\n${format(r.scripted)}\n}\n`);
      return { windows: [p.o.window, `${p.o.prefix}_button_window`], scriptedGuis: [p.o.gui, `${p.o.gui}_launcher`], elements: p.els.length, effects: p.effects.size, triggers: p.triggers.size, sprites: [...p.sprites.keys()] };
    },
  };
}
export const aenorGui = api('court', courtPanel, (loc, D) => courtLoc(loc, D), courtRefresh, 'zin_aenor_ui_refresh');
export const afritGui = api('council', () => councilPanel(), councilLoc, afritRefresh, 'zin_afrit_ui_refresh');
export const zolGui = api('mistake', () => presencePanel(), presenceLoc, zolRefresh, 'zin_zol_ui_refresh');
// Used by the other panel builders and the tests.
export { GE };
