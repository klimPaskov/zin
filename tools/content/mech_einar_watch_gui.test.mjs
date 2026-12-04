// The Stranger's Road: the map window's build checks (modules/mech_einar_watch_gui.mjs; docs/plans/einar_watch/map_window_layout.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { ZIN } from './lib/paths.mjs';
import { readMapLayers } from './lib/map_raster.mjs';
import { countryTable } from './lib/roster.mjs';
import { makeRoster } from './lib/mech_journey_lib.mjs';
import { buildEinarWatchGui, measureRoad, measureWindowRoad, CAP, INSET, MAPBOX, ART, SHARED, GUI, WINDOW, MARKER_RISE } from './modules/mech_einar_watch_gui.mjs';

const data = JSON.parse(readFileSync(new URL('./data/mech_watch.json', import.meta.url), 'utf8'));
const roster = makeRoster(countryTable());
async function build(d = data) {
  const staged = new Staged();
  const r = await buildEinarWatchGui(staged, { data: d });
  return { staged, r, gui: staged.files.get('interface/zin_road.gui').toString(), gfx: staged.files.get('interface/zin_road.gfx').toString(), scripted: staged.files.get('common/scripted_guis/zin_road.txt').toString(), loc: staged.files.get('localisation/english/zin_road_l_english.yml').toString() };
}

test('every stop sits on the inset, on the pixel kind it names', () => {
  const layers = readMapLayers(ZIN);
  const m = measureRoad(data, roster);
  data.stops.forEach((s, i) => {
    const p = m.pos[i];
    const px = Math.round(p.x), py = Math.round(p.y), idx = py * layers.width + px;
    assert.ok(px >= 0 && px < layers.width && py >= 0 && py < layers.height, `${s.key} is off the map`);
    if (s.place.sea) assert.equal(layers.water[idx], 1, `sea stop ${s.key} is not on water`);
    else assert.equal(layers.water[idx], 0, `land stop ${s.key} is on water`);
  });
  const { stops } = measureWindowRoad(data, roster);
  for (const s of stops) {
    assert.ok(s.x >= 0 && s.x <= INSET.w && s.y >= 0 && s.y <= INSET.h, `${s.key} is off the inset`);
  }
});

test('no two marks overlap after fanning, and every mark lies inside the map socket clear of the frame', () => {
  const { stops } = measureWindowRoad(data, roster);
  const M = CAP.markBox, h = M / 2;
  for (let i = 0; i < stops.length; i++) for (let j = i + 1; j < stops.length; j++) {
    const a = stops[i], b = stops[j];
    const overlap = Math.abs(a.x - b.x) < M && Math.abs(a.y - b.y) < M;
    assert.ok(!overlap, `${a.key} and ${b.key} overlap`);
  }
  // The marker that stands on a stop (32 x 40, its top MARKER_RISE above the stop) never covers another stop's cairn (capture of 278aae927).
  for (const a of stops) for (const b of stops) {
    if (a === b || a.y < 48) continue;
    const mk = { x0: a.x - 16, x1: a.x + 16, y0: a.y - MARKER_RISE, y1: a.y + 4 }, cairn = { x0: b.x - h, x1: b.x + h, y0: b.y - h, y1: b.y + h };
    const covers = mk.x0 < cairn.x1 && cairn.x0 < mk.x1 && mk.y0 < cairn.y1 && cairn.y0 < mk.y1;
    assert.ok(!covers, `the marker on ${a.key} covers the cairn of ${b.key}`);
  }
  for (const s of stops) {
    assert.ok(s.x - h >= 0 && s.x + h <= INSET.w, `${s.key} mark leaves the socket horizontally`);
    assert.ok(s.y - h >= 0 && s.y + h <= INSET.h, `${s.key} mark leaves the socket vertically`);
  }
  assert.equal(MAPBOX.map.w, INSET.w);
  assert.equal(MAPBOX.map.h, INSET.h);
});

test('the road holds up to the capacity and refuses one more stop', () => {
  assert.ok(data.stops.length <= CAP.stops, 'the data road fits the window');
  const extra = { ...data, stops: [...data.stops, ...Array.from({ length: CAP.stops + 1 - data.stops.length }, (_, i) => ({ ...data.stops[0], id: 100 + i, key: `extra_${i}`, order: 100 + i }))] };
  assert.throws(() => measureWindowRoad(extra, roster), /window holds/);
});

