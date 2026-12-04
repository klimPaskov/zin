// Tests of lib/gui_lint.mjs, the layout lint of the interface lanes (K181): one small window per rule, built to break it once.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lintGui, expectLayout } from './lib/gui_lint.mjs';

// sprites: a 20 x 20 icon, a 40 x 20 button, a nine-slice plate
const sprites = new Map([['GFX_i', { kind: 'sprite', w: 20, h: 20, frames: 1 }], ['GFX_b', { kind: 'sprite', w: 40, h: 20, frames: 1 }], ['GFX_plate', { kind: 'cornered', w: null, h: null, frames: 1 }]]);
const win = (body, size = '{ width = 300 height = 100 }') => `guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "w"\n\t\tposition = { x = 0 y = 0 }\n\t\tsize = ${size}\n${body}\n\t}\n}\n`;
const icon = (n, x, y, s = 'GFX_i') => `\t\ticonType = { name = "${n}" spriteType = "${s}" position = { x = ${x} y = ${y} } }`;
const button = (n, x, y) => `\t\tbuttonType = { name = "${n}" spriteType = "GFX_b" position = { x = ${x} y = ${y} } }`;
const text = (n, x, y, w, extra = '') => `\t\tinstantTextBoxType = { name = "${n}" position = { x = ${x} y = ${y} } font = "hoi_18mbs" text = "${n.toUpperCase()}" maxWidth = ${w} maxHeight = 20 ${extra} }`;
const rules = async (body, opts = {}) => (await lintGui(win(body, opts.size), { sprites, keys: false, ...opts })).map(f => `${f.rule} ${f.element}`);

test('L1: a sibling of a row off its baseline', async () => {
  assert.deepEqual(await rules([icon('a', 10, 10), icon('b', 40, 10), icon('c', 70, 12)].join('\n')), ['L1 c']);
  assert.deepEqual(await rules([icon('a', 10, 10), icon('b', 40, 10), icon('c', 70, 10)].join('\n')), []);
});

test('L2: buttons of one row of different heights; L3: one unequal gap in a row of one size, a group break left alone', async () => {
  assert.deepEqual(await rules([button('a', 10, 10), `\t\tbuttonType = { name = "b" quadTextureSprite = "GFX_plate" position = { x = 60 y = 10 } size = { width = 40 height = 24 } }`].join('\n')), ['L2 b']);
  assert.deepEqual(await rules([icon('a', 0, 10), icon('b', 28, 10), icon('c', 56, 10), icon('d', 86, 10)].join('\n')), ['L3 d']);
  assert.deepEqual(await rules([icon('a', 0, 10), icon('b', 28, 10), icon('c', 56, 10), icon('d', 100, 10)].join('\n')), [], 'a gap of twice the common one is a group break');
});

test('L4: stacked labels whose left edges differ by a few pixels', async () => {
  assert.deepEqual(await rules([text('a', 10, 10, 80), text('b', 12, 40, 80)].join('\n')), ['L4 b']);
  assert.deepEqual(await rules([text('a', 10, 10, 80), text('b', 10, 40, 80)].join('\n')), []);
});

test('L5: text over a sibling picture or text, not over its own plate; alternates on one place are not overlaps', async () => {
  assert.deepEqual(await rules([icon('bar', 50, 10), text('label', 10, 10, 80)].join('\n')), ['L5 label']);
  assert.deepEqual(await rules([`\t\tbuttonType = { name = "plate" quadTextureSprite = "GFX_plate" position = { x = 0 y = 0 } size = { width = 120 height = 30 } }`, text('label', 10, 5, 80)].join('\n')), []);
  assert.deepEqual(await rules([icon('one', 10, 10), icon('two', 10, 10), text('t1', 40, 10, 50), text('t2', 40, 10, 50)].join('\n')), []);
});

test('L6: an element leaving its sized parent; parked elements are left alone', async () => {
  assert.deepEqual(await rules(icon('a', 290, 10)), ['L6 a']);
  assert.deepEqual(await rules(icon('parked', -9000, -9000)), []);
  assert.deepEqual((await lintGui(win(icon('a', 290, 10)).replace('size = {', 'clipping = no size = {'), { sprites, keys: false })).length, 0, 'a parent that does not clip');
});

