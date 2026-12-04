// Tests of modules/ui_kit.mjs and data/ui/kit.json: the kit's names and nine-slice borders, and the cut of a piece from a sheet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { DATA, buildKit, kitGfx, kitGui, standinDef, SCROLLBAR, SLIDER_OFFSET, joinEnds, wellScroll, WELL_PAD, WELL_RIM, WELL_INSET, WELL_GROUND } from './ui_kit.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { ZIN, GAME } from '../lib/paths.mjs';
import { ddsInfo } from '../lib/dds_info.mjs';

test('every kit piece has its own GFX_zin_kit_ name, a ground the data defines, and a border that leaves a middle to stretch', () => {
  const names = DATA.pieces.map(p => p.sprite);
  assert.equal(new Set(names).size, names.length);
  for (const p of DATA.pieces) {
    assert.match(p.sprite, /^GFX_zin_kit_[a-z_]+$/, p.key);
    assert.ok(DATA.grounds[p.ground], `${p.key}: ground ${p.ground}`);
    assert.ok(DATA.sheets[p.sheet], `${p.key}: sheet ${p.sheet}`);
    if (p.kind === 'cornered') assert.ok(p.border[0] * 2 < p.size[0] && p.border[1] * 2 < p.size[1], `${p.key}: border ${p.border} in ${p.size}`);
  }
  // the states the lead asked for
  const frames = key => DATA.pieces.find(p => p.key === key).frames;
  assert.deepEqual(frames('tablet'), ['normal', 'hover', 'selected', 'disabled']);
  assert.deepEqual(frames('tab'), ['normal', 'hover', 'selected', 'disabled']);
  assert.deepEqual(frames('row'), ['normal', 'hover', 'selected']);
  // a tab the engine drives shows frame 1 open, frame 2 closed
  assert.deepEqual(frames('tab_engine'), ['selected', 'normal']);
  // every ground names a text colour code of the game and its faces
  for (const [k, g] of Object.entries(DATA.grounds)) { assert.match(g.text, /^[A-Za-z0-9]$/, k); assert.ok(Object.keys(g.faces).length, k); }
});

test('a piece is cut from its sheet: frames side by side at its size, the black ground transparent, a nine-slice sprite with its frames', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'zin-kit-')), rel = 'ui/kit/test_tabs.png';
  // a sheet on black with two coloured tabs
  const W = 200, H = 60, px = Buffer.alloc(W * H * 3);
  for (let y = 10; y < 50; y++) for (let x = 10; x < 90; x++) px.set([120, 40, 30], (y * W + x) * 3);
  for (let y = 10; y < 50; y++) for (let x = 110; x < 190; x++) px.set([40, 60, 120], (y * W + x) * 3);
  const file = r => path.join(dir, r);
  writeFileSync(path.join(dir, 'test_tabs.png'), await sharp(px, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer());
  const piece = { key: 'tab', sprite: 'GFX_zin_kit_tab', kind: 'cornered', size: [40, 20], border: [8, 6], frames: ['normal', 'hover'], ground: 'woad', sheet: 'tabs_rows' };
  const standin = { texture: 'gfx/interface/zin/dialogs/settings_row.dds', size: [417, 29], border: [8, 6], frames: 1 };
  const data = { ...DATA, pieces: [piece, { ...piece, key: 'row', sprite: 'GFX_zin_kit_row', standin }, { ...piece, key: 'alert', sprite: 'GFX_zin_kit_alert' }],
    cells: { tab: { file: 'test_tabs.png', boxes: [{ left: 0, top: 0, width: 100, height: 60 }, { left: 100, top: 0, width: 100, height: 60 }] } } };
  const files = new Map();
  const r = await buildKit({ add: (p, b) => files.set(p, b) }, { data, file: f => file(f) });
  assert.deepEqual([r.shipped, r.standin], [['tab'], ['row']], 'a piece without measured cells points at its stand-in');
  const info = ddsInfo(files.get(`${DATA.dir}/tab.dds`));
  assert.deepEqual([info.width, info.height], [80, 20], 'two frames of 40 x 20 side by side');
  const gfx = files.get(DATA.gfx).toString();
  assert.match(gfx, /corneredTileSpriteType = \{\n\t\tname = "GFX_zin_kit_tab"\n\t\tsize = \{ x = 40 y = 20 \}[\s\S]*borderSize = \{ x = 8 y = 6 \}[\s\S]*noOfFrames = 2/);
  const row = gfx.slice(gfx.indexOf('# stand-in until the kit art is cut'));
  assert.ok(row.includes('name = "GFX_zin_kit_row"') && row.includes('size = { x = 417 y = 29 }') && row.includes('texturefile = "gfx/interface/zin/dialogs/settings_row.dds"'), 'the stand-in keeps its own size and texture');
  assert.doesNotMatch(gfx, /GFX_zin_kit_alert/, 'a piece with neither art nor stand-in has no sprite');
  assert.ok(!files.has('interface/zin_kit.gui'), 'the scrollbar type waits for its four pieces');
  assert.ok(files.has(`art/source/${'test_tabs.png'}`));
});

test('the kit scrollbar is the base game slider with the kit pieces, and every kit sprite text balances its braces', () => {
  const gui = kitGui();
  assert.match(gui, new RegExp(`\\textendedScrollbarType = \\{\\n\\t\\tname = "${SCROLLBAR}"`));
  // key by key the base game's right_vertical_slider (an extendedScrollbarType in interface/core.gui): a scrollbarType with this body
  // loads with no step and crashed the game at load (build 12)
  const core = readFileSync(`${GAME}/interface/core.gui`, 'latin1'), at = core.indexOf('name = "right_vertical_slider"');
  const head = core.lastIndexOf('extendedScrollbarType', at);
  assert.ok(head > 0 && at - head < 60, 'the base game slider is an extendedScrollbarType');
  const keysOf = t => [...t.matchAll(/^\s*([A-Za-z_]+)\s*=/gm)].map(m => m[1]).filter(k => k !== 'name');
  const block = (t, from) => { let d = 0, i = t.indexOf('{', from); const s = i; for (; i < t.length; i++) { if (t[i] === '{') d++; else if (t[i] === '}' && --d === 0) break; } return t.slice(s, i + 1); };
  assert.deepEqual(keysOf(block(gui, gui.indexOf('extendedScrollbarType'))), keysOf(block(core, head)));
  for (const s of ['GFX_zin_kit_scroll_track', 'GFX_zin_kit_scroll_thumb', 'GFX_zin_kit_scroll_up', 'GFX_zin_kit_scroll_down']) assert.match(gui, new RegExp(s));
  const gfx = kitGfx(DATA.pieces.filter(p => p.standin).map(standinDef));
  for (const t of [gui, gfx]) assert.equal((t.match(/\{/g) ?? []).length, (t.match(/\}/g) ?? []).length);
});

