// Values in text carry a colour (owner answer 194; lib/value_colours.mjs, data/ui/value_colours.json): the pass gives every bare
// [?variable] in prose the neutral gold, leaves coloured and self-coloured values and figure-only texts alone, and the tones stay apart
// from each other and from the plain text on dark grounds and, in their ink forms, on vellum, each above the contrast minimum.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { val, toneCode, bareValues, colourValues, applyValueColours, valueColourProblems, VALUE_COLOURS } from './lib/value_colours.mjs';
import { tokenRgb } from './modules/ui.mjs';

const json = rel => JSON.parse(readFileSync(new URL(rel, import.meta.url), 'utf8'));
const TC = json('./data/ui/textcolors.json'), PAIRS = json('./data/ui/text_contrast_pairs.json');

test('val and toneCode: the meter rule\'s tones (gold, amber, red) and a refusal of an unknown tone', () => {
  assert.equal(val('[?x|0]'), '§Y[?x|0]§!');
  assert.equal(val('Restless', 'warning'), '§ORestless§!');
  assert.equal(val('Defiant', 'crisis'), '§RDefiant§!');
  assert.equal(toneCode('safe'), 'Y');
  assert.throws(() => toneCode('good'), /no tone good/);
});

test('colourValues: a bare value in prose takes the neutral code, a following % inside it; coloured and signed values stay', () => {
  assert.deepEqual(colourValues('Craft stands at [?a|0] of [?b|0].'), { text: 'Craft stands at §Y[?a|0]§! of §Y[?b|0]§!.', wrapped: 2 });
  assert.equal(colourValues('Loyalty [?l|0]% this year').text, 'Loyalty §Y[?l|0]%§! this year');
  for (const t of ['Holds §Y[?a|0]§! seats', 'Holds §R[?a|0] seats§!', 'Changes by [?d|+0] a month', 'Changes by [?d|-1] a month', 'Stands at [?d|Y0] now', 'Rises by [?d|%G1]'])
    assert.equal(colourValues(t).wrapped, 0, t);
  // a text that is only figures is a figure box: its box sets it apart
  for (const t of ['[?global.gd|0]', '[?a|0] / [?b|0]', '£icon£ [?a|0]%', '\\n[?a|1]']) assert.deepEqual(bareValues(t), [], t);
  // a code closed before the value does not cover it
  assert.equal(colourValues('§YThe court§! holds [?a|0]').text, '§YThe court§! holds §Y[?a|0]§!');
});

test('applyValueColours and its gate: ZIN\'s own English files only (not other languages, not the base-game replacements, which keep the base game\'s codes for X9), the BOM, the line ends and the key shape kept', () => {
  const bom = '﻿', eng = 'localisation/english/zin_test_l_english.yml', fr = 'localisation/french/zin_test_l_french.yml';
  const files = new Map([
    [eng, Buffer.from(`${bom}l_english:\r\n zin_a: "Craft stands at [?a|0] of [?b|0]."\r\n zin_b:0 "[?c|0]"\r\n # a comment [?d]\r\n zin_c: "Plain prose"\r\n`)],
    [fr, Buffer.from(`${bom}l_french:\n zin_a: "Craft stands at [?a|0]."\n`)],
    ['localisation/replace/zin_base_l_english.yml', Buffer.from(`${bom}l_english:\n BASE_KEY: "Raised [?n|0] hosts"\n`)],
  ]);
  assert.equal(valueColourProblems(files).length, 2);
  const r = applyValueColours({ files });
  assert.deepEqual(r, { files: 1, keys: 1, wrapped: 2 });
  const out = files.get(eng).toString('utf8');
  assert(out.startsWith(bom) && out.includes('\r\n'));
  assert(out.includes(' zin_a: "Craft stands at §Y[?a|0]§! of §Y[?b|0]§!."\r\n zin_b:0 "[?c|0]"\r\n # a comment [?d]\r\n'));
  assert.deepEqual(valueColourProblems(files), []);
  assert.equal(files.get(fr).toString('utf8'), `${bom}l_french:\n zin_a: "Craft stands at [?a|0]."\n`, 'other languages are copied from the English later');
});