test('L7: a text box narrower than its longest real string in its face; L8: a plain picture sized against its texture', async () => {
  const strings = new Map([['LONG', 'A rather long label for a narrow box']]);
  assert.deepEqual(await rules(text('long', 10, 10, 60), { strings }), ['L7 long']);
  assert.deepEqual(await rules(text('long', 10, 10, 280), { strings }), []);
  assert.deepEqual(await rules(text('fig', 10, 10, 20), { samples: { fig: ['999.99K'] } }), ['L7 fig']);
  assert.deepEqual(await rules(`\t\ticonType = { name = "pic" spriteType = "GFX_i" position = { x = 10 y = 10 } size = { width = 24 height = 20 } }`), ['L8 pic']);
});

test('the helper fails on a finding, on a waiver without a reason and on a stale waiver, and passes a reasoned one', async () => {
  const bad = win([icon('a', 10, 10), icon('b', 40, 12)].join('\n'));
  await assert.rejects(expectLayout(bad, { sprites, keys: false }), /L1 .*b sits 2 px off/);
  await assert.rejects(expectLayout(bad, { sprites, keys: false, waive: [{ rule: 'L1', element: 'b' }] }), /gives no reason/);
  await assert.rejects(expectLayout(win(icon('a', 10, 10)), { sprites, keys: false, waive: [{ rule: 'L1', element: 'a', reason: 'x' }] }), /stale waivers/);
  await expectLayout(bad, { sprites, keys: false, waive: [{ rule: 'L1', element: 'b', reason: 'a test' }] });
});

test('L9: a key the base game never writes in that block is reported, as the engine rejects it at load (build 12)', async () => {
  const l9 = async text => (await lintGui(text, { sprites, file: 't.gui' })).filter(f => f.rule === 'L9').map(f => f.message.split(' (')[0]);
  // size on an iconType, alwaystransparent on a containerWindowType: the error log of build 12
  assert.deepEqual(await l9(win(`		iconType = { name = "a" spriteType = "GFX_i" position = { x = 0 y = 0 } size = { width = 20 height = 20 } }`)), ['size in iconType']);
  assert.deepEqual(await l9(win('').replace('size = {', 'alwaystransparent = yes size = {')), ['alwaystransparent in containerWindowType']);
  // a scrollbar body under the wrong type: the base game's extendedScrollbarType keys under a plain scrollbarType
  const sb = t => `guiTypes = {
	${t} = {
		name = "s"
		size = { width = 18 height = 18 }
		orientation = upper_right
		background = { name = "Background" quadTextureSprite = "GFX_b" }
	}
}
`;
  const wrong = await l9(sb('scrollbarType'));
  assert.ok(wrong.includes('orientation in scrollbarType') && wrong.includes('background in scrollbarType'), wrong.join('; '));
  assert.deepEqual(await l9(sb('extendedScrollbarType')), []);
  // what the base game writes passes: a size in a container's background, a position in a button
  assert.deepEqual(await l9(win(`		background = { name = "bg" quadTextureSprite = "GFX_plate" size = { x = 10 y = 10 } }
${button('b', 0, 0)}`)), []);
});