test('every piece of the lead table (docs/plans/interface_r3/kit_names.md) is defined from the start, on a texture the mod or the game ships', () => {
  const lead = ['frame', 'title', 'vellum', 'band', 'tablet', 'tablet_small', 'tab', 'row', 'well', 'slot', 'scroll_track', 'scroll_thumb', 'check', 'close', 'bar_ground', 'bar_fill', 'tooltip', 'rule'];
  for (const key of lead) {
    const p = DATA.pieces.find(x => x.key === key);
    assert.ok(p && p.standin, `${key}: a piece with a stand-in`);
    assert.ok(existsSync(`${ZIN}/${p.standin.texture}`) || existsSync(`${GAME}/${p.standin.texture}`), `${key}: ${p.standin.texture} exists`);
    if (p.kind === 'cornered') { const b = standinDef(p).border; assert.ok(b[0] * 2 < p.standin.size[0] && b[1] * 2 < p.standin.size[1], `${key}: stand-in border`); }
  }
});

test('every stand-in is a texture ZIN ships, never the base game art: its own folder or a reskin file the content manifest lists', () => {
  const shipped = readFileSync(`${ZIN}/.zin-content.json`, 'utf8');
  for (const p of DATA.pieces.filter(x => x.standin)) {
    const t = p.standin.texture;
    assert.ok(t.startsWith('gfx/interface/zin/') || shipped.includes(`"${t}"`), `${p.key}: ${t} is ZIN art`);
  }
});

// ---- the cut art (the eight sheets the lead approved on 15 November 2026)

test('every cell of the cut art has one box per state of its piece, every box of a piece the same size, and a box inside its sheet', async () => {
  const sizeOf = new Map();
  for (const p of DATA.pieces) {
    const c = DATA.cells[p.key];
    if (!c) continue;
    assert.equal(c.boxes.length, (p.frames ?? [null]).length, `${p.key}: boxes against states`);
    assert.equal(new Set(c.boxes.map(b => `${b.width}x${b.height}`)).size, 1, `${p.key}: its states are cut at one size`);
    if (c.ends) assert.ok(c.ends[0] + c.ends[1] < c.boxes[0].width, `${p.key}: the kept ends are shorter than the box`);
    if (c.centre) assert.ok(p.kind === 'cornered' && c.centre.inset.every((v, i) => v < p.border[i]), `${p.key}: the field inset lies inside the border`);
    const file = `${ZIN}/docs/assets/interface_r3/source_png/${path.basename(c.file).replace(/\.png$/, '-v1.png')}`;
    if (!existsSync(file)) continue;
    if (!sizeOf.has(file)) sizeOf.set(file, await sharp(file).metadata());
    const m = sizeOf.get(file);
    for (const b of c.boxes) assert.ok(b.left >= 0 && b.top >= 0 && b.left + b.width <= m.width && b.top + b.height <= m.height, `${p.key}: a box leaves its sheet`);
  }
  assert.ok(Object.keys(DATA.cells).filter(k => k !== 'about').length >= 20);
});

