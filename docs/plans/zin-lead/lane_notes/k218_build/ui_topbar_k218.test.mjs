// Tests of modules/ui_topbar_k218.mjs: the K218 bar's switch, its layout at the three screen widths (nothing overlapping, the body within
// the bar's 92 px, the values evenly spaced at 1280, each sign outside its label's left end, every window button in its seat) and its
// override applied to the base game's topbar.gui and alerts.gui (every element it names exists there).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GAME } from '../lib/paths.mjs';
import { K218, k218Geometry, k218Overlaps, k218Overrides, k218Sizes, k218Strip, k218Fonts } from './ui_topbar_k218.mjs';
import { BASE } from './ui_topbar.mjs';
import { setElementKey, replaceElementKey, insertAfterElement } from './ui_military.mjs';

test('the K218 bar is behind its own switch, off', () => {
  assert.equal(K218.on, false);
});

test('nothing on the K218 bar overlaps at 1280, 1600 and 1920', () => {
  for (const W of [1280, 1600, 1920]) assert.deepEqual(k218Overlaps(W), [], `at ${W}`);
});

test('the bar\'s body stays within 92 px; only the corner hangs deeper', () => {
  const G = k218Geometry(1600);
  assert.ok(G.housing.h <= 92 && G.beam.h <= 46);
  for (const s of G.tier.seats) assert.ok(s.y + s.h <= 92, s.key);
  for (const p of G.tier.posts) assert.ok(p.y + p.h <= 92);
  assert.ok(G.tier.scroll.y + G.tier.scroll.h <= 92);
  assert.ok(G.plate.y + G.plate.h <= 92);
  for (const v of G.values) assert.ok(v.label.y + v.label.h <= G.beam.h, v.key);
  assert.ok(G.corner.h > 92 && G.corner.h <= 192, `the corner is ${G.corner.h}`);
});

test('the seven watched values stand evenly at 1280, each sign outside its label\'s left end and overlapping it', () => {
  const G = k218Geometry(1280), centres = K218.values.items.map(v => (v.anchor === 'right' ? 1280 : v.anchor === 'centre' ? 640 : 0) + v.centre);
  const steps = centres.slice(1).map((c, i) => c - centres[i]);
  assert.ok(steps.every(s => s === steps[0]), `steps ${steps}`);
  for (const v of G.values) {
    assert.ok(v.sign.sx < v.label.sx && v.sign.sx + v.sign.s > v.label.sx, `${v.key}: the sign overlaps the label's left end`);
    assert.ok(v.text.sx >= v.sign.sx + v.sign.s && v.text.sx + v.text.w <= v.label.sx + v.label.w, `${v.key}: the figure is inside the label, clear of the sign`);
  }
  for (const l of G.plate.lesser) assert.ok(l.sign.ax < l.label.ax && l.sign.ax + l.sign.s > l.label.ax, l.key);
});

test('every window button has its own seat, in the four groups, and the tier ends before the hanging plate at 1280', () => {
  const G = k218Geometry(1280), keys = G.tier.seats.map(s => s.key);
  assert.deepEqual([...keys].sort(), Object.keys(BASE.layout.buttons.elements).sort());
  assert.equal(new Set(G.tier.seats.map(s => s.group)).size, 4);
  assert.equal(G.tier.posts.length, 4);
  assert.ok(G.tier.end + 8 <= G.plate.sx, `the tier ends at ${G.tier.end}, the plate starts at ${G.plate.sx}`);
  assert.ok(G.plate.sx + G.plate.w + 8 <= G.corner.sx);
});

test('the alert row ends before the tier\'s scroll at 1280 and before the hanging plate at 1600 and 1920', () => {
  const g = k218Geometry(1280), last = g.alerts[g.alerts.length - 1];
  assert.ok(last.x + last.w <= g.tier.scroll.x + g.tier.scroll.w);
  for (const W of [1600, 1920]) { const G = k218Geometry(W), l = G.alerts[G.alerts.length - 1]; assert.ok(l.x + l.w <= G.plate.sx, `at ${W}`); }
});

test('the K218 override applies to the base game files: every element it names exists', () => {
  const O = k218Overrides(BASE);
  for (const [rel, o] of Object.entries(O)) {
    let text = readFileSync(`${GAME}/${rel}`, 'latin1');
    for (const [name, values] of Object.entries(o.setRaw ?? {})) for (const [k, v] of Object.entries(values)) text = setElementKey(text, name, k, v, true);
    for (const [name, values] of Object.entries(o.replace ?? {})) for (const [k, v] of Object.entries(values)) text = replaceElementKey(text, name, k, v);
    for (const [name, values] of Object.entries(o.raw ?? {})) for (const [k, v] of Object.entries(values)) text = replaceElementKey(text, name, k, v, true);
    for (const ins of o.insertAfter ?? []) text = insertAfterElement(text, ins.after, ins.lines.join('\n'));
    assert.ok(text.length > 0);
  }
  const tb = O['interface/topbar.gui'];
  // a window takes its orientation bare (the b33 engine fact); text boxes and icons take it quoted in upper case
  for (const w of ['cp', 'land', 'navy', 'air']) assert.equal(tb.raw[w].Orientation, 'UPPER_RIGHT');
  for (const l of tb.insertAfter[0].lines.filter(l => /Orientation/.test(l))) assert.match(l, /Orientation = "(UPPER_LEFT|CENTER_UP|UPPER_RIGHT)"/);
});

test('every label, hit area and face the layout names is made', () => {
  const O = k218Overrides(BASE)['interface/topbar.gui'], made = new Set(k218Sizes().labels.map(([w, h]) => `GFX_zin_tb_k218_label_${w}x${h}`));
  for (const l of O.insertAfter[0].lines) { const m = /"(GFX_zin_tb_k218_label_\d+x\d+)"/.exec(l); if (m) assert.ok(made.has(m[1]), m[1]); }
  const S = k218Strip();
  assert.ok(k218Sizes().clears.some(([w, h]) => S.age.hit === `GFX_zin_tb_k218_clear_${w}x${h}`));
  const faces = new Set(k218Fonts().map(f => f.name));
  for (const f of [K218.values.face, K218.plate.face, S.face, S.gd.figure.face]) assert.ok(faces.has(f), f);
  for (const f of k218Fonts()) for (const c of ['0', 'Y', 'H', 'W', 'T']) assert.deepEqual(f.textcolors[c].vanilla, K218.inkCodes.dark, `${f.name} ${c}`);
});
