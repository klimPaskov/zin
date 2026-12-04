// Tests of the economy lane's windows (data/ui/economy_windows.json, modules/ui_layout.mjs; docs/plans/interface_r3/economy_windows.md):
// the layout engine's edits, and the Craft window's geometry at 1600 x 900 and 1280 x 720, its labels, hover texts and kit names.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { setKeys, addElements, findPath, getKey, resolveKit, kitSprite, loadEconomyWindows, TOP_BAR_HEIGHT, buildEconomyGfx, sizedKitSprite, sizedTooSmall, applyLayout, ECONOMY_GFX } from './modules/ui_layout.mjs';
import { militaryOverrides } from './modules/ui_military.mjs';
import { GAME } from './lib/paths.mjs';
import { checkOverrides, elementNames } from './checks/ui_checks.mjs';
import { lintGui, formatFindings, spriteIndex, locStrings } from './lib/gui_lint.mjs';
import { Staged } from './lib/core.mjs';
import { buildKit, WELL_INSET } from './modules/ui_kit.mjs';
import { parse, scriptText } from './lib/clausewitz.mjs';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const T = `guiTypes = {
	containerWindowType = {
		name = "w"
		position = { x = 1 y = 2 }
		background = {
			name = "Background"
			quadTextureSprite = "GFX_old"
		}
		iconType = {
			name = "child"
			position = { x = 5 y = 6 }
		}
		containerWindowType = {
			name = "inner"
			iconType = {
				name = "child"
				position = { x = 7 y = 8 }
				spriteType = "GFX_a"
			}
		}
	}
}
`;

test('setKeys edits only the element\'s own lines, adds a missing key after the name line and removes a key set to null', () => {
  let t = setKeys(T, 'w/inner/child', { position: '{ x = 70 y = 80 }', spriteType: null, quadTextureSprite: 'GFX_b', size: '{ width = 4 height = 5 }', format: '=right' });
  const child = findPath(t, 'w/inner/child'), body = t.slice(child.open, child.close);
  for (const line of ['size = { width = 4 height = 5 }', 'format = right', 'quadTextureSprite = "GFX_b"', 'position = { x = 70 y = 80 }']) assert.ok(body.includes(line), line);
  assert.doesNotMatch(t, /GFX_a/);
  assert.match(t, /name = "child"\n\t+position = \{ x = 5 y = 6 \}/, 'the first child keeps its place');
  t = setKeys(t, 'w', { position: '{ x = 0 y = 0 }' });
  assert.match(t, /name = "w"\n\t+position = \{ x = 0 y = 0 \}/);
  assert.match(t, /name = "child"\n\t+position = \{ x = 5 y = 6 \}/, 'a child\'s position is not the window\'s');
  assert.match(setKeys(T, 'w/Background', { quadTextureSprite: 'GFX_new' }), /name = "Background"\n\t+quadTextureSprite = "GFX_new"/);
  assert.throws(() => findPath(T, 'w/nothing'), /missing nothing/);
});

