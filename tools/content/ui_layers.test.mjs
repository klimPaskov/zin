// The layer rule of ZIN's panels (lib/ui_layers.mjs; owner's brief of 21 November 2026 section 11, "Some windows open behind larger
// windows that are already active"; docs/plans/ui_fixes/README.md): every panel in the top bar's layer, at the right edge under the Aoaz
// bar, and every opener closing the other panels.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { PANELS, PANEL_FLAGS, LAYER, MAX_PANEL_H, PANEL_FOOT, panelPlacement, closeOtherPanels, layerProblems } from './lib/ui_layers.mjs';
import { aenorGui, ROWS, LAYOUT } from './lib/mech_court_gui.mjs';
import { buildEinarWatchGui } from './modules/mech_einar_watch_gui.mjs';
import { loadChronicle, chronicleProblems, emitChronicle, chronicleGui, indexVault, vaultFilesFrom } from './modules/chronicle.mjs';

const BASE_SCREEN_MAX_W = 840;   // the widest base screen that opens from the left edge (countrypoliticsview)
const BASE_SCREEN_W = 556;       // the other left-edge screens (decisions, research, production, deployment, logistics: 548 to 556)

test('Layers: every panel flag is listed once, and the Chronicle and the Road are panels too', () => {
  assert.equal(new Set(PANEL_FLAGS).size, PANEL_FLAGS.length);
  for (const f of ['zin_chr_open', 'zin_ui_road_open', 'zin_realm_open', 'zin_ui_court_open']) assert(PANEL_FLAGS.includes(f), f);
  assert.deepEqual(closeOtherPanels('zin_chr_open').length, PANEL_FLAGS.length - 1);
  assert(!closeOtherPanels('zin_chr_open').includes('clr_country_flag = zin_chr_open'));
});

test('Layers: every panel stands where the base screens open (owner answer 180): the left edge, its top on the window line', async () => {
  const { WINDOW_TOP } = await import('./modules/ui_layout.mjs');
  const p = panelPlacement(704, 584);
  assert.equal(p.orientation, 'upper_left');
  assert.equal(p.x, 0);
  assert.equal(p.y, WINDOW_TOP);
  assert.equal(MAX_PANEL_H, 720 - WINDOW_TOP);
  // a 704 px panel covers every left-edge base screen but politics (840) when it is drawn over one
  assert(p.w >= BASE_SCREEN_W);
});

test('Layers: every panel gets one copy per main-window token, each parented to its window, and the check sees a missing one', async () => {
  const { MAIN_TOKENS, applyPanelCopies, panelCopyProblems, copyName } = await import('./lib/ui_layers.mjs');
  const staged = new Staged();
  aenorGui.build(staged, { D: {}, loc: new Map(), sprites: { use() {} }, file: 'aenor_court' });
  const before = new Map([...staged.files].map(([k, v]) => [k, v.toString()]));
  assert.ok(panelCopyProblems(before).length > 0, 'a panel without copies is reported');
  const n = applyPanelCopies(staged);
  assert.equal(n % MAIN_TOKENS.length, 0);
  assert.ok(n >= MAIN_TOKENS.length);
  const after = new Map([...staged.files].map(([k, v]) => [k, v.toString()]));
  assert.deepEqual(panelCopyProblems(after), []);
  assert.deepEqual(layerProblems(after), []);
  const sg = after.get('common/scripted_guis/zin_aenor_court.txt');
  for (const t of MAIN_TOKENS) assert.match(sg, new RegExp(String.raw`${copyName('[a-z_]+', t)} = \{[\s\S]*?window_name = "zin_court_window"\s*\n\s*parent_window_token = ${t}`));
  assert.equal(applyPanelCopies(staged), 0, 'a second pass adds nothing');
});

test('Layers: every list pages at ROWS rows and its page buttons sit under its own tab, so no list makes a panel too tall for 1280 x 720', () => {
  assert.equal(ROWS, 6);
  // a paged tab's footer, the 6-row list and the heading under the body's top fit MAX_PANEL_H with the frame's band
  const body = LAYOUT.tabsY + LAYOUT.tabH + LAYOUT.gap + LAYOUT.pad, list = 20 + 4 + ROWS * 24, footer = LAYOUT.pad + 8 + LAYOUT.foot;
  assert(body + 32 + LAYOUT.gap + list + footer + PANEL_FOOT <= MAX_PANEL_H, `${body + 32 + LAYOUT.gap + list + footer + PANEL_FOOT} > ${MAX_PANEL_H}`);
});

test('Layers: the Golden Court as built is in the top bar layer, at the panel place, and its opener closes the others', () => {
  const staged = new Staged(), loc = new Map(), sprites = { use() {} };
  aenorGui.build(staged, { D: {}, loc, sprites, file: 'aenor_court' });
  const files = new Map([...staged.files].map(([k, v]) => [k, v.toString()]));
  assert.deepEqual(layerProblems(files), []);
  assert.match(files.get('common/scripted_guis/zin_aenor_court.txt'), /window_name = "zin_court_window"\s*\n\s*parent_window_token = top_bar/);
});

