// The court lane's windows (docs/plans/interface_r3/court_windows.md): Crown and Council first.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { GAME, ZIN } from './lib/paths.mjs';
import { militaryOverrides as builtOverrides, loadMilitaryUi, loadCourtWindows } from './modules/ui_military.mjs';
// A kit piece drawn at a size of its own is its sized copy, GFX_econ_<piece>_<w>x<h> (modules/ui_layout.mjs sizeKitPieces, sizedKitSprite):
// the tests read it as the piece it is cut from.
const unsized = text => text.replace(/"GFX_econ_([a-z_]+?)_\d+x\d+"/g, '"GFX_zin_kit_$1"');
const militaryOverrides = (...args) => { const r = builtOverrides(...args); for (const [k, v] of r.files) r.files.set(k, unsized(v)); return r; };
import { DATA as KIT, TOP_BAR_HEIGHT, WELL_INSET, kitGui } from './modules/ui_kit.mjs';
import { getKey } from './modules/ui_layout.mjs';
// The taller top bar the owner chose (K174), about 92 px: every window must still end inside 1280 x 720 under it.
const TALL_BAR = 92;
import { loadChancery, REALM_GUI_TEXT } from './modules/ui_chancery.mjs';
import { ideaTagsOverride } from './modules/ui_court.mjs';

