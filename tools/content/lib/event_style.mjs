// The event style gate (owner answers 204 and 221). Answer 221, 23 November 2026: shown the shipped event art (row A,
// art/source/events: court_feast, einar_landfall, beat_dragon_pact, beat_forest_bearer), the approved first ten (row B,
// docs/plans/assets_bulk/event_style) and a refused batch (row C: event-233, 240, 245, 246, 249, 253), the owner said the mod's style
// is "row a and b". Row C is bright, glossy costume drama in even daylight; rows A and B are weathered and painterly, with light that
// varies from scene to scene (overcast, dusk, firelight, moonlight as well as day).
//
// Measures, on the panel at the game's size (420 x 352, RGB):
//   lum         mean luminance (Rec. 709), 0 to 255
//   colourful   colourfulness (Hasler and Suesstrunk 2003: the spread and mean of the red-green and yellow-blue opponent channels)
//   sat         mean HSV saturation, 0 to 1
//   score       lum + 2 x colourful
//   sheen       the share of near-white pixels (luminance over 225): gleaming gold, sun-shafts and polished floors
// Calibrated on 23 November 2026 over rows A (204 pictures, the greyscale news pictures left out) and B (12) and the refused
// row C (24 panels), each panel measured on its own and each sheet as a group of four:
//   panel score   A 55 to 229, B 104 to 208, C 132 to 257          -> 55 to 230 (two konori panels of event-240 over it)
//   panel sat     A 0.08 to 0.71, B 0.16 to 0.49                    -> at least 0.07
//   darkest panel B sheets 44 to 47; C sheets 69 to 100              -> a sheet needs one panel under 60 (a dusk, night, fire-lit
//                                                                       or overcast scene): every refused sheet is evenly bright
//   sheet score   B 134 to 154; C 151 to 217                         -> mean at most 160 (fails five of the six)
//   sheet sheen   B 0.1 to 0.8 %; C 1.0 to 2.2 %                     -> mean at most 1.2 % (fails five of the six)
// Every refused sheet fails at least two sheet rules; the three first-ten sheets and row A's four (as one sheet) pass. Fine-detail
// energy and brush grain in calm areas were measured too and do not tell the rows apart (row C carries more fine detail than A,
// ornate and sharp, not smooth), so the gloss the owner named is caught by brightness, evenness and sheen rather than by texture.
// Composition: the luminance of each panel at 30 x 25, mean removed; the four panels' largest pairwise correlation is at most 0.6.
// Code here only measures pixels (CLAUDE.md: code may only slice, resize and convert generated images).
import sharp from 'sharp';

// The colour counterweight (the lead, after the first ten of answer 221 came out all brown-grey; answer 204 refused "dark, muddy
// and alike"): the saturated pixels of a sheet's four panels are binned by hue in twelve 30-degree bins, and the bins' entropy must
// reach hueMin (rows A and B: 1.53 to 1.72; the brown first ten 0.62 to 1.36); and one panel must be in clear, strong colour: a
// colourfulness of at least clearMin, or a cool hue (90 to 300 degrees: blue moonlight, spring green, a bright sea) holding at least
// coolMin of its saturated weight.
export const STYLE_GATE = { scoreMin: 55, scoreMax: 230, satMin: 0.07, darkMax: 60, sheetScoreMax: 160, sheetSheenMax: 0.012, hueMin: 1.45, clearMin: 33, coolMin: 0.25, sameMax: 0.6 };

export async function panelStyle(input) {
  const { data, info } = await sharp(input).removeAlpha().resize(420, 352, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  const n = info.width * info.height;
  let sy = 0, srg = 0, syb = 0, srg2 = 0, syb2 = 0, ss = 0, bright = 0;
  const hues = new Array(12).fill(0);
  for (let i = 0; i < n; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    sy += y; if (y > 225) bright++;
    const rg = r - g, yb = 0.5 * (r + g) - b;
    srg += rg; syb += yb; srg2 += rg * rg; syb2 += yb * yb;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, s = mx > 0 ? d / mx : 0;
    ss += s;
    if (s > 0.12 && mx > 30) {
      let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
      hues[Math.floor(h / 30) % 12] += s;
    }
  }
  const mrg = srg / n, myb = syb / n;
  const colourful = Math.sqrt(Math.max(0, srg2 / n - mrg * mrg) + Math.max(0, syb2 / n - myb * myb)) + 0.3 * Math.sqrt(mrg * mrg + myb * myb);
  const lum = sy / n, sat = ss / n, tot = hues.reduce((a, v) => a + v, 0) || 1;
  const hue = hues.map(v => v / tot);
  return { lum, colourful, sat, score: lum + 2 * colourful, sheen: bright / n, cool: hue.slice(3, 10).reduce((a, v) => a + v, 0), hue };
}

async function thumb(input) {
  const { data } = await sharp(input).removeAlpha().resize(30, 25, { fit: 'fill', kernel: 'cubic' }).raw().toBuffer({ resolveWithObject: true });
  const y = new Float64Array(30 * 25);
  for (let i = 0; i < y.length; i++) y[i] = 0.2126 * data[i * 3] + 0.7152 * data[i * 3 + 1] + 0.0722 * data[i * 3 + 2];
  const m = y.reduce((s, v) => s + v, 0) / y.length;
  for (let i = 0; i < y.length; i++) y[i] -= m;
  return y;
}

// The largest composition correlation among a sheet's panels, with the pair.
export async function sameComposition(inputs) {
  const t = await Promise.all(inputs.map(thumb));
  let best = { sim: -1, pair: null };
  for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
    let ab = 0, aa = 0, bb = 0;
    for (let k = 0; k < t[i].length; k++) { ab += t[i][k] * t[j][k]; aa += t[i][k] ** 2; bb += t[j][k] ** 2; }
    const sim = ab / (Math.sqrt(aa * bb) || 1);
    if (sim > best.sim) best = { sim, pair: [i, j] };
  }
  return best;
}

