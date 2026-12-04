// The People's Ways (zin_pp_panel): the shared panel of the peoples' systems (docs/plans/peoples_systems/panel_design.md, concept round 1,
// direction A chosen by the lead on 28 November 2026: A2's head and meter, A3's bars on the tie rows; the lead's notes on render round 5:
// the column runs the decisions window's full height, the kit's faces at A2's sizes, A2's framed bars everywhere, tier words under the
// marks, the men's lordships listed from their flags; on round 8: no empty wells, "What it brings" under the values, a one-line empty tie
// list, and "Ways open to us" to the foot). One window for all 53 peoples, a column attached to the right of the Events and Decisions window
// (parent token decision_tab), in that window's own pieces: the kit frame (GFX_zin_kit_frame), the economy title plate and section bands
// (GFX_econ_title_400x40, GFX_econ_band_416x40), the kit's woad well as the plates (GFX_zin_kit_well), the framed track of the Aoaz bar
// (GFX_zin_bar_frame) with the kit's gold fill (GFX_zin_kit_bar_fill) as every meter, and the kit scrollbar.
//
// The window is made of sections stacked under the head; each is a container that the fill moves up (the scripted GUI property y) when a
// section above it is absent, and the last one (the ways) runs to the window's foot (a negative height counts from its own place), so a
// people with less to show gives its ways the room:
//   head      the people's sigil (its category picture until the art pass draws the sigils) in a kit well; the system's name; one line
//   values    the primary value (name and figure on one line, the meter, the tier marks with their words under it), and a second value
//             with its meter; left out for a people with no value of its own
//   brings    what the people's ways give the realm now (the value's own modifiers, live), and what the next mark changes; for a people
//             with no value, what its land gives at the full and where the land or the ties open its verbs
//   the land  the people's state value over the realm's and its neighbours' states, highest first; for the men, their lordships with each
//             one's standing in a word; a scrolling dynamic list; left out for a people with no layer on the land
//   ties      the realms tied to the realm by the people's ties, each way, with flag, value and bar; one line when none; left out for a
//             people with no ties
//   ways      the people's own decisions and missions, one line each with the words of whether it can be taken now or what it waits on
//             (from the decisions' own conditions); scrolling, to the window's foot
//   the age   the age the systems are in, on a band at the foot
// Every changing figure is a text over uniform variables that zin_pp_panel_fill sets for the realm's people when the panel opens; each
// people's names come from scripted localisation. It opens from a button on the people's decision category (context decision_category,
// zin_pp_panel_open) and closes with its own close button or with the decisions window.
import path from 'node:path';
import { list, blk } from '../lib/mech_court_lib.mjs';
import { FONT, METER, CLIP_SPRITE } from '../lib/mech_court_gui.mjs';   // METER: the threshold mark sprite only
import { PANEL_MARKS, PANEL_TIE_TITLES, PANEL_BRINGS } from './peoples/panel_marks.mjs';
import { faceFont } from '../lib/gui_lint.mjs';

// Geometry (px), on the 4 px grid. W the window; the plates 16 px in from the frame's sides (the decisions window's inset is at x 16).
export const PANEL = {
  W: 496, x0: 548, pad: 16, plateW: 464, mx: 32, cw: 432,
  title: { x: 16, y: 8, w: 416, h: 40 }, close: { x: -48, y: 12 },
  head: { y: 56, h: 100, slot: 76, chars: 96 },
  top: 164,                                      // the first section's place, under the head
  // the values' plate: one row of words, two rows (a pair of marks that would meet), or a second value under them
  values: { h: [108, 128, 182], v2Y: 128 },
  brings: { h: 96, line: 24, chars: 63, most: 3 },   // one line each; a longer line wraps (to most lines) and the plate grows by a line
  land: { rows: 3, rowH: 34 },                  // the plate fits one to three rows; more scroll
  ties: { list: 100, emptyH: 80, rowH: 36, firstH: 64 },   // the list shows a heading and two rows; one row's plate is shorter
  ways: { rowH: 30, foot: 76, statusW: 176, inset: 64 },   // inset: the band, the plate's margins and the list's
  age: { h: 40, foot: 68 },
  picture: { rim: 4 },                                     // the people's picture: its well's rim, over which the picture is clipped
  gap: 8, frameIn: 3, meterY: 38, meterH: 24, barH: 18, rowBarW: 128, rowBarH: 16, maxLand: 24, marks: 3, markW: 16, wordW: 104,
  numY: 64, numW: 40, wordY: [82, 102],                    // the marks' figures, and the two rows of their words (the second only for a pair that would meet)
  H: 970,                                                  // the decisions window's height at 1920 by 1080 (the T08 capture), for the leftover report
};
const P = PANEL;
// The picture's foot over the window's foot (8 px above the age band), and how far the Ways plate and list end above their own foot when a
// picture of height h stands under them (the plate ends 8 px above the picture's top).
const PIC_FOOT = P.age.foot + P.gap;
const wayCut = h => (h ? h + PIC_FOOT + P.gap - P.ways.foot - 4 : 0);
export const LAND_WORDS = [[1, 'Holds for the crown'], [2, 'In enemy hands'], [3, 'Raided this season']];

// The modifiers of the values and the land in the panel's words (the realm's own names: Calm, Authority, Will to War), and how each reads:
// pct a factor shown as a percentage, flat a plain figure, bad a percentage where more is worse.
export const MOD_WORDS = {
  recruitable_population_factor: ['Levies', 'pct'], stability_factor: ['Calm', 'pct'], war_support_factor: ['Will to War', 'pct'],
  drift_defence_factor: ['Guard against foreign ideas', 'pct'], army_attack_factor: ['Hosts\' attack', 'pct'], army_defence_factor: ['Hosts\' defence', 'pct'],
  army_speed_factor: ['Hosts\' speed', 'pct'], army_org_factor: ['Hosts\' order', 'pct'], political_power_gain: ['Authority a day', 'flat'],
  attrition: ['Attrition', 'bad'], opinion_gain_monthly_factor: ['Goodwill gained', 'pct'], production_speed_buildings_factor: ['Building speed', 'pct'],
  monthly_population: ['Growth', 'pct'], local_supplies: ['Supply', 'flat'], local_manpower: ['Levies', 'pct'],
};
const live = (v, kind) => `[?${v}|${kind === 'flat' ? '2+' : kind === 'bad' ? '1-%' : '1%+'}]`;
const fixed = (n, kind) => { const x = kind === 'flat' ? +n.toFixed(2) : +(n * 100).toFixed(1); return `${x > 0 ? '+' : ''}${x}${kind === 'flat' ? '' : '%'}`; };
const modWord = k => { const w = MOD_WORDS[k]; if (!w) throw new Error(`peoples_panel: no panel words for the modifier ${k} (MOD_WORDS)`); return w; };
const modsOf = v => (Array.isArray(v.mods) ? v.mods : Object.entries(v.mods ?? {}));
const maxOf = v => v?.max ?? 100;