const POLITICS = 'interface/countrypoliticsview.gui';
const POPUPS = 'interface/popupwindow.gui';
const PEACE = 'interface/peaceconferencewindow.gui';
const haveGame = existsSync(`${GAME}/${POLITICS}`);
// The economy lane's file may not exist yet in a checkout; the court windows do not depend on it.
const politics = () => militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(POLITICS);
const block = (text, name) => { const at = text.search(new RegExp(`\\n[\\t ]*name\\s*=\\s*"${name}"`)); let d = 0, i = at; for (; i < text.length; i++) { if (text[i] === '{') d++; else if (text[i] === '}' && --d < 0) break; } return text.slice(at, i).replace(/#[^\n]*/g, ''); };
const pair = (s, key) => { const m = new RegExp(`\\n[\\t ]*${key}\\s*=\\s*\\{\\s*(?:x|width)\\s*=\\s*(-?\\d+)\\s*(?:y|height)\\s*=\\s*(-?\\d+)`).exec(s); return m && [Number(m[1]), Number(m[2])]; };

test('Crown and Council is one 840 x 610 window under the top bar that ends inside 1280 x 720, also under the taller bar, its content inside the frame\'s gilt bead', { skip: !haveGame }, () => {
  const top = block(politics(), 'countrypoliticsview');
  assert.deepEqual(pair(top, 'show_position'), [0, TOP_BAR_HEIGHT]);
  const [w, h] = pair(top, 'size');
  // 610 since the window line is 110 (the owner's answer 131): it still ends inside 720
  assert.equal(w, 840); assert.equal(h, 610);
  assert.ok(Math.max(TOP_BAR_HEIGHT, TALL_BAR) + h <= 720 && w <= 1280);
});

test('Crown and Council sets every text it rebuilt in a face of 11 px capitals or more, in the colour of its ground', { skip: !haveGame }, () => {
  const text = politics(), readable = new Set(['hoi_18mbs', 'hoi_20bs', 'hoi_22tech', 'hoi_24header', 'hoi_36header', 'vic_22']);
  const grounds = { political_title: 'Y', ideology: 'W', elections: 'W', leader_name: 'W', title: 'W', manage_occupied_button_text: 'W', show_subjects_button_text: 'W', manage_exiled_collaborations_governments: 'W' };
  for (const [name, colour] of Object.entries(grounds)) {
    const b = block(text, name);
    assert.ok(readable.has(/font\s*=\s*"([^"]+)"/.exec(b)[1]), `${name} face`);
    assert.match(b, new RegExp(`text_color_code = "${colour}"`), `${name} colour`);
  }
  for (const name of ['country_politics_idea_category_entry', 'political_party_info_entry']) for (const m of block(text, name).matchAll(/font\s*=\s*"([^"]+)"/g)) assert.ok(readable.has(m[1]), `${name} uses ${m[1]}`);
});

test('the base game chrome under the rebuilt plates is hidden, and the plates are drawn first', { skip: !haveGame }, () => {
  const text = politics();
  for (const name of ['production_header_bg', 'pol_view_bg', 'politics_bottom', 'leader_frame2', 'leading_pol_party_bg', 'category_header', 'category_icon']) assert.match(block(text, name), /hide = yes/, name);
  assert.ok(text.indexOf('name = "zin_pol_portrait"') < text.indexOf('name = "leader"'), 'the portrait well is under the portrait');
  assert.ok(text.indexOf('name = "zin_pol_category_band"') < text.indexOf('name = "ideas_grid"'), 'the category band is under its slots');
});

test('Crown and Council draws its plates, tablets and close button with the pieces of the kit, each one the kit defines', { skip: !haveGame }, () => {
  const kit = new Set(KIT.pieces.map(p => p.sprite)), used = new Set([...politics().matchAll(/"(GFX_zin_kit_[a-z_]+)"/g)].map(m => m[1]));
  for (const s of ['GFX_zin_kit_frame', 'GFX_zin_kit_title', 'GFX_zin_kit_band', 'GFX_zin_kit_tablet', 'GFX_zin_kit_well', 'GFX_zin_kit_close']) assert.ok(used.has(s), `${s} is used`);
  // the council table (K205/K208, concept B): no pale page, every plate a woad well
  assert.ok(!used.has('GFX_zin_kit_vellum'), 'no vellum page');
  for (const s of used) assert.ok(kit.has(s), `${s} is a kit piece`);
});

test('the politics window shows no slot group without a ZIN idea or character to fill it', { skip: !haveGame || !existsSync(`${ZIN}/common/characters`) }, () => {
  const tags = ideaTagsOverride(), filled = new Set();
  const scripts = dir => readdirSync(`${ZIN}/${dir}`).filter(f => f.endsWith('.txt')).map(f => readFileSync(`${ZIN}/${dir}/${f}`, 'utf8'));
  for (const t of scripts('common/ideas')) for (const m of t.matchAll(/^\t(\w+)\s*=\s*\{/gm)) filled.add(m[1]);
  for (const t of scripts('common/characters')) for (const m of t.matchAll(/\bslot\s*=\s*(\w+)/g)) filled.add(m[1]);
  const body = tags.slice(tags.indexOf('idea_categories'));
  for (const m of body.matchAll(/\n\t(\w+)\s*=\s*\{([\s\S]*?)\n\t\}/g)) {
    const [, name, inner] = m;
    if (/\bhidden\s*=\s*yes/.test(inner)) continue;
    const slots = [...inner.matchAll(/\n\t\t(?:character_)?slot\s*=\s*(\w+)/g)].map(s => s[1]);
    if (!slots.length) continue;
    assert.ok(slots.some(s => filled.has(s)), `${name} shows only slots ZIN never fills (${slots.join(', ')})`);
  }
  // the window lists every category that is not `hidden = yes` (the fourteenth build listed research_production behind its hidden ledger)
  assert.match(tags, /research_production = \{\n\t\thidden = yes[\s\S]*?ledger = hidden/);
  assert.match(tags, /government = \{[\s\S]*?character_slot = theorist[\s\S]*?\n\t\}/);
  assert.doesNotMatch(/\n\tresearch_production = \{[\s\S]*?\n\t\}/.exec(tags)[0], /theorist/);
});

test('the roots and sign page covers the right column of Crown and Council and nothing else', () => {
  const page = REALM_GUI_TEXT.slice(REALM_GUI_TEXT.indexOf('name = "zin_politics_realm_page_window"'));
  // read from the window, so the page follows the right column's idea categories when the window is laid out again
  const ideas = block(politics(), 'ideas');
  assert.deepEqual(pair(page, 'position'), pair(ideas, 'position'));
  assert.deepEqual(pair(page, 'size'), pair(ideas, 'size'));
  // the page's scrolling text ends 12 px inside the page
  const text = page.slice(page.indexOf('name = "zin_politics_realm_text_window"')), [, ty] = pair(text, 'position'), [, th] = pair(text, 'size');
  assert.ok(ty + th <= pair(ideas, 'size')[1] - 12, `the page text ends at ${ty + th}`);
  assert.match(page, /font = "zin_ink_22"/); // vic_22 in its ink form (lib/ink_faces.mjs)
});

const DECISIONS = 'interface/countrydecisionview.gui';
const decisions = () => militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(DECISIONS);

test('Events and Decisions sets each decision cost right-aligned in one column, the same in every kind of decision', { skip: !existsSync(`${GAME}/${DECISIONS}`) }, () => {
  const text = decisions(), ends = new Set();
  for (const item of ['decision_item', 'targeted_decision_item', 'timed_decision_item']) {
    const b = block(text, item), cost = b.slice(b.search(/name\s*=\s*"cost_and_timer_text"/));
    const [x] = pair(cost, 'position'), w = Number(/maxWidth\s*=\s*(\d+)/.exec(cost)[1]);
    assert.match(cost, /format\s*=\s*right/, `${item} cost is right-aligned`);
    assert.match(cost, /font\s*=\s*"hoi_18mbs"/, `${item} cost is readable`);
    const name = b.slice(b.search(/name\s*=\s*"name_text"/)), [nx] = pair(name, 'position'), nw = Number(/maxWidth\s*=\s*(\d+)/.exec(name)[1]);
    assert.ok(nx + nw <= x, `${item} name ends before its cost`);
    ends.add(x + w);
  }
  assert.equal(ends.size, 1, 'one cost column');
});

// The take button (playtest F7, the lead 28 Nov 2026): the engine's btn_select draws ZIN's own four-frame strip (a gilt signet on an oblong
// plate, data/ui/pictograms.json), at full scale, inside every decision row with 2 px of slack, and clear of the square Notify box.
test('Events and Decisions takes a decision on a full-scale ZIN take button, 2 px inside its row and clear of Notify', { skip: !existsSync(`${GAME}/${DECISIONS}`) }, () => {
  const text = decisions(), SLACK = 2;
  const strip = JSON.parse(readFileSync(`${ZIN}/tools/content/data/ui/pictograms.json`, 'utf8')).textures['gfx/interface/decisionview/decision_select_icon_strip.dds'];
  assert.ok(strip, 'the take strip is ZIN art (a pictogram entry), not the base game letter');
  assert.equal(strip.frameCount, 4);
  const [fw, fh] = strip.frameSize, rowW = pair(block(text, 'decision_grid'), 'slotsize')[0];
  const notify = KIT.pieces.find(p => p.sprite === 'GFX_zin_kit_check');
  for (const item of ['decision_item', 'targeted_decision_item', 'timed_decision_item']) {
    const b = block(text, item), rowH = Number(/\n[\t ]*size\s*=\s*\{[^}]*height\s*=\s*(\d+)/.exec(b)[1]);
    const btn = b.slice(b.search(/name\s*=\s*"btn_select"/)), sel = btn.slice(0, btn.indexOf('}', btn.indexOf('clicksound')) + 1);
    assert.ok(!/\n\s*scale\s*=/.test(sel), `${item}: the take button is drawn at full scale`);
    const [x, y] = pair(sel, 'position');
    assert.ok(x >= SLACK && x + fw <= rowW - SLACK, `${item}: the button (x ${x} to ${x + fw}) stands ${SLACK} px inside the ${rowW} px row`);
    assert.ok(y >= SLACK && y + fh <= rowH - SLACK, `${item}: the button (y ${y} to ${y + fh}) stands ${SLACK} px inside the ${rowH} px row`);
    const at = b.search(/name\s*=\s*"track_decision_checkbox"/);
    if (at < 0) continue;
    const [nx] = pair(b.slice(at), 'position'), nw = notify?.size?.[0] ?? 28;
    assert.ok(nx + nw + SLACK <= x, `${item}: Notify (x ${nx} to ${nx + nw}) ends ${SLACK} px or more before the take button (x ${x})`);
  }
});

test('Events and Decisions reads in ZIN faces of 11 px capitals or more on the kit grounds, under the bar, as a scrolling list', { skip: !existsSync(`${GAME}/${DECISIONS}`) }, () => {
  const text = decisions(), readable = new Set(['hoi_18mbs', 'hoi_20bs', 'hoi_22tech', 'hoi_24header', 'hoi_36header', 'vic_22']);
  for (const name of ['decisionview_title', 'category_header', 'decision_category_desc', 'event_header', 'event_item', 'decision_item', 'targeted_decision_item', 'timed_decision_item', 'on_map_decision_locator_item']) {
    for (const m of block(text, name).matchAll(/font\s*=\s*"([^"]+)"/g)) assert.ok(readable.has(m[1]), `${name} uses ${m[1]}`);
  }
  assert.match(block(text, 'decision_category_desc'), /font = "vic_22"\n\t*[^\n]*\n?[\s\S]*text_color_code = "W"|text_color_code = "W"[\s\S]*font = "vic_22"/);
  assert.deepEqual(pair(block(text, 'countrydecisionview'), 'show_position'), [0, TOP_BAR_HEIGHT]);
  assert.match(block(text, 'decision_grid_container'), /verticalScrollbar = "zin_kit_vertical_slider"/);
  for (const s of ['GFX_zin_kit_frame', 'GFX_zin_kit_title', 'GFX_zin_kit_well', 'GFX_zin_kit_band', 'GFX_zin_kit_check', 'GFX_zin_kit_close']) assert.ok(text.includes(`"${s}"`), s);
  assert.ok(!text.includes('"GFX_zin_kit_vellum"'), 'no vellum page (K205/K208: the herald\'s board of concept B)');
  const kit = new Set(KIT.pieces.map(p => p.sprite));
  for (const m of text.matchAll(/"(GFX_zin_kit_[a-z_]+)"/g)) assert.ok(kit.has(m[1]), `${m[1]} is a kit piece`);
});

const STUDY = 'interface/countrytechnologyview.gui';
const study = () => militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(STUDY);

test('Study is one 550 x 610 window under the bar, its slots kit rows that touch in the kit scrollbar, every text 11 px capitals or more', { skip: !existsSync(`${GAME}/${STUDY}`) }, () => {
  const text = study(), top = block(text, 'countrytechnologyview'), readable = new Set(['hoi_18mbs', 'hoi_20bs', 'hoi_22tech', 'hoi_24header', 'hoi_36header', 'vic_22', 'zin_ink_18mbs', 'zin_ink_22tech', 'zin_ink_24header']); // the ink faces draw the glyphs of hoi_18mbs and hoi_24header
  assert.deepEqual(pair(top, 'show_position'), [0, TOP_BAR_HEIGHT]);
  assert.deepEqual(pair(top, 'size'), [550, 610]);
  assert.ok(Math.max(TOP_BAR_HEIGHT, TALL_BAR) + 610 <= 720);
  for (const name of ['research_title', 'research_win_top', 'research_slot_entry']) for (const m of block(text, name).matchAll(/font\s*=\s*"([^"]+)"/g)) assert.ok(readable.has(m[1]), `${name} uses ${m[1]}`);
  assert.match(block(text, 'slots_window'), /verticalScrollbar = "zin_kit_vertical_slider"/);
  // the engine draws GFX_research_line_bg on each row whatever the .gui names (build 21: the reskin's slate plate under the rows, which
  // builds 15 and 21 showed as a slate block): the row names it, and the court art redefines it as a kit vellum card at the row's size (concept A, K208)
  assert.match(block(text, 'research_slot_entry'), /quadTextureSprite ="?GFX_research_line_bg"/);
  const row = JSON.parse(readFileSync(`${ZIN}/tools/content/data/ui/court_art.json`, 'utf8')).pieces.find(p => p.sprite === 'GFX_research_line_bg');
  assert.ok(row && row.file === 'ui/kit/kit_vellum.png' && row.shadows, 'the study row is a kit vellum card, redefining the base sprite');
  assert.deepEqual(row.size, pair(block(text, 'research_slot_entry'), 'size'));
  // whole rows: the scroll area holds exactly four, so none is cut at the window's foot (build 15 cut the fourth at 72 of 96 px)
  assert.equal(pair(block(text, 'slots_window'), 'size')[1] % pair(block(text, 'research_slots_grid'), 'slotsize')[1], 0);
  // the rows end clear of the kit scrollbar: the bar covered their right 16 px (build 15)
  const [gx] = pair(block(text, 'research_slots_grid'), 'position'), [ew] = pair(block(text, 'research_slot_entry'), 'size'), [aw] = pair(block(text, 'slots_window'), 'size');
  assert.ok(gx + ew <= aw - barCover() - BAR_GAP, `the rows end at ${gx + ew}, the bar starts at ${aw - barCover()}`);
  // the cards stand apart: each entry is 8 px shorter than its grid slot, so the woad shows between the four vellum cards (concept A, K208;
  // the fourteenth build's rows of woad on woad touched and read as one bare field, build 27 d4)
  assert.equal(pair(block(text, 'research_slot_entry'), 'size')[1], pair(block(text, 'research_slots_grid'), 'slotsize')[1] - 8);
  for (const n of ['title', 'year', 'eta']) assert.match(block(block(text, 'research_slot_entry'), n), /text_color_code = "b"/, `${n} is ink on the vellum`);
  const kit = new Set(KIT.pieces.map(p => p.sprite));
  for (const m of text.matchAll(/"(GFX_zin_kit_[a-z_]+)"/g)) assert.ok(kit.has(m[1]), `${m[1]} is a kit piece`);
});

// The engine shows some base game elements whatever their `hide` says (the fourteenth build: the exiles' crossed keys, the focus bar's
// frame, the empty-slot glows, the opacity layer over the Court's branches, the spirit seats' glow and placeholder). Each of them draws
// the blank sprite, so nothing of the base game's art shows over the kit.
const ENGINE_SHOWN = {
  'interface/countrypoliticsview.gui': ['icon_occupied_territories', 'icon_exiled_collaborations_governments', 'icon_manage_subjects', 'progress_frame'],
  [STUDY]: ['empty_research_slot_glow'],
  'interface/countryintelligenceagencyview.gui': ['empty_agency_slot_glow'],
  'interface/countryofficercorpview.gui': ['division_command', 'army', 'academy', 'naval_command', 'navy', 'naval_academy', 'air_force_command', 'air_force', 'air_force_academy'].flatMap(e => [`${e}_spirit_glow`]),
};
test('the base game elements the engine shows whatever their hide says draw the blank sprite', { skip: !existsSync(`${GAME}/${STUDY}`) }, () => {
  const all = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files;
  for (const [rel, names] of Object.entries(ENGINE_SHOWN)) for (const n of names) assert.match(block(all.get(rel), n), /spriteType = "GFX_zin_technology_blank"/, `${rel} ${n}`);
  const captains = all.get('interface/countryofficercorpview.gui');
  for (const m of captains.matchAll(/name = "(\w+_spirit_entry)"/g)) assert.match(block(block(captains, m[1]), 'spirit_icon'), /GFX_zin_technology_blank/, `${m[1]} placeholder`);
  const whispers = all.get('interface/countryintelligenceagencyview.gui');
  assert.match(block(whispers, 'upgrades_before_agency'), /spriteType = "GFX_zin_technology_blank"/, 'the branches are not dimmed before the founding');
  // the blank sprite is defined, so these draw nothing rather than a missing-sprite square
  assert.ok(existsSync(`${ZIN}/interface/zin_technologies.gfx`) && /name = "GFX_zin_technology_blank"/.test(readFileSync(`${ZIN}/interface/zin_technologies.gfx`, 'utf8')));
});

// The engine's tabs draw the kit's tab art as plain two-frame sprites, as the base game defines its tabs: Study's and the Court's take
// tab_engine (the open tab first, as GFX_tab_large), the Fairs' take the market order (a closed tab first, as Access_&_buy_equipment.dds:
// the fourteenth build showed both Fairs tabs open). Their labels are in hoi_18mbs: hoi_22tech draws at a quarter alpha.
test('the engine-driven tabs draw the kit tab in their own frame order, their labels in the light face', { skip: !existsSync(`${GAME}/${STUDY}`) }, async () => {
  const { courtGfx, loadCourtArt } = await import('./modules/ui_court.mjs'), piece = KIT.pieces.find(p => p.sprite === 'GFX_zin_kit_tab_engine');
  assert.equal(piece?.frames?.[0], 'selected');
  assert.match(courtGfx(), /name = "GFX_zin_court_tab"\s+texturefile = "gfx\/interface\/zin\/kit\/tab_engine\.dds"\s+noOfFrames = 2/);
  // the market tab's frames: the kit tab's normal box, then its selected box
  const market = loadCourtArt().pieces.find(p => p.sprite === 'GFX_zin_court_market_tab'), cells = KIT.cells.tab.boxes;
  assert.deepEqual(market.boxes, [cells[KIT.pieces.find(p => p.key === 'tab').frames.indexOf('normal')], cells[KIT.pieces.find(p => p.key === 'tab').frames.indexOf('selected')]]);
  const all = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files;
  const tabs = { [STUDY]: [['research_slots_tab', 'facilities_tab'], 'GFX_zin_court_tab'], 'interface/international_market/countryinternationalmarketview.gui': [['buyer_tab_button', 'seller_tab_button'], 'GFX_zin_court_market_tab'], 'interface/countryintelligenceagencyview.gui': [['operations_tab_button', 'crypto_tab_button'], 'GFX_zin_court_tab'] };
  for (const [rel, [names, sprite]] of Object.entries(tabs)) for (const t of names) {
    const b = block(all.get(rel), t);
    assert.match(b, new RegExp(`quadTextureSprite = "${sprite}"`), `${rel} ${t}`);
    assert.match(b, /(?:buttonFont|font) = "hoi_18mbs"/, `${rel} ${t} label face`);
    assert.doesNotMatch(b, /hoi_22tech/, `${rel} ${t}`);
  }
});

// Owner answer 194: tabs never float. The tab row of the Great Fairs and the Court of Whispers stands on the panel it switches, as Study's does
// (ui_empty_states.test.mjs): a tab's foot (the kit tab is 36 px tall) lies within 4 px of the panel's visible top. Measured on the b2 capture
// (d5, d16) before the change: the Fairs' tab foot stood 9 px and the Whispers' 15 px over their panel's top frame.
test('League, Great Fairs and Court of Whispers: the tab row stands on the panel it switches, within 4 px', { skip: !existsSync(`${GAME}/interface/international_market/countryinternationalmarketview.gui`) }, () => {
  const FAIRS = 'interface/international_market/countryinternationalmarketview.gui';
  const all = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files;
  const at = (text, path) => Number(/y\s*=\s*(-?\d+)/.exec(getKey(text, path, 'position'))[1]);
  const fairs = all.get(FAIRS), whispers = all.get('interface/countryintelligenceagencyview.gui');
  // the Fairs' overview panel (its picture frame, drawn from its own y) and the Buy and Sell panes (their filters' well starts 6 px under the pane)
  const fairsPanels = { overview: at(fairs, 'countryinternationalmarketview/overview_specific_tab_window/Background'), buy: at(fairs, 'countryinternationalmarketview/buyer_specific_tab_window/purchase_equipment_window_container') + 6, sell: at(fairs, 'countryinternationalmarketview/seller_specific_tab_window/market_stockpile_window_container') + 6 };
  for (const tab of ['buyer_tab_button', 'seller_tab_button']) {
    const foot = at(fairs, `countryinternationalmarketview/${tab}`) + 36;
    for (const [name, top] of Object.entries(fairsPanels)) assert.ok(Math.abs(foot - top) <= 4, `Fairs ${tab}: foot y ${foot}, the ${name} panel's top y ${top}`);
  }
  for (const tab of ['operations_tab_button', 'crypto_tab_button']) {
    const foot = at(whispers, `countryintelligenceagencyview/${tab}`) + 36;
    for (const panel of ['agency_operations', 'agency_crypto']) assert.ok(Math.abs(foot - at(whispers, `countryintelligenceagencyview/${panel}`)) <= 4, `Whispers ${tab}: foot y ${foot}, ${panel}'s top y ${at(whispers, `countryintelligenceagencyview/${panel}`)}`);
  }
  // The League's five tabs: the buttons stand 10 px under their container's top and are 40 tall (the offline render of 24 November 2026: container
  // y 381, buttons y 391 to 431 on the screen), so the foot is 50 under the container's y; the panel they switch has its visible top 2 px under its
  // own y (the b2 capture d14: the frame line at 432 for a panel at 430 less the window line). Before the change the foot stood 12 px over it.
  const league = all.get('interface/factions/countryfactionview.gui'), tabsY = at(league, 'countryfactionview/tabs'), panelTop = at(league, 'countryfactionview/tab_content_parent_view') + 2;
  assert.ok(Math.abs(tabsY + 50 - panelTop) <= 4, `League tabs: foot y ${tabsY + 50}, the panel's top y ${panelTop}`);
});

// A court button the engine may disable is the court's four-frame tablet strip (normal, hover, pressed, disabled) with the no-disable
// shader, so a disabled one shows the kit's dimmed frame and not the shader's grey (the fourteenth build: Sworn Regencies, the
// preferred tactic and Claim Leadership drawn as steel). Each strip is as large as its button.
test('the court tablets are four-frame strips at their buttons\' sizes, drawn without the grey disable shader', { skip: !existsSync(`${GAME}/${STUDY}`) }, async () => {
  const { courtGfx, loadCourtArt } = await import('./modules/ui_court.mjs'), gfx = courtGfx(), art = loadCourtArt();
  const all = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files;
  const uses = { 'interface/countrypoliticsview.gui': ['manage_occupied_button', 'show_subjects_button', 'show_exiles_collaborations_button'], 'interface/countryofficercorpview.gui': ['button_prefered_tactic_selection'], 'interface/factions/countryfactionview.gui': ['become_leader', 'member_countries'], 'interface/countryintelligenceagencyview.gui': ['creation_button'] };
  for (const [rel, names] of Object.entries(uses)) for (const n of names) {
    // a court tablet strip, or a base game sprite the court redefines as one (the engine draws GFX_preferred_tactic_button on its button)
    const b = block(all.get(rel), n), sprite = /quadTextureSprite\s*=\s*"(GFX_\w+)"/.exec(b), p = sprite && art.pieces.find(x => x.sprite === sprite[1]);
    assert.ok(p && (p.key.startsWith('tablet_') || p.shadows), `${rel} ${n} draws a court tablet`);
    assert.deepEqual(pair(b, 'size'), p.size, `${n} is as large as its strip`);
    assert.equal(p.boxes.length, 4);
    assert.match(gfx, new RegExp(`name = "${sprite[1]}"[^}]*noOfFrames = 4[^}]*effectFile = "gfx/FX/buttonstate_nodownordisableeffect.lua"`));
  }
});

// The engine draws some base game sprites on Council of Captains' buttons whatever the .gui names (build 15: the preferred tactic as an
// iron slab, the officer spirits' seats as blurred plates), so the court redefines each of them as a kit tablet; the seat vellum ends
// where the command list's first band begins (it was cut at 66 of its 100 px), with the tactic inside it.
test('Council of Captains: the engine-drawn tactic and spirit seats are court tablets, and the seat vellum ends where the list begins', { skip: !existsSync(`${GAME}/${STUDY}`) }, async () => {
  const { courtGfx, loadCourtArt } = await import('./modules/ui_court.mjs'), gfx = courtGfx(), art = loadCourtArt(), text = captains();
  for (const s of ['GFX_preferred_tactic_button', ...['enabled', 'clicked', 'disabled', 'disabled_clicked', 'bad_enabled', 'bad_clicked'].map(k => `GFX_officer_corp_spirit_bg_${k}`)]) {
    const p = art.pieces.find(x => x.sprite === s);
    // a closed seat is the kit well, a quiet empty recess (build 27, d17: the tablet's grey disabled frame read as a broken plate)
    assert.ok(p?.shadows && p.file === (/_disabled/.test(s) ? 'ui/kit/kit_plates.png' : 'ui/kit/kit_tablet.png'), `${s} is a court ${/_disabled/.test(s) ? 'well' : 'tablet'}`);
    assert.match(gfx, new RegExp(`name = "${s}"`));
  }
  const seats = block(text, 'zin_cap_seats'), [, sy] = pair(seats, 'position'), [, sh] = pair(seats, 'size');
  const list = block(text, 'officer_core_view'), [, ly] = pair(list, 'position'), [, off] = pair(block(text, 'no_taog_offset'), 'position');
  const top = Number(/margin = \{ top = (\d+)/.exec(list)[1]), by = Number(/\n\t\t\tposition = \{ x = -?\d+ y = (-?\d+) \}/.exec(block(text, 'army_header'))[1]); // its own line: the inserted plates are a level deeper
  assert.equal(sy + sh, ly + off + top + by, 'the seat vellum ends where the first band begins');
  const tactic = block(text, 'button_prefered_tactic_selection'), [, ty] = pair(tactic, 'position'), [, th] = pair(tactic, 'size');
  assert.ok(ty >= sy && ty + th <= sy + sh, `the tactic (${ty} to ${ty + th}) lies on the vellum (${sy} to ${sy + sh})`);
});

// The command list's negative height counts back from its 100% fill (which ends at the window's foot), not from the window's height:
// build 21's 100% ran the list onto the bottom carving (foot 797 on screen), build 22's -219 ended it at 578 with 170 px of bare walnut
// below. It ends at the frame's bottom bead, 48 px above the foot (the Events list ends there too, 748 on the capture).
const FRAME_FOOT = 48;
test('Council of Captains: the command list ends at the frame\'s bottom bead', { skip: !existsSync(`${GAME}/interface`) }, () => {
  const size = /size = \{ width = 100% height = (-?\d+) \}/.exec(block(captains(), 'officer_core_view'));
  assert.equal(Number(size?.[1]), -FRAME_FOOT, 'the list fills to the foot less the bead');
});

// Events and Decisions' list: a negative width is the fill from its own x to the window's side less so much, so the list at x 16 with
// width -16 is 518 wide and ends 16 px from the right, as it starts 16 px from the left (written -32, place and gap, it was 502 wide and
// ended 32 px short: on build 27's capture d33 its slider stood at x 496 of the window, 480 of the list, with walnut bare beside it).
// Its height -64 is the gap alone: the list ends at the frame's bottom bead (748 on the capture). The kit slider covers the list's right
// 23 px, so it starts at 518 - 23 + 1; each category header's checkbox and collapse button end 4 px clear of it; the base game's
// GFX_conveyor_collapse_btn is 18 px wide.
const EVENTS_LIST = { x: 16, w: 518 }, EVENTS_BAR = 496, COLLAPSE_W = 18;
test('Events and Decisions: the list stands 16 px in from both sides of the window and ends at the frame\'s bottom bead', { skip: !existsSync(`${GAME}/interface`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get('interface/countrydecisionview.gui');
  const list = block(text, 'decision_grid_container'), [x] = pair(list, 'position'), [w, h] = pair(list, 'size'), [W] = pair(block(text, 'countrydecisionview'), 'size');
  assert.equal(x, EVENTS_LIST.x); assert.equal(W - x + w, EVENTS_LIST.w, 'the list is the window less its place and the same gap');
  assert.equal(-w, x, 'the gap at the right is the gap at the left');
  assert.equal(h, -64, 'the list ends 64 px over the window\'s foot, at the frame\'s bottom bead');
});
test('Events and Decisions: the category header\'s controls end clear of the slider measured on the capture', { skip: !existsSync(`${GAME}/interface`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get('interface/countrydecisionview.gui');
  const head = block(text, 'category_header'), [cx] = pair(block(head, 'category_collapse_btn'), 'position'), [tx] = pair(block(head, 'track_decisions_checkbox'), 'position');
  assert.ok(cx + COLLAPSE_W <= EVENTS_BAR - BAR_GAP, `the collapse button ends at ${cx + COLLAPSE_W}, the slider starts at ${EVENTS_BAR}`);
  assert.ok(tx < cx, 'the checkbox stays left of the collapse button');
});

// The League's council band lies between the header plate and the chart (build 15: its lower half under the chart, its label low).
test('the League\'s council band ends where the chart begins and its label is centred in it', { skip: !existsSync(`${GAME}/interface`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get('interface/factions/countryfactionview.gui');
  const band = block(text, 'zin_league_council_band'), [, y] = pair(band, 'position'), [, h] = pair(band, 'size');
  assert.equal(y + h, pair(block(text, 'chart_explanation'), 'position')[1]);
  const [, ly] = pair(block(block(text, 'country_section'), 'label'), 'position');
  assert.ok(Math.abs(ly + 11 - (y + h / 2)) <= 1, 'the 22 px label is centred in the band');
});

const CAPTAINS = 'interface/countryofficercorpview.gui';
const captains = () => militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(CAPTAINS);

test('Council of Captains puts each command under its own band on a kit well, its name and rosters in faces of 11 px capitals or more', { skip: !existsSync(`${GAME}/${CAPTAINS}`) }, () => {
  const text = captains(), kit = new Set(KIT.pieces.map(p => p.sprite));
  for (const [h, t] of [['army_header', 'text'], ['navy_header', 'text#2'], ['air_header', 'text#3'], ['special_forces_header', 'text#4']]) {
    const b = block(text, h);
    assert.match(b, /quadTextureSprite = "GFX_zin_kit_well"/, `${h} well`);
    assert.match(b, new RegExp(`name = "zin_cap_${h}_band"`), `${h} band`);
    assert.match(b, /name = "zin_\w+_header_stats"[\s\S]*?GFX_zin_kit_well/, `${h} figures on a dark well`);
  }
  for (const n of ['commander_roster_army', 'commander_roster_division', 'commander_roster_navy', 'commander_roster_ship']) assert.match(block(text, n), /font = "hoi_18mbs"/, n);
  for (const m of text.matchAll(/"(GFX_zin_kit_[a-z_]+)"/g)) assert.ok(kit.has(m[1]), `${m[1]} is a kit piece`);
  assert.deepEqual(pair(block(text, 'countryofficercorpview'), 'show_position'), [0, TOP_BAR_HEIGHT]);
});

const LEAGUE = 'interface/factions/countryfactionview.gui';

test('League is a 550 x 596 window on the kit under the bar, its council under a band, its labels 11 px capitals or more', { skip: !existsSync(`${GAME}/${LEAGUE}`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(LEAGUE), kit = new Set(KIT.pieces.map(p => p.sprite));
  const top = block(text, 'countryfactionview');
  assert.deepEqual(pair(top, 'show_position'), [0, TOP_BAR_HEIGHT]);
  assert.deepEqual(pair(top, 'size'), [550, 596]);
  // the five tabs are centred on their strip (Orientation CENTER), and the strip on the window: a negative width is the fill from the
  // strip's own x to the window's side less so much, so x 10 takes width -10 (written -20, place and gap, the tabs stood 5 px left of centre)
  const tabs = block(text, 'tabs'), [tx] = pair(tabs, 'position'), [tw] = pair(tabs, 'size');
  assert.equal(tx + (550 - tx + tw) / 2, 550 / 2, 'the tab strip is centred on the window');
  assert.match(block(text, 'country_section'), /name = "zin_league_council_band"[\s\S]*GFX_zin_kit_band/);
  for (const n of ['label', 'member_countries', 'become_leader', 'faction_name', 'manifest_name']) for (const m of block(text, n).matchAll(/\bfont\s*=\s*"([^"]+)"/g)) assert.notEqual(m[1], 'hoi_16mbs', n);
  for (const m of text.matchAll(/"(GFX_zin_kit_[a-z_]+)"/g)) assert.ok(kit.has(m[1]), `${m[1]} is a kit piece`);
});

// The engine cuts a one-line text whose width equals its box ("Intrigue" 56 px in a 56 px box drew "Intrig…", b1 d14): every tab label keeps 4 px of slack
// in its box, and the last box ends inside the window.
test('every League tab label keeps 4 px of slack in its text box, and the last box ends inside the window', { skip: !existsSync(`${GAME}/${LEAGUE}`) }, async () => {
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const loc = loadCourtWindows().loc.entries, text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(LEAGUE);
  const font = await faceFont('hoi_18mbs');
  assert.ok(font, 'the face table of hoi_18mbs');
  let last = 0;
  for (const n of ['goals', 'rules', 'study', 'campaigns', 'intrigue']) {
    const b = block(text, `zin_league_tab_${n}`), [x] = pair(b, 'position'), max = Number(/maxWidth = (\d+)/.exec(b)[1]), w = font.width(loc[`zin_league_tab_${n}`]);
    assert.ok(w + 4 <= max, `${n}: "${loc[`zin_league_tab_${n}`]}" is ${w} px in a ${max} px box`);
    last = x + max;
  }
  assert.ok(last <= 550 - 16, `the last tab label's box ends at ${last}, inside the window's content`);
});

test('the League labels the build cannot read in the base game file have ZIN text, and the engine-filled names are emptied', { skip: !existsSync(`${GAME}/${LEAGUE}`) }, () => {
  const loc = loadCourtWindows().loc.entries, text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(LEAGUE);
  for (const k of ['FACTION_UNLOCK_BUTTON', 'FACTION_UPGRADE_DOCTRINE', 'REQUEST_FACTION_MANPOWER', 'REQUEST_FACTION_MANPOWER_BUTTON', 'ADD_FACTION_THEATER_BUTTON', 'FACTION_CREATE_THEATER_BUTTON']) {
    assert.ok(loc[k] && !/§/.test(loc[k]), k);
    assert.ok(text.includes(k), `${k} is still a label of the window`);
  }
  for (const k of ['GOAL_NAME', 'RULE_NAME', 'FPP']) assert.ok(!text.includes(`"${k}"`), `${k} is emptied`);
  assert.ok(!text.includes('"GFX_leader_unknown"'));
});

const FAIRS = 'interface/international_market/countryinternationalmarketview.gui';

test('The Great Fairs is a 550 px window on the kit as tall as the screen leaves under the bar: values and the contract list on dark wells in light text, the list taking the growth, the notice alone in the list', { skip: !existsSync(`${GAME}/${FAIRS}`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(FAIRS), kit = new Set(KIT.pieces.map(p => p.sprite));
  const top = block(text, 'countryinternationalmarketview');
  assert.deepEqual(pair(top, 'show_position'), [0, TOP_BAR_HEIGHT]);
  // from the bar to the screen's foot (a 100%% size fills from the window's own place), as the base game's window is (the lead, 18 November
  // 2026, with the economy lane's Buy and Sell panes: a fixed 606 px showed fewer rows than the base at every screen size; 22 November 2026:
  // every window under the bar reaches the foot, docs/plans/ui_fixes/README.md section 6)
  assert.match(top, /size = \{ width = 550 height = 100%% \}/);
  // the engine's icons after "Pledged" are light: they read on a dark well (the fourteenth build: unreadable on vellum)
  for (const n of ['civ_convoy_allocation', 'cic_bank_value', 'no_ongoing_contracts_text']) { const b = block(text, n); assert.match(b, /text_color_code = "W"/, n); assert.match(b, /font = "hoi_18mbs"/, n); }
  assert.match(block(text, 'top_values'), /name = "zin_fair_values_bg"\s+quadTextureSprite = "GFX_zin_kit_well"/);
  // no plate of the notice's own: it would stay under the contracts once they fill the list
  // the well is a plate of its own and the list stands inset in it, so its slider is inside the rim (modules/ui_kit.mjs wellScroll): the well's
  // place and size are the plate's, the list's own are the plate's less the insets
  const list = block(text, 'contracts_grid_container'), plate = block(text, 'zin_well_contracts_grid_container'), lines = b => b.replace(/\n\t{5,}[^\n]*/g, '');
  const [, less] = pair(list, 'size'), [, ly] = pair(list, 'position'), [, y] = pair(block(text, 'no_ongoing_contracts_text'), 'position');
  assert.doesNotMatch(list, /zin_fair_notice/);
  assert.match(plate, /quadTextureSprite = "GFX_zin_kit_well"/);
  assert.doesNotMatch(list, /GFX_zin_kit_well/, 'the list has no ground of its own');
  assert.deepEqual([pair(lines(list), 'position')[1] - pair(lines(plate), 'position')[1], pair(lines(list), 'size')[1] - pair(lines(plate), 'size')[1]], [WELL_INSET.top, -WELL_INSET.bottom], 'the list stands in the plate by the head and the foot insets');
  // a negative height is the 100% fill from the list's place (to its tab's foot, the tab's foot margin above the window's) less so much
  // (Council of Captains above; vanilla's lists write -40 and -50): the list ends 90 px above the window's foot at every height, clear of
  // Send Envoys
  const tabFoot = Number(/bottom\s*=\s*(\d+)/.exec(text.slice(text.indexOf('name = "overview_specific_tab_window"')).match(/margin\s*=\s*\{[^}]*\}/)[0])[1]);
  assert.equal(tabFoot - pair(lines(plate), 'size')[1], 90, 'the well ends 90 px above the foot');
  // the window runs from the bar to the foot: 628 px tall at 720; the notice at the list's top and the empty picture under it (the lead's
  // ruling 1 of 22 November 2026), both inside the list of a 720 px screen
  const h = 720 - TOP_BAR_HEIGHT - tabFoot - ly + less, [, py] = pair(block(text, 'zin_fair_contracts_empty_picture'), 'position');
  assert.ok(y <= 24 && py > y + 20 && py + 192 <= h, `the notice (y ${y}) and the picture (y ${py}, 192 tall) inside the ${h} px list of a 720 px screen`);
  assert.match(text, /spriteType ="?GFX_zin_great_fair_panel"?/);
  for (const m of text.matchAll(/"(GFX_zin_kit_[a-z_]+)"/g)) assert.ok(kit.has(m[1]), `${m[1]} is a kit piece`);
});

const WHISPERS = 'interface/countryintelligenceagencyview.gui';

test('Court of Whispers is a 550 x 618 window on the kit, its foot clear of the frame bead, every label of its main window 11 px capitals or more', { skip: !existsSync(`${GAME}/${WHISPERS}`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(WHISPERS), kit = new Set(KIT.pieces.map(p => p.sprite));
  const top = block(text, 'countryintelligenceagencyview');
  assert.deepEqual(pair(top, 'show_position'), [0, TOP_BAR_HEIGHT]);
  assert.deepEqual(pair(top, 'size'), [550, 618]);
  assert.doesNotMatch(top, /font\s*=\s*"(hoi_16mbs|hoi4_typewriter16)"/);
  for (const n of ['agency_branches_title#2', 'opportunities']) assert.doesNotMatch(block(text, n.split('#')[0]), /hoi4_typewriter16/, n);
  for (const m of text.matchAll(/"(GFX_zin_kit_[a-z_]+)"/g)) assert.ok(kit.has(m[1]), `${m[1]} is a kit piece`);
});

test('every court window opens at the top bar height of the kit, and no window writes a bar height of its own', () => {
  const court = loadCourtWindows();
  for (const [rel, o] of Object.entries(court.overrides)) {
    // the popups are centred on the screen (orientation = center), and the peace conference fills it under its own strip
    if (rel === POPUPS || rel === PEACE) continue;
    assert.equal(o.underTopBar?.length, 1, `${rel} opens under the top bar`);
    for (const [k, v] of Object.entries(o.raw?.[o.underTopBar[0]] ?? {})) if (/position/.test(k)) assert.match(v, /y = 0 \}/, `${rel} ${k} leaves its y to the kit`);
  }
});

// Every key a court window writes must be one the installed game's own .gui files use there (the kit lint's L9, lib/gui_lint.mjs): the
// engine refuses any other ("Unexpected token" in error.log) and drops the line. A containerWindowType takes no alwaystransparent in
// 1.19.4; a decorative plate keeps its background from taking clicks the way vanilla does (advisorroleselectionview.gui,
// battleplantools.gui). A background takes no hide either: a base game background the window does not show draws the transparent
// GFX_zin_technology_blank instead.
test('every element a court window writes uses only keys the base game uses there (lint L9), and no text box names an extended scrollbar as its scrollbartype (L13: the twentieth build crashed at load on it in popupwindow.gui)', { skip: !existsSync(`${GAME}/interface`) }, async () => {
  const { lintGui, spriteIndex } = await import('./lib/gui_lint.mjs'), sprites = spriteIndex();
  const court = loadCourtWindows(), gen = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, court, { overrides: {} }).files, bad = [];
  const files = Object.keys(court.overrides).map(rel => [rel, gen.get(rel)]).concat([['interface/zin_politics_realm.gui', REALM_GUI_TEXT]]);
  for (const [rel, text] of files) for (const f of (await lintGui(text, { file: rel, sprites })).filter(f => f.rule === 'L9' || f.rule === 'L13')) bad.push(`${rel}:${f.line} ${f.message}`);
  assert.deepEqual(bad, []);
});

// The kit scrollbar (modules/ui_kit.mjs kitGui, the base game's right_vertical_slider: upper right, x -5, 18 wide) covers the right
// 23 px of a scroll area (read from the kit). As in the base game, plates may pass under it; every text, button and icon of a list entry ends clear of it.
const BAR_GAP = 4;
const barCover = () => { const g = kitGui(), x = Number(/position\s*=\s*\{\s*x\s*=\s*(-?\d+)/.exec(g)[1]), w = Number(/size\s*=\s*\{\s*width\s*=\s*(\d+)/.exec(g)[1]); return w - x; };
// [file, scroll area, its width, the entry templates, each one's left in the area, the plates of those entries (allowed under the bar)]
const SCROLL_LISTS = [
  ['interface/international_market/countryinternationalmarketview.gui', 'contracts_grid_container', 510, ['active_purchase_contract_entry'], 1, []],
  ['interface/countrydecisionview.gui', 'decision_grid_container', 518, ['category_header', 'decision_category_desc', 'event_header', 'event_item', 'decision_item', 'targeted_decision_item', 'timed_decision_item', 'on_map_decision_locator_item'], 0,
    ['zin_dec_category_band', 'zin_dec_events', 'icon_header_bg', 'btn_bg', 'btn_progress_good', 'btn_progress_bad', 'custom_icons']],
  ['interface/countrytechnologyview.gui', 'slots_window', 535, ['research_slot_entry'], 20, []],
];

// Crown and Council's slot groups (one, research_production hidden) fit their vellum, so it has no scrollbar (the fourteenth build showed
// one over a mostly empty panel), and each group's band and its fullest row of slots lie inside the vellum's rim.
const VELLUM_RIM = 12;
test('Crown and Council\'s slot groups fit their vellum without a scrollbar, inside its rim', { skip: !existsSync(`${GAME}/interface`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get('interface/countrypoliticsview.gui');
  const ideas = block(text, 'ideas'), [w] = pair(ideas, 'size'), entry = block(text, 'country_politics_idea_category_entry');
  assert.doesNotMatch(ideas, /verticalScrollbar/);
  const band = block(entry, 'zin_pol_category_band'), [bx] = pair(band, 'position'), [bw] = pair(band, 'size');
  const grid = block(entry, 'ideas_grid'), [gx] = pair(grid, 'position'), [sw] = pair(grid, 'slotsize'), [n] = pair(grid, 'max_slots');
  assert.ok(bx >= VELLUM_RIM && bx + bw <= w - VELLUM_RIM, `the band ${bx} to ${bx + bw} lies inside the ${w} px vellum`);
  assert.ok(gx >= VELLUM_RIM && gx + n * sw <= w - VELLUM_RIM, `${n} slots ${gx} to ${gx + n * sw} lie inside the vellum`);
  // the government group fills seven seats: the three laws, three advisers and the theorist (ideaTags moves the theorist here)
  assert.equal(n, 7);
});
test('every text, button and icon of a court scroll list ends clear of the kit scrollbar', { skip: !existsSync(`${GAME}/interface`) }, async () => {
  const { parse } = await import('./lib/clausewitz.mjs'), { spriteIndex } = await import('./lib/gui_lint.mjs'), sprites = spriteIndex();
  const gen = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files, bad = [];
  const get = (b, k) => b.find(e => e.k && e.k.toLowerCase() === k)?.v;
  const num = v => (v === undefined || /%/.test(String(v))) ? null : Number(v);
  const xy = v => Array.isArray(v) ? [num(get(v, 'x') ?? get(v, 'width')), num(get(v, 'y') ?? get(v, 'height'))] : null;
  const find = (es, name) => { for (const e of es) { if (!Array.isArray(e.v)) continue; if (get(e.v, 'name') === name) return e; const r = find(e.v, name); if (r) return r; } return null; };
  for (const [rel, area, width, templates, left, plates] of SCROLL_LISTS) {
    const text = gen.get(rel), tree = parse(text);
    assert.match(block(text, area), /verticalScrollbar\s*=\s*"zin_kit_vertical_slider"/, `${rel} ${area} scrolls in the kit bar`);
    const cover = barCover(), limit = width - cover - BAR_GAP;
    const walk = (entries, ox, pw, where) => {
      for (const e of entries) {
        if (!Array.isArray(e.v) || /^(size|position|margin|slotsize|background)$/i.test(e.k)) continue;
        const name = get(e.v, 'name');
        if (plates.includes(name)) continue;
        const p = xy(get(e.v, 'position')) ?? [0, 0], s = xy(get(e.v, 'size')) ?? xy(get(e.v, 'slotsize'));
        const x = ox + (/right/i.test(String(get(e.v, 'orientation') ?? '')) ? pw : 0) + (p[0] ?? 0);
        const sp = sprites.get(get(e.v, 'quadtexturesprite') ?? get(e.v, 'spritetype')), w = s?.[0] ?? num(get(e.v, 'maxwidth')) ?? (sp?.w ? sp.w * (num(get(e.v, 'scale')) ?? 1) : 0);
        const right = x - (get(e.v, 'centerposition') === 'yes' ? w / 2 : 0) + w;
        if (right > limit) bad.push(`${rel} ${where}/${name} ends at ${Math.round(right)}, the bar starts at ${width - cover}`);
        walk(e.v, x, s?.[0] ?? pw, `${where}/${name}`);
      }
    };
    for (const t of templates) { const e = find(tree, t); assert.ok(e, `${rel} has ${t}`); walk(e.v, left, xy(get(e.v, 'size'))?.[0] ?? width, t); }
  }
  assert.deepEqual(bad, []);
});

// K181 (the thirteenth build's captures): each court window's title stays clear of the frame's corner carving and the frame's rule shows
// between its title plate and the close button as a run (or not at all), the kit's title row (data/ui/kit.json titleRow; the layout lint's
// L10 and L11). Other L10 findings belong to base game sub-windows drawn in the frame, not to a title, and are not this test's.
const TITLES = { 'interface/countryintelligenceagencyview.gui': 'intelligenceagencyview_title', 'interface/countryofficercorpview.gui': 'army_title', 'interface/international_market/countryinternationalmarketview.gui': 'International_market_title', 'interface/countrydecisionview.gui': 'decisionview_title', 'interface/countrypoliticsview.gui': 'political_title', 'interface/countrytechnologyview.gui': 'research_title', 'interface/factions/countryfactionview.gui': 'faction_title' };
test('every court window keeps its title clear of the frame\'s corners and shows no stub of the frame\'s rule (lint L10, L11)', { skip: !existsSync(`${GAME}/interface`) }, async () => {
  const { lintGui, spriteIndex, locStrings } = await import('./lib/gui_lint.mjs'), sprites = spriteIndex(), strings = locStrings();
  const all = builtOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files, bad = [];
  for (const [rel, title] of Object.entries(TITLES)) {
    const text = all.get(rel);
    assert.match(block(text, title), /format = centre/, `${rel} ${title} is centred in its plate`);
    for (const f of await lintGui(text, { file: rel, sprites, strings })) if (f.rule === 'L11' || f.rule === 'L14' || (f.rule === 'L10' && f.message.startsWith(title))) bad.push(`${rel}:${f.line} ${f.rule} ${f.message}`);
  }
  assert.deepEqual(bad, []);
});

// The title plate centred on its window (kit.md, the lead on 18 November 2026; the lint's L14). The lint cannot place a window whose height
// is the screen's (Events, the Council of Captains), so each plate is also measured here against its window's width, and the title text is
// centred on the plate. The next element to the right (the close button, or Crown and Council's Roots and Sign toggle) meets the plate
// (under 3 px) or leaves a run of the frame's rule of at least 24 px.
const PLATES = TITLES;
const WINDOWS = { 'interface/countryintelligenceagencyview.gui': 'countryintelligenceagencyview', 'interface/countryofficercorpview.gui': 'countryofficercorpview', 'interface/international_market/countryinternationalmarketview.gui': 'countryinternationalmarketview', 'interface/countrydecisionview.gui': 'countrydecisionview', 'interface/countrypoliticsview.gui': 'countrypoliticsview', 'interface/countrytechnologyview.gui': 'countrytechnologyview', 'interface/factions/countryfactionview.gui': 'countryfactionview' };
test('every court window\'s title plate is centred on the window, its title centred on the plate, and meets or clears the next button', { skip: !existsSync(`${GAME}/interface`) }, () => {
  const all = builtOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files;
  for (const [rel, title] of Object.entries(PLATES)) {
    const text = all.get(rel), plate = /name = "(zin_[a-z]+_title)"\s*position = \{ x = (\d+) y = (\d+) \}\s*size = \{ width = (\d+)/.exec(text);
    assert.ok(plate, `${rel} has a title plate`);
    const [, name, px, , pw] = plate, [w] = pair(block(text, WINDOWS[rel]), 'size'), x = Number(px), pwn = Number(pw);
    assert.ok(Math.abs(x + pwn / 2 - w / 2) < 2, `${rel}: ${name} centred at ${x + pwn / 2}, the window's centre is ${w / 2}`);
    const [tx] = pair(block(text, title), 'position'), tw = Number(/maxWidth\s*=\s*"?(\d+)/.exec(block(text, title))[1]);
    assert.ok(Math.abs(tx + tw / 2 - (x + pwn / 2)) < 2, `${rel}: ${title} centred on its plate`);
    const next = rel.endsWith('countrypoliticsview.gui') ? Number(/zin_politics_realm_window"\s*position = \{ x = (\d+)/.exec(REALM_GUI_TEXT)[1]) : w - 48;
    const gap = next - (x + pwn);
    assert.ok(gap >= 0 && (gap < 3 || gap >= 24), `${rel}: ${gap} px of the frame's rule between ${name} and the next button`);
  }
});

// The court's own art (K182; data/ui/court_art.json): every built piece is defined in zin_court.gfx and drawn by its window, the branch card
// as a nine-slice of the cell's own size (the engine draws a nine-slice at its .gfx size), and every sheet it is cut from has its generation
// line (with the prompt) and its review line in the provenance log.
test('the court art pieces are defined, drawn at their cells\' size, and traced to reviewed generations', async () => {
  const { loadCourtArt, courtGfx } = await import('./modules/ui_court.mjs'), art = loadCourtArt(), gfx = courtGfx(art);
  const all = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files, text = [...all.values()].join('\n');
  const built = art.pieces.filter(p => !p.pending);
  assert.ok(built.length >= 6);
  for (const p of built) {
    assert.match(gfx, new RegExp(`name = "${p.sprite}"`), `${p.sprite} is defined`);
    // a piece that redefines a base game sprite (`shadows`: the empty-seat tiles) is drawn by the engine, not named by a window
    if (!p.shadows) assert.ok(text.includes(`"${p.sprite}"`), `${p.sprite} is drawn by a court window`);
  }
  const card = built.find(p => p.key === 'branch_card');
  assert.match(block(all.get('interface/countryintelligenceagencyview.gui'), 'background_button'), new RegExp(`size = \{ x = ${card.draw[0]} y = ${card.draw[1]} \}`));
  const prov = readFileSync(`${ZIN}/art/source/provenance.jsonl`, 'utf8').trim().split('\n').map(l => JSON.parse(l));
  // the court's own sheets (a piece cut from another lane's sheet, `sheetStagedBy`, is traced by that lane)
  for (const file of new Set(art.pieces.filter(p => !p.sheetStagedBy).map(p => `art/source/${p.file}`))) {
    const lines = prov.filter(l => l.out === file);
    assert.ok(lines.some(l => l.model === 'gpt-6-luna' && l.prompt && l.imagegen), `${file} has its generation line with the prompt`);
    assert.ok(lines.some(l => l.accepted === true && l.approval_id), `${file} has its review line`);
  }
});

// A retired source (`kept`: the hooded advisor, the lead's ruling of 16 November 2026) stays staged with its recorded bytes, so an apply
// never deletes it; a changed file is refused.
test('the court\'s kept sources are staged as they are, and a changed one is refused', async () => {
  const { loadCourtArt, buildCourtArt } = await import('./modules/ui_court.mjs'), art = loadCourtArt();
  assert.ok(art.kept?.some(k => k.file === 'ui/pictograms/advisor_plus.png'), 'the hooded advisor is kept');
  const files = new Map(), staged = { add: (rel, b) => files.set(rel, b), text: (rel, t) => files.set(rel, Buffer.from(t)) };
  await buildCourtArt(staged, { art });
  for (const k of art.kept) {
    const b = files.get(`art/source/${k.file}`);
    assert.ok(b, `${k.file} is staged`);
    assert.equal(createHash('sha256').update(b).digest('hex'), k.sha256);
  }
  const bad = { ...art, pieces: [], kept: [{ ...art.kept[0], sha256: '0'.repeat(64) }] };
  await assert.rejects(buildCourtArt({ add() {}, text() {} }, { art: bad }), /kept source/);
});

// The old chrome sprites of the court lane's table in docs/plans/interface_r3/kit_names.md are drawn as kit pieces (court_windows.json
// `kitSwaps`, modules/ui_court.mjs kitSwap). The ones left are pictures, overlays or states the kit has no piece for, each named here
// with its reason; a new old sprite in a court window fails this test.
const OLD_LEFT = {
  GFX_add_pol_idea_button: 'picture: the plus of an empty adviser slot',
  GFX_tech_idea_bg: 'picture: the plus of an empty research bonus',
  GFX_crypto_decryption_start_stop_button: 'picture: start and stop',
  GFX_delete_template_button: 'picture: the delete mark',
  GFX_dismantle_faction_button: 'picture: the leave-league flag, on a dark well of its own (zin_league_leave_seat)',
  GFX_preferred_tactic_button: 'the court redefines it as the kit tablet (court_art.json tactic_button): the engine draws it on the button whatever the .gui names',
  GFX_group_add_leader_bg: 'picture: the add-leader pictogram',
  GFX_hq_badge_bg: 'picture: the camp badge',
  GFX_network_strength_bg: 'picture: the web',
  GFX_operatives_required_bg: 'picture: the agents',
  GFX_subject_button: 'picture: the subjects pictogram',
  GFX_topbar_alert_bg: 'picture: the four alert badges',
  GFX_pol_party_colour_bg: 'picture: the party colour chip the engine tints',
  GFX_placeholder_bordered: 'the engine\'s placeholder for a picture it fills',
  GFX_pol_leader_frame: 'an overlay over the leader portrait: a well would hide it',
  GFX_faction_leader_frame: 'an overlay over the leader portrait',
  GFX_faction_influence_pie_chart_frame: 'an overlay over the council pie',
  GFX_techtree_details_progress_bar_frame: 'an overlay over a progress bar',
  GFX_decision_item_bg: 'kit art at the base texture: the kit writes decision_item_bg.dds itself in the engine\'s three states (ad78e71c0)',
  GFX_decrypt_active_bg: 'a progress bar sprite, not chrome',
  right_vertical_slider_intel: 'the name of the file\'s own scrollbar definition, which nothing uses',
};
test('the court windows draw no old chrome sprite of the kit_names table except the pictures, overlays and states named here', { skip: !existsSync(`${GAME}/interface`) }, () => {
  const md = readFileSync(`${ZIN}/docs/plans/interface_r3/kit_names.md`, 'utf8');
  const table = md.slice(md.indexOf('### The court lane'), md.indexOf('### The economy lane'));
  const old = [...table.matchAll(/^\| `([^`]+)` \|/gm)].map(m => m[1]);
  assert.ok(old.length > 100, 'the table is read');
  const gen = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files, left = new Set();
  // the popup file moved here unchanged (17 November 2026) and is rebuilt on the kit after the lead's word on its compositions
  for (const rel of Object.keys(loadCourtWindows().overrides)) if (rel !== POPUPS) for (const n of old) if (gen.get(rel).includes(`"${n}"`)) left.add(n);
  assert.deepEqual([...left].filter(n => !OLD_LEFT[n]).sort(), []);
});

test('kitSwap: a button takes the piece at its size or the old one, a ground its sized copy, a background the piece; a stale swap stops', async () => {
  const { kitSwap } = await import('./modules/ui_court.mjs');
  const text = [
    'buttonType = {', '\tname = "a"', '\tquadTextureSprite = "GFX_old"', '}',
    'buttonType = {', '\tname = "b"', '\tsize = { x = 90 y = 30 }', '\tspriteType = "GFX_old"', '}',
    'iconType = {', '\tname = "c"', '\tspriteType = "GFX_old"', '}',
    'containerWindowType = {', '\tname = "d"', '\tsize = { width = 200 height = 50 }', '\tbackground = {', '\t\tname = "bg"', '\t\tspriteType = "GFX_old"', '\t}', '}',
    'checkboxType = {', '\tname = "e"', '\tquadTextureSprite = "GFX_old_check"', '}',
  ].join('\n');
  const out = kitSwap(text, { GFX_old: { piece: 'tablet', size: [123, 36] }, GFX_old_check: { piece: 'check' } }, 'test');
  assert.match(out, /name = "a"\n\tquadTextureSprite = "GFX_zin_kit_tablet"\n\tsize = \{ x = 123 y = 36 \}/);
  assert.match(out, /name = "b"\n\tsize = \{ x = 90 y = 30 \}\n\tquadTextureSprite = "GFX_zin_kit_tablet"\n\}/, 'a sized button keeps its size');
  assert.match(out, /name = "c"\n\tspriteType = "GFX_econ_tablet_123x36_ground"/);
  assert.match(out, /name = "bg"\n\t\tquadTextureSprite = "GFX_zin_kit_tablet"/);
  assert.match(out, /name = "e"\n\tquadTextureSprite = "GFX_zin_kit_check"/);
  assert.throws(() => kitSwap(text, { GFX_gone: { piece: 'well', size: [10, 10] } }, 'test'), /names no GFX_gone/);
  assert.throws(() => kitSwap(text, { GFX_old: { piece: 'well' } }, 'test'), /needs its size/);
});

test('every court strip a kit swap names is a court art piece at that size', async () => {
  const { loadCourtArt, courtGfx } = await import('./modules/ui_court.mjs'), art = loadCourtArt(), gfx = courtGfx(art);
  for (const o of Object.values(loadCourtWindows().overrides)) for (const [old, s] of Object.entries(o.kitSwaps ?? {})) {
    if (!s.sprite) continue;
    const p = art.pieces.find(x => x.sprite === s.sprite);
    assert.ok(p, `${old}: ${s.sprite} is a court piece`);
    assert.deepEqual(p.size, s.size, `${s.sprite} is cut at the old ground's size`);
    assert.match(gfx, new RegExp(`name = "${s.sprite}"`));
  }
});

// popupwindow.gui has one writer, the court's entry, into which data/ui/popups_kit.json (the kit lane's generic popups) is merged
// (modules/ui_military.mjs loadCourtWindows, mergeOverride). An element both name stops the build; a key the merge does not know too.
test('the popup file merges the kit lane\'s data into the court\'s entry and refuses an element both name', async () => {
  const { mergeOverride } = await import('./modules/ui_military.mjs');
  const court = { min: 1, owns: ['a'], raw: { title: { position: '{ x = 1 y = 1 }' } }, insert: [{ container: 'a', names: ['zin_a'], lines: [] }] };
  const merged = mergeOverride(court, { owns: ['b'], raw: { 'title#2': { position: '{ x = 2 y = 2 }' } }, insert: [{ container: 'b', names: ['zin_b'], lines: [] }] }, POPUPS);
  assert.deepEqual(merged.owns, ['a', 'b']);
  assert.deepEqual(Object.keys(merged.raw), ['title', 'title#2']);
  assert.equal(merged.insert.length, 2);
  assert.throws(() => mergeOverride(court, { raw: { title: {} } }, POPUPS), /named by both/);
  assert.throws(() => mergeOverride(court, { insert: [{ container: 'b', names: ['zin_a'], lines: [] }] }, POPUPS), /inserted by both/);
  assert.throws(() => mergeOverride(court, { min: 3 }, POPUPS), /cannot be merged/);
});

// Until each lane rebuilds its popups, the file is the base game's with the Chancery's sprite swaps inside the standard diplomatic popup
// only (moved from data/ui/chancery.json unchanged); every element a lane names lies inside a window that lane owns.
test('the popup file: the windows no lane has rebuilt are the base game\'s, and each lane names only elements of its own windows', { skip: !existsSync(`${GAME}/interface/popupwindow.gui`) }, async () => {
  const { topWindows } = await import('./modules/ui_dialogs.mjs');
  const court = loadCourtWindows(), o = court.overrides[POPUPS], vanilla = readFileSync(`${GAME}/${POPUPS}`, 'latin1');
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, court, { overrides: {} }).files.get(POPUPS);
  const own = new Set(o.owns), windows = topWindows(vanilla), gen = topWindows(text);
  for (const w of windows) if (!own.has(w.name) && !(o.windows ?? []).includes(w.name)) {
    const g = gen.find(x => x.name === w.name);
    assert.equal(text.slice(g.start, g.end), vanilla.slice(w.start, w.end), `${w.name} is the base game's`);
  }
  const windowOf = name => { const at = vanilla.search(new RegExp(`name\\s*=\\s*"${name.split('#')[0]}"`)); return windows.find(w => at >= w.start && at < w.end)?.name; };
  const named = [...['set', 'setRaw', 'replace', 'raw'].flatMap(k => Object.keys(o[k] ?? {})), ...Object.keys(o.layout ?? {}).map(p => p.split('/')[0]),
    ...(o.insert ?? []).map(i => i.container), ...(o.insertAfter ?? []).map(i => i.after)];
  for (const n of named) assert.ok(own.has(windowOf(n)) || own.has(n), `${n} lies in a window the popup file's owners list`);
  // the court's four windows, never the kit lane's generic ones
  assert.deepEqual(JSON.parse(readFileSync(`${ZIN}/tools/content/data/ui/court_windows.json`, 'utf8')).overrides[POPUPS].owns,
    ['diplomacy_standard_popup_window', 'confirmation_popup_window', 'release_country_dialog', 'peace_summary_popup_window']);
});

// The court's popups on the kit (the lead's word of 17 November 2026 on the compositions, points 1 to 4): the war declaration, release a
// realm (its form) and the peace summary. In each: the kit frame; every text on a plate (the title plate, a vellum or a well), never on the
// frame's bare field; the buttons court tablets 8 px above the frame's inner foot (20 px from the bottom). The war declaration's banners are
// one size, each in a well of the same size on the vellum's top and bottom lines, and its emblems are gone.
const POPUP_WINDOWS = {
  confirmation_popup_window: { H: 278, texts: ['title', 'message'], buttons: ['ok_button'] },
  release_country_dialog: { H: 380, texts: ['title', 'description', 'release_puppet_label', 'play_as_label', 'retain_cores_label'], buttons: ['decline_button', 'accept_button'] },
  peace_summary_popup_window: { H: 382, texts: ['title', 'description'], buttons: ['ok_button'] },
};
test('the court\'s popups: kit frame, every text on a plate, buttons on the same foot; the war banners one size in wells on the vellum\'s lines', { skip: !existsSync(`${GAME}/interface/popupwindow.gui`) }, () => {
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(POPUPS);
  const rect = b => { const p = pair(b, 'position'), s = pair(b, 'size'); return { x: p[0], y: p[1], w: s[0], h: s[1] }; };
  for (const [win, { H, texts, buttons }] of Object.entries(POPUP_WINDOWS)) {
    const w = block(text, win); // the window's height is in the table: its inserted plates come before its own size line
    assert.match(block(w, 'Background'), /GFX_zin_kit_frame/, `${win} is in the kit frame`);
    const plates = [...w.matchAll(/name = "(zin_[a-z_]+?)"\n/g)].map(m => m[1]).filter(n => !n.endsWith('_bg')).map(n => ({ n, ...rect(block(w, n)) }));
    // the whole element from its opening brace: the base game writes some labels' position before their name
    const whole = n => { const at = w.search(new RegExp(`\\n[\\t ]*name\\s*=\\s*"${n}"`)), t = [...w.slice(0, at).matchAll(/[A-Za-z]+Type\s*=\s*\{/g)].pop(), open = t.index + t[0].length - 1; let d = 0, i = open; for (; i < w.length; i++) { if (w[i] === '{') d++; else if (w[i] === '}' && --d === 0) break; } return '\n' + w.slice(open + 1, i); };
    for (const t of texts) {
      const b = whole(t), [x, y] = pair(b, 'position'), tw = Number(/maxWidth = (\d+)/.exec(b)[1]), th = Number(/maxHeight = (\d+)/.exec(b)?.[1] ?? 20);
      assert.ok(plates.some(p => x >= p.x && y >= p.y && x + tw <= p.x + p.w && y + th <= p.y + p.h), `${win} ${t} (${x}, ${y}, ${tw} x ${th}) lies on a plate`);
    }
    for (const n of buttons) {
      const b = block(w, n), [, y] = pair(b, 'position'), [, h] = pair(b, 'size');
      assert.match(b, /GFX_zin_court_tablet_\d+x36/, `${win} ${n} is a court tablet`);
      assert.equal(y + h, H - 28, `${win} ${n} stands 8 px above the frame's inner foot`);
    }
  }
  const war = block(text, 'confirmation_popup_window'), [s, r, m] = ['zin_war_sender', 'zin_war_receiver', 'zin_war_message'].map(n => rect(block(war, n)));
  assert.deepEqual([s.w, s.h], [r.w, r.h], 'the two banner wells are one size');
  for (const q of [s, r]) assert.deepEqual([q.y, q.y + q.h], [m.y, m.y + m.h], 'each banner well on the vellum\'s top and bottom lines');
  assert.equal(s.x, 500 - r.x - r.w, 'the wells mirror each other');
  for (const f of ['sender_flag', 'receiver_flag']) assert.match(block(war, f), /GFX_shield_medium/, `${f} is the 82 x 52 shield`);
  for (const e of ['diplo_war_large_icon', 'diplo_war_large_icon2', 'sender_flag_frame', 'receiver_flag_frame', 'diplo_popup_header_bg', 'diplo_popup_bottom']) assert.match(block(war, e), /GFX_zin_technology_blank/, `${e} is gone`);
});

// The peace conference on the kit (the lead's word of 17 November 2026, points 5 to 8): the strip across the top at least as tall as the
// top bar, so it covers ours wherever the engine draws it; two framed columns of one width from under the strip to the screen's foot,
// each list filling its column down to its button with the kit scrollbar, so no bare field shows under them; the list entries no wider
// than a list less the scrollbar; the nine demand actions court seats with the crimson frame for the chosen one.
test('the peace conference: a strip over the top bar, two framed columns to the foot with lists that fill them, kit seats for the actions', { skip: !existsSync(`${GAME}/${PEACE}`) }, async () => {
  const { loadCourtArt } = await import('./modules/ui_court.mjs'), art = loadCourtArt();
  const text = militaryOverrides(loadMilitaryUi(), loadChancery(), undefined, loadCourtWindows(), { overrides: {} }).files.get(PEACE);
  // the strip's own size line (its width is the screen's, `100%%`), not its children's
  const strip = block(text, 'peaceconference_top_window'), [, sh] = /\n\t\t\tsize = \{ width = 100%% height = (\d+) \}/.exec(strip) ?? [];
  assert.ok(Number(sh) >= TOP_BAR_HEIGHT, `the strip (${sh} px) covers the top bar`);
  assert.match(block(strip, 'zin_pc_title'), /GFX_zin_kit_title/, 'the strip\'s title is on the kit title plate');
  const cols = ['peaceconference_select_action_window', 'peaceconference_right_window'].map(n => block(text, n));
  // a column's own lines (three tabs deep; its inserted title plate is a level deeper)
  const own = (c, key) => pair(c.replace(/\n\t{4,}[^\n]*/g, ''), key);
  for (const c of cols) {
    assert.match(c, /quadTextureSprite\s*=\s*"GFX_zin_kit_frame"/);
    const [, y] = own(c, 'position'), [w, h] = own(c, 'size');
    // a negative height is the fill from the element's own place to its parent's foot less so much (kit.md engine facts): each column
    // ends as far over the screen's foot as it starts under its top
    assert.equal(h, -y, 'the column ends as far over the screen\'s foot as its top lies under the screen\'s top');
    assert.equal(w, own(cols[0], 'size')[0], 'both columns are one width');
    assert.match(c, /name = "zin_pc_(demands|table)_title"[\s\S]*?GFX_zin_kit_title/, 'the column\'s title is on a kit title plate');
  }
  // the list is the well's plate (listW wide) with the list inset in it by the slider's inset on the right (modules/ui_kit.mjs wellScroll)
  const [cw] = own(cols[0], 'size'), listW = cw - 40, entry = listW - WELL_INSET.right - 23 - 4;
  for (const [win, list] of [['peaceconference_right_window', 'current_and_history_actions']]) {
    assert.equal(pair(block(block(text, win), list), 'size')[0], listW - WELL_INSET.left - WELL_INSET.right);
    assert.equal(pair(block(block(text, win), `zin_well_${list}`), 'size')[0], listW, 'the well is the full width');
  }
  for (const t of ['aggregated_action_item', 'available_action_item']) assert.ok(pair(block(text, t), 'size')[0] <= entry, `${t} ends clear of the scrollbar`);
  // the left column's lower window (the demands one may make) ends on the right column's foot line: both heights are the gap over the
  // screen's foot, so they are equal (written as place and gap, -326, it ended 326 px over the foot in the game)
  const names = [...text.matchAll(/\n[\t ]*name\s*=\s*"peaceconference_actions_window"/g)], lower = block(text.slice(names[1].index), 'peaceconference_actions_window');
  assert.equal(own(lower, 'size')[1], own(cols[1], 'size')[1], 'the left column\'s lower window ends on the right column\'s foot line');
  // the demands on the table end clear of the score and End Turn, which stand from 84 px over the right column's foot (lower_left)
  const right = cols[1], footTop = Math.max(...[...block(right, 'peaceconference_buttons').matchAll(/position\s*=\s*\{\s*x\s*=\s*-?\d+\s*y\s*=\s*(-\d+)/g)].map(m => -Number(m[1])));
  assert.ok(-pair(block(right, 'current_and_history_actions'), 'size')[1] >= footTop, `the demands end ${-pair(block(right, 'current_and_history_actions'), 'size')[1]} px over the column's foot, clear of the foot's ${footTop} px`);
  for (const l of ['available_actions', 'current_and_history_actions']) assert.match(block(text, l), /verticalScrollbar = "zin_kit_vertical_slider"/);
  const seat = art.pieces.find(p => p.sprite === 'GFX_zin_court_pc_action'), tab = art.pieces.find(p => p.key === 'tablet_144x32');
  assert.deepEqual(seat.boxes, [tab.boxes[0], tab.boxes[2]], 'the action is woad, the chosen one crimson');
  assert.equal((text.match(/"GFX_zin_court_pc_action"/g) ?? []).length, 9, 'the nine demand actions are court seats');
});

// Crown and Council A3 (owner answer 182: "realm spirits shouldn't have a fixed frame. They should look like vanilla idea icons", and the
// Oath of Parim "without the misalignments"). The spirits draw at the base game's full slot (59 x 68 or more) for as many spirits as a realm
// starts with: the engine halves them only past spirit_grid's capacity, which was six (Aenor's eleven stood at 40 x 42 in capture b1, d2).
// The Oath's row starts and ends where the occupied territories, sworn regencies and subjects rows under it do.
test('Crown and Council A3: whole spirit pictures for up to 24 spirits, the Oath row aligned with the rows under it', { skip: !existsSync(`${GAME}/${POLITICS}`) }, () => {
  const text = politics(), grid = block(text, 'spirit_grid');
  const [sw, sh] = pair(grid, 'slotsize'), [mx, my] = pair(grid, 'max_slots');
  assert.ok(sw >= 59 && sh >= 68, `spirit slot ${sw} x ${sh}`);
  assert.ok(mx * my >= 24 && mx === 6, `the grid holds ${mx} x ${my}`);
  assert.ok(pair(grid, 'size')[0] >= mx * sw, 'six whole slots fit the grid');
  const league = pair(block(text, 'zin_pol_league'), 'position'), leagueSize = pair(block(text, 'zin_pol_league'), 'size');
  const occupied = pair(block(text, 'manage_occupied_button'), 'position'), occupiedSize = pair(block(text, 'manage_occupied_button'), 'size');
  assert.equal(league[0], occupied[0], 'the Oath row starts where the rows under it do');
  assert.equal(league[0] + leagueSize[0], occupied[0] + occupiedSize[0], 'and ends where they end');
});