test('a short piece keeps its two ends whole and joins them in a cross-fade; a stretched piece is written without tiling', async () => {
  // 10 x 1: left half red, right half blue; keep 3 + 3 columns with a 2 px fade
  const px = Buffer.alloc(10 * 4);
  for (let x = 0; x < 10; x++) px.set(x < 5 ? [200, 0, 0, 255] : [0, 0, 200, 255], x * 4);
  const png = await sharp(px, { raw: { width: 10, height: 1, channels: 4 } }).png().toBuffer();
  const out = await sharp(await joinEnds(png, { left: 0, top: 0, width: 10, height: 1 }, [3, 3], 2)).raw().toBuffer();
  assert.deepEqual([...out.subarray(0, 4)], [200, 0, 0, 255], 'the left end');
  assert.deepEqual([...out.subarray(20, 24)], [0, 0, 200, 255], 'the right end');
  assert.ok(out[3 * 4] > 0 && out[3 * 4] < 200 && out[3 * 4 + 2] > 0, 'the join is a blend of the two');
  const gfx = kitGfx([{ sprite: 'GFX_a', kind: 'cornered', texture: 't.dds', size: [10, 10], border: [2, 2], frames: 1, stretch: true }, { sprite: 'GFX_b', kind: 'cornered', texture: 't.dds', size: [10, 10], border: [2, 2], frames: 1 }]);
  assert.match(gfx, /GFX_a"[\s\S]*?tilingCenter = no/);
  assert.match(gfx, /GFX_b"[\s\S]*?tilingCenter = yes/);
});

test('the kit horizontal scrollbar is the base game bottom_horizontal_slider key by key, once its pieces are cut', async () => {
  const { HSCROLLBAR } = await import('./ui_kit.mjs');
  assert.ok(!kitGui().includes(HSCROLLBAR), 'no horizontal scrollbar before its pieces');
  const gui = kitGui({ horizontal: true });
  const core = readFileSync(`${GAME}/interface/core.gui`, 'latin1'), at = core.indexOf('name = "bottom_horizontal_slider"'), head = core.lastIndexOf('extendedScrollbarType', at);
  assert.ok(head > 0 && at - head < 60, 'the base game horizontal slider is an extendedScrollbarType');
  const keysOf = t => [...t.matchAll(/^\s*([A-Za-z_]+)\s*=/gm)].map(m => m[1].toLowerCase()).filter(k => k !== 'name');
  const block = (t, from) => { let d = 0, i = t.indexOf('{', from); const s = i; for (; i < t.length; i++) { if (t[i] === '{') d++; else if (t[i] === '}' && --d === 0) break; } return t.slice(s, i + 1); };
  const mine = gui.lastIndexOf('extendedScrollbarType');
  assert.ok(gui.slice(mine).includes(`name = "${HSCROLLBAR}"`));
  assert.deepEqual(keysOf(block(gui, mine)), keysOf(block(core, head)));
  for (const s of ['GFX_zin_kit_scroll_track_h', 'GFX_zin_kit_scroll_thumb_h', 'GFX_zin_kit_scroll_left', 'GFX_zin_kit_scroll_right']) assert.match(gui, new RegExp(s));
});

test('no kit nine-slice carries frames: one single-frame nine-slice per state, the first under the piece name with the button shader (build 13)', async () => {
  const { stateSprite } = await import('./ui_kit.mjs');
  const files = new Map(); await buildKit({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, Buffer.from(t)), files });
  const gfx = files.get(DATA.gfx).toString();
  const blocks = [...gfx.matchAll(/(corneredTileSpriteType|spriteType) = \{([^{}]*(\{[^{}]*\}[^{}]*)*)\}/g)].map(m => ({ type: m[1], body: m[2], name: /name = "([^"]+)"/.exec(m[2])[1] }));
  for (const b of blocks.filter(b => b.type === 'corneredTileSpriteType')) assert.doesNotMatch(b.body, /noOfFrames/, `${b.name} is a nine-slice with frames`);
  for (const p of DATA.pieces.filter(p => p.kind === 'cornered' && (p.frames ?? []).length > 1 && DATA.cells?.[p.key])) {
    const own = blocks.find(b => b.name === p.sprite);
    assert.equal(own.type, 'corneredTileSpriteType', `${p.sprite} is a nine-slice`);
    assert.equal(/effectFile = "gfx\/FX\/buttonstate\.lua"/.test(own.body), p.frames.includes('hover'), `${p.sprite}: the button shader on a pressed piece`);
    for (const s of p.frames.slice(1)) assert.ok(blocks.some(b => b.name === stateSprite(p, s) && b.type === 'corneredTileSpriteType'), `${stateSprite(p, s)} is missing`);
    assert.ok(blocks.some(b => b.name === `${p.sprite}_frames` && b.type === 'spriteType' && new RegExp(`noOfFrames = ${p.frames.length}`).test(b.body)), `${p.sprite}_frames is missing`);
  }
});

test('the kit writes no file twice: a state another piece already wrote draws that texture (UNIQ_EXACT_DUP, the fourteenth build)', async () => {
  const { createHash } = await import('node:crypto');
  const files = new Map(); await buildKit({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, Buffer.from(t)), files });
  // two files with one picture only where data/assets/uniqueness.json declares them one control under several base names, with its reason
  // (the asset check's aliases: the square plaques for the base game's +5 and +10, its three minus steps, its slider thumbs)
  const aliases = JSON.parse(readFileSync(new URL('../data/assets/uniqueness.json', import.meta.url), 'utf8')).aliases.map(a => new Set(a.paths));
  const declared = (a, b) => aliases.some(s => s.has(a) && s.has(b));
  const bySha = new Map();
  for (const [p, b] of files) if (p.endsWith('.dds')) { const h = createHash('sha256').update(b).digest('hex'); assert.ok(!bySha.has(h) || declared(p, bySha.get(h)), `${p} has the bytes of ${bySha.get(h)}`); if (!bySha.has(h)) bySha.set(h, p); }
  // the engine-ordered tab (frame 1 selected, frame 2 normal) is the tab's own pictures in another order: its states draw the tab's files
  const gfx = files.get(DATA.gfx).toString(), tex = n => new RegExp(`name = "${n}"\\n[\\s\\S]*?texturefile = "([^"]+)"`).exec(gfx)?.[1];
  assert.equal(tex('GFX_zin_kit_tab_engine'), `${DATA.dir}/tab_selected.dds`);
  assert.equal(tex('GFX_zin_kit_tab_engine_normal'), `${DATA.dir}/tab_normal.dds`);
  for (const [p] of files) assert.ok(!/\/tab_engine_(normal|selected)\.dds$/.test(p), `${p} is not written`);
  // every texture a kit sprite names is written, and every manifest line is a written file
  for (const m of gfx.matchAll(/texturefile = "([^"]+)"/g)) assert.ok(files.has(m[1]) || existsSync(`${ZIN}/${m[1]}`) || existsSync(`${GAME}/${m[1]}`), `${m[1]} is named and not written`);
  const manifest = [...files.entries()].find(([p]) => /manifest/.test(p) && p.endsWith('.json'));
  if (manifest) for (const l of JSON.parse(manifest[1]).files) assert.ok(files.has(l.out), `manifest line for ${l.out}, which is not written`);
});

test('the map-mode column is composed from kit pieces at the base game sizes, the socket clear where the next one lies over it; a held entry stays with the reskin', async () => {
  // composed with every hold lifted, so the art is checked while it waits for the lead's look
  const files = new Map(), data = { ...DATA, engine: DATA.engine.map(({ hold, ...e }) => e) };
  await buildKit({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, Buffer.from(t)), files }, { data });
  // an entry with its own `sprite` writes a texture of the kit's own, not a base file: its sprite is in the kit's .gfx
  for (const e of data.engine.filter(e => e.sprite)) assert.ok(files.get(data.gfx)?.toString().includes(`name = "${e.sprite}"`), `${e.sprite} is defined by the kit's .gfx`);
  // so is an entry in the kit's own folder that only a no-disable twin draws (the army tray's plinths)
  for (const e of data.engine.filter(e => !e.sprite && e.noDisable && e.texture.startsWith('gfx/interface/zin/'))) assert.ok(files.get(data.gfx)?.toString().includes(`name = "${e.noDisable}"`) && files.has(e.texture), `${e.noDisable} is defined by the kit's .gfx`);
  for (const e of data.engine.filter(e => !e.sprite && !e.texture.startsWith('gfx/interface/zin/'))) {
    const base = ddsInfo(readFileSync(`${GAME}/${e.texture}`)), mine = ddsInfo(files.get(e.texture));
    assert.deepEqual([mine.width, mine.height], [base.width, base.height], `${e.texture} at the base game size`);
    // the asset check holds a replaced base file to its shape (REPLACE_SHAPE, the fourteenth build: the tooltip ground's seven levels)
    assert.equal(mine.mips, base.mips, `${e.texture}: ${base.mips} mip level(s) as the base file (the entry's mips)`);
    // a layer is a piece frame, or an `image` of art/source inside its box
    for (const l of (e.clear ? [] : (e.frames ?? [[e]])).flat()) {
      if (l.image) { assert.ok(existsSync(`${ZIN}/art/source/${l.image}`) && l.at?.length === 4 && l.at[0] + l.at[2] <= e.size[0] && l.at[1] + l.at[3] <= e.size[1], `${e.texture}: image ${l.image} inside the texture`); continue; }
      assert.ok(DATA.pieces.some(p => p.key === l.piece) && l.frame < (DATA.pieces.find(p => p.key === l.piece).frames ?? [0]).length, `${e.texture}: piece ${l.piece} frame ${l.frame}`);
    }
    if (e.frames) assert.equal(mine.width, base.width, `${e.texture}: ${e.frames.length} frames side by side at the base game's width`);
  }
  // glyph sheet E (the lead, 18 November 2026): the two small strips, the two large strips, the six switches and the search button
  assert.equal(data.engine.filter(e => e.glyphs && /mapmode/.test(e.texture)).length, 12, 'the map-mode column\'s twelve textures carry its glyphs (with the top row\'s two own sprites, the chevron and the search glass)');
  for (const e of data.engine.filter(e => e.glyphs)) assert.equal((e.glyphs.pick?.length ?? e.glyphs.grid[0] * e.glyphs.grid[1]) * e.size[0], ddsInfo(files.get(e.texture)).width, `${e.texture}: one frame per glyph`);
  const sock = data.engine.find(e => e.at), dds = files.get(sock.texture), [ax, ay] = sock.at;
  for (let y = 0; y < ay; y++) for (let x = 0; x < sock.size[0]; x++) assert.equal(dds[128 + (y * sock.size[0] + x) * 4 + 3], 0, `socket row ${y} is clear`);
  assert.ok(dds[128 + ((ay + 1) * sock.size[0] + ax + 1) * 4 + 3] > 200, 'the socket rim is solid');
  // the build as committed: a held entry is not written and its reskin row keeps its sheet; the others are the kit's
  const built = new Map(); await buildKit({ add: (p, b) => built.set(p, b), text: (p, t) => built.set(p, Buffer.from(t)), files: built });
  const { KIT_TEXTURES } = await import('../lib/ui_plan.mjs');
  const inv = JSON.parse(readFileSync(new URL('../data/ui/vanilla_inventory.json', import.meta.url), 'utf8'));
  const rows = readFileSync(new URL('../data/ui/reskin.json', import.meta.url), 'utf8');
  for (const e of DATA.engine.filter(e => !e.sprite && !e.texture.startsWith('gfx/interface/zin/'))) {
    const names = inv.sprites.filter(r => (r.texture ?? '').toLowerCase() === e.texture.toLowerCase()).map(r => r.name);
    assert.ok(names.length, `${e.texture} has a sprite`);
    assert.equal(built.has(e.texture), !e.hold, `${e.texture}: written only when not held`);
    assert.equal(KIT_TEXTURES.has(e.texture.toLowerCase()), !e.hold, `${e.texture}: the kit's only when not held`);
    // every R row of the texture is the kit's when not held and none is when held; a row only a hidden or engine window names keeps its E or H
    const rowOf = n => JSON.parse(rows.split('\n').find(l => l.startsWith(`{"name":"${n}",`)).replace(/,$/, ''));
    const rRows = names.map(rowOf).filter(r => r.disposition === 'R');
    assert.ok(rRows.length, `${e.texture} has a row the player sees`);
    for (const r of rRows) assert.equal(r.writer === 'kit' && r.family === (e.family ?? 'map_interface'), !e.hold, `${r.name}: the reskin leaves it to the kit only when not held`);
  }
});

