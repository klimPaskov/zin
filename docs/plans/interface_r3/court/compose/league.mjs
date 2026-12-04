import { writeFileSync } from 'node:fs';
import { sharp } from './bmfont.mjs';
import { CAP, EVC, M, crop, fit, nine, plate, vellum, frame, textOn, circle, wrap } from './kit.mjs';
const D = `${CAP}/d14.png`;
const WX = 0, WY = 78, W = 550, H = 596;
const INK = [43, 30, 18], BROWN = [92, 60, 30], LIGHT = [242, 230, 201];
const L = [], texts = [];
const at = (input, x, y) => ({ input, left: WX + x, top: WY + y });
const c = (x, y, w, h) => crop(D, x, y + 78, w, h); // coords of the d14z crop
const layers = [{ input: await crop(`${CAP}/d1.png`, 0, 660, 600, 240), left: 0, top: 660 }];
layers.push(at(await frame(W, H), 0, 0));
layers.push(at(await plate(M.titlePlate, 440, 46), 14, 8));
layers.push(at(await fit(await c(450, 10, 34, 30), 30, 26), 462, 18));
layers.push(at(await fit(await crop(`${CAP}/d2.png`, 504, 89, 30, 30), 30, 30), 502, 16));
layers.push(at(await vellum(510, 108), 20, 62));
layers.push(at(await nine(EVC, M.recess.rect, M.recess.border, 84, 92), 30, 70));
layers.push(at(await fit(await c(18, 58, 72, 82), 70, 80), 37, 76));
layers.push(at(await fit(await crop(`${CAP}/d2.png`, 330, 197, 180, 10), 260, 10), 124, 130));
layers.push(at(await fit(await c(444, 60, 70, 26), 70, 26), 446, 72));
texts.push(['league name', 'hoi_24header', 'The Oath of Parim', 124, 72, INK], ['manifest', 'hoi_18mbs', 'Common Defence', 124, 104, BROWN], ['rank', 'hoi_18mbs', 'Global rank: 1', 390, 128, INK, { align: 'right', w: 128 }]);
layers.push(at(await plate(M.titlePlate, 510, 32), 20, 178));
texts.push(['council head', 'hoi_22tech', 'Weight in the Council of the League', 20, 183, LIGHT, { align: 'center', w: 510 }]);
layers.push(at(await vellum(510, 116), 20, 214));
layers.push(at(await circle(await c(36, 190, 64, 64), 84), 32, 228));
const shares = ['43%', '4%', '1%', '1%', '1%'];
for (let i = 0; i < 5; i++) { layers.push(at(await fit(await c(124 + i * 55, 200, 40, 28), 44, 30), 128 + i * 50, 236)); texts.push([`share ${i}`, 'hoi_18mbs', shares[i], 124 + i * 50, 274, INK, { align: 'center', w: 52 }]); }
layers.push(at(await fit(await c(128, 178, 36, 22), 30, 18), 135, 218));
layers.push(at(await plate(M.tablet, 150, 38), 372, 226), at(await plate(M.tablet, 150, 38), 372, 274));
texts.push(['claim', 'hoi_18mbs', 'Claim Leadership', 372, 236, LIGHT, { align: 'center', w: 150 }], ['members', 'hoi_18mbs', 'Members', 372, 284, LIGHT, { align: 'center', w: 150 }]);
const tabs = [[12, 278, 92, 52, 'sel'], [112, 278, 92, 52], [222, 278, 92, 52], [326, 278, 92, 52], [432, 278, 92, 52]];
for (const [i, [x, y, w, h, s]] of tabs.entries()) { layers.push(at(await plate(s ? M.tabletCrimson : M.tablet, 98, 46), 20 + i * 103, 338)); layers.push(at(await fit(await c(x + 20, y + 4, 52, 44), 44, 36), 47 + i * 103, 343)); }
layers.push(at(await plate(M.titlePlate, 510, 32), 20, 392));
texts.push(['goals head', 'hoi_22tech', 'Goals of the League', 20, 397, LIGHT, { align: 'center', w: 510 }]);
const goals = [['Short Term', 'Widen the League', [20, 440, 34, 30]], ['Medium Term', 'Hold the Line', [192, 440, 34, 30]], ['Long Term', 'Stand Against the Dark', [368, 436, 34, 34]]];
for (const [i, [col, g, ic]] of goals.entries()) {
  const x = 20 + i * 172;
  layers.push(at(await plate(M.tablet, 166, 34), x, 430));
  texts.push([col, 'hoi_18mbs', col, x, 438, LIGHT, { align: 'center', w: 166 }]);
  layers.push(at(await vellum(166, 96), x, 468));
  layers.push(at(await fit(await c(...ic), 36, 32), x + 12, 478));
  (await wrap('hoi_18mbs', g, 142)).forEach((l, k) => texts.push([`${g} ${k}`, 'hoi_18mbs', l, x + 12, 518 + k * 18, INK]));
}
const img = await sharp(D).composite(layers).raw().toBuffer({ resolveWithObject: true });
const R = { data: img.data, width: img.info.width, height: img.info.height };
const T = (label, face, text, x, y, rgb, o) => textOn(R, L, label, face, text, WX + x, WY + y, rgb, o);
T('window title', 'hoi_36header', 'League', 44, 13, LIGHT);
for (const t of texts) T(...t);
await sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } }).png().toFile('league_1600.png');
writeFileSync('league_measure.json', JSON.stringify(L, null, 1));
for (const m of L) if (!(m.ratio >= 4.5 && m.dev < 0.06)) console.log('FAIL', m.label, m.ratio, m.dev);
console.log('rows', L.length);
