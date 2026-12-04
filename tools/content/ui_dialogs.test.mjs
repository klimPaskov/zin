// UI overhaul lane W5: the event, news, pause-menu, options and Gathering Dark windows (modules/ui_dialogs.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { GAME, ZIN } from './lib/paths.mjs';
import { OVERRIDE_FILES } from './lib/ui_plan.mjs';
import { checkOverrides, checkLayoutGrid } from './checks/ui_checks.mjs';
import { SETTINGS, loadDialogs, hollow, topWindows, replaceWindows, swapSprites, dialogsGfx, dialogOverrides, buildDialogs,
  EVENT_WINDOW, EVENT_WINDOW_LEADER, EVENT_WINDOW_NEWS, EVENT_OPTION_ENTRY, INGAME_MENU, TENSION_POPUP, MENU, EVENT_BOTTOM, EVENT_PICTURE_AT, EVENT_OPTIONS_MAX, eventMidsection, SAVE_LOAD, SAVE_LOAD_PLACES, saveLoadWindow, MESSAGE_SETTING, MESSAGE_SETTING_WINDOW, MINIMIZE_SPRITE } from './modules/ui_dialogs.mjs';
import { makeImg } from './lib/fit.mjs';
import { BODY_SPRITE as EVENT_BODY_SPRITE, VELLUM_SPRITE as EVENT_VELLUM_SPRITE, DATA as EVENT_C } from './modules/ui_event_window.mjs';
import { DATA as KIT } from './modules/ui_kit.mjs';

const design = JSON.parse(readFileSync(new URL('./data/ui/design_system.json', import.meta.url), 'utf8'));
const game = existsSync(`${GAME}/interface/eventwindow.gui`);
const spec = loadDialogs();
const ZIN_BLOCKS = { EVENT_WINDOW, EVENT_WINDOW_LEADER, EVENT_WINDOW_NEWS, EVENT_OPTION_ENTRY, INGAME_MENU, TENSION_POPUP };

test('Dialogs: top-level windows are found by brace depth, comments and strings skipped, and replaced in place', () => {
  const text = 'guiTypes = {\n\t# a { comment\n\tcontainerWindowType = {\n\t\tname = "a"\n\t\ttext = "{"\n\t}\n\tcontainerWindowType = {\n\t\tname = "b"\n\t\tx = { y = 1 }\n\t}\n}\n';
  assert.deepEqual(topWindows(text).map(w => w.name), ['a', 'b']);
  const out = replaceWindows(text, { b: '\tcontainerWindowType = {\n\t\tname = "b"\n\t\tnew = yes\n\t}', a: '\tcontainerWindowType = {\n\t\tname = "a"\n\t}' });
  assert.deepEqual(topWindows(out).map(w => w.name), ['a', 'b']);
  assert.match(out, /new = yes/);
  assert.doesNotMatch(out, /text = "\{"/);
  assert.throws(() => replaceWindows(text, { c: 'x' }), /0 top-level windows named c/);
  const sw = swapSprites('guiTypes = {\n\tw = {\n\t\tname = "w"\n\t\tspriteType = "GFX_a"\n\t}\n\tv = {\n\t\tname = "v"\n\t\tquadTextureSprite ="GFX_a"\n\t}\n}\n', { GFX_a: 'GFX_b' }, ['v']);
  assert.equal(sw.n, 1);
  assert.match(sw.text, /spriteType = "GFX_a"[\s\S]*quadTextureSprite ="GFX_b"/);
});

test('Dialogs: a frame is hollowed inside its rim and nowhere else', () => {
  const img = makeImg(10, 8); img.data.fill(255);
  const h = hollow(img, 2);
  const a = (x, y) => h.data[(y * 10 + x) * 4 + 3];
  assert.equal(a(0, 0), 255); assert.equal(a(1, 4), 255); assert.equal(a(8, 7), 255);
  assert.equal(a(2, 2), 0); assert.equal(a(7, 5), 0);
  assert.equal(img.data[(2 * 10 + 2) * 4 + 3], 255, 'the input is not changed');
});

test('Dialogs: the ZIN layouts sit on the 4 px grid and use only role fonts', () => {
  const text = `guiTypes = {\n${Object.values(ZIN_BLOCKS).join('\n')}\n}\n`;
  const r = checkLayoutGrid({ files: new Map([['interface/zin_w5_layouts.gui', Buffer.from(text)]]), design });
  // the reading and event-title faces are the lane C2 Garamond aliases (1.19.4.1 has no bitmap font named garamond_16)
  const alias = /font (hoi4_typewriter(16|22_inverted)|vic_22) has no role/;
  // with the padded event form (descriptionPad) bottom_Window lies where the engine puts it, a whole number of the reading face's 22 px
  // lines under the vellum, so it and the offsets of the picture and the options inside it follow that pitch; on screen the picture and
  // the options still land at their seats on the grid (the event window C test)
  const engine = EVENT_C.descriptionPad?.on === true ? /^interface\/zin_w5_layouts\.gui (bottom_Window|event_picture|options_grid): (position\.y|size\.height) = -?\d+ is off the 4 px grid/ : /^$/;
  assert.deepEqual(r.problems.filter(p => !alias.test(p.message) && !engine.test(p.message)).map(p => p.message), []);
  // design system §2.1: titles in the window-title face, reading text in Garamond with ink, options in the label face
  for (const w of [EVENT_WINDOW, EVENT_WINDOW_LEADER, EVENT_WINDOW_NEWS]) assert.match(w, /name = "Title"[\s\S]*?font = "hoi4_typewriter22_inverted"/);
  // the event window C reads in the kit's reading face (kit.md: vic_22 on vellum); the leader and news windows keep theirs
  assert.match(EVENT_WINDOW, /name = "Description"[\s\S]*?font = "zin_ink_22"\n\t+text_color_code = "b"/); // vic_22 in its ink form (lib/ink_faces.mjs)
  for (const w of [EVENT_WINDOW_LEADER, EVENT_WINDOW_NEWS]) assert.match(w, /name = "Description"[\s\S]*?font = "hoi4_typewriter16"\n\t+text_color_code = "b"/);
  assert.match(TENSION_POPUP, /name = "window_name"[\s\S]*?font = "hoi_24header"/);
  assert.match(EVENT_OPTION_ENTRY, /font = "hoi_18mbs"/);
  assert.match(EVENT_OPTION_ENTRY, /quadTextureSprite = "GFX_zin_kit_tablet"/);
  for (const [k, w] of Object.entries(ZIN_BLOCKS)) assert.equal((w.match(/\{/g) ?? []).length, (w.match(/\}/g) ?? []).length, `${k} braces`);
});