test('the empty building slots are the kit slot with a gilt plus and a padlock, and the pictures they retired stay in art/source (the fourteenth build review)', async () => {
  const files = new Map(); await buildKit({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, Buffer.from(t)), files });
  const e = DATA.engine.find(x => x.texture === 'gfx/interface/buildings/building_no_building.dds');
  assert.equal(e.glyphs.grid[0] * e.glyphs.grid[1], 2, 'frame 1 the free plot, frame 2 the locked plot');
  const info = ddsInfo(files.get(e.texture)), base = ddsInfo(readFileSync(`${GAME}/${e.texture}`));
  assert.deepEqual([info.width, info.height], [base.width, base.height]);
  // a kept source is staged as it is (the apply removes what no module stages)
  for (const k of DATA.kept) assert.ok(files.has(`art/source/${k.file}`), `${k.file} is staged`);
  assert.ok(DATA.kept.some(k => k.file === 'ui/pictograms/plot_locked.png'));
});

test('the decision row has the engine three states on the kit: the row, the row on green cloth, the greyed tablet with the refusal stamp (the court lane)', async () => {
  const files = new Map(); await buildKit({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, Buffer.from(t)), files });
  const e = DATA.engine.find(x => x.texture === 'gfx/interface/decisionview/decision_item_bg.dds');
  assert.equal(e.frames.length, 3, 'normal, active, blocked: the frames the engine sets');
  const d = ddsInfo(files.get(e.texture)), base = ddsInfo(readFileSync(`${GAME}/${e.texture}`));
  assert.deepEqual([d.width, d.height], [base.width, base.height]);
  // the three states differ in colour: the mean of each frame's field
  const { decodeRgba } = await import('../lib/image_codec.mjs'), px = await decodeRgba(files.get(e.texture), 'dds'), fw = px.width / 3;
  const mean = k => { const s = [0, 0, 0]; let n = 0; for (let y = 12; y < 28; y++) for (let x = 40; x < 260; x++) { const i = (y * px.width + k * fw + x) * 4; for (let c = 0; c < 3; c++) s[c] += px.data[i + c]; n++; } return s.map(v => v / n); };
  const [a, b, c] = [0, 1, 2].map(mean);
  assert.ok(b[1] > b[2] && b[1] > b[0], `frame 2 is green: ${b.map(Math.round)}`);
  assert.ok(a[2] > a[1], `frame 1 is woad: ${a.map(Math.round)}`);
  assert.ok(Math.abs(c[0] - c[2]) < 12, `frame 3 is grey: ${c.map(Math.round)}`);
});

