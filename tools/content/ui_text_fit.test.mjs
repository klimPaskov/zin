// Text boxes of the economy windows that a real game capture showed cut or wrapped (capture b2, 23 November 2026, 1600 x 900, text size 1):
// Carriage's "In ar..." head and "Bows and Crossb..." row name, the foot cards whose icons covered the label ("Great Ritual" for "Great Rituals"),
// and Commerce's oil column, whose "C:" and "M:" marks wrapped one letter to a line in a box 14 px wide. Each box is measured in the face it draws
// with (gfx/fonts, the same glyph tables the engine reads) and keeps 2 px of slack, since the engine cuts a text its box holds exactly
// (memory: engine text zero slack). Interface round 3, lane C.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { GAME, ZIN } from './lib/paths.mjs';
import { loadFontFile } from './lib/fontmetrics.mjs';
import { militaryOverrides, loadMilitaryUi, loadCourtWindows } from './modules/ui_military.mjs';
import { loadChancery } from './modules/ui_chancery.mjs';
import { loadEconomyWindows } from './modules/ui_layout.mjs';

const LOGISTICS = 'interface/countrylogisticsview.gui', TRADE = 'interface/countrytradeview.gui';
const have = existsSync(`${GAME}/${LOGISTICS}`) && existsSync(`${GAME}/${TRADE}`);
const SLACK = 2;

const files = () => militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), loadEconomyWindows()).files;
// the element named `name` (its own block), nth occurrence
const element = (text, name, nth = 0) => {
  const hits = [...text.matchAll(new RegExp(`\\n[\\t ]*name\\s*=\\s*"${name}"`, 'g'))];
  assert.ok(hits.length > nth, `${name} #${nth} exists`);
  const open = text.lastIndexOf('{', hits[nth].index);
  let d = 0, i = open;
  for (; i < text.length; i++) { if (text[i] === '{') d++; else if (text[i] === '}' && --d === 0) break; }
  return text.slice(open, i + 1);
};
const num = (block, re) => { const m = re.exec(block); assert.ok(m, `${re} in ${block.slice(0, 80)}`); return Number(m[1]); };
const box = block => ({ x: num(block, /position\s*=\s*\{\s*x\s*=\s*(-?\d+)/), maxWidth: /maxWidth\s*=\s*(\d+)/.test(block) ? num(block, /maxWidth\s*=\s*(\d+)/) : null, font: /font\s*=\s*"([^"]+)"/.exec(block)?.[1] });

// every localisation text the economy windows' own data carries, by key
const strings = new Map();
const collect = o => { if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (typeof v === 'string' && /^[A-Z][A-Z0-9_]+$/.test(k)) strings.set(k, v); else collect(v); } };
for (const f of ['data/ui/economy_windows.json', 'data/economy_text_ui.json', 'data/text/core.military.json']) collect(JSON.parse(readFileSync(new URL(`./${f}`, import.meta.url), 'utf8')));
const fonts = new Map();
const width = async (face, text) => { if (!fonts.has(face)) fonts.set(face, await loadFontFile(`${ZIN}/gfx/fonts/${face}.fnt`)); return fonts.get(face).width(text); };

test('Carriage: the column heads fit their boxes on one line', { skip: !have }, async () => {
  const text = files().get(LOGISTICS);
  for (const [name, key] of [['econ_carriage_made_head', 'ECON_CARRIAGE_MADE_HEAD'], ['econ_carriage_needed_head', 'ECON_CARRIAGE_NEEDED_HEAD'],
    ['econ_carriage_balance_head', 'ECON_CARRIAGE_BALANCE_HEAD'], ['econ_carriage_stock_head', 'ECON_CARRIAGE_STOCK_HEAD']]) {
    const b = box(element(text, name)), s = strings.get(key);
    assert.ok(s, key);
    const w = await width(b.font, s);
    assert.ok(w + SLACK <= b.maxWidth, `${key} "${s}" is ${w} px in ${b.font}, its box ${b.maxWidth}`);
  }
  // the heads stand in one run: each ends before the next begins (right-aligned boxes, texts at their measured widths)
  const heads = await Promise.all(['made', 'needed', 'balance', 'stock'].map(async n => {
    const b = box(element(text, `econ_carriage_${n}_head`)), w = await width(b.font, strings.get(`ECON_CARRIAGE_${n.toUpperCase()}_HEAD`));
    return { n, start: b.x + b.maxWidth - w, end: b.x + b.maxWidth };
  }));
  for (let i = 1; i < heads.length; i++) assert.ok(heads[i].start >= heads[i - 1].end + 4, `${heads[i].n} starts at ${heads[i].start}, ${heads[i - 1].n} ends at ${heads[i - 1].end}`);
});

