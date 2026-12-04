import { writeFileSync } from 'node:fs';
import { sharp } from './bmfont.mjs';
import { CAP, EVC, M, crop, fit, nine, plate, vellum, frame, textOn, scrollbar } from './kit.mjs';
const D = `${CAP}/d17.png`;
const WX = 0, WY = 78, W = 550, H = 822;
const INK = [43, 30, 18], LIGHT = [242, 230, 201], GOLD = [233, 200, 121];
const L = [], texts = [];
const at = (input, x, y) => ({ input, left: WX + x, top: WY + y });
const layers = [];
layers.push(at(await frame(W, H), 0, 0));
layers.push(at(await plate(M.titlePlate, 476, 46), 14, 8));
layers.push(at(await fit(await crop(`${CAP}/d2.png`, 504, 89, 30, 30), 30, 30), 502, 16));
const seat = async (w, h) => plate(M.tablet, w, h);
// the four chief seats
layers.push(at(await vellum(510, 92), 20, 62));
for (let i = 0; i < 4; i++) { layers.push(at(await seat(84, 72), 46 + i * 120, 72)); texts.push([`seat ${i}`, 'hoi_26mbs', '+', 46 + i * 120, 94, GOLD, { align: 'center', w: 84 }]); }
layers.push(at(await scrollbar(642), 526, 162));
const cmds = [
  { name: 'Master of the Host', pic: [302, 248, 70, 66], btns: ['Commanders', 'Captains'], rows: [['-50%', '0%', '100%', '30%', '100%', '7', '100%'], ['100%', '7%', '87%', '97%', '100%', '108 H', '-20%']], src: [405, 437] },
  { name: 'Lord of the Fleet', pic: [302, 508, 70, 66], btns: ['Sea-Lords'], rows: [['0%', '50%', '0%', '100%', '100%', '100%', '4'], ['1', '60', '100%']], src: [665, 697] },
  { name: 'Master of the Eyries', pic: [302, 770, 78, 60], btns: ['Commanders'], rows: [['-50%', '0%', '100%', '30%', '100%', '7', '100%'], ['100%', '7%', '87%', '97%', '100%', '108 H', '-20%']], src: [405, 437], standin: true },
];
let y = 162;
const slotSrc = [[62, 322, 78, 72], [226, 322, 78, 72], [390, 318, 78, 76]];
for (const [k, c] of cmds.entries()) {
  layers.push(at(await plate(M.titlePlate, 500, 32), 20, y));
  texts.push([c.name, 'hoi_24header', c.name, 20, y + 4, LIGHT, { align: 'center', w: 500 }]);
  y += 36;
  layers.push(at(await nine(EVC, M.recess.rect, M.recess.border, 500, 96), 20, y));
  layers.push(at(await seat(70, 80), 30, y + 8)); texts.push([`${c.name} chief`, 'hoi_26mbs', '+', 30, y + 34, GOLD, { align: 'center', w: 70 }]);
  layers.push(at(await fit(await crop(D, ...c.pic), 70, 66), 110, y + 15));
  for (const [i, b] of c.btns.entries()) { layers.push(at(await plate(M.tablet, 128, 34), 188, y + 10 + i * 40)); texts.push([`${c.name} ${b}`, 'hoi_18mbs', b, 188, y + 18 + i * 40, LIGHT, { align: 'center', w: 128 }]); }
  for (let s = 0; s < 3; s++) layers.push(at(await fit(await crop(D, slotSrc[s][0], slotSrc[s][1] + (k === 1 ? 260 : 0), slotSrc[s][2], slotSrc[s][3]), 62, 58), 328 + s * 64, y + 18));
  y += 100;
  if (c.rows.length) {
    layers.push(at(await vellum(500, 20 + c.rows.length * 26), 20, y));
    for (const [r, row] of c.rows.entries()) for (const [i, v] of row.entries()) {
      const cx = 30 + i * 67;
      layers.push(at(await fit(await crop(D, Math.round(16 + i * 72.5), c.src[r] - 1, 32, 26), 27, 22), cx, y + 10 + r * 26));
      texts.push([`${c.name} stat ${r}.${i}`, 'hoi_18mbs', v, cx + 26, y + 12 + r * 26, INK, { align: 'right', w: 38 }]);
    }
    y += 24 + c.rows.length * 26;
  }
  y += 8;
}
const img = await sharp(D).composite(layers).raw().toBuffer({ resolveWithObject: true });
const R = { data: img.data, width: img.info.width, height: img.info.height };
const T = (label, face, text, x, yy, rgb, o) => { if (WY + yy + 22 < WY + H - 14) textOn(R, L, label, face, text, WX + x, WY + yy, rgb, o); };
T('window title', 'hoi_36header', 'Council of Captains', 44, 13, LIGHT);
for (const t of texts) T(...t);
await sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } }).png().toFile('captains_1600.png');
writeFileSync('captains_measure.json', JSON.stringify(L, null, 1));
for (const m of L) if (!(m.ratio >= 4.5 && m.dev < 0.06)) console.log('FAIL', m.label, m.ratio, m.dev);
console.log('rows', L.length);