test('the bottom tray: the commander frame round the portrait with its band clear, the empty slot a dark field with a gold emblem and the gilt plus (K185)', async () => {
  const files = new Map(); await buildKit({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, Buffer.from(t)), files });
  const { decodeRgba } = await import('../lib/image_codec.mjs');
  const img = async t => { const d = await decodeRgba(files.get(t), 'dds'); return { w: d.width ?? d.w, h: d.height ?? d.h, px: d.data ?? d.rgba }; };
  const a = (i, x, y) => i.px[(y * i.w + x) * 4 + 3], rgb = (i, x, y) => [0, 1, 2].map(c => i.px[(y * i.w + x) * 4 + c]);
  // the frame: opaque on its rim, clear over the portrait and clear in the band under it (no second empty control)
  const f = await img('gfx/interface/unitcontrol/leader_group_frame.dds');
  assert.ok(a(f, 4, 50) > 200 && a(f, 40, 2) > 200, 'the rim');
  assert.equal(a(f, 40, 50), 0, 'the portrait shows through');
  for (let y = 98; y < 117; y++) for (const x of [10, 40, 70]) assert.equal(a(f, x, y), 0, `the band at ${x},${y} is clear`);
  // the empty slots: no pixel of the map shows through, a gold emblem lies on the dark field
  for (const t of ['gfx/interface/unitcontrol/group_add_leader_bg.dds', 'gfx/interface/unitcontrol/group_add_marshal_bg.dds', 'gfx/interface/operatives/group_add_operative_bg.dds']) {
    const s = await img(t);
    let clear = 0, gold = 0;
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { if (a(s, x, y) < 250) clear++; const [r, g, b] = rgb(s, x, y); if (r > 180 && g > 120 && b < 90) gold++; }
    assert.equal(clear, 0, `${t}: the dark field covers the slot`);
    assert.ok(gold > s.w * s.h * 0.02, `${t}: a gold emblem`);
  }
});

// A kit engine texture replaces a base-game file, and the asset check holds a replaced base file to the base game's size (REPLACE_SHAPE):
// every entry's frames laid side by side (or its padded `width`) must be the installed file's size.
test('kit engine: every engine texture keeps its base file\'s size', { skip: !existsSync(`${GAME}/gfx`) }, async () => {
  const { ruleEntries } = await import('./ui_kit.mjs');
  for (const e of [...DATA.engine.filter(e => !e.hold), ...ruleEntries()]) {
    const base = `${GAME}/${e.texture}`;
    if (!existsSync(base)) continue;
    const info = ddsInfo(readFileSync(base)), n = e.glyphs ? (e.glyphs.pick?.length ?? e.glyphs.grid[0] * e.glyphs.grid[1]) : (e.frames ?? [[e]]).length;
    assert.deepEqual([e.width ?? e.size[0] * n, e.size[1]], [info.width, info.height], e.texture);
  }
});


// The rule pass (kit.json `rules`): every rule names a base sprite and a kit piece that exist, no texture is taken twice, and every ground a
// rule lays is dark (base windows print light text on it: no vellum by rule).
test('kit rules: real sprites and pieces, one rule per texture, dark grounds only', async () => {
  const { ruleEntries } = await import('./ui_kit.mjs');
  const inv = JSON.parse(readFileSync(new URL('../data/ui/vanilla_inventory.json', import.meta.url), 'utf8')), names = new Set(inv.sprites.map(s => s.name));
  for (const r of DATA.rules.list) {
    assert.ok(names.has(r.sprite), `${r.sprite} is a base sprite`);
    assert.ok(DATA.pieces.some(p => p.key === r.piece), `${r.sprite}: the kit has a ${r.piece}`);
    assert.ok(!['vellum', 'tooltip'].includes(r.piece), `${r.sprite}: no light ground by rule (vellum, tooltip)`);
  }
  const e = ruleEntries(), tex = e.map(x => x.texture);
  assert.equal(new Set(tex).size, tex.length);
  assert.ok(!tex.some(t => DATA.engine.some(x => x.texture === t)), 'no texture both an engine entry and a rule');
});

// The rim lint (the lead's ruling of 17 November 2026): a ground or body rule's rim is no wider than the smallest child inset of every base
// window that draws it, so no child sits on the rim; a sprite with a window whose children come within 4 px of its edge has no rim at all.
test('kit rules: no child of a base window sits on its ground rule\'s rim', async (t) => {
  const { rimFor } = await import('../lib/rim_lint.mjs');
  if (!existsSync(`${GAME}/interface`)) return t.skip('the base game is not installed here');
  const fit = rimFor(DATA), faults = [];
  for (const r of DATA.rules.list.filter(r => r.piece === 'well' || r.body)) {
    const f = fit.get(r.sprite);
    if (!f) continue;
    const rim = (r.to ?? DATA.rules.rim)[0];
    if (rim > f.rim) faults.push(`${r.sprite}: rim ${rim} px, but ${f.layout.map(w => w.window).slice(0, 3).join(', ') || 'a window'} keeps a child ${f.inset} px from the edge`);
  }
  assert.deepEqual(faults, []);
});

// A rule never lays an opaque ground or plate over a base texture that is mostly clear (lib/rim_lint.mjs CLEAR_BELOW; the twenty-second
// build's d36: the designer's model button hid the engine's 3D model). The scroll pieces draw the base shapes of their own controls.
test('kit rules: a base texture that is mostly clear takes a hollow piece, never an opaque ground', async () => {
  const { CLEAR_BELOW } = await import('../lib/rim_lint.mjs');
  const inv = JSON.parse(readFileSync(new URL('../data/ui/vanilla_inventory.json', import.meta.url), 'utf8')), cover = new Map(inv.sprites.map(s => [s.name, s.coverage]));
  const CONTROLS = new Set(['scroll_up', 'scroll_down', 'scroll_left', 'scroll_right', 'scroll_track', 'scroll_track_h', 'scroll_thumb', 'scroll_thumb_h', 'check', 'close', 'close_small', 'zoom_in', 'zoom_out', 'alert']);
  const faults = DATA.rules.list.filter(r => !CONTROLS.has(r.piece) && !r.hollow && (cover.get(r.sprite) ?? 1) < CLEAR_BELOW).map(r => `${r.sprite}: ${r.piece} over a base texture ${Math.round(cover.get(r.sprite) * 100)}% drawn`);
  assert.deepEqual(faults, []);
});