test('Carriage: the longest gear name fits a row and every foot card\'s label ends before its icon', { skip: !have }, async () => {
  const text = files().get(LOGISTICS);
  for (const entry of ['logistics_overview_land_equipment_entry', 'logistics_overview_naval_equipment_entry', 'logistics_overview_air_equipment_entry']) {
    const e = element(text, entry), name = box(element(e, 'equipment_type')), made = box(element(e, 'produced'));
    const w = await width(name.font, 'Bows and Crossbows');   // the longest gear archetype name (zin_bows_equipment, 143 px)
    assert.ok(w + SLACK <= name.maxWidth, `${entry}: "Bows and Crossbows" is ${w} px, the name box ${name.maxWidth}`);
    // the name box ends where the made figures' box begins (the layout lint reads overlapping boxes as faults), and that box holds "12.3K" with slack
    assert.ok(name.x + name.maxWidth <= made.x, `${entry}: the name box ends at ${name.x + name.maxWidth}, the made figures' box starts at ${made.x}`);
    const fig = await width(made.font, '12.3K');
    assert.ok(fig + SLACK <= made.maxWidth, `${entry}: "12.3K" is ${fig} px, the made figures' box ${made.maxWidth}`);
  }
  for (const [card, label, icon, key] of [['military_factories', 'military_factories_label', 'military_factory_icon', 'LOGISTICS_MILITARY_FACTORIES_LABEL'],
    ['naval_factories', 'naval_factories_label', 'naval_factory_icon', 'LOGISTICS_NAVAL_FACTORIES_LABEL'], ['nuke', 'nuke_label', 'nuke_icon', 'NUCLEAR_BOMB']]) {
    const c = element(text, card), l = box(element(c, label)), i = box(element(c, icon)), s = strings.get(key);
    assert.ok(s, key);
    const w = await width(l.font, s);
    assert.ok(w + SLACK <= l.maxWidth, `${key} "${s}" is ${w} px, its box ${l.maxWidth}`);
    assert.ok(l.x + w + SLACK <= i.x, `${card}: the label "${s}" ends at ${l.x + w}, its icon starts at ${i.x}`);
  }
});

test('Commerce: the oil column\'s "C:" and "M:" marks fit their box, left of the figures', { skip: !have }, async () => {
  const text = files().get(TRADE);
  const entry = element(text, 'resources_info_entry'), mark = box(element(entry, 'neededType')), value = box(element(entry, 'needed'));
  // OIL_NEED_TEXT in the base game: "C:" and "M:" on two lines
  for (const line of ['C:', 'M:']) {
    const w = await width(mark.font, line);
    assert.ok(w + SLACK <= mark.maxWidth, `"${line}" is ${w} px in ${mark.font}, the box ${mark.maxWidth}`);
  }
  assert.ok(mark.x + mark.maxWidth + SLACK <= value.x, `the marks end at ${mark.x + mark.maxWidth}, the figures' box starts at ${value.x}`);
  assert.equal(mark.font, value.font, 'marks and figures share a face, so their lines align');
});