// Text: a value with brackets (scripted localisation, a variable) goes through its own key <name>_t (panelText writes them), as the
// decisions window's own texts do; the engine reads a bare bracketed text in a .gui as a sprite name. 2 px of slack on every box is in the
// widths below (a box exactly as wide as its string is cut by the engine).
const TEXTS = new Map();
const tb = (name, x, y, w, h, text, f = 'mid', fmt = 'left', tip, colour, truncate = false) => {
  const key = /\[/.test(text) ? `${name}_t` : text;
  if (key !== text) TEXTS.set(key, text);
  return list('instantTextBoxType = {', `name = "${name}"`, `position = { x = ${x} y = ${y} }`, `font = "${FONT[f]}"`, colour ? `text_color_code = "${colour}"` : '',
    `text = "${key}"`, `maxWidth = ${w}`, `maxHeight = ${h}`, `format = ${fmt}`, 'fixedsize = yes', truncate ? 'truncate = yes' : '', tip ? `pdx_tooltip = "${tip}"` : '', '}');
};
// A sized nine-slice: a container with the sprite as its background (an iconType takes no size; the decisions window's own pattern).
const box = (name, x, y, w, h, sprite, inner = '', extra = '') => list('containerWindowType = {', `name = "${name}"`, `position = { x = ${x} y = ${y} }`, `size = { width = ${w} height = ${h} }`, extra,
  'background = {', `name = "${name}_bg"`, `quadTextureSprite = "${sprite}"`, '}', inner, '}');
const group = (name, x, y, w, h, inner, extra = '') => list('containerWindowType = {', `name = "${name}"`, `position = { x = ${x} y = ${y} }`, `size = { width = ${w} height = ${h} }`, extra, inner, '}');
// A bar (A2): the framed track with the empty part showing, the gold fill in a clipped well 3 px in, riding a strip parked at minus the
// well's width that the property x moves right (the construction of lib/mech_court_gui.mjs meterAt; x is a position, not an offset).
function bar(id, x, y, w, h) {
  const iw = w - 2 * P.frameIn, ih = h - 2 * P.frameIn;
  return box(id, x, y, w, h, 'GFX_zin_bar_frame', list(
    'containerWindowType = {', `name = "${id}_well"`, `position = { x = ${P.frameIn} y = ${P.frameIn} }`, `size = { width = ${iw} height = ${ih} }`, 'clipping = yes',
    'background = {', `name = "${id}_well_bg"`, `spriteType = "${CLIP_SPRITE}"`, '}',
    'containerWindowType = {', `name = "${id}_strip"`, `position = { x = -${iw} y = 0 }`, `size = { width = ${2 * iw} height = ${ih} }`, 'clipping = no',
    box(`${id}_fill`, 0, 0, iw, ih, 'GFX_zin_kit_bar_fill'), '}', '}'));
}
const inner = w => w - 2 * P.frameIn;
// A scrolling list: a container with the kit scrollbar and a gridbox the dynamic list fills.
function scrollList(id, x, y, w, h, rowH) {
  return list('containerWindowType = {', `name = "${id}_box"`, `position = { x = ${x} y = ${y} }`, `size = { width = ${w} height = ${h} }`,
    'verticalScrollbar = "zin_kit_vertical_slider"', 'smooth_scrolling = yes', 'scroll_wheel_factor = 40',
    'gridboxType = {', `name = "${id}_grid"`, 'position = { x = 0 y = 0 }', `size = { width = ${w - 24} height = 100%% }`, `slotsize = { width = ${w - 24} height = ${rowH} }`,
    'max_slots_horizontal = 1', 'format = "UPPER_LEFT"', '}', '}');
}
// The ties' title: their names joined, the later names' leading article in lower case (Bought Cures and a Bought Venom).
export const tieTitle = p => PANEL_TIE_TITLES[p.key] ?? p.ties.map((t, i) => { const n = t.name ?? t.id; return i ? n.replace(/^(A|An|The) /, w => w.toLowerCase()) : n; }).join(' and ');
const firstSentence = s => (String(s ?? '').match(/^[^.!?]*[.!?]/) ?? [''])[0].trim();
// The head's line: the people's own line, or the first sentence of its value's, its land's or its category's account, cut at its first
// clause where it would run past the head's two lines.
export const headLine = p => {
  const t = p.panelLine ?? firstSentence(p.values[0]?.desc ?? p.stateValues[0]?.desc ?? p.cat.desc);
  if (t.length <= P.head.chars) return t;
  const cut = t.match(/^(.{20,}?)(?:;|, and |, but |: )/);
  return cut ? `${cut[1].replace(/,$/, '')}.` : t;
};
const landH = n => 60 + Math.min(Math.max(n, 1), P.land.rows) * P.land.rowH;    // the band, the plate's margins and the rows in view
const tiesH = n => (!n ? P.ties.emptyH : 60 + (n === 1 ? P.ties.firstH : P.ties.list));

// The x of the main meter's 0, and the scale of a point (a value's own scale: most run to 100).
const meterX0 = P.mx + P.frameIn;
// The marks of a people as drawn: each [at, word, gives, row, x (the mark), tx (its word), nx (its figure)]; the word drops to the second row
// only when it would meet the word before it as drawn (the words' centres held inside the values plate).
export function markRows(marks, max = 100) {
  const clampW = c => Math.min(P.pad + P.plateW - 8 - P.wordW / 2, Math.max(P.pad + 8 + P.wordW / 2, c));
  const at = a => meterX0 + a * inner(P.cw) / max;
  const out = []; let last = null;
  for (const [a, word, gives] of marks) {
    const meet = last && clampW(at(a)) - clampW(at(last[0])) < (last[1].length + word.length) * 4 + 12;
    const row = meet && last[3] === 0 ? 1 : 0;
    const x = at(a) - P.markW / 2;
    const tx = Math.min(P.pad + P.plateW - 8 - P.wordW, Math.max(P.pad + 8, x + P.markW / 2 - P.wordW / 2));
    const nx = Math.min(P.pad + P.plateW - 8 - P.numW, Math.max(P.pad + 8, x + P.markW / 2 - P.numW / 2));
    last = [a, word, gives, row, +x.toFixed(2), +tx.toFixed(2), +nx.toFixed(2)];
    out.push(last);
  }
  return out;
}
const marksOf = p => (p.values[0] ? markRows((PANEL_MARKS[p.key] ?? []).slice(0, P.marks), maxOf(p.values[0])) : []);

// The people's ways: its own decisions and missions in its category (not the answers other realms give to it), each with the condition
// under which the fill lists it (its visible and allowed, the Fifth Age's gate left out so that a later verb shows as waiting for the age).
const FA_GATE = 'zin_pp_fifth_age = yes';
export const waysOf = p => p.decisions.filter(d => !d.answer).map((d, i) => ({ d, j: i + 1,
  listIf: [d.visible ? d.visible.split('\n').filter(l => l.trim() !== FA_GATE).join('\n') : '', d.allowed ?? ''].filter(s => s.trim()).join('\n') }));
// What a way waits on, in order: the first that holds is shown. Each [trigger, word key, word] (a word key that exists already, the
// decision's own condition tooltip, has no word of its own).
export function wayStatus(p, d) {
  const out = [];
  const begins = () => {
    for (const v of p.values) for (const t of v.tiers ?? []) {
      if ((t.up ?? '').includes(`activate_mission = ${d.id}`)) return [`zin_pp_panel_way_begins_at_${t.at}`, `Begins at ${t.at}`];
      if ((t.down ?? '').includes(`activate_mission = ${d.id}`)) return [`zin_pp_panel_way_begins_below_${t.at}`, `Begins below ${t.at}`];
    }
    return ['zin_pp_panel_way_not_begun', 'Not begun'];
  };
  if (d.mission) {
    out.push([`has_active_mission = ${d.id}`, 'zin_pp_panel_way_under_way', '§YUnder way§!']);
    out.push(['always = yes', ...begins()]);
    return out;
  }
  if (d.days) out.push([`has_decision = ${d.id}`, 'zin_pp_panel_way_under_way', '§YUnder way§!']);
  if (d.fifth) out.push([`NOT = { ${FA_GATE} }`, 'zin_pp_panel_way_fifth', 'In the Fifth Age']);
  if (d.rootTrigger) out.push([`NOT = {\n${d.rootTrigger}\n}`, 'zin_pp_panel_way_not_now', 'Not now']);
  const targeted = d.stateTarget || d.target || d.targets || d.targetArray;
  if (d.available && !targeted) out.push([`NOT = {\n${d.available}\n}`, ...(d.available.includes(`${d.id}_avail_tt`) ? [`${d.id}_avail_tt`, null] : ['zin_pp_panel_way_not_now', 'Not now'])]);
  if (typeof d.cost === 'number' && d.cost > 0) out.push([`has_political_power < ${d.cost}`, `zin_pp_panel_way_cost_${d.cost}`, `Needs ${d.cost} authority`]);
  out.push(['always = yes', ...(d.stateTarget ? ['zin_pp_panel_way_land', '§GChoose a land§!'] : targeted ? ['zin_pp_panel_way_realm', '§GChoose a realm§!'] : ['zin_pp_panel_way_open', '§GOpen now§!'])]);
  return out;
}

// When a way can be taken now (the fill lists those first): null for a mission or a Fifth Age verb (never ready by this test), else its
// conditions as the decisions window checks them (a targeted verb: its realm-side conditions and cost; the target is chosen on the map).
function readyIf(d) {
  if (d.mission || d.fifth) return null;
  const targeted = d.stateTarget || d.target || d.targets || d.targetArray;
  return [d.days ? `NOT = { has_decision = ${d.id} }` : '', d.rootTrigger ?? '', !targeted && d.available ? d.available : '', typeof d.cost === 'number' && d.cost > 0 ? `NOT = { has_political_power < ${d.cost} }` : ''].filter(Boolean).join('\n');
}

// What the people's ways bring: two lines. one: what they give now (a value's own modifiers, live) or what its land gives at the full;
// two: what the next mark changes (one text per mark, chosen by zin_pp_panel_next; 0 when every mark is passed), or where the land and the
// ties open the people's verbs. Each line is [[condition or null, text]].
const opens = (p, def, name) => {
  const out = [];
  const a = new RegExp(`var = ${def.var}(?![a-z_0-9]) value = (\\d+) compare = greater_than_or_equals`);
  for (const d of p.decisions) {
    if (d.answer) continue;
    const m = ['visible', 'available', 'target', 'rootTrigger'].map(k => d[k] ?? '').join('\n').match(a);
    if (m) out.push([+m[1], `${d.title}${d.fifth ? ' (Fifth Age)' : ''}`]);
  }
  out.sort((x, y) => x[0] - y[0]);
  return out.length ? `${name ? `${name}: ` : ''}${out.map(([n, t]) => `at ${n}, ${t}`).join('; ')}.` : null;
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
export function bringsLines(p) {
  const v1 = p.values[0], sv = p.stateValues[0], hand = PANEL_BRINGS[p.key] ?? [];
  if (v1) {
    const one = [[null, `Now: ${modsOf(v1).map(([k], i) => `${modWord(k)[0]} ${live(`${v1.var}_m${i + 1}`, modWord(k)[1])}`).join(', ')}`]];
    const marks = marksOf(p);
    const two = marks.length
      ? [...marks.map(([at, word, gives], i) => [`check_variable = { zin_pp_panel_next = ${i + 1} }`, `${/^below it/.test(gives) ? 'At' : 'Next,'} ${at} ${word}: ${gives}.`]),
        [null, `All marks passed: ${marks[marks.length - 1][2]}.`]]
      : [[null, v1.centre ? `Above ${v1.centre} it gives; below ${v1.centre} it takes away.` : 'It gives more with every point.']];
    return { one, two };
  }
  if (sv) {
    const one = [[null, hand[0] ?? `A land at the full: ${modsOf(sv).map(([k, c]) => `${modWord(k)[0]} ${fixed(c * maxOf(sv), modWord(k)[1])}`).join(', ')}`]];
    const o = opens(p, sv);
    if (hand[1] || o) return { one, two: [[null, hand[1] ?? cap(o)]] };
    // how many of our lands it runs in (bn of bo), in words that hold for a realm of one land
    return { one, two: [['check_variable = { zin_pp_panel_bo = 1 }\ncheck_variable = { zin_pp_panel_bn = 1 }', 'It runs in our one land.'],
      ['check_variable = { zin_pp_panel_bo = 1 }', 'It does not run in our one land yet.'],
      ['check_variable = { zin_pp_panel_bn = 1 }', 'It runs in one of our [?zin_pp_panel_bo|0] lands.'],
      ['check_variable = { zin_pp_panel_bn < 1 }', 'It runs in none of our [?zin_pp_panel_bo|0] lands yet.'],
      [null, 'It runs in [?zin_pp_panel_bn|0] of our [?zin_pp_panel_bo|0] lands.']] };
  }
  if (p.ties.length) {
    const one = [[null, hand[0] ?? 'Realms bound to us: [?zin_pp_panel_ta|0]. Realms we are bound to: [?zin_pp_panel_tb|0].']];
    const o = p.ties.map(t => opens(p, t, t.name ?? t.id)).filter(Boolean);
    return { one, two: [[null, hand[1] ?? (o.length ? o.join(' ') : 'Our ties pay us while they hold.')]] };
  }
  if (!hand[0] || !hand[1]) throw new Error(`peoples_panel: ${p.key} has no value, land or tie, and no PANEL_BRINGS lines`);
  return { one: [[null, hand[0]]], two: [[null, hand[1]]] };
}

// The lines a text takes in the brings plate (a variable shown as about six letters), measured with the panel's own face (the glyph
// advances of hoi_18mbs, as the engine wraps a fixed-size box by words) inside the box less 2 px of slack; a letter count where the face
// cannot be read. At most P.brings.most lines.
const MID = await faceFont(FONT.mid);
const sample = t => t.replace(/\[\?[^\]]+\]/g, '+00.0%').replace(/§[A-Za-z!]/g, '');
export const linesOf = t => Math.min(P.brings.most, MID ? MID.wrap(sample(t), P.cw - 4).length : Math.ceil(sample(t).length / P.brings.chars));
export const bringsSize = p => { const { one, two } = bringsLines(p); const n1 = Math.max(...one.map(([, t]) => linesOf(t))), n2 = Math.max(...two.map(([, t]) => linesOf(t)));
  return { n1, n2, h: P.brings.h + (n1 + n2 - 2) * P.brings.line, y2: 62 + (n1 - 1) * P.brings.line }; };
const BRINGS_EXTRA = 2 * (P.brings.most - 1);                  // the most lines the plate grows by (both lines at their longest)
// the brings plate grown by e lines, and the flag the fill sets for it (the lines in all: 2 + e)
const bringsPlate = e => (e ? `zin_pp_panel_brings_plate_${e + 1}` : 'zin_pp_panel_brings_plate');
const bringsFlags = Array.from({ length: BRINGS_EXTRA }, (_, e) => `brings_${e + 3}`);

// The sections a people's panel shows, their heights, and the ways' room (for the fill, the render scenarios and the leftover report).
// rows: the ways listed; flags as the fill sets them at a realm's start (the second value of a startIf people is left out).
export function panelLayout(p, { v2 = !!p.values[1] && !p.values[1].startIf, landRows = P.land.rows, tieRows = 0, ways = waysOf(p).length } = {}) {
  const hasValues = !!p.values[0], row2 = marksOf(p).some(m => m[3] === 1), hasLand = p.key === 'men' || !!p.stateValues[0], hasTies = p.ties.length > 0;
  const vh = !hasValues ? 0 : v2 ? P.values.h[2] : row2 ? P.values.h[1] : P.values.h[0];
  const yBrings = P.top + (hasValues ? vh + P.gap : 0);
  const b = bringsSize(p);
  const yLand = yBrings + b.h + P.gap;
  const yTies = yLand + (hasLand ? landH(landRows) + P.gap : 0);
  const yWays = yTies + (hasTies ? tiesH(tieRows) + P.gap : 0);
  const listH = P.H - P.ways.foot - yWays - P.ways.inset;      // the ways' list at its longest: under its band, inside its plate
  const used = ways * P.ways.rowH;
  // the plate runs to the foot and the list scrolls past listH; leftover is the ground under the last row, the room of the people's picture
  // (panel/picture_family.md: the picture's height is the leftover at its least, land at three rows and ties at two, less a gap)
  return { hasValues, row2, v2, hasLand, hasTies, vh, brings: b, yBrings, yLand, yTies, yWays, listH, leftover: Math.max(0, listH - used), hidden: Math.max(0, Math.ceil((used - listH) / P.ways.rowH)) };
}

// The element names of each section, for its visibility triggers (each leaf gated: the engine ignores a container's trigger in places).
const SECTION = { values: [], land: [], ties: [], tieRows: [], tieEmpty: [], wayLists: new Map(), pictures: new Map() };
const names = text => [...text.matchAll(/name = "([a-z0-9_]+)"/g)].map(m => m[1]).filter(n => !n.endsWith('_bg'));

// ------------------------------------------------------------------------------------------------ the people's pictures
// The passed pictures (tools/content/data/pp_pictures.json, installed by assets_bulk/install_pp_pictures.mjs): keyed by the system's key
// (the table keys a few by the people's name: PICTURE_KEYS). Each is 464 px wide and as tall as the people's room under its ways at the
// fullest (panelLayout's leftover at three land rows and two tie rows, less the gap, on the 8 px grid); a picture taller than its room, a
// changed source or a picture of a people not built stops the build.
export const PICTURE_TABLE = 'tools/content/data/pp_pictures.json';
export const PICTURE_KEYS = { kaathrel: 'ushkaal' };
export const pictureRoom = p => { const L = panelLayout(p, { landRows: P.land.rows, tieRows: 2 }); return Math.floor((L.leftover - P.gap) / 8) * 8; };
export async function panelPictures(root, peoples) {
  const { readFile } = await import('node:fs/promises');
  const { createHash } = await import('node:crypto');
  const table = JSON.parse(await readFile(path.join(root, PICTURE_TABLE), 'utf8'));
  const out = new Map();
  for (const pic of table.pictures) {
    const key = PICTURE_KEYS[pic.people] ?? pic.people, p = peoples.find(x => x.key === key);
    if (!p) throw new Error(`peoples_panel: the picture of ${pic.people} has no built people ${key}`);
    const [w, h] = pic.size, png = await readFile(path.join(root, pic.source));
    if (createHash('sha256').update(png).digest('hex') !== pic.sha256) throw new Error(`peoples_panel: ${pic.source} differs from its listed sha256`);
    if (w !== P.plateW || h % 8) throw new Error(`peoples_panel: the picture of ${key} is ${w} by ${h}, not ${P.plateW} wide on the 8 px grid`);
    if (h > pictureRoom(p)) throw new Error(`peoples_panel: the picture of ${key} is ${h} px tall, its room ${pictureRoom(p)} px`);
    out.set(key, { h, sprite: pic.sprite, file: pic.file, png });
  }
  return out;
}
const pictureHeights = pictures => [...new Set([...pictures.values()].map(x => x.h))].sort((a, b) => a - b);
// The DDS of each picture (uncompressed A8R8G8B8, as the kit's own pictures) and their sprites.
export async function pictureFiles(pictures) {
  const sharp = (await import('sharp')).default;
  const { dds, fromRaw } = await import('../lib/raster.mjs');
  const files = new Map();
  for (const x of pictures.values()) {
    const { data, info } = await sharp(x.png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    if (info.width !== P.plateW || info.height !== x.h) throw new Error(`peoples_panel: ${x.file} decodes as ${info.width} by ${info.height}`);
    files.set(x.file, dds(fromRaw(data, info.width, info.height)));
  }
  const gfx = `# Generated by the ZIN content builder (modules/peoples_panel.mjs). Do not edit by hand.\n# The pictures of the peoples at the foot of the People's Ways (${PICTURE_TABLE}).\nspriteTypes = {\n${[...pictures.values()].sort((a, b) => a.sprite.localeCompare(b.sprite, 'en')).map(x => `\tspriteType = {\n\t\tname = "${x.sprite}"\n\t\ttexturefile = "${x.file}"\n\t}`).join('\n')}\n}\n`;
  return { files, gfx };
}

export function panelGui(peoples = [], pictures = new Map()) {
  const { mx, cw, head } = P;
  const my = P.meterY;
  // values
  const v = list(
    box('zin_pp_panel_values_plate', P.pad, 0, P.plateW, P.values.h[0], 'GFX_zin_kit_well'),
    box('zin_pp_panel_values_plate_2', P.pad, 0, P.plateW, P.values.h[1], 'GFX_zin_kit_well'),
    box('zin_pp_panel_values_plate_3', P.pad, 0, P.plateW, P.values.h[2], 'GFX_zin_kit_well'),
    tb('zin_pp_panel_v1_name', mx, 6, cw - 72, 30, '[zin_pp_panel_v1_name_s]', 'head', 'left', 'zin_pp_panel_v1_tt'),
    tb('zin_pp_panel_v1_figure', mx + cw - 70, 6, 68, 30, '[?zin_pp_panel_v1|0]', 'head', 'right', 'zin_pp_panel_v1_tt', 'Y'),
    bar('zin_pp_panel_v1_meter', mx, my, cw, P.meterH),
    Array.from({ length: P.marks }, (_, i) => list(
      'iconType = {', `name = "zin_pp_panel_mark_${i + 1}"`, `spriteType = "${METER.mark}"`, `position = { x = 0 y = ${my + P.meterH - 8} }`, '}',
      tb(`zin_pp_panel_mark_${i + 1}_num`, 0, P.numY, P.numW, 20, `[?zin_pp_panel_mark_${i + 1}|0]`, 'small', 'centre', 'zin_pp_panel_v1_tt', 'Y'),
      tb(`zin_pp_panel_mark_${i + 1}_word`, 0, P.wordY[0], P.wordW, 22, `[zin_pp_panel_mark_${i + 1}_word_s]`, 'mid', 'centre', 'zin_pp_panel_v1_tt'))),
    tb('zin_pp_panel_v2_name', mx, P.values.v2Y, cw - 72, 26, '[zin_pp_panel_v2_name_s]', 'section', 'left', 'zin_pp_panel_v2_tt'),
    tb('zin_pp_panel_v2_figure', mx + cw - 70, P.values.v2Y, 68, 26, '[?zin_pp_panel_v2|0]', 'section', 'right', 'zin_pp_panel_v2_tt', 'Y'),
    bar('zin_pp_panel_v2_bar', mx, P.values.v2Y + 26, cw, P.barH));
  SECTION.values = names(v);
  const values = group('zin_pp_panel_values', 0, P.top, P.W, P.values.h[2], v);
  // what it brings
  const bh = n => P.brings.h + n * P.brings.line;
  const brings = group('zin_pp_panel_brings', 0, P.top, P.W, bh(BRINGS_EXTRA), list(
    Array.from({ length: BRINGS_EXTRA + 1 }, (_, e) => box(bringsPlate(e), P.pad, 0, P.plateW, bh(e), 'GFX_zin_kit_well')),
    tb('zin_pp_panel_brings_title', mx, 6, cw - 2, 26, 'zin_pp_panel_brings_title', 'section', 'left', 'zin_pp_panel_brings_tt', 'Y'),
    tb('zin_pp_panel_brings_1', mx, 36, cw - 2, P.brings.most * P.brings.line, '[zin_pp_panel_brings_1_s]', 'mid', 'left', 'zin_pp_panel_brings_tt'),
    tb('zin_pp_panel_brings_2', mx, 62, cw - 2, P.brings.most * P.brings.line, '[zin_pp_panel_brings_2_s]', 'mid', 'left', 'zin_pp_panel_brings_tt')));
  // the land
  const listH = P.land.rows * P.land.rowH;
  const l = list(
    box('zin_pp_panel_land_band', P.pad - 8, 0, P.plateW + 16, 40, 'GFX_econ_band_416x40'),
    tb('zin_pp_panel_land_title', P.pad + 16, 7, P.plateW - 32, 28, '[zin_pp_panel_land_name_s]', 'head', 'centre', 'zin_pp_panel_land_tt'),
    box('zin_pp_panel_land_plate', P.pad, 44, P.plateW, listH + 16, 'GFX_zin_kit_well'),
    box('zin_pp_panel_land_plate_1', P.pad, 44, P.plateW, P.land.rowH + 16, 'GFX_zin_kit_well'),
    box('zin_pp_panel_land_plate_2', P.pad, 44, P.plateW, 2 * P.land.rowH + 16, 'GFX_zin_kit_well'),
    scrollList('zin_pp_panel_land', P.pad + 8, 52, P.plateW - 16, listH, P.land.rowH),
    tb('zin_pp_panel_land_empty', mx, 54, cw - 2, 26, 'zin_pp_panel_land_empty', 'mid', 'centre'));
  SECTION.land = names(l);
  const land = group('zin_pp_panel_land', 0, P.top, P.W, landH(P.land.rows), l);
  // ties: two rows and a heading in view (the list scrolls), or one line when no realm is bound either way
  const tieHead = list(box('zin_pp_panel_tie_band', P.pad - 8, 0, P.plateW + 16, 40, 'GFX_econ_band_416x40'),
    tb('zin_pp_panel_tie_title', P.pad + 16, 7, P.plateW - 32, 28, '[zin_pp_panel_tie_name_s]', 'head', 'centre', 'zin_pp_panel_tie_tt'));
  const tieRowsGui = list(box('zin_pp_panel_tie_plate', P.pad, 44, P.plateW, P.ties.list + 16, 'GFX_zin_kit_well'),
    box('zin_pp_panel_tie_plate_1', P.pad, 44, P.plateW, P.ties.firstH + 16, 'GFX_zin_kit_well'),
    scrollList('zin_pp_panel_ties', P.pad + 8, 52, P.plateW - 16, P.ties.list, 1));
  const tieEmptyGui = list(box('zin_pp_panel_tie_plate_empty', P.pad, 44, P.plateW, P.ties.emptyH - 44, 'GFX_zin_kit_well'),
    tb('zin_pp_panel_ties_empty', mx, 50, cw - 2, 24, 'zin_pp_panel_ties_empty', 'mid', 'centre'));
  SECTION.ties = names(tieHead); SECTION.tieRows = names(tieRowsGui); SECTION.tieEmpty = names(tieEmptyGui);
  const ties = group('zin_pp_panel_ties', 0, P.top, P.W, tiesH(2), list(tieHead, tieRowsGui, tieEmptyGui));
  // the ways open to us: to the window's foot, or to 8 px above the people's picture (one plate and list per picture height, since a
  // container's size is fixed; the fill sets the flag of the one in use)
  const heights = pictureHeights(pictures);
  const wayList = h => { const s = h ? `_${h}` : '', c = wayCut(h);
    return list(box(`zin_pp_panel_way_plate${s}`, P.pad, 44, P.plateW, -(4 + c), 'GFX_zin_kit_well'), scrollList(`zin_pp_panel_ways${s}`, P.pad + 8, 52, P.plateW - 16, -(12 + c), P.ways.rowH)); };
  const wayLists = [0, ...heights].map(h => { const t = wayList(h); SECTION.wayLists.set(h, names(t)); return t; });
  const ways = group('zin_pp_panel_ways', 0, P.top, P.W, -P.ways.foot, list(
    box('zin_pp_panel_way_band', P.pad - 8, 0, P.plateW + 16, 40, 'GFX_econ_band_416x40'),
    tb('zin_pp_panel_way_title', P.pad + 16, 7, P.plateW - 32, 28, 'zin_pp_panel_way_title', 'head', 'centre', 'zin_pp_panel_way_title_tt'),
    wayLists));
  // the people's picture (panel/picture_family.md, owner answer 305): in a kit well at the foot, clipped inside the well's rim; its sprite by
  // scripted localisation (zin_pp_panel_picture_s), one group per height
  const r = P.picture.rim;
  const pictureGroups = heights.map(h => {
    const t = group(`zin_pp_panel_picture_${h}`, P.pad, -(PIC_FOOT + h), P.plateW, h, list(
      box(`zin_pp_panel_picture_${h}_plate`, 0, 0, P.plateW, h, 'GFX_zin_kit_well'),
      'containerWindowType = {', `name = "zin_pp_panel_picture_${h}_clip"`, `position = { x = ${r} y = ${r} }`, `size = { width = ${P.plateW - 2 * r} height = ${h - 2 * r} }`, 'clipping = yes',
      'background = {', `name = "zin_pp_panel_picture_${h}_clip_bg"`, `spriteType = "${CLIP_SPRITE}"`, '}',
      'iconType = {', `name = "zin_pp_panel_picture_${h}_icon"`, `spriteType = "${[...pictures.values()].find(x => x.h === h).sprite}"`, `position = { x = -${r} y = -${r} }`, 'pdx_tooltip = "zin_pp_panel_picture_tt"', '}', '}'),
      'orientation = "LOWER_LEFT"');
    SECTION.pictures.set(h, names(t));
    return t;
  });
  // the age, on a band at the foot
  const age = box('zin_pp_panel_age_band', P.pad - 8, -P.age.foot, P.plateW + 16, P.age.h, 'GFX_econ_band_416x40',
    tb('zin_pp_panel_age', 24, 7, P.plateW - 32, 28, '[zin_pp_panel_age_s]', 'section', 'centre', 'zin_pp_panel_age_tt'), 'orientation = "LOWER_LEFT"');
  const window = list('containerWindowType = {', 'name = "zin_pp_panel_window"', `position = { x = ${P.x0} y = 0 }`, `size = { width = ${P.W} height = 100%% }`, 'moveable = no',
    'background = {', 'name = "zin_pp_panel_bg"', 'quadTextureSprite = "GFX_zin_kit_frame"', '}',
    // the title plate and the close button (the decisions window's own: its title face, gold)
    box('zin_pp_panel_title_plate', P.title.x, P.title.y, P.title.w, P.title.h, 'GFX_econ_title_400x40'),
    tb('zin_pp_panel_title', P.title.x + 16, P.title.y + 8, P.title.w - 32, 28, 'zin_pp_panel_title', 'head', 'centre', null, 'Y'),
    list('buttonType = {', 'name = "zin_pp_panel_close"', `position = { x = ${P.close.x} y = ${P.close.y} }`, 'quadTextureSprite = "GFX_zin_kit_close"', 'Orientation = "UPPER_RIGHT"', 'clicksound = click_close', 'pdx_tooltip = "zin_pp_panel_close_tt"', '}'),
    // the head
    box('zin_pp_panel_head_plate', P.pad, head.y, P.plateW, head.h, 'GFX_zin_kit_well'),
    box('zin_pp_panel_sigil_well', P.pad + 12, head.y + 12, head.slot, head.slot, 'GFX_zin_kit_well'),
    list('iconType = {', 'name = "zin_pp_panel_sigil"', 'spriteType = "GFX_decision_category_zin_pp_men"', `position = { x = ${P.pad + 18} y = ${head.y + 16} }`, '}'),
    tb('zin_pp_panel_name', P.pad + head.slot + 28, head.y + 12, P.plateW - head.slot - 46, 30, '[zin_pp_panel_name_s]', 'head', 'left'),
    tb('zin_pp_panel_line', P.pad + head.slot + 28, head.y + 44, P.plateW - head.slot - 46, 48, '[zin_pp_panel_line_s]', 'mid', 'left'),
    values, brings, land, ties, ways, pictureGroups, age, '}');
  // the rows of the lists (the dynamic lists' containers)
  const rowW = P.plateW - 16 - 24;
  const valueX = rowW - P.rowBarW - 56;
  const landRow = group('zin_pp_panel_land_entry', 0, 0, rowW, P.land.rowH, list(
    tb('zin_pp_panel_land_entry_name', 8, 5, valueX - 14, 26, '[This.GetName]', 'section', 'left', 'zin_pp_panel_land_row_tt', null, true),
    tb('zin_pp_panel_land_entry_value', valueX, 5, 50, 26, '[?This.zin_pp_panel_sv|0]', 'section', 'right', 'zin_pp_panel_land_row_tt', 'Y'),
    bar('zin_pp_panel_land_entry_bar', rowW - P.rowBarW - 2, 9, P.rowBarW, P.rowBarH),
    tb('zin_pp_panel_land_entry_word', valueX - 60, 6, rowW - valueX + 56, 24, '[zin_pp_panel_land_word_s]', 'mid', 'right', 'zin_pp_panel_land_row_tt'),
    box('zin_pp_panel_land_entry_rule', 0, P.land.rowH - 3, rowW, 3, 'GFX_zin_kit_rule')));
  const tieLine = top => list(
    list('iconType = {', 'name = "zin_pp_panel_tie_entry_flag"', 'quadTextureSprite = "GFX_flag_small"', `position = { x = 6 y = ${top + 7} }`, '}'),
    tb('zin_pp_panel_tie_entry_name', 40, top + 5, valueX - 46, 26, '[This.GetName]', 'section', 'left', 'zin_pp_panel_tie_row_tt', null, true),
    tb('zin_pp_panel_tie_entry_value', valueX, top + 5, 50, 26, '[?This.zin_pp_panel_tv|0]', 'section', 'right', 'zin_pp_panel_tie_row_tt', 'Y'),
    bar('zin_pp_panel_tie_entry_bar', rowW - P.rowBarW - 2, top + 10, P.rowBarW, P.rowBarH),
    box('zin_pp_panel_tie_entry_rule', 0, top + P.ties.rowH - 3, rowW, 3, 'GFX_zin_kit_rule'));
  const tieRow = list(group('zin_pp_panel_tie_entry', 0, 0, rowW, P.ties.rowH, tieLine(0)),
    group('zin_pp_panel_tie_entry_first', 0, 0, rowW, P.ties.firstH, list(
      tb('zin_pp_panel_tie_entry_group', 8, 4, rowW - 16, 22, '[zin_pp_panel_tie_group_s]', 'mid', 'left', 'zin_pp_panel_tie_tt', 'Y'),
      tieLine(P.ties.firstH - P.ties.rowH))));
  const sw = P.ways.statusW;
  const wayRow = group('zin_pp_panel_way_entry', 0, 0, rowW, P.ways.rowH, list(
    tb('zin_pp_panel_way_entry_name', 8, 4, rowW - sw - 20, 24, '[zin_pp_panel_way_name_s]', 'mid', 'left', 'zin_pp_panel_way_tt', null, true),
    tb('zin_pp_panel_way_entry_status', rowW - sw - 6, 6, sw, 22, '[zin_pp_panel_way_status_s]', 'small', 'right', 'zin_pp_panel_way_tt', null, true),
    box('zin_pp_panel_way_entry_rule', 0, P.ways.rowH - 3, rowW, 3, 'GFX_zin_kit_rule')));
  // the open button on the people's category (context decision_category)
  const open = list('containerWindowType = {', 'name = "zin_pp_panel_open_window"', 'position = { x = 340 y = 8 }', 'size = { width = 132 height = 32 }',
    'buttonType = {', 'name = "zin_pp_panel_open_button"', 'position = { x = 0 y = 0 }', 'size = { x = 132 y = 32 }', 'quadTextureSprite = "GFX_zin_kit_tablet"',
    `buttonFont = "${FONT.mid}"`, 'buttonText = "zin_pp_panel_open"', 'pdx_tooltip = "zin_pp_panel_open_tt"', 'clicksound = click_default', '}', '}');
  return `# Generated by the ZIN content builder (modules/peoples_panel.mjs, docs/plans/peoples_systems/panel_design.md). Do not edit by hand.\n# The People's Ways: the shared panel of the peoples' systems, attached to the right of the Events and Decisions window.\nguiTypes = {\n${list(window, landRow, tieRow, wayRow, open)}\n}\n`;
}

// The scripted GUIs: the panel (player context, under the decisions window) and its open button (on each people's category). Call after
// panelGui (the section names).
export function panelScriptedGui() {
  const fillX = (id, v) => blk(`${id}_fill`, `x = ${v}`);
  const gates = new Map();
  const gate = (n, t) => gates.set(n, [...(gates.get(n) ?? []), t]);
  const f = n => `has_country_flag = zin_pp_panel_${n}`, nf = n => `NOT = { has_country_flag = zin_pp_panel_${n} }`;
  for (const n of SECTION.values) gate(n, f('has_values'));
  gate('zin_pp_panel_values_plate', `${nf('has_row2')}\n${nf('has_v2')}`);
  gate('zin_pp_panel_values_plate_2', `${f('has_row2')}\n${nf('has_v2')}`);
  gate('zin_pp_panel_values_plate_3', f('has_v2'));
  gate(bringsPlate(0), bringsFlags.map(nf).join('\n')); bringsFlags.forEach((fl, e) => gate(bringsPlate(e + 1), f(fl)));
  for (const n of SECTION.land) gate(n, f('has_land_layer'));
  for (const n of [...SECTION.ties, ...SECTION.tieRows, ...SECTION.tieEmpty]) gate(n, f('has_tie_layer'));
  for (const n of SECTION.tieRows) gate(n, f('has_tie_rows'));
  for (const n of SECTION.tieEmpty) gate(n, nf('has_tie_rows'));
  for (const n of ['zin_pp_panel_v2_name', 'zin_pp_panel_v2_figure', 'zin_pp_panel_v2_bar', 'zin_pp_panel_v2_bar_well', 'zin_pp_panel_v2_bar_strip', 'zin_pp_panel_v2_bar_fill']) gate(n, f('has_v2'));
  for (let i = 1; i <= P.marks; i++) for (const n of [`zin_pp_panel_mark_${i}`, `zin_pp_panel_mark_${i}_num`, `zin_pp_panel_mark_${i}_word`]) gate(n, f(`has_mark_${i}`));
  gate('zin_pp_panel_land_empty', nf('has_land_rows'));
  gate('zin_pp_panel_land_plate', `check_variable = { zin_pp_panel_land^num > ${P.land.rows - 1} }`);
  gate('zin_pp_panel_land_plate_2', 'check_variable = { zin_pp_panel_land^num = 2 }');
  gate('zin_pp_panel_land_plate_1', 'check_variable = { zin_pp_panel_land^num < 2 }');
  gate('zin_pp_panel_tie_plate', 'check_variable = { zin_pp_panel_ties^num > 1 }');
  gate('zin_pp_panel_tie_plate_1', 'check_variable = { zin_pp_panel_ties^num = 1 }');
  // the land rows: a value and its bar, or (the men's lordships) the standing's word; read on the row's state
  for (const n of ['zin_pp_panel_land_entry_value', 'zin_pp_panel_land_entry_bar', 'zin_pp_panel_land_entry_bar_well', 'zin_pp_panel_land_entry_bar_strip', 'zin_pp_panel_land_entry_bar_fill']) gate(n, 'NOT = { check_variable = { zin_pp_panel_sw > 0 } }');
  gate('zin_pp_panel_land_entry_word', 'check_variable = { zin_pp_panel_sw > 0 }');
  // the ways' plate and list for the people's picture height (or to the foot), and the picture of that height
  for (const [h, ns] of SECTION.wayLists) for (const n of ns) gate(n, h ? f(`pic_${h}`) : nf('has_picture'));
  for (const [h, ns] of SECTION.pictures) for (const n of ns) gate(n, f(`pic_${h}`));
  return `# Generated by the ZIN content builder (modules/peoples_panel.mjs). Do not edit by hand.\nscripted_gui = {\n${list(
    blk('zin_pp_panel', list('context_type = player_context', 'window_name = "zin_pp_panel_window"', 'parent_window_token = decision_tab', 'dirty = zin_pp_panel_tick',
      blk('visible', 'has_country_flag = zin_pp_panel_open'),
      blk('effects', blk('zin_pp_panel_close_click', 'clr_country_flag = zin_pp_panel_open\nadd_to_variable = { zin_pp_panel_tick = 1 }')),
      blk('triggers', list([...gates].map(([n, ts]) => blk(`${n}_visible`, ts.join('\n'))))),   // list(): blk would join an array with commas
      blk('properties', list(
        blk('zin_pp_panel_sigil', 'image = "[zin_pp_panel_sigil_s]"'),
        [...SECTION.pictures.keys()].map(h => blk(`zin_pp_panel_picture_${h}_icon`, 'image = "[zin_pp_panel_picture_s]"')),
        ['brings', 'land', 'ties', 'ways'].map(s => blk(`zin_pp_panel_${s}`, `y = zin_pp_panel_y_${s}`)), blk('zin_pp_panel_brings_2', 'y = zin_pp_panel_y_b2'),
        fillX('zin_pp_panel_v1_meter', 'zin_pp_panel_v1_fill'), fillX('zin_pp_panel_v2_bar', 'zin_pp_panel_v2_fill'),
        Array.from({ length: P.marks }, (_, i) => list(blk(`zin_pp_panel_mark_${i + 1}`, `x = zin_pp_panel_mark_${i + 1}_x`), blk(`zin_pp_panel_mark_${i + 1}_num`, `x = zin_pp_panel_mark_${i + 1}_nx`), blk(`zin_pp_panel_mark_${i + 1}_word`, `x = zin_pp_panel_mark_${i + 1}_tx\ny = zin_pp_panel_mark_${i + 1}_ty`))),
        fillX('zin_pp_panel_land_entry_bar', 'zin_pp_panel_sv_fill'), fillX('zin_pp_panel_tie_entry_bar', 'zin_pp_panel_tv_fill'),
        blk('zin_pp_panel_tie_entry_flag', 'image = "[This.GetFlag]"'))),
      blk('dynamic_lists', list(
        blk('zin_pp_panel_land_grid', 'array = zin_pp_panel_land\nchange_scope = yes\nentry_container = "zin_pp_panel_land_entry"'),
        blk('zin_pp_panel_ties_grid', 'array = zin_pp_panel_ties\nchange_scope = yes\ncountry_scope_entry_container = "[zin_pp_panel_tie_container_s]"'),
        // the ways: an array of the people's way numbers (1 to n in its category's order); the row reads its number as v
        [...SECTION.wayLists.keys()].map(h => blk(`zin_pp_panel_ways${h ? `_${h}` : ''}_grid`, 'array = zin_pp_panel_ways\nvalue = v\nchange_scope = no\nentry_container = "zin_pp_panel_way_entry"')))),
      blk('ai_enabled', 'always = no'))),
    blk('zin_pp_panel_open', list('context_type = decision_category', 'window_name = "zin_pp_panel_open_window"',
      blk('effects', blk('zin_pp_panel_open_button_click', list('if = {', 'limit = { has_country_flag = zin_pp_panel_open }', 'clr_country_flag = zin_pp_panel_open', '}',
        'else = {', 'set_country_flag = zin_pp_panel_open', 'zin_pp_panel_fill = yes', '}', 'add_to_variable = { zin_pp_panel_tick = 1 }'))),
      blk('ai_enabled', 'always = no'))))}\n}\n`;
}

// The fill: the uniform variables of the realm's people. Scope: the realm (ROOT, the player). folk(p) the folk test.
export function panelFill(peoples, folk, pictures = new Map()) {
  const mi = inner(P.cw), ri = inner(P.rowBarW);
  const scaled = (src, dst, w, max = 100) => list(`set_variable = { ${dst} = ${src} }`, `multiply_variable = { ${dst} = ${+(w / max).toFixed(4)} }`, `clamp_variable = { var = ${dst} min = 0 max = ${w} }`);
  const perPeople = peoples.map((p, i) => {
    const v1 = p.values[0], v2 = p.values[1], sv = p.stateValues[0];
    const marks = marksOf(p);
    const body = [];
    if (v1) body.push('set_country_flag = zin_pp_panel_has_values', `set_variable = { zin_pp_panel_v1 = ${v1.var} }`, scaled('zin_pp_panel_v1', 'zin_pp_panel_v1_fill', mi, maxOf(v1)));
    // a second value only where it means something for this realm (a value some realms never start, such as the Brand, shows when above 0)
    if (v2) body.push(`set_variable = { zin_pp_panel_v2 = ${v2.var} }`, scaled('zin_pp_panel_v2', 'zin_pp_panel_v2_fill', mi, maxOf(v2)),
      v2.startIf ? `if = { limit = { check_variable = { ${v2.var} > 0 } } set_country_flag = zin_pp_panel_has_v2 }` : 'set_country_flag = zin_pp_panel_has_v2');
    // the marks: their places on the meter (the people's own scale), each word under its mark, each figure in its own narrow box
    marks.forEach(([at, , , row, x, tx, nx], j) => body.push(`set_variable = { zin_pp_panel_mark_${j + 1} = ${at} }`, `set_variable = { zin_pp_panel_mark_${j + 1}_x = ${x} }`,
      `set_variable = { zin_pp_panel_mark_${j + 1}_tx = ${tx} }`, `set_variable = { zin_pp_panel_mark_${j + 1}_nx = ${nx} }`, `set_variable = { zin_pp_panel_mark_${j + 1}_ty = ${P.wordY[row]} }`,
      `set_country_flag = zin_pp_panel_has_mark_${j + 1}`));
    if (marks.some(m => m[3] === 1)) body.push('set_country_flag = zin_pp_panel_has_row2');
    // the next mark above the value (0 when every mark is passed)
    if (marks.length) body.push('set_variable = { zin_pp_panel_next = 0 }', ...[...marks].map((m, j) => [m, j]).reverse().map(([m, j]) => `if = { limit = { check_variable = { ${v1.var} < ${m[0]} } } set_variable = { zin_pp_panel_next = ${j + 1} } }`));
    if (p.key === 'men') {
      // the lordships, from their state flags: each one's standing in a word (zin_pp_panel_sw, LAND_WORDS); no number of their own
      body.push('set_country_flag = zin_pp_panel_has_land_layer', 'every_owned_state = {', 'limit = { has_state_flag = zin_pp_men_lordship }',
        `if = { limit = { check_variable = { ROOT.zin_pp_panel_land^num < ${P.maxLand} } } ROOT = { add_to_array = { zin_pp_panel_land = PREV } } }`,
        'set_variable = { zin_pp_panel_sv = 0 }', 'set_variable = { zin_pp_panel_sw = 1 }',
        'if = { limit = { has_state_flag = zin_pp_raided } set_variable = { zin_pp_panel_sw = 3 } }',
        'if = { limit = { NOT = { is_controlled_by = ROOT } } set_variable = { zin_pp_panel_sw = 2 } }', '}');
    } else if (sv) {
      body.push('set_country_flag = zin_pp_panel_has_land_layer',
        'every_owned_state = {', `limit = { check_variable = { ${sv.var} > 0 } }`, 'PREV = { add_to_array = { zin_pp_panel_raw = PREV } }', `set_variable = { zin_pp_panel_sv = ${sv.var} }`, 'set_variable = { zin_pp_panel_sw = 0 }', '}',
        'every_owned_state = {', 'every_neighbor_state = {', `limit = { check_variable = { ${sv.var} > 0 } NOT = { is_in_array = { ROOT.zin_pp_panel_raw = THIS } } }`, 'ROOT = { add_to_array = { zin_pp_panel_raw = PREV } }', `set_variable = { zin_pp_panel_sv = ${sv.var} }`, 'set_variable = { zin_pp_panel_sw = 0 }', '}', '}',
        // what it brings: how many of our own lands it runs in
        'set_variable = { zin_pp_panel_bn = 0 }', 'set_variable = { zin_pp_panel_bo = num_owned_states }',
        'every_owned_state = {', `limit = { check_variable = { ${sv.var} > 0 } }`, 'ROOT = { add_to_variable = { zin_pp_panel_bn = 1 } }', '}');
    }
    if (p.ties.length) body.push('set_country_flag = zin_pp_panel_has_tie_layer');
    p.ties.forEach((t, j) => body.push(
      // realms bound to us by the tie (we hold it)
      'every_country = {', `limit = { has_variable = ${t.var}_by var:${t.var}_by = { tag = ROOT } }`, 'ROOT = { add_to_array = { zin_pp_panel_ties_a = PREV } }',
      `set_variable = { zin_pp_panel_tv = ${t.var} }`, `set_variable = { zin_pp_panel_tk = ${j + 1} }`, 'clr_country_flag = zin_pp_panel_we_owe', '}',
      // the realm that holds the tie on us
      'if = {', `limit = { has_variable = ${t.var}_by }`, `var:${t.var}_by = {`, 'if = {', 'limit = { NOT = { is_in_array = { ROOT.zin_pp_panel_ties_b = THIS } } }', 'ROOT = { add_to_array = { zin_pp_panel_ties_b = PREV } }',
      `set_variable = { zin_pp_panel_tv = ROOT.${t.var} }`, `set_variable = { zin_pp_panel_tk = ${j + 1} }`, 'set_country_flag = zin_pp_panel_we_owe', '}', '}', '}'));
    // what it brings: its plate's lines, and the second line's place
    const b = bringsSize(p);
    body.push(`set_variable = { zin_pp_panel_bh = ${b.h} }`, `set_variable = { zin_pp_panel_y_b2 = ${b.y2} }`);
    if (b.n1 + b.n2 > 2) body.push(`set_country_flag = zin_pp_panel_brings_${b.n1 + b.n2}`);
    // the people's picture at the foot, and the ways cut short above it
    const pic = pictures.get(p.key);
    if (pic) body.push('set_country_flag = zin_pp_panel_has_picture', `set_country_flag = zin_pp_panel_pic_${pic.h}`);
    // the ways open to us: each of the people's own decisions and missions that this realm can see (the Fifth Age's verbs listed early),
    // those it can take now first
    const ways = waysOf(p);
    for (const { d, j, listIf } of ways) { const r = readyIf(d); if (r !== null) body.push(`if = {\nlimit = {\n${[listIf, r].filter(Boolean).join('\n')}\n}\nadd_to_array = { zin_pp_panel_ways = ${j} }\n}`); }
    for (const { j, listIf } of ways) body.push(`if = {\nlimit = {\n${[listIf, `NOT = { is_in_array = { zin_pp_panel_ways = ${j} } }`].filter(Boolean).join('\n')}\n}\nadd_to_array = { zin_pp_panel_ways = ${j} }\n}`);
    return `${i ? 'else_if' : 'if'} = {\nlimit = { ${folk(p)} }\n${list(body)}\n}`;
  });
  const flags = [...bringsFlags, 'has_picture', ...pictureHeights(pictures).map(h => `pic_${h}`), 'has_values', 'has_row2', 'has_v2', 'has_land_layer', 'has_land_rows', 'has_tie_layer', 'has_tie_rows', ...Array.from({ length: P.marks }, (_, i) => `has_mark_${i + 1}`)];
  return list('# Fills the People\'s Ways for the realm\'s people (modules/peoples_panel.mjs). Scope: the realm.',
    'for_each_scope_loop = { array = zin_pp_panel_ties clr_country_flag = zin_pp_panel_tie_first }',
    ['raw', 'land', 'ties', 'ties_a', 'ties_b', 'ways'].map(a => `clear_array = zin_pp_panel_${a}`),
    flags.map(f => `clr_country_flag = zin_pp_panel_${f}`),
    'set_variable = { zin_pp_panel_v1 = 0 }', 'set_variable = { zin_pp_panel_v2 = 0 }',
    perPeople,
    // the land, highest first (a selection over the gathered states, at most maxLand rows)
    'while_loop_effect = {', `limit = { check_variable = { zin_pp_panel_raw^num > 0 } check_variable = { zin_pp_panel_land^num < ${P.maxLand} } }`,
    'set_temp_variable = { zin_t_best = -1 }',
    'for_each_scope_loop = {', 'array = zin_pp_panel_raw', 'if = {', 'limit = { check_variable = { zin_pp_panel_sv > zin_t_best } }', 'set_temp_variable = { zin_t_best = zin_pp_panel_sv }', 'set_temp_variable = { zin_t_pick = THIS }', '}', '}',
    'add_to_array = { zin_pp_panel_land = zin_t_pick }', 'remove_from_array = { zin_pp_panel_raw = zin_t_pick }', '}',
    'clear_array = zin_pp_panel_raw',
    'for_each_scope_loop = {', 'array = zin_pp_panel_land', scaled('zin_pp_panel_sv', 'zin_pp_panel_sv_fill', ri), '}',
    // what it brings, for a people of ties: how many realms each way
    'set_variable = { zin_pp_panel_ta = zin_pp_panel_ties_a^num }', 'set_variable = { zin_pp_panel_tb = zin_pp_panel_ties_b^num }',
    // the two groups in one list: the realms bound to us, then the realms we are bound to; the first of each carries the group's heading
    ['a', 'b'].map(g => list(`if = { limit = { check_variable = { zin_pp_panel_ties_${g}^num > 0 } } var:zin_pp_panel_ties_${g}^0 = { set_country_flag = zin_pp_panel_tie_first } }`,
      'for_each_scope_loop = {', `array = zin_pp_panel_ties_${g}`, 'ROOT = { add_to_array = { zin_pp_panel_ties = PREV } }', '}', `clear_array = zin_pp_panel_ties_${g}`)),
    'for_each_scope_loop = {', 'array = zin_pp_panel_ties', scaled('zin_pp_panel_tv', 'zin_pp_panel_tv_fill', ri), '}',
    `if = { limit = { check_variable = { zin_pp_panel_land^num > 0 } } set_country_flag = zin_pp_panel_has_land_rows }`,
    `if = { limit = { check_variable = { zin_pp_panel_ties^num > 0 } } set_country_flag = zin_pp_panel_has_tie_rows }`,
    // the sections' places: each moves up when a section above it is left out or short
    `set_variable = { zin_pp_panel_y_brings = ${P.top} }`,
    `if = { limit = { has_country_flag = zin_pp_panel_has_values } add_to_variable = { zin_pp_panel_y_brings = ${P.values.h[0] + P.gap} }`,
    `if = { limit = { has_country_flag = zin_pp_panel_has_v2 } add_to_variable = { zin_pp_panel_y_brings = ${P.values.h[2] - P.values.h[0]} } }`,
    `else_if = { limit = { has_country_flag = zin_pp_panel_has_row2 } add_to_variable = { zin_pp_panel_y_brings = ${P.values.h[1] - P.values.h[0]} } }`, '}',
    `set_variable = { zin_pp_panel_y_land = zin_pp_panel_y_brings }`, 'add_to_variable = { zin_pp_panel_y_land = zin_pp_panel_bh }', `add_to_variable = { zin_pp_panel_y_land = ${P.gap} }`,
    'set_variable = { zin_pp_panel_y_ties = zin_pp_panel_y_land }',
    // the land: its band and one to three rows in view
    'if = {', 'limit = { has_country_flag = zin_pp_panel_has_land_layer }', 'set_temp_variable = { zin_t_n = zin_pp_panel_land^num }', `clamp_temp_variable = { var = zin_t_n min = 1 max = ${P.land.rows} }`,
    `multiply_temp_variable = { zin_t_n = ${P.land.rowH} }`, 'add_to_variable = { zin_pp_panel_y_ties = zin_t_n }', `add_to_variable = { zin_pp_panel_y_ties = ${60 + P.gap} }`, '}',
    'set_variable = { zin_pp_panel_y_ways = zin_pp_panel_y_ties }',
    `if = { limit = { check_variable = { zin_pp_panel_ties^num > 1 } } add_to_variable = { zin_pp_panel_y_ways = ${tiesH(2) + P.gap} } }`,
    `else_if = { limit = { has_country_flag = zin_pp_panel_has_tie_rows } add_to_variable = { zin_pp_panel_y_ways = ${tiesH(1) + P.gap} } }`,
    `else_if = { limit = { has_country_flag = zin_pp_panel_has_tie_layer } add_to_variable = { zin_pp_panel_y_ways = ${P.ties.emptyH + P.gap} } }`);
}

// Scripted localisation: each people's names, lines, tier words, what it brings and its ways (defined_text over the realm's folk flag).
export function panelLocalisation(peoples, folk, loc, pictures = new Map()) {
  // a defined_text from [trigger, key, text] cases (a null text: the key exists already) with a fallback
  const dt = (name, cases, fallback) => blk('defined_text', list(`name = ${name}`,
    cases.map(([trig, key, text]) => { if (text !== null && text !== undefined) loc.set(key, text); return blk('text', `${trig ? `trigger = {\n${trig}\n}\n` : ''}localization_key = ${key}`); }),
    fallback === null ? '' : (() => { loc.set(`${name}_none`, fallback); return `text = { localization_key = ${name}_none }`; })()));
  const each = (fn, fallback, name) => dt(name, peoples.flatMap(p => { const t = fn(p); return t === null ? [] : [[folk(p), `${name}_${p.key}`, t]]; }), fallback);
  const tieKinds = blk('defined_text', list('name = zin_pp_panel_tie_kind_s', peoples.flatMap(p => p.ties.flatMap((t, j) => {
    const name = t.name ?? t.id;
    const pre = p.ties.length > 1 ? `${name}: ` : '';
    loc.set(`zin_pp_panel_tie_kind_${p.key}_${j + 1}_ours`, pre ? `${pre}owed to us` : 'Owed to us'); loc.set(`zin_pp_panel_tie_kind_${p.key}_${j + 1}_theirs`, pre ? `${pre}we owe them` : 'We owe them');
    return [blk('text', `trigger = {\nROOT = { ${folk(p)} }\ncheck_variable = { zin_pp_panel_tk = ${j + 1} }\nNOT = { has_country_flag = zin_pp_panel_we_owe }\n}\nlocalization_key = zin_pp_panel_tie_kind_${p.key}_${j + 1}_ours`),
      blk('text', `trigger = {\nROOT = { ${folk(p)} }\ncheck_variable = { zin_pp_panel_tk = ${j + 1} }\nhas_country_flag = zin_pp_panel_we_owe\n}\nlocalization_key = zin_pp_panel_tie_kind_${p.key}_${j + 1}_theirs`)];
  })), 'text = { localization_key = zin_pp_panel_tie_kind_none }'));
  loc.set('zin_pp_panel_tie_kind_none', 'A tie of our people');
  // the tier words: zin_pp_panel_mark_<people>_<n> (the people's data, peoples/panel_marks.mjs)
  const words = Array.from({ length: P.marks }, (_, i) => dt(`zin_pp_panel_mark_${i + 1}_word_s`, peoples.flatMap(p => {
    const m = (PANEL_MARKS[p.key] ?? [])[i]; return m ? [[folk(p), `zin_pp_panel_mark_${p.key}_${i + 1}`, m[1]]] : [];
  }), 'A mark'));
  const landWords = dt('zin_pp_panel_land_word_s', LAND_WORDS.slice(1).map(([n, w]) => [`check_variable = { zin_pp_panel_sw = ${n} }`, `zin_pp_panel_land_word_${n}`, w]), LAND_WORDS[0][1]);
  // what it brings: two lines per people
  const brings = n => dt(`zin_pp_panel_brings_${n}_s`, peoples.flatMap(p => bringsLines(p)[n === 1 ? 'one' : 'two'].map(([cond, text], k) =>
    [cond ? `${folk(p)}\n${cond}` : folk(p), `zin_pp_panel_brings_${n}_${p.key}${k ? `_${k}` : ''}`, text])), 'Our people keeps its own ways.');
  // the ways: each row's name (the decision's own title), its status words, and its tooltip, by the people and the row's number v
  const at = (p, j) => `${folk(p)}\ncheck_variable = { v = ${j} }`;
  const wayName = dt('zin_pp_panel_way_name_s', peoples.flatMap(p => waysOf(p).map(({ d, j }) => [at(p, j), d.id, null])), 'A way of our people');
  const wayStatusDt = dt('zin_pp_panel_way_status_s', peoples.flatMap(p => waysOf(p).flatMap(({ d, j }) => wayStatus(p, d).map(([trig, key, text]) => [`${at(p, j)}\n${trig}`, key, text]))), 'Not now');
  const wayTip = dt('zin_pp_panel_way_tip_s', peoples.flatMap(p => waysOf(p).map(({ d, j }) => [at(p, j), d.desc && !/\[/.test(d.desc) ? `${d.id}_desc` : d.id, null])), 'A way of our people');
  return `# Generated by the ZIN content builder (modules/peoples_panel.mjs). Do not edit by hand.\n${list(
    each(p => `GFX_decision_category_zin_pp_${p.key}`, 'GFX_decision_category_zin_pp_men', 'zin_pp_panel_sigil_s'),
    each(p => pictures.get(p.key)?.sprite ?? null, CLIP_SPRITE, 'zin_pp_panel_picture_s'),
    each(p => (pictures.has(p.key) ? p.cat.title : null), 'The People\'s Ways', 'zin_pp_panel_picture_name_s'),
    each(p => p.cat.title, 'The People\'s Ways', 'zin_pp_panel_name_s'),
    each(p => headLine(p), 'The ways of our people.', 'zin_pp_panel_line_s'),
    each(p => p.values[0]?.name ?? null, 'Our people\'s value', 'zin_pp_panel_v1_name_s'),
    each(p => p.values[0]?.desc ?? null, 'The first value of our people\'s ways.', 'zin_pp_panel_v1_desc_s'),
    each(p => p.values[1]?.name ?? null, 'A second value', 'zin_pp_panel_v2_name_s'),
    each(p => p.values[1]?.desc ?? null, 'The second value of our people\'s ways.', 'zin_pp_panel_v2_desc_s'),
    each(p => (p.key === 'men' ? 'The Lordships' : p.stateValues[0]?.name ?? null), 'The Land', 'zin_pp_panel_land_name_s'),
    each(p => (p.ties.length ? tieTitle(p) : null), 'Ties', 'zin_pp_panel_tie_name_s'),
    tieKinds, words, landWords, brings(1), brings(2), wayName, wayStatusDt, wayTip,
    dt('zin_pp_panel_tie_group_s', [['has_country_flag = zin_pp_panel_we_owe', 'zin_pp_panel_tie_group_theirs', 'We owe']], 'Owed to us'),
    dt('zin_pp_panel_tie_container_s', [['has_country_flag = zin_pp_panel_tie_first', 'zin_pp_panel_tie_container_first', 'zin_pp_panel_tie_entry_first']], 'zin_pp_panel_tie_entry'),
    dt('zin_pp_panel_age_s', [['has_global_flag = zin_pp_fifth_age', 'zin_pp_panel_age_fifth', 'The Fifth Age'], ['has_global_flag = zin_war_of_last_crowns', 'zin_pp_panel_age_crowns', 'The War of the Last Crowns']], 'The Seeming Peace'))}\n`;
}

// The fixed text of the panel. Call after panelGui (the text keys).
export function panelText(loc) {
  for (const [k, v] of TEXTS) loc.set(k, v);
  loc.set('zin_pp_panel_title', 'The People\'s Ways');
  loc.set('zin_pp_panel_close_tt', 'Close the People\'s Ways.');
  loc.set('zin_pp_panel_open', 'Our Ways');
  loc.set('zin_pp_panel_open_tt', 'Open the People\'s Ways: what our people want, what it brings us, where its hold on the land runs, who is bound to us, and the ways open to us.');
  loc.set('zin_pp_panel_v1_tt', '[zin_pp_panel_v1_desc_s]\nThe marks under the meter are the thresholds where it changes what our realm can do.');
  loc.set('zin_pp_panel_v2_tt', '[zin_pp_panel_v2_desc_s]');
  loc.set('zin_pp_panel_brings_title', 'What it brings');
  loc.set('zin_pp_panel_brings_tt', 'What our people\'s ways give the realm now, and what the next mark of its value changes.');
  loc.set('zin_pp_panel_land_tt', 'Our people\'s hold on the land: our own lands and our neighbours\', highest first.');
  loc.set('zin_pp_panel_land_row_tt', '[This.GetName]: [?This.zin_pp_panel_sv|0] of 100.');
  loc.set('zin_pp_panel_land_empty', 'Our people holds no land of its own kind yet.');
  loc.set('zin_pp_panel_tie_tt', 'The realms bound to us by our people\'s ties, and the realms we are bound to.');
  loc.set('zin_pp_panel_tie_row_tt', '[This.GetName]: [zin_pp_panel_tie_kind_s], [?This.zin_pp_panel_tv|0] of 100.');
  loc.set('zin_pp_panel_ties_empty', 'No realm is bound to us, and we are bound to none.');
  loc.set('zin_pp_panel_way_title', 'Ways Open to Us');
  loc.set('zin_pp_panel_way_title_tt', 'Our people\'s own decisions and missions, and whether each can be taken now or what it waits on. They are taken in our people\'s category of the decisions.');
  loc.set('zin_pp_panel_way_tt', '[zin_pp_panel_way_tip_s]');
  loc.set('zin_pp_panel_picture_tt', '[zin_pp_panel_picture_name_s]: our people at its ways.');
  loc.set('zin_pp_panel_age_tt','The age the world is in: our people\'s ways open new verbs as the ages turn.');
}
