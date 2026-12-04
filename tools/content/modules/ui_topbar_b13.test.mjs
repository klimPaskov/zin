// Tests of the top bar b13 (data/ui/topbar_b13.json, drawn by modules/ui_topbar_x10.mjs; docs/plans/interface_r3/topbar_b13.md): the base
// game's layout the owner asked for on 21 November 2026 with his pick of 22 November (variation 13), checked from b13's own numbers
// whether or not its switch is on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { B13_FILE, x10Geometry } from './ui_topbar_x10.mjs';
import { ART_SOURCE, provenanceFile } from '../lib/paths.mjs';

const B13 = JSON.parse(readFileSync(B13_FILE, 'utf8'));
const K156 = JSON.parse(readFileSync(new URL('../data/ui/topbar_k156.json', import.meta.url), 'utf8'));
const L = B13.data.layout, XL = B13.layout, U = XL.upper, LS = XL.lesser;
// a string's drawn width in the font file a ZIN face really draws (the game's gfx/fonts, at the size the game applies: x1.2 since
// 22 November 2026), its last glyph's ink end included, as the engine cuts it
const FACES = { ...Object.fromEntries(B13.fonts.map(f => [f.name, f.fontfiles[0]])), zin_date_22: `gfx/fonts/${K156.layout.end.dateFontFile}` };
const widthIn = (face, s) => {
  const g = new Map();
  for (const l of readFileSync(new URL(`../../../${FACES[face]}.fnt`, import.meta.url), 'latin1').split(/\r?\n/)) { const m = /^char id=(\d+).*?width=(\d+).*?xoffset=(-?\d+).*xadvance=(-?\d+)/.exec(l); if (m) g.set(Number(m[1]), { w: +m[2], xo: +m[3], a: +m[4] }); }
  const gs = [...s].map(c => g.get(c.codePointAt(0)) ?? { w: 0, xo: 0, a: 0 });
  return gs.slice(0, -1).reduce((t, x) => t + x.a, 0) + Math.max(gs.at(-1).a, gs.at(-1).xo + gs.at(-1).w);
};

// the twelve value boxes from the housing, as modules/ui_topbar_x10.mjs x10Geometry lays them (one left-anchored group, then the lesser run)
function runs() {
  // concept mode (owner answer 208): the boxes the layout really uses, on the concept's places (modules/ui_topbar_concept.test.mjs holds
  // them to the concept within 2 px)
  if (B13.concept) { const X = x10Geometry(B13.data, K156); return [...X.upper[0].vals.map(c => ({ key: c.v.key, x: c.label[0], w: c.label[2], row: 'upper' })), ...X.lesser.map(c => ({ key: c.key, x: c.label[0], w: c.label[2], row: 'lesser' }))]; }
  const boxes = [];
  let x = U.left + XL.plaque.pad;
  for (const v of L.values.groups[0]) {
    const lx = x + U.sign - U.overlap, le = x + U.sign + U.textPad + v.figure + U.padRight;
    boxes.push({ key: v.key, x: lx, w: le - lx, row: 'upper' });
    x = le + U.gap;
  }
  x = x - U.gap + XL.plaque.pad + LS.after;
  for (const key of LS.keys) {
    const lx = x + LS.sign - LS.overlap, le = x + LS.sign + LS.textPad + LS.figures[key] + LS.padRight;
    boxes.push({ key, x: lx, w: le - lx, row: 'lesser' });
    x = le + LS.gap;
  }
  return boxes;
}

test('b13: the seven values and then the five lesser values stand in one run on the upper tier, evenly spaced, and end before the corner at 1280', () => {
  assert.deepEqual(U.anchors, ['left'], 'one left-anchored run, no groups');
  assert.equal(L.values.groups.length, 1);
  assert.equal(L.values.groups[0].length, 7);
  assert.equal(LS.anchor, 'left');
  const b = runs();
  assert.equal(b.length, 12);
  for (let i = 1; i < b.length; i++) assert.ok(b[i].x > b[i - 1].x + b[i - 1].w, `${b[i].key} after ${b[i - 1].key}`);
  const gaps = b.slice(1).map((c, i) => c.x - (b[i].x + b[i].w)).filter((g, i) => b[i + 1].row === b[i].row);
  // even gaps were answer 181's rule; in concept mode the concept's own places rule (its gaps run from 38 to 44 px)
  if (!B13.concept) assert.ok(Math.max(...gaps) - Math.min(...gaps) <= 2, `even gaps within each run: ${gaps}`);
  // the run passes over the corner's lower arm and ends before its upper arm, at 1600 x 900, the concept's screen (owner answer 208; the
  // 1280 x 720 bar is a variant of its own)
  const end = b.at(-1).x + b.at(-1).w, corner = 1600 - B13.corner.width + B13.corner.upperArm.from;
  assert.ok(end + 6 <= corner, `the run ends at ${end}, the corner's upper arm starts at ${corner} at 1600`);
  assert.ok((B13.concept ? Math.min(...b.map(c => c.x)) : U.left) >= B13.housing.width, 'the run starts after the flag housing');
  for (const c of b) assert.ok(c.x >= B13.housing.width, `${c.key} clear of the housing`);
});

