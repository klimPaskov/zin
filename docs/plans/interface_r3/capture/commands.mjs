// The capture commands 26 to 38 (and their old names cmd-april, cmd-wide, cmd-tray; 36 is cmd-designer, 37 and 38 the event trial), written from the layout data so a rebuilt window
// never leaves a stale click (the eighteenth build: cmd-27 clicked the old Options window's Back at 655, 739 after the window was rebuilt).
// Every click is the centre of a named target's rectangle at 1600 x 900. A target comes from the module that lays the window out, or,
// where no ZIN layout places it (the base game's map-mode chevron, the economy lane's buttons, the top bar's date plate and speed arrow, an
// army counter on the map), from a rectangle measured on a named capture. Each command starts from a known state: it first closes what the
// command before it left open, by that window's own button.
//   node docs/plans/interface_r3/capture/commands.mjs           writes the files beside this script
//   commands() -> [{ file, text, clicks: [{ x, y, target, rect }] }]   (tools/content/capture_commands.test.mjs)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.resolve(HERE, '../../../../tools/content');
const { MENU, SETTINGS } = await import(`file:///${CONTENT}/modules/ui_dialogs.mjs`);
// the event window as built: with the tall form on (K196, seven lines) the vellum, its ground and the options take the tall form's places,
// as modules/ui_event_window.mjs withTall gives them to the layout
const EVENT_RAW = JSON.parse(readFileSync(`${CONTENT}/data/ui/event_window_c.json`, 'utf8'));
const EVENT = EVENT_RAW.tall?.on === true ? { ...EVENT_RAW, vellum: { ...EVENT_RAW.vellum, size: EVENT_RAW.tall.vellum }, vellumGround: { ...EVENT_RAW.vellumGround, size: EVENT_RAW.tall.vellumGround }, options: { ...EVENT_RAW.options, at: EVENT_RAW.tall.options } } : EVENT_RAW;
// The engine places the options under the description by the text's real height (kit.md, The event description trial), so a description
// longer than the vellum's lines puts the first option that many lines lower. The capture's long opening event, zin_lore.1 ("The Year
// 1748", which the game fires itself under every console event), is read from the measured list beside the capture folder.
const LONG_EVENT = 'zin_lore.1.d';
const LONG_LINES = Number(new RegExp('\\| `' + LONG_EVENT.replace(/\./g, '\\.') + '` \\| (\\d+) \\|').exec(readFileSync(path.resolve(HERE, '../event_text_lengths.md'), 'utf8'))?.[1]);
if (!(LONG_LINES > 0)) throw new Error(`commands: no line count for ${LONG_EVENT} in event_text_lengths.md`);
const AOAZ = JSON.parse(readFileSync(`${CONTENT}/data/ui/aoaz_bar.json`, 'utf8'));
const { CHR_LAYOUT: CHR } = await import(`file:///${CONTENT}/modules/chronicle.mjs`);
export const SCREEN = [1600, 900];
// the division designer (data/ui/military_ui.json: at the screen's left edge under the top bar, data/ui/kit.json screen.topBarHeight; its
// close button in the carving at its right edge)
const KIT = JSON.parse(readFileSync(`${CONTENT}/data/ui/kit.json`, 'utf8'));
const DESIGNER = JSON.parse(readFileSync(`${CONTENT}/data/ui/military_ui.json`, 'utf8')).overrides['interface/divisiondesignerview.gui'].layout;
const num = (v, k) => Number(new RegExp(`${k}\\s*=\\s*(-?\\d+)`).exec(v)[1]);
const designerW = num(DESIGNER.countrydivisiondesignerview.size, 'width'), designerTop = KIT.screen.topBarHeight;
const designerClose = DESIGNER['countrydivisiondesignerview/close_button'].position;
// Unit Details (data/ui/military_ui.json unitview.gui: centred under the top bar, its close at the window's right edge)
const UNIT = JSON.parse(readFileSync(`${CONTENT}/data/ui/military_ui.json`, 'utf8')).overrides['interface/unitview.gui'];
const unitW = num(UNIT.layout.army_division_stats_view.size, 'width'), unitLeft = SCREEN[0] / 2 + num(UNIT.raw.army_division_stats_view.position, 'x');
const unitClose = UNIT.layout['army_division_stats_view/btn_close'].position;
// the division list (the same override): its rows' window and the row's info button
const xy = v => ({ x: num(v, 'x'), y: num(v, 'y') });
const listRows = xy(UNIT.layout['army_division_list_view/content_window/divisions_window'].position), listInfo = xy(UNIT.layout['army_division_view/unitinfo_button'].position);
const CX = SCREEN[0] / 2, CY = SCREEN[1] / 2;
// [x, y, w, h] rectangles at 1600 x 900
const menuTop = [CX - MENU.w / 2, CY - MENU.h / 2];
const menuY = i => MENU.top + i * MENU.pitch, menuCloseY = menuY(4) + MENU.pitch + MENU.closeGap;
const settingsTop = [CX - SETTINGS.w / 2, CY - SETTINGS.h / 2];
const eventTop = [CX - EVENT.window.size[0] / 2, EVENT.window.top];
export const TARGETS = {
  // the pause menu (modules/ui_dialogs.mjs MENU: centred on the screen)
  pause_game_options: { rect: [menuTop[0] + MENU.x, menuTop[1] + menuY(2), ...MENU.button], from: 'ui_dialogs MENU' },
  pause_close: { rect: [menuTop[0] + MENU.x, menuTop[1] + menuCloseY, ...MENU.button], from: 'ui_dialogs MENU' },
  // the options window (modules/ui_dialogs.mjs SETTINGS: centred on the screen)
  options_back: { rect: [settingsTop[0] + SETTINGS.buttons.inset, settingsTop[1] + SETTINGS.buttons.y, SETTINGS.buttons.w, 36], from: 'ui_dialogs SETTINGS' },
  // event window C's first option (data/ui/event_window_c.json: hung at the top centre; the options keep their place, the text scrolls)
  event_option_1: { rect: [eventTop[0] + EVENT.options.at[0], eventTop[1] + EVENT.options.at[1], EVENT.options.slot[0], EVENT.options.height], from: 'event_window_c.json' },
  // the same option where the long opening event's text puts it: lines over the vellum's count times the line (b27 d47: 198 px lower)
  event_option_1_long: { rect: [eventTop[0] + EVENT.options.at[0], eventTop[1] + EVENT.options.at[1] + Math.max(0, LONG_LINES - EVENT.descriptionPad.lines) * EVENT.descriptionPad.line, EVENT.options.slot[0], EVENT.options.height], from: `event_window_c.json and event_text_lengths.md (${LONG_EVENT}: ${LONG_LINES} lines)` },
  // the first option at every line between: a description of 8 to 13 lines puts it one line lower per line over the vellum's count (run b1,
  // 23 November 2026: "The Crisis Settled", eight lines, put its option at y 438, between the two places above, and stood open over d39 to d48)
  ...Object.fromEntries(Array.from({ length: Math.max(0, LONG_LINES - EVENT.descriptionPad.lines - 1) }, (_, i) => [`event_option_1_line_${i + 1}`, { rect: [eventTop[0] + EVENT.options.at[0], eventTop[1] + EVENT.options.at[1] + (i + 1) * EVENT.descriptionPad.line, EVENT.options.slot[0], EVENT.options.height], from: `event_window_c.json: the first option under a description ${i + 1} line${i ? 's' : ''} over the vellum's ${EVENT.descriptionPad.lines}` }])),
  // measured on captures: no ZIN layout of this lane places them
  topbar_menu_button: { rect: [1570, 4, 24, 22], from: 'measured, b18 d25 (the top bar\'s menu button)' },
  date_plate: { rect: [1400, 12, 146, 26], from: 'measured, b18 d25 (the date plate: a click pauses and unpauses)' },
  speed_up: { rect: [1528, 52, 20, 18], from: 'measured, the fifteenth build (the speed arrow under the date)' },
  mapmodes_all: { rect: [1532, 666, 24, 22], from: 'the base game\'s mapmodes_all at x -631 + 564, y -244 + 11 from the lower right (d00)' },
  works_button: { rect: [566, 46, 36, 34], from: 'measured, the top bar\'s Works button' },
  commerce_button: { rect: [494, 46, 36, 34], from: 'measured, the top bar\'s Commerce button' },
  craft_button: { rect: [626, 46, 36, 34], from: 'measured, the top bar\'s Craft button' },
  works_repair: { rect: [352, 150, 24, 22], from: 'the economy lane, 18 November 2026: Works\' repair order button, 326..402 x 147..175 since f17869465' },
  commerce_auto_import: { rect: [607, 179, 24, 22], from: 'the economy lane, 18 November 2026: Commerce\'s auto import button, 572..666 x 176..204' },
  craft_naval_repair: { rect: [470, 281, 24, 22], from: 'the economy lane, 18 November 2026: Craft\'s repairs plaque, 442..523 x 272..313 since 69ca15eab' },
  map_below_events: { rect: [700, 700, 200, 40], from: 'the map under event window C (y 140 to 604), clear of the tray' },
  // the Host Overview (the top bar's army button, b23 d11: the top bar's fourth group is officer corps, army, navy, air) and its first
  // row: Aenor's 36 hosts are all unassigned at the start (no army, "Theatres in the field: 0"), listed by name, so the first row is the same
  // host in every run; a click on the row selects it, where a map click took a state when the camera had moved (b23 d35)
  army_overview_button: { rect: [876, 46, 34, 34], from: 'measured, b23 d11 (the top bar\'s army button, the shield between the officer corps\' scroll and the navy\'s ship)' },
  host_overview_first_row: { rect: [150, 434, 300, 22], from: 'measured, b23 d11 (the Host Overview\'s first row, Eighteenth Host of Izedun: its name and theatre cells, 432 to 458)' },
  map_empty: { rect: [1300, 600, 100, 100], from: 'an empty map spot, so no tooltip covers the capture' },
  screen_centre: { rect: [790, 440, 20, 20], from: 'the screen\'s centre at 1600 x 900: the wide map\'s wheel turns here both ways (the twenty-second build, d35: turned at the map under the events, six steps in did not return the camera six steps out had taken)' },
  map_quiet: { rect: [200, 600, 100, 100], from: 'the map on the left, away from the map-mode column and its list (b19 d29: the mouse left on the chevron kept its tooltip over the list)' },
  // command 36 (the lead, 18 November 2026: the designer's battalion slots in the game for Agent Tools #247)
  raise_muster_button: { rect: [692, 46, 34, 34], from: 'measured, b19 d9 (the top bar\'s Raise & Muster button, lit while its window is open)' },
  host_roll_edit_first: { rect: [784, 280, 60, 22], from: 'the economy lane, 18 November 2026: Edit on the first host roll (Wall Garrison, which has battalions), centre 814, 291; b21 d9 draws it at 780..845 x 281..302' },
  designer_close: { rect: [designerW + num(designerClose, 'x'), designerTop + num(designerClose, 'y'), 32, 32], from: 'military_ui.json divisiondesignerview (the kit close at the window\'s right edge, under the top bar)' },
  unit_details_close: { rect: [unitLeft + num(unitClose, 'x'), designerTop + num(unitClose, 'y'), 32, 32], from: `military_ui.json unitview.gui (Unit Details, ${unitW} wide, centred under the top bar: the kit close at its right edge)` },
  // the first row's info button of the division list (military_ui.json unitview.gui: the list under the top bar at the base file's x 1,
  // its rows' window, the row's info button): the list shows when the tray step has selected a host from the Host Overview
  first_division_info: { rect: [1 + listRows.x + listInfo.x, designerTop + listRows.y + listInfo.y, 76, 31], from: 'military_ui.json unitview.gui (the division list under the top bar: divisions_window, then the first row\'s unitinfo_button, its base 76 x 31)' },
  designer_frame_band: { rect: [designerW - 22, designerTop + 300, 14, 40], from: 'military_ui.json divisiondesignerview (the thin frame\'s right band: no tooltip over the picture)' },
  // event window C's reading text (event_window_c.json vellum: the container at 508, 80, the text 380 wide): the pointer rests here so the
  // long event's scroll shows (the lead, 18 November 2026, after the twenty-fourth build)
  event_text: { rect: [eventTop[0] + EVENT.vellum.at[0], eventTop[1] + EVENT.vellum.at[1] + 10, EVENT.vellum.textWidth, EVENT.vellum.size[1] - 20], from: 'event_window_c.json vellum' },
  // the Chronicle's close (modules/chronicle.mjs CHR_LAYOUT: at the panel place of lib/ui_layers.mjs, the base screens' place, counted from
  // the screen's left edge (upper_left) or its centre; the kit close at the frame's corner). Clicked as a
  // guard after every close that lies on the Aoaz bar: when that close's window is not open, the click falls on the bar, and the bar's age
  // plate opens the Chronicle (the twenty-fourth build, d37 to d48: the designer's close at 1164, 118 with no designer open)
  chronicle_close: { rect: [(CHR.orientation === 'upper_left' ? 0 : CX) + CHR.x + CHR.close.x, CHR.y + CHR.close.y, 32, 32], from: 'chronicle.mjs CHR_LAYOUT (the panel place; the kit close, 32 px, at the frame\'s corner)' },
  // the Navy Overview (the top bar's navy button, the ship right of the army's shield) and its first fleet (b24 d12: Aenor has two fleets at
  // the start, Aenor First Squadron and Aenor Second Squadron, listed by name, so the first row is the same fleet every run)
  navy_overview_button: { rect: [937, 46, 34, 34], from: "measured, b24 d12 (the top bar's navy button, the ship between the army's shield and the air's eagle)" },
  navy_overview_first_row: { rect: [150, 381, 300, 22], from: "measured, b24 d12 (the Navy Overview's first row, Aenor First Squadron: its name and area cells, 381 to 403)" },
  // the economy lane's steps (measured by the economy lane; its notes in index.txt)
  carriage_button: { rect: [748, 46, 34, 34], from: 'the economy lane: the top bar\'s Carriage button, 765, 63 (b21 d10)' },
  fairs_button: { rect: [435, 46, 34, 34], from: 'the economy lane: the top bar\'s Great Fairs button, 452, 63 (b23 d5)' },
  host_roll_train_first: { rect: [734, 280, 24, 22], from: 'the economy lane: Train on the first host roll, 746, 291' },
  // the Great Fairs follows the screen's height (b28 d46): its window 92 to 808 at 900 (the screen less twice the bar), Send Envoys 250 x 36
  // at x 150 and 76 over the window's foot (court_windows.json market_ui_bottom), so its middle at 275, 750 (b28 d46: the old 641 fell on the
  // empty contract list, and the ledger's four steps clicked into the Great Fairs)
  fairs_send_envoys: { rect: [261, 830, 24, 22], from: 'Great Fairs\' Send Envoys, 273, 841 (b2 d5: the window runs to about 870 at 900; b28 d46 had it at 275, 750)' },
  fairs_buy_tab: { rect: [184, 222, 24, 22], from: 'the Great Fairs\' Buy Gear tab, 196, 233 (b2 d5; b28 d46 had it at 184, 214)' },
  fairs_sell_tab: { rect: [355, 222, 24, 22], from: 'the Great Fairs\' Sell Gear tab, 367, 233 (b2 d5; b28 d46 had it at 366, 214)' },
  diplo_close: { rect: [556, 109, 24, 22], from: 'the economy lane: the diplomacy window\'s kit close, 568, 120 (600 wide at 0, 92; the close 48 px in from its right, 12 down)' },
  envoys_first_realm: { rect: [138, 300, 24, 22], from: 'the economy lane: the diplomacy window\'s first realm row, 150, 311' },
  ledger_info_tab: { rect: [420, 237, 24, 22], from: 'the economy lane: the Info tab, 432, 248 (the window rebuilt by the kit lane, e98fc976a)' },
  ledger_army_tab: { rect: [198, 277, 24, 22], from: 'the economy lane: the intel ledger\'s army tab, 210, 288' },
  ledger_navy_tab: { rect: [328, 277, 24, 22], from: 'the economy lane: the intel ledger\'s navy tab, 340, 288' },
  ledger_air_tab: { rect: [458, 277, 24, 22], from: 'the economy lane: the intel ledger\'s air tab, 470, 288' },
  // the variant window (the lead, 18 November 2026: laid out, may never open in ZIN, whose gear lists no upgrades: the game must say)
  craft_new_arms: { rect: [34, 272, 81, 41], from: 'the economy lane, 18 November 2026: Craft\'s new arms line (infantry_button at 34, 180 of Craft, which shows at 0, 92; 81 x 41)' },
  craft_variant_first: { rect: [984, 227, 39, 39], from: 'the economy lane, 18 November 2026: the variant button of the gear picker\'s first entry (production_equipment_window_military shows at 558, 92, under the bar since 18 November; its list at 0, 85 with a 13 px top margin, the grid at 9; the entry\'s variant button at 417, 37, 39 x 39)' },
  // a ship's variant: ZIN's only upgrade tracks are the hull upgrades (common/units/equipment/upgrades/zin_upgrades.txt), so the wagon train of
  // b28 d42 showed an empty vellum; Craft's new ships line opens the sea gear picker (production_equipment_window, under the bar at 558, 92;
  // its list at 0, 144 with a 14 px top margin, the grid at 2), the variant button of its first entry at 419, 37
  craft_new_ships: { rect: [340, 272, 81, 41], from: 'the economy lane: Craft\'s new ships line (naval_button at 340, 180 of Craft at 0, 92; 81 x 41)' },
  craft_naval_variant_first: { rect: [979, 287, 39, 39], from: 'the economy lane: the variant button of the sea gear picker\'s first entry (558 + 2 + 419, 92 + 144 + 14 + 37)' },
  variant_close: { rect: [1056, 212, 32, 32], from: 'the economy lane, 18 November 2026: the variant window\'s kit close (equipment_upgrade_designer_window, 608 x 488 centred: 496, 200; the close 48 px in from its right, 12 down)' },
};
// The Aoaz bar (data/ui/aoaz_bar.json: right-aligned under the top bar): a click here whose window may be absent is followed by the
// Chronicle guard (tools/content/capture_commands.test.mjs)
export const AOAZ_BAR = [SCREEN[0] + AOAZ.window.x, AOAZ.window.y, AOAZ.window.w, AOAZ.window.h];
// The top bar's windows share one place: opening one replaces the one open (the twenty-fourth build, d36: Raise & Muster replaced the Host
// Overview), and its button closes it when it is the one open. So a click on another window's button, then on the wanted one, leaves the
// wanted one open whatever was open before; and A, B, B leaves none open. A state view (a stray click on the map) is taken to share that
// place too, as the base game's left panels do (assumed, not yet seen in a capture).
export const SLOT = { army_overview_button: 'overview', navy_overview_button: 'navy', raise_muster_button: 'muster', works_button: 'works', commerce_button: 'commerce', craft_button: 'craft', carriage_button: 'carriage', fairs_button: 'fairs' };
// clicks that work only inside one top bar window; the Host Overview's row selects the host and closes the overview (inferred from b24 d34:
// after the row click and the button's second click the overview stood open, the host selected); the Navy Overview's row is taken to do the
// same (not yet seen)
export const NEEDS = { host_overview_first_row: 'overview', navy_overview_first_row: 'navy', host_roll_edit_first: 'muster', host_roll_train_first: 'muster', works_repair: 'works', commerce_auto_import: 'commerce', craft_naval_repair: 'craft', fairs_send_envoys: 'fairs', fairs_buy_tab: 'fairs', fairs_sell_tab: 'fairs', craft_new_arms: 'craft', craft_variant_first: 'craft', craft_new_ships: 'craft', craft_naval_variant_first: 'craft' };
export const CLOSES = { host_overview_first_row: true, navy_overview_first_row: true };
// clicks that may fall on the map (a click where no window is): a state view may open
export const MAY_HIT_MAP = new Set(['event_option_1', 'event_option_1_long', ...Object.keys(TARGETS).filter(k => k.startsWith('event_option_1_line_')), 'chronicle_close', 'variant_close', 'map_below_events', 'diplo_close']);
const centre = name => { const [x, y, w, h] = TARGETS[name].rect; return [Math.round(x + w / 2), Math.round(y + h / 2)]; };
// steps: ['click', target, after] | ['move', target, after] | ['wheel', n, dir] | ['key', k, after] | ['type', s] | ['sleep', s]
const click = (target, after = 1.5) => [['move', target], ['sleep', 0.5], ['click1'], ['sleep', after]];
// Known states (the lead, 18 November 2026, after the twenty-fourth build: d33 to d48 ran with an event open, and the designer's close,
// clicked with no designer open, opened the Chronicle). answer(n): the first option's place n times; where no event is left the click falls
// on the map. openSlot(w): another top bar window's button, then w's: w is open whatever was open (SLOT). clearSlot(): A, B, B, none open.
const SLOT_A = 'army_overview_button', SLOT_B = 'raise_muster_button';
// Window checks (the lead, after b2 on 23 November 2026: the top bar's buttons moved with its new corner, so every fixed button click opened
// another window and the step shot the wrong one). A top bar window is opened by its key and its title words are looked for on its band
// (refs/<name>.png, cut from b2 by C:/zui/make_refs.py; refs/refs.json their boxes): drive.sh's `ensure <ref> <x0> <y0> <x1> <y1> <key>` looks
// in the box widened by ENSURE_MARGIN, presses the key when the title is not there, looks again, presses once more if needed, and when the
// window is still not there it stops the step and takes no picture (<dir>/dN.miss says why). The keys are the base game's (index.txt 2 to 17).
const REFS = JSON.parse(readFileSync(path.join(HERE, 'refs/refs.json'), 'utf8'));
const ENSURE_MARGIN = 40;
export const ENSURE = { overview: ['host_overview', 'o'], navy: ['navy_overview', 'p'], muster: ['muster', 'u'], works: ['works', 't'], commerce: ['commerce', 'r'], craft: ['craft', 'y'], carriage: ['carriage', 'i'], fairs: ['fairs', 'e'] };
const ensureBox = w => { const [x0, y0, x1, y1] = REFS[ENSURE[w][0]].box, m = ENSURE_MARGIN; return [Math.max(0, x0 - m), Math.max(0, y0 - m), Math.min(SCREEN[0], x1 + m), Math.min(SCREEN[1], y1 + m)]; };
// Each answer is a ladder: the first option's place, then its place one description line lower at a time down to where the long
// opening event's text puts it (event_option_1_line_<n>, event_option_1_long), each rung followed by the first option's place again. A
// rung answers the event in front when its text is that many lines long and falls on its vellum or picture when it is longer; the click
// on the first place after it answers a short event that the rung's answer brought to the front before the next, lower rung could land on
// that event's second or third option (run b1: "The Crisis Settled", eight lines, was missed by the two places of the earlier answer).
const RUNGS = [...Object.keys(TARGETS).filter(k => k.startsWith('event_option_1_line_')), 'event_option_1_long'];
const answer = n => Array.from({ length: n }, () => [...click('event_option_1', 1.5), ...RUNGS.flatMap(r => [...click(r, 1), ...click('event_option_1', 1)])]).flat();
// openSlot(w): w's window certainly open (ensure: by its key, checked on its title). clearSlot(): the Host Overview certainly open, then
// closed by its key, so the place holds nothing.
const openSlot = (w, after = 2.5) => [['ensure', SLOT[w]], ['sleep', after]];
const clearSlot = () => [['ensure', 'overview'], ['sleep', 0.5], ['close', 'overview'], ['sleep', 1.5]];
const toMap = (target = 'map_empty') => [['move', target], ['sleep', 1]];
const COMMANDS = [
  // 26: the pause menu is open (25): Game Options
  ['cmd-26.txt', [...click('pause_game_options', 2.5)]],
  // 27: options and the pause menu closed by their buttons; the drive's one console run (zin_capture_events.txt: one event and the
  // economy lane's setup), the command ending with the console open. Leaves: the console open over the paused game
  // (b27, the twenty-sixth build: the line did not run after the map look's steps, and no picture showed why. So a click on the bare map
  // first takes the keyboard from any text field, and the command ends with the console open, so its picture shows the typed line and
  // the game's answer. No Escape: with nothing open it opens the pause menu, which would stand under every later step.)
  ['cmd-27.txt', [...click('options_back', 1.5), ...click('pause_close', 2), ...click('map_below_events', 1), ['key', 'grave'], ['sleep', 1.5],
    ['type', 'run'], ['key', 'space'], ['type', 'zin_capture_events.txt'], ['sleep', 0.5], ['key', 'Return'], ['sleep', 2]]],
  // 28: the event on top (zin_realm.13) answered by its first option; zin_lore.1, the long opening event the game fires itself (b24: under
  // every console event), then stands alone in front, the pointer resting on its text so its scroll shows. Assumes: the console open (27). Leaves: zin_lore.1
  // (b27: the console is closed here, not in 27, so 27's picture shows it open; then the clock runs, as 27 ran it before)
  ['cmd-28.txt', [['key', 'grave'], ['sleep', 1], ...click('date_plate', 0.5), ['move', 'speed_up'], ['sleep', 0.3], ['click1'], ['sleep', 0.3], ['click1'], ['sleep', 5], ...click('date_plate', 2),
    ...click('event_option_1', 2), ['move', 'event_text'], ['sleep', 2]]],
  // 29: zin_lore.1 answered, and once more for any event the game fired on the way; the top bar's windows cleared (a spare answer may
  // have opened a state view); the all map modes window by its chevron, the mouse away so no tooltip covers the list.
  // Assumes: zin_lore.1 open, perhaps one more event. Leaves: the all map modes window
  ['cmd-29.txt', [...answer(2), ...clearSlot(), ...click('mapmodes_all', 1.5), ['move', 'map_quiet'], ['sleep', 1]]],
  // 30: the map modes window closed by its chevron; Works and its repair order window. Assumes: the map modes window. Leaves: Works
  ['cmd-30.txt', [...click('mapmodes_all', 1), ...openSlot('works_button', 1.5), ...click('works_repair', 2.5)]],
  // 31: Commerce and its auto import window. Assumes: Works. Leaves: Commerce
  ['cmd-31.txt', [...openSlot('commerce_button', 1.5), ...click('commerce_auto_import', 2.5)]],
  // 32: Craft and its naval repair window. Assumes: Commerce. Leaves: Craft
  ['cmd-32.txt', [...openSlot('craft_button', 1.5), ...click('craft_naval_repair', 2.5)]],
  // april (after the fleet step; the lead, after the twenty-fifth build: the month-long step is the one a memory guard cuts, so it runs after every new window's step): the top bar's windows cleared; the date into April by clicks (the speed arrow four times, 240 s), paused again; then every
  // event the month fired answered, four times with a pause (b24 d33: "The King's Nineteenth Year" was left open and spoiled every later
  // step), and the top bar's windows cleared again, as a spare answer may have opened a state view.
  // Assumes: the fleet selected (the fleet step), perhaps an event. Leaves: nothing open, the game paused
  ['cmd-april.txt', [...clearSlot(), ...click('date_plate', 1), ['move', 'speed_up'], ['sleep', 0.3], ['click1'], ['sleep', 0.3], ['click1'], ['sleep', 0.3], ['click1'], ['sleep', 0.3], ['click1'], ['sleep', 240], ...click('date_plate', 2), ...answer(4), ...clearSlot(), ...toMap()]],
  // wide (run last): every open event answered, four times with a pause, then six wheel steps out at the screen's centre.
  // Assumes: nothing open (the economy lane's closing step). Leaves: the wide map
  ['cmd-wide.txt', [...answer(4), ['move', 'screen_centre'], ['sleep', 0.5], ['wheel', 6, 5], ['sleep', 4]]],
  // tray (first after 32): the Host Overview opened for certain (openSlot), its first row (Eighteenth Host of Izedun; Aenor's 36 hosts are in no army at
  // the start), which selects the host and closes the overview (b24 d34: after the row and a second click on the button the overview stood
  // open, so the row had closed it; the second click is gone). No wheel and no map click.
  // Assumes: Craft (32). Leaves: the host selected, its division list under the top bar
  ['cmd-tray.txt', [...openSlot('army_overview_button', 2), ...click('host_overview_first_row', 2), ...toMap()]],
  // 35b (unit details): Unit Details on the first division by its row's info button (first_division_info, from the division list's layout).
  // No answer or slot click first: either would take the host's selection away. Assumes: the host selected, its list showing. Leaves: Unit Details
  ['cmd-unit-details.txt', [...click('first_division_info', 2.5), ...toMap()]],
  // 36 (designer): Unit Details closed by its close, which lies on the Aoaz bar, so the Chronicle guard follows; Raise & Muster opened for
  // certain; the division designer on the first host roll (Wall Garrison, with battalions) by its Edit; the mouse on the frame's band.
  // Assumes: Unit Details. Leaves: Raise & Muster and the designer
  ['cmd-designer.txt', [...click('unit_details_close', 1.5), ...click('chronicle_close', 1.5), ...openSlot('raise_muster_button', 2), ...click('host_roll_edit_first', 3), ['move', 'designer_frame_band'], ['sleep', 2]]],
  // 37 (events-long): the designer closed by its close at 1164, 118, which lies on the Aoaz bar's age plate: with no designer open (b24) the
  // click opened the Chronicle, which then stood over every later step. The Chronicle guard follows. Assumes: the designer and Raise &
  // Muster. Leaves: Raise & Muster (or a state view, where the guard fell on the map)
  ['cmd-events-long.txt', [...click('designer_close', 2), ...click('chronicle_close', 1.5), ...toMap('map_quiet')]],
  // fleet (the lead, 18 November 2026: what the engine puts in the fleet card's ships' row decides the card's height): the Navy Overview opened
  // for certain, its first fleet selected by its row, the mouse away; the picture shows the fleet's panels (naviesview.gui: the fleet card,
  // its task forces and their ships). Assumes: Raise & Muster or a state view (37). Leaves: the fleet selected, its panels open
  ['cmd-fleet.txt', [...openSlot('navy_overview_button', 2), ...click('navy_overview_first_row', 2.5), ...toMap()]],
  // the economy lane's steps (index.txt; extra.txt names their order, after the fleet step). econ-clear: the top bar's windows cleared. Leaves: nothing open
  ['cmd-econ-clear.txt', [...clearSlot(), ...toMap()]],
  // econ-commerce, -craft, -works, -carriage: each window opened for certain. Each leaves its window open
  ['cmd-econ-commerce.txt', [...openSlot('commerce_button'), ...toMap()]],
  ['cmd-econ-craft.txt', [...openSlot('craft_button'), ...toMap()]],
  // econ-variant (the lead, 18 November 2026: whether ZIN can open the variant window): Craft's new arms line opens the gear picker, then the
  // variant button of its first entry. Assumes: Craft. Leaves: Craft with the picker, and the variant window if the engine opens it (where
  // the button is not shown, the click falls on the picker's ground)
  // (b28 d42: the wagon train's variant window opened with no tracks; a ship has the hull upgrades)
  ['cmd-econ-variant.txt', [...click('craft_new_ships', 2), ...click('craft_naval_variant_first', 2.5), ...toMap()]],
  // econ-works: the variant window closed by its close first (where none is open the click falls on the map)
  ['cmd-econ-works.txt', [...click('variant_close', 1.5), ...openSlot('works_button'), ...toMap()]],
  // econ-muster: Raise & Muster, Train on the first host roll. Leaves: Raise & Muster
  ['cmd-econ-muster.txt', [...openSlot('raise_muster_button', 2), ...click('host_roll_train_first', 2), ...toMap()]],
  ['cmd-econ-carriage.txt', [...openSlot('carriage_button'), ...toMap()]],
  // econ-fairs-buy and -sell: the Great Fairs opened for certain on its Buy tab, then its Sell tab (the panes no step had opened, b28). Leaves:
  // the Great Fairs on its Sell tab
  ['cmd-econ-fairs-buy.txt', [...openSlot('fairs_button', 2), ...click('fairs_buy_tab', 2), ...toMap()]],
  ['cmd-econ-fairs-sell.txt', [...click('fairs_sell_tab', 2), ...toMap()]],
  // econ-ledger: Great Fairs, Send Envoys, the first realm's row, the Info tab. Leaves: the intel ledger on its economy tab
  ['cmd-econ-ledger.txt', [...openSlot('fairs_button', 2), ...click('fairs_send_envoys', 2), ...click('envoys_first_realm', 2), ...click('ledger_info_tab', 2), ...toMap()]],
  // the ledger's army, navy and air tabs. Assumes and leaves: the intel ledger
  ['cmd-econ-ledger-army.txt', [...click('ledger_army_tab', 2), ...toMap()]],
  ['cmd-econ-ledger-navy.txt', [...click('ledger_navy_tab', 2), ...toMap()]],
  ['cmd-econ-ledger-air.txt', [...click('ledger_air_tab', 2), ...toMap()]],
  // econ-close (b28 d50: the Great Fairs stood open over the wide map): the diplomacy window closed by its close (where none is open the click
  // may fall on the map), then the top bar's windows cleared. Leaves: nothing open
  ['cmd-econ-close.txt', [...click('diplo_close', 1.5), ...clearSlot(), ...toMap()]],
];
// the order the drive runs them in (index.txt, driver order): 26 to 33, then the named steps, the wide map last
export const DRIVER_ORDER = ['cmd-26.txt', 'cmd-27.txt', 'cmd-28.txt', 'cmd-29.txt', 'cmd-30.txt', 'cmd-31.txt', 'cmd-32.txt',
  'cmd-tray.txt', 'cmd-unit-details.txt', 'cmd-designer.txt', 'cmd-events-long.txt', 'cmd-fleet.txt', 'cmd-april.txt',
  'cmd-econ-clear.txt', 'cmd-econ-commerce.txt', 'cmd-econ-craft.txt', 'cmd-econ-variant.txt', 'cmd-econ-works.txt', 'cmd-econ-muster.txt', 'cmd-econ-carriage.txt', 'cmd-econ-fairs-buy.txt', 'cmd-econ-fairs-sell.txt', 'cmd-econ-ledger.txt', 'cmd-econ-ledger-army.txt', 'cmd-econ-ledger-navy.txt', 'cmd-econ-ledger-air.txt', 'cmd-econ-close.txt', 'cmd-wide.txt'];