test('Layers: the Chronicle and the Road as built follow the rule', async () => {
  const vault = indexVault(vaultFilesFrom(null)), d = loadChronicle();
  await chronicleProblems(d, { vault });
  const names = { hubTrigger: 'zin_afrit_is_hub', hostTrigger: 'zin_einar_is_host', panelFlags: PANEL_FLAGS };
  const gates = { low_country: 'always = no', two_shores: 'always = no', kalioth: 'always = no', sea_doors: 'always = no', sea_roads: 'always = no', ice: 'always = no' };
  const out = await emitChronicle(d, { names, deepGates: gates, plateOf: () => null });
  const chr = new Map([['interface/zin_chronicle.gui', chronicleGui(d)], ['common/scripted_guis/zin_chronicle.txt', out.sgui], ['common/scripted_effects/zin_chronicle.txt', out.effects]]);
  assert.deepEqual(layerProblems(chr), []);
  const staged = new Staged();
  await buildEinarWatchGui(staged, { data: JSON.parse(readFileSync(new URL('./data/mech_watch.json', import.meta.url), 'utf8')) });
  const road = new Map([...staged.files].filter(([k]) => /zin_road\.(gui|txt)$/.test(k)).map(([k, v]) => [k, v.toString()]));
  assert.equal(road.size, 4, [...road.keys()].join(', '));
  assert.deepEqual(layerProblems(road), []);
});

test('Layers: the check finds an independent panel, a panel off its place, an opener that leaves another open and an unlisted window', () => {
  const sg = 'scripted_gui = {\n\tzin_court = {\n\t\tcontext_type = player_context\n\t\twindow_name = "zin_court_window"\n\t\tvisible = { always = yes }\n\t}\n}\n';
  assert.match(layerProblems(new Map([['common/scripted_guis/x.txt', sg]]))[0], /not parented to top_bar/);
  const p = panelPlacement(840, 584);
  const gui = `guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "zin_court_window"\n\t\tposition = { x = -420 y = -300 }\n\t\tsize = { width = 840 height = 584 }\n\t\torientation = center\n\t\tbackground = {\n\t\t}\n\t}\n}\n`;
  assert.match(layerProblems(new Map([['interface/x.gui', gui]]))[0], /panel place/);
  const good = gui.replace('x = -420 y = -300', `x = ${p.x} y = ${p.y}`).replace('orientation = center', `orientation = ${p.orientation}`);
  assert.deepEqual(layerProblems(new Map([['interface/x.gui', good]])), []);
  // a panel narrower than politics leaves the base screen showing beside it (MIN_PANEL_W; the court panels at 840 since 82bf5ff72)
  assert.match(layerProblems(new Map([['interface/x.gui', good.replace('width = 840', 'width = 704')]]))[0], /704 px wide\) leaves a base screen showing/);
  const eff = `zin_x_click = {\n\tclr_country_flag = zin_realm_open\n\tset_country_flag = zin_ui_court_open\n}\n`;
  assert.match(layerProblems(new Map([['common/scripted_effects/x.txt', eff]]))[0], /leaves .*zin_chr_open/);
  const lone = 'scripted_gui = {\n\tzin_new = {\n\t\tcontext_type = player_context\n\t\twindow_name = "zin_new_window"\n\t\tvisible = { always = yes }\n\t}\n}\n';
  assert.match(layerProblems(new Map([['common/scripted_guis/y.txt', lone]]))[0], /outside the layer rule/);
  assert.equal(PANELS.length, PANEL_FLAGS.length);
});

// Every panel as its module builds it (the Golden Court, the Hidden Council and the Presence; the Horde and the Hearth-Iron; the Southern
// Dominion, the Watch and the Strait): in the layer, at the place, and at most MAX_PANEL_H tall, so its whole frame stands on a 1280 x 720
// screen under the Aoaz bar (the lead, 21 November 2026: every line kept, the frames inside 720 px).
test('Layers: every mechanic panel as built fits a 1280 x 720 screen under the Aoaz bar', async () => {
  const { countryTable } = await import('./lib/roster.mjs'), { ZIN } = await import('./lib/paths.mjs');
  const { buildAenor } = await import('./modules/mech_aenor.mjs'), { buildAfrit } = await import('./modules/mech_afrit.mjs'), { buildZol } = await import('./modules/mech_zol.mjs');
  const { loadCountryTable } = await import('./modules/countries.mjs'), { buildMechDark } = await import('./modules/mech_dark.mjs'), { buildPowersUi } = await import('./modules/mech_powers_ui.mjs');
  const countries = countryTable(), staged = new Staged();
  await buildAenor(staged, { countries }); await buildAfrit(staged, { countries }); await buildZol(staged, { countries });
  const table = await loadCountryTable(countries, `${ZIN}/docs/design/countries.csv`);
  await buildMechDark(staged, { countries, assignment: new Map([...table].map(([tag, t]) => [tag, t.people])) });
  await buildPowersUi(staged, { countries });
  const files = new Map([...staged.files].filter(([k]) => /^(interface\/.*\.gui|common\/scripted_guis\/.*\.txt)$/.test(k)).map(([k, v]) => [k, v.toString()]));
  const seen = PANELS.map(p => p.window).filter(w => [...files.values()].some(t => t.includes(`name = "${w}"`)));
  assert.deepEqual(seen.sort(), ['zin_accord_window', 'zin_council_window', 'zin_court_window', 'zin_dominion_window', 'zin_horde_window', 'zin_mistake_window', 'zin_strait_window', 'zin_watch_window']);
  assert.deepEqual(layerProblems(files), []);
});
