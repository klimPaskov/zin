import { writeFileSync } from 'node:fs';
import { sharp } from './bmfont.mjs';
import { MOD, CAP, EVC, M, crop, fit, nine, plate, vellum, frame, ddsPng, textOn } from './kit.mjs';
const D4 = `${CAP}/d4.png`, D18 = `${CAP}/d18.png`;
const WX = 0, WY = 78, W = 550, H = 600;
const INK = [43, 30, 18], BROWN = [92, 60, 30], LIGHT = [242, 230, 201], GREEN_INK = [28, 96, 38], GREEN = [150, 220, 120];
const L = [];
const at = (input, x, y) => ({ input, left: WX + x, top: WY + y });
const layers = [{ input: await crop(`${CAP}/d1.png`, 0, 640, 600, 260), left: 0, top: 640 }];
layers.push(at(await frame(W, H), 0, 0));
layers.push(at(await plate(M.titlePlate, 476, 46), 14, 8));
layers.push(at(await fit(await crop(`${CAP}/d2.png`, 504, 89, 30, 30), 30, 30), 502, 16));
layers.push(at(await plate(M.tabletCrimson, 252, 38), 20, 62));
layers.push(at(await plate(M.tablet, 252, 38), 278, 62));
layers.push(at(await vellum(510, 84), 20, 108));
layers.push(at(await fit(await crop(D4, 447, 209, 66, 46), 76, 54), 32, 122));
layers.push(at(await fit(await crop(D4, 178, 270, 26, 26), 24, 24), 124, 150));
layers.push(at(await fit(await crop(D4, 420, 270, 26, 26), 24, 24), 324, 150));
const slots = [['zin_tech_drainage_wheels', 'Drainage Wheels', 0.62, '82 days', '+15%'], ['zin_tech_bell_towers', 'Bell-Towers', 0.38, '146 days', ''], ['zin_tech_cipher_wheels', 'Cipher Wheels', 0.12, '219 days', ''], [null, 'Choose an art to study']];
const bar = await crop(`${CAP}/d2.png`, 284, 197, 242, 10);
for (const [i, s] of slots.entries()) {
  const y = 200 + i * 96;
  layers.push(at(await plate(M.tablet, 510, 90), 20, y));
  if (s[0]) {
    layers.push(at(await nine(EVC, M.recess.rect, M.recess.border, 76, 76), 30, y + 7));
    layers.push(at(await fit(await ddsPng(`gfx/interface/technologies/zin/${s[0]}.dds`), 64, 64), 36, y + 13));
    layers.push(at(await fit(await crop(`${CAP}/d2.png`, 330, 197, 180, 10), 300, 10), 118, y + 52));
    layers.push(at(await fit(await crop(`${CAP}/d2.png`, 287, 199, 20, 6), Math.round(296 * s[2]), 6), 120, y + 54));
  }
}
const tip = await crop(D18, 160, 56, 358, 270);
const img = await sharp(D4).composite(layers).raw().toBuffer({ resolveWithObject: true });
const R = { data: img.data, width: img.info.width, height: img.info.height };
const T = (label, face, text, x, y, rgb, o) => textOn(R, L, label, face, text, WX + x, WY + y, rgb, o);
T('window title', 'hoi_36header', 'Study', 44, 13, LIGHT);
T('tab selected', 'hoi_22tech', 'Study Slots', 20, 71, LIGHT, { align: 'center', w: 252 });
T('tab', 'hoi_22tech', 'Circles', 278, 71, LIGHT, { align: 'center', w: 252 });
T('bonus label', 'hoi_18mbs', 'Limited bonuses', 124, 124, BROWN);
T('bonus value', 'hoi_24header', '0', 154, 150, INK);
T('speed label', 'hoi_18mbs', 'Study speed', 324, 124, BROWN);
T('speed value', 'hoi_24header', '+24%', 354, 150, GREEN_INK);
for (const [i, s] of slots.entries()) {
  const y = 200 + i * 96;
  if (s[0]) {
    T(`slot ${i} name`, 'hoi_22tech', s[1], 118, y + 16, LIGHT);
    T(`slot ${i} eta`, 'hoi_18mbs', s[3], 400, y + 18, LIGHT, { align: 'right', w: 116 });
    if (s[4]) T(`slot ${i} bonus`, 'hoi_18mbs', s[4], 440, y + 50, GREEN, { align: 'right', w: 76 });
  } else T(`slot ${i} empty`, 'hoi_22tech', s[1], 20, y + 34, LIGHT, { align: 'center', w: 510 });
}
const buf = await sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } }).png().toBuffer();
await sharp(buf).composite([{ input: tip, left: 560, top: 300 }]).png().toFile('study_1600.png');
writeFileSync('study_measure.json', JSON.stringify(L, null, 1));
for (const m of L) console.log(m.label.padEnd(22), m.face.padEnd(13), `lh ${m.lh} cap ${m.cap}`, 'ratio', m.ratio, 'dev', m.dev, m.ratio >= 4.5 && m.dev < 0.06 ? 'pass' : 'FAIL');
