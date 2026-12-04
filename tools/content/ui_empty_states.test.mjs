// The empty-state pictures of the economy and army windows (the lead's ruling 1 of 22 November 2026): each picture stands under its line of text
// where the list is empty, and the list's rows cover both once it fills. Interface round 3, lane C.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';
import { militaryOverrides, loadMilitaryUi, loadCourtWindows } from './modules/ui_military.mjs';
import { loadChancery } from './modules/ui_chancery.mjs';
import { loadEconomyWindows } from './modules/ui_layout.mjs';

const DEPLOYMENT = 'interface/countrydeploymentview.gui';
const have = existsSync(`${GAME}/${DEPLOYMENT}`);
const pair = (s, key) => { const m = new RegExp(`\\n[\\t ]*${key}\\s*=\\s*\\{\\s*(?:x|width)\\s*=\\s*(-?\\d+)\\s*(?:y|height)\\s*=\\s*(-?\\d+)`).exec(s); return m && [Number(m[1]), Number(m[2])]; };
// the element named `name`: its own lines (to the first nested block) are enough for its position and text box
const element = (text, name) => {
  const at = text.search(new RegExp(`\\n[\\t ]*name\\s*=\\s*"${name}"`));
  assert.ok(at >= 0, `${name} exists`);
  const open = text.lastIndexOf('{', at);
  let d = 0, i = open;
  for (; i < text.length; i++) { if (text[i] === '{') d++; else if (text[i] === '}' && --d === 0) break; }
  return text.slice(open, i + 1);
};

test('Raise & Muster: the empty-state picture stands under its notice, which stands under the six rows the list always shows', { skip: !have }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), loadEconomyWindows()).files.get(DEPLOYMENT);
  const picture = element(text, 'econ_muster_lines_empty_picture'), notice = element(text, 'econ_muster_lines_empty');
  const [, py] = pair(picture, 'position'), [, ny] = pair(notice, 'position'), nh = Number(/maxHeight = (\d+)/.exec(notice)[1]);
  assert.ok(py >= ny + nh, `the picture (y ${py}) starts under the notice (y ${ny}, ${nh} tall)`);
  // the picture's foot margin (to the list well's foot) equals the notice's top margin (from the rows' foot): the owner's look at the 23 November render found the
  // picture 10 px over the foot. The picture is the 288 x 192 sprite at its scale; the well is the window's height less the list's place and its -2 gap.
  const rows = pair(element(text, 'deployments_list_gridbox'), 'position')[1] + 6 * pair(element(text, 'supply_deploy_entry'), 'size')[1];
  const win = pair(element(text, 'countrydeploymentview'), 'size')[1], divisions = element(text, 'divisions'), well = win - pair(divisions, 'position')[1] + pair(divisions, 'size')[1];
  const scale = Number(/scale = ([\d.]+)/.exec(picture)?.[1] ?? 1), foot = well - (py + 192 * scale), top = ny - rows;
  assert.equal(foot, top, `the picture's foot margin (${foot}) is the notice's top margin (${top})`);
  // the picture is drawn before the list (`before` the grid), so the rows cover it as they come; a picture standing among the always-present rows
  // would show only a sliver of its frame between them (capture b1 d9)
  assert.ok(text.indexOf('name = "econ_muster_lines_empty_picture"') < text.indexOf('name = "deployments_list_gridbox"'), 'the picture is under the list');
});

// Carriage: the equipment list is the one flexible part of a window that runs from the bar to the screen's foot. A fixed 380 px list left a band of
// bare frame between it and the fuel panel at 900 px (capture b1 d10: about 90 px) and ran 68 px under the panel at 720. Its height is the negative
// gap, counted from its own place to the window's foot (kit.md, engine facts), so it ends a little over the fuel panel at every screen height.
const LOGISTICS = 'interface/countrylogisticsview.gui';
test('Carriage: the equipment list ends 8 to 16 px over the fuel panel, whatever the screen height', { skip: !existsSync(`${GAME}/${LOGISTICS}`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), loadEconomyWindows()).files.get(LOGISTICS);
  const list = element(text, 'materiel'), fuel = element(text, 'fuel_info');
  const [, ly] = pair(list, 'position'), [, lh] = pair(list, 'size'), [, fy] = pair(fuel, 'position');
  assert.ok(lh < 0, 'the list height is a negative gap, not a fixed size');
  assert.ok(fy < 0 && /LOWER_LEFT/i.test(fuel), 'the fuel panel stands on the window\'s foot');
  const gap = -lh - -fy;   // the list's foot over the window's foot, less the fuel panel's top over it
  assert.ok(gap >= 8 && gap <= 16, `${gap} px between the list and the fuel panel`);
  assert.ok(ly >= 116, 'the list starts under the heads band');
});