test('Dialogs: every sprite a ZIN layout names is defined in zin_dialogs.gfx or by vanilla', () => {
  // the event window C body (modules/ui_event_window.mjs) and the window kit (modules/ui_kit.mjs) define their own sprites
  // (every sprite name kit.json defines, the thin frame of the large work windows among them, which the Gathering Dark history now draws)
  const kitSprites = [...JSON.stringify(KIT).matchAll(/"sprite":"(GFX_[^"]+)"/g)].map(m => m[1]);
  const ours = new Set([...spec.sprites.map(s => s.name), EVENT_BODY_SPRITE, EVENT_VELLUM_SPRITE, ...KIT.pieces.map(p => p.sprite), ...kitSprites]);
  const named = new Set(Object.values(ZIN_BLOCKS).join('\n').match(/GFX_zin_[a-z_]+/g));
  for (const n of named) assert.ok(ours.has(n) || n === 'GFX_zin_plate_', `${n} is in data/ui/dialogs.json`);   // GFX_zin_plate_<w>x<h>: written by buildPlates (modules/ui_plates.mjs)
  // no clipboard piece, paper clip or vanilla window tile is drawn by the rebuilt windows
  for (const w of [EVENT_WINDOW, EVENT_WINDOW_LEADER, EVENT_WINDOW_NEWS, EVENT_OPTION_ENTRY, INGAME_MENU, TENSION_POPUP]) {
    assert.doesNotMatch(w, /GFX_event_report_|GFX_event_pic_clip|GFX_paper_clip_event|GFX_event_news_bg|GFX_event_option_entry|GFX_tiled_window|GFX_tiled_plain_bg|GFX_main_lobby_button|GFX_world_tension_bg/);
  }
  const gfx = dialogsGfx(spec.sprites.map(s => ({ ...s, texture: `${spec.dir}/${s.texture}`, frames: s.kind === 'button' ? s.cells.length : 1 })));
  assert.match(gfx, /corneredTileSpriteType = \{\n\t\tname = "GFX_zin_event_window"\n\t\tsize = \{ x = 192 y = 192 \}\n\t\ttexturefile = "gfx\/interface\/zin\/dialogs\/event_window.dds"\n\t\tborderSize = \{ x = 32 y = 32 \}/);
  assert.match(gfx, /name = "GFX_zin_menu_button"\n\t\ttexturefile = "[^"]+"\n\t\tnoOfFrames = 3/);
  assert.equal((gfx.match(/\{/g) ?? []).length, (gfx.match(/\}/g) ?? []).length);
});

test('Dialogs: the pause menu shows seven buttons (Annals among them) and two links; the rest stay named but hidden below the window', () => {
  const visible = [...INGAME_MENU.matchAll(new RegExp(`name = "(menu_[a-z_]+_button)"\\n\\t\\t\\tposition = \\{ x = ${MENU.x} y = (\\d+) \\}`, 'g'))].filter(m => Number(m[2]) < MENU.h).map(m => m[1]);
  assert.deepEqual(visible, ['menu_load_button', 'menu_save_button', 'menu_gamesettings_button', 'menu_playthrough_stats_button', 'menu_resign_button', 'menu_quit_button', 'menu_close_button']);
  for (const n of ['menu_playthrough_stats_button_star', 'menu_wiki_button', 'achievements_button', 'forum_button', 'discord_button', 'second_row']) {
    assert.match(INGAME_MENU, new RegExp(`name = "${n}"[^}]*?y = 2000 \\}[\\s\\S]*?hide = yes`), `${n} is hidden`);
  }
  assert.doesNotMatch(INGAME_MENU.slice(INGAME_MENU.indexOf('"homepage_button"'), INGAME_MENU.indexOf('"forum_button"')), /hide = yes/, 'homepage and privacy stay');
  assert.match(INGAME_MENU, /name = "menu_close_button"[\s\S]*?shortcut = "ESCAPE"/);
});

test('Dialogs: the overrides keep every vanilla element name and are on the closed list', { skip: !game && 'no installed game' }, () => {
  const files = dialogOverrides();
  assert.deepEqual([...files.keys()].sort(), ['interface/eventwindow.gui', 'interface/ingamemenu.gui', 'interface/messagesettings.gui', 'interface/settings.gui', 'interface/worldtensionwindowpopup.gui']);
  for (const f of files.keys()) assert.ok(OVERRIDE_FILES.includes(f), `${f} is on the closed list`);
  const r = checkOverrides({ files: new Map([...files].map(([k, v]) => [k, Buffer.from(v, 'latin1')])) });
  assert.deepEqual(r.problems.map(p => p.message), []);
  assert.equal(r.notes.checked, 5);
  const ev = files.get('interface/eventwindow.gui');
  assert.deepEqual(topWindows(ev).map(w => w.name), ['EventWindow', 'EventWindow_Operative', 'EventWindow_leader', 'EventWindow_News', 'event_option_entry']);
  const menu = files.get('interface/ingamemenu.gui');
  assert.doesNotMatch(menu, /GFX_load_save_top_screen|GFX_load_save_bottom|GFX_no_frame_special_bg/, 'load and save draw neutral pieces');
  const st = files.get('interface/settings.gui');
  assert.doesNotMatch(st, /GFX_settings_tabs_bottom|GFX_generic_bg_417/);
  const vst = readFileSync(`${GAME}/interface/settings.gui`, 'latin1');
  assert.equal(st.match(/GFX_econ_row_417x29_ground/g).length, vst.match(/"GFX_generic_bg_417"/g).length, 'every options row draws the kit row');
});

test('Dialogs: every texture is cut from an accepted sheet, at its declared size, never enlarged', { skip: !game && 'no installed game' }, async () => {
  const files = new Map(), staged = { add: (r, b) => files.set(r, b) };
  const r = await buildDialogs(staged);
  assert.equal(r.counts.textures, spec.sprites.length);
  const manifest = JSON.parse(files.get('art/source/dialogs_manifest.json').toString());
  for (const s of r.sprites) {
    const frames = s.kind === 'button' ? s.cells.length : 1, [w, h] = s.kind === 'slice' ? [s.crop[2], s.crop[3]] : [s.size[0] * frames, s.size[1]];
    assert.deepEqual([s.img.w, s.img.h], [w, h], `${s.name} size`);
    const line = manifest.files.find(f => f.out === s.texture);
    assert.ok(line && /^art\/source\/ui\/reskin\/ui-[a-z-]+\.png$/.test(line.source) && line.sourceSha256.length === 64, `${s.name} lineage`);
    for (const op of line.ops) { const m = /^scale ([\d.]+)$/.exec(op); if (m) assert.ok(Number(m[1]) <= 1, `${s.name}: ${op}`); }
    assert.ok(files.has(s.texture), `${s.texture} is staged`);
  }
  // a hollow frame is transparent inside its rim and opaque on it
  const pf = r.sprites.find(s => s.name === 'GFX_zin_event_picture_frame').img, a = (x, y) => pf.data[(y * pf.w + x) * 4 + 3];
  assert.equal(a(2, 2), 255); assert.equal(a(113, 96), 0);
  assert.equal(a(8 + 210 - 1, 8 + 176 - 1), 0, 'the 210 x 176 picture shows whole');
});

test('the pause menu is drawn in the window kit, every control clear of the frame corner carving (K174, the build 13 review)', () => {
  const kit = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8')).titleRow;
  assert.match(INGAME_MENU, new RegExp(`name = "Background"\\s+quadTextureSprite = "GFX_zin_plate_${MENU.w}x${MENU.h}"`), 'one solid plate of the menu\'s size');
  const rects = [...INGAME_MENU.matchAll(/name = "(menu_[a-z_]+_button)"\s+position = \{ x = (\d+) y = (\d+) \}\s+quadTextureSprite = "GFX_zin_kit_tablet"\s+size = \{ x = (\d+) y = (\d+) \}/g)].map(m => ({ name: m[1], x: +m[2], y: +m[3], w: +m[4], h: +m[5] })).filter(r => r.y < MENU.h);
  assert.equal(rects.length, 7, 'seven commands on kit tablets');
  for (const r of rects) assert.ok(r.y >= kit.corner[1] && r.y + r.h <= MENU.h - kit.corner[1] && r.x + r.w <= MENU.w, `${r.name} reaches the corner carving`);
  // the two links kept on the menu are small kit tablets with their names, below the commands and above the bottom corners
  const row = /name = "first_row"\s+position = \{ x = (\d+) y = (\d+) \}/.exec(INGAME_MENU);
  assert.ok(Number(row[2]) + MENU.link[1] <= MENU.h - kit.corner[1]);
  for (const n of ['homepage_button', 'privacy_policy_button']) assert.match(INGAME_MENU, new RegExp(`name = "${n}"[^]*?quadTextureSprite = "GFX_zin_kit_tablet_small"[^]*?buttonText = "`));
  assert.ok(!/"homepage"|"privacy"|GFX_zin_menu_button|GFX_zin_dialog_window/.test(INGAME_MENU.slice(0, INGAME_MENU.indexOf('"forum_button"'))), 'no round link or old menu piece is left');
});

test('the pause menu has its title in the band above the commands, and its links in the commands\' face (the fourteenth build)', () => {
  const kit = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8')).titleRow, T = MENU.title;
  // the title plate lies between the upper corner carvings, above the first command, its text centred in it
  assert.match(INGAME_MENU, /name = "zin_menu_title"\s+position = \{ x = (\d+) y = (\d+) \}[\s\S]*?quadTextureSprite = "GFX_zin_kit_title"[\s\S]*?text = "CORE_PAUSED"[\s\S]*?format = centre/);
  assert.ok(T.x >= kit.corner[0] && T.x + T.w <= MENU.w - kit.corner[0], 'the plate is clear of the corner carving');
  assert.ok(T.y + T.h <= MENU.top, 'the plate ends above the first command');
  assert.ok(T.textH <= T.h, 'the title text fits its plate');
  // the seven commands and the two links in one face; each link's label inside its tablet
  const fonts = [...INGAME_MENU.slice(0, INGAME_MENU.indexOf('"forum_button"')).matchAll(/buttonFont = "([^"]+)"/g)].map(m => m[1]);
  assert.equal(fonts.length, 9);
  assert.deepEqual([...new Set(fonts)], [MENU.font]);
  const glyph = new Map();
  for (const l of readFileSync(new URL(`../../gfx/fonts/${MENU.font}.fnt`, import.meta.url), 'utf8').split(/\r?\n/)) { const m = /^char id=(\d+).*?width=(\d+).*?xoffset=(-?\d+).*xadvance=(-?\d+)/.exec(l); if (m) glyph.set(Number(m[1]), { w: Number(m[2]), xo: Number(m[3]), a: Number(m[4]) }); }
  const width = s => { const g = [...s].map(c => glyph.get(c.codePointAt(0)) ?? { w: 0, xo: 0, a: 0 }); return g.slice(0, -1).reduce((a, x) => a + x.a, 0) + Math.max(g.at(-1).a, g.at(-1).xo + g.at(-1).w); };
  const core = JSON.parse(readFileSync(new URL('./data/text/core.json', import.meta.url), 'utf8'));
  const label = k => JSON.stringify(core).match(new RegExp(`"${k}":"([^"]+)"`))?.[1];
  // the small tablet's carved ends take 22 px a side (the fourteenth build's capture: the labels' field is about 100 of its 136 px)
  for (const k of ['MENU_HOMEPAGE']) assert.ok(width(label(k)) <= MENU.link[0] - 2 * 22, `${label(k)} is ${width(label(k))} px`);
  assert.ok(width('Privacy Policy') <= MENU.link[0] - 2 * 22, 'Privacy Policy fits');
  assert.ok(2 * MENU.link[0] + MENU.linkGap <= MENU.button[0] && MENU.x + MENU.button[0] + MENU.x === MENU.w, 'the two links side by side within the commands, the frame\'s margins even');
  assert.equal(MENU.title.x + MENU.title.w / 2, MENU.w / 2, 'the title plate centred');
});

test('the pause menu writes only keys the base game writes in each block (layout lint L9)', async () => {
  const { lintGui, spriteIndex, formatFindings } = await import('./lib/gui_lint.mjs');
  const f = (await lintGui(`guiTypes = {${INGAME_MENU}\n}\n`, { file: 'interface/ingamemenu.gui', sprites: spriteIndex() })).filter(x => x.rule === 'L9');
  assert.equal(f.length, 0, formatFindings(f));
});

test('the event window C as the engine lays it: the picture in its seat, every option inside the window, the minimize button on the title plate (the build 13 capture)', async () => {
  const W = EVENT_C, xy = (block, name) => { const m = new RegExp(`name = "${name}"[^]*?position = \\{ x = (-?\\d+) y = (-?\\d+) \\}`).exec(block); return [Number(m[1]), Number(m[2])]; };
  const part = name => { const i = EVENT_WINDOW.indexOf(`name = "${name}"`); return EVENT_WINDOW.slice(i); };
  // the engine places bottom_Window right under midsection, whatever the file says: the file says the same (EVENT_BOTTOM)
  const mid = xy(EVENT_WINDOW, 'midsection'), midSize = /name = "midsection"[^]*?size = \{ width = (\d+) height = (\d+) \}/.exec(EVENT_WINDOW);
  // (with the padded form, descriptionPad, so many lines lower as the padded text is longer than the text the twenty-third build saw in seat)
  const P = W.descriptionPad?.on === true && W.descriptionSlider?.on === true ? W.descriptionPad : null;
  // (with the padded form, descriptionPad, at the measured seat and so many lines lower as the padded text is longer than the seat's text)
  assert.equal(EVENT_BOTTOM, P ? P.seatBottom + (P.lines - P.seatLines) * P.line : mid[1] + Number(midSize[2]));
  assert.deepEqual(xy(EVENT_WINDOW, 'bottom_Window'), [0, EVENT_BOTTOM]);
  // the engine binds event_picture only inside bottom_Window (the fifteenth build's error.log): the picture sits there, at its seat less
  // where the engine puts that window, so the offset is negative in y and lands it inside the dark seat of the body
  const top = EVENT_WINDOW.slice(EVENT_WINDOW.indexOf('name = "top_Window"'), EVENT_WINDOW.indexOf('name = "midsection"'));
  assert.doesNotMatch(top, /name = "event_picture"/);
  assert.equal(EVENT_WINDOW.split('name = "event_picture"').length, 2, 'one event_picture');
  assert.deepEqual(xy(part('bottom_Window'), 'event_picture'), EVENT_PICTURE_AT);
  assert.deepEqual(EVENT_PICTURE_AT, [W.picture.at[0], W.picture.at[1] - EVENT_BOTTOM]);
  assert.ok(EVENT_PICTURE_AT[1] < 0, 'the seat lies above bottom_Window');
  const [bx, by] = xy(EVENT_WINDOW, 'bottom_Window'), px = bx + EVENT_PICTURE_AT[0], py = by + EVENT_PICTURE_AT[1], [sx, sy, sw, sh] = W.picture.recess;
  assert.ok(px >= sx && py >= sy && px + W.picture.size[0] <= sx + sw && py + W.picture.size[1] <= sy + sh, `the picture ${px},${py} ${W.picture.size} leaves its seat ${W.picture.recess}`);
  // every option, up to the most an event shows, inside the window above its bottom rail
  const [ox, oy] = xy(part('bottom_Window'), 'options_grid'), rail = W.window.size[1] - 16;
  assert.ok(EVENT_BOTTOM + oy + W.options.max * W.options.slot[1] <= rail, `${W.options.max} options end at ${EVENT_BOTTOM + oy + W.options.max * W.options.slot[1]}, the bottom rail at ${rail}`);
  assert.ok(ox >= W.vellumGround.at[0] && ox + W.options.slot[0] <= W.vellumGround.at[0] + W.vellumGround.size[0], 'the options stay in the right column');
  // the minimize button and the title inside the title plate, apart
  const [plx, ply, plw, plh] = W.title.plate, [mx, my] = xy(top, 'btn_minimize'), [tx] = xy(top, 'Title');
  assert.ok(mx >= plx && my >= ply && mx + 24 <= plx + plw && my + 24 <= ply + plh, 'the minimize button is on the title plate');
  assert.ok(tx >= plx && tx + W.title.size[0] <= mx, 'the title ends before the minimize button');
  // the kit vellum covers the painted one, and the description reads in the kit's reading face
  assert.match(top, new RegExp(`spriteType = "${EVENT_VELLUM_SPRITE}"`));
  // a scrollbar for a long text: the direct form's plain text scrollbar on Description, or the older forms' kit slider on a container
  assert.match(EVENT_WINDOW, EVENT_C.descriptionDirect?.on || EVENT_C.descriptionSlider?.on ? /name = "Description"[\s\S]*?scrollbartype = "zin_kit_text_slider"/ : /verticalScrollbar = "zin_kit_vertical_slider"/);
  // the reading text and its slider inside the parchment's field (owner answer 219): the engine draws a text box's slider at the box's
  // right edge, so the text and the slider stand side by side, the text clear of the field's left edge and the slider of its right
  const { TEXT_SLIDER_W } = await import('./modules/ui_kit.mjs');
  const field = W.vellum.field, vx = W.vellum.at[0], te = vx + W.vellum.textWidth, se = te + TEXT_SLIDER_W;
  assert.ok(vx - field[0] >= 8, `the text starts ${vx - field[0]} px inside the parchment`);
  assert.ok(se <= field[1] - 2, `the slider ends at ${se}, the parchment at ${field[1]}`);
  // the column is no further from one edge than the other by more than a line's indent (the fifteenth build's fault: 4 px against 27)
  assert.ok(Math.abs((vx - field[0]) - (field[1] - te)) <= 12, `margins ${vx - field[0]} and ${field[1] - te}`);
});

test('Dialogs: the options window fits a 720 px screen, its rows and buttons inside the frame\'s gilt bead, its body holding every tab\'s last row', { skip: !game && 'no installed game' }, () => {
  const st = dialogOverrides().get('interface/settings.gui'), win = topWindows(st).find(w => w.name === 'menu_settings_ingame'), b = st.slice(win.start, win.end);
  assert.match(b, new RegExp(`size = \{ width=${SETTINGS.w} height = ${SETTINGS.h} \}`));
  assert.match(b, new RegExp(`position = \{ x= ${-SETTINGS.w / 2} y = ${-SETTINGS.h / 2} \}`));
  assert.ok(SETTINGS.h <= 700, 'fits a 720 px screen');
  // a solid plate of the window's size (ui_plates.mjs): its field lies 26 px in at the sides, 34 under the top and 40 over the foot
  assert.match(b, new RegExp(`quadTextureSprite ="GFX_zin_plate_${SETTINGS.w}x${SETTINGS.h}"`));
  assert.ok(SETTINGS.body.x >= 26 && SETTINGS.body.y >= 34 && SETTINGS.buttons.y + 36 <= SETTINGS.h - 40, 'body and buttons inside the plate field');
  // the bead runs about 40 px inside the sides and 54 inside the top and bottom: the rows (417 px at x 21 of each tab body) and the buttons
  const BEAD = [40, 54], body = Number(/name = "menu_settings_GAME"\s*position = \{ x= (\d+)/.exec(b)[1]);
  assert.ok(body + 21 >= BEAD[0] + 4 && body + 21 + 417 <= SETTINGS.w - BEAD[0] - 4, 'the rows inside the bead');
  assert.ok(SETTINGS.buttons.inset >= BEAD[0] + 4 && SETTINGS.buttons.y + 36 <= SETTINGS.h - BEAD[1] - 4, 'Back and Apply inside the bead');
  assert.ok(SETTINGS.body.x >= BEAD[0] + 4 && SETTINGS.body.x + SETTINGS.body.w <= SETTINGS.w - BEAD[0] - 4, 'the body inside the bead');
  // the body holds each tab's lowest row (its y in the tab body, which sits 100 px down, plus a row of 30)
  const lowest = Math.max(...[...b.matchAll(/position = \{ ?x ?= ?\d+ y ?= ?(\d+) ?\}/g)].map(m => Number(m[1])).filter(y => y < 400)) + 100 + 30;
  assert.ok(SETTINGS.body.y + SETTINGS.body.h >= lowest, `the body ends at ${SETTINGS.body.y + SETTINGS.body.h}, the lowest row at ${lowest}`);
  assert.ok(SETTINGS.buttons.y >= SETTINGS.body.y + SETTINGS.body.h, 'Back and Apply under the body');
  // Back and Apply mirror each other about the window's axis
  const back = Number(/name = "BackButton"\s*position = \{ x = (\d+)/.exec(b)[1]), apply = Number(/name = "ApplyButton"\s*position = \{ x = (\d+)/.exec(b)[1]);
  assert.equal(back + apply + SETTINGS.buttons.w, SETTINGS.w);
});

test('Dialogs: event window C never grows: the description holds the vellum\'s fixed height, the picture keeps its seat, four options stand inside the frame', () => {
  const W = EVENT_WINDOW, ewh = EVENT_C.window.size[1];
  // the engine sizes midsection from Description (position plus height) and puts bottom_Window under it: a fixed height keeps both still
  // the switch (event_window_c.json descriptionScroll): the trial lays Description in a scroll container of the vellum's size inside
  // midsection; the fixed form lays it at the vellum's fixed height in midsection
  const fixed = eventMidsection(false, false, false), trial = eventMidsection(true, false, false), direct = eventMidsection(false, true, false), slider = eventMidsection(false, false, true);
  // the slider form (descriptionSlider, the twenty-third build's trial): Description directly in midsection, at the vellum's height with the
  // plain text scrollbar on the text box and no fixedsize; midsection at the vellum's fixed size with no scrollbar of its own
  const sd = /name = "Description"([\s\S]*?)\n\t\t\t\}/.exec(slider);
  assert.ok(sd, 'Description in midsection');
  // its maxHeight the padded line count (descriptionPad) or the vellum's height
  const PD = EVENT_C.descriptionPad?.on === true ? EVENT_C.descriptionPad : null;
  assert.match(sd[1], new RegExp(`maxHeight = ${PD ? PD.lines * PD.line : EVENT_C.vellum.size[1]}\\s`));
  if (PD) assert.ok(PD.lines * PD.line <= EVENT_C.vellum.size[1], 'the padded text fits the vellum');
  assert.match(sd[1], /scrollbartype = "zin_kit_text_slider"/);
  assert.doesNotMatch(sd[1], /fixedsize/);
  assert.doesNotMatch(slider, /verticalScrollbar|zin_event_text/);
  assert.match(slider, new RegExp(`name = "midsection"[\\s\\S]*?size = \\{ width = ${EVENT_C.vellum.size[0]} height = ${EVENT_C.vellum.size[1]} \\}`));
  // the direct form (descriptionDirect, the twenty-second build's trial): midsection holds no text; Description is a direct child of the
  // window at the vellum's place and size with the plain text scrollbar (L13), so midsection never grows
  assert.doesNotMatch(direct, /Description/);
  if (EVENT_C.descriptionDirect?.on) {
    assert.ok(W.includes(direct), 'the window wears the direct form');
    const d = /\n\t\tinstantTextBoxType = \{\s*name = "Description"([\s\S]*?)\n\t\t\}/.exec(W);
    assert.ok(d, 'Description is a direct child of the event window');
    assert.match(d[1], new RegExp(`position = \\{ x = ${EVENT_C.vellum.at[0]} y = ${EVENT_C.vellum.at[1]} \\}`));
    assert.match(d[1], new RegExp(`maxHeight = ${EVENT_C.vellum.size[1]}\\s`));
    assert.match(d[1], /scrollbartype = "zin_kit_text_slider"/);
    assert.doesNotMatch(d[1], /fixedsize/);
  }
  assert.match(fixed, new RegExp('name = "Description"[\\s\\S]*?maxHeight = ' + EVENT_C.vellum.size[1] + '\\s*\\n\\s*fixedsize = yes'));
  assert.doesNotMatch(fixed, /zin_event_text/);
  assert.match(trial, new RegExp('name = "zin_event_text"\\s*position = \\{ x = 0 y = 0 \\}\\s*size = \\{ width = ' + EVENT_C.vellum.size[0] + ' height = ' + EVENT_C.vellum.size[1] + ' \\}\\s*clipping = yes\\s*verticalScrollbar = "zin_kit_vertical_slider"[\\s\\S]*?name = "Description"'));
  assert.doesNotMatch(trial.slice(0, trial.indexOf('zin_event_text')), /verticalScrollbar/, 'one scrollbar, the container\'s');
  assert.ok(W.includes(EVENT_C.descriptionDirect?.on ? direct : EVENT_C.descriptionScroll?.on ? trial : EVENT_C.descriptionSlider?.on ? slider : fixed), 'the window wears the form the switches choose');
  assert.equal(EVENT_BOTTOM, PD && EVENT_C.descriptionSlider?.on ? PD.seatBottom + (PD.lines - PD.seatLines) * PD.line : EVENT_C.vellum.at[1] + EVENT_C.vellum.size[1]);
  // the picture lands in its recess from bottom_Window
  assert.deepEqual([EVENT_PICTURE_AT[0], EVENT_PICTURE_AT[1] + EVENT_BOTTOM], EVENT_C.picture.at);
  // the most options an event shows (EVENT_OPTIONS_MAX), each a slot of the grid, end above the frame's bottom rail (the body's bottom 24 px)
  const o = EVENT_C.options, last = o.at[1] + (EVENT_OPTIONS_MAX - 1) * o.slot[1] + o.height;
  assert.ok(o.at[1] >= EVENT_C.vellum.at[1] + EVENT_C.vellum.size[1], 'the options under the vellum');
  assert.ok(last <= ewh - 24, `option ${EVENT_OPTIONS_MAX} ends at ${last}, the rail at ${ewh - 24}`);
});

test('Dialogs: the save and load windows stand inside the frame\'s bead, the tabs over the list\'s corner, the quota on its own line, one rhythm', () => {
  const S = SAVE_LOAD, P = SAVE_LOAD_PLACES, BEAD = [40, 54], listX = (S.w - S.list.w) / 2;
  assert.ok(S.h <= 700 && listX >= BEAD[0] + 4 && S.title.y >= 0 && S.buttons.y + S.buttons.h <= S.h - BEAD[1], 'inside the bead and a 720 px screen');
  assert.ok(S.tabs.y >= BEAD[1] + 4, 'the tabs under the top bead');
  const save = saveLoadWindow('save'), load = saveLoadWindow('load');
  for (const w of [save, load]) {
    assert.match(w, new RegExp('name = "localgames_tab"\\s*position = \\{ x = ' + listX + ' '), 'the first tab flush with the list');
    assert.match(w, new RegExp('name = "remotegames_tab"\\s*position = \\{ x = ' + (listX + S.tabs.w + S.tabs.gap) + ' '));
    assert.match(w, new RegExp('name ="games"\\s*position = \\{ x = ' + listX + ' y = ' + S.quota.y + ' \\}'), 'games reaches up to the quota line');
  }
  assert.ok(S.quota.y >= S.tabs.y + S.tabs.h && S.quota.y + S.quota.h <= S.list.y, 'the quota between the tabs and the well');
  assert.deepEqual([P.labelY - P.listBottom.save, P.fieldY - (P.labelY + S.name.labelH), S.buttons.y - (P.fieldY + S.name.h)], S.rhythm, 'one rhythm');
  assert.equal(S.buttons.y - P.listBottom.load, S.rhythm[2]);
});

test('Dialogs: the message setting dialog keeps its rows and buttons clear of the frame\'s gilt bead, the frame and plate drawn at their sizes', () => {
  const M = MESSAGE_SETTING, inX = M.bead.side + M.pad, inTop = M.bead.end + M.pad, inBottom = M.h - M.bead.end - M.pad;
  const rowW = M.rows.check + M.rows.gap + M.rows.labelW, rowX = (M.w - rowW) / 2;
  assert.ok(rowX >= inX && rowX + rowW <= M.w - inX, 'the rows inside the bead');
  assert.ok(M.rows.y >= inTop, 'the first row under the bead');
  assert.equal(M.w / 2 - M.buttons.gap / 2 - M.buttons.w, inX, 'Cancel at the bead\'s inner side');
  assert.equal(M.buttons.y + M.buttons.h, inBottom, 'the buttons on the bead\'s inner bottom');
  assert.match(MESSAGE_SETTING_WINDOW, new RegExp(`quadTextureSprite ="GFX_econ_frame_${M.w}x${M.h}"`));
  assert.match(MESSAGE_SETTING_WINDOW, new RegExp(`spriteType = "GFX_econ_title_${M.title.w}x${M.title.h}"`));
  assert.equal((MESSAGE_SETTING_WINDOW.match(/checkboxType = \{/g) ?? []).length, 5);
  assert.doesNotMatch(MESSAGE_SETTING_WINDOW, /containerWindowType/, 'no container inside the old windowType');
});

// The padded form (event_window_c.json descriptionPad; modules/event_text_pad.mjs; the lead, 18 November 2026): every event text comes out
// at exactly the vellum's line count or more, measured in the reading face at the vellum's width, and gains no visible character.
test('the event descriptions padded: every text at the vellum\'s line count or more, nothing added but line breaks, news events left alone', async () => {
  const { padEventDescriptions, wrappedLines, eventDescriptionKeys } = await import('./modules/event_text_pad.mjs');
  const { loadFont } = await import('./lib/fontmetrics.mjs');
  const { readdirSync } = await import('node:fs');
  const { fileURLToPath } = await import('node:url');
  const P = EVENT_C.descriptionPad, R = fileURLToPath(new URL('../../', import.meta.url)).replace(/\\/g, '/');
  const font = await loadFont(EVENT_C.description.font, R);
  assert.equal(font.lineHeight, P.line, 'the reading face\'s line is the line the layout counts');
  assert.equal(P.lines, Math.floor(EVENT_C.vellum.size[1] / P.line), 'the count is what the vellum holds');
  // a fixture: one country event with a plain and a triggered description, one news event, their texts
  const files = new Map([
    ['events/t.txt', Buffer.from('country_event = { id = t.1 desc = t.1.d desc = { trigger = { always = yes } text = t.1.e } }\nnews_event = { id = t.2 desc = t.2.d }\n', 'latin1')],
    ['localisation/english/t_l_english.yml', Buffer.from('\ufeffl_english:\n t.1.d: "A short line."\n t.1.e:0 "One.\\nTwo."\n t.2.d: "News."\n', 'utf8')],
  ]);
  assert.deepEqual([...eventDescriptionKeys(files)].sort(), ['t.1.d', 't.1.e']);
  const r = padEventDescriptions({ files }, { font, width: EVENT_C.vellum.textWidth, lines: P.lines });
  assert.deepEqual([r.padded, r.full, r.unmeasured], [2, 0, []]);
  const out = files.get('localisation/english/t_l_english.yml').toString('utf8');
  assert.ok(out.startsWith('\ufeff'), 'the BOM kept');
  assert.ok(out.includes(` t.1.d: "A short line.${'\\n'.repeat(P.lines - 1)}"`), 'one line padded to the count');
  assert.ok(out.includes(` t.1.e:0 "One.\\nTwo.${'\\n'.repeat(P.lines - 2)}"`), 'two lines padded to the count');
  assert.ok(out.includes(' t.2.d: "News."'), 'the news text untouched');
  // the repository's events and English texts: after the pad, every description at the count or over it, the visible text unchanged
  const all = new Map();
  for (const d of ['events', 'localisation/english', 'localisation/replace']) for (const f of readdirSync(R + d)) all.set(`${d}/${f}`, readFileSync(R + d + '/' + f));
  const before = new Map(all), keys = eventDescriptionKeys(all);
  padEventDescriptions({ files: all }, { font, width: EVENT_C.vellum.textWidth, lines: P.lines });
  const LOC = /^\s*([A-Za-z0-9_.\-]+):\d*\s*"(.*)"/;
  let seen = 0;
  for (const [f, b] of all) {
    // the English texts (the other languages are the build's copies of the padded English, modules/language_copies.mjs)
    if (!/^localisation\/.*_l_english\.yml$/.test(f)) continue;
    const a = before.get(f).toString('utf8').split('\n'), c = b.toString('utf8').split('\n');
    assert.equal(a.length, c.length, `${f} keeps its lines`);
    for (let i = 0; i < c.length; i++) {
      const m = LOC.exec(c[i]);
      if (!m || !keys.has(m[1])) { assert.equal(c[i], a[i]); continue; }
      seen++;
      assert.ok(wrappedLines(m[2], font, EVENT_C.vellum.textWidth) >= P.lines, `${m[1]} reaches ${P.lines} lines`);
      assert.equal(m[2].replace(/(\\n)+$/, ''), LOC.exec(a[i])[2].replace(/(\\n)+$/, ''), `${m[1]} gains no visible character`);
    }
  }
  assert.ok(seen > 1000, `${seen} descriptions checked`);
});

// Interface audit of 21 November 2026, rank 23: the event window's minimise was a round iron coin cut from the old W5 sheet
// ui-controls-small, against K152 (no round frames). Every control button of ZIN's dialog windows names a kit piece or a dialogs.json
// sprite, never a cell of that sheet's round controls; the minimise is the kit's square plaque, in the close button's family.
test('Dialogs: window controls are square kit pieces, never the round coins of ui-controls-small (K152)', () => {
  const ROUND = new Set(['plus', 'plus_hover', 'plus_pressed', 'minus', 'minus_hover', 'minus_pressed', 'radio_off', 'radio_on', 'knob', 'slider_knob']);
  const piece = KIT.pieces.find(p => p.sprite === MINIMIZE_SPRITE);
  assert.ok(piece, `${MINIMIZE_SPRITE} is a kit piece`);
  assert.equal(piece.kind, 'button');
  assert.equal(piece.size[0], piece.size[1], 'the minimise is square');
  const roundSprites = new Set(spec.sprites.filter(s => s.sheet === 'ui-controls-small' && (s.cells ?? []).some(c => ROUND.has(c))).map(s => s.name));
  for (const [name, w] of Object.entries(ZIN_BLOCKS)) {
    for (const m of w.matchAll(/buttonType = \{[^}]*?(?:spriteType|quadTextureSprite) = "([^"]+)"/g)) assert.ok(!roundSprites.has(m[1]), `${name}: button sprite ${m[1]} is a round coin`);
    for (const m of w.matchAll(/name = "btn_minimize"[^}]*?spriteType = "([^"]+)"/g)) assert.equal(m[1], MINIMIZE_SPRITE, `${name}: the minimise is the kit plaque`);
  }
});

// The owner, answer 173 (23 November 2026): "the event ui is already good, just the buttons have to be centered a bit more". The option
// column shares the vellum's vertical axis, in the normal and the tall form.
// Owner answer 214 ("The Claimants": the options still not centred, the picture not fitting its frame): every edge a number, held here.
// Owner answer 219 ("you can move the buttons up, so there would be more room for more buttons"): the list starts at the kit's gap under the
// text plate, and at least five options stand above the frame's foot.
test('Dialogs: the event options stand on the right panel\'s axis (owner answer 214), directly under the text plate, five or more above the frame\'s foot (owner answer 219)', async () => {
  const [left, right, foot] = EVENT_C.options.panel, axis = (left + right) / 2, [sw] = EVENT_C.options.slot, pitch = EVENT_C.options.slot[1], tab = EVENT_C.options.height;
  const raw = JSON.parse(readFileSync(new URL('./data/ui/event_window_c.json', import.meta.url), 'utf8')), { gap, max } = raw.options;
  assert.ok(max >= 5 && max === EVENT_OPTIONS_MAX, `${max} options at most`);
  for (const [form, at, plate] of [['short', raw.options.at, raw.vellumGround], ['tall', raw.tall.options, { at: raw.vellumGround.at, size: raw.tall.vellumGround }]]) {
    assert.ok(Math.abs(at[0] + sw / 2 - axis) <= 2, `${form}: the options' centre ${at[0] + sw / 2} on the panel's axis ${axis}`);
    const top = at[1], under = top - (plate.at[1] + plate.size[1]), bottom = top + (max - 1) * pitch + tab;
    assert.equal(under, gap, `${form}: the list starts ${under} px under the text plate, the kit's gap is ${gap}`);
    assert.ok(bottom <= foot, `${form}: option ${max} ends at ${bottom}, the frame's foot at ${foot}`);
    // the tablets' walnut rims meet: neighbours overlap no more than the rim's taper (rows of the tablet narrower than its width, 4 px)
    assert.ok(pitch <= tab && tab - pitch <= 4, `${form}: a ${pitch} px pitch for a ${tab} px tablet`);
  }
  // the news window: the grid centred in its own bottom window; the leader window: in its own
  const { dialogOverrides } = await import('./modules/ui_dialogs.mjs');
  const ev = dialogOverrides().get('interface/eventwindow.gui');
  for (const win of ['EventWindow_News', 'EventWindow_leader']) {
    const own = ev.slice(ev.indexOf(`name = "${win}"`)), bw = own.slice(own.indexOf('name = "bottom_Window"'));
    const width = Number(/size = \{ width = (\d+)/.exec(bw)[1]), gx = Number(/name = "options_grid"\s*position = \{ x = (-?\d+)/.exec(bw)[1]);
    assert.equal(gx * 2 + sw, width, `${win}: the options grid centred in its bottom window`);
  }
});

// Owner answer 219 ("is the event text scrollable?"): every event window's text scrolls when it is longer than its box, on the kit's text
// slider, and the slider stands inside the text's plate.
test('Dialogs: every event window\'s Description scrolls on the kit\'s text slider, a plain scrollbarType, standing inside its reading plate (owner answer 219)', { skip: !game && 'no installed game' }, async () => {
  const { dialogOverrides, EVENT_TEXT } = await import('./modules/ui_dialogs.mjs');
  const { kitGui, TEXT_SCROLLBAR, TEXT_SLIDER_W } = await import('./modules/ui_kit.mjs');
  const { scrollbarKinds } = await import('./lib/gui_lint.mjs');
  // the slider is a plain scrollbarType of the kit's file (a text box takes no extendedScrollbarType: L13)
  const kinds = scrollbarKinds(undefined, kitGui());
  assert.ok(kinds.plain.has(TEXT_SCROLLBAR) && !kinds.extended.has(TEXT_SCROLLBAR), `${TEXT_SCROLLBAR} is a plain scrollbarType`);
  const ev = dialogOverrides().get('interface/eventwindow.gui'), wins = topWindows(ev).filter(w => /^EventWindow/.test(w.name));
  assert.deepEqual(wins.map(w => w.name).sort(), ['EventWindow', 'EventWindow_News', 'EventWindow_Operative', 'EventWindow_leader']);
  for (const w of wins) {
    const d = /name = "Description"([^]*?)\n\t+\}/.exec(ev.slice(w.start, w.end));
    assert.ok(d, `${w.name}: a Description`);
    assert.match(d[1], new RegExp(`scrollbartype = "${TEXT_SCROLLBAR}"`), `${w.name}: the Description scrolls on the kit's text slider`);
    assert.doesNotMatch(d[1], /fixedsize/, `${w.name}: a fixed-size text box cuts its text instead of scrolling`);
  }
  // the slider at the text box's right edge, inside the plate: the event window's parchment field, the leader and news windows' reading plates
  const field = EVENT_C.vellum.field, te = EVENT_C.vellum.at[0] + EVENT_C.vellum.textWidth;
  assert.ok(EVENT_C.vellum.at[0] > field[0] && te + TEXT_SLIDER_W <= field[1], `EventWindow: text and slider ${EVENT_C.vellum.at[0]} to ${te + TEXT_SLIDER_W} inside the parchment ${field}`);
  for (const [win, t] of Object.entries(EVENT_TEXT)) {
    const [px, py, pw, ph] = t.plate, x0 = t.at[0], x1 = t.at[0] + t.size[0] + TEXT_SLIDER_W, y1 = t.at[1] + t.size[1];
    assert.ok(x0 >= t.pad && x1 <= pw - t.pad, `${win}: text and slider ${x0} to ${x1} inside the plate's ${pw} less ${t.pad}`);
    assert.ok(y1 <= ph - t.pad, `${win}: the text box ends at ${y1}, inside the plate's ${ph} less ${t.pad}`);
    // the box is no taller than the plate leaves it, so a longer text scrolls rather than running off the plate
    const own = ev.slice(ev.indexOf(`name = "EventWindow_${win === 'news' ? 'News' : 'leader'}"`));
    assert.match(own, new RegExp(`name = "Description"[^]*?maxWidth = ${t.size[0]}\\s+maxHeight = ${t.size[1]}\\s`), `${win}: the box at its plate's room`);
    assert.ok(px >= 0 && py >= 0);
  }
});

test('Dialogs: the event picture fills its frame\'s opening: the gilt bead meets the picture on every side, no dark strip (owner answer 214)', async () => {
  const { buildEventWindow, fitOpening, DATA } = await import('./modules/ui_event_window.mjs');
  const files = new Map();
  await buildEventWindow({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, t) });
  const { decodeRgba } = await import('./lib/image_codec.mjs');
  const body = await decodeRgba(files.get('gfx/interface/zin/event/window_c.dds'), 'dds');
  const [w] = DATA.window.size, [x0, y0] = DATA.picture.at, [pw, ph] = DATA.picture.size;
  const luma = (px, x, y) => { const i = (y * w + x) * 4; return (px[i] + px[i + 1] + px[i + 2]) / 3; };
  // the one-pixel ring round the picture's box is the bead (gilt), never the recess's dark
  const ring = px => [...Array.from({ length: 20 }, (_, k) => [x0 - 1, y0 + 10 + k * 16]), ...Array.from({ length: 20 }, (_, k) => [x0 + pw, y0 + 10 + k * 16]), ...Array.from({ length: 20 }, (_, k) => [x0 + 10 + k * 20, y0 - 1]), ...Array.from({ length: 20 }, (_, k) => [x0 + 10 + k * 20, y0 + ph])].filter(([x, y]) => y < y0 + ph + 1).map(([x, y]) => luma(px, x, y));
  const dark = ring(body.data).filter(v => v < 40).length;
  assert.equal(dark, 0, `${dark} dark pixels on the ring round the picture`);
  // the picture keeps its size (unscaled), and without the fit the recess's dark strip is there (the check sees it)
  assert.deepEqual([pw, ph], [420, 352]);
  const sharp = (await import('sharp')).default, raw = readFileSync(new URL(`../../art/source/${DATA.sheets.body}`, import.meta.url));
  const { data: plain } = await sharp(raw).resize(DATA.window.size[0], DATA.window.size[1], { kernel: 'lanczos3' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.ok(ring(plain).filter(v => v < 40).length > 10, 'the unfitted body shows the dark strip');
  assert.ok(typeof fitOpening === 'function');
});

// The Gathering Dark's history was the one window outside the kit (slate ground, red title band; the lead, 23 November 2026: into the kit, the warning kept as a red title).
// Owner answer 199 ("small misalignments, the four top buttons don't look good"): every edge is a number, held here; the lead's follow-up: each head's words centred in its own tab,
// each column's content centred under the same axis, the slider beside the last tab and inside the well's rim.
const tensionBlocks = async () => {
  const m = await import('./modules/ui_dialogs.mjs');
  const el = (text, name) => { const at = text.search(new RegExp(`name = "${name}"`)); assert.ok(at >= 0, `${name} exists`); const next = text.slice(at + 10).search(/\n\t{2,3}(buttonType|instantTextboxType|iconType|containerWindowType|gridBoxType)\b/); return text.slice(at, next < 0 ? undefined : at + 10 + next); };
  const num = (s, re) => { const mm = re.exec(s); assert.ok(mm, `${re} in ${s.slice(0, 60)}`); return mm.slice(1).map(Number); };
  const pos = s => num(s, /position = \{ ?x ?= ?(-?\d+) y ?= ?(-?\d+) ?\}/);
  const size = s => num(s, /size = \{ (?:x|width) = (\d+) (?:y|height) = (\d+) \}/);
  const width = s => num(s, /maxWidth = (\d+)/)[0];
  return { ...m, el, pos, size, width };
};
const SLIDER = { w: 18, inset: 5 };   // zin_kit_vertical_slider: 18 px wide, 5 px inside its container's right edge (interface/zin_kit.gui)

test('the Gathering Dark history is in the thin kit frame with its title in the danger red on the kit plate', async () => {
  assert.match(TENSION_POPUP, /name = "Background"\n\t+quadTextureSprite = "GFX_zin_kit_frame_thin"/);
  assert.match(TENSION_POPUP, /name = "zin_tension_title_bg"\n\t+quadTextureSprite = "GFX_zin_kit_title"/);
  assert.match(TENSION_POPUP, /name = "window_name"[\s\S]*?font = "hoi_24header"\n\t+text = THREAT_WINDOW_NAME\n\t+text_color_code = "R"/);
  assert.doesNotMatch(TENSION_POPUP, /GFX_zin_tension_|GFX_button_123x34|right_vertical_slider|GFX_sort_button/);
  assert.match(TENSION_POPUP, /name = "zin_tension_well_bg"\n\t+quadTextureSprite = "GFX_zin_kit_well"/);
  assert.match(TENSION_POPUP, /verticalScrollbar = "zin_kit_vertical_slider"/);
});

test('the Gathering Dark history: the four heads are kit tabs that tile the well less the slider zone, seated on its top edge, with their words centred in them', async () => {
  const { TENSION, TENSION_COLS, TENSION_AXES, el, pos, size, width } = await tensionBlocks();
  const names = ['sort_date_button', 'sort_country_button', 'sort_value_button', 'show_wars_button'];
  assert.equal(TENSION.cols.reduce((a, b) => a + b, 0), TENSION.list.w - TENSION.sb, 'the columns sum to the well\'s width less the slider zone');
  let edge = TENSION.list.x;
  names.forEach((n, i) => {
    const b = el(TENSION_POPUP, n), [x, y] = pos(b), [w, h] = size(b);
    assert.match(b, /quadTextureSprite = "GFX_zin_kit_tab"/, `${n} is a kit tab`);
    assert.doesNotMatch(b, /\n\t+(text|buttonText) =/, `${n} carries no words of its own (they are a text over the tab)`);
    assert.equal(x, edge, `${n} starts where the one before ends`); edge = x + w;
    assert.deepEqual([x, w], [TENSION_COLS[i].x, TENSION_COLS[i].w], `${n} spans its column exactly`);
    assert.equal(y + h, TENSION.list.y, `${n} stands on the well's top edge`);
  });
  assert.equal(edge, TENSION.list.x + TENSION.list.w - TENSION.sb, 'the heads together end where the slider zone begins');
  // each head's words: centred in their own tab (and so on the column's axis), inside it, in a box that holds the longest of ZIN's words with slack
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const f = await faceFont('hoi_16mbs');
  const keys = ['DATE_NAME', 'country', 'WORLD_TENSION_NAME', 'WORLD_TENSION_WARS'], zinWords = ['Date', 'Realm', 'Gathering Dark', 'Wars Waged'];
  names.forEach((n, i) => {
    const l = el(TENSION_POPUP, `${n}_label`), [lx] = pos(l), w = width(l);
    assert.match(l, new RegExp(`text = ${keys[i]}\\n`), `${n}'s words are ${keys[i]}`);
    assert.match(l, /format = centre/);
    assert.equal(lx + w / 2, TENSION_COLS[i].x + TENSION_COLS[i].w / 2, `${n}'s words are centred in their tab`);
    assert.equal(TENSION_AXES[i], TENSION_COLS[i].x + TENSION_COLS[i].w / 2);
    assert.ok(lx >= TENSION_COLS[i].x && lx + w <= TENSION_COLS[i].x + TENSION_COLS[i].w, `${n}'s words stand inside their tab`);
    assert.ok(f.width(zinWords[i]) + 24 <= TENSION_COLS[i].w, `"${zinWords[i]}" (${f.width(zinWords[i])} px) clears the slanted corners of a ${TENSION_COLS[i].w} px tab`);
    assert.ok(f.width(zinWords[i]) + 2 <= w, `"${zinWords[i]}" keeps 2 px of slack in its box`);
  });
});

test('the Gathering Dark history: each column\'s content is centred under its head\'s axis, the realm column\'s flag and name as one unit', async () => {
  const { TENSION, TENSION_COLS, TENSION_AXES, TENSION_ENTRY, TENSION_SCROLL, TENSION_ROW_W, el, pos, size, width } = await tensionBlocks();
  const e0 = TENSION_SCROLL.x;                               // a row begins at the scrolling container's left edge (the grid at its origin)
  const box = n => { const b = el(TENSION_ENTRY, n), [x] = pos(b), w = width(b); assert.match(b, /format = centre/, `${n} is centred`); return { x0: e0 + x, x1: e0 + x + w, c: e0 + x + w / 2 }; };
  const d = box('date'), nm = box('country_name'), v = box('value'), r = box('reason');
  assert.equal(d.c, TENSION_AXES[0], 'the dates are centred under their head');
  assert.equal(v.c, TENSION_AXES[2], 'the tension values are centred under their head');
  assert.equal(r.c, TENSION_AXES[3], 'the reasons are centred under their head');
  // the realm column: frame, gap and name box are one unit, centred on the head's axis, inside the column
  const frameX = e0 + pos(el(TENSION_ENTRY, 'country_flag_frame'))[0], flagX = e0 + pos(el(TENSION_ENTRY, 'country_flag'))[0];
  assert.equal(nm.x0 - (frameX + TENSION.flag.frame), TENSION.flag.gap, 'the name follows the frame by the gap');
  assert.equal((frameX + nm.x1) / 2, TENSION_AXES[1], 'the flag and the name, as one unit, are centred under the realm head');
  assert.equal(flagX - frameX, 5, 'the flag sits in its frame as in the base game');
  [d, { x0: frameX, x1: nm.x1 }, v, r].forEach((b, i) => assert.ok(b.x0 >= TENSION_COLS[i].x && b.x1 <= TENSION_COLS[i].x + TENSION_COLS[i].w, `column ${i}: the content stays inside its column`));
  // the tracking icon stands inside the value column, left of the value's box
  const icon = e0 + pos(el(TENSION_ENTRY, 'tracking_icon'))[0];
  assert.ok(icon >= TENSION_COLS[2].x && icon + 22 <= v.x0, 'the tracking icon stands in the value column, left of the value');
  // the row ends where the last head ends, so the slider stands beside it
  const [ew] = size(el(TENSION_ENTRY, 'world_tension_entry'));
  assert.equal(ew, TENSION_ROW_W); assert.equal(e0 + ew, TENSION.list.x + TENSION.list.w - TENSION.sb, 'the row ends where the last head ends');
});

test('the Gathering Dark history: the well is a plate of its own, the scrolling container and its slider stand inside the rim and beside the last head', async () => {
  const { TENSION, TENSION_SCROLL, el, pos, size } = await tensionBlocks();
  const well = el(TENSION_POPUP, 'zin_tension_well'), [wx, wy] = pos(well), [ww, wh] = size(well);
  assert.deepEqual([wx, wy, ww, wh], [TENSION.list.x, TENSION.list.y, TENSION.list.w, TENSION.list.h]);
  const sc = el(TENSION_POPUP, 'tension_entries_wnd'), [sx, sy] = pos(sc), [sw, sh] = size(sc);
  assert.deepEqual([sx, sy, sw, sh], [TENSION_SCROLL.x, TENSION_SCROLL.y, TENSION_SCROLL.w, TENSION_SCROLL.h]);
  assert.doesNotMatch(sc, /background/, 'the container draws no ground of its own');
  // the same inset on all four sides: the container, and so the slider, stands inside the well's rim
  assert.deepEqual([sx - wx, sy - wy, wx + ww - (sx + sw), wy + wh - (sy + sh)], [TENSION.pad, TENSION.pad, TENSION.pad, TENSION.pad], 'one inset on every side');
  const plateLeft = sx + sw - SLIDER.inset - SLIDER.w, plateRight = sx + sw - SLIDER.inset;
  assert.ok(plateRight <= wx + ww - TENSION.pad, 'the slider plate stands inside the well\'s rim');
  assert.ok(plateLeft >= TENSION.list.x + TENSION.list.w - TENSION.sb, 'the slider plate stands beside the last head, not under it');
  assert.match(sc, new RegExp(`margin = \\{ top = 8 left = 0 bottom = 8 right = ${sx + sw - (TENSION.list.x + TENSION.list.w - TENSION.sb)} \\}`), 'the rows keep clear of the slider');
});

test('the Gathering Dark history: the title plate, its words and Close stand on the frame\'s axis, with equal side margins and the foot margin clearing the frame\'s band, on the 4 px grid', async () => {
  const { TENSION, el, pos, size } = await tensionBlocks();
  const BEAD = 30; // the thin frame's content inset (kit.md)
  const [lx, , lw] = [...pos(el(TENSION_POPUP, 'zin_tension_well')), ...size(el(TENSION_POPUP, 'zin_tension_well'))];
  assert.equal(lx, TENSION.w - (lx + lw), 'equal side margins'); assert.equal(lx, TENSION.margin); assert.ok(lx >= BEAD);
  const [tx] = pos(el(TENSION_POPUP, 'zin_tension_title')), [tw] = size(el(TENSION_POPUP, 'zin_tension_title'));
  assert.equal(tx * 2 + tw, TENSION.w, 'the title plate is centred');
  const wn = el(TENSION_POPUP, 'window_name'), [wx] = pos(wn), ww = Number(/maxWidth = (\d+)/.exec(wn)[1]);
  assert.equal(wx * 2 + ww, TENSION.w, 'the title words are centred'); assert.equal(wx, tx);
  const c = el(TENSION_POPUP, 'close_button'), [cx, cy] = pos(c), [cw, ch] = size(c);
  assert.equal(cx * 2 + cw, TENSION.w, 'Close is centred');
  // the thin frame's bands (measured on the render at 3x): 24 px at the sides, 32 at the foot; the content keeps 8 px of air from each
  const BAND = { side: 24, foot: 32 }, AIR = 8;
  assert.equal(TENSION.h - (cy + ch), TENSION.foot, 'Close ends one foot margin above the frame\'s foot');
  assert.equal(TENSION.foot, BAND.foot + AIR, 'the foot margin clears the foot band by the same air as the sides');
  assert.equal(TENSION.margin, BAND.side + AIR, 'the side margin clears the side band by the same air');
  assert.ok(cy > TENSION.list.y + TENSION.list.h, 'Close stands under the well');
  for (const n of ['zin_tension_well', 'tension_entries_wnd', 'zin_tension_title', 'close_button']) { const b = el(TENSION_POPUP, n); for (const v of [...pos(b), ...(/size = /.test(b) ? size(b) : [])]) assert.equal(v % 4, 0, `${n}: ${v} is on the 4 px grid`); }
});