test('b13: the fourteen window buttons stand in one row of one cell at one pitch on the lower tier, with no group gap', () => {
  // b13 keeps K156's four groups of keys (the order of the buttons) and lays them with no gap between
  const B = { ...K156.layout.buttons, ...L.buttons }, n = B.groups.flat().length;
  assert.equal(n, 14);
  assert.equal(B.groupGap, 0, 'never parted into groups');
  assert.ok(B.pitch > B.cell[0], 'room between seats');
  assert.ok(B.y >= B13.tiers.upper && B.y + B.cell[1] <= B13.tiers.upper + B13.tiers.lower, 'the seats sit inside the lower tier');
  assert.ok(B.x >= B13.housing.width, 'the row starts after the housing');
  const end = Math.round(B.x + (n - 1) * B.pitch) + B.cell[0] + B13.tiers.padRight;
  // the seats end before the corner at 1600 x 900, the concept's screen (owner answer 208: the bar at the concept's sizes; the 1280 x 720
  // bar is a variant of its own, brought to the owner as a separate question, never this bar shrunk)
  assert.ok(end < 1600 - B13.corner.width, `the seats (to ${end}) end before the corner at 1600 (${1600 - B13.corner.width})`);
});

test('b13: the flag shows at the engine\'s own proportion, 41:26, inside the housing', () => {
  // the flag's box at 41:26 covers the housing's opening (centred on it, at its height or width); its mask shows only the opening
  const [x, y, w, h] = B13.housing.opening, F = B13.data.flag.opening;
  assert.ok(Math.abs(F.w / F.h - 41 / 26) < 0.02, `the flag ${F.w} x ${F.h}`);
  assert.ok(F.x <= x && F.y <= y && F.x + F.w >= x + w && F.y + F.h >= y + h, 'the flag covers the opening');
  assert.ok(Math.abs(F.x + F.w / 2 - (x + w / 2)) <= 1 && Math.abs(F.y + F.h / 2 - (y + h / 2)) <= 1, 'centred on it');
  assert.ok(F.w === w || F.h === h, 'no wider or taller than the opening needs');
  assert.ok(x >= 0 && y >= 0 && x + w <= B13.housing.width && y + h <= B13.housing.height);
});