// Study's two tabs sit on the vellum strip they switch (owner answer 194: tabs never float). The b1 capture (d4) shows the tabs 12 px above the
// strip on the frame's dark recess; the tab row's foot is the strip's top edge or a hair over it.
const STUDY = 'interface/countrytechnologyview.gui';
test('Study: the tab row stands on the strip it switches, with no gap of bare frame between them', { skip: !existsSync(`${GAME}/${STUDY}`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), loadEconomyWindows()).files.get(STUDY);
  const tabs = element(text, 'tabs'), panel = element(text, 'research_slots');
  const [, ty] = pair(tabs, 'position'), [, py] = pair(panel, 'position');
  // measured on capture b1 d4 (row top 52): a tab's foot is 38 px under its row's top (y 90), and the vellum strip's visible top is 6 px under its
  // container's top (the plate's outer rim: y 102), so the tabs floated 12 px over it; a foot within 4 px of the strip's top joins them
  const foot = ty + 38, stripTop = py + 6;
  assert.ok(Math.abs(stripTop - foot) <= 4, `the tab foot (y ${foot}) meets the strip's top (y ${stripTop})`);
});

// Owner answer 194, values: Study's two figure boxes stand on the vellum strip. Their code is the neutral value tone (Y) in an ink face, which draws
// the code in ink.highlight; a Y box in a light face would be gilt on vellum (kit.md, "Values in text").
test('Study: the strip\'s two figures take the neutral value tone in an ink face, never gilt on vellum', { skip: !existsSync(`${GAME}/${STUDY}`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), loadEconomyWindows()).files.get(STUDY);
  for (const name of ['limited_research_bonus_value', 'research_speed_value']) {
    const box = element(text, name);
    assert.match(box, /text_color_code = "Y"/, `${name} carries the neutral tone`);
    assert.match(box, /font = "zin_ink_\w+"/, `${name} draws in an ink face`);
  }
});

// Country selection: the land tabs stand on a ledge, a kit well under the row of the land's flags (owner answer 194: tabs never float; the lead,
// 23 November 2026, overriding the 18 November composition's 8 px gap). The tabs' feet lie over its top edge and it ends where the panels begin.
import { FE_SELECT, LAND_TAB } from './modules/ui_frontend.mjs';
test('country selection: the land tabs\' feet lie over the ledge of the flags\' row, which ends at the panels', () => {
  const foot = FE_SELECT.tabs.y + LAND_TAB.size[1];
  assert.ok(FE_SELECT.ledge.y < foot && foot - FE_SELECT.ledge.y <= 4, `the tab foot (y ${foot}) is over the ledge's top (y ${FE_SELECT.ledge.y}) by 1 to 4 px`);
  assert.ok(FE_SELECT.ledge.y + FE_SELECT.ledge.h === FE_SELECT.panels.y, 'the ledge ends where the panels begin');
  assert.ok(FE_SELECT.ledge.y <= FE_SELECT.mini.y, 'the flags\' row lies on the ledge');
});

