// UI overhaul lane W6: the frontend text, the bookmark (modules/frontend.mjs) and the main-menu and country-selection layouts
// (modules/ui_frontend.mjs). Spec docs/specs/07_interface/03_main_menu_and_frontend.md, builder checks 1 to 6.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { GAME } from './lib/paths.mjs';
import { START_DATE } from './lib/calendar.mjs';
import { countryTable } from './lib/roster.mjs';
import { checkOverrides } from './checks/ui_checks.mjs';
import { topWindows } from './modules/ui_dialogs.mjs';
import { loadFrontend, loadRealmLore, loadTrees, frontendText, bookmarkModel, bookmarkText, sentencesWithin, describe, textProblems,
  definedIdeas, startIdeas, compiledFocuses, locValues, descKey, loadBanners } from './modules/frontend.mjs';
import { MENU_UPPERRIGHT, frontendOverrides, MENU_SINGLE_PLAYER, MENU_BOTTOM, MENU_UPPERLEFT, CHANGE_BACKGROUND, SELECTION_WINDOW, COUNTRY_ENTRY, FE_MENU, FE_MENU_COLUMN, FE_SELECT, FE_ENTRY,
  FE_REALM_GRID, FE_TABLETS, FE_MENU_FIT, FE_SELECT_FIT, FOCUS_ENTRY, LAND_TABS_ENGINE_SHIFT, MINI_FLAG_X, menuRowY, CREDITS, CREDITS_TAIL_LINES,
  FE_FAMILY, FE_RANDOM, FE_RULES, FE_SCENARIO, FE_LOAD } from './modules/ui_frontend.mjs';

test('Frontend: the credits file is long enough for the game to build the menu', () => {
  // A short credits file aborts the game at the menu (see CREDITS_TAIL_LINES in modules/ui_frontend.mjs).
  const lines = CREDITS.split('\r\n');
  assert.ok(CREDITS_TAIL_LINES >= 80, 'the blank tail stays at eighty lines or more');
  assert.ok(lines.length >= 90, `${lines.length} lines`);
  assert.ok(lines.slice(-CREDITS_TAIL_LINES).every(l => l === ''), 'the tail is blank');
  assert.ok(lines[0].startsWith('#') && lines.some(l => l && !l.startsWith('#')), 'headings and names');
});

const data = loadFrontend();
const banners = loadBanners();
const game = existsSync(`${GAME}/interface/frontendmainview.gui`);

test('Frontend: sentences are kept whole within the limit, and a description ends with the founding and the banner', () => {
  assert.equal(sentencesWithin('One two. Three four. Five six.', 20), 'One two. Three four.');
  assert.equal(sentencesWithin('A very long first sentence.', 5), 'A very long first sentence.');
  const d = describe({ today: 'It is calm. It is rich. It is old.', founded: '1A 1', banner: 'A cloak, on blue.' }, { maxChars: 60, foundedLabel: 'Founded', bannerLabel: 'Banner' });
  assert.equal(d, 'It is calm.\n\nFounded 1A 1. Banner: A cloak, on blue.');
  assert.ok(d.length <= 60);
});

test('Frontend: the scan refuses secrets, modern words and scripted text', () => {
  assert.deepEqual(textProblems('x', 'The Golden King feasts.'), []);
  assert.ok(textProblems('x', 'Afrit waits').length);
  assert.ok(textProblems('x', 'Einar wakes').length);
  assert.ok(textProblems('x', 'the factory').length);
  assert.ok(textProblems('x', '[ROOT.GetName]').length);
});

test('Frontend: the staged-tree readers find ideas at depth two, one-line start blocks, compiled focuses and names', () => {
  const ideas = definedIdeas(['ideas = {\n\tcountry = {\n\t\ta_idea = {\n\t\t\tmodifier = { x = 1 }\n\t\t}\n\t}\n}\n']);
  assert.deepEqual([...ideas], ['a_idea']);
  const s = startIdeas(['\t\t\tAEN = { add_ideas = { zin_culture_x zin_faith_y } set_variable = { a = 1 } }\n\t\t\tAEN = { add_ideas = zin_people_men }\n\t\t\tLER = {\n']);
  assert.deepEqual(s.get('AEN'), ['zin_culture_x', 'zin_faith_y', 'zin_people_men']);
  assert.equal(s.has('LER'), false);
  assert.deepEqual([...compiledFocuses(['focus_tree = {\n\tid = zin_t\n\tfocus = {\n\t\tid = zin_t_a\n'])], ['zin_t_a']);
  assert.equal(locValues(['l_english:\n zin_t_a:0 "The A"\n']).get('zin_t_a'), 'The A');
});

test('Frontend: the menu and difficulty text is the spec text, scanned clean', () => {
  const { loc, replace } = frontendText(data, '0.1.0');
  assert.equal(loc.ZIN_MENU_VERSION, 'Version 0.1.0');
  assert.equal(replace.FE_DIFFICULTY_NORMAL, 'Man-at-arms');
  // four names replaced; Veteran is already the vanilla label (C5 forbids copying it); the fifth key is the Custom Game Rules button's word
  assert.equal(Object.keys(replace).filter(k => k.startsWith('FE_DIFFICULTY') && !k.endsWith('_TOOLTIP')).length, 5);
  assert.equal(replace.FE_DIFFICULTY_CUSTOM_BTN, 'House Rules');
  assert.equal(replace.CUSTOM_GAME_RULES_TITLE, replace.FE_DIFFICULTY_CUSTOM_BTN, 'the button and the window it opens use one name');
  // the selection's last tile and the lobby list say realms (owner answer 173)
  assert.equal(replace.INTERESTING_COUNTRIES_OTHER_COUNTRIES, 'Other realms');
  assert.equal(replace.FE_OTHER_COUNTRIES, 'Other Realms');
  assert.equal(replace.FE_DIFFICULTY_HARD, undefined);
  assert.equal(Object.keys(replace).filter(k => k.endsWith('_TOOLTIP')).length, 5);
  for (const [k, v] of Object.entries({ ...loc, ...replace })) assert.deepEqual(textProblems(k, v), []);
  for (const l of data.labels) assert.equal(loc[l.id], l.name);
});

// A synthetic staged tree for the whole roster: every realm starts with three spirits and every tree focus is compiled and named.
function syntheticModel(mutate = x => x) {
  const countries = countryTable(), trees = loadTrees();
  const table = new Map(countries.map(c => [c.tag, { ideology: 'neutrality' }]));
  const startIdeasByTag = new Map(countries.map(c => [c.tag, [`zin_people_${c.gamePeople}`, `zin_culture_${c.culture}`, `zin_econ_${c.region}`]]));
  const ideas = new Set([...startIdeasByTag.values()].flat());
  const focusIds = new Set(), focusNames = new Map();
  for (const t of trees.values()) for (const f of t.focuses) { focusIds.add(`zin_${t.id}_${f.key}`); focusNames.set(`zin_${t.id}_${f.key}`, f.name); }
  return bookmarkModel(mutate({ data, countries, table, lore: loadRealmLore(), trees, ideas, startIdeasByTag, focusIds, focusNames }));
}

