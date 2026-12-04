// UI overhaul lane W1: the Aoaz bar (docs/specs/07_interface/01_interface.md section 2, acceptance 10 and 11).
import { X10, X10_ON } from './modules/ui_topbar_x10.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { ART_SOURCE, provenanceFile } from './lib/paths.mjs';
import { aoazMeters, aoazRows, resolveAoaz, buildAoazBar, AOAZ_LAYOUT, AOAZ_PANELS, liftEmblem, AOAZ_ROW_Y, AOAZ_TEXT_Y, AOAZ_FONT } from './modules/ui.mjs';
import { expectLayout, spriteIndex } from './lib/gui_lint.mjs';
import { layerProblems } from './lib/ui_layers.mjs';

// Every scripted trigger, effect and text the rows name, so a fake tree can define all of them or all but one.
function allNames() {
  const meters = aoazMeters(), names = { triggers: new Set(), effects: new Set(), texts: new Set() };
  const trig = s => [...String(s ?? '').matchAll(/\b(zin_[a-z0-9_]+)\s*=\s*yes\b/g)].forEach(m => names.triggers.add(m[1]));
  for (const r of aoazRows('GOL')) trig(r.trigger);
  for (const m of Object.values(meters)) { trig(m.when); m.value.forEach(([t]) => trig(t)); (m.needs?.triggers ?? []).forEach(t => names.triggers.add(t)); (m.needs?.effects ?? []).forEach(e => names.effects.add(e)); (m.needs?.texts ?? []).forEach(t => names.texts.add(t)); }
  for (const p of Object.values(AOAZ_PANELS)) names.effects.add(p.refresh);
  return names;
}

test('Aoaz bar: a row, a meter or a panel that names something undefined is left out, and slots keep their places', () => {
  const all = allNames();
  const full = resolveAoaz(all, { gol: 'GOL' });
  assert.equal(full.dropped.length, 0, full.dropped.join('; '));
  assert.ok(full.rows.every(r => r.slots.length <= 3), 'at most three meters');
  const noVolgan = { ...all, triggers: new Set([...all.triggers].filter(t => t !== 'zin_is_volgan')) };
  const a = resolveAoaz(noVolgan, { gol: 'GOL' });
  assert.ok(!a.rows.some(r => r.id === 'volgan') && a.dropped.some(d => /row volgan/.test(d)), 'a row whose trigger is undefined is not emitted');
  const noRuling = { ...all, triggers: new Set([...all.triggers].filter(t => t !== 'zin_aenor_ruled_by_court')) };
  const b = resolveAoaz(noRuling, { gol: 'GOL' }), throne = b.rows.find(r => r.id === 'aenor_throne');
  assert.deepEqual(throne.slots.map(s => s.join('|')), ['', 'temple_favour|hidden_hand', 'concord'], 'the second and third meters keep their slots');
  const noRefresh = { ...all, effects: new Set([...all.effects].filter(e => e !== 'zin_leren_ui_refresh')) };
  assert.equal(resolveAoaz(noRefresh, { gol: 'GOL' }).rows.find(r => r.id === 'lerendor').panel, null, 'no panel button without its refresh');
  assert.ok(!resolveAoaz(all).rows.some(r => r.id === 'goldoroth'), 'no Goldoroth row without its tag');
});

test('Aoaz bar: hub-only meters and panels are only shown by the hub row', () => {
  const meters = aoazMeters();
  for (const r of aoazRows('GOL')) for (const id of r.slots.flat()) assert.equal(!!meters[id].hub, !!r.hub, `${id} in ${r.id}`);
  for (const [k, p] of Object.entries(AOAZ_PANELS)) if (p.hub) assert.ok(aoazRows('GOL').every(r => r.panel !== k || r.hub), k);
});