export function commands() {
  const out = [];
  for (const [file, steps] of COMMANDS) {
    const lines = [], clicks = [];
    let at = null;
    for (const s of steps) {
      if (s[0] === 'move') { at = s[1]; const [x, y] = centre(at); lines.push(`mousemove ${x} ${y}`); }
      else if (s[0] === 'click1') { const [x, y] = centre(at); lines.push('click 1'); clicks.push({ x, y, target: at, rect: TARGETS[at].rect }); }
      else if (s[0] === 'ensure') {
        const [ref, key] = ENSURE[s[1]], b = ensureBox(s[1]);
        lines.push(`ensure ${ref} ${b.join(' ')} ${key}`);
        clicks.push({ x: Math.round((b[0] + b[2]) / 2), y: Math.round((b[1] + b[3]) / 2), target: `ensure:${s[1]}`, rect: [b[0], b[1], b[2] - b[0], b[3] - b[1]], ensure: s[1] });
      } else if (s[0] === 'close') {
        // the window ensured just before, closed by its own key
        lines.push(`key ${ENSURE[s[1]][1]}`);
        clicks.push({ x: 0, y: 0, target: `close:${s[1]}`, rect: [0, 0, SCREEN[0], SCREEN[1]], close: s[1] });
      }
      else if (s[0] === 'wheel') for (let i = 0; i < s[1]; i++) lines.push(`click ${s[2]}`);
      else if (s[0] === 'sleep') lines.push(`sleep ${s[1]}`);
      else if (s[0] === 'key') lines.push(`key ${s[1]}`);
      else if (s[0] === 'type') lines.push(`type ${s[1]}`);
    }
    const text = lines.join('\n') + '\n';
    out.push({ file, text, clicks });
  }
  return out;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const c of commands()) writeFileSync(path.join(HERE, c.file), c.text);
  console.log(commands().map(c => `${c.file}: ${c.clicks.map(k => `${k.target} ${k.x},${k.y}`).join('; ')}`).join('\n'));
}