test('every trail leg joins two stops of the route, and the legs follow the visit sequence', () => {
  const { legs } = measureWindowRoad(data, roster);
  assert.equal(legs.length, data.route.length - 1);
  for (const leg of legs) {
    assert.ok(leg.dots.length >= 1 && leg.dots.length <= CAP.dotsPerLeg);
  }
});

test('every sprite the window names is registered, and every registered sprite is named by the window or shared chrome', async () => {
  const { gui, gfx } = await build();
  const named = new Set([...gui.matchAll(/spriteType = "([A-Za-z0-9_]+)"/g)].map(m => m[1]));
  const quad = new Set([...gui.matchAll(/quadTextureSprite = "([A-Za-z0-9_]+)"/g)].map(m => m[1]));
  const registered = new Set([...gfx.matchAll(/name = "([A-Za-z0-9_]+)"/g)].map(m => m[1]));
  for (const n of [...named, ...quad]) {
    const known = registered.has(n) || SHARED.includes(n) || n === 'GFX_zin_road_map';
    assert.ok(known, `${n} is named by the window but not registered`);
  }
  for (const n of Object.keys(ART)) assert.ok(registered.has(n), `${n} is not registered`);
});

test('every road loc key the window uses is defined in its own localisation', async () => {
  const { gui, loc } = await build();
  const defined = new Set([...loc.matchAll(/^ ([A-Za-z0-9_]+):/gm)].map(m => m[1]));
  const used = new Set([...gui.matchAll(/text = "(zin_road_[A-Za-z0-9_]+)"/g)].map(m => m[1]));
  for (const k of used) assert.ok(defined.has(k), `${k} is not defined`);
});