// The twenty-first build: the picture-button plates lay pictograms the reskin's pictogram pass also stages (art/source/ui/pictograms/), and
// the kit then staged the same file a second time. On one staged set the kit leaves a source another module staged with the same bytes, and
// refuses one staged with other bytes.
test('the kit builds after the pictogram pass on one staged set: a shared source is staged once, other bytes are refused', async () => {
  const rel = [...new Set([...JSON.stringify(DATA.engine).matchAll(/"(ui\/pictograms\/[a-z0-9_]+\.png)"/g)].map(m => m[1]))].find(r => existsSync(`${ZIN}/art/source/${r}`));
  if (!rel) return;   // no plate lays a pictogram in this tree
  const stage = first => { const files = new Map(); if (first) files.set(`art/source/${rel}`, first); return { files, add: (p, b) => { if (files.has(p)) throw new Error(`Duplicate staged file ${p}`); files.set(p, Buffer.isBuffer(b) ? b : Buffer.from(b)); }, text: (p, t) => files.set(p, Buffer.from(t)) }; };
  const bytes = readFileSync(`${ZIN}/art/source/${rel}`);
  const same = stage(bytes);
  await buildKit(same);
  assert.ok(same.files.get(`art/source/${rel}`).equals(bytes), `${rel} staged once, as the pictogram pass staged it`);
  await assert.rejects(buildKit(stage(Buffer.concat([bytes, Buffer.from([0])]))), /staged twice with different bytes/);
});

// The twenty-first build's apply deleted three accepted pictograms whose textures the kit had taken over: accepted art is not dropped by
// a build. Every pictogram of a texture the kit writes is still staged: by another texture, by a kit entry, or on the kit's kept list.
test('kit engine: a texture the kit takes over keeps its accepted pictograms in the build', () => {
  const pg = JSON.parse(readFileSync(new URL('../data/ui/pictograms.json', import.meta.url), 'utf8')).textures;
  const eng = new Set(DATA.engine.map(e => e.texture)), kept = new Set(DATA.kept.map(x => `art/source/${x.file}`));
  const elsewhere = new Set(Object.entries(pg).filter(([t]) => !eng.has(t)).flatMap(([, v]) => Object.keys(v.art ?? {})));
  const kitUses = new Set((JSON.stringify(DATA.engine).match(/ui\/pictograms\/[a-z0-9_]+\.png/g) ?? []).map(x => `art/source/${x}`));
  for (const [t, v] of Object.entries(pg)) if (eng.has(t)) for (const a of Object.keys(v.art ?? {}))
    assert.ok(elsewhere.has(a) || kept.has(a) || kitUses.has(a), `${a} (accepted for ${t}) would leave art/source: name it in kit.json kept`);
});

// ------------------------------------------------------------------------------------------------ the well and its slider (wellScroll)
// The kit slider spans its whole container, and a kit well has a carved rim about WELL_RIM px thick: a scrolling container over a well stands
// inset inside a plate of the well, so its slider is inside the rim (lane D, 23 November 2026).
const ownBlocks = (text, type = 'containerWindowType') => {
  const out = [];
  for (const m of text.matchAll(new RegExp(`${type}\\s*=\\s*\\{`, 'g'))) {
    let d = 0, i = m.index + m[0].length - 1;
    for (; i < text.length; i++) { if (text[i] === '{') d++; else if (text[i] === '}' && --d === 0) break; }
    out.push({ at: m.index, text: text.slice(m.index, i + 1) });
  }
  return out;
};
// the entries a block states itself: its nested elements and its ground are cut out first
const NESTED = /\b(?:containerWindowType|gridBoxType|instantTextBoxType|iconType|buttonType|checkboxType|expandedWindow|listboxType|scrollbarType|extendedScrollbarType|smoothListboxType|OverlappingElementsBoxType|positionType|textBoxType|background)\s*=\s*\{/gi;
const flat = block => {
  let text = block, from = block.indexOf('{') + 1, m;
  for (;;) {
    NESTED.lastIndex = from;
    if (!(m = NESTED.exec(text))) return text;
    let d = 0, i = m.index + m[0].length - 1;
    for (; i < text.length; i++) { if (text[i] === '{') d++; else if (text[i] === '}' && --d === 0) break; }
    text = text.slice(0, m.index) + text.slice(i + 1);
    from = m.index;
  }
};
const own = (block, key) => new RegExp(`\\n[\\t ]*${key}\\s*=\\s*("[^"]*"|\\{[^{}]*\\}|[^\\s{]+)`, 'i').exec(flat(block))?.[1];
const num = (block, key) => { const m = /\{\s*(?:x|width)\s*=\s*(-?[\d%]+)\s+(?:y|height)\s*=\s*(-?[\d%]+)\s*\}/.exec(own(block, key) ?? ''); return m && [m[1], m[2]]; };
// the sprite of the background the block states itself (at depth 1)
const ownGround = block => {
  let d = 0;
  for (let i = 0; i < block.length; i++) {
    if (block[i] === '{') d++; else if (block[i] === '}') d--;
    else if (d === 1 && /^background\s*=\s*\{/i.test(block.slice(i, i + 20)) && /\s/.test(block[i - 1] ?? ' ')) return /(?:quadTextureSprite|spriteType)\s*=\s*"([^"]+)"/i.exec(block.slice(i, block.indexOf('}', i)))?.[1];
  }
};
const well = (name, pos, size, extra = '') => `\tcontainerWindowType = {\n\t\tname = "${name}"\n\t\tposition = ${pos}\n\t\tsize = ${size}\n${extra}\t\tbackground = {\n\t\t\tname = "bg"\n\t\t\tquadTextureSprite = "GFX_zin_kit_well"\n\t\t}\n\t\tverticalScrollbar = "${SCROLLBAR}"\n\t\tgridBoxType = {\n\t\t\tname = "rows"\n\t\t\tsize = { x = 100 y = 20 }\n\t\t}\n\t}\n`;