test('setKeys removes the key right under the name line and adds a key in the same call without tearing the block', () => {
  const t = setKeys(T, 'w/inner/child', { position: null, spriteType: null, quadTextureSprite: 'GFX_c' });
  const child = findPath(t, 'w/inner/child'), body = t.slice(child.open, child.close);
  assert.match(body, /name = "child"\n\t+quadTextureSprite = "GFX_c"\n/);
  assert.doesNotMatch(body, /position|spriteType|GFX_a/);
  assert.equal((t.match(/"/g) ?? []).length % 2, 0, 'quotes stay paired');
});

test('addElements inserts in list order first in the container and refuses a name already used', () => {
  const t = addElements(T, [
    { container: 'w/inner', kind: 'icon', name: 'g1', position: [1, 2], size: [3, 4], sprite: 'GFX_g' },
    { container: 'w/inner', kind: 'text', name: 'l1', position: [5, 6], font: 'hoi_16mbs', text: 'L1', maxWidth: 80, color: 'W', format: 'right', tooltip: 'L1_TT' },
  ]);
  const inner = t.slice(t.indexOf('name = "inner"'));
  assert.ok(inner.indexOf('"g1"') < inner.indexOf('"l1"') && inner.indexOf('"l1"') < inner.indexOf('"child"'));
  assert.match(t, /name = "l1"[\s\S]*?text_color_code = "W"[\s\S]*?pdx_tooltip = "L1_TT"/);
  assert.throws(() => addElements(T, [{ container: 'w', kind: 'icon', name: 'child', position: [0, 0], sprite: 'GFX_x' }]), /already exists/);
});

test('a kit name resolves to the sprite of the window kit, and an unknown piece is refused', () => {
  assert.equal(resolveKit('kit:vellum'), kitSprite('vellum'));
  assert.match(kitSprite('vellum'), /^GFX_zin_kit_/);
  assert.equal(resolveKit('GFX_plain'), 'GFX_plain');
  assert.throws(() => resolveKit('kit:nothing'), /no kit piece nothing/);
});

// ---- Craft (production)
const DATA = loadEconomyWindows();
const CRAFT = 'interface/countryproductionlineview.gui';
const craft = () => militaryOverrides().files.get(CRAFT);
const own = getKey;
// a kit piece as a window draws it: the kit's sprite, or its sized copy (GFX_econ_<piece>_<w>x<h>, ui_layout sizeKitPieces)
const kitIs = (value, piece) => value === `"${kitSprite(piece)}"` || new RegExp(`^"GFX_econ_${piece}_\\d+x\\d+(_ground)?"$`).test(value ?? '');
const num = (v, k) => Number(new RegExp(`${k}\\s*=\\s*(-?\\d+)`).exec(v)[1]);
const TOPBAR = TOP_BAR_HEIGHT, ROW = 60;

test('Craft: the military craft lines are 490 x 60 and clipped, and the list shows six at 900 high and three at 720', { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const t = craft();
  for (const e of ['production_military_line_entry', 'production_military_line_entry_collapsed']) {
    assert.equal(own(t, e, 'size'), '{ width = 490 height = 60 }', e);
    assert.equal(own(t, e, 'clipping'), 'yes', e);
  }
  const listY = num(own(t, 'countryproductionlineview/military_tab/production_lines', 'position'), 'y');
  const margin = own(t, 'countryproductionlineview/military_tab/production_lines', 'margin');
  // the list stands inset in its well (WELL_INSET, modules/ui_kit.mjs wellScroll): its own place is the well's less the head inset and its fill
  // ends the foot inset above the well's foot, the margin that kept the rows off the rim shorter by the same
  const room = h => h - TOPBAR - listY - num(margin, 'top') - num(margin, 'bottom') - WELL_INSET.bottom;
  // 5.88 at 900 and 2.88 at 720 since the window line is 110 (the owner's answer 131; 6.25 and 3.25 at the old 92) and the rim is cleared:
  // the list scrolls the last row's last 7 px
  assert.ok(room(900) / ROW >= 5.85, `${(room(900) / ROW).toFixed(1)} rows at 900`);
  assert.ok(room(720) / ROW >= 2.85, `${(room(720) / ROW).toFixed(1)} rows at 720`);
  assert.equal(own(t, 'countryproductionlineview', 'size'), `{ width = 556 height = 100%% }`, 'the window follows the screen\'s height');
  // nothing the row still shows sits outside it, except what moved out of sight
  for (const [path, keys] of Object.entries(DATA.overrides[CRAFT].layout)) {
    if (!path.startsWith('production_military_line_entry') || !keys.position) continue;
    const at = inlineConstants(`${t.match(/^@\w+\s*=.*$/gm).join('\n')}\n${keys.position}`);
    const x = num(at, 'x'), y = num(at, 'y');
    if (x === -4000) continue;
    assert.ok(x >= 0 && x < 490 && y >= -6 && y < 60, `${path} at ${x}, ${y}`);
  }
});

test('Craft: every family of craft line is 490 x 60, and its text boxes stay inside the row and clear of each other', { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const t = craft(), layout = DATA.overrides[CRAFT].layout;
  const families = ['production_military_line_entry', 'production_naval_line_entry', 'production_ship_refit_line_entry', 'production_railway_gun_line_entry'];
  for (const base of families) for (const e of [base, `${base}_collapsed`]) {
    assert.equal(own(t, e, 'size'), '{ width = 490 height = 60 }', e);
    const boxes = [];
    for (const [path, keys] of Object.entries(layout)) {
      if (!path.startsWith(`${e}/`) || !keys.position || !keys.maxWidth) continue;
      const x = num(keys.position, 'x'), y = num(keys.position, 'y');
      if (x === -4000) continue;
      const w = keys.maxWidth, h = keys.maxHeight ?? 20, name = path.split('/')[1];
      assert.ok(x >= 0 && y >= 0 && x + w <= 490 && y + h <= 60, `${e}/${name} at ${x},${y} ${w}x${h} stays inside`);
      boxes.push({ name, x, y, w, h });
    }
    for (const [i, a] of boxes.entries()) for (const b of boxes.slice(i + 1))
      assert.ok(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y, `${e}: ${a.name} and ${b.name} overlap`);
  }
});

test('Craft: every filter has hover text, every added label and hover text is localised, and labels use the label faces', { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const t = craft(), loc = DATA.loc;
  for (const f of ['equipment', 'armor', 'air', 'capital_ships', 'screen_ships', 'other_ships', 'resources', 'outdated', 'stockpiling', 'reinforcing', 'upgrading', 'refitting']) {
    const tip = own(t, `production_win_top/show_${f}`, 'pdx_tooltip');
    assert.ok(tip && loc[tip.replace(/"/g, '')], `show_${f} hover text ${tip}`);
  }
  const added = DATA.overrides[CRAFT].add;
  for (const e of added.filter(e => e.kind === 'text')) {
    assert.ok(loc[e.text], `${e.name}: ${e.text} is localised`);
    assert.ok(['hoi_16mbs', 'hoi_18mbs', 'hoi_20bs', 'hoi_24header'].includes(e.font), `${e.name}: ${e.font}`);
    // each box's width against its string in its face is the layout lint's L7 (the lint test below)
  }
  for (const v of Object.values(loc)) assert.doesNotMatch(v, /[§£]/, 'no format characters');
  assert.equal(new Set(added.map(e => e.name)).size, added.length);
});

test('Craft: every kit name it draws is a piece of the kit', () => {
  const tokens = JSON.stringify(DATA.overrides[CRAFT]).match(/kit:[a-z_]+/g);
  assert.ok(tokens.length > 5);
  for (const t of tokens) assert.match(resolveKit(t), /^GFX_zin_kit_/, t);
});

// the wells of Craft's head (owner answer 182, B1): the figures, counts and filters stand in one set of three columns of wells, and every
// right-aligned value ends 8 px or more inside its well's right edge (B1's first build put them on the rims: the figure values 2 px from the
// edge, the filter counts on a 164 px pitch where the buttons and wells stood on 170)
const WELL_PAD = 8;
function valuesOnRims(text, container) {
  const block = findPath(text, container);
  const inner = text.slice(block.open, block.close);
  const boxes = (kind) => [...inner.matchAll(new RegExp(`${kind}\\s*=\\s*\\{\\s*name\\s*=\\s*"([^"]+)"([\\s\\S]*?)\\n\\t*\\}`, 'g'))].map(m => {
    const p = /position\s*=\s*\{\s*x\s*=\s*(-?\d+)\s*y\s*=\s*(-?\d+)/.exec(m[2]);
    const s = /size\s*=\s*\{\s*width\s*=\s*(\d+)\s*height\s*=\s*(\d+)/.exec(m[2]);
    const w = /maxWidth\s*=\s*(\d+)/.exec(m[2]), h = /maxHeight\s*=\s*(\d+)/.exec(m[2]);
    return { name: m[1], body: m[2], x: p && +p[1], y: p && +p[2], w: s ? +s[1] : w && +w[1], h: s ? +s[2] : (h ? +h[1] : 20) };
  }).filter(b => b.x !== null && b.w);
  const wells = boxes('containerWindowType').filter(b => /^econ_craft_\w+_well_/.test(b.name));
  const faults = [];
  for (const v of boxes('instantTextboxType').filter(b => /format\s*=\s*"?right/.test(b.body))) {
    const cy = v.y + 9, end = v.x + v.w;
    const well = wells.find(c => cy >= c.y && cy < c.y + c.h && end > c.x && v.x < c.x + c.w + WELL_PAD);
    if (!well) { faults.push(`${v.name} (ending at ${end}) stands in no well`); continue; }
    if (end > well.x + well.w - WELL_PAD) faults.push(`${v.name} ends at ${end}, ${well.x + well.w - end} px inside ${well.name}'s right edge (${well.x + well.w}); ${WELL_PAD} wanted`);
  }
  return { wells: wells.length, faults };
}

// The work-lines list as B1's ledger (the lead's review of 23 November 2026: ten row plates stood under the notice as empty slabs, and the
// notice ran out of its plate): one plate at the first work line's place and size, the notice wrapping inside it in the face's real glyph
// widths, the small forge picture inside it, and under it the ledger's lines: dark row plates with a quiet gilt edge, never taller than a
// line of the ledger (the lead: bright rules were too loud, slabs read empty).
// Values in text (owner answer 194, ui-a's rule): every figure the engine writes in Craft's head stands apart from its label in a value tone
test('Craft: every figure, count and filter value of the head draws in a value tone, set apart from its label', { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const t = craft(), W = 'countryproductionlineview/military_tab/production_win_top/';
  const values = Object.keys(DATA.overrides[CRAFT].layout).filter(k => k.startsWith(W) && /(_value|^factories_used_(?!txt)[a-z_]+)$/.test(k.slice(W.length))).map(k => k.slice(W.length));
  assert.ok(values.length >= 21, `${values.length} value boxes`);
  for (const n of values) assert.match(own(t, `${W}${n}`, 'text_color_code') ?? '', /^"?[YOR]"?$/, `${n} in a value tone`);
});

test('Craft: the work lines are a ledger: the notice inside its line-sized plate, no empty slabs, quiet ledger lines to the foot (B1)', { skip: !existsSync(`${GAME}/${CRAFT}`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const add = DATA.overrides[CRAFT].add, LINES = 'countryproductionlineview/military_tab/production_lines';
  const inList = add.filter(e => e.container === LINES);
  const plates = inList.filter(e => e.kind === 'plate');
  const notice = add.find(e => e.name === 'econ_craft_lines_empty'), pic = add.find(e => e.name === 'econ_craft_lines_empty_picture');
  const plate = plates.find(e => e.name === 'econ_craft_line_notice_plate');
  assert.ok(plate, 'the notice plate');
  assert.deepEqual(plate.size, [490, 56], 'the plate is a work line\'s size, so a first line covers it');
  assert.deepEqual(plates.filter(e => e !== plate && e.size[1] > 30).map(e => e.name), [], 'no other plate taller than a ledger line');
  assert.deepEqual([...new Set(plates.filter(e => /^econ_craft_line_rule_/.test(e.name)).map(e => e.sprite))], ['kit:row'], 'the lines are the kit\'s dark row plates, not the bright rule');
  assert.ok(plates.filter(e => /^econ_craft_line_rule_/.test(e.name)).length >= 8, 'the ledger\'s rules');
  // the notice and the forge picture are drawn over their plate and the ledger's lines (written after them), under the work lines' grid
  // (at-rust's inspect, 23 November 2026: the plate written after them covered both)
  const g = craft(), at = n => g.indexOf(`name = "${n}"`);
  for (const p of plates) for (const n of [notice.name, pic.name]) assert.ok(at(n) > at(p.name), `${n} is drawn over ${p.name}`);
  for (const n of [notice.name, pic.name]) assert.ok(at(n) < at('item_grid'), `${n} is drawn under the work lines`);
  const font = await faceFont(notice.font), lines = font.wrap(DATA.loc[notice.text], notice.maxWidth).length;
  assert.ok(lines * font.lineHeight <= notice.maxHeight, `the notice wraps to ${lines} lines of ${font.lineHeight} px in ${notice.maxHeight}`);
  const inside = (x, y, w, h) => x >= plate.position[0] && y >= plate.position[1] && x + w <= plate.position[0] + plate.size[0] && y + h <= plate.position[1] + plate.size[1];
  assert.ok(inside(notice.position[0], notice.position[1], notice.maxWidth, notice.maxHeight), 'the notice box inside its plate');
  assert.ok(inside(pic.position[0], pic.position[1], Math.round(180 * pic.scale), Math.round(120 * pic.scale)), 'the forge picture inside the plate');
});

test('Craft: every figure, count and filter value stands in a well, ending 8 px or more inside its right edge (B1)', { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const r = valuesOnRims(craft(), 'countryproductionlineview/military_tab/production_win_top');
  assert.equal(r.wells, 7 + 6 + 3 + 12);
  assert.deepEqual(r.faults, []);
  // the check sees a value on a rim (a figure value 8 px to the right, ending on its well's edge)
  const bad = craft().replace(/(name = "production_output_value"[^}]*?position = \{ x = )\d+/, '$1156');
  assert.match(valuesOnRims(bad, 'countryproductionlineview/military_tab/production_win_top').faults.join('\n'), /production_output_value ends at 198, 0 px inside/);
});

// ---- Works (construction)
const WORKS = 'interface/countryconstructionsview.gui';
const works = () => militaryOverrides().files.get(WORKS);

test("Craft: the gear pickers slide in under the bar, beside Craft and not over it", { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const t = militaryOverrides().files.get(CRAFT), cw = num(own(t, 'countryproductionlineview', 'size'), 'width');
  for (const w of ['production_equipment_window_military', 'production_equipment_window']) {
    assert.equal(num(own(t, w, 'show_position'), 'y'), TOP_BAR_HEIGHT, `${w} under the bar`);
    assert.ok(num(own(t, w, 'show_position'), 'x') >= cw, `${w} beside Craft (${cw} px), not over it`);
    assert.ok(num(own(t, w, 'show_position'), 'x') + num(own(t, w, 'size'), 'width') <= 1280, `${w} fits 1280 px`);
  }
});

test('Works: the queue rows are 370 x 56 and end before the list cuts them, the queue shows ten at 900 high and six at 720, and the window follows the screen', { skip: !existsSync(`${GAME}/${WORKS}`) }, () => {
  const t = works();
  assert.equal(own(t, 'production_building_line_entry', 'size'), '{ width = 370 height = 56 }');
  // the fifteenth build: rows of 388 in a list that shows 340 lost their close button and priority arrows
  const list0 = 'countryconstructionsview/production_lines', lm = own(t, list0, 'margin');
  assert.ok(num(own(t, list0, 'size'), 'width') - num(lm, 'left') - num(lm, 'right') >= 370, 'the list shows a whole row');
  const list = 'countryconstructionsview/production_lines', y = num(own(t, list, 'position'), 'y'), m = own(t, list, 'margin');
  const rows = h => (h - TOPBAR - y - num(m, 'top') - num(m, 'bottom')) / 56;
  // 9.9 at 900 since the window line is 110 (the owner's answer 131; 10.2 at the old 92)
  assert.ok(rows(900) >= 9.8 && rows(720) >= 6, `${rows(900).toFixed(1)} and ${rows(720).toFixed(1)} rows`);
  assert.equal(own(t, 'countryconstructionsview', 'size'), `{ width = 436 height = 100%% }`);
  assert.equal(own(t, 'countryconstructionsview/possible_constructions', 'size'), '{ width = 320 height = 100%% }', 'five 58 px tablets to a row (the Town works fifth entry kept off a row of its own)');
});

test('Works: the palette sections are named in plain words on bands, its tablets are 58 px, and the count control sits under the title', { skip: !existsSync(`${GAME}/${WORKS}`) }, () => {
  const t = works();
  for (const [key, word] of [['state', 'State works'], ['shared', 'Town works'], ['province', 'Province works'], ['facility', 'Spell circles']]) {
    const box = `possible_${key}_constructions`;
    assert.equal(own(t, `${box}/${key}_constructions_text`, 'text'), `"ECON_WORKS_${key.toUpperCase()}_HEADING"`);
    assert.equal(DATA.loc[`ECON_WORKS_${key.toUpperCase()}_HEADING`], word);
    const body = t.slice(findPath(t, box).open, findPath(t, box).close), at = body.indexOf(`name = "econ_works_${key}_band"`);
    assert.ok(at > 0 && body.slice(at, at + 200).includes('GFX_econ_band_288x32'), `${box} has its band, the kit band at 288 x 32`);
  }
  assert.equal(own(t, 'start_construction_entry', 'size'), '{ width = 58 height = 58 }');
  assert.equal(own(t, 'countryconstructionsview/count_container', 'position'), '{ x = 186 y = 55 }');
  assert.equal(own(t, 'countryconstructionsview/count_container', 'orientation'), 'upper_left');
  for (const e of DATA.overrides[WORKS].add.filter(e => e.kind === 'text')) assert.ok(DATA.loc[e.text], e.text);
});

// ---- Raise & Muster with Host Rolls (deployment view)
const MUSTER = 'interface/countrydeploymentview.gui';

test('Raise & Muster: the priority rows, the hosts in training and the Host Rolls draw kit grounds and readable faces, with no base plate under the list', { skip: !existsSync(`${GAME}/${MUSTER}`) }, () => {
  const t = militaryOverrides().files.get(MUSTER);
  assert.equal(own(t, 'deploy_entry', 'size'), '{ width = 486 height = 48 }', 'the priority rows end before the field\'s scrollbar');
  for (const [path, sprite] of [['deploy_entry/Background', 'row'], ['military_deployment_conveyor_view/background', 'row'], ['military_deployment_line_view/background', 'row'],
    ['military_deployment_conveyor_summary_view/background', 'band'], ['countrydeploymentview/Background', 'frame'], ['templatedeploymentwindow/Background', 'frame'],
    ['named_division_template_entry/Background', 'row'], ['templatedeploymentwindow/open_designer_button', 'tablet']]) {
    assert.ok(kitIs(own(t, path, 'quadTextureSprite'), sprite), path);
  }
  for (const path of ['deploy_entry/name', 'military_deployment_line_view/series_number', 'military_deployment_conveyor_summary_view/lines_count', 'templatedeploymentwindow/show_decommissioned_templates_window/text'])
    assert.equal(own(t, path, 'font'), '"hoi_18mbs"', path);
  assert.doesNotMatch(t, /zin_muster_well|zin_rolls_well|GFX_zin_bh_/, 'the 8 November plates are gone');
  // Raise & Muster and Host Rolls end under their content (the lead, 23 November 2026: a window running to the foot with one line and a picture in it
  // is a fault): six always-present rows, the notice, the picture and the frame's foot make 608 px, which also stands inside 1280 x 720 under the bar.
  assert.equal(own(t, 'countrydeploymentview', 'size'), `{ width = 548 height = 608 }`);
  assert.equal(own(t, 'templatedeploymentwindow', 'size'), `{ width = 375 height = 608 }`);
  assert.ok(TOP_BAR_HEIGHT + 608 <= 720, 'both windows end inside a 720 px screen');
});

// ---- Host, Navy and Wings overviews (one window, three tabs)
const ARMY = 'interface/countryarmyview.gui';

test('Overviews: figures six to a row in the label face, sort heads on kit tabs, rows on the kit row, and each tab\'s list below its sort row', { skip: !existsSync(`${GAME}/${ARMY}`) }, () => {
  const t = militaryOverrides().files.get(ARMY);
  assert.equal(own(t, 'modifier_entry/modifier_value', 'font'), '"hoi_18mbs"');
  assert.ok(Number(own(t, 'modifier_entry/modifier_value', 'maxWidth')) >= 42 && num(own(t, 'modifier_entry/modifier_value', 'position'), 'x') + Number(own(t, 'modifier_entry/modifier_value', 'maxWidth')) <= 70, 'the value box holds "-100%" and ends by 70 (the court lane lays the cells 72 px apart)');
  for (const tab of ['army', 'navy', 'air']) {
    const grid = `countryarmyview/${tab}_header/modifiers_grid`;
    assert.equal(own(t, grid, 'max_slots_horizontal'), '6', tab);
    assert.equal(own(t, grid, 'slotsize'), '{ width = 83 height = 36 }', tab);
    const fy = num(own(t, grid, 'position'), 'y'), rows = Number(own(t, grid, 'max_slots_vertical'));
    const sortY = Math.min(...Object.entries(DATA.overrides[ARMY].layout).filter(([p]) => p.startsWith(`countryarmyview/${tab}_header/${tab}_sort_`)).map(([, k]) => num(k.position, 'y')));
    const listY = num(own(t, `countryarmyview/${tab}_units`, 'position'), 'y');
    assert.ok(sortY > fy + rows * 36, `${tab}: the sort row clears the figures`);
    assert.ok(listY >= 40 + sortY + 28, `${tab}: the list starts under the sort row (${listY} vs ${40 + sortY + 28})`);
  }
  for (const s of ['army_sort_name', 'navy_sort_name', 'air_sort_name']) assert.ok(kitIs(own(t, `${s.split('_')[0]}_header/${s}`, 'quadTextureSprite'), 'tab'));
  for (const e of ['armyview_army_entry', 'armyview_navy_entry', 'armyview_air_entry']) assert.ok(kitIs(own(t, `${e}/btn_bg`, 'quadTextureSprite'), 'row'));
  assert.equal(own(t, 'countryarmyview', 'size'), `{ width = 548 height = 100%% }`);
});

// The count on each filter chip stood on the chip's top rim (b1 d11, d12: the digits at the well's upper left), and the Host Overview's "Army" sort tab was 52 px
// for a 34 px label on a tab whose slanted corners take 12 px a side (lane D): every count is centred in its well to 2 px, and every sort label clears the corners.
test('Overviews: filter chip counts are centred in their wells, and sort tab labels clear the tab corners', { skip: !existsSync(`${GAME}/${ARMY}`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const t = militaryOverrides().files.get(ARMY), font = await faceFont('hoi_18mbs');
  const textH = font.lineHeight;
  const chips = [
    ['army_view_subunit_entry/sub_units_count', num(own(t, 'army_view_subunit_entry/navy_overview_ship_entry_bg', 'position'), 'y'), Number(/_(\d+)x(\d+)"$/.exec(own(t, 'army_view_subunit_entry/navy_overview_ship_entry_bg', 'quadTextureSprite'))[2])],
    ['navy_view_ship_entry/ships_count', 0, num(own(t, 'navy_view_ship_entry', 'size'), 'height')],
    ['air_view_plane_entry/count', 0, num(own(t, 'air_view_plane_entry', 'size'), 'height')],
  ];
  for (const [path, wellY, wellH] of chips) {
    const y = num(own(t, path, 'position'), 'y');
    assert.ok(Math.abs(y + textH / 2 - (wellY + wellH / 2)) <= 2, `${path}: text centre ${y + textH / 2}, well centre ${wellY + wellH / 2}`);
  }
  // the figure boxes of the overviews carry the neutral value colour (owner answer 194; kit.md, Values in text)
  for (const p of ['army_view_subunit_entry/sub_units_count', 'navy_view_ship_entry/ships_count', 'air_view_plane_entry/count', 'modifier_entry/modifier_value']) assert.equal(own(t, p, 'text_color_code'), '"Y"', `${p} is a figure box in the value colour`);
  const tabFont = await faceFont('hoi_16mbs'), CORNER = 12;
  for (const [tab, label] of [['army_sort_name', 'Name'], ['army_sort_theatre', 'Theatre'], ['army_sort_type', 'Type'], ['army_sort_group', 'Army']]) {
    const w = num(own(t, `army_header/${tab}`, 'size'), 'x');
    assert.ok(tabFont.width(label) + 2 * CORNER <= w, `${tab}: "${label}" is ${tabFont.width(label)} px on a ${w} px tab`);
  }
  const sx = n => num(own(t, `army_header/${n}`, 'position'), 'x'), sw = n => num(own(t, `army_header/${n}`, 'size'), 'x');
  const order = ['army_sort_type', 'army_sort_name', 'army_sort_theatre', 'army_sort_group'];
  for (let i = 1; i < order.length; i++) assert.equal(sx(order[i]), sx(order[i - 1]) + sw(order[i - 1]) + 2, `${order[i]} follows ${order[i - 1]} with the same 2 px gap`);
});

// Host names run to 44 characters ("Twenty-second Stride of Zavrekath-Khorrath"): a 170 px one-line box cut 803 of the 1441 names with an ellipsis (b1 d11, lane D).
test('Overviews: every real host name fits the Host Overview row\'s name box in the lines it holds, and the box ends before the theatre column', { skip: !existsSync(`${GAME}/${ARMY}`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const { readFileSync } = await import('node:fs');
  const { ZIN } = await import('./lib/paths.mjs');
  const t = militaryOverrides().files.get(ARMY);
  const face = JSON.parse(own(t, 'armyview_army_entry/name', 'font')), font = await faceFont(face);
  assert.ok(font, `the glyph table of ${face}`);
  assert.ok(font.lineHeight >= 16, 'labels at 16 px line height and up');
  const width = Number(own(t, 'armyview_army_entry/name', 'maxWidth')), height = Number(own(t, 'armyview_army_entry/name', 'maxHeight'));
  const lines = Math.floor(height / font.lineHeight);
  assert.ok(lines >= 2, `the name box holds ${lines} line(s)`);
  const y = num(own(t, 'armyview_army_entry/name', 'position'), 'y');
  assert.ok(y + lines * font.lineHeight <= 35, 'the lines stay inside the 35 px row');
  const names = [...new Set([...readFileSync(`${ZIN}/common/units/names_divisions/zin_names_divisions.txt`, 'utf8').matchAll(/"([^"]*)"/g)].map(m => m[1]).filter(n => / of /.test(n) && !n.includes('%')))];
  assert.ok(names.length > 1000, `the host names were read (${names.length})`);
  const bad = names.filter(n => font.wrap(n, width).length > lines);
  assert.deepEqual(bad.slice(0, 5), [], `${bad.length} names need more than ${lines} lines of ${width} px`);
  const nameEnd = num(own(t, 'armyview_army_entry/name', 'position'), 'x') + width, theatreX = num(own(t, 'armyview_army_entry/theatre', 'position'), 'x');
  assert.ok(nameEnd + 4 <= theatreX, `the name box ends at ${nameEnd}, the theatre column starts at ${theatreX}`);
  assert.equal(num(own(t, 'armyview_army_entry/group', 'position'), 'x'), theatreX, 'theatre and group stand in one column');
  const colEnd = theatreX + Number(own(t, 'armyview_army_entry/theatre', 'maxWidth')), marker = num(own(t, 'armyview_army_entry/group_marker', 'position'), 'x');
  assert.ok(colEnd <= marker, `the theatre column ends at ${colEnd}, the group marker starts at ${marker}`);
  const theatreFont = await faceFont(JSON.parse(own(t, 'armyview_army_entry/theatre', 'font')));
  assert.ok(theatreFont.width('Unassigned') + 4 <= Number(own(t, 'armyview_army_entry/theatre', 'maxWidth')), 'the engine\'s "Unassigned" keeps 4 px of slack in the theatre box');
});

// 20 of the 145 task force names ZIN's start gives (up to 187 px: "Enhis Is Rond Second Squadron") ran past the Navy Overview row's 148 px one-line box (lane D).
test('Overviews: every task force name of the start fits the Navy Overview row\'s name box in the lines it holds', { skip: !existsSync(`${GAME}/${ARMY}`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const { readFileSync, readdirSync } = await import('node:fs');
  const { ZIN } = await import('./lib/paths.mjs');
  const t = militaryOverrides().files.get(ARMY);
  const font = await faceFont(JSON.parse(own(t, 'armyview_navy_entry/unit_name', 'font')));
  assert.ok(font.lineHeight >= 16);
  const width = Number(own(t, 'armyview_navy_entry/unit_name', 'maxWidth')), height = Number(own(t, 'armyview_navy_entry/unit_name', 'maxHeight'));
  const lines = Math.floor(height / font.lineHeight), y = num(own(t, 'armyview_navy_entry/unit_name', 'position'), 'y');
  assert.ok(lines >= 2 && y + lines * font.lineHeight <= 35, `${lines} lines from y ${y} inside the 35 px row`);
  const names = [];
  for (const f of readdirSync(`${ZIN}/history/units`)) for (const m of readFileSync(`${ZIN}/history/units/${f}`, 'utf8').matchAll(/\btask_force\s*=\s*\{\s*name\s*=\s*"([^"]+)"/g)) names.push(m[1]);
  assert.ok(names.length > 100, `the task force names were read (${names.length})`);
  const bad = names.filter(n => font.wrap(n, width).length > lines);
  assert.deepEqual(bad.slice(0, 5), [], `${bad.length} names need more than ${lines} lines of ${width} px`);
  const x = num(own(t, 'armyview_navy_entry/unit_name', 'position'), 'x'), regionX = num(own(t, 'armyview_navy_entry/region', 'position'), 'x');
  assert.ok(x + width + 4 <= regionX, `the name box ends at ${x + width}, the region starts at ${regionX}`);
});

// ---- Commerce (trade view)
const TRADE = 'interface/countrytradeview.gui';

test('Commerce: every ground is a kit piece, the sort heads flat on their band with dividers, partner rows are kit rows, the stores table one well on one step with hairlines and its rows named in the 18 px face', { skip: !existsSync(`${GAME}/${TRADE}`) }, () => {
  const t = militaryOverrides().files.get(TRADE);
  assert.doesNotMatch(t, /GFX_zin_bh_/, 'no Banner Hall plates');
  for (const g of ['zin_trade_counts_bg', 'zin_trade_steward_bg', 'zin_trade_filters_bg', 'zin_trade_sort_bg', 'zin_trade_list_bg']) {
    const at = t.indexOf(`name = "${g}"`);
    assert.match(t.slice(at, at + 120), /GFX_(zin_kit|econ)_(band|well)/, g);
  }
  // toward commerce_concept_a in arrangement only (K202): the sort heads flat on their band, a hairline between them
  for (const s of ['sort_country', 'sort_export', 'sort_request', 'sort_convoys']) assert.equal(own(t, `countrytradeview/${s}`, 'quadTextureSprite'), '"GFX_tiled_window_transparent"', s);
  for (const k of [0, 1, 2]) assert.match(t, new RegExp(`name = "econ_trade_sort_rule_${k}"`));
  // the stores table: the columns on one step without grounds of their own, the filter heads on the same step, a hairline per column
  const step = num(own(t, 'countrytradeview/resources/resources_grid', 'slotsize'), 'width');
  assert.equal(num(own(t, 'countrytradeview/filters/resources_grid', 'slotsize'), 'width'), step);
  assert.equal(num(own(t, 'countrytradeview/filters', 'position'), 'x'), 16 + num(own(t, 'countrytradeview/resources/resources_grid', 'position'), 'x') + 2, 'the heads over their columns');
  assert.equal(own(t, 'resources_info_entry/Background', 'quadTextureSprite'), '"GFX_tiled_window_transparent"');
  assert.ok(7 * step <= 656 - num(own(t, 'countrytradeview/resources/resources_grid', 'position'), 'x'), 'seven stores inside the well');
  assert.ok(kitIs(own(t, 'country_trade_entry/Background', 'quadTextureSprite'), 'row'));
  assert.ok(kitIs(own(t, 'resources_info_entry/cancel_imports', 'spriteType'), 'close'), 'the cancel mark is the small kit close, not the crossed plate');
  assert.equal(own(t, 'resources_info_entry/cancel_imports', 'quadTextureSprite'), undefined);
  for (const r of ['produced_title', 'needed_title']) assert.equal(own(t, `trade_icon_and_bg/${r}`, 'font'), '"hoi_18mbs"');
  for (const f of ['produced', 'needed']) assert.equal(own(t, `resources_info_entry/${f}`, 'font'), '"hoi_18mbs"');
  assert.equal(own(t, 'countrytradeview', 'size'), `{ width = 688 height = 100%% }`);
});

// ---- Carriage (logistics view)
const LOGI = 'interface/countrylogisticsview.gui';

test('Carriage: the bare column icons have hover text, the heads sit on a band above the list, and the rows and boxes are kit pieces', { skip: !existsSync(`${GAME}/${LOGI}`) }, () => {
  const t = militaryOverrides().files.get(LOGI);
  for (const icon of ['producing_icon', 'need_icon', 'balance_icon', 'in_stock_icon']) {
    const tip = own(t, `countrylogisticsview/headers/${icon}`, 'pdx_tooltip');
    assert.ok(tip && DATA.loc[tip.replace(/"/g, '')], icon);
  }
  assert.ok(num(own(t, 'countrylogisticsview/materiel', 'position'), 'y') >= 84 + 32, 'the list starts under the heads band');
  assert.ok(kitIs(own(t, 'logistics_overview_land_equipment_entry/Background', 'quadTextureSprite'), 'row'));
  assert.ok(kitIs(own(t, 'countrylogisticsview/fuel_info/army_info/bg', 'quadTextureSprite'), 'well'));
  assert.equal(own(t, 'logistics_overview_land_equipment_entry/equipment_type', 'font'), '"hoi_18mbs"');
});

const CHARTERS = 'interface/international_market/marketaccessoverviewwindow.gui';

test('Fair Charters: the kit frame beside the Great Fairs window, the rows and the scrollbar inside the bead, the title plate clear of the close', { skip: !existsSync(`${GAME}/${CHARTERS}`) }, () => {
  const t = militaryOverrides().files.get(CHARTERS), W = 'market_access_overview_window', R = 'market_access_item_entry';
  const w = num(own(t, W, 'size'), 'width');
  assert.ok(num(own(t, W, 'position'), 'x') >= 550, 'right of the Great Fairs window (550 px at the screen edge)');
  assert.ok(kitIs(own(t, `${W}/Background`, 'quadTextureSprite'), 'frame'));
  // the list inside the frame's bead (40 px in), wide enough for a row and the scrollbar
  const lx = num(own(t, `${W}/country_list_window`, 'position'), 'x'), lw = num(own(t, `${W}/country_list_window`, 'size'), 'width');
  const gx = num(own(t, `${W}/country_list_window/country_grid`, 'position'), 'x'), rw = num(own(t, R, 'size'), 'width');
  assert.ok(lx >= 40 && lx + lw <= w - 40, 'the list stands inside the bead');
  assert.ok(gx + rw + 18 <= lw, 'a row and the 18 px scrollbar fit the list');
  assert.equal(own(t, `${W}/country_list_window`, 'verticalScrollbar'), '"zin_kit_vertical_slider"');
  // the title row (kit.md): the plate ends at least 24 px before the close button
  const plate = /name = "econ_charters_title_plate"\s+position = \{ x = (\d+) y = \d+ \}\s+size = \{ width = (\d+)/.exec(t);
  assert.ok(Number(plate[1]) + Number(plate[2]) + 24 <= w - 48, 'the title plate and the close button');
  // a row: the kit row, the small close ending the charter with a tooltip of ZIN's own (the base file writes English words, not a key)
  assert.ok(kitIs(own(t, `${R}/open_diplomacy_button`, 'quadTextureSprite'), 'row'));
  assert.equal(own(t, `${R}/cancel_market_access_button`, 'spriteType'), `"${kitSprite('close_small')}"`);
  assert.ok(DATA.loc[own(t, `${R}/cancel_market_access_button`, 'pdx_tooltip').replace(/"/g, '')]);
  assert.ok(num(own(t, `${R}/cancel_market_access_button`, 'position'), 'x') + 18 <= rw, 'the close stays inside the row');
});

const STALLS = 'interface/international_market/edit_market_stockpile_window.gui';

test('Edit the Stalls: the kit frame, one ground inside the bead, the stat lines on vellum with a gap between their columns, Agree as the lit tablet', { skip: !existsSync(`${GAME}/${STALLS}`) }, () => {
  const t = militaryOverrides().files.get(STALLS), W = 'edit_market_stockpile_window';
  const w = num(own(t, W, 'size'), 'width'), h = num(own(t, W, 'size'), 'height');
  assert.ok(kitIs(own(t, `${W}/Background`, 'quadTextureSprite'), 'frame'), 'not the base game\'s designer picture');
  assert.equal(num(own(t, W, 'position'), 'x'), -w / 2, 'centred');
  const plate = n => { const m = new RegExp(`name = "${n}"\\s+position = \\{ x = (\\d+) y = (\\d+) \\}\\s+size = \\{ width = (\\d+) height = (\\d+)`).exec(t); return m.slice(1).map(Number); };
  const [gx, gy, gw, gh] = plate('econ_stalls_ground'), [vx, vy, vw, vh] = plate('econ_stalls_stats_vellum');
  assert.deepEqual([gx, gy, gx + gw, gy + gh], [40, 54, w - 40, h - 54], 'the ground fills the frame\'s bead');
  // the engine's stat line (equipment_designer_stat_entry) ends its figure 246 px in: the slot leaves a gap before the next column
  const sx = num(own(t, `${W}/equipment_info`, 'position'), 'x'), sy = num(own(t, `${W}/equipment_info`, 'position'), 'y');
  const slot = num(own(t, `${W}/equipment_info/equipment_info_grid`, 'slotsize'), 'width');
  assert.ok(slot >= 246 + 12, 'a gap between the two columns of stat lines');
  assert.ok(sx >= vx + 12 && sx + slot + 246 <= vx + vw - 12, 'the stat lines stand inside the vellum');
  assert.ok(sy >= vy + 8 && sy + 6 + 5 * 21 <= vy + vh - 8, 'five lines stand inside the vellum');
  // the foot: one line inside the ground, Agree the lit tablet at its right end
  const cy = num(own(t, `${W}/confirm_button`, 'position'), 'y');
  assert.ok(kitIs(own(t, `${W}/confirm_button`, 'quadTextureSprite'), 'tablet_lit'));
  assert.ok(cy >= vy + vh + 8 && cy + 32 + 8 <= gy + gh, 'the foot stands between the vellum and the ground\'s end');
  assert.equal(own(t, `${W}/set_to_zero_button`, 'spriteType'), `"${kitSprite('close_small')}"`);
});

const ADDFAIR = 'interface/international_market/addequipmenttomarketwindow.gui';

test('Bringing gear to the fair: the window and its stores list centred as a pair, the rows inside the bead, a row\'s controls inside the row, Add the lit tablet', { skip: !existsSync(`${GAME}/${ADDFAIR}`) }, () => {
  const t = militaryOverrides().files.get(ADDFAIR), W = 'add_equipment_to_international_market_window', R = 'international_market_add_to_stockpile_equipment_entry';
  const S = 'international_market_country_equipment_list_widget', I = 'international_market_country_equipment_list_item';
  const w = num(own(t, W, 'size'), 'width'), h = num(own(t, W, 'size'), 'height'), sx = num(own(t, S, 'position'), 'x'), sw = num(own(t, S, 'size'), 'width');
  assert.ok(kitIs(own(t, `${W}/Background`, 'quadTextureSprite'), 'frame'));
  assert.ok(sx >= w && sx - w <= 8, 'the stores list stands just off the frame\'s right side');
  assert.equal(own(t, `${W}/country_equipment_list_widget_position`, 'position'), own(t, S, 'position'), 'the engine\'s place for the stores list is the list\'s own');
  assert.ok(Math.abs(num(own(t, W, 'position'), 'x') + (sx + sw) / 2) <= 1, 'the pair is centred');
  assert.ok(sx + sw <= 1280 - 2 * 100 && h <= 720 - 92 - 16, 'the pair fits 1280 x 720 under the bar');
  // the chosen rows and the scrollbar inside the bead; whole rows on the pitch
  const lx = num(own(t, `${W}/selected_equipment_grid_container`, 'position'), 'x'), lw = num(own(t, `${W}/selected_equipment_grid_container`, 'size'), 'width');
  const gx = num(own(t, `${W}/selected_equipment_grid_container/selected_equipment_grid`, 'position'), 'x'), rw = num(own(t, R, 'size'), 'width'), rh = num(own(t, R, 'size'), 'height');
  assert.ok(lx >= 40 && lx + lw <= w - 40 && gx + rw + 18 <= lw, 'a row and the scrollbar fit inside the bead');
  assert.ok(num(own(t, `${W}/selected_equipment_grid_container/selected_equipment_grid`, 'slotsize'), 'height') >= rh + 4, 'the rows stand apart');
  // the price levels' label is 100 px from 62 px in: it ends inside the row and before the small close
  const px = num(own(t, `${R}/price_levels_widget_position`, 'position'), 'x');
  assert.ok(px + 62 + 100 <= rw + num(own(t, `${R}/selection_button`, 'position'), 'x'), 'the price levels end before the row\'s close');
  assert.equal(own(t, `${R}/selection_button`, 'spriteType'), `"${kitSprite('close_small')}"`);
  assert.ok(kitIs(own(t, `${R}/Background`, 'quadTextureSprite'), 'row') && kitIs(own(t, `${I}/background`, 'quadTextureSprite'), 'row'));
  assert.ok(kitIs(own(t, `${W}/add_button`, 'quadTextureSprite'), 'tablet_lit') && kitIs(own(t, `${W}/close_button`, 'quadTextureSprite'), 'tablet'));
  assert.ok(kitIs(own(t, `${S}/Background`, 'quadTextureSprite'), 'well'));
});

const BUY = 'interface/international_market/marketpurchasableequipmentwindow.gui', SELL = 'interface/international_market/marketequipmentstockpilewindow.gui';
const FAIRS_WINDOW = 'interface/international_market/countryinternationalmarketview.gui';

test("The Great Fairs' Buy and Sell panes: inside the window's content edge, the filters on a kit well, the list ending where the contract list ends at every screen height, rows of 72 on a 76 px pitch", { skip: !existsSync(`${GAME}/${BUY}`) }, () => {
  const files = militaryOverrides().files, fairs = files.get(FAIRS_WINDOW);
  // the court lane's window: 550 wide, the screen's height less the bar; its contract list ends FOOT px above its foot
  assert.match(own(fairs, 'countryinternationalmarketview', 'size'), /height = 100%% /);
  const cl = 'countryinternationalmarketview/overview_specific_tab_window/contracts_grid_container';
  const clx = num(own(fairs, cl, 'position'), 'x'), clw = num(own(fairs, cl, 'size'), 'width');
  // the well itself (the plate the list stands in) is as wide as the list less nothing: the filters' well across the content width matches it
  const wellW = num(own(fairs, cl.replace(/[^/]+$/, 'zin_well_contracts_grid_container'), 'size'), 'width');
  // a negative height is the 100% fill from the element's place less so much (court_windows.test.mjs, Council of Captains; vanilla's
  // lists write -40 and -50): the fill ends at the tab's foot, its foot margin above the window's
  const tabFoot = n => num(own(fairs, `countryinternationalmarketview/${n}`, 'margin'), 'bottom');
  const foot = tabFoot('overview_specific_tab_window') - num(own(fairs, cl, 'size'), 'height');
  for (const [rel, W, R, cont] of [[BUY, 'market_purchasable_equipment_window', 'market_purchasable_equipment_entry', 'buyer_specific_tab_window/purchase_equipment_window_container'],
    [SELL, 'market_equipment_stockpile_window', 'market_equipment_stockpile_entry', 'seller_specific_tab_window/market_stockpile_window_container']]) {
    const t = files.get(rel), py = num(own(fairs, `countryinternationalmarketview/${cont}`, 'position'), 'y');
    // the pane starts at y 148; the tabs stand on it (owner answer 194: tabs never float): a tab's foot (36 under its top) is within 4 px of the
    // pane's visible top, the top of its filters' well (the well's rim is 6 px)
    assert.equal(py, 148, `${W}: the pane's place`);
    for (const tab of ['buyer_tab_button', 'seller_tab_button']) {
      const foot = num(own(fairs, `countryinternationalmarketview/${tab}`, 'position'), 'y') + 36;
      assert.ok(Math.abs(foot - (py + 6)) <= 4, `${W}: the ${tab} foot (y ${foot}) meets the pane's top (y ${py + 6})`);
    }
    assert.equal(own(t, `${W}/Background`, 'spriteType'), '"GFX_zin_technology_blank"', `${W}: no ground of its own over the frame's sides`);
    // the list: the contract list's x and width, and its end (the pane is as tall as the window: its height less the pane's y, the list's and the foot)
    // the list stands inset in the well's plate (modules/ui_kit.mjs wellScroll): the well's place is the plate's
    const C = `${W}/equipments_grid_container`, P = `${W}/zin_well_equipments_grid_container`, ly = num(own(t, P, 'position'), 'y');
    assert.deepEqual([num(own(t, C, 'position'), 'x'), num(own(t, C, 'size'), 'width')], [clx, clw], `${W}: the contract list's place`);
    assert.equal(tabFoot(cont.split('/')[0]) - num(own(t, C, 'size'), 'height'), foot, `${W}: the list ends ${foot} px above the window's foot`);
    assert.ok(kitIs(own(t, `${P}/zin_well_equipments_grid_container_bg`, 'quadTextureSprite'), 'well'));
    // the filters' well: across the content width, from the pane's top to 4 px above the list; every control inside it
    const well = new RegExp(`name = "econ_fair_(?:buy|sell)_filters_well"\\s+position = \\{ x = (\\d+) y = (\\d+) \\}\\s+size = \\{ width = (\\d+) height = (\\d+)`).exec(t).slice(1).map(Number);
    assert.deepEqual([well[0], well[2], well[1] + well[3] + 4], [clx, wellW, ly], `${W}: the filters' well`);
    for (const n of ['equipment_category_filters_position', 'specialized_category_filters_position', 'sorting_buttons']) {
      const y = num(own(t, `${W}/${n}`, 'position'), 'y'), x = num(own(t, `${W}/${n}`, 'position'), 'x');
      assert.ok(x >= clx + 12 - 10 && y >= 8 && y + 30 <= well[3] - 8, `${W}/${n} stands inside the well`);
    }
    // the rows: 484 x 72 in the list beside the 18 px scrollbar, apart by the pitch; the two stock figures inside the row
    const gx = num(own(t, `${C}/equipments_grid`, 'position'), 'x'), rw = num(own(t, R, 'size'), 'width'), rh = num(own(t, R, 'size'), 'height');
    assert.ok(gx + rw + 18 <= clw && num(own(t, `${C}/equipments_grid`, 'slotsize'), 'height') === rh + 4, `${W}: a row and the scrollbar fit`);
    for (const n of ['market_stockpile_info_container', 'country_stockpile_info_container']) assert.ok(num(own(t, `${R}/${n}`, 'position'), 'x') + 90 <= rw - 18, `${R}/${n}`);
    // the lead's four faults of 868fecc79. The two figures: one alignment, right, each ending 8 px inside its well (the well is 30 to 90 of
    // its container), and one format key each (the base writes `format` twice on the first)
    for (const [c, f] of [['market_stockpile_info_container', 'stockpile_amount'], ['country_stockpile_info_container', 'country_stockpile_status_amount']]) {
      const b = t.slice(findPath(t, `${R}/${c}/${f}`).open, findPath(t, `${R}/${c}/${f}`).close);
      assert.equal((b.match(/\bformat\s*=/g) ?? []).length, 1, `${R}/${f}: one format key`);
      assert.equal(own(t, `${R}/${c}/${f}`, 'format'), 'right');
      assert.equal(num(own(t, `${R}/${c}/${f}`, 'position'), 'x') + Number(own(t, `${R}/${c}/${f}`, 'maxWidth')), 90 - 8, `${R}/${f} ends 8 px inside its well`);
    }
    // no mark at an x of its own: the picture stands between the kind's end and the first well; the strip under the wells starts at the
    // first well's left edge (a wing's missions) and ends at the second well's right edge (the deck mark, 25 px)
    const w1 = num(own(t, `${R}/market_stockpile_info_container`, 'position'), 'x'), w2 = num(own(t, `${R}/country_stockpile_info_container`, 'position'), 'x');
    const kindEnd = num(own(t, `${R}/general_name`, 'position'), 'x') + Number(own(t, `${R}/general_name`, 'maxWidth')), px = num(own(t, `${R}/equipment_icon_default`, 'position'), 'x');
    assert.ok(px - 31 >= kindEnd && px + 31 <= w1, `${R}: the picture between the text and the wells`);
    assert.equal(num(own(t, `${R}/missions`, 'position'), 'x'), w1, `${R}: the strip starts under the first well`);
    assert.equal(num(own(t, `${R}/carrier_capable_icon`, 'position'), 'x') + 25, w2 + 90, `${R}: the strip ends under the second well's end`);
    // one left edge for the row's three lines: the maker's flag (the engine sets it; the name follows it), the kind, the price level
    assert.deepEqual(['creator_flag', 'general_name', 'price_level_icon'].map(n => num(own(t, `${R}/${n}`, 'position'), 'x')), [12, 12, 12], `${R}: one left edge`);
    // rows shown: at 720 and at 900 px of screen (6 px margins)
    // (`ly` is the well's place and `foot` ends at the inner list: the head inset is added, the foot inset is in `foot`)
    const rows = h => (h - TOP_BAR_HEIGHT - (py + ly + WELL_INSET.top + foot) - 12) / (rh + 4);
    // 3.0 and 5.3 since the window line is 110 (the owner's answer 131; 3.4 and 5.7 at the old 92) and the list stands inside the well's rim
    assert.ok(rows(720) >= 2.9 && rows(900) >= 5.2, `${W}: ${rows(720).toFixed(1)} rows at 720, ${rows(900).toFixed(1)} at 900`);
  }
  assert.ok(kitIs(own(files.get(SELL), 'market_equipment_stockpile_window/add_to_market_button', 'quadTextureSprite'), 'tablet_lit'));
  // Buy: the realm to buy from ends at the well's inner edge, where the subsidies' button above it ends; its arrow is its own 19 px
  // inside the field (the base file gives the 19 px sprite a 200 x 30 size)
  const buy = files.get(BUY), CF = 'market_purchasable_equipment_window/country_filter';
  const fieldEnd = num(own(buy, CF, 'position'), 'x') + num(own(buy, `${CF}/country_filter_bg/country_name_bg`, 'position'), 'x') + num(own(buy, `${CF}/country_filter_bg`, 'size'), 'width');
  const chestEnd = num(own(buy, 'market_purchasable_equipment_window/subsidy_overview_button_container', 'position'), 'x') + num(own(buy, 'market_purchasable_equipment_window/subsidy_overview_button_container/subsidy_overview_button', 'size'), 'x');
  assert.equal(fieldEnd, chestEnd, 'the realm filter ends where the chest ends');
  assert.ok(fieldEnd <= 530 - 12, 'inside the well');
  assert.equal(own(buy, `${CF}/country_list/expand_button`, 'size'), '{ x = 19 y = 19 }');
  assert.ok(num(own(buy, CF, 'position'), 'x') + num(own(buy, `${CF}/country_list/expand_button`, 'position'), 'x') + 19 <= fieldEnd - 4, 'the arrow inside the field');
  // the realm list opens leftward from the field's end and stays inside the window's content edge (the base list ran past the frame)
  const ex = num(own(buy, CF, 'position'), 'x') + num(own(buy, `${CF}/country_list/expanded_window`, 'show_position'), 'x'), ew = num(own(buy, `${CF}/country_list/expanded_window`, 'size'), 'width');
  assert.ok(ex >= 20 && ex + ew <= fieldEnd, 'the realm list inside the window');
  assert.ok(num(own(buy, `${CF}/country_list/expanded_window/country_grid`, 'position'), 'x') + 210 + 18 <= ew, 'a realm row and the scrollbar fit the list');
});

test("The Patrons' Coin overview: beside the Great Fairs window under the bar and as tall as it, one woad ground inside the bead, the coins' rows beside the scrollbar, the sum clear of the payer's mark", { skip: !existsSync(`${GAME}/${BUY}`) }, () => {
  const t = militaryOverrides().files.get(BUY), S = 'subsidies_overview', I = 'subsidies_overview_item';
  assert.deepEqual([num(own(t, S, 'position'), 'x'), num(own(t, S, 'position'), 'y')], [552, TOP_BAR_HEIGHT], 'beside the Great Fairs window, under the bar');
  assert.equal(num(own(t, S, 'size'), 'height'), -TOP_BAR_HEIGHT, "the screen's height less the bar, as the Great Fairs window");
  assert.ok(kitIs(own(t, `${S}/background`, 'quadTextureSprite'), 'frame'));
  const w = num(own(t, S, 'size'), 'width'), g = /name = "econ_coin_ground"\s+position = \{ x = (\d+) y = (\d+) \}\s+size = \{ width = (\d+) height = (-?\d+)/.exec(t).slice(1).map(Number);
  // a negative height is the fill from the ground's place less the gap alone (kit.md, Engine facts): 54 px over the foot, the bead
  assert.deepEqual(g, [40, 54, w - 80, -54], "the ground fills the frame's bead");
  const G = `${S}/grid_container`, gx = num(own(t, `${G}/grid`, 'position'), 'x'), lw = num(own(t, G, 'size'), 'width');
  assert.equal(num(own(t, G, 'position'), 'x'), 40);
  assert.ok(gx + 462 + 18 <= lw, "a coin's row and the scrollbar fit");
  assert.ok(num(own(t, G, 'position'), 'y') - num(own(t, G, 'size'), 'height') <= 54 + 8 + num(own(t, G, 'position'), 'y') * 2, 'the list ends above the bottom bead');
  // the payer's mark (a 26 px flag centred on its x) ends before the sum's box, and the name ends before the mark
  const fx = num(own(t, `${I}/country_icon`, 'position'), 'x'), sx = num(own(t, `${I}/cic_text`, 'position'), 'x');
  assert.ok(fx + 13 <= sx && 93 + Number(own(t, `${I}/archetype_name`, 'maxWidth')) <= fx - 13, "name, mark and sum apart");
  assert.ok(sx + Number(own(t, `${I}/cic_text`, 'maxWidth')) <= 462 - 8, 'the sum inside the row');
  assert.equal(own(t, `${I}/background`, 'quadTextureSprite'), '"GFX_zin_coin_row"', "the kit's coin row, not the politics windows' shared slab");
});

const FILTERS = 'interface/widgets/equipmentcategoryfilterswidget.gui';

test("The gear filters' widget: each kind's count stands bare beside its check, no slab under it", { skip: !existsSync(`${GAME}/${FILTERS}`) }, () => {
  const t = militaryOverrides().files.get(FILTERS), W = 'equipment_category_filters_widget';
  for (const [f, c, bg] of [['infantry_equipment_filter', 'available_infantry_equipment', 'inf_art_bg'], ['armor_equipment_filter', 'available_armor_equipment', 'armor_bg'],
    ['air_equipment_filter', 'available_air_equipment', 'air_bg'], ['naval_equipment_filter', 'available_naval_equipment', 'air_bg']])
    assert.equal(own(t, `${W}/${f}/${c}/${bg}`, 'quadTextureSprite'), '"GFX_zin_technology_blank"', `${f}: the count's ground is clear`);
  assert.ok(!/"GFX_mini_tooltip"/.test(t.slice(findPath(t, W).open, findPath(t, W).close)), 'no flat slab is left in the four kinds');
});

const VARIANT = 'interface/equipmentupgradedesignerwindow.gui';

test("Craft's variant window: Edit the Stalls' form, the kit frame in place of the base designer picture, the stat lines on vellum, Save the lit tablet", { skip: !existsSync(`${GAME}/${VARIANT}`) }, () => {
  const files = militaryOverrides().files, t = files.get(VARIANT), s = files.get(STALLS), W = 'equipment_upgrade_designer_window', S = 'edit_market_stockpile_window';
  assert.ok(kitIs(own(t, `${W}/Background`, 'quadTextureSprite'), 'frame'));
  assert.equal(num(own(t, W, 'size'), 'width'), num(own(s, S, 'size'), 'width'), "Edit the Stalls' width");
  assert.deepEqual([own(t, `${W}/equipment_info`, 'size'), num(own(t, `${W}/equipment_info`, 'position'), 'x')], [own(s, `${S}/equipment_info`, 'size'), num(own(s, `${S}/equipment_info`, 'position'), 'x')], 'the stat lines stand as in Edit the Stalls');
  const plate = n => new RegExp(`name = "${n}"\\s+position = \\{ x = (\\d+) y = (\\d+) \\}\\s+size = \\{ width = (\\d+) height = (\\d+)`).exec(t).slice(1).map(Number);
  const w = num(own(t, W, 'size'), 'width'), h = num(own(t, W, 'size'), 'height'), g = plate('econ_variant_ground'), v = plate('econ_variant_stats_vellum');
  assert.deepEqual([g[0], g[1], g[0] + g[2], g[1] + g[3]], [40, 54, w - 40, h - 54], "the ground fills the frame's bead");
  const sy = num(own(t, `${W}/equipment_info`, 'position'), 'y');
  assert.ok(sy >= v[1] + 8 && sy + 6 + 5 * 21 <= v[1] + v[3] - 8, 'five stat lines inside the vellum');
  // the name's field in a well; the foot between the vellum and the ground's end, Save the lit tablet at its right end
  const nw = plate('econ_variant_name_well'), nx = num(own(t, `${W}/variant_name`, 'position'), 'x'), nwid = num(own(t, `${W}/variant_name`, 'size'), 'x');
  assert.ok(nx >= nw[0] + 8 && nx + nwid <= nw[0] + nw[2] - 8, "the name's field inside its well");
  const fy = num(own(t, `${W}/save_button`, 'position'), 'y');
  assert.ok(kitIs(own(t, `${W}/save_button`, 'quadTextureSprite'), 'tablet_lit') && fy >= v[1] + v[3] + 8 && fy + 32 + 8 <= g[1] + g[3]);
  assert.ok(num(own(t, `${W}/change_design_team`, 'position'), 'y') + 60 <= g[1] + g[3], "the maker's block inside the ground");
  // the model picker stands off the frame on a kit well
  assert.ok(num(own(t, `${W}/equipment_select_model`, 'position'), 'x') >= w && kitIs(own(t, `${W}/equipment_select_model/Background`, 'quadTextureSprite'), 'well'));
});

const ROSTER = 'interface/building_roster/building_roster.gui', ROSTER_ITEM = 'interface/building_roster/building_roster_item.gui', ROSTER_LORD = 'interface/building_roster/naval_leader_module.gui';

test("The Admiralties in the fleet card's form: under the bar, rows of the fleet card's width beside the slider, the chosen row the thin gilt line, the sea-lord in a seat under his portrait", { skip: !existsSync(`${GAME}/${ROSTER}`) }, () => {
  const files = militaryOverrides().files, w = files.get(ROSTER), r = files.get(ROSTER_ITEM), m = files.get(ROSTER_LORD);
  const W = 'building_roster_window', R = 'naval_headquarter_item', M = 'naval_leader_module';
  assert.ok(kitIs(own(w, `${W}/Background`, 'quadTextureSprite'), 'frame'));
  assert.equal(num(own(w, W, 'position'), 'y'), TOP_BAR_HEIGHT, 'under the bar');
  const ww = num(own(w, W, 'size'), 'width'), wh = num(own(w, W, 'size'), 'height');
  assert.ok(wh + TOP_BAR_HEIGHT <= 720, 'fits 1280 x 720 under the bar');
  // the rows: the fleet card's 546, 4 px apart, beside the kit slider, inside the bead
  const LI = `${W}/building_roster_list`, lx = num(own(w, LI, 'position'), 'x'), lw = num(own(w, LI, 'size'), 'width'), ly = num(own(w, LI, 'position'), 'y'), lh = num(own(w, LI, 'size'), 'height');
  const rw = num(own(r, R, 'size'), 'width'), rh = num(own(r, R, 'size'), 'height');
  assert.equal(rw, 546, "the fleet card's width");
  assert.equal(num(own(w, `${LI}/building_roster_gridbox`, 'slotsize'), 'height'), rh + 4, '4 px between the rows');
  assert.ok(lx >= 40 && lx + lw <= ww - 40 && 4 + rw + 18 <= lw && ly + lh <= wh - 54, 'the list inside the bead, a row and the slider side by side');
  assert.equal(own(w, LI, 'verticalScrollbar'), '"zin_kit_vertical_slider"');
  // the row's grounds: the woad at rest, the thin gilt line when chosen; the base glow (a rim on every row) cleared
  assert.ok(kitIs(own(r, `${R}/entry_background`, 'quadTextureSprite'), 'ground'));
  assert.equal(own(r, `${R}/entry_background_selected`, 'spriteType'), '"GFX_zin_taskforce_chosen"');
  assert.equal(own(r, `${R}/header_window/entry_glow`, 'spriteType'), '"GFX_zin_technology_blank"');
  // the sea-lord's seat is drawn before (under) the portrait, and the base frame over the portrait is cleared
  const seat = m.indexOf('name = "econ_hq_sealord_seat"'), portrait = m.indexOf('name = "assign_admiral_button"');
  assert.ok(seat > 0 && seat < portrait, 'the seat under the portrait');
  assert.equal(own(m, `${M}/admiral_button_background`, 'quadTextureSprite'), '"GFX_zin_technology_blank"');
  // the block stands right of the building's seat and inside the row
  const mx = num(own(m, M, 'position'), 'x'), mw = num(own(m, M, 'size'), 'width'), bx = num(own(r, `${R}/building_info`, 'position'), 'x'), bw = num(own(r, `${R}/building_info`, 'size'), 'width');
  assert.ok(mx >= bx + bw + 4 && mx + mw <= rw - 4, "the sea-lord's block between the building's seat and the row's end");
  // each figure 4 px right of its 27 px mark, as on the fleet card
  for (const n of ['attack', 'defense', 'coordination', 'maneuvering']) {
    const S = `${M}/naval_leader_info/stat_background/stat_contents`;
    assert.equal(num(own(m, `${S}/stat_${n}_text`, 'position'), 'x'), num(own(m, `${S}/stat_${n}`, 'position'), 'x') + 27 + 4, n);
  }
  // the experience the sea-lord gains: a mark (the base's ship at half its 51 px) and its figure 4 px right of it, with a hover of its own
  assert.equal(num(own(m, `${M}/experience_gained`, 'position'), 'x'), num(own(m, `${M}/headquarter_bonus_icon`, 'position'), 'x') + 26 + 4);
  assert.ok(DATA.loc[own(m, `${M}/experience_gained`, 'pdx_tooltip').replace(/"/g, '')], 'the figure says what it counts');
});

const VALUE = 'interface/widgets/valueinputwidget.gui';

test("The value input: the kit's square minus and plus either side of a kit well, in the base widget's 118 px, not the base game's round buttons", { skip: !existsSync(`${GAME}/${VALUE}`) }, () => {
  const t = militaryOverrides().files.get(VALUE), W = 'value_input_widget';
  assert.equal(own(t, `${W}/decrease_amount_button`, 'spriteType'), `"${kitSprite('zoom_out')}"`);
  assert.equal(own(t, `${W}/increase_amount_button`, 'spriteType'), `"${kitSprite('zoom_in')}"`);
  assert.ok(!/GFX_zoom_(in|out)"/.test(t), 'no base zoom button is left');
  assert.ok(kitIs(own(t, `${W}/background`, 'quadTextureSprite'), 'well'));
  // 28 px buttons at 0 and 90: the figure's well and its edit box stand between them, 4 px clear of each
  const bx = num(own(t, `${W}/background`, 'position'), 'x'), ex = num(own(t, `${W}/value_edit_box`, 'position'), 'x'), ew = num(own(t, `${W}/value_edit_box`, 'size'), 'x');
  assert.deepEqual([num(own(t, `${W}/decrease_amount_button`, 'position'), 'x'), num(own(t, `${W}/increase_amount_button`, 'position'), 'x')], [0, 90]);
  assert.ok(bx >= 28 + 4 && bx + 54 + 4 <= 90 && ex >= bx && ex + ew <= bx + 54);
});

const DRAFT = 'interface/international_market/marketpurchasedraftwindow.gui';

test('Draft of a Purchase: the add-to-fair popup\'s frame and side well, two columns under the list inside the bead, the answer on a band, Send the lit tablet', { skip: !existsSync(`${GAME}/${DRAFT}`) }, () => {
  const t = militaryOverrides().files.get(DRAFT), a = militaryOverrides().files.get(ADDFAIR), W = 'market_purchase_draft_window', S = `${W}/subsidy_draft`;
  assert.equal(own(t, W, 'size'), own(a, 'add_equipment_to_international_market_window', 'size'), 'one size for the two popups');
  assert.equal(own(t, W, 'position'), own(a, 'add_equipment_to_international_market_window', 'position'), 'and one place');
  const w = num(own(t, W, 'size'), 'width'), h = num(own(t, W, 'size'), 'height');
  assert.ok(kitIs(own(t, `${W}/Background`, 'quadTextureSprite'), 'frame') && kitIs(own(t, `${S}/background`, 'quadTextureSprite'), 'well'));
  assert.ok(num(own(t, S, 'position'), 'x') >= w, 'the subsidies stand off the frame\'s right side');
  // the two columns and the list stand inside the bead (40 px in), the columns side by side
  const box = n => [num(own(t, `${W}/${n}`, 'position'), 'x'), num(own(t, `${W}/${n}`, 'position'), 'y'), num(own(t, `${W}/${n}`, 'size'), 'width'), num(own(t, `${W}/${n}`, 'size'), 'height')];
  const list = box('equipments_grid_container'), left = box('cost_allocation'), right = box('factories_and_deliveries');
  for (const [x, , bw] of [list, left, right]) assert.ok(x >= 40 && x + bw <= w - 40);
  assert.ok(left[1] >= list[1] + list[3] && left[0] + left[2] <= right[0], 'the full price left of the deliveries, both under the list');
  // the answer's band under both columns, the foot under the band, all above the bead's foot
  const band = /name = "econ_draft_reply_band"\s+position = \{ x = (\d+) y = (\d+) \}\s+size = \{ width = (\d+) height = (\d+)/.exec(t).slice(1).map(Number);
  const fy = num(own(t, `${W}/send_button`, 'position'), 'y');
  assert.ok(band[1] >= Math.max(left[1] + left[3], right[1] + right[3]) && fy >= band[1] + band[3] + 8 && fy + 32 + 8 <= h - 54);
  assert.ok(kitIs(own(t, `${W}/send_button`, 'quadTextureSprite'), 'tablet_lit') && kitIs(own(t, `${W}/cancel_button`, 'quadTextureSprite'), 'tablet'));
  assert.equal(own(t, 'market_draft_equipment_entry/selection_button', 'spriteType'), `"${kitSprite('close_small')}"`);
});

const AIR = 'interface/airselectionview.gui';

test('The air wing panel: one column of the toolbar\'s width, fourteen missions filling it, every mission glyph at one place, the rows\' controls inside the row', { skip: !existsSync(`${GAME}/${AIR}`) }, () => {
  const t = militaryOverrides().files.get(AIR), V = 'air_selection_view', B = 'airbase_selection_item', A = 'airwing_selection_item';
  const tb = own(t, `${V}/air_wing_toolbar`, 'size'), w = num(tb, 'width'), x0 = num(own(t, `${V}/air_wing_toolbar`, 'position'), 'x');
  // the head: the mission line, then the toolbar, then the list, with no gap; all one width
  const my = num(own(t, `${V}/mission_toolbar`, 'position'), 'y'), mh = num(own(t, `${V}/mission_toolbar`, 'size'), 'height');
  const ty = num(own(t, `${V}/air_wing_toolbar`, 'position'), 'y'), ly = num(own(t, `${V}/air_selection`, 'position'), 'y');
  assert.deepEqual([my + mh, ty + num(tb, 'height')], [ty, ly], 'the mission line, the toolbar and the list follow each other');
  for (const n of ['mission_toolbar', 'air_wing_toolbar', 'air_selection']) assert.equal(num(own(t, `${V}/${n}`, 'position'), 'x'), x0, `${n} starts the column`);
  assert.equal(num(own(t, `${V}/air_selection`, 'size'), 'x'), w);
  for (const n of [B, A]) assert.equal(num(own(t, n, 'size'), 'width'), w, `${n} is the column's width`);
  // the engine makes the mission bar its grid's x on both sides and a slot for each mission: fourteen fill the column
  const gx = num(own(t, `${V}/mission_toolbar/missions_grid`, 'position'), 'x'), slot = num(own(t, `${V}/mission_toolbar/missions_grid`, 'slotsize'), 'width');
  assert.equal(2 * gx + 14 * slot, w);
  const places = new Set([0, 1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(m => own(t, `air_mission_entry_${m}/icon`, 'position')));
  assert.equal(places.size, 1, 'one place for every mission glyph');
  // the priorities keep the base height and offset over the mission line (the engine may count on both), and take the column's width
  const pr = `${V}/mission_toolbar/strategic_air_priorities_window`;
  assert.deepEqual([num(own(t, pr, 'position'), 'y'), num(own(t, pr, 'size'), 'height'), num(own(t, pr, 'size'), 'width')], [-75, 84, w]);
  // a wing's row: the kit lane's two-frame row at the column's width; the name clear of the army's shield, which the base name ran under
  assert.equal(own(t, `${A}/btn_bg`, 'spriteType'), '"GFX_zin_air_wing_row"');
  const nx = num(own(t, `${A}/unit_name`, 'position'), 'x'), nw = Number(own(t, `${A}/unit_name`, 'maxWidth'));
  assert.ok(nx + nw <= num(own(t, `${A}/army_attachment_button`, 'position'), 'x'), 'the name ends before the shield');
  assert.ok(nw >= 144, 'room for a name of 144 px in the 18 px face');
  // a row's own close: the kit's small close, its right edge under the toolbar's close
  const cx = num(own(t, `${V}/air_wing_toolbar/btn_close`, 'position'), 'x') + 32;
  for (const n of [B, A]) {
    assert.equal(own(t, `${n}/btn_close`, 'spriteType'), `"${kitSprite('close_small')}"`);
    assert.equal(num(own(t, `${n}/btn_close`, 'position'), 'x') + 18, cx, `${n}: the close under the toolbar's`);
  }
  assert.ok(kitIs(own(t, `${B}/btn_bg`, 'quadTextureSprite'), 'band'), 'a base\'s row is a heading on the kit band');
});

// Craft's new arms line (b27 d60: the reskin's gold rope round a charcoal half-slab, 500 x 108): the work line's form and size, the gear
// in the same well, the two size buttons side by side inside the row's right end
test("Craft: the new arms line is a work line's row, its gear well where the line has it, both size buttons inside the row", { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const t = militaryOverrides().files.get(CRAFT), N = 'production_military_new_line_entry', M = 'production_military_line_entry';
  assert.equal(own(t, N, 'size').replace(/\s+/g, ' '), own(t, M, 'size').replace(/\s+/g, ' '), 'one size');
  const w = num(own(t, N, 'size'), 'width'), h = num(own(t, N, 'size'), 'height');
  assert.ok(kitIs(own(t, `${N}/Background`, 'quadTextureSprite'), 'row'));
  assert.equal(own(t, `${N}/equipment_button`, 'position'), own(t, `${M}/equipment_button`, 'position'));
  assert.ok(kitIs(own(t, `${N}/equipment_button`, 'quadTextureSprite'), 'well'));
  const [x5, x10] = ['btn_x5', 'btn_x10'].map(b => [num(own(t, `${N}/${b}`, 'position'), 'x'), num(own(t, `${N}/${b}`, 'position'), 'y')]);
  assert.ok(x5[0] + 76 < x10[0] && x10[0] + 76 <= w - 8, 'side by side, 8 px inside the right end');
  for (const [, y] of [x5, x10]) assert.ok(y >= 0 && y + 38 <= h, 'inside the row');
});

const LEDGER = 'interface/countryintelledger.gui', DIPLO = 'interface/countrydiplomacyview.gui';

// The intel ledger, tranche 2 (the lead, 18 November 2026, from b27 d64 to d67): the engine draws it in the diplomacy window's
// intel_ledger_container, which runs from y 151 to the window's foot, the window's width; the frame's bead stands 40 px in.
test('The intel ledger: the tabs fill the box inside the bead, the panels one well under them ending over the foot\'s tablets, no ground in a panel but a figure\'s well, marks beside their wells, content clear of the scrollbar, quiet rows, a flat share pie', { skip: !existsSync(`${GAME}/${LEDGER}`) }, () => {
  const files = militaryOverrides().files, t = files.get(LEDGER), d = files.get(DIPLO);
  const V = 'country_intel_ledger_view', T = `${V}/tabbed_panels_container`, BOX = [40, 560], CLEAR = '"GFX_tiled_window_transparent"';
  assert.match(own(d, 'countrydiplomacyview/intel_ledger_container', 'position'), /x = 0 y = 151/);
  // the view ends 6 px over Open Country List and Open Logistics (the window's height less 90, both tabs)
  const footUp = -num(own(d, 'countrydiplomacyview/country_info/back_button', 'position'), 'y');
  assert.equal(-num(own(d, 'countrydiplomacyview/country_info/logistics_button', 'position'), 'y'), footUp);
  assert.equal(num(own(t, V, 'margin'), 'bottom'), footUp + 6, 'the ledger ends 6 px over the foot\'s tablets');
  // the four tabs side by side from the bead's left to its right, at the box's top
  const tabs = ['economy_tab_frame', 'army_tab_frame', 'navy_tab_frame', 'air_tab_frame'];
  let x = BOX[0], tabFoot;
  for (const f of tabs) {
    const p = own(t, `${T}/${f}`, 'position'), s = own(t, `${T}/${f}`, 'size');
    assert.equal(num(p, 'x'), x, `${f} follows the one before`);
    x += num(s, 'width'); tabFoot = num(p, 'y') + num(s, 'height');
    assert.ok(num(p, 'y') >= 27, `${f} under the diplomacy tabs`);
  }
  assert.equal(x, BOX[1], 'the tabs fill the box');
  // the kit lane's strips (the base strips keep their 130 x 60 and 258 x 42 frames): the realm tabs at rest then open, Hosts and Stockpile open first
  for (const f of tabs) assert.equal(own(t, `${T}/${f}/tab_button`, 'quadTextureSprite'), '"GFX_zin_ledger_tab"', f);
  for (const b of ['armies_tab_button', 'equipment_tab_button']) assert.equal(own(t, `${T}/army_panel/${b}`, 'quadTextureSprite'), '"GFX_zin_ledger_tab_large"', b);
  // a panel: inside the bead under the tabs, on one kit well, every block inside it without a ground of its own
  for (const p of ['economy_panel', 'army_panel', 'navy_panel', 'air_panel']) {
    const P = `${T}/${p}`;
    assert.equal(num(own(t, P, 'position'), 'x'), BOX[0], p);
    assert.equal(num(own(t, P, 'size'), 'width'), BOX[1] - BOX[0], p);
    assert.equal(num(own(t, P, 'position'), 'y'), tabFoot + 6, `${p} 6 px under the tabs`);
    assert.ok(kitIs(own(t, `${P}/background`, 'quadTextureSprite'), 'well'), `${p} on the kit well`);
  }
  for (const b of ['economy_panel/resource_container', 'economy_panel/first_container', 'army_panel/army_count_panel', 'army_panel/templates', 'army_panel/stockpiles', 'navy_panel/navy_count_panel', 'navy_panel/ship_type_container', 'navy_panel/ships_container', 'air_panel/air_count_panel', 'air_panel/airwing_type_container', 'air_panel/airwings_container'])
    assert.equal(own(t, `${T}/${b}/Background`, 'quadTextureSprite'), CLEAR, `${b} lies on the panel's well`);
  assert.equal(own(t, `${T}/economy_panel/industry_container/Background_2`, 'quadTextureSprite'), CLEAR);
  // the content ends left of the panel's scrollbar (its track at 492 of the 520 px panel) and starts inside the well's 14 px margin
  for (const b of ['economy_panel/resource_container', 'economy_panel/industry_container', 'army_panel/templates', 'navy_panel/ships_container']) {
    const x0 = num(own(t, `${T}/${b}`, 'position'), 'x'), w = num(own(t, `${T}/${b}`, 'size'), 'width');
    assert.ok(x0 >= 14 && x0 + w <= 492 - 6, `${b} inside the well's margin and clear of the scrollbar`);
  }
  // the stores' share pie (the lead: a pie is information; K152 forbids round frames, not charts): the lane's flat pie in the kit's
  // colours beside the figure, its base round rim out
  assert.equal(own(t, 'ledger_resource_entry/chart', 'spriteType'), '"GFX_econ_ledger_share_chart"');
  assert.ok(DATA.charts.GFX_econ_ledger_share_chart.colors.length >= 3);
  assert.equal(own(t, 'ledger_resource_entry/mini_piechart_overlay', 'hide'), 'yes');
  const step = num(own(t, 'country_intel_ledger_view/tabbed_panels_container/economy_panel/resource_container/resource_entries', 'slotsize'), 'width');
  assert.ok(7 * step <= num(own(t, `${T}/economy_panel/resource_container`, 'size'), 'width'), 'seven stores in the block');
  // tranche 3 (ledger_concept_a-v2): four sections under headings with a hairline after each; the works as plain lines on the well, each
  // part ending before the next (picture, name, count, damage mark, damage, divider, the counts), the base wells cleared
  for (const h of ['stores', 'means', 'works', 'output']) {
    assert.match(t, new RegExp(`name = "econ_ledger_${h}_head"`), h);
    assert.ok(DATA.loc[`ECON_LEDGER_${h.toUpperCase()}`], `${h} heading text`);
  }
  const F = `${T}/economy_panel/industry_container/industry_factory_container`, at = (p, k) => num(own(t, p, 'position'), k), mw = p => Number(own(t, p, 'maxWidth'));
  for (const [s, size] of [['civil', 'civil'], ['mil', 'military'], ['naval', 'naval']]) {
    const count = `${F}/estimated_${size}_industry_size`, rate = `${F}/${s}_industry_damaged_rate`;
    assert.ok(at(`${F}/estimated_${s}_industry_icon`, 'x') + 51 < at(`${F}/econ_ledger_works_${s}_name`, 'x'), `${s}: the name after the picture`);
    assert.ok(at(`${F}/econ_ledger_works_${s}_name`, 'x') + mw(`${F}/econ_ledger_works_${s}_name`) <= at(count, 'x'), `${s}: the count after the name`);
    assert.ok(at(count, 'x') + mw(count) < at(`${F}/${s}_industry_damaged_icon`, 'x'), `${s}: the damage mark after the count`);
    assert.ok(at(`${F}/${s}_industry_damaged_icon`, 'x') + 32 <= at(rate, 'x'), `${s}: the damage figure after its mark`);
    assert.ok(at(rate, 'x') + mw(rate) < at(`${F}/econ_ledger_works_${s}_divider`, 'x'), `${s}: the divider after the damage`);
    for (const b of [`estimated_${s}_industry_bg`, `${s}_industry_damaged_bg`]) assert.equal(own(t, `${F}/${b}`, 'quadTextureSprite'), CLEAR, b);
  }
  const C = `${T}/economy_panel/industry_container/equipment_container`;
  for (const n of ['eq', 'armor', 'air', 'capital', 'screen', 'other_ship']) {
    // the 39 px icon art at 2/3 (26 px), then 1 px, then the 40 px figure box: the box holds the longest range, "42-120" (38 px in hoi_16mbs), with 2 px
    assert.equal(at(`${C}/${n}_icon`, 'x') + 26 + 1, at(`${C}/${n}_text`, 'x'), n);
    assert.ok(at(`${C}/${n}_icon`, 'x') > at(`${F}/econ_ledger_works_mil_divider`, 'x'), `${n} after the divider`);
  }
  // the three pairs of a row on one step, each figure ending before the next mark
  for (const row of [['eq', 'armor', 'air'], ['capital', 'screen', 'other_ship']]) {
    const xs = row.map(n => at(`${C}/${n}_icon`, 'x'));
    assert.equal(xs[1] - xs[0], xs[2] - xs[1], `${row} on one step`);
    assert.ok(at(`${C}/${row[0]}_text`, 'x') + mw(`${C}/${row[0]}_text`) <= xs[1], `${row}: the figure ends before the next mark`);
    assert.ok(xs[2] + 27 + mw(`${C}/${row[2]}_text`) <= 472, `${row}: inside the content`);
  }
  // a host's, a store's, a ship's or a wing's row: the quiet row (no ground, a hairline under it) inside its list's scrollbar; a class of
  // ships or a wing's kind heads its rows on the kit band
  for (const r of ['ledger_template_entry', 'ledger_equipment_stockpile_entry', 'ledger_ship_entry', 'ledger_airwing_entry']) {
    assert.equal(own(t, `${r}/Background`, 'quadTextureSprite'), CLEAR, r);
    assert.ok(num(own(t, r, 'size'), 'width') <= 486 - 18, `${r} inside the list's scrollbar`);
    assert.match(t, new RegExp(`name = "econ_ledger_${r}_line"`), `${r} has its hairline`);
  }
  for (const h of ['ledger_ship_header_entry', 'ledger_airwing_header_entry']) assert.ok(kitIs(own(t, `${h}/entry_bg`, 'quadTextureSprite'), 'band'), h);
});

// The intel ledger's estimates are ranges ("45-120": 37 px in hoi_16mbs; the offline render of 24 November 2026 flagged six 34 px boxes and
// three 30 px ones, which the 18 px face cut at 42 and 43 px; the lead: a range of that length is certain). Every estimate and trade box holds
// "45-120" and "42-120", the longest ranges the base game's own placeholders show, with 2 px of slack in its face.
test('the intel ledger: every estimate box holds "45-120" and "42-120" with 2 px to spare, and the row still fits', { skip: !existsSync(`${GAME}/${LEDGER}`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const t = militaryOverrides().files.get(LEDGER), I = 'country_intel_ledger_view/tabbed_panels_container/economy_panel/industry_container';
  const boxes = [...['civil', 'military', 'naval'].map(n => `${I}/industry_factory_container/estimated_${n}_industry_size`), `${I}/factory_trade_text`, ...['eq', 'armor', 'air', 'capital', 'screen', 'other_ship'].map(n => `${I}/equipment_container/${n}_text`)];
  for (const b of boxes) {
    const font = own(t, b, 'font').replace(/"/g, ''), f = await faceFont(font);
    for (const range of ['45-120', '42-120']) assert.ok(f.width(range) + 2 <= Number(own(t, b, 'maxWidth')), `${b}: "${range}" is ${f.width(range)} px in ${font}, the box ${own(t, b, 'maxWidth')}`);
  }
  // the damage figures hold "100%" the same way
  for (const n of ['civil', 'mil', 'naval']) {
    const b = `${I}/industry_factory_container/${n}_industry_damaged_rate`, f = await faceFont(own(t, b, 'font').replace(/"/g, ''));
    assert.ok(f.width('100%') + 2 <= Number(own(t, b, 'maxWidth')), `${n} damage figure`);
  }
});

test('every economy window opens under the top bar at its height, read from the kit (K174), never a written number', () => {
  const files = militaryOverrides().files;
  for (const [rel, o] of Object.entries(DATA.overrides)) {
    if (!existsSync(`${GAME}/${rel}`)) continue;
    // a popup in the screen's middle says so (`centred`) and is anchored there, as the base game anchors it
    for (const root of o.centred ?? []) assert.match(own(files.get(rel), root, 'Orientation') ?? own(files.get(rel), root, 'orientation') ?? '', /^"?center"?$/i, `${rel} ${root} is centred`);
    if (o.centred?.length && !o.underTopBar) continue;
    if (o.widget) continue;   // a template the engine sets inside other windows
    assert.ok(o.underTopBar?.length, `${rel} names its windows`);
    for (const root of o.underTopBar) for (const k of ['position', 'show_position']) {
      const v = own(files.get(rel), root, k);
      if (v) assert.equal(num(v, 'y'), TOP_BAR_HEIGHT, `${rel} ${root} ${k}`);
    }
  }
});

test('every economy window keeps every name of its vanilla file (the build ui check 8), and each file parses whole', () => {
  const files = militaryOverrides().files;
  const mine = new Map(Object.keys(DATA.overrides).filter(rel => existsSync(`${GAME}/${rel}`)).map(rel => [rel, Buffer.from(files.get(rel), 'latin1')]));
  assert.ok(mine.size, 'the installed game holds the vanilla files');
  const r = checkOverrides({ files: mine });
  assert.deepEqual(r.problems.map(p => p.message), []);
  for (const [rel, bytes] of mine) for (const [i, line] of bytes.toString('latin1').split(String.fromCharCode(10)).entries()) {
    const code = line.replace(/#.*/, '');
    assert.equal((code.match(/"/g) ?? []).length % 2, 0, `${rel}:${i + 1} has an unpaired quote: ${line.trim()}`);
  }
  for (const rel of mine.keys()) assert.ok(elementNames(files.get(rel)).size > (DATA.overrides[rel].widget ? 4 : 10), rel);   // a widget is a handful of elements
});

// The kit lane's layout lint (K181, lib/gui_lint.mjs) over every economy window. Each waiver names a place the lint cannot read (a picture
// the engine fills in place of a stand-in, a flag on its plate); a waiver that matches nothing fails.
const ON_BAR = 'the figure is written on the production bar, which fills behind the text column, as the base game draws it';
const ON_BUTTON = 'the figure is written on its own button, which is its ground';
const TUTORIAL = "the tutorial's highlight, shown only in the tutorial";
const LINT_WAIVERS = {
  'interface/countryintelledger.gui': [
    ...['min_y_value', 'min_x_value', 'max_x_value'].map(element => ({ rule: 'L6', element, reason: "the chart's axis figures hang from its lower edge (LOWER orientation, as the base game sets them), in the chart block's room under the chart" })),
  ],
  'interface/countryproductionlineview.gui': [
    { rule: 'L5', element: 'variant', reason: "a gear picker row's ground is the engine's selection button, as large as the row; the variant scroll stands on it at the row's end, as the base game sets it" },
    { rule: 'L6', element: 'ship_button', reason: "the engine fills it with the ship's battle picture, at most 96 x 22, centred at 80, 17 (y 6 to 28 of the 41 px row); the 64 px transparent stand-in is never seen" },
    { rule: 'L1', element: 'creator_flag', reason: "the maker's flag sits on the equipment plate's lower left corner, not in the line's second tier" },
    { rule: 'L1', element: 'progressbar', reason: "measured against the maker's flag on the equipment plate; the efficiency icon of the tier stands on the bar's top (test below)" },
    ...['speed', 'total_need', 'ship_name'].map(element => ({ rule: 'L5', element, reason: ON_BAR })),
    { rule: 'L5', element: 'deploy_name', reason: "the deploy target's name is written on its deploy button (ship lines) or under the bar's text (railway guns), as the base game draws it" },
    ...['econ_craft_new_arms_label', 'econ_craft_new_mounts_label', 'econ_craft_new_wings_label', 'econ_craft_new_ships_label'].map(element => ({ rule: 'L5', element, reason: TUTORIAL })),
  ],
  'interface/countryconstructionsview.gui': [
    { rule: 'L5', element: 'queued', reason: "the queued count sits on the building picture's foot, as the base game draws it" },
    { rule: 'L5', element: 'factories', reason: "the workshop count stands on the engine's working mark (the pick and hammer that moves while a work is built)" },
  ],
  'interface/countrydeploymentview.gui': [
    { rule: 'L6', element: 'counter', reason: "the engine fills it with the template's 76 x 42 division symbol (5 to 81, 16 to 58 of the 72 px row); the 64 px transparent stand-in is never seen" },
    { rule: 'L6', element: 'template_icon', reason: "the engine fills it with the template's 76 x 42 division symbol (22 to 64 of the 84 px row); the 64 px transparent stand-in is never seen" },
    { rule: 'L6', element: 'templates_grid', reason: "Host Rolls is 608 px tall since 23 November 2026; the grid's 100%% fills from its own place to the list's foot in the engine (kit.md, engine facts), where the lint reads the list's whole height from the grid's place" },
    { rule: 'L5', element: 'series_number', reason: ON_BUTTON + ' (the deploy line button)' },
    { rule: 'L5', element: 'add_limit', reason: ON_BUTTON + ' (the add button carries its limit)' },
  ],
  'interface/countryarmyview.gui': [
    { rule: 'L2', element: 'theatre', reason: "the host's name box holds two lines (32 px) beside the theatre's one line (15 px) and the group line under it: long host names wrap instead of being cut" },
  ],
  'interface/countrytradeview.gui': [
    { rule: 'L3', element: 'econ_trade_count_rule_2', reason: "the summary's dividers part its four groups (guild workshops, folk wares, hired workshops, free), which are of unequal width; each divider stands midway between two groups" },
  ],
  'interface/countrylogisticsview.gui': [],
  'interface/international_market/marketaccessoverviewwindow.gui': [],
  'interface/international_market/edit_market_stockpile_window.gui': [],
  'interface/airselectionview.gui': [
    { rule: 'L5', element: 'permission_wings_count', reason: 'the wings a foreign base allows stand where the standing mission area\'s box stands on our own bases: the engine shows one of the two' },
    { rule: 'L2', element: 'reinf_btn', reason: 'the reinforce button\'s texture is 30 px, the wing picture\'s 31; both stand on the control line' },
    { rule: 'L1', element: 'priority', reason: 'the priority mark stands on the reinforce button, not in line with the wing\'s picture' },
    { rule: 'L1', element: 'armies_count_box', reason: 'the count of armies is written on the army\'s shield' },
    { rule: 'L5', element: 'armies_count_box', reason: 'the count of armies is written on the army\'s shield' },
    { rule: 'L5', element: 'count', reason: ON_BUTTON + ' (the reinforce button); also the rocket row\'s count on its launch button, in the base layout' },
    ...['select_all_wings_btn', 'btn_close', 'btn_select_half', 'btn_hold', 'btn_unassign'].map(element => ({ rule: 'L2', element, reason: 'the kit lane\'s toolbar: its glyph plates are 31 px and select all and the kit close 32' })),
    // the file's windows this pass leaves in the base layout (economy_windows.md, The air wing panel: left in the file)
    { rule: 'L5', element: 'plane_name', reason: 'the quick-raise picker, in the base layout: left for the file\'s next pass' },
    ...[['L1', 'btn_close'], ['L5', 'unit_name'], ['L6', 'count'], ['L2', 'select_missile_button'], ['L1', 'select_missile_button'], ['L1', 'unit_name'], ['L1', 'mission_state'], ['L1', 'select_wing'], ['L5', 'mission_state']]
      .map(([rule, element]) => ({ rule, element, reason: 'the rocket sites\' and gun emplacements\' rows, in the base layout: left for the file\'s next pass' })),
  ],
  'interface/widgets/valueinputwidget.gui': [],
  'interface/building_roster/building_roster.gui': [],
  'interface/building_roster/building_roster_item.gui': [
    { rule: 'L6', element: 'entry_glow', reason: "the row's glow is cleared (the blank sprite stands in for it); its size is the blank's, which is never seen" },
  ],
  'interface/building_roster/naval_leader_module.gui': [],
  'interface/widgets/equipmentcategoryfilterswidget.gui': [],
  'interface/equipmentupgradedesignerwindow.gui': [
    { rule: 'L5', element: 'level', reason: "the base game's upgrade tracks (the land, air and sea views), in the base layout: no gear of ZIN has an upgrade to show on them" },
  ],
  'interface/international_market/marketpurchasableequipmentwindow.gui': [],
  'interface/international_market/marketequipmentstockpilewindow.gui': [],
  'interface/international_market/marketpurchasedraftwindow.gui': [
    { rule: 'L1', element: 'mio_icon', reason: "the maker's mark sits on the gear picture's lower left corner, not in line with the picture" },
  ],
  'interface/international_market/addequipmenttomarketwindow.gui': [
    { rule: 'L1', element: 'mio_icon', reason: "the maker's mark sits on the gear picture's lower left corner, not in line with the picture" },
  ],
};
const inlineConstants = text => { const c = Object.fromEntries([...text.matchAll(/^@(\w+)\s*=\s*(-?[\d.]+)/gm)].map(m => [m[1], m[2]])); return text.replace(/@(\w+)/g, (m, k) => c[k] ?? m); };

test('every economy window passes the layout lint (L1 to L8), with a reason for each place the lint cannot read', { skip: !existsSync(`${GAME}/${CRAFT}`) }, async () => {
  const files = militaryOverrides().files, staged = new Staged(); staged.loc('zin_economy_windows', DATA.loc); await buildKit(staged);
  for (const rel of Object.keys(DATA.overrides)) staged.add(rel, Buffer.from(files.get(rel), 'latin1'));
  buildEconomyGfx(staged);
  const sprites = spriteIndex({ staged: staged.files }), strings = locStrings({ staged: staged.files });
  // a sized kit sprite is drawn at the size its corneredTileSpriteType gives, as a plain sprite is (the lint measures no cornered sprite)
  for (const m of staged.files.get(ECONOMY_GFX).toString('utf8').matchAll(/name = "(GFX_econ_\w+?_(\d+)x(\d+))"/g)) sprites.set(m[1], { kind: 'sprite', frames: 1, w: Number(m[2]), h: Number(m[3]) });
  const out = [];
  for (const rel of Object.keys(DATA.overrides)) {
    const waive = LINT_WAIVERS[rel] ?? [];
    for (const w of waive) assert.ok(w.reason, `${rel} ${w.rule} ${w.element} gives its reason`);
    const all = await lintGui(inlineConstants(files.get(rel)), { file: rel, sprites, strings });
    const open = all.filter(f => !waive.some(w => w.rule === f.rule && w.element === f.element));
    for (const w of waive) assert.ok(all.some(f => f.rule === w.rule && f.element === w.element), `${rel}: the waiver ${w.rule} ${w.element} is stale`);
    out.push(...open);
  }
  assert.equal(formatFindings(out), '');
});

test("Craft: the military lines' efficiency icon stands on the production bar's top, and the add and subtract buttons are one height", { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const t = militaryOverrides().files.get(CRAFT);
  for (const f of ['production_military_line_entry', 'production_military_line_entry_collapsed']) assert.equal(num(own(t, `${f}/efficiency_icon`, 'position'), 'y'), num(own(t, `${f}/progressbar`, 'position'), 'y'), f);
  for (const f of ['production_military_line_entry', 'production_naval_line_entry', 'production_ship_refit_line_entry', 'production_railway_gun_line_entry']) for (const k of ['1x', '5x', '10x']) {
    assert.equal(own(t, `${f}/factories_add_${k}`, 'scale'), '0.96', `${f} add ${k}: 26 px at 0.96 is the 25 px of the subtract buttons`);
    assert.equal(num(own(t, `${f}/factories_add_${k}`, 'position'), 'y'), num(own(t, `${f}/factories_sub_${k}`, 'position'), 'y'), `${f} ${k}`);
  }
});

// The keys each element type takes, as the installed game's own .gui files write them (build 12: the engine refused `size` in an iconType
// and a `size` of width and height in a background). Every key the economy windows write must be one the base game writes in that type,
// and a size in the form (x and y, or width and height) the base game writes for that type.
function guiKeyForms(texts) {
  const keys = new Map(), forms = new Map();
  const walk = entries => {
    for (const e of entries) {
      if (!Array.isArray(e.v)) continue;
      const type = String(e.k).toLowerCase();
      if (!keys.has(type)) keys.set(type, new Set());
      for (const c of e.v) {
        if (!c.k) continue;
        const k = String(c.k).toLowerCase();
        keys.get(type).add(k);
        if (k === 'size' && Array.isArray(c.v)) {
          if (!forms.has(type)) forms.set(type, new Set());
          forms.get(type).add(c.v.some(x => String(x.k).toLowerCase() === 'x') ? 'x y' : 'width height');
        }
      }
      walk(e.v);
    }
  };
  for (const t of texts) walk(parse(scriptText(t)));
  return { keys, forms };
}
const guiFiles = dir => readdirSync(dir, { withFileTypes: true }).flatMap(d => (d.isDirectory() ? guiFiles(path.join(dir, d.name)) : d.name.endsWith('.gui') ? [path.join(dir, d.name)] : []));

test('every key the economy windows write is one the base game writes in that element type, sizes in its form', { skip: !existsSync(`${GAME}/${CRAFT}`) }, () => {
  const vanilla = guiKeyForms(guiFiles(`${GAME}/interface`).map(f => readFileSync(f)));
  const files = militaryOverrides().files, bad = [];
  for (const rel of Object.keys(DATA.overrides)) {
    const ours = guiKeyForms([Buffer.from(files.get(rel), 'latin1')]);
    for (const [type, keys] of ours.keys) {
      if (!vanilla.keys.has(type)) continue;   // a name block, a guiTypes root and the like
      for (const k of keys) if (!vanilla.keys.get(type).has(k)) bad.push(`${rel}: ${type} takes no ${k}`);
    }
    for (const [type, forms] of ours.forms) for (const f of forms) if (!vanilla.forms.get(type)?.has(f)) bad.push(`${rel}: ${type} gives its size as ${vanilla.forms.get(type) ? [...vanilla.forms.get(type)].join(' or ') : 'nothing'}, not ${f}`);
  }
  assert.deepEqual(bad, []);
});

test('a kit piece an icon draws at a size of its own is a sized sprite, defined from the kit\'s own definition after the kit', async () => {
  // the layout writes the sized name and no size line, and refuses a size an icon or a background cannot take
  const gui = 'guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "w"\n\t\tsize = { width = 100 height = 100 }\n\t\ticonType = {\n\t\t\tname = "plate"\n\t\t\tspriteType = "GFX_old"\n\t\t}\n\t\tbackground = {\n\t\t\tname = "bg"\n\t\t\tquadTextureSprite = "GFX_old"\n\t\t}\n\t}\n}\n';
  const t = applyLayout(gui, { layout: { 'w/plate': { spriteType: null, quadTextureSprite: 'kit:band', size: '{ width = 300 height = 32 }' } } });
  assert.match(t, /name = "plate"\n\t+quadTextureSprite = "GFX_econ_band_300x32"/);
  assert.doesNotMatch(t.slice(t.indexOf('"plate"'), t.indexOf('"bg"')), /size/);
  assert.throws(() => applyLayout(gui, { layout: { 'w/bg': { size: '{ width = 300 height = 32 }' } } }), /container's size/);
  assert.throws(() => applyLayout(gui, { layout: { 'w/plate': { quadTextureSprite: 'GFX_x', size: '{ width = 3 height = 3 }' } } }), /only a kit piece/);
  assert.throws(() => sizedKitSprite('close', 30, 30), /plain sprite/);
  // every sized name the windows draw is defined, as the kit piece's corneredTileSpriteType with that size
  const files = militaryOverrides().files, staged = new Staged(); await buildKit(staged);
  for (const [rel, text] of files) staged.add(rel, Buffer.from(text, 'latin1'));   // every lane's windows take the sized pieces
  const { sprites } = buildEconomyGfx(staged), gfx = staged.files.get(ECONOMY_GFX).toString('utf8');
  const used = new Set([...files.values()].flatMap(x => [...x.matchAll(/GFX_econ_[a-z_]+?_\d+x\d+(?:_ground)?(?![A-Za-z0-9_])/g)].map(m => m[0])));
  assert.equal(sprites, used.size);
  for (const name of used) {
    const [, key, w, h, ground] = /^GFX_econ_([a-z_]+?)_(\d+)x(\d+)(_ground)?$/.exec(name), at = gfx.indexOf(`name = "${name}"`);
    assert.ok(at > 0, `${name} is defined`);
    const block = gfx.slice(gfx.lastIndexOf('corneredTileSpriteType', at), gfx.indexOf('\n\t}', at) + 3);
    assert.match(block, new RegExp(`size = \{ x = ${w} y = ${h} \}`), name);
    assert.match(block, /texturefile = "[^"]+"[\s\S]*borderSize/, `${name} keeps the ${key} piece's texture and border`);
    // a container's ground draws its copy without the button-state effect (the fourteenth build drew it without its rim)
    if (ground) assert.doesNotMatch(block, /effectFile/, name);
  }
});

// The capture of 23 November 2026 (Craft): the column dividers drew the horizontal rule (border 24 x 2) at 2 px wide, and the engine laid its
// 24 px ends anyway: two pale 48 px blocks over the figures and the labels. No element of the economy or military layouts draws a rule
// across its own axis or a cornered kit piece smaller than one of its borders; the dividers take the upright rule.
test('every sized kit piece of the economy windows holds both its borders (no rule drawn across its own ends)', () => {
  const data = loadEconomyWindows(), bad = [];
  const walk = o => { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') {
    const m = typeof o.sprite === 'string' && /^kit:([a-z_]+)$/.exec(o.sprite);
    if (m && Array.isArray(o.size)) { const r = sizedTooSmall(m[1], o.size[0], o.size[1]); if (r) bad.push(`${o.name}: ${r}`); }
    Object.values(o).forEach(walk); } };
  walk(data);
  // the military windows' layouts draw the same sized kit pieces (the naval battle's column dividers were the same upright rule)
  walk(JSON.parse(readFileSync(new URL('./data/ui/military_ui.json', import.meta.url), 'utf8')));
  assert.deepEqual(bad, []);
  assert.match(sizedTooSmall('rule', 2, 46) ?? '', /drawn upright/, 'negative: the horizontal rule at 2 px wide is caught');
  assert.equal(sizedTooSmall('rule_v', 4, 46), null);
});