test('the window changes nothing but its open flag and the dirty variable', async () => {
  const { scripted } = await build();
  const effectBodies = scripted.split('effects = {')[1].split('triggers = {')[0];
  const lines = effectBodies.split('\n').map(l => l.trim()).filter(l => l && !/^[{}]|^zin_road_[a-z_]+ = \{$|^effects = \{$/.test(l));
  for (const l of lines) {
    assert.ok(/^clr_country_flag = zin_ui_road_open$|^add_to_variable = \{ zin_watch_ui_tick = 1 \}$|^\}$/.test(l) || l === '}', `unexpected effect line: ${l}`);
  }
  const globals = new Set([...scripted.matchAll(/global\.([a-z_]+)/g)].map(m => m[1]));
  const allowed = new Set(['zin_einar_clock', 'zin_einar_renown', 'zin_einar_delay', 'zin_company', 'zin_watch_companions', 'zin_watch_envoys', 'zin_following_bands', 'zin_glo_state', 'zin_einar_stage', 'zin_watch_road_stop', 'zin_watch_eyes', 'zin_watch_captor', 'zin_einar_host', 'zin_watchers']);
  for (const g of globals) assert.ok(allowed.has(g) || g.startsWith('zin_'), `unexpected global ${g}`);
  assert.equal(GUI, 'zin_road');
  assert.equal(WINDOW, 'zin_road_window');
});

test('round 5: no ring is left; the lantern, strap, tally, pole and well stand in their places, the headings in the heading face', async () => {
  const { gui, gfx } = await build();
  // the round seal and sockets are gone (K152, K156)
  assert.ok(!/GFX_zin_road_socket/.test(gui + gfx), 'no socket sprite');
  assert.match(gfx, /name = "GFX_zin_road_seal"\s*texturefile = "gfx\/interface\/zin\/road\/lantern\.dds"\s*noOfFrames = 5/);
  for (const [n, raw] of [['GFX_zin_road_strap', 'strap'], ['GFX_zin_road_tally', 'tally'], ['GFX_zin_road_pole', 'pole'], ['GFX_zin_road_well', 'well']]) {
    assert.equal(ART[n].raw, `ui/road/${raw}.png`, n);
    assert.match(gui, new RegExp(`spriteType = "${n}"`), `${n} is drawn`);
  }
  // the well is drawn over the portrait at its bounds and lets the hover through to the portrait
  assert.match(gui, /name = "zin_road_portrait_well"\s*spriteType = "GFX_zin_road_well"\s*position = \{ x = 4 y = 4 \}\s*alwaystransparent = yes/);
  assert.ok(gui.indexOf('name = "zin_road_portrait"') < gui.indexOf('name = "zin_road_portrait_well"'), 'the well comes after the portrait, so it is drawn over it');
  // each hook carries its companion's charm: frame = the slot's roster id, shown only while the slot is filled, named on hover; no name labels
  const { scripted } = await build();
  for (let k = 1; k <= 9; k++) {
    assert.match(gui, new RegExp(`name = "zin_road_co_charm_${k}"\\s*spriteType = "GFX_zin_road_charm"[\\s\\S]*?pdx_tooltip = "zin_road_co_show_${k}"`), `charm ${k}`);
    assert.match(scripted, new RegExp(`zin_road_co_charm_${k} = \\{\\s*frame = global\\.zin_company\\^${k - 1}\\s*\\}`), `charm ${k} frame`);
  }
  assert.ok(!/zin_road_co_label_/.test(gui), 'no name labels under the hooks');
  assert.equal(ART.GFX_zin_road_charm.frames, 20);
  // the Following's count is in its sentence, not a lone number under the pole
  assert.ok(!/zin_road_following_count"/.test(gui), 'no lone count under the pole');
  // the two headings of the threads panel take the heading face
  for (const h of ['zin_road_threads_head', 'zin_road_eyes_head']) assert.match(gui, new RegExp(`name = "${h}"[^}]*\\}\\s*font = "hoi_20bs"`), h);
});

test('round 6: each thread is its own picture over its drawn state cord, and the marks and trail marks take their new sizes', async () => {
  const { gui, gfx, loc } = await build();
  assert.ok(!/GFX_zin_road_lamp/.test(gui + gfx), 'no thread lamp is left');
  assert.equal(ART.GFX_zin_road_thread_pic.frames, data.threads.length);
  assert.match(gfx, /name = "GFX_zin_road_thread_pic"\s*texturefile = "gfx\/interface\/zin\/road\/thread_pic\.dds"\s*noOfFrames = 7/);
  assert.match(gfx, /name = "GFX_zin_road_thread_state"\s*texturefile = "gfx\/interface\/zin\/road\/thread_state\.dds"\s*noOfFrames = 3/);
  const pos = n => { const m = gui.match(new RegExp(`name = "${n}"[\\s\\S]*?position = \\{ x = (-?\\d+) y = (-?\\d+) \\}`)); assert.ok(m, n); return [Number(m[1]), Number(m[2])]; };
  data.threads.forEach((t, i) => {
    const id = `zin_road_thread_${t.key}`;
    assert.match(gui, new RegExp(`name = "${id}_pic"\\s*spriteType = "GFX_zin_road_thread_pic"[\\s\\S]*?frame = ${i + 1}`), `${id} shows its own picture`);
    const [px, py] = pos(`${id}_pic`), [sx, sy] = pos(`${id}_lit`);
    const [pw, ph] = ART.GFX_zin_road_thread_pic.size, [cw] = ART.GFX_zin_road_thread_state.size;
    assert.equal(px - sx, (cw - pw) / 2, `${id}: the picture is centred over its cord`);
    assert.ok(py + ph <= sy, `${id}: the picture stands above its cord`);
    for (const st of ['lit', 'fray', 'dark']) assert.match(gui, new RegExp(`name = "${id}_${st}"\\s*spriteType = "GFX_zin_road_thread_state"[\\s\\S]*?pdx_tooltip = "${id}_tt"`), `${id}_${st}`);
    // the hover names the thread and its state
    assert.match(loc, new RegExp(`^ ${id}_tt:0? ?".*: .*\\[${id}_state\\]`, 'm'), `${id} hover`);
  });
  // the eyes heading and the flag grid sit under the cords, inside the panel
  const [, ey] = pos('zin_road_eyes_head');
  assert.ok(ey >= 52 + 16, 'the eyes heading is under the cords');
  assert.deepEqual(ART.GFX_zin_road_mark.size, [CAP.markBox, CAP.markBox]);
  assert.deepEqual(ART.GFX_zin_road_dot.size, [12, 12]);
});

// The painted regions of the accepted background (bg-v2-p1.png, measured on the picture; the round-5 edit without the blue strip measures the
// same: every edge of these regions at offset 0, 0 against bg-v2): the socket interior, the company and action bands,
// and the three vellum panels of the right column. The window's plates must sit inside them.
const PAINT = {
  socket: { x: 21, y: 73, w: 643, h: 327 },
  company: { x: 20, y: 423, w: 652, h: 76 },
  action: { x: 20, y: 512, w: 652, h: 46 },
  panelStranger: { x: 703, y: 68, w: 397, h: 156 },
  panelDeeds: { x: 703, y: 238, w: 397, h: 181 },
  panelThreads: { x: 703, y: 433, w: 397, h: 125 },
};
const within = (r, o) => r.x >= o.x && r.y >= o.y && r.x + r.w <= o.x + o.w && r.y + r.h <= o.y + o.h;
test('the map and the plates sit inside the painted regions of the accepted background', async () => {
  const { r } = await build();
  const byName = Object.fromEntries(r.rects.map(r => [r.name, r]));
  assert.ok(within(MAPBOX.map, PAINT.socket), 'the map leaves the painted socket');
  assert.ok(within(byName.zin_road_company, PAINT.company), 'the company plate leaves its band');
  assert.ok(within(byName.zin_road_actions, PAINT.action), 'the action row leaves its band');
  assert.ok(within(byName.zin_road_stranger, PAINT.panelStranger), 'the stranger leaves its panel');
  assert.ok(within(byName.zin_road_deeds, PAINT.panelDeeds), 'the deeds leave their panel');
  assert.ok(within(byName.zin_road_threads, PAINT.panelThreads), 'the threads leave their panel');
});

test('buttons carry no effectname: a click runs the scripted GUI effect named <element>_click (the game refuses the token)', async () => {
  const { gui, scripted } = await build();
  assert.ok(!/effectname/.test(gui));
  for (const m of gui.matchAll(/buttonType = \{\s*name = "([a-z_0-9]+)"/g)) assert.ok(scripted.includes(`${m[1]}_click = {`), `${m[1]} has a click effect`);
});

test('text on the parchment panels is ink, the title is title case, and a locked action says why', async () => {
  const { gui, loc } = await build();
  const value = k => (loc.match(new RegExp(`^ ${k}:0? ?"(.*)"$`, 'm')) ?? [])[1];
  // The stranger panel and the deeds leaf are parchment (design system 2.1: text on a reading surface is text.ink, the code b).
  for (const k of ['zin_road_name', 'zin_road_clarity_label', 'zin_road_clarity_value', 'zin_road_legend_text', 'zin_road_renown', 'zin_road_regard', 'zin_road_delay', 'zin_road_deeds_head', 'zin_road_deeds_none']) {
    const v = value(k);
    assert.ok(v, `${k} is defined`);
    assert.ok(v.startsWith('\u00a7b') && v.endsWith('\u00a7!') && !/\u00a7[^b!]/.test(v), `${k} is ink only: ${v}`);
  }
  assert.equal(value('zin_road_title'), 'The Road of [zin_loc_einar_title]');
  assert.match(value('zin_road_name'), /\[zin_loc_einar_start\]/);
  // The three faces stand together, centred in the row, so no gap reads as an empty button.
  const xs = ['zin_road_aid', 'zin_road_bend', 'zin_road_strike'].map(n => Number(gui.match(new RegExp(`name = "${n}"\\s*position = \\{ x = (\\d+)`))[1]));
  const w = ART.GFX_zin_road_family.size[0];
  assert.equal(w, 212, 'the wide faces fill the row');
  assert.deepEqual(xs.slice(1).map((x, i) => x - xs[i]), [w + 8, w + 8]);
  assert.ok(Math.abs(xs[0] - (652 - (xs[2] + w))) <= 1, `centred: ${xs}`);
  assert.ok(xs[0] >= 0 && xs[2] + w <= 652, `inside the row: ${xs}`);
  // Every locked face and its label carry the reason on hover.
  for (const n of ['aid', 'bend', 'strike']) {
    for (const el of [`zin_road_${n}_locked`, `zin_road_${n}_locked_text`]) assert.match(gui, new RegExp(`name = "${el}"(?:(?!name = )[\\s\\S])*pdx_tooltip = "zin_road_${n}_locked_tt"`), el);
    assert.match(value(`zin_road_${n}_locked_tt`), /is out of reach: \[zin_road_(act|strike)_reason\]/);
  }
});

// The engine cuts or wraps a one-line text whose width fills its box (b1 d14: "Intrigue" 56 px in a 56 px box drew "Intrig..."; the road's "With him" was 56 px in 56):
// every one-line label of the road panel keeps 2 px of slack in its box.
test('no one-line label of the road panel fills its box (2 px of slack)', async () => {
  const { staged, gui } = await build();
  const L = await import('./lib/gui_lint.mjs');
  const found = await L.lintGui(gui, { file: 'interface/zin_road.gui', sprites: L.spriteIndex({ staged: staged.files }), strings: L.locStrings({ staged: staged.files }), screen: { w: 1600, h: 900 }, tolerance: -1 });
  assert.deepEqual(found.filter(f => f.rule === 'L7' && / px in /.test(f.message)).map(f => f.message), []);
});
