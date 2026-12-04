// Lane W3 (UI overhaul): the Chronicle sprites and overrides of the focus tree, research and technology tree windows
// (modules/ui_research.mjs) and the technology tree window's tab row and titles (lib/tech_tree_gui.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';
import { loadResearchUi, buildResearchSprites, overrideText, researchGfx, tabSprite, gateSprite } from './modules/ui_research.mjs';
import { techTreeGui, TAB_X0, TAB_STEP, TITLE_Y } from './lib/tech_tree_gui.mjs';
import { FOLDER_FILES } from './modules/technologies.mjs';
import { OVERRIDE_FILES } from './lib/ui_plan.mjs';

const spec = loadResearchUi();
const FOLDERS = Object.keys(FOLDER_FILES);
const GATES = ['rocket_site', 'mega_gun', 'nuclear_reactor', 'nuclear_reactor_heavy_water', 'commercial_reactor', 'fuel_silo', 'synthetic_refinery'].map(k => ({ key: `zin_tech_gate_${k}`, short: `gate_${k}` }));
const names = text => new Set([...text.matchAll(/name\s*=\s*"?([A-Za-z0-9_]+)"?/g)].map(m => m[1]));
const design = JSON.parse(readFileSync(new URL('./data/ui/design_system.json', import.meta.url), 'utf8'));

let built;
const sprites = async () => (built ??= await buildResearchSprites({ folders: FOLDERS, gates: GATES }));

test('Every folder of the technology tree and every Sealed Work has an emblem cell, and the cell subjects are recorded', () => {
  for (const f of FOLDERS) assert(spec.emblems.keys.includes(f), f);
  for (const g of GATES) assert(spec.emblems.keys.includes(g.short), g.short);
  for (const k of spec.emblems.keys) assert(spec.emblems.subjects[k], `${k} has a subject`);
  assert.equal(spec.emblems.keys.length, spec.emblems.cols * spec.emblems.rows);
});

test('The tabs are two-frame 182 x 61 pictures, the Sealed Works 64 x 64 medallions, and nothing is enlarged', async () => {
  const { sprites: list } = await sprites();
  for (const f of FOLDERS) {
    const s = list.find(x => x.name === tabSprite(f));
    assert(s, f);
    assert.deepEqual([s.img.w, s.img.h, s.frames], [182, 61, 2], f);
  }
  for (const g of GATES) {
    const s = list.find(x => x.name === gateSprite(g.key));
    assert.deepEqual([s.img.w, s.img.h], [64, 64], g.key);
    assert.equal(s.img.data[3], 0, `${g.key} corner is clear (round matte)`);
  }
  for (const s of list) for (const op of s.ops) { const m = /reduce ([\d.]+)/.exec(op); if (m) assert(Number(m[1]) <= 1, `${s.name}: ${op}`); }
  const gfx = researchGfx(list);
  for (const f of FOLDERS) assert(new RegExp(`name = "${tabSprite(f)}"\\n\\t\\ttexturefile = "[^"]+"\\n\\t\\tnoOfFrames = 2`).test(gfx), f);
});

test('The overrides keep every vanilla element name, swap only the listed sprites, and are on the closed list', () => {
  for (const [file, o] of Object.entries(spec.overrides)) {
    assert(OVERRIDE_FILES.includes(file), `${file} is on the closed list`);
    const installed = readFileSync(`${GAME}/${file}`, 'latin1'), out = overrideText(installed, o, file);
    const added = new Set((o.insert ?? []).flatMap(i => i.names));
    assert.deepEqual([...names(out)].filter(n => !added.has(n)).sort(), [...names(installed)].sort(), `${file} keeps its names`);
    for (const from of Object.keys(o.sprites)) {
      const [a, b] = [new RegExp(`"${from}"`, 'g'), new RegExp(`"${from}"`, 'g')];
      assert((installed.match(a) ?? []).length > (out.match(b) ?? []).length, `${file}: ${from} is swapped inside the window`);
    }
    for (const v of Object.values(o.fonts ?? {})) assert(design.fontRoles.window_title.includes(v.font), `${file}: ${v.font} is the window title face`);
  }
  // A missing element or sprite fails loudly.
  assert.throws(() => overrideText(readFileSync(`${GAME}/interface/nationalfocusview.gui`, 'latin1'), { windows: ['nationalfocusview'], sprites: { GFX_no_such_sprite: 'GFX_x' } }, 'x'));
  assert.throws(() => overrideText(readFileSync(`${GAME}/interface/nationalfocusview.gui`, 'latin1'), { windows: ['no_such_window'], sprites: {} }, 'x'));
});