test('Frontend: the bookmark resolves eight great realms, the regional realms by land, and every check passes', () => {
  const m = syntheticModel();
  assert.deepEqual(m.problems, []);
  assert.equal(m.great.length, 8);
  assert.equal(m.great[0].key, data.bookmark.defaultCountry);
  assert.ok(m.minors.length >= 70, `${m.minors.length} realms in the list`);
  const tags = [...m.great, ...m.minors].map(e => e.tag);
  assert.equal(new Set(tags).size, tags.length, 'every realm once');
  for (const e of [...m.great, ...m.minors]) {
    assert.equal(e.focuses.length, 3, e.name);
    assert.ok(e.desc.length <= data.description.maxChars, e.name);
    assert.match(e.desc, /Banner: /, e.name);
    // the banner line is the flag as drawn (the heraldry blazon), not the lore sign: Aenor's flag is the lamp-crown, its sign the Mantle
    assert.ok(e.desc.endsWith(`Banner: ${banners.get(e.name)}`), `${e.name}: the banner line is its heraldry blazon`);
  }
  const text = bookmarkText(m, data);
  assert.match(text, new RegExp(`date = ${START_DATE.replace(/\./g, '\\.')}\\n`));
  assert.match(text, /default_country = "AEN"/);
  // the great realms' row reads in this order whatever the player has played, so the default realm stays first
  assert.match(text, /\n\t\tsort_unplayed_first = no\n/);
  assert.equal((text.match(/minor = yes/g) ?? []).length, m.minors.length);
  assert.match(text, /"---" = \{\n\t\t\thistory = "ZIN_OTHER_FOURTH_AGE_DESC"/);
  assert.equal(descKey('zols_mistake'), 'ZIN_FOURTH_AGE_DESC_ZOLS_MISTAKE');
  // the Worshipdom's two-faced focuses and the one gated description never reach the frontend
  assert.ok(![...m.great, ...m.minors].find(e => e.key === 'puvulan').desc.includes('King of Demons'));
});

test('Frontend negative: a missing focus, a missing idea, a secret in a description and a ninth great realm all fail', () => {
  const m = syntheticModel(o => {
    o.focusIds.delete('zin_aenor_the_golden_court');
    o.ideas.delete([...o.startIdeasByTag.get('LER')][0]);
    return { ...o, data: { ...o.data, great: [...o.data.great, { key: 'coldor', focuses: ['winter_crown', 'iron_and_furs', 'northern_accord'] }], descriptionOverrides: { ...o.data.descriptionOverrides, nether: 'Afrit lives here.' } } };
  });
  const all = m.problems.join('\n');
  assert.match(all, /zin_aenor_the_golden_court is not compiled/);
  assert.match(all, /Lerendor: idea .* is not defined/);
  assert.match(all, /Nether: description: gated: Afrit/);
  assert.match(all, /9 great realms; the row holds 8/);
});

test('Frontend overrides: every vanilla element name kept, hidden controls below their windows, the stacks closed up', { skip: !game && 'no installed game' }, () => {
  const files = frontendOverrides();
  const r = checkOverrides({ files: new Map([...files].map(([k, v]) => [k, Buffer.from(v, 'latin1')])) });
  assert.deepEqual(r.problems.map(p => p.message), []);
  assert.equal(r.notes.checked, 2);
  for (const name of ['sp_tutorial_button']) assert.match(MENU_SINGLE_PLAYER, new RegExp(`name = "${name}"[\\s\\S]*?y = 2000[\\s\\S]*?hide = yes`));
  for (const name of ['nudge_button', 'subscription_widget', 'subscription_widget_subscribed', 'subscription_widget_simp_chinese']) assert.match(MENU_BOTTOM, new RegExp(`name = "${name}"[\\s\\S]*?y = 2000[\\s\\S]*?hide = yes`));
  const menu = files.get('interface/frontendmainview.gui');
  for (const w of ['mainmenu_dlc_ownership', 'mainmenu_achievement_button']) {
    const b = topWindows(menu).find(x => x.name === w);
    assert.match(menu.slice(b.start, b.end), /hide = yes/, w);
  }
  // the base game's DLC ownership panel is never drawn (no vanilla look; the capture of the main menu shows none), and it keeps the size the
  // installed file gives it (684 tall in 1.19, 734 in 1.20 for one more DLC row), so a game update that resizes it neither reveals it nor
  // leaves a stale height behind in ZIN's copy: the copy is cut from the installed file at build time
  const dlc = (text) => { const w = topWindows(text).find(x => x.name === 'mainmenu_dlc_ownership'); return text.slice(w.start, w.end); };
  const panel = dlc(menu);
  const baseSize = /size\s*=\s*\{\s*width\s*=\s*(\d+)\s*height\s*=\s*(\d+)\s*\}/.exec(dlc(readFileSync(`${GAME}/interface/frontendmainview.gui`, 'latin1')));
  assert.ok(baseSize, 'the installed panel has a size');
  assert.match(panel, new RegExp(`size\\s*=\\s*\\{\\s*width\\s*=\\s*${baseSize[1]}\\s*height\\s*=\\s*${baseSize[2]}\\s*\\}`), `the panel keeps the installed ${baseSize[1]} x ${baseSize[2]}`);
  assert.match(panel, /position\s*=\s*\{\s*x\s*=\s*-4000\s*y\s*=\s*-4000\s*\}/, 'the panel is parked off-screen');
  assert.match(panel, /name\s*=\s*"mainmenu_dlc_ownership"\s*\n\s*hide = yes/, 'the panel is hidden');
  assert.match(panel, /name\s*=\s*"potential_dlc_list"/, 'the engine finds its DLC grid');
  // the visible commands are kit tablets of one size on one step, at one x
  const rows = s => [...s.matchAll(/name = "([a-z_]+_button)"\s*\n\s*position = \{ x = (\d+) y = (\d+) \}\s*\n\s*quadTextureSprite ="GFX_zin_frontend_tablet_(\d+)x(\d+)"/g)].filter(m => m[3] !== '2000');
  // (Single Player's four on the title plate's axis, the six of the wide frame in its middle column)
  for (const [s, n, x] of [[MENU_SINGLE_PLAYER, 4, (FE_MENU.w - FE_MENU.tablet[0]) / 2], [MENU_BOTTOM, FE_MENU.rows, (FE_MENU.wide - FE_MENU.tablet[0]) / 2]]) {
    const r = rows(s);
    assert.equal(r.length, n);
    assert.deepEqual(r.map(m => +m[3]), r.map((_, i) => menuRowY(i)));
    assert.deepEqual(new Set(r.map(m => `${m[2]} ${m[4]}x${m[5]}`)), new Set([`${x} ${FE_MENU.tablet.join('x')}`]));
  }
  // the career profile command (Annals, which lists the mod's deeds) stands on the commands' step between Friends and Credits; the achievements corner stays parked
  const annals = MENU_BOTTOM.slice(MENU_BOTTOM.indexOf('name = "career_profile_button"'), MENU_BOTTOM.indexOf('name = "career_profile_button"') + 400);
  assert.ok(annals.includes(`position = { x = ${(FE_MENU.wide - FE_MENU.tablet[0]) / 2} y = ${menuRowY(4)} }`) && annals.includes('buttonText = "MENU_BAR_CAREER_PROFILE"'), 'Annals on the fifth row');
  assert.ok(!/hide = yes/.test(annals.slice(0, annals.indexOf('}'))), 'and shown');
  assert.match(MENU_UPPERRIGHT, /name = "achievements_button"[\s\S]*?hide = yes/, 'the base list of Steam achievements stays parked');
  // the base game's build name is hidden
  assert.match(MENU_BOTTOM, /name ="version_label"\s*\n\s*position = \{ x = 0 y = 2000 \}\s*\n\s*hide = yes/);
  const setup = files.get('interface/frontendgamesetupview.gui');
  assert.match(setup, /name = "country_filter"\s*\n\s*size = \{ width = 60/);
});

// An element's box in a generated window: its position and its size (a container's width/height or a button's x/y).
// (a text box's height is its maxHeight)
const textH = (text, name) => { const i = text.indexOf(`name = "${name}"`); assert.ok(i >= 0, name); return +/maxHeight = (\d+)/.exec(text.slice(i, i + 600))[1]; };
function box(text, name) {
  const i = text.search(new RegExp(`name\\s*=\\s*"${name}"`));
  assert.ok(i >= 0, name);
  const tail = text.slice(i, i + 600), next = tail.slice(1).search(/\bname\s*=/), own = next < 0 ? tail : tail.slice(0, next + 1);
  // a tablet strip draws at its frame size, which its sprite's name carries
  const p = /position = \{ x\s*=\s*(-?\d+) y\s*=\s*(-?\d+) \}/.exec(own), z = /size = \{ (?:width|x)\s*=\s*(\d+) (?:height|y)\s*=\s*(\d+)\s*\}/.exec(own) ?? /"GFX_zin_frontend_tablet_(\d+)x(\d+)"/.exec(own), w = /maxWidth = (\d+)/.exec(own);
  return { x: p ? +p[1] : 0, y: p ? +p[2] : 0, w: z ? +z[1] : w ? +w[1] : 0, h: z ? +z[2] : 0 };
}
const centre = b => b.x + b.w / 2;

test('Frontend main menu: one column on the screen\'s axis, the plate and the frames one width, the gaps equal', () => {
  const up = box(MENU_UPPERLEFT, 'mainmenu_panel_upperleft');
  assert.equal(centre(up), 0, 'the upper panel hangs from the screen centre');
  for (const n of ['zin_menu_emblem_plaque', 'zin_menu_title_plate', 'zin_menu_title', 'zin_menu_subtitle']) assert.equal(centre(box(MENU_UPPERLEFT, n)), FE_MENU.w / 2, n);
  assert.equal(box(MENU_UPPERLEFT, 'zin_menu_title_plate').w, FE_MENU.w);
  // the emblem's drawing (not its texture) is centred on the plaque
  const lg = box(MENU_UPPERLEFT, 'frontend_game_logo'), ink = FE_MENU.emblem.ink, s = FE_MENU.emblem.scale;
  assert.ok(Math.abs(lg.x + (ink[0] + ink[2] / 2) * s - FE_MENU.w / 2) <= 0.5);
  assert.ok(Math.abs(lg.y + (ink[1] + ink[3] / 2) * s - FE_MENU.plaque[1] / 2) <= 0.5);
  // the frames: one width, on the axis, their tops where the column puts them, FE_MENU.frameGap under the plate
  for (const [s2, h, c, w] of [[MENU_BOTTOM, FE_MENU_COLUMN.bottom.h, FE_MENU_COLUMN.bottom.centreY, FE_MENU.wide], [MENU_SINGLE_PLAYER, FE_MENU_COLUMN.single.h, FE_MENU_COLUMN.single.centreY, FE_MENU.w]]) {
    const name = /name\s*=\s*"([a-z_]+)"/.exec(s2)[1], b = box(s2, name);
    assert.deepEqual([b.x, b.w, b.h, b.y], [0, w, h, c], name);
    assert.match(s2, /Origo = center/);
    assert.equal(c - h / 2, up.y + up.h + FE_MENU.frameGap, `${name}: one gap under the plate`);
  }
  assert.equal(box(MENU_UPPERLEFT, 'zin_menu_title_plate').y - FE_MENU.plaque[1], FE_MENU.gap, 'one gap under the emblem');
  assert.equal(FE_MENU_COLUMN.top + FE_MENU_COLUMN.height / 2, 0, 'the column is centred on the screen');
  // Change background: the commands' tablet, FE_MENU.corner from the corner
  const cb = box(CHANGE_BACKGROUND, 'change_background'), cbb = box(CHANGE_BACKGROUND, 'change_background_button');
  assert.deepEqual([cb.x, cb.y, cb.w, cb.h], [-FE_MENU.corner, -FE_MENU.corner, ...FE_MENU.tablet]);
  assert.deepEqual([cbb.x, cbb.y, cbb.w, cbb.h], [0, 0, ...FE_MENU.tablet]);
});

test('Frontend country selection: every row centred on the window, two panels of one width either side of the axis, flush with the realms', () => {
  const W = SELECTION_WINDOW, half = FE_SELECT.w / 2;
  assert.equal(box(W, 'gamesetup_interesting_countries_window').w, FE_SELECT.w);
  for (const n of ['zin_select_title_plate', 'title', 'countries', 'countries_medium']) assert.equal(centre(box(W, n)), half, n);
  // the land tabs as the engine lays them (measured on b18 and b19): the row's centre LAND_TABS_ENGINE_SHIFT right of a centred box's
  const tabs = box(W, 'filters');
  assert.equal(centre(tabs) + LAND_TABS_ENGINE_SHIFT, half, 'the tab row on the axis');
  assert.ok(FE_SELECT.tabs.rowW <= tabs.w - Math.abs(tabs.x) * 2 || FE_SELECT.tabs.rowW < tabs.w, 'the box wider than the row, so the engine does not squeeze it');
  assert.match(W, /name = "filters"[\s\S]*?format = center/);
  // the flags: the engine lays its grid from the left edge, so the first flag's left edge stands on the first portrait's
  assert.equal(box(W, 'countries_mini').x + MINI_FLAG_X, box(W, 'countries').x);
  // the window fits a 1280 x 720 screen
  const win = box(W, 'gamesetup_interesting_countries_window');
  assert.ok(win.w <= FE_SELECT_FIT.window[0] && win.h <= FE_SELECT_FIT.window[1], `the window is ${win.w} x ${win.h}`);
  // the row of realms: nine entries of FE_ENTRY.w on FE_ENTRY.step, centred
  const row = box(W, 'countries');
  assert.equal(row.w, 9 * FE_ENTRY.step - (FE_ENTRY.step - FE_ENTRY.w));
  assert.match(W, new RegExp(`slotsize = \\{ width = ${FE_ENTRY.step} height = 0 \\}`));
  // the panels: one width and height, one top line, mirror images about the axis, the outer edges on the row's
  const p = ['realm', 'history'].map(k => box(W, `zin_select_${k}_panel`)), bands = ['realm', 'history'].map(k => box(W, `zin_select_${k}_band`));
  assert.equal(p[0].w, p[1].w, 'one width');
  assert.equal(p[0].h, p[1].h, 'one height');
  assert.equal(p[0].y, p[1].y, 'one top line');
  assert.equal((p[0].x + p[1].x + p[1].w) / 2, half, 'the pair centred on the axis');
  assert.deepEqual(bands.map(b => [b.x, b.y, b.w]), p.map(b => [b.x, b.y, b.w]), 'each band along its panel\'s top');
  assert.equal(p[0].x, row.x, 'the realm panel starts with the first realm');
  assert.equal(p[1].x + p[1].w, row.x + row.w, 'Brief History ends with the last realm');
  // the headings on the bands: the realm's name and Brief History; Information's heading is hidden (the pairs belong to the realm)
  for (const [n, k] of [['nation_title', 0], ['history_title', 1]]) { const b = box(W, n); assert.deepEqual([b.x, b.y, b.w], [p[k].x, p[k].y, p[k].w], n); }
  assert.match(W, /name = "info_title"\s*\n\s*position = \{ x = 0 y = 2000 \}[\s\S]*?hide = yes/);
  // the realm panel: the portrait's slot at the left, Information beside it, the icon row under both, centred; nothing overlapping and
  // nothing outside the panel under its band
  const G = FE_REALM_GRID, r = FE_SELECT.realm, ov = box(W, 'minor_portrait_overlay'), info = box(W, 'info'), sp = box(W, 'spirit'), inner = p[0].y + FE_SELECT.band;
  assert.deepEqual([ov.x, ov.y], G.overlay);
  assert.ok(ov.x >= p[0].x + r.pad && ov.y >= inner, 'the slot inside the panel');
  assert.ok(info.x >= ov.x + G.slot[0] + r.gap && info.x + info.w <= p[0].x + p[0].w - r.pad && info.y >= inner, 'Information beside the slot');
  assert.ok(sp.y >= Math.max(ov.y + G.slot[1], info.y + info.h) && sp.y + sp.h <= p[0].y + p[0].h - r.pad, 'the icon row under both, inside the panel');
  assert.equal(sp.x + sp.w / 2, p[0].x + p[0].w / 2, 'the icon row centred in the panel');
  assert.equal(G.ideasX - r.faction[0], r.iconGap); assert.equal(G.ideaStep - r.idea[0], r.iconGap); assert.equal(G.focusStep - r.focus[0], r.iconGap);
  assert.equal(G.focusX - G.ideasX, 3 * G.ideaStep, 'the focuses follow the spirits at the same gap');
  assert.deepEqual(r.focus, r.idea, 'the focuses take the spirits\' cell');
  assert.match(FOCUS_ENTRY, new RegExp(`scale = ${r.focusScale}`));
  // Back and Select Country: one tablet, a pair centred on the axis, FE_SELECT.buttonsGap under the panels
  const back = box(W, 'back_button'), sel = box(W, 'select_button');
  assert.deepEqual([back.w, back.h], [sel.w, sel.h]);
  assert.deepEqual([back.w, back.h], FE_SELECT.tablet);
  for (const t of [FE_SELECT.tablet, FE_MENU.tablet]) assert.ok(FE_TABLETS.some(x => x.join() === t.join()), `a strip at ${t.join(' x ')}`);
  assert.equal((back.x + sel.x + sel.w) / 2, half);
  assert.equal(back.y, p[0].y + p[0].h + FE_SELECT.buttonsGap);
  assert.equal(box(W, 'gamesetup_interesting_countries_window').h, back.y + back.h + FE_SELECT.bottom, 'the window ends under the buttons');
  // the realm entry: the portrait, the flag and the name centred on the entry, every name on one band and baseline
  const e = COUNTRY_ENTRY, mid = FE_ENTRY.w / 2, pt = box(e, 'country_leader'), fl = box(e, 'country_flag'), nm = box(e, 'country_name');
  assert.ok(Math.abs(pt.x + 156 * FE_ENTRY.portrait.scale / 2 - mid) <= 0.5, 'the portrait');
  assert.equal(fl.x + 41, mid, 'the flag (82 wide)');
  assert.equal(nm.x + nm.w / 2, mid, 'the name');
  assert.deepEqual([nm.y, FE_ENTRY.name.h], [FE_ENTRY.name.y, 21]);
});

test('Frontend: the menu column fits a 720 px screen with room to spare', () => {
  assert.ok(FE_MENU_COLUMN.height + FE_MENU_FIT.spare <= FE_MENU_FIT.screen, `the column is ${FE_MENU_COLUMN.height} px`);
  assert.equal(FE_MENU_COLUMN.height, FE_MENU.plaque[1] + FE_MENU.gap + FE_MENU.plate + FE_MENU.frameGap + FE_MENU_COLUMN.bottom.h);
});

// The reading face's advances (gfx/fonts/hoi4_typewriter16.fnt) and a word wrap as the engine wraps: the lines a text takes at a width.
const fontAdvances = () => new Map([...readFileSync(new URL('../../gfx/fonts/hoi4_typewriter16.fnt', import.meta.url), 'latin1').matchAll(/char id=(\d+).*?xadvance=(-?\d+)/g)].map(m => [Number(m[1]), Number(m[2])]));
const wrappedLines = (adv, text, width) => {
  let lines = 0;
  for (const para of text.split('\\n')) {
    let cur = 0; lines++;
    for (const word of para.split(' ')) {
      const w = [...word].reduce((a, c) => a + (adv.get(c.codePointAt(0)) ?? 6), 0), sp = adv.get(32) ?? 4;
      if (cur && cur + sp + w > width) { lines++; cur = w; } else cur += (cur ? sp : 0) + w;
    }
  }
  return lines;
};

test('Frontend country selection: Brief History keeps its text inside the vellum\'s rim and above its lower studs, and every history fits it', { skip: !existsSync(new URL('../../gfx/fonts/hoi4_typewriter16.fnt', import.meta.url)) && 'no built fonts' }, () => {
  const W = SELECTION_WINDOW, H = FE_SELECT.history;
  const p = box(W, 'zin_select_history_panel'), t = box(W, 'history'), h = Number(/name = "history"[\s\S]*?maxHeight = (\d+)/.exec(W)[1]);
  assert.ok(t.x >= p.x + H.pad && t.x + t.w <= p.x + p.w - H.pad, `${H.pad} px from the sides`);
  assert.equal(t.w, p.w - 2 * H.pad, 'the text box takes the vellum\'s full inset width');
  assert.ok(t.y >= p.y + FE_SELECT.band + H.top && t.y + h <= p.y + p.h - H.bottom, 'under the band and above the studs');
  const adv = fontAdvances(), lineH = Number(/lineHeight=(\d+)/.exec(readFileSync(new URL('../../gfx/fonts/hoi4_typewriter16.fnt', import.meta.url), 'latin1'))[1]);
  const width = Number(/name = "history"[\s\S]*?maxWidth = (\d+)/.exec(W)[1]), height = Number(/name = "history"[\s\S]*?maxHeight = (\d+)/.exec(W)[1]);
  const loc = readFileSync(new URL('../../localisation/english/zin_bookmark_l_english.yml', import.meta.url), 'utf8').split(/\r?\n/).filter(l => /Founded /.test(l)).map(l => /"(.*)"/.exec(l)[1]);
  assert.ok(loc.length > 0);
  for (const h of loc) assert.ok(wrappedLines(adv, h, width) * lineH <= height, `${h.slice(0, 40)}: ${wrappedLines(adv, h, width)} lines in ${height} px`);
});

// The base game's tutorial (Italy 1936) and its hints stay out of ZIN (the lead, 17 November 2026): the game enters tutorial mode only
// from the main menu's sp_tutorial_button, and the hint windows (tutorial_hint_*) live only in tutorialscreen.gui, which shows them in
// tutorial mode. So the built main menu keeps that button hidden below its window and no other control names FE_TUTORIAL, no file ZIN
// writes names a tutorial window, and tutorialscreen.gui is never overridden. The next capture confirms that no hint opens in the
// first minutes of a new game.
test('Frontend: the base game\'s tutorial and its hints are unreachable in the built files', { skip: !game && 'no installed game' }, async () => {
  const { readdirSync } = await import('node:fs');
  const { OVERRIDE_FILES } = await import('./lib/ui_plan.mjs');
  const vanilla = f => readFileSync(`${GAME}/interface/${f}`, 'latin1');
  const guis = readdirSync(`${GAME}/interface`).filter(f => f.endsWith('.gui'));
  // in the base game, the hint windows are tutorialscreen.gui's alone and FE_TUTORIAL is the one entry
  const hints = [...vanilla('tutorialscreen.gui').matchAll(/name\s*=\s*"(tutorial_hint_[A-Za-z_0-9]+)"/gi)].map(m => m[1]);
  assert.ok(hints.length >= 20, `${hints.length} hint windows`);
  for (const f of guis.filter(f => f !== 'tutorialscreen.gui')) assert.doesNotMatch(vanilla(f), /tutorial_hint_|tutorial_screen_/i, `${f} names no tutorial window`);
  assert.deepEqual(guis.filter(f => /"FE_TUTORIAL"/.test(vanilla(f))), ['frontendmainview.gui']);
  // ZIN never writes tutorialscreen.gui, and its main menu hides the one entry
  assert.ok(!OVERRIDE_FILES.includes('interface/tutorialscreen.gui'));
  const menu = frontendOverrides().get('interface/frontendmainview.gui');
  assert.equal((menu.match(/"FE_TUTORIAL"/g) ?? []).length, 1);
  assert.match(menu, /name = "sp_tutorial_button"\s*position = \{ x = -?\d+ y = 2000 \}[^}]*?hide = yes/);
  for (const [f, text] of frontendOverrides()) assert.doesNotMatch(text, /tutorial_hint_|tutorial_screen_/i, `${f} names no tutorial window`);
  // and in the applied mod, when present: no interface file names a tutorial window, and no tutorialscreen.gui
  const ZIN_INTERFACE = new URL('../../interface/', import.meta.url);
  if (existsSync(ZIN_INTERFACE)) {
    const mine = readdirSync(ZIN_INTERFACE).filter(f => f.endsWith('.gui'));
    assert.ok(!mine.includes('tutorialscreen.gui'));
    for (const f of mine) assert.doesNotMatch(readFileSync(new URL(f, ZIN_INTERFACE), 'latin1'), /tutorial_hint_|tutorial_screen_/i, `${f} names no tutorial window`);
  }
});

// The background list in the kit (the lead, 17 November 2026): it opens above the "Change background" tablet with its right edge on the
// tablet's and stays on a 720 px screen; its switch and its pictures stand inside the frame's gilt bead; three pictures show at a time;
// each picture's chosen state is the kit slot's lit rule; no base-game chrome is left in the list.
test('Frontend: the background list is a kit window above its tablet, inside the bead and on a 720 px screen', { skip: !game && 'no installed game' }, async () => {
  const { BG_LIST: B, AVAILABLE_BACKGROUND } = await import('./modules/ui_frontend.mjs');
  const top = 720 - FE_MENU.corner - FE_MENU.tablet[1] - FE_MENU.corner - B.h;
  assert.ok(top >= FE_MENU.corner, `the list's top at ${top}`);
  assert.ok(B.x >= B.bead.side + B.pad && B.x + B.listW <= B.w - B.bead.side - B.pad, 'switch and list inside the bead, side to side');
  assert.ok(B.checkY >= B.bead.end + B.pad && B.listY + B.listH <= B.h - B.bead.end - B.pad, 'switch and list inside the bead, top to bottom');
  assert.equal(B.listH, 3 * (B.pic[1] + B.gap), 'three pictures high');
  assert.match(CHANGE_BACKGROUND, /name = "background_selection"[\s\S]*?GFX_zin_plate_328x636[\s\S]*?GFX_zin_kit_check[\s\S]*?GFX_zin_kit_well[\s\S]*?zin_kit_vertical_slider/);
  assert.doesNotMatch(CHANGE_BACKGROUND, /GFX_tiled_window2_1b_border|GFX_generic_checkbox|right_vertical_slider/);
  assert.match(AVAILABLE_BACKGROUND, /name = "highlight"[\s\S]*?GFX_tiled_frame_selected/);
  const kit = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8'));
  const lit = kit.engine.find(e => e.texture === 'gfx/interface/career_profile/tiled_frame_selected.dds');
  assert.deepEqual(lit?.size, [100, 100], 'the base file\'s size (the asset check holds a replaced base file to its shape); the engine stretches the nine-slice over the slot');
  assert.ok(lit.frames[0][0].hollow && lit.frames[0][0].piece === 'slot', 'the chosen rim is the kit slot\'s lit rule, hollow');
  const menu = frontendOverrides().get('interface/frontendmainview.gui');
  assert.equal(topWindows(menu).filter(w => w.name === 'available_background').length, 1);
});

// The country selection on the map (the lead, 18 November 2026): the rails span the screen, the date plate is on the screen's centre, the
// rails' three groups clear each other and the two panels fit between the rails at 1280 x 720; the realm panel ends `under` px below its
// last line; the difficulty tablets fit the panel and their names fit between the tablets' caps.
test('Frontend map screen: the rails\' groups clear at 1280, the date plate on the centre, both panels fit 1280 x 720, panels sized to content', { skip: !existsSync(new URL('../../gfx/fonts/hoi_16mbs.fnt', import.meta.url)) && 'no built fonts' }, async () => {
  const { FE_SETUP: S, FE_DIFFICULTY: D, SETUP_VIEW, COUNTRY_DETAILS, GAMEPLAY_SETTINGS } = await import('./modules/ui_frontend.mjs');
  const { loadFont } = await import('./lib/fontmetrics.mjs');
  const { fileURLToPath } = await import('node:url');
  const [W, H] = [1280, 720], half = S.date.plate[0] / 2;
  assert.ok(S.left.end + S.groupGap <= W / 2 - half, 'the left group clears the date plate');
  assert.ok(W - S.right.width - S.groupGap >= W / 2 + half, 'the right group clears the date plate');
  assert.match(SETUP_VIEW, /name ="scenario_window"\s*\n\s*orientation = center_up\s*\n\s*position = \{ x=-(\d+) /);
  assert.equal(Number(/name ="scenario_window"\s*\n\s*orientation = center_up\s*\n\s*position = \{ x=-(\d+) /.exec(SETUP_VIEW)[1]), half, 'the date plate is centred on the rail, so on the screen');
  assert.match(SETUP_VIEW, /name ="top"[\s\S]*?size = \{ width=100% height =96\}/);
  assert.ok(S.top + S.gap + S.realm.h + S.gap + S.settings.h + S.gap + S.bottom <= H, 'the two panels fit between the rails at 720');
  const R = S.realm;
  assert.equal(R.h, R.pairsY + 2 * R.rowH + S.panel.under + S.panel.frame, 'the realm panel ends `under` px below its last line');
  // the heading row: the name beside the portrait, the emblem and the chart at its right end; the spirits left of the emblems
  assert.equal(R.pieX + R.pie.frame[0], S.panel.w - S.panel.pad, 'the chart ends the row');
  assert.ok(R.headW > 0 && R.headX + R.headW + R.gap === R.emblemX, 'the name runs from the portrait to the emblems');
  assert.ok(R.spiritX >= R.headX && R.spiritSmallX >= R.headX, 'the spirit grids stand inside the row, left of the emblems');
  // the four lines: each column's labels fit its label width, each column's values its value width
  const body = await loadFont(R.font, fileURLToPath(new URL('../../', import.meta.url)));
  for (const [c, labels] of [[0, ['Alignment', 'Rule']], [1, ['Next Election', 'Ruling Party']]]) for (const l of labels) assert.ok(body.width(l) <= R.labelW[c] - 6, `${l} in its column`);
  // the values measured in the same face: the longest rule (the stances' names), and a party name of 120 px (100 px before the text size
  // of 7c27796c6, times its 1.2)
  const { IDEOLOGIES } = await import('./modules/ideologies.mjs');
  const rule = Math.max(...Object.values(IDEOLOGIES).flatMap(d => Object.values(d.stances).map(([n]) => body.width(n))));
  assert.ok(2 * R.colW + R.colGap <= S.panel.inner && R.colW - R.labelW[0] >= rule && R.colW - R.labelW[1] >= 120, `room for the longest rule (${rule} px) and a 120 px party`);
  // the five difficulties across the panel's inner width, their names clear of the caps
  assert.ok(5 * D.size[0] + 4 * 4 <= S.panel.inner && S.settings.diffStep >= D.size[0] + 4);
  const f = await loadFont('hoi_16mbs', fileURLToPath(new URL('../../', import.meta.url)));
  for (const n of ['Burgher', 'Pilgrim', 'Man-at-arms', 'Veteran', 'Champion']) assert.ok(f.width(n) <= D.size[0] - 2 * (D.to[0] + D.air), `${n} between the caps with ${D.air} px each side`);
  // the rules button's word clears its tablet's caps (capture 05 of the 28 November playtest: "Custom Game Rules" filled it edge to edge)
  const f18 = await loadFont('hoi_18mbs', fileURLToPath(new URL('../../', import.meta.url)));
  const { replace: rules } = (await import('./modules/frontend.mjs')).frontendText(data, '0.1.0');
  assert.ok(f18.width(rules.FE_DIFFICULTY_CUSTOM_BTN) <= S.settings.custom[0] - 2 * (D.to[0] + D.air), `the rules word between its tablet's caps with ${D.air} px each side`);
  // every panel stands on the woad inside the thin frame, no green ground
  for (const g of [COUNTRY_DETAILS, GAMEPLAY_SETTINGS]) { assert.match(g, /quadTextureSprite = "GFX_zin_kit_frame_thin"/); assert.match(g, /GFX_econ_ground_\d+x\d+/); assert.doesNotMatch(g, /frame_cloth|kit_cloth\b/); }
  assert.doesNotMatch(SETUP_VIEW + COUNTRY_DETAILS + GAMEPLAY_SETTINGS, /frame_cloth/);
});

// ---------------------------------------------------------------------------------------------------- the opening screen (owner answer 230, 27 November 2026)
// "The opening screen should also have the mod description and socials ... the text ZIN is touching the ui ... the ui has a weird texture, like
// some kind of overlay, and not one block." The frames are solid plates (modules/ui_plates.mjs), the title stands clear of them, the wide frame holds
// the description, the commands and the community links in three columns, and the Steam Workshop link waits for its page.
test('Frontend main menu: the title and its line stand clear of the plate\'s rules, the plate carries no version line, and both texts fit between the sides', async () => {
  const { FE_PLATE_FIELD } = await import('./modules/ui_frontend.mjs');
  const { loadFontFile } = await import('./lib/fontmetrics.mjs');
  const { ZIN } = await import('./lib/paths.mjs');
  const font = f => loadFontFile(`${ZIN}/gfx/fonts/${f}.fnt`);
  const plateY = FE_MENU.plaque[1] + FE_MENU.gap, F = FE_PLATE_FIELD, pad = FE_MENU.pad;
  const name = box(MENU_UPPERLEFT, 'zin_menu_title'), sub = { ...box(MENU_UPPERLEFT, 'zin_menu_subtitle'), h: textH(MENU_UPPERLEFT, 'zin_menu_subtitle') };
  const capitalTop = name.y - plateY + FE_MENU.name.capitalTop, capitalBottom = capitalTop + FE_MENU.name.capital;
  assert.ok(capitalTop >= F.top + pad, `the capital starts ${capitalTop - F.top} px under the top rule, clear space ${pad}`);
  assert.ok(sub.y - plateY >= capitalBottom + FE_MENU.line.gap, 'the subtitle under the capital');
  const subBottom = sub.y - plateY + sub.h;
  assert.ok(subBottom + pad <= FE_MENU.plate - F.bottom, `the subtitle's box ends ${FE_MENU.plate - F.bottom - subBottom} px over the bottom rule, clear space ${pad}`);
  assert.equal(FE_MENU.plate, subBottom + pad + F.bottom, 'the plate is no taller than its two lines need');
  assert.doesNotMatch(MENU_UPPERLEFT, /zin_menu_version/, 'the version stands in the wide frame');
  const room = FE_MENU.w - F.left - F.right - 2 * pad, loc = frontendText().loc;
  assert.ok((await font('zin_title')).width(loc.ZIN_MENU_TITLE) + 2 <= room, 'ZIN fits between the plate\'s sides, clear space on both');
  assert.ok((await font('hoi_24header')).width(loc.ZIN_MENU_SUBTITLE) + 2 <= room, 'the subtitle fits likewise');
});

test('Frontend main menu: the wide frame holds the description, the commands and the community links in three columns inside its field', async () => {
  const { FE_COLUMNS, FE_PLATE_FIELD } = await import('./modules/ui_frontend.mjs');
  const { loadFontFile } = await import('./lib/fontmetrics.mjs');
  const { ZIN } = await import('./lib/paths.mjs');
  const C = FE_COLUMNS, F = FE_PLATE_FIELD, W = FE_MENU.wide;
  assert.equal(box(MENU_BOTTOM, 'mainmenu_panel_bottom').w, W);
  // the columns: left, commands, right: one gap between neighbours, the same room either side, inside the field
  assert.equal(C.left.x + C.left.w + FE_MENU.columnGap, C.wideX, 'one gap between the description and the commands');
  assert.equal(C.wideX + FE_MENU.tablet[0] + FE_MENU.columnGap, C.right.x, 'one gap between the commands and the links');
  assert.equal(C.left.w, C.right.w, 'the two side columns are one width');
  assert.equal(C.left.x - F.left, W - F.right - (C.right.x + C.right.w), 'the side columns stand the same distance from their sides');
  assert.ok(C.left.x >= F.left + C.pad && C.right.x + C.right.w <= W - F.right - C.pad);
  // the description: the heading on the commands' first row, the body on the rows under it, the version on the last
  const tb = n => ({ ...box(MENU_BOTTOM, n), h: textH(MENU_BOTTOM, n) }), h1 = tb('zin_menu_about_heading'), body = tb('zin_menu_about_text'), ver = tb('zin_menu_version'), h2 = tb('zin_menu_community_heading');
  assert.deepEqual([h1.x, h1.w, h2.x, h2.w], [C.left.x, C.left.w, C.right.x, C.right.w]);
  assert.equal(h1.y, h2.y, 'the two headings on one line');
  assert.ok(h1.y >= menuRowY(0) && h1.y + h1.h <= menuRowY(0) + FE_MENU.tablet[1], 'the headings on the commands\' first row');
  assert.ok(body.y >= h1.y + h1.h && body.y + body.h <= ver.y, 'the body between the heading and the version');
  assert.ok(ver.y + ver.h <= FE_MENU_COLUMN.bottom.h - F.bottom, 'the version over the bottom rule');
  const loc = frontendText().loc, f18 = await loadFontFile(`${ZIN}/gfx/fonts/${C.body.font}.fnt`);
  const lines = f18.wrap(loc.ZIN_MENU_ABOUT_TEXT, body.w).length;
  assert.ok(lines * C.body.lineH <= body.h, `${lines} lines of ${C.body.lineH} px in a body ${body.h} px tall`);
  assert.ok(lines >= 4, 'a description of some length, not a slogan');
  // the words are the mod's own and scan clean: nothing of the Hidden Council, no later state of the world
  assert.deepEqual(textProblems('ZIN_MENU_ABOUT_TEXT', loc.ZIN_MENU_ABOUT_TEXT), []);
  assert.match(loc.ZIN_MENU_ABOUT_TEXT, /Hearts of Iron IV/, 'it says what ZIN is built on');
});

test('Frontend main menu: the community links open their pages by the button\'s web_link, each with a glyph, a label and a hover text; Steam Workshop has no button until it has a page', async () => {
  const { SOCIALS, FE_COLUMNS, socialSprite, plateSprite, FE_PLATES, frontendGfx } = await import('./modules/ui_frontend.mjs');
  const { loadFontFile } = await import('./lib/fontmetrics.mjs');
  const { ZIN } = await import('./lib/paths.mjs');
  const loc = frontendText().loc, C = FE_COLUMNS, f20 = await loadFontFile(`${ZIN}/gfx/fonts/${C.link.font}.fnt`);
  assert.deepEqual(SOCIALS.map(s => s.key), ['github', 'discord', 'youtube', 'workshop']);
  assert.deepEqual(SOCIALS.filter(s => s.url).map(s => s.url), ['https://github.com/klimPaskov/zin', 'https://discord.gg/rAXesGcT2t', 'https://www.youtube.com/@ChaosRedux']);
  const xs = new Set(), rows = [];
  for (const s of SOCIALS) {
    const KEY = s.key.toUpperCase();
    assert.ok(loc[`ZIN_MENU_SOCIAL_${KEY}`] && loc[`ZIN_MENU_SOCIAL_${KEY}_TT`], `${s.key}: its label and its hover text are written`);
    assert.match(loc[`ZIN_MENU_SOCIAL_${KEY}_TT`], /Opens in your web browser/, `${s.key}: the hover text says the link leaves the game`);
    for (const k of [`ZIN_MENU_SOCIAL_${KEY}`, `ZIN_MENU_SOCIAL_${KEY}_TT`]) assert.deepEqual(textProblems(k, loc[k]), []);
    const labelBoxW = FE_MENU.tablet[0] - C.link.labelFrom - C.link.labelTo;
    assert.ok(f20.width(loc[`ZIN_MENU_SOCIAL_${KEY}`]) + 2 <= labelBoxW, `${s.key}: its label fits the room between the glyph and the tablet's end`);
    if (!s.url) { assert.doesNotMatch(MENU_BOTTOM, new RegExp(`name = "zin_menu_${s.key}_button"`), `${s.key}: no button without a page`); continue; }
    assert.match(s.url, /^https:\/\//);
    const b = box(MENU_BOTTOM, `zin_menu_${s.key}_button`), i = box(MENU_BOTTOM, `zin_menu_${s.key}_icon`), l = box(MENU_BOTTOM, `zin_menu_${s.key}_label`);
    assert.match(MENU_BOTTOM, new RegExp(`name = "zin_menu_${s.key}_button"[\\s\\S]*?web_link = "${s.url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?pdx_tooltip = "ZIN_MENU_SOCIAL_${KEY}_TT"`));
    assert.match(MENU_BOTTOM, new RegExp(`name = "zin_menu_${s.key}_icon"[\\s\\S]*?${socialSprite(s.key)}[\\s\\S]*?alwaystransparent = yes`), `${s.key}: the glyph lets the click through to the button`);
    assert.match(MENU_BOTTOM, new RegExp(`name = "zin_menu_${s.key}_label"[\\s\\S]*?text = "ZIN_MENU_SOCIAL_${KEY}"[\\s\\S]*?alwaystransparent = yes`));
    assert.equal(b.y, menuRowY(s.row), `${s.key}: on its row of the commands' step`);
    assert.ok(b.x >= C.right.x && b.x + FE_MENU.tablet[0] <= C.right.x + C.right.w, `${s.key}: inside the community column`);
    assert.ok(i.x >= b.x + C.link.iconX - 1 && l.x >= i.x + 24 && l.x + l.w <= b.x + FE_MENU.tablet[0], `${s.key}: glyph, then label, inside the tablet`);
    xs.add(b.x); rows.push(s.row);
  }
  assert.equal(xs.size, 1, 'the link tablets in one column');
  assert.ok(rows.every(r => r > 0), 'the links under the heading');
  // the place for the Workshop is marked in the source and in the file
  assert.match(MENU_BOTTOM, /# zin_menu_workshop_button: no Steam Workshop page yet/);
  // every glyph and every plate has its sprite, and each sprite its texture
  const gfx = frontendGfx([]);
  for (const s of SOCIALS) assert.match(gfx, new RegExp(`name = "${socialSprite(s.key)}"\\s+texturefile = "gfx/interface/zin/frontend/social_${s.key}\\.dds"`));
  // every plate the windows name is a size buildPlates can cut (it writes the sprite and the texture: test ui_plates.test.mjs), and each window names its own
  for (const p of FE_PLATES) { assert.ok(p[0] >= 128 && p[1] >= 128, `plate ${p.join(' x ')} holds its corners`); assert.match(MENU_UPPERLEFT + MENU_SINGLE_PLAYER + MENU_BOTTOM + CHANGE_BACKGROUND, new RegExp(plateSprite(p))); }
  for (const s of [MENU_UPPERLEFT, MENU_SINGLE_PLAYER, MENU_BOTTOM, CHANGE_BACKGROUND]) assert.doesNotMatch(s, /GFX_zin_kit_frame"/, 'no stretched kit frame in the opening screen\'s windows');
});

// the setup family's grid (FE_FAMILY): read a window's own element by path from the written file
const setupWindow = name => { const setup = frontendOverrides().get('interface/frontendgamesetupview.gui'), win = topWindows(setup).find(x => x.name === name); return setup.slice(win.start, win.end); };
// an element's own position, before or after its name line (the base game writes some first): from its block's opening brace on
const elementAt = (text, name) => {
  const at = new RegExp(`name = ?"${name}"`).exec(text)?.index ?? -1;
  assert.ok(at >= 0, `${name} is written`);
  const m = /position = \{ x = (-?\d+) y = (-?\d+) \}/.exec(text.slice(text.lastIndexOf('{\n', at)));
  assert.ok(m, `${name} has a position`);
  return [Number(m[1]), Number(m[2])];
};
const advances = font => new Map([...readFileSync(new URL(`../../gfx/fonts/${font}.fnt`, import.meta.url), 'latin1').matchAll(/char id=(\d+).*?xadvance=(-?\d+)/g)].map(m => [Number(m[1]), Number(m[2])]));
const strWidth = (font, s) => { const a = advances(font); return [...s].reduce((w, c) => w + (a.get(c.codePointAt(0)) ?? 0), 0); };

test('Frontend setup family: each window on a plate of its size, its title plate and title centred, its content inside the field', () => {
  const F = FE_FAMILY, field = { left: 26, right: 26, top: 34, bottom: 40 };
  for (const [name, W] of [['gamesetup_pick_random_country_window', FE_RANDOM], ['gamesetup_custom_gameplay_settings_window', FE_RULES], ['gamesetup_scenario_window', FE_SCENARIO], ['gamesetup_load', FE_LOAD]]) {
    const text = setupWindow(name);
    assert.match(text, new RegExp(`size = \\{ width = ${W.w} height = ${W.h}\\s?\\}`), `${name} size`);
    assert.ok(text.includes(`GFX_zin_plate_${W.w}x${W.h}`), `${name} plate`);
    const [px] = elementAt(text, 'zin_setup_title');
    assert.equal(px * 2 + F.title.plate[0], W.w, `${name}: title plate centred`);
    if (/window_title_bar/.test(text)) {
      assert.match(text, new RegExp(`name = "window_title_bar"\\s*position = \\{ x = 0 y = ${F.title.y} \\}\\s*size = \\{ width = ${W.w} height`), `${name}: title bar across the window`);
      assert.match(text, new RegExp(`position = \\{ x = ${-F.title.text / 2} y = -13 \\}[\\s\\S]{0,120}maxWidth = ${F.title.text}`), `${name}: title box centred on the bar`);
    }
    for (const box of [W.well, W.list, W.band, W.descWell].filter(Boolean)) {
      assert.ok(box[0] >= field.left && box[0] + box[2] <= W.w - field.right, `${name}: ${box} inside the side field`);
      assert.ok(box[1] >= field.top && box[1] + box[3] <= W.h - field.bottom - F.gap, `${name}: ${box} above the foot`);
      if (W.bar) assert.ok(box[1] + box[3] + F.gap <= W.bar, `${name}: ${box} clear of the buttons`);
    }
    if (W.bar) assert.equal(W.bar + F.button[1] + F.gap + field.bottom, W.h, `${name}: the button row ${F.gap} px over the field's foot`);
  }
});

test('Frontend setup family: one button row per window, one tablet on one baseline, the way back at the left and the action at the right', () => {
  const F = FE_FAMILY, tablet = `GFX_zin_frontend_tablet_${F.button[0]}x${F.button[1]}`;
  assert.ok(FE_TABLETS.some(t => t[0] === F.button[0] && t[1] === F.button[1]), 'the family\'s tablet is built');
  const row = (name, buttons) => { const text = setupWindow(name); return buttons.map(b => { assert.match(text, new RegExp(`name = "${b}"[\\s\\S]{0,200}?quadTextureSprite ="?${tablet}`), `${name}: ${b} on the tablet`); return elementAt(text, b); }); };
  const random = row('gamesetup_pick_random_country_window', ['close_button', 'pick_random_button']);
  assert.ok(random.every(([, y]) => y === 0) && random[0][0] === 0 && random[1][0] + F.button[0] === FE_RANDOM.inner, 'Close at the left, Select Random at the right, one baseline');
  const rules = row('gamesetup_custom_gameplay_settings_window', FE_RULES.order);
  assert.deepEqual(FE_RULES.order.at(-1), 'close_button', 'Apply at the right');
  assert.ok(rules.every(([, y]) => y === 0), 'House Rules: one baseline');
  const gaps = rules.slice(1).map(([x], i) => x - rules[i][0] - F.button[0]);
  assert.ok(Math.max(...gaps) - Math.min(...gaps) <= 1 && rules[0][0] === 0 && rules.at(-1)[0] + F.button[0] === FE_RULES.well[2], `House Rules: even across the field (${gaps})`);
  const scenario = row('gamesetup_scenario_window', ['back_button', 'select_button']);
  assert.ok(scenario[0][1] === FE_SCENARIO.bar && scenario[1][1] === FE_SCENARIO.bar && scenario[0][0] === F.m && scenario[1][0] + F.button[0] === FE_SCENARIO.w - F.m, 'Back at the left, Select at the right');
});

test('Frontend setup family: each checkbox right before its label in one row, the labels and buttons hold their text', { skip: !existsSync(new URL('../../gfx/fonts/hoi_18mbs.fnt', import.meta.url)) && 'no built fonts' }, () => {
  const F = FE_FAMILY, R = FE_RANDOM, text = setupWindow('gamesetup_pick_random_country_window');
  ['include_interesting_majors', 'include_interesting_minors', 'include_other_countries'].forEach((k, i) => {
    assert.deepEqual(elementAt(text, `${k}_cb`), [R.checkX, R.rowY(i)], `${k}: box in its row`);
    assert.deepEqual(elementAt(text, `${k}_text`), [R.checkX + F.check[0] + F.labelGap, R.rowY(i)], `${k}: label right after its box`);
  });
  assert.equal(R.rowY(R.rows - 1) + F.row + F.pad, R.well[3], 'the rows fill the well');
  // the labels as the mod writes them (its English replace files; a later file wins)
  const loc = Object.fromEntries(['00_zin_platform_l_english.yml', 'zin_frontend_replace_l_english.yml'].flatMap(f => [...readFileSync(new URL(`../../localisation/replace/${f}`, import.meta.url), 'utf8').matchAll(/^ (\w+):0? "(.*)"\r?$/gm)].map(m => [m[1], m[2]])));
  for (const k of ['FE_INTERESTING_MAJORS', 'FE_INTERESTING_MINORS', 'FE_OTHER_COUNTRIES']) assert.ok(strWidth('hoi_18mbs', loc[k]) + 2 <= R.labelW, `${k} fits its label`);
  for (const s of ['Select Random', 'Select Scenario', 'Load Preset', 'Save Preset']) assert.ok(strWidth('hoi_18mbs', s) + 2 <= F.button[0] - 2 * 8, `${s} fits the tablet`);
});

test('Frontend setup family: the scenario window has one card per scenario of the world, its history beside the cards', () => {
  const books = readdirSync(new URL('../../common/bookmarks/', import.meta.url)).map(f => readFileSync(new URL(`../../common/bookmarks/${f}`, import.meta.url), 'utf8'));
  assert.equal(books.reduce((n, t) => n + (t.match(/^\tbookmark = \{/gm) ?? []).length, 0), FE_SCENARIO.entries, 'FE_SCENARIO.entries counts the scenarios');
  const C = FE_SCENARIO, text = setupWindow('gamesetup_scenario_window');
  assert.deepEqual(elementAt(text, 'bookmarks'), C.cards);
  assert.equal(C.cards[0] * 2 + C.entries * C.card[0] + (C.entries - 1) * C.cardGap, 2 * C.list[0] + C.list[2], 'the cards centred in their well');
  assert.equal(C.band[0], C.list[0] + C.list[2] + FE_FAMILY.gap, 'the history column a gap right of the cards');
  assert.equal(C.descWell[1] + C.descWell[3], C.list[1] + C.list[3], 'both columns end on one line');
  assert.deepEqual(elementAt(text, 'history_title'), [C.textX, C.band[1]], 'Brief History on its band at the column\'s margin');
});

test('Frontend: the load and Iron Oath save panels stand on solid plates without the base screen art', () => {
  for (const [name, sprite] of [['gamesetup_load', 'GFX_zin_plate_420x500'], ['gamesetup_ironman_save', 'GFX_zin_plate_420x560']]) {
    const text = setupWindow(name);
    assert.ok(text.includes(sprite), `${name} plate`);
    for (const y of [...text.matchAll(/name = ?"menu(?:_bottom)?"[\s\S]{0,120}?y = (-?\d+)/g)].map(m => Number(m[1]))) assert.ok(y < -1000, `${name}: base art off screen`);
  }
  const L = FE_LOAD, text = setupWindow('gamesetup_load');
  assert.deepEqual(elementAt(text, 'localgames_tab'), [L.tabs[0], L.tabY]);
  assert.deepEqual(elementAt(text, 'remotegames_tab'), [L.tabs[1], L.tabY]);
  assert.ok(text.includes('name = "zin_load_title"') && text.includes('name = "zin_load_well"'), 'the load panel\'s title and well');
  assert.deepEqual(elementAt(text, 'saves_dirs'), [FE_FAMILY.m, L.lineY], 'the save folder under the well');
});

test('Frontend: the lobby strip stands on a solid plate with both rows inside its field', () => {
  const setup = frontendOverrides().get('interface/frontendgamesetupview.gui');
  const win = topWindows(setup).find(x => x.name === 'gamesetup_multiplayer_settings_window'), text = setup.slice(win.start, win.end);
  assert.ok(text.includes('GFX_zin_plate_484x132'));
  for (const y of [...text.matchAll(/name = "(?:coop|hotjoin)_cb"\s*position = \{ x = \d+ y = (\d+) \}/g)].map(m => Number(m[1]))) assert.ok(y >= 34 && y + 24 <= 132 - 38, `checkbox at ${y}`);
});

test('Frontend: the setup windows carry wells and bands, and their rows are kit pieces', () => {
  const setup = frontendOverrides().get('interface/frontendgamesetupview.gui');
  for (const n of ['zin_rules_well', 'zin_random_well', 'zin_scenario_list_well', 'zin_scenario_history_band', 'zin_scenario_history_well', 'zin_load_well']) assert.ok(setup.includes(`name = "${n}"`), n);
  const row = topWindows(setup).find(x => x.name === 'game_rule_window'), text = setup.slice(row.start, row.end);
  assert.doesNotMatch(text, /GFX_tiled_generic_bg_1|GFX_tiled_decisions_bg_small/);
});