test('wellScroll: a scrolling container over a kit well becomes a plate and an inset container, in every size form', () => {
  const gui = `guiTypes = {\n${well('a', '{ x = 14 y = 56 }', '{ width = 520 height = 380 }', '\t\tmargin = { top = 4 bottom = 13 }\n')}${well('b', '{ x = 20 y = 82 }', '{ width = 510 height = -40 }')}${well('c', '{ x = 14 y = 320 }', '{ width = 520 height = 100%% }')}${well('d', '{ x = 0 y = 10 }', '{ width = 100% height = -4 }')}${well('e', '{ x = 5 y = 6 }', '{ x = 300 y = 200 }')}}\n`;
  const r = wellScroll(gui);
  assert.deepEqual(r.skipped, []);
  assert.deepEqual(r.converted.map(c => [c.name, c.plate, ...c.inner]), [['a', 'zin_well_a', 517, 364], ['b', 'zin_well_b', 507, -48], ['c', 'zin_well_c', 517, -8], ['d', 'zin_well_d', -3, -12], ['e', 'zin_well_e', 297, 184]]);
  const blocks = ownBlocks(r.text);
  for (const k of ['a', 'b', 'c', 'd', 'e']) {
    const plate = blocks.find(b => own(b.text, 'name') === `"zin_well_${k}"`), box = blocks.find(b => own(b.text, 'name') === `"${k}"`);
    assert.ok(plate && box, `${k}: plate and container`);
    assert.ok(plate.at < box.at, `${k}: the plate is drawn first`);
    assert.match(plate.text, /quadTextureSprite = "GFX_zin_kit_well"/);
    assert.doesNotMatch(box.text, /GFX_zin_kit_well|background/, `${k}: the container has no ground of its own`);
    assert.match(box.text, new RegExp(`verticalScrollbar = "${SCROLLBAR}"`));
    // the plate keeps the well's place and size; the container stands in by the near insets and its size loses the near and the far inset
    const [px, py] = num(plate.text, 'position').map(Number), [bx, by] = num(box.text, 'position').map(Number);
    assert.deepEqual([bx - px, by - py], [WELL_INSET.left, WELL_INSET.top], `${k}: inset on the near sides`);
    const [pw, ph] = num(plate.text, 'size'), [bw, bh] = num(box.text, 'size');
    for (const [full, inner, near, far] of [[pw, bw, WELL_INSET.left, WELL_INSET.right], [ph, bh, WELL_INSET.top, WELL_INSET.bottom]]) {
      if (/^-?\d+$/.test(full) && Number(full) > 0) assert.equal(Number(full) - Number(inner), near + far, `${k}: ${full} -> ${inner}`);
      else if (/^-/.test(full)) assert.equal(Number(inner), Number(full) - far, `${k}: ${full} -> ${inner}`);
      else assert.equal(Number(inner), -far, `${k}: ${full} -> ${inner}`);
    }
  }
  // the inset takes over the margin that kept the rows off the rim: 4 and 13 less 8 at the head and the foot, never below 0
  assert.match(blocks.find(b => own(b.text, 'name') === '"a"').text, /margin = \{ top = 0 bottom = 5 \}/);
  // the content stays as it was: the rows keep their size and their place in the container
  assert.equal((r.text.match(/size = \{ x = 100 y = 20 \}/g) ?? []).length, 5);
  // done once: a converted text has no container with a ground left to convert
  assert.deepEqual(wellScroll(r.text).converted, []);
});

test('wellScroll: what it cannot move it reports and leaves, and what is not a kit well over the kit slider it never touches', () => {
  const lower = well('lr', '{ x = 0 y = 0 }', '{ width = 300 height = 200 }', '\t\torientation = lower_right\n');
  const pct = well('pc', '{ x = 12 y = 0 }', '{ width = 100% height = 200 }');
  const tiny = well('tn', '{ x = 0 y = 0 }', '{ width = 18 height = 200 }');
  const other = well('ot', '{ x = 0 y = 0 }', '{ width = 300 height = 200 }').replace('GFX_zin_kit_well', 'GFX_zin_kit_ground');
  const plain = well('pl', '{ x = 0 y = 0 }', '{ width = 300 height = 200 }').replace(`"${SCROLLBAR}"`, '"other_slider"');
  const exp = `\texpandedWindow = {\n\t\tname = "ex"\n\t\tposition = { x = -112 y = 0 }\n\t\tsize = { width = 236 height = 270 }\n\t\tbackground = {\n\t\t\tname = "bg"\n\t\t\tquadTextureSprite = "GFX_econ_well_236x270"\n\t\t}\n\t\tverticalScrollbar = "${SCROLLBAR}"\n\t}\n`;
  const gui = `guiTypes = {\n${lower}${pct}${tiny}${other}${plain}${exp}}\n`;
  const r = wellScroll(gui);
  assert.equal(r.text, gui, 'nothing is changed');
  assert.deepEqual(r.converted, []);
  assert.deepEqual(r.skipped.map(s => s.name).sort(), ['ex', 'lr', 'pc', 'tn']);
  assert.match(r.skipped.find(s => s.name === 'ex').why, /expandedWindow/);
  // a name the file already uses is not taken twice
  const twice = wellScroll(`guiTypes = {\n${well('zin_well_a', '{ x = 0 y = 0 }', '{ width = 300 height = 200 }')}${well('a', '{ x = 0 y = 0 }', '{ width = 300 height = 200 }')}${well('a', '{ x = 0 y = 300 }', '{ width = 300 height = 200 }')}}\n`);
  const plates = [...twice.text.matchAll(/name = "(zin_well_[\w]+)"\n\t\tposition/g)].map(m => m[1]);
  assert.equal(new Set(plates).size, plates.length, plates.join(' '));
});