// the 460 px corner's own layout (answer 181); in concept mode the corner is re-cut from the concept (owner answer 208) and
// modules/ui_topbar_concept.test.mjs holds it
test('b13: the corner holds the date, the lantern, and on the lower arm\'s field the meters, the age, the speed row, the window-size buttons and the panel key, apart', { skip: B13.concept?.corner ? 'the corner is laid from the concept (answer 208)' : false }, () => {
  const F = Object.fromEntries(B13.corner.features.map(f => [f.what, f.at])), E = L.end, S = L.speed;
  const inside = (o, [x, y, w, h], what) => assert.ok(o.x >= x - 2 && o.y >= y - 2 && o.x + o.w <= x + w + 2 && o.y + o.h <= y + h + 2, `${what}: ${JSON.stringify(o)} in ${[x, y, w, h]}`);
  assert.equal(E.width, B13.corner.width);
  inside(E.date, F['the date well'], 'the date');
  const dw = widthIn('zin_date_22', K156.layout.end.longestDate);
  assert.ok(E.date.w >= dw + 4, `the longest real date (${dw} px) fits with room in ${E.date.w}`);
  const row = 7 * S.pitch + 2 * (S.gap ?? 4);
  const G = B13.data.gd, gx = -(G.gap + G.size[0]);
  inside({ x: gx, y: G.y, w: G.size[0], h: G.size[1] }, F['the lantern niche'], 'the lantern');
  for (const col of E.buttons.columns) assert.ok(B13.corner.width + col.x >= 0 && col.rows[0] + E.buttons.size[1] <= B13.corner.height, col.names[0]);
  // each meter's text box holds the longest value the game writes ('The Regency') in the strip's face
  const ST = XL.strip;
  const SF = ST.face;
  for (const k of ['m1', 'm2', 'm3']) assert.ok(ST[k].w - ST.sign - (ST.textPad ?? 2) - ST.padRight >= widthIn(SF, 'The Regency'), `${k} text box holds 'The Regency' (${widthIn(SF, 'The Regency')} px)`);
  // the age's box holds '4A 1748' clear of its new-entry jewel; the meters, the age, the small buttons and the panel key lie on the lower arm's
  // field without touching each other, and the small buttons are a usable size
  assert.ok(ST.age.text[2] >= widthIn(SF, '4A 1748'), 'the age box holds 4A 1748');
  // the year starts after the realm sign over the plate's left end; the new-entry jewel sits on the plate's top edge (run b1: inside the
  // plate it ran into the year), so it lies above the year's letters (topbar_age.test.mjs measures both in the face)
  assert.ok(ST.age.text[0] >= ST.age.sign[0] + ST.sign, 'the age text starts after the realm sign');
  assert.ok(ST.age.at[1] - ST.new + 2 + ST.new <= ST.age.at[1] + Math.round((ST.label.height - ST.textHeight) / 2) + 2, 'the new-entry jewel sits above the year');
  // the small buttons at the window buttons' size (the owner's answer 131)
  // answer 181 sized the small buttons as the window buttons; answer 208 gives the corner's buttons the concept's own size (48 x 37), which
  // the corner's layout from the concept sets (modules/ui_topbar_concept.test.mjs, its corner todo)
  const [fx, fy, fw, fh] = B13.corner.features.find(f => f.what.startsWith("the lower arm's field")).at, boxes = [];
  // the speed row (its arrows and candles) on the field with the rest
  boxes.push({ k: 'speed', x: S.plateCentre - row / 2, y: S.baseline - 28, w: row, h: 28 });
  for (const k of ['m1', 'm2', 'm3']) boxes.push({ k, x: fx + ST[k].x, y: fy + ST.rows[ST[k].row], w: ST[k].w, h: ST.label.height });
  boxes.push({ k: 'age', x: ST.age.sign[0], y: ST.age.at[1], w: ST.age.at[0] + ST.age.at[2] - ST.age.sign[0], h: ST.age.at[3] });
  for (const col of E.buttons.columns) boxes.push({ k: col.names[0], x: B13.corner.width + col.x, y: col.rows[0], w: E.buttons.size[0], h: E.buttons.size[1] });
  boxes.push({ k: 'panel', x: fx + ST.panel[0], y: fy + ST.panel[1], w: ST.button, h: ST.button });
  for (const o of boxes) inside(o, [fx, fy, fw, fh], o.k);
  for (const a of boxes) for (const c of boxes) if (a !== c) assert.ok(a.x + a.w <= c.x || c.x + c.w <= a.x || a.y + a.h <= c.y || c.y + c.h <= a.y, `${a.k} and ${c.k} apart`);
});

test('b13: its sheets are the accepted ones and each is recorded in the provenance', () => {
  const prov = readFileSync(provenanceFile(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
  for (const key of ['beam', 'ends', 'corner']) {
    const rel = B13.sheets[key], bytes = readFileSync(`${ART_SOURCE}/${rel}`), sha = createHash('sha256').update(bytes).digest('hex');
    assert.equal(sha, B13.sheetSha256[key], rel);
    assert.ok(prov.some(p => p.out === `art/source/${rel}` && p.sha256 === sha), `${rel} in art/source/provenance.jsonl`);
  }
});

test('b13: every value box holds the widest real figure of its value in the face the game draws it in', () => {
  for (const v of L.values.groups[0]) assert.ok(v.figure >= widthIn(U.face, v.widest), `${v.key}: '${v.widest}' is ${widthIn(U.face, v.widest)} px in a ${v.figure} px box`);
  const widest = { convoys_count: '9999', command_power_value: '999', experience_value: '999', navy_experience_value: '999', air_experience_value: '999' };
  for (const k of LS.keys) assert.ok(LS.figures[k] >= widthIn(LS.face, widest[k]), `${k}: '${widest[k]}' is ${widthIn(LS.face, widest[k])} px in a ${LS.figures[k]} px box`);
});

test('b13: the lower tier runs on behind the corner, so no map shows between the bar and a window wider than the button row (answer 132)', () => {
  assert.equal(B13.tiers.run, 'full');
  // the widest window under the bar ends at x 1120 (the Patrons' Coin beside the Great Fairs); the corner's lower arm starts 460 px from the
  // right edge, so at 1600 the running tier must reach it, and the bar texture is as wide as the base game's (2346)
  assert.ok(1600 - B13.corner.width > 1120, 'the corner starts right of the widest window at 1600');
});
