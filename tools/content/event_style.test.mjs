// The event style gate and the canon look sheet (owner answers 204 and 221): rows A (the shipped event art) and B (the approved
// first ten, as the sheets event-001 to 003) pass the gate, the six refused sheets of row C fail it on at least two rules (from their
// measures in event_style_221.json), a dark grey panel and four copies of one picture fail, and a named figure is found in a scene or
// in its event's own text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { styleFails, panelStyle, judgeStyle, STYLE_GATE } from './lib/event_style.mjs';
import { figureAnchors, STYLE_REFS } from './assets_bulk/event_sheets.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const json = p => JSON.parse(readFileSync(path.join(ROOT, p), 'utf8'));
const sheets = json('docs/plans/assets_bulk/event_sheets.json').sheets;
const firstSheet = s => sheets.find(x => x.sheet === s).keys.map(k => ({ key: k, buf: readFileSync(path.join(ROOT, 'docs/plans/assets_bulk/event_style', `${k}.png`)) }));
const rowA = ['court_feast', 'einar_landfall', 'beat_dragon_pact', 'beat_forest_bearer'].map(k => ({ key: k, buf: readFileSync(path.join(ROOT, 'art/source/events', `${k}.png`)) }));

test('the approved first ten and the shipped event art pass the style gate', async () => {
  for (const s of ['event-001', 'event-002', 'event-003']) assert.deepEqual((await styleFails(firstSheet(s))).fails, [], s);
  assert.deepEqual((await styleFails(rowA)).fails, []);
});

test('the six refused sheets fail at least two sheet rules', () => {
  const cal = json('docs/plans/assets_bulk/event_style_221.json');
  assert.equal(cal.rowC.length, 6);
  for (const r of cal.rowC) assert.ok(judgeStyle(r.panels).filter(f => /^style:/.test(f)).length >= 2, r.sheet);
  for (const m of cal.rowA) assert.deepEqual(judgeStyle([m]), [], m.key);
  // The brown first ten of answer 221 (b116 v1) fails the colour counterweight.
  assert.equal(cal.rowBrown.length, 3);
  for (const r of cal.rowBrown) assert.ok(judgeStyle(r.panels).some(f => /colours are alike|clear, strong colour/.test(f)), r.sheet);
});

test('a dark grey panel and four copies of one picture fail', async () => {
  const dark = await sharp({ create: { width: 420, height: 352, channels: 3, background: { r: 20, g: 19, b: 18 } } }).png().toBuffer();
  const m = await panelStyle(dark);
  assert.ok(m.score < STYLE_GATE.scoreMin);
  const same = await styleFails([0, 1, 2, 3].map(i => ({ key: `copy${i}`, buf: rowA[0].buf })));
  assert.ok(same.fails.some(f => /share one composition/.test(f)));
});

test('the style anchors mix rows A and B, and named figures are found in scenes and event text', () => {
  assert.ok(STYLE_REFS.some(r => r.startsWith('art/source/events/')));
  assert.ok(STYLE_REFS.some(r => r.startsWith('docs/plans/assets_bulk/event_style/')));
  const a = figureAnchors(['A tall man in a white robe commands the hall. [zin_loc_deliverer] showed himself.', 'Varner and Golbran at dawn.']);
  assert.deepEqual(a.map(x => x.name).sort(), ['Aurevan', 'Golbran', 'Varner']);
  assert.match(a.find(x => x.name === 'Aurevan').look, /never old/);
});
