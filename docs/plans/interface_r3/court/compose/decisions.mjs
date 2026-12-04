import { writeFileSync } from 'node:fs';
import { sharp } from './bmfont.mjs';
import { CAP, EVC, M, crop, fit, nine, plate, vellum, frame, textOn, wrap, scrollbar } from './kit.mjs';
const D15 = `${CAP}/d15.png`;
const WX = 0, WY = 78, W = 550, H = 822;
const INK = [43, 30, 18], BROWN = [92, 60, 30], LIGHT = [242, 230, 201], RED_INK = [150, 40, 30];
const L = [], texts = [];
const at = (input, x, y) => ({ input, left: WX + x, top: WY + y });
const layers = [];
layers.push(at(await frame(W, H), 0, 0));
layers.push(at(await plate(M.titlePlate, 476, 46), 14, 8));
layers.push(at(await fit(await crop(`${CAP}/d2.png`, 504, 89, 30, 30), 30, 30), 502, 16));
layers.push(at(await vellum(500, 50), 20, 62));
for (const [i, r] of [[154, 160, 20, 20], [294, 160, 20, 20], [394, 160, 20, 20]].map((r, i) => [i, r])) layers.push(at(await fit(await crop(D15, ...r), 22, 22), [146, 282, 404][i], 76 - 0));
layers.push(at(await scrollbar(730), 526, 62));
const cats = [
  { name: 'The Scattered Crowns', icon: [18, 213, 64, 40], pic: null, desc: 'Of the realms of men that swore at Parim, 12 still keep their seats, 0 answer to no crown and 0 claim Parim for themselves. At Parim the feasts go on: the crown\'s splendour is 80 in a hundred.', rows: [['A Feast at Parim', [22, 320, 32, 32], '25 or 50'], ['A Triumph in the Gilded Street', [22, 361, 32, 32], '35 or 70'], ['Honest Ledgers', [22, 402, 32, 32], '50 or 100']] },
  { name: 'The Golden Court', icon: [20, 457, 44, 40], pic: [10, 500, 116, 102], desc: 'The palace district of Parim, where offices, titles and charters are bought, and where the kingdom\'s gold goes.', rows: [['Open the Ledgers of the Court', [22, 610, 32, 32], '75', 'hover'], ['Hold the Feast of Offices', [22, 651, 32, 32], '40']] },
  { name: 'The Oath of Parim', icon: [24, 706, 40, 40], pic: [10, 750, 116, 102], desc: 'The twenty-six charter-seats of the Middle Lands, sworn to Parim by the Charters. Each has its own lords, its own charter and its own patience.', rows: [] },
];
let y = 120;
const check = await fit(await crop(D15, 455, 224, 22, 22), 24, 24), collapse = await fit(await crop(D15, 484, 224, 22, 22), 24, 24), scroll = await fit(await crop(D15, 474, 322, 36, 30), 34, 28);
for (const c of cats) {
  layers.push(at(await plate(M.titlePlate, 500, 40), 20, y));
  layers.push(at(await fit(await crop(D15, ...c.icon), Math.round(c.icon[2] * 30 / c.icon[3]), 30), 34, y + 5));
  layers.push(at(check, 448, y + 8), at(collapse, 478, y + 8));
  texts.push(['category ' + c.name, 'hoi_24header', c.name, 92, y + 8, LIGHT]);
  y += 44;
  const tx = c.pic ? 150 : 34, tw = c.pic ? 356 : 472;
  const lines = await wrap('vic_22s', c.desc, tw);
  const h = Math.max(c.pic ? 104 : 0, lines.length * 22 + 20);
  layers.push(at(await vellum(500, h), 20, y));
  if (c.pic) { layers.push(at(await nine(EVC, M.recess.rect, M.recess.border, 116, 92), 28, y + 6)); layers.push(at(await fit(await crop(D15, ...c.pic), 104, 80), 34, y + 12)); }
  const ty = y + Math.round((h - lines.length * 22) / 2);
  lines.forEach((l, i) => texts.push([`${c.name} desc ${i}`, 'vic_22s', l, tx, ty + i * 22, INK]));
  y += h + 4;
  for (const [name, icon, cost, state] of c.rows) {
    layers.push(at(await plate(state === 'hover' ? M.tabletAmber : M.tablet, 500, 40), 20, y));
    layers.push(at(await fit(await crop(D15, ...icon), 30, 30), 30, y + 5));
    layers.push(at(await fit(await crop(D15, 418, 330, 16, 16), 18, 18), 412, y + 11), at(check, 448, y + 8), at(scroll, 478, y + 6));
    texts.push([name, 'hoi_18mbs', name, 72, y + 11, LIGHT], [name + ' cost', 'hoi_18mbs', cost, 300, y + 11, LIGHT, { align: 'right', w: 108 }]);
    y += 44;
  }
  y += 8;
}
const base = await sharp(D15).composite([{ input: await crop(`${CAP}/d2.png`, 0, 0, 1, 1), left: 0, top: 0 }]).png().toBuffer();
const img = await sharp(base).composite(layers).raw().toBuffer({ resolveWithObject: true });
const R = { data: img.data, width: img.info.width, height: img.info.height };
const T = (label, face, text, x, yy, rgb, o) => textOn(R, L, label, face, text, WX + x, WY + yy, rgb, o);
T('window title', 'hoi_36header', 'Events and Decisions', 44, 13, LIGHT);
T('events', 'hoi_24header', 'Events', 36, 75, INK);
for (const [i, n] of ['Small Tidings', 'Letters', 'Criers'].entries()) T('ev ' + n, 'hoi_18mbs', n, [172, 308, 430][i], 78, INK);
for (const t of texts) T(...t);
await sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } }).png().toFile('decisions_1600.png');
writeFileSync('decisions_measure.json', JSON.stringify(L, null, 1));
for (const m of L) if (!(m.ratio >= 4.5 && m.dev < 0.06)) console.log('FAIL', m.label, m.ratio, m.dev);
console.log('rows', L.length);