test('the lint reads what the lanes write: @constants, sizes from the parent, centred positions, sized nine-slices, subfolder keys', async () => {
  // @constants of the file stand for their values (economy lane: Craft's buttons read x as 0 and fell on the priority arrows)
  assert.deepEqual(await rules(`\t\t@cx = 40\n${icon('a', 10, 10)}\n${icon('b', '@cx', 10)}\n${icon('c', 70, 10)}`), []);
  assert.deepEqual(await rules(`\t\t@cx = 40\n${icon('a', 10, 10)}\n${icon('b', '@cx', 10)}\n${icon('c', 72, 10)}`), ['L3 c']);
  // a negative size is the parent's less that much, a percentage a share of it: the children inside are not outside
  const inner = s => `\t\tcontainerWindowType = { name = "c" position = { x = 0 y = 0 } size = ${s}\n${icon('a', 270, 10)}\n\t\t}`;
  assert.deepEqual(await rules(inner('{ width = -10 height = -10 }')), []);
  assert.deepEqual(await rules(inner('{ width = 100%% height = 100%% }')), []);
  assert.deepEqual(await rules(inner('{ width = -20 height = -10 }')), ['L6 a']);
  // the engine counts a negative or 100% size from the element's own place (kit.md, Engine facts): a list at y 30 of the window's 100 px
  // with -10 ends 10 px over the foot (60 tall), so a child at y 50 of it is inside and one at y 65 is cut; read as the parent's less
  // that much (90 tall) the second would pass, and vanilla's own lists (-40, -50) would read as running past their windows
  const low = (s, y) => `		containerWindowType = { name = "c" position = { x = 0 y = 30 } size = ${s}
${icon('a', 10, y)}
		}`;
  assert.deepEqual(await rules(low('{ width = 100 height = -10 }', 40)), []);
  assert.deepEqual(await rules(low('{ width = 100 height = -10 }', 45)), ['L6 a']);
  assert.deepEqual(await rules(low('{ width = 100 height = 100%% }', 45)), [], '100% fills from its place to the foot: 70 tall');
  assert.deepEqual(await rules(low('{ width = 100 height = 100%% }', 55)), ['L6 a']);
  // centerPosition = yes centres the picture on its position
  assert.deepEqual(await rules(`\t\ticonType = { name = "a" spriteType = "GFX_i" position = { x = 290 y = 50 } centerPosition = yes }`), []);
  assert.deepEqual(await rules(`\t\ticonType = { name = "a" spriteType = "GFX_i" position = { x = 290 y = 50 } }`), ['L6 a']);
  // a nine-slice with a size of its own draws at that size on an icon without one, and is laid out
  const sized = new Map([...sprites, ['GFX_sized', { kind: 'cornered', w: 60, h: 20, frames: 1, fixedSize: true }]]);
  assert.deepEqual((await lintGui(win(icon('a', 260, 10, 'GFX_sized')), { sprites: sized, keys: false })).map(f => `${f.rule} ${f.element}`), ['L6 a']);
  // the base game's keys are read from its subfolders too (factions/countryfactionview.gui writes context_aware_tooltip on buttons)
  const l9 = (await lintGui(win(`\t\tbuttonType = { name = "b" spriteType = "GFX_b" position = { x = 0 y = 0 } context_aware_tooltip = yes }`), { sprites, file: 't.gui' })).filter(f => f.rule === 'L9');
  assert.deepEqual(l9, []);
});

test('L10 and L11: the title row of a window in the kit frame (data/ui/kit.json titleRow)', async () => {
  const kitSprites = new Map([...sprites, ['GFX_zin_kit_frame', { kind: 'cornered', w: null, h: null, frames: 1 }], ['GFX_zin_kit_title', { kind: 'cornered', w: null, h: null, frames: 1 }], ['GFX_zin_kit_close', { kind: 'sprite', w: 32, h: 32, frames: 2 }]]);
  const framed = body => `guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "w"\n\t\tposition = { x = 0 y = 0 }\n\t\tsize = { width = 400 height = 300 }\n\t\tbackground = { name = "Background" quadTextureSprite = "GFX_zin_kit_frame" }\n${body}\n\t}\n}\n`;
  const find = async body => (await lintGui(framed(body), { sprites: kitSprites, keys: false })).filter(f => f.rule === 'L10' || f.rule === 'L11').map(f => `${f.rule} ${f.element}`);
  const title = (x, w, fmt = 'left') => `\t\tinstantTextBoxType = { name = "title" position = { x = ${x} y = 16 } font = "hoi_24header" text = "T" maxWidth = ${w} maxHeight = 24 format = ${fmt} }`;
  const plate = (x, w) => `\t\ticonType = { name = "plate" quadTextureSprite = "GFX_zin_kit_title" position = { x = ${x} y = 12 } }\n\t\tbuttonType = { name = "plate_ground" quadTextureSprite = "GFX_zin_kit_title" position = { x = ${x} y = 12 } size = { width = ${w} height = 40 } }`;
  const close = x => `\t\tbuttonType = { name = "close" quadTextureSprite = "GFX_zin_kit_close" position = { x = ${x} y = 16 } }`;
  // a left title under the corner, and one past it
  assert.deepEqual(await find(title(20, 200)), ['L10 title']);
  assert.deepEqual(await find(title(56, 200)), []);
  // a centred title in a box centred on the window is centred in the window
  assert.deepEqual(await find(title(0, 400, 'centre')), []);
  // the plate and the close button: a 10 px dash of rule is a fault; meeting, or a long run, is not
  assert.deepEqual(await find(`${plate(56, 250)}\n${close(316)}`), ['L11 plate_ground']);
  assert.deepEqual(await find(`${plate(56, 250)}\n${close(306)}`), []);
  assert.deepEqual(await find(`${plate(56, 220)}\n${close(312)}`), []);
});