// Host Rolls: the Train and Edit tablets are wide enough for their words between their ornaments (capture b2 d63: "Train" on a 54 px lit tablet, whose
// 27 px ornaments leave 0 px of field, and "Edit" on a 42 px small one, 14 px ornaments, 14 px of field, drew over the swirls). They stand one over the other
// in a column of one width to the right of the name box, inside the 314 x 72 row, and the name box ends before them.
test('Host Rolls: the Train and Edit tablets hold their words between the ornaments, in one column clear of the name', { skip: !existsSync(`${GAME}/interface/countrydeploymentview.gui`) }, async () => {
  const { locStrings } = await import('./lib/gui_lint.mjs');
  const loc = locStrings({ roots: [ZIN, GAME] }), kit = readFileSync(`${ZIN}/interface/zin_kit.gfx`, 'utf8');   // "Train" and "Edit" are the base game's words
  const border = sprite => { const at = kit.indexOf(`name = "${sprite}"`); assert.ok(at >= 0, sprite); return num(kit.slice(at, at + 400), /borderSize\s*=\s*\{\s*x\s*=\s*(\d+)/); };
  const text = files().get('interface/countrydeploymentview.gui');
  const entry = element(text, 'named_division_template_entry');
  const pair = (b, key, a, c) => { const m = new RegExp(`${key}\\s*=\\s*\\{\\s*${a}\\s*=\\s*(-?\\d+)\\s*${c}\\s*=\\s*(-?\\d+)`).exec(b); assert.ok(m, `${key} in ${b.slice(0, 60)}`); return [Number(m[1]), Number(m[2])]; };
  const rowW = 314, rowH = 72;
  const train = element(entry, 'add_template_button'), edit = element(entry, 'edit_button'), name = element(entry, 'name');
  const tablets = [];
  for (const [b, key, ornament] of [[train, 'DEPLOYMENT_ADD_TEMPLATE', 'GFX_zin_kit_tablet_lit'], [edit, 'EDIT', 'GFX_zin_kit_tablet_small']]) {
    const [x, y] = pair(b, 'position', 'x', 'y'), [w, h] = pair(b, 'size', 'x', 'y'), word = loc.get(key);
    assert.ok(word, key);
    const wpx = await width('hoi_16mbs', word), field = w - 2 * border(ornament);
    assert.ok(wpx + SLACK <= field, `${key} "${word}" is ${wpx} px, the field between the ornaments ${field} px (${w} wide, ornaments ${border(ornament)})`);
    assert.ok(x >= 0 && y >= 0 && x + w <= rowW && y + h <= rowH, `${key}'s tablet stands inside the ${rowW} x ${rowH} row`);
    tablets.push({ x, y, w, h });
  }
  assert.equal(tablets[0].x, tablets[1].x, 'the two tablets stand in one column');
  assert.equal(tablets[0].w, tablets[1].w, 'and have one width');
  assert.ok(tablets[0].y + tablets[0].h < tablets[1].y, 'Train over Edit, with a gap');
  const [nx] = pair(name, 'position', 'x', 'y'), nw = num(name, /maxWidth\s*=\s*(\d+)/);
  assert.ok(nx + nw < tablets[0].x, `the name box ends at ${nx + nw}, the tablets begin at ${tablets[0].x}`);
});

// Works: the empty list's notice stays inside the rows' own width. The list's content runs from its left margin to its width less the scrollbar's
// margin; the notice, 360 px in a 368 px box from x 16, ran 4 px past it, so when the rows filled the list its last letters ("e.") stood out beside
// the first row (capture b2 d66). It is two lines now, each inside, and the picture under them.
test('Works: the empty list\'s notice is two centred lines inside the rows\' width, the picture under them', { skip: !existsSync(`${GAME}/interface/countryconstructionsview.gui`) }, async () => {
  const text = files().get('interface/countryconstructionsview.gui'), list = element(text, 'production_lines');
  const m = /margin\s*=\s*\{\s*top\s*=\s*\d+\s*left\s*=\s*(\d+)\s*bottom\s*=\s*\d+\s*right\s*=\s*(\d+)/.exec(list), [lw] = [num(list, /size\s*=\s*\{\s*width\s*=\s*(\d+)/)];
  const from = Number(m[1]), to = lw - Number(m[2]);
  const note = element(list, 'econ_works_lines_empty'), pic = element(list, 'econ_works_lines_empty_picture');
  const x = num(note, /position\s*=\s*\{\s*x\s*=\s*(-?\d+)/), y = num(note, /position\s*=\s*\{\s*x\s*=\s*-?\d+\s*y\s*=\s*(-?\d+)/), w = num(note, /maxWidth\s*=\s*(\d+)/), h = num(note, /maxHeight\s*=\s*(\d+)/);
  assert.ok(x >= from && x + w <= to, `the notice ${x}..${x + w} inside the rows ${from}..${to}`);
  const loc = loadEconomyWindows().loc.ECON_WORKS_LINES_EMPTY, f = await width('hoi_16mbs', '');
  const lines = loc.split('\n');
  assert.equal(lines.length, 2);
  for (const l of lines) assert.ok(await width('hoi_16mbs', l) + SLACK <= w, `"${l}" fits ${w} px`);
  assert.ok(lines.length * 18 <= h && y + h <= num(pic, /position\s*=\s*\{\s*x\s*=\s*-?\d+\s*y\s*=\s*(-?\d+)/), 'the picture stands under the notice');
});