// The gate's fails for one sheet of panels: [{ key, buf }] in sheet order.
export async function styleFails(pieces, gate = STYLE_GATE) {
  const measures = [];
  const r3 = v => (Array.isArray(v) ? v.map(r3) : Math.round(v * 1000) / 1000);
  for (const p of pieces) measures.push({ key: p.key, ...Object.fromEntries(Object.entries(await panelStyle(p.buf)).map(([k, v]) => [k, r3(v)])) });
  const fails = judgeStyle(measures, gate);
  const same = await sameComposition(pieces.map(p => p.buf));
  if (same.sim > gate.sameMax) fails.push(`style: ${pieces[same.pair[0]].key} and ${pieces[same.pair[1]].key} share one composition (${same.sim.toFixed(2)}, over ${gate.sameMax})`);
  return { fails, measures, same: Math.round(same.sim * 100) / 100 };
}

// The panel and sheet rules on measured panels ({ key, lum, colourful, sat, score, sheen }), without the composition check.
export function judgeStyle(measures, gate = STYLE_GATE) {
  const fails = [];
  for (const m of measures) {
    const p = { key: m.key };
    if (m.score < gate.scoreMin) fails.push(`${p.key}: style: too dark and dull (brightness ${Math.round(m.lum)} + 2 x colour ${Math.round(m.colourful)} = ${Math.round(m.score)}, under ${gate.scoreMin})`);
    else if (m.score > gate.scoreMax) fails.push(`${p.key}: style: too bright and glossy (brightness ${Math.round(m.lum)} + 2 x colour ${Math.round(m.colourful)} = ${Math.round(m.score)}, over ${gate.scoreMax})`);
    else if (m.sat < gate.satMin) fails.push(`${p.key}: style: too grey (saturation ${m.sat.toFixed(2)}, under ${gate.satMin})`);
  }
  if (measures.length > 1) {
    const mean = k => measures.reduce((s, m) => s + m[k], 0) / measures.length;
    const darkest = Math.min(...measures.map(m => m.lum));
    if (darkest >= gate.darkMax) fails.push(`style: no panel has low light (the darkest is brightness ${Math.round(darkest)}, a sheet needs one under ${gate.darkMax}: dusk, night, firelight or overcast)`);
    if (mean('score') > gate.sheetScoreMax) fails.push(`style: the sheet is too bright and colourful overall (mean score ${Math.round(mean('score'))}, over ${gate.sheetScoreMax})`);
    if (mean('sheen') > gate.sheetSheenMax) fails.push(`style: the sheet gleams (mean ${(mean('sheen') * 100).toFixed(1)} % of near-white sheen, over ${(gate.sheetSheenMax * 100).toFixed(1)} %)`);
    if (measures.every(m => Array.isArray(m.hue))) {
      const bins = new Array(12).fill(0);
      for (const m of measures) m.hue.forEach((v, i) => { bins[i] += v / measures.length; });
      const ent = -bins.reduce((a, v) => a + (v > 0 ? v * Math.log2(v) : 0), 0);
      if (ent < gate.hueMin) fails.push(`style: the sheet's colours are alike (hue variety ${ent.toFixed(2)}, under ${gate.hueMin}): give a scene its own colour, such as blue moonlight, spring green, a bright sea or a gold-lit hall`);
      if (!measures.some(m => m.colourful >= gate.clearMin || m.cool >= gate.coolMin)) fails.push(`style: no scene in clear, strong colour (the most colourful is ${Math.round(Math.max(...measures.map(m => m.colourful)))}, under ${gate.clearMin}, and none is cool-hued): one scene needs strong colour, not brown-grey`);
    }
  }
  return fails;
}