test('L12: a nine-slice with frames on a button or as a container background, from any lane; a single-frame one passes (build 13)', async () => {
  const framed = new Map([...sprites, ['GFX_tabs', { kind: 'cornered', w: null, h: null, frames: 2 }], ['GFX_strip', { kind: 'sprite', w: 40, h: 20, frames: 2 }]]);
  const r = async body => (await lintGui(win(body), { sprites: framed, keys: false })).filter(f => f.rule === 'L12').map(f => f.element);
  assert.deepEqual(await r(`\t\tbuttonType = { name = "tab" quadTextureSprite = "GFX_tabs" position = { x = 10 y = 10 } size = { x = 80 y = 24 } }`), ['tab']);
  assert.deepEqual(await r(`\t\tcontainerWindowType = { name = "box" position = { x = 10 y = 40 } size = { width = 80 height = 40 } background = { name = "bg" quadTextureSprite = "GFX_tabs" } }`), ['box']);
  assert.deepEqual(await r(`\t\tbuttonType = { name = "plain" quadTextureSprite = "GFX_plate" position = { x = 10 y = 10 } size = { x = 80 y = 24 } }\n\t\tbuttonType = { name = "engine_tab" spriteType = "GFX_strip" position = { x = 100 y = 10 } }`), []);
});

test('L13: a text box whose scrollbartype is an extendedScrollbarType or no scrollbar type (the twentieth build crashed at load on the kit slider there)', async () => {
  const r = async body => (await lintGui(win(body), { sprites, keys: false })).filter(f => f.rule === 'L13').map(f => f.element);
  const box = sbt => `\t\tinstantTextBoxType = { name = "desc" position = { x = 10 y = 10 } font = "hoi_18mbs" text = "x" maxWidth = 200 maxHeight = 80 scrollbartype = "${sbt}" }`;
  assert.deepEqual(await r(box('zin_kit_vertical_slider')), ['desc'], 'the kit slider is an extendedScrollbarType');
  assert.deepEqual(await r(box('no_such_slider')), ['desc'], 'a name no scrollbar type has');
  assert.deepEqual(await r(box('standardtext_slider')), [], 'the base game text slider');
});

test('L15: an orientation or format word the engine does not read (the twenty-first build: a quoted lower-case word)', async () => {
  const r = async body => (await lintGui(win(body), { sprites, keys: false })).filter(f => f.rule === 'L15');
  const box = (k, v) => `\t\tinstantTextBoxType = {\n\t\t\tname = "t"\n\t\t\tposition = { x = 10 y = 10 }\n\t\t\tfont = "hoi_18mbs"\n\t\t\ttext = "x"\n\t\t\tmaxWidth = 100\n\t\t\t${k} = ${v}\n\t\t}`;
  assert.equal((await r(box('format', '"left"'))).length, 1, 'quoted lower case');
  assert.equal((await r(box('orientation', '"upper_left"'))).length, 0, 'a child\'s quoted lower case: the base game loads it');
  const top = async o => (await lintGui(`guiTypes = {\n\tcontainerWindowType = {\n\t\tname = "w"\n\t\tposition = { x = 0 y = 0 }\n\t\tsize = { width = 300 height = 100 }\n\t\torientation = ${o}\n\t}\n}\n`, { sprites, keys: false })).filter(f => f.rule === 'L15').length;
  assert.equal(await top('"upper_left"'), 1, 'a top-level window\'s quoted lower case (the designer, build 21)');
  assert.equal(await top('upper_left'), 0, 'the bare word');
  assert.equal((await r(box('format', 'sideways'))).length, 1, 'no such word');
  assert.equal((await r(box('format', 'left'))).length, 0, 'the bare word');
  assert.equal((await r(box('format', '"LEFT"'))).length, 0, 'the quoted word in upper case');
  assert.equal((await r(box('Orientation', '"UPPER_LEFT"'))).length, 0, 'the base game\'s usual form');
});