test('The technology tree tab row: picture tabs on the 4 px grid, no two overlapping, every one with its tooltip, the title below the tabs', () => {
  const installed = readFileSync(`${GAME}/interface/countrytechtreeview.gui`, 'latin1');
  const layout = Object.fromEntries(FOLDERS.map(f => [f, { gridboxes: [], rows: [{ y: 0, band: 'start' }], width: 100, height: 100 }]));
  const gui = techTreeGui(installed, { folders: FOLDERS.map(key => ({ key })), layout, tabSprite, blankIcon: 'GFX_zin_technology_blank', board: 'GFX_zin_techtree_board' });
  const tabs = [...gui.matchAll(/buttonType = \{\s*name = "([a-z_]+)_tab"\s*position = \{ x = (\d+) y = 0 \}\s*quadTextureSprite = "([A-Za-z_]+)"\s*frame = 1\s*pdx_tooltip = "([a-z_]+)"/g)];
  assert.equal(tabs.length, FOLDERS.length);
  const [fw] = spec.tabs.frameSize;
  tabs.forEach((m, i) => {
    assert.equal(m[3], tabSprite(m[1]));
    assert.equal(m[4], m[1], 'the tooltip is the folder name key');
    assert.equal(Number(m[2]) % 4, 0, `${m[1]} on the grid`);
    if (i) assert(Number(m[2]) - Number(tabs[i - 1][2]) >= fw, `${m[1]} does not overlap its neighbour`);
  });
  assert.equal(TAB_X0 + TAB_STEP * (FOLDERS.length - 1) + fw <= 1280, true, 'the row fits 1280 px');
  assert(!/buttonText = "zin_/.test(gui), 'no tab carries a squeezed text label');
  assert(!/GFX_tiled_window_2b_border/.test(gui.match(/name = "zin_arms_folder"[^]*?gridbox|name = "zin_arms_folder"[^]*?\n\t\t\}/)[0]), 'the folder board is the generated plate');
  assert(47 + TITLE_Y >= 7 + spec.tabs.frameSize[1], 'the folder title starts below the tab row');
  for (const f of FOLDERS) {
    const face = name => gui.match(new RegExp(`name = "${name}"[\\s\\S]*?font = "([a-z0-9_]+)"`))[1];
    assert(design.fontRoles.window_title.includes(face(`${f}_title`)), `${f} title face`);
    assert(design.fontRoles.body.includes(face(`${f}_year_start`)), `${f} caption face`);
  }
});

test('the focus tree window opens under the top bar in the kit frame, with the kit scrollbars and controls, and passes the layout lint (K174)', async () => {
  const { withTopBar } = await import('./modules/ui_research.mjs');
  const { TOP_BAR_HEIGHT, SCROLLBAR, HSCROLLBAR } = await import('./modules/ui_kit.mjs');
  const { lintGui, spriteIndex, formatFindings } = await import('./lib/gui_lint.mjs');
  const file = 'interface/nationalfocusview.gui', o = spec.overrides[file];
  const installed = readFileSync(`${GAME}/${file}`, 'latin1'), out = overrideText(installed, withTopBar(o), file);
  // the window's own position (two tabs in), after the title plate inserted first in it
  assert.match(out, new RegExp(`name = "nationalfocusview"[\\s\\S]*?\n\t\tposition = \{ x = 0 y = ${TOP_BAR_HEIGHT} \}`));
  // the title on the kit title plate, clear of the frame's corner carving, centred in it (the fourteenth build: it sat bare on a plain band)
  const kitRow = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8')).titleRow;
  const plate = /name = "zin_focus_title"\s+position = \{ x = (\d+) y = (\d+) \}\s+size = \{ width = (\d+) height = (\d+) \}[\s\S]*?quadTextureSprite = "GFX_zin_kit_title"/.exec(out);
  assert.ok(plate && Number(plate[1]) >= kitRow.corner[0], 'the title plate is clear of the corner carving');
  const title = /name = "national_focus_title"\s+position = \{ x = (\d+) y = (\d+) \}[\s\S]*?maxWidth = (\d+)[\s\S]*?format = (\w+)/.exec(out);
  assert.equal(title?.[4], 'centre', 'the title is centred');
  assert.equal(Number(title[1]) - Number(plate[1]), Number(plate[1]) + Number(plate[3]) - (Number(title[1]) + Number(title[3])), 'the title box sits in the middle of its plate');
  for (const s of ['GFX_zin_kit_frame', 'GFX_zin_kit_close', 'GFX_zin_kit_zoom_in', 'GFX_zin_kit_zoom_out', 'GFX_zin_kit_close_small', 'GFX_zin_focus_find_bg', SCROLLBAR, HSCROLLBAR]) assert.ok(out.includes(`"${s}"`), s);
  // the window's own close button, scrollbars and zoom buttons (other windows of the file keep theirs)
  assert.match(out, /name = "close_button"\s+position = \{ x = -45 y = 13 \}\s+quadTextureSprite ="GFX_zin_kit_close"/);
  // the field under the tree is the kit's woad ground, tiled (K205, the owner's woad war table; before it the green cloth, and in the fourteenth build a flat slate board with studs at its corners)
  const tree = out.slice(out.indexOf('name = "tree"'), out.indexOf('name = "techtree_stripes"'));
  assert.deepEqual([...tree.matchAll(/quadTextureSprite ="([^"]+)"/g)].map(m => m[1]), ['GFX_zin_kit_ground', 'GFX_zin_kit_ground']);
  for (const s of ['GFX_tiled_plain_bg2', 'GFX_focus_zoom_in', 'GFX_focus_zoom_out', 'GFX_FOCUS_FILTER_FIND_BG']) assert.ok(!out.includes(`"${s}"`), `${s} is left`);
  // the kit-sized search ground is the kit well at the field's size
  assert.match(researchGfx([], spec.kitSized), /name = "GFX_zin_focus_find_bg"\n\t\tsize = \{ x = 200 y = 39 \}\n\t\ttexturefile = "gfx\/interface\/zin\/kit\/well\.dds"/);
  // the lint finds nothing the base game's own file does not have
  const sprites = spriteIndex();
  for (const [n, w, h, f] of [['GFX_zin_kit_zoom_in', 28, 28, 3], ['GFX_zin_kit_zoom_out', 28, 28, 3], ['GFX_zin_kit_close_small', 18, 18, 2], ['GFX_zin_kit_close', 32, 32, 2]]) sprites.set(n, { kind: 'sprite', w, h, frames: f });
  sprites.set('GFX_zin_focus_find_bg', { kind: 'cornered', w: 200, h: 39, frames: 1, fixedSize: true });
  const key = x => `${x.rule} ${x.element}`, base = new Set((await lintGui(installed, { sprites, keys: false })).map(key));
  const extra = (await lintGui(out, { file, sprites })).filter(x => !base.has(key(x)));
  assert.equal(extra.length, 0, formatFindings(extra));
});

test('a focus name over the plate width takes two lines on the plate, and a one-line name keeps its centre (the fifteenth build, d3)', async () => {
  const { withTopBar } = await import('./modules/ui_research.mjs');
  const file = 'interface/nationalfocusview.gui', o = spec.overrides[file];
  const out = overrideText(readFileSync(`${GAME}/${file}`, 'latin1'), withTopBar(o), file);
  const item = out.slice(out.indexOf('name = "national_focus_item"'));
  const box = /name = "name"\s+position = \{ x = (\d+) y = (\d+) \}[\s\S]*?font = "(\w+)"[\s\S]*?maxHeight = (\d+)/.exec(item);
  // the face's glyph table: the generated one (art/source/fonts/zin), which a face of ZIN's own has before any build ships it
  const built = new URL(`../../art/source/fonts/zin/gfx/fonts/zin/${box[3]}.fnt`, import.meta.url);
  const lineH = Number(/lineHeight=(\d+)/.exec(readFileSync(existsSync(built) ? built : new URL(`../../gfx/fonts/${box[3]}.fnt`, import.meta.url), 'utf8'))[1]);
  // the plate's dark field: item rows 48 to 86 (the bg at y 40 draws it on its rows 8 to 46)
  const [top, h] = [Number(box[2]), Number(box[4])], field = [48, 86];
  assert.ok(h >= 2 * lineH, `two lines of ${lineH} px in ${h}`);
  assert.ok(top >= field[0] + 2 && top + h <= field[1] - 1, `the box ${top}..${top + h} stays on the plate ${field.join('..')}`);
  assert.equal(top + h / 2, 68, 'one line keeps the centre it had');
  // the other templates keep their own boxes: the continuous focus item's name is not moved
  const cont = out.slice(out.indexOf('name = "continuous_national_focus_item"'), out.indexOf('name = "national_focus_item"'));
  assert.doesNotMatch(cont, /maxHeight = 34/);
});
