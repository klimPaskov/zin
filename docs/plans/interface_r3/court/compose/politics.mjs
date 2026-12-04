import { writeFileSync } from 'node:fs';
import { sharp } from './bmfont.mjs';
import { CAP, EVC, M, crop, fit, nine, plate, vellum, frame, ideaDds, ddsPng, circle, textOn } from './kit.mjs';
const D2 = `${CAP}/d2.png`, D18 = `${CAP}/d18.png`;
const WX = 0, WY = 78, W = 800, H = 636;
const INK = [43, 30, 18], BROWN = [92, 60, 30], LIGHT = [242, 230, 201], GOLD = [233, 200, 121];
const L = [];
const at = (input, x, y) => ({ input, left: WX + x, top: WY + y });
const layers = [{ input: await crop(`${CAP}/d1.png`, 0, 700, 800, 200), left: 0, top: 700 }];
layers.push(at(await frame(W, H), 0, 0));
// header
layers.push(at(await plate(M.titlePlate, 506, 46), 14, 8));
layers.push(at(await plate(M.tablet, 170, 34), 530, 14));
layers.push(at(await fit(await crop(D2, 504, 89, 30, 30), 30, 30), 752, 16));
// column A
layers.push(at(await nine(EVC, M.recess.rect, M.recess.border, 172, 226), 20, 62));
layers.push(at(await crop(D2, 12, 136, 156, 210), 28, 70));
layers.push(at(await vellum(172, 40), 20, 290));
layers.push(at(await vellum(180, 266), 200, 62));
layers.push(at(await fit(await sharp(await ddsPng('gfx/interface/pol_factions_strip.dds')).extract({ left: 0, top: 0, width: 66, height: 68 }).png().toBuffer(), 44, 46), 212, 92));
layers.push(at(await circle(await crop(D2, 418, 385, 56, 56), 88), 246, 152));
for (const [i, c] of [[0, [200, 170, 70]], [1, [160, 150, 140]], [2, [60, 40, 70]], [3, [70, 90, 60]]].entries()) {
  const sw = await sharp({ create: { width: 10, height: 10, channels: 4, background: { r: c[1][0], g: c[1][1], b: c[1][2], alpha: 1 } } }).png().toBuffer();
  layers.push(at(sw, 214, 252 + i * 18));
}
layers.push(at(await plate(M.tablet, 360, 78), 20, 334));
layers.push(at(await fit(await crop(D2, 178, 136, 92, 76), 72, 60), 30, 343));
layers.push(at(await fit(await crop(D2, 284, 197, 242, 10), 252, 10), 112, 384));
layers.push(at(await plate(M.tablet, 360, 44), 20, 420));
layers.push(at(await fit(await crop(D2, 185, 333, 30, 30), 30, 30), 30, 427));
layers.push(at(await fit(await crop(D2, 362, 334, 30, 30), 30, 30), 340, 427));
const acts = [['Occupied Lands', [10, 470, 30, 30]], ['Sworn Regencies', [184, 470, 34, 32]], ['Manage Subjects', [360, 470, 34, 32]]];
for (const [i, [, r]] of acts.entries()) { layers.push(at(await plate(M.tablet, 360, 44), 20, 472 + i * 50)); layers.push(at(await fit(await crop(D2, ...r), 30, 30), 34, 479 + i * 50)); }
// column B
layers.push(at(await plate(M.titlePlate, 388, 32), 392, 62));
layers.push(at(await vellum(388, 150), 392, 98));
const spirits = ['crown_aen', 'throne_gold', 'charter_golden', 'crown_witnesses', 'palace_parim', 'feast_table', 'house_first_light', 'ledger_coins', 'seal_royal', 'temple_parim', 'market_stalls'];
for (const [i, n] of spirits.entries()) layers.push(at(await fit(await ideaDds(n), 56, 56), 400 + (i % 6) * 63, 110 + Math.floor(i / 6) * 66));
const cats = [
  ['Laws & Government', [[32, 568], [110, 568], [192, 568]], 3],
  ['Research & Production', [[30, 673], [110, 673], [190, 673], [270, 673], [352, 673]], 1],
  ['Military Staff', [], 6],
];
const seat = await plate(M.tablet, 56, 56);
for (const [k, [name, items, seats]] of cats.entries()) {
  const y = 256 + k * 118;
  layers.push(at(await plate(M.titlePlate, 388, 30), 392, y));
  layers.push(at(await vellum(388, 78), 392, y + 32));
  let i = 0;
  for (const [x0, y0] of items) layers.push(at(await fit(await crop(D2, x0, y0, 56, 56), 56, 56), 400 + 63 * i++, y + 43));
  for (let s = 0; s < seats; s++) layers.push(at(seat, 400 + 63 * i++, y + 43));
}
// tooltip over the last spirit
const tip = await crop(D18, 160, 56, 358, 270);
let img = await sharp(`${CAP}/d2.png`).composite(layers).raw().toBuffer({ resolveWithObject: true });
const R = { data: img.data, width: img.info.width, height: img.info.height };
const T = (label, face, text, x, y, rgb, o) => textOn(R, L, label, face, text, WX + x, WY + y, rgb, o);
T('window title', 'hoi_36header', 'Crown and Council', 44, 13, LIGHT);
T('roots button', 'hoi_18mbs', 'Roots and Sign', 530, 22, LIGHT, { align: 'center', w: 170 });
T('ruler name', 'hoi_22tech', 'The Golden King', 20, 300, INK, { align: 'center', w: 172 });
T('alignment label', 'hoi_18mbs', 'Ruling alignment', 214, 74, BROWN);
T('alignment', 'hoi_24header', 'Dominion', 262, 100, INK);
T('elections', 'hoi_18mbs', 'No elections', 262, 124, BROWN);
for (const [i, [n, v]] of [['Light', '15'], ['Dominion', '60'], ['Shadow', '0'], ['Wild', '25']].entries()) { T(`party ${n}`, 'hoi_18mbs', n, 230, 248 + i * 18, INK); T(`party ${n} share`, 'hoi_18mbs', `${v}%`, 300, 248 + i * 18, INK, { align: 'right', w: 66 }); }
T('focus', 'hoi_22tech', 'Choose a Focus', 112, 352, LIGHT);
T('league', 'hoi_22tech', 'The Oath of Parim', 70, 431, LIGHT);
for (const [i, [n]] of acts.entries()) T(`action ${n}`, 'hoi_22tech', n, 76, 483 + i * 50, LIGHT);
T('spirit heading', 'hoi_24header', 'Realm Spirit', 392, 66, LIGHT, { align: 'center', w: 388 });
for (const [k, [name]] of cats.entries()) T(`category ${name}`, 'hoi_22tech', name, 392, 256 + k * 118 + 6, LIGHT, { align: 'center', w: 388 });
let out = sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } });
const buf = await out.png().toBuffer();
await sharp(buf).composite([{ input: tip, left: 790, top: 190 }]).png().toFile('politics_1600.png');
await sharp('politics_1600.png').resize(1280, 720).png().toFile('politics_1600_at1280.png');
writeFileSync('politics_measure.json', JSON.stringify(L, null, 1));
for (const m of L) console.log(m.label.padEnd(22), m.face.padEnd(13), `lh ${m.lh} cap ${m.cap}`, 'ratio', m.ratio, 'dev', m.dev, m.ratio >= 4.5 && m.dev < 0.06 ? 'pass' : 'FAIL');