// Owner answer 194, values: the figure boxes the engine fills in Works, Carriage, Commerce and Raise & Muster take the neutral value tone (Y) from
// the window data's `valueTone` (modules/ui_layout.mjs applyLayout); docs/plans/interface_r3/lane_c/figure_boxes.md lists them.
import { topWindows } from './modules/ui_dialogs.mjs';
const FIGURES = {
  'interface/countryconstructionsview.gui': ['available_factories_value', 'traded_factories_value', 'local_factories_value', 'cic_bank_value', 'construction_speed_value', 'factories_used_txt', 'repair_order_number', 'queued', 'factories'],
  'interface/countrylogisticsview.gui': ['nuke_count', 'max_value', 'avg_value', 'min_value', 'min_x_value', 'max_x_value', 'needs', 'produced', 'balance', 'in_stock', 'value', 'weekly_production', 'request'],
  'interface/countrytradeview.gui': ['factories_total', 'factories_consumer', 'factories_trade', 'factories_available', 'auto_import_budget_txt', 'min_amount', 'max_amount', 'balance', 'produced', 'imported', 'exported', 'needed', 'special_project', 'production_line', 'available_export', 'convoys', 'auto_import_priority_number', 'auto_import_priority_shortage'],
  'interface/countrydeploymentview.gui': ['special_forces_cap', 'template_cap', 'lines_count', 'series_number', 'add_limit'],
};
test('the figure boxes of Works, Carriage, Commerce and Raise & Muster carry the neutral value tone', { skip: !have }, () => {
  const files = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), loadEconomyWindows()).files;
  const TEXT_BOX = /^\s*(instantTextBoxType|instantTextboxType|textBoxType|textboxType)\s*=\s*\{/i;
  let checked = 0;
  for (const [rel, names] of Object.entries(FIGURES)) {
    const text = files.get(rel);
    for (const w of topWindows(text)) {
      const lines = text.slice(w.start, w.end).split('\n');
      for (let i = 0; i < lines.length; i++) {
        const nm = /^\s*name\s*=\s*"([^"]+)"/.exec(lines[i]);
        if (!nm || !names.includes(nm[1])) continue;
        let k = i - 1; while (k >= 0 && !/\{\s*$/.test(lines[k])) k--;
        if (!TEXT_BOX.test(lines[k] ?? '')) continue;
        // the box's own lines: from its head to its closing brace at its depth
        let d = 0, j = k, code = null;
        for (; j < lines.length; j++) { const l = lines[j].replace(/#.*/, ''); if (j > k && d === 1) code ??= /^\s*text_color_code\s*=\s*"([^"]+)"/.exec(l)?.[1] ?? null; for (const ch of l) d += ch === '{' ? 1 : ch === '}' ? -1 : 0; if (d <= 0) break; }
        assert.equal(code, 'Y', `${rel} ${w.name}/${nm[1]} carries the neutral tone`);
        checked++;
      }
    }
  }
  assert.ok(checked >= 60, `${checked} figure boxes checked`);
});

// Country selection: the five Information values (the leader's name, ideology, government, elections, ruling party) stand apart from their labels in the
// neutral value tone (owner answer 194).
import { SELECTION_WINDOW } from './modules/ui_frontend.mjs';
test('country selection: the Information values carry the neutral tone and their labels do not', () => {
  for (const name of ['leader', 'ideology', 'government', 'elections', 'party']) {
    assert.match(element(SELECTION_WINDOW, name), /text_color_code = "Y"/, `${name} is a value`);
    assert.doesNotMatch(element(SELECTION_WINDOW, `${name}_label`), /text_color_code/, `${name}_label is a label`);
  }
});

// Options: the seven values the engine fills between the arrows (mode, resolution, refresh rate, multisample, texture quality, UI scaling, autosave interval)
// take the neutral value tone; the rows' labels keep the plain face colour (owner answer 194).
import { settingsWindow, SETTINGS_VALUES } from './modules/ui_dialogs.mjs';
test('Options: the setting values carry the neutral tone and their labels do not', { skip: !existsSync(`${GAME}/interface/settings.gui`) }, () => {
  const all = settingsWindow(readFileSync(`${GAME}/interface/settings.gui`, 'latin1')), win = topWindows(all).find(w => w.name === 'menu_settings_ingame');
  const text = all.slice(win.start, win.end);
  assert.equal(SETTINGS_VALUES.length, 7);
  // the base file writes `position = {...}` before a box's name, so a box is read from its name to the next name
  const seg = n => { const at = text.indexOf(`name = "${n}"`); assert.ok(at >= 0, `${n} exists`); return text.slice(at, text.indexOf('name =', at + 10)); };
  for (const name of SETTINGS_VALUES) {
    assert.match(seg(name), /text_color_code = "Y"/, `${name} is a value`);
    assert.doesNotMatch(seg(name.replace('_value', '_label')), /text_color_code/, `${name.replace('_value', '_label')} is a label`);
  }
});