test('Aoaz bar: the built window, sprites, triggers and text', { skip: !existsSync(`${ART_SOURCE}/ui/aoaz/ui-aoaz-meters-1.png`) && 'no Aoaz art' }, async () => {
  const staged = new Staged(), names = allNames();
  // a tree that defines every name the rows use, and the Horde panel that carries Goldoroth's tag
  staged.text('common/scripted_triggers/fake.txt', [...names.triggers].map(t => `${t} = { always = yes }`).join('\n'));
  staged.text('common/scripted_effects/fake.txt', [...names.effects].map(e => `${e} = { }`).join('\n'));
  staged.text('common/scripted_localisation/fake.txt', [...names.texts].map(t => `defined_text = {\n\tname = ${t}\n\ttext = { localization_key = x }\n}`).join('\n'));
  staged.text('common/scripted_guis/zin_horde.txt', 'scripted_gui = { zin_horde = { visible = { original_tag = GOL } } }');
  const provenance = readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  const r = await buildAoazBar(staged, { provenance, rawPath: rel => `${ART_SOURCE}/${rel}`, log: () => {} });
  assert.equal(r.built, true, JSON.stringify(r.pending));
  assert.equal(r.dropped.length, 0);
  const file = rel => staged.files.get(rel)?.toString('utf8') ?? assert.fail(`${rel} not staged`);
  const gui = file('interface/zin_aoaz_bar.gui'), gfx = file('interface/zin_aoaz_bar.gfx'), sg = file('common/scripted_guis/zin_aoaz_bar.txt');
  assert.deepEqual(layerProblems(new Map([['common/scripted_guis/zin_aoaz_bar.txt', sg]])), [], 'every panel the bar opens closes every other panel, the Chronicle and the Road included (lib/ui_layers.mjs)');
  // the Gathering Dark on the bar's plaque (K186): its lantern and figure are click-through, so the plaque under them is never a dead button
  { const g = gui.slice(gui.indexOf('name = "zin_aoaz_gd_plaque"')); const own = g.slice(0, g.indexOf('\n\t\t}'));
    const els = own.split(/(?=\t\t\t(?:iconType|instantTextBoxType) = \{)/).slice(1);
    // x10 and b1 lay the figure on a pale label of its own under the niche (gd.label)
    assert.equal(els.length, 11 + (X10_ON && X10.data.gd.label ? 1 : 0), 'ten lantern tiers and the figure (and its label)');
    for (const e of els) { assert.match(e, /alwaystransparent = yes/, e.split('\n')[1]); assert.doesNotMatch(e, /pdx_tooltip/); } }
  // the window: right-aligned under the carved end of the top bar, 4 px from the screen's edge and 4 px under the bar's rim (its last row
  // is y 90 on screen), 532 x 38 (K174; K186: the Gathering Dark has left it for the top bar's plaque); every element inside it and on
  // the grid, but the Gathering Dark's container, which the strip lays over the bar's plaque
  // x10 and b1 lay the strip inside the corner, over its field (data layout.strip.field), counted from the corner's right edge
  const XF = X10.layout.strip.field, XW = X10.data.layout.end.width;
  if (X10_ON) assert.match(gui, new RegExp(`name = "zin_aoaz_bar_window"\\n\\t\\tposition = \\{ x = ${-(XW - XF[0])} y = ${XF[1]} \\}\\n\\t\\tsize = \\{ width = ${XF[2]} height = ${XF[3]} \\}\\n\\t\\torientation = upper_right`));
  else assert.match(gui, /name = "zin_aoaz_bar_window"\n\t\tposition = \{ x = -536 y = 95 \}\n\t\tsize = \{ width = 532 height = 38 \}\n\t\torientation = upper_right/);
  const gdAt = gui.indexOf('name = "zin_aoaz_gd_plaque"'), gdEnd = gui.indexOf('\n\t\t}', gdAt);
  // the K174 grid of the strip (x10 and b1 place each item at its measured place in the corner's field instead)
  if (!X10_ON) for (const m of gui.matchAll(/position = \{ x = (-?\d+) y = (-?\d+) \}/g)) { const [x, y] = [+m[1], +m[2]]; if (x === -536 || (m.index > gdAt && m.index < gdEnd)) continue; assert.ok(x % 4 === 0 && (y % 4 === 0 || y === AOAZ_ROW_Y || y === AOAZ_TEXT_Y || y === AOAZ_ROW_Y + 2), `position ${x},${y}`); assert.ok(x >= 0 && x < AOAZ_LAYOUT.w, `x ${x} inside the bar`); }
  // every sprite the window names is defined by the bar's gfx, or is the top bar's Gathering Dark lantern (modules/ui_topbar.mjs, K186) or,
  // with x10 or b1 on, one of the top bar's pale labels (modules/ui_topbar_x10.mjs)
  for (const m of gui.matchAll(/spriteType = "([^"]+)"/g)) assert.ok(gfx.includes(`name = "${m[1]}"`) || m[1] === 'GFX_zin_tb_gd_lantern' || (X10_ON && /^GFX_zin_tb_x10_(label|navy)_/.test(m[1])), m[1]);
  // a meter's plate stands with its meter (the Windows playtest of 28 November 2026, F6: Coldor and Noris, with no row of meters, showed
  // three blank plates): no plate is drawn for every realm, each meter plate has its visibility and carries the meter's tooltip
  if (X10_ON) {
    assert.doesNotMatch(gui, /name = "zin_aoaz_x10_m\d_label"/, 'no meter plate drawn for every realm');
    const plates = [...gui.matchAll(/name = "(zin_aoaz_m\d_[a-z0-9_]+_plate)"([\s\S]*?)\n\t\t\}/g)];
    assert.ok(plates.length >= 3, `${plates.length} meter plates`);
    for (const [, n, body] of plates) { assert.match(sg, new RegExp(`\\t\\t\\t${n}_visible = \\{`), `${n} has its visibility`); assert.match(body, /pdx_tooltip = "ZIN_AOAZ_\w+_TT(_hub)?"/, `${n} carries its tooltip`); }
  }
  // the layout lint of the interface lanes (K181): one row, one height, nothing over its neighbour
  await expectLayout(gui, { file: 'interface/zin_aoaz_bar.gui', sprites: spriteIndex({ staged: staged.files }) });
  // every element named in a visibility trigger exists, and every click effect belongs to a button
  for (const m of sg.matchAll(/\t\t\t([a-z0-9_]+)_visible = \{/g)) assert.ok(gui.includes(`name = "${m[1]}"`), m[1]);
  for (const m of sg.matchAll(/\t\t\t([a-z0-9_]+)_click = \{/g)) assert.match(gui, new RegExp(`buttonType = \\{\\n\\t\\t\\tname = "${m[1]}"`));
  assert.match(sg, /ai_enabled = \{ always = no \}/);
  assert.match(sg, /parent_window_token = top_bar/);
  // the map-mode buttons are the window kit's (data/ui/kit.json engine, glyph sheet E), under the sprite names the engine looks for
  const kitEngine = JSON.parse(readFileSync(new URL('./data/ui/kit.json', import.meta.url), 'utf8')).engine;
  for (const st of ['deselected', 'selected']) assert.ok(kitEngine.some(e => e.sprite === `GFX_mapmode_buttons_${st}_small_zin_footholds_map_mode` && !e.hold), `the kit draws the ${st} footholds button`);
  // secrecy: no player text outside a _hub key names the hidden god or the Council (spec 01 acceptance 4)
  const yml = file('localisation/english/zin_aoaz_bar_l_english.yml');
  for (const line of yml.split('\n').slice(1)) {
    const m = /^ ([A-Za-z0-9_]+):0 "(.*)"$/.exec(line); if (!m) continue;
    if (!m[1].endsWith('_hub')) assert.doesNotMatch(m[2], /Afrit|demon|Hidden Council|Worshipdom/, m[1]);
  }
  // every key the window and the scripted texts name is written
  for (const m of gui.matchAll(/(?:text|pdx_tooltip) = "([A-Za-z0-9_]+)"/g)) assert.ok(yml.includes(` ${m[1]}:0 "`), m[1]);
  // a second build is identical
  const again = new Staged();
  for (const [k, v] of staged.files) if (/fake|zin_horde/.test(k)) again.add(k, v);
  await buildAoazBar(again, { provenance, rawPath: rel => `${ART_SOURCE}/${rel}`, log: () => {} });
  for (const [k, v] of staged.files) assert.ok(v.equals(again.files.get(k)), `${k} is byte-identical`);
});

test('a roundel emblem is lifted off its red cloth: the cloth and the cord ring go, the emblem stays, a kept centre stays whole', () => {
  // 21 x 21: a gold cord ring at the rim, madder cloth inside, a pale square emblem in the middle, a red seal-like dot at the centre
  const W = 21, img = { w: W, h: W, data: Buffer.alloc(W * W * 4) };
  for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
    const d = Math.hypot(x - 10, y - 10), emblem = Math.abs(x - 10) <= 3 && Math.abs(y - 10) <= 3 && !(x === 10 && y === 10);
    img.data.set(d > 9 ? [230, 200, 120, 255] : emblem ? [235, 225, 200, 255] : [133, 11, 14, 255], (y * W + x) * 4);
  }
  const out = liftEmblem(img);
  assert.deepEqual([out.w, out.h], [7, 7], 'trimmed to the emblem');
  assert.equal(out.data[(3 * 7 + 3) * 4 + 3], 0, 'the red centre is keyed out like the cloth');
  assert.equal(out.data[3], 255, 'the emblem stays');
  const kept = liftEmblem(img, { keep: 0.2 });
  assert.equal(kept.data[(3 * 7 + 3) * 4 + 3], 255, 'a kept centre stays whole');
});

test('the strip shows its figures in the alert counters\' face, and every written value fits its box in that face (K174, the fourteenth build)', async () => {
  // the alerts beside the strip count in hoi_16mbs; the strip's text is no larger
  assert.equal(AOAZ_FONT.face, 'hoi_16mbs');
  assert.match(readFileSync(new URL('../../interface/alerts.gui', import.meta.url), 'utf8'), /name = "alert_counter_value"[\s\S]*?font = "hoi_16mbs"/);
  const glyph = new Map();
  for (const l of readFileSync(new URL(`../../gfx/fonts/${AOAZ_FONT.face}.fnt`, import.meta.url), 'utf8').split(/\r?\n/)) { const m = /^char id=(\d+).*?width=(\d+).*?xoffset=(-?\d+).*xadvance=(-?\d+)/.exec(l); if (m) glyph.set(Number(m[1]), { w: Number(m[2]), xo: Number(m[3]), a: Number(m[4]) }); }
  // a text's ink end (its last glyph's drawn extent), where the engine cuts it
  const width = s => { const g = [...s].map(c => glyph.get(c.codePointAt(0)) ?? { w: 0, xo: 0, a: 0 }); return g.slice(0, -1).reduce((a, x) => a + x.a, 0) + Math.max(g.at(-1).a, g.at(-1).xo + g.at(-1).w); };
  // the age on the Chronicle's plate: centred between the plate's left diamond (to its column 12) and the new-entry jewel, 6 px clear of
  // each (the fourteenth build: the jewel touched the 8)
  const { AOAZ_AGE_TEXT, AOAZ_NEW } = await import('./modules/ui.mjs'), age = width('4A 1748'), room = AOAZ_AGE_TEXT.w;
  assert.equal(AOAZ_AGE_TEXT.x + AOAZ_AGE_TEXT.w, AOAZ_LAYOUT.age[1] - AOAZ_NEW, 'the room ends where the jewel starts');
  // with the x10 bar on (the shipped bar) the age stands on the lower arm's label in the x10 face, and ui_topbar_b13.test.mjs measures that
  // box; the 76 px plate's room is the bar's without x10
  if (!X10_ON) assert.ok((room - age) / 2 >= 6, `"4A 1748" is ${age} px in a ${room} px room: ${(room - age) / 2} px either side`);
  // a written value: its colour codes dropped, a number shown as three digits; a value that names another text is that text's business
  const shown = t => t.replace(/§./g, '').replace(/\[\?[^\]]*\]/g, '999');
  const box = AOAZ_LAYOUT.meterW - 36;
  for (const m of Object.values(aoazMeters())) for (const [, t] of m.value ?? []) {
    if (/\[(?!\?)/.test(t)) continue;
    assert.ok(width(shown(t)) <= box, `"${shown(t)}" is ${width(shown(t))} px in a ${box} px box`);
  }
  // the slots closed up 4 px apart, the panel button last, inside the strip
  const L = AOAZ_LAYOUT;
  assert.deepEqual([L.meters[0] - (L.age[0] + L.age[1]), L.meters[1] - (L.meters[0] + L.meterW), L.meters[2] - (L.meters[1] + L.meterW), L.panel - (L.meters[2] + L.meterW)], [4, 0, 0, 4]);
  assert.equal(L.gd, undefined, 'the Gathering Dark has no slot in the strip (K186: one meter, one place)');
  assert.ok(L.panel + 24 + 4 === L.w);
});