test('L14: a title plate whose centre is not its window\'s centre (the commander window, 17 November 2026)', async () => {
  const plated = new Map([...sprites, ['GFX_zin_kit_title', { kind: 'cornered', w: null, h: null, frames: 1 }]]);
  const r = async x => (await lintGui(win(`\t\tcontainerWindowType = { name = "plate" position = { x = ${x} y = 12 } size = { width = 200 height = 40 } background = { name = "plate_bg" quadTextureSprite = "GFX_zin_kit_title" } }`), { sprites: plated, keys: false })).filter(f => f.rule === 'L14').map(f => f.element);
  assert.deepEqual(await r(40), ['plate'], 'a plate 10 px left of the centre of a 300 px window');
  assert.deepEqual(await r(50), [], 'a plate centred');
});

// The two measuring faults the ×1.2 sweep found (docs/plans/ui_fixes/README.md section 5): a face is measured by the glyph table it really
// draws, and the font cache keeps one font per table path, not per face name.
test('fonts: a face is measured by the table its definition names (hoi4_typewriter16_inverted draws garamond_16)', async () => {
  const { fontIndex, faceFont } = await import('./lib/gui_lint.mjs'), { loadFontFile } = await import('./lib/fontmetrics.mjs');
  const { ZIN } = await import('./lib/paths.mjs'), path = await import('node:path');
  const index = fontIndex();
  assert.equal(index.get('hoi4_typewriter16_inverted'), 'gfx/fonts/garamond_16');
  const s = 'Stored Essence Carried: ';
  const face = await faceFont('hoi4_typewriter16_inverted', { index }), gar = await faceFont('garamond_16', { index });
  assert.equal(face.width(s), gar.width(s), 'the typewriter face measures as garamond_16');
  const own = await loadFontFile(path.join(ZIN, 'art/source/fonts/zin/gfx/fonts/zin/hoi4_typewriter16_inverted.fnt'));
  assert.notEqual(own.width(s), face.width(s), 'not as the table named after the face');
  // the lint: a box with 1 px beyond the string in garamond_16 is cut, one with 2 px (textSlack) is not
  const w = face.width('ABCDEFGHIJ');
  const box = maxW => win(`\t\tinstantTextBoxType = { name = "t" position = { x = 0 y = 0 } font = "hoi4_typewriter16_inverted" text = "K" maxWidth = ${maxW} maxHeight = 20 }`);
  const strings = new Map([['K', 'ABCDEFGHIJ']]);
  assert.deepEqual((await lintGui(box(w + 1), { sprites, keys: false, strings })).map(f => f.rule), ['L7']);
  assert.deepEqual((await lintGui(box(w + 2), { sprites, keys: false, strings })).map(f => f.rule), []);
});

test('fonts: the cache keeps one font per glyph table path, so one face under two roots measures as two fonts', async () => {
  const { loadFont } = await import('./lib/fontmetrics.mjs'), { ZIN, GAME } = await import('./lib/paths.mjs'), path = await import('node:path');
  const built = path.join(ZIN, 'art/source/fonts/zin'), applied = await loadFont('garamond_16', GAME);
  const shipped = await loadFont('zin/garamond_16', built);
  assert.notEqual(applied.width('Stored Essence Carried'), shipped.width('Stored Essence Carried'), 'the base game\'s and the built garamond_16 differ');
  assert.equal((await loadFont('garamond_16', GAME)).width('Stored Essence Carried'), applied.width('Stored Essence Carried'));
  assert.notEqual(applied.file, shipped.file);
});