test('wellScroll: the slider stands inside the well\'s rim, and a kit slider laid over a kit well in a ZIN window always goes through it', async () => {
  // the geometry: the slider (kitGui) is 18 wide, SLIDER_OFFSET px in from the container's right edge, and spans the container's height with its
  // arrow plates at the head and the foot; a plate stands inside the rim when its distance from the well's outer edge is at least WELL_RIM
  const sl = /extendedScrollbarType = \{\s*name = "zin_kit_vertical_slider"\s*position = \{ x = (-?\d+) y = (-?\d+) \}\s*size = \{ width = (\d+)/.exec(kitGui());
  assert.deepEqual([Number(sl[1]), Number(sl[2]), Number(sl[3])], [-SLIDER_OFFSET, 0, 18], `slider ${sl[0]}`);
  assert.ok(WELL_INSET.top >= WELL_RIM && WELL_INSET.bottom >= WELL_RIM, 'the arrow plates at the head and the foot are inside the rim');
  assert.ok(WELL_INSET.right + SLIDER_OFFSET >= WELL_RIM, "the slider's right edge is inside the rim");
  assert.equal(WELL_INSET.right + SLIDER_OFFSET, WELL_PAD, 'the slider stands the same WELL_PAD in from the well on the right as at the head and the foot');
  assert.equal(WELL_INSET.left, 0, 'the left side takes no inset: no slider there');
  assert.ok(WELL_GROUND.test('GFX_zin_kit_well') && WELL_GROUND.test('GFX_econ_well_500x380') && !WELL_GROUND.test('GFX_zin_kit_ground'));
  // the windows: every generator that writes base-screen windows
  const { militaryOverrides } = await import('./ui_military.mjs');
  const { dialogOverrides } = await import('./ui_dialogs.mjs');
  const { frontendOverrides } = await import('./ui_frontend.mjs');
  const { chanceryOverrides } = await import('./ui_chancery.mjs');
  const mil = militaryOverrides();
  const all = new Map([...mil.files, ...dialogOverrides(), ...frontendOverrides(), ...chanceryOverrides().files]);
  // left on purpose: a well that belongs to an expandedWindow (a tooltip-like panel with no scroll content of its own the engine could size)
  const waived = new Set(['interface/international_market/marketpurchasableequipmentwindow.gui expanded_window',
    // the army view's tab pages (TAB_PAGES): a sibling plate would stay on screen over the other tabs
    ...['army_units', 'navy_units', 'air_units'].map(n => `interface/countryarmyview.gui ${n}`)]);
  const left = [], plates = [];
  for (const [rel, text] of all) {
    for (const b of [...ownBlocks(text), ...ownBlocks(text, 'expandedWindow')]) {
      const name = own(b.text, 'name')?.replace(/"/g, '');
      if (own(b.text, 'verticalScrollbar')?.replace(/"/g, '') !== SCROLLBAR) continue;
      const ground = ownGround(b.text);
      if (ground && WELL_GROUND.test(ground) && !waived.has(`${rel} ${name}`)) left.push(`${rel} ${name} (${ground})`);
      // a container with no ground has a plate drawn just before it: the nearest earlier block named for it
      const plate = ownBlocks(text).filter(p => p.at < b.at && new RegExp(`^zin_well_${name}(?:_\\d+)?$`).test(own(p.text, 'name')?.replace(/"/g, '') ?? '')).pop();
      if (plate) plates.push({ rel, name, plate, box: b });
    }
  }
  assert.deepEqual(left, [], 'a kit-slider container still draws a kit well as its own ground: it reaches the rim');
  // the windows the pass converted are the ones the audit found (19 of the 20 kit-well containers; the 20th is the waived expandedWindow), and the
  // Annals' Awards window (career_profile/awards_view.gui, added by another lane after the audit) brings the converted lists to 20; the army view's three tab pages stay as they are (TAB_PAGES), which leaves 17
  const converted = Object.values(mil.wells).flatMap(w => w.converted).length;
  assert.equal(converted, 17);
  assert.ok(plates.length >= converted, `${plates.length} plates found for ${converted} conversions`);
  for (const p of plates) {
    assert.ok(p.plate.at < p.box.at, `${p.rel} ${p.name}: the plate comes first`);
    assert.match(p.plate.text, /GFX_(?:zin_kit_well|econ_well_\d+x\d+(?:_ground)?)/, `${p.rel} ${p.name}: the plate is a well`);
  }
  const skipped = Object.entries(mil.wells).flatMap(([rel, w]) => w.skipped.map(s => `${rel} ${s.name}`));
  assert.deepEqual([...skipped].sort(), [...waived].sort(), 'only the waived windows are left as they were');
});

test('the sea region panel\'s eight textures are the accepted pictures of art/source/ui/sea_panel at the base file\'s size, frames and mip levels (the assets lead, 29 November 2026)', async () => {
  const files = new Map(); await buildKit({ add: (p, b) => files.set(p, b), text: (p, t) => files.set(p, Buffer.from(t)), files });
  const sea = DATA.engine.filter(e => e.glyphs?.file.startsWith('ui/sea_panel/'));
  assert.deepEqual(sea.map(e => e.texture.split('/').pop()).sort(), ['naval_access_rule.dds', 'naval_access_rule_highlight.dds', 'naval_dominance_texticon.dds', 'progress_bad.dds', 'progress_disabled.dds', 'progress_good.dds', 'select_marker_progress.dds', 'sunk_ships_button.dds']);
  for (const e of sea) {
    const dds = files.get(e.texture), info = ddsInfo(dds), base = ddsInfo(readFileSync(`${GAME}/${e.texture}`));
    const frames = e.glyphs.pick.length;
    assert.equal(info.format, 'a8r8g8b8', e.texture);
    assert.deepEqual([info.width, info.height, info.mips], [base.width, base.height, base.mips], `${e.texture}: the base file's size and mip levels`);
    assert.equal(info.width, e.size[0] * frames, `${e.texture}: ${frames} frame(s) of ${e.size[0]} px`);
    assert.ok(files.has(`art/source/${e.glyphs.file}`), `${e.texture}: its source is staged`);
    // a picture whose opaque bounds are its whole canvas is laid as it is, pixel for pixel (the cutter only fits a glyph inside its box)
    const src = await sharp(readFileSync(`${ZIN}/art/source/${e.glyphs.file}`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const whole = src.info.width === info.width && src.info.height === info.height && !/(naval_access_rule|dominance|marker)/.test(e.texture);
    if (!whole) continue;
    for (let i = 0; i < info.width * info.height; i++) {
      const o = info.dataOffset + i * 4;
      assert.deepEqual([dds[o + 2], dds[o + 1], dds[o], dds[o + 3]], [src.data[i * 4], src.data[i * 4 + 1], src.data[i * 4 + 2], src.data[i * 4 + 3]], `${e.texture}: pixel ${i}`);
    }
  }
  // the access rules the texture took before stay in art/source on the kept list (warning_icon is still another texture\'s)
  for (const f of ['ui/pictograms/access_open.png', 'ui/pictograms/access_closed.png']) {
    assert.ok(DATA.kept.some(k => k.file === f && k.was === 'gfx/interface/strategicnavy/naval_access_rule.dds'), `${f} is kept`);
    assert.ok(files.has(`art/source/${f}`), `${f} is staged`);
  }
});


test('wellScroll: a tab page the engine hides keeps its well as its own ground (a sibling plate would cover the other tabs)', () => {
  const gui = ['guiTypes = {', 'containerWindowType = {', 'name = "navy_units"', 'position = { x = 14 y = 266 }', 'size = { width = 520 height = 100%% }', `verticalScrollbar = "${SCROLLBAR}"`,
    'background = {', 'name = "Background"', 'quadTextureSprite = "GFX_zin_kit_well"', '}', '}', '}', ''].join(String.fromCharCode(10));
  const r = wellScroll(gui);
  assert.equal(r.text, gui);
  assert.deepEqual(r.skipped.map(s => s.name), ['navy_units']);
});