// CIEDE2000 between two sRGB colours
const lab = c => {
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const [r, g, b] = c.map(lin), f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116;
  const x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047, y = 0.2126 * r + 0.7152 * g + 0.0722 * b, z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
};
export function deltaE(c1, c2) {
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const [L1, a1, b1] = lab(c1), [L2, a2, b2] = lab(c2), Cb = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cb ** 7 / (Cb ** 7 + 25 ** 7))), a1p = (1 + G) * a1, a2p = (1 + G) * a2;
  const C1 = Math.hypot(a1p, b1), C2 = Math.hypot(a2p, b2), h1 = (deg(Math.atan2(b1, a1p)) + 360) % 360, h2 = (deg(Math.atan2(b2, a2p)) + 360) % 360;
  let dh = h2 - h1; if (C1 * C2 === 0) dh = 0; else if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;
  const dL = L2 - L1, dC = C2 - C1, dH = 2 * Math.sqrt(C1 * C2) * Math.sin(rad(dh / 2)), Lb = (L1 + L2) / 2, Cbp = (C1 + C2) / 2;
  const hb = C1 * C2 === 0 ? h1 + h2 : Math.abs(h1 - h2) <= 180 ? (h1 + h2) / 2 : h1 + h2 < 360 ? (h1 + h2 + 360) / 2 : (h1 + h2 - 360) / 2;
  const T = 1 - 0.17 * Math.cos(rad(hb - 30)) + 0.24 * Math.cos(rad(2 * hb)) + 0.32 * Math.cos(rad(3 * hb + 6)) - 0.2 * Math.cos(rad(4 * hb - 63));
  const dTh = 30 * Math.exp(-(((hb - 275) / 25) ** 2)), Rc = 2 * Math.sqrt(Cbp ** 7 / (Cbp ** 7 + 25 ** 7));
  const Sl = 1 + 0.015 * (Lb - 50) ** 2 / Math.sqrt(20 + (Lb - 50) ** 2), Sc = 1 + 0.045 * Cbp, Sh = 1 + 0.015 * Cbp * T, Rt = -Math.sin(rad(2 * dTh)) * Rc;
  return Math.sqrt((dL / Sl) ** 2 + (dC / Sc) ** 2 + (dH / Sh) ** 2 + Rt * (dC / Sc) * (dH / Sh));
}
// the colour a code draws in a face, as text_contrast.test.mjs resolves it (the face's own block, else the global one)
const codeColour = (font, code) => {
  const f = font && [...TC.fontColours.fonts, ...TC.aliases.fonts].find(x => x.name === font);
  const own = f?.textcolors ?? (f?.codes ? Object.fromEntries(f.codes.map(c => [c, TC.fontColours.codes[c]])) : {});
  return tokenRgb(own[code] ?? TC.global.codes[code]);
};

test('the tones stay apart: gold, amber and red from each other and from the plain text, on dark grounds and in ink on vellum', () => {
  const D = VALUE_COLOURS.distinct, tooClose = [];
  for (const side of ['dark', 'ink']) {
    const { font, plain, codes } = D[side], set = [plain, ...codes];
    for (let i = 0; i < set.length; i++) for (let j = i + 1; j < set.length; j++) {
      const e = deltaE(codeColour(font, set[i]), codeColour(font, set[j]));
      if (e < D.minDeltaE) tooClose.push(`${side} ${set[i]}/${set[j]} ${e.toFixed(1)}`);
    }
  }
  assert.deepEqual(tooClose, []);
  // every tone code is in both contrast matrices of text_contrast.test.mjs, which holds each above its minimum on every ground
  for (const c of new Set(Object.values(VALUE_COLOURS.tones))) {
    assert(PAIRS.matrix.dark.codes.includes(c), `${c} in the dark matrix`);
    assert([...PAIRS.matrix.light.codes, ...PAIRS.matrix.light.inkCodes].includes(c), `${c} in the light matrix`);
  }
  // negative: the amber ink before answer 194 (#623204) read as the gold ink
  assert(deltaE([0x62, 0x32, 0x04], codeColour('zin_ink_18mbs', 'Y')) < D.minDeltaE);
  // a warning word in running ink stands out from the prose beside it (ui-b's Golden Court render: #522200, 18.8 from the prose ink, read
  // as the black text beside it), so the amber ink keeps at least 25 from the prose
  assert(deltaE(codeColour('zin_ink_18mbs', 'O'), codeColour('zin_ink_18mbs', 'b')) >= 25, 'the amber ink stands apart from the prose ink');
  assert(deltaE([0x52, 0x22, 0x00], codeColour('zin_ink_18mbs', 'b')) < 25, 'negative: #522200 did not');
});

test('valueTone: a figure box takes its tone\'s code from the window data, and on vellum the ink form of its face', async () => {
  const { applyLayout } = await import('./modules/ui_layout.mjs');
  const gui = ['guiTypes = {', '\tcontainerWindowType = {', '\t\tname = "w"', '\t\tsize = { width = 200 height = 100 }',
    '\t\tinstantTextBoxType = {', '\t\t\tname = "fig"', '\t\t\tposition = { x = 0 y = 0 }', '\t\t\tfont = "hoi_18mbs"', '\t\t\ttext = ""', '\t\t\tmaxWidth = 60', '\t\t\tmaxHeight = 20', '\t\t}', '\t}', '}', ''].join('\n');
  const box = t => /name = "fig"[\s\S]*?\n\t\t\}/.exec(t)[0];
  const dark = box(applyLayout(gui, { layout: { 'w/fig': { valueTone: 'warning' } } }));
  assert.match(dark, /text_color_code = "O"/);
  assert.match(dark, /font = "hoi_18mbs"/);
  const vel = box(applyLayout(gui, { layout: { 'w/fig': { valueTone: 'crisis', ground: 'vellum' } } }));
  assert.match(vel, /text_color_code = "R"/);
  assert.match(vel, /font = "zin_ink_18mbs"/);
  // a face with no ink form, a ground without a tone and an unknown ground stop the build
  assert.throws(() => applyLayout(gui.replace('hoi_18mbs', 'hoi_30header'), { layout: { 'w/fig': { valueTone: 'neutral', ground: 'vellum' } } }), /no ink form/);
  assert.throws(() => applyLayout(gui, { layout: { 'w/fig': { ground: 'vellum' } } }), /without a valueTone/);
  assert.throws(() => applyLayout(gui, { layout: { 'w/fig': { valueTone: 'neutral', ground: 'linen' } } }), /dark or vellum/);
});
