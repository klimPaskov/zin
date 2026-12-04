// Contact sheets of Aenor's 130 focus icons for the icon audit (K189): each icon at its game size over the focus tree's cloth, its
// number, title and search filter under it, in tree order (by row, then column). Run from this folder: node aenor_icons.mjs
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { sharp } from './bmfont.mjs';
import { MOD, textOn } from './kit.mjs';
const { decodeRgba } = await import(`file:///${MOD}/tools/content/lib/image_codec.mjs`);
const j = JSON.parse(readFileSync(`${MOD}/docs/design/focus/aenor.json`, 'utf8'));
const F = [...j.focuses].sort((a, b) => a.y - b.y || a.x - b.x);
// each focus's sprite as the compiled tree names it (GFX_focus_zin_<file>; a few take a shared general_ file)
const tree = readFileSync(`${MOD}/common/national_focus/zin_aenor.txt`, 'latin1'), SPRITE = new Map([...tree.matchAll(/id = zin_aenor_([a-z0-9_]+)\n\t\ticon = GFX_focus_zin_([a-z0-9_]+)/g)].map(m => [m[1], m[2]]));
const CW = 150, CH = 130, COLS = 10, PER = 70;
const list = [];
for (let s = 0; s * PER < F.length; s++) {
  const part = F.slice(s * PER, (s + 1) * PER), rows = Math.ceil(part.length / COLS), layers = [], texts = [];
  for (const [i, f] of part.entries()) {
    const x = (i % COLS) * CW, y = Math.floor(i / COLS) * CH, rel = `gfx/interface/goals/zin/focus/${SPRITE.get(f.key) ?? `aenor__${f.key}`}.dds`;
    if (existsSync(`${MOD}/${rel}`)) {
      const r = await decodeRgba(readFileSync(`${MOD}/${rel}`), 'dds');
      layers.push({ input: await sharp(Buffer.from(r.data), { raw: { width: r.width, height: r.height, channels: 4 } }).png().toBuffer(), left: x + Math.round((CW - r.width) / 2), top: y + 4 });
    }
    const n = s * PER + i + 1;
    texts.push([`${n}`, 'hoi_18mbs', `${n}. ${f.name}`.slice(0, 26), x + 2, y + 94, [242, 230, 201], { align: 'center', w: CW - 4 }]);
    texts.push([`${n}f`, 'hoi_18mbs', (f.filters ?? []).join(' '), x + 2, y + 110, [200, 180, 120], { align: 'center', w: CW - 4 }]);
    list.push(`${n}\t${f.key}\t${f.name}\t${(f.filters ?? []).join(' ')}\t${f.icon}`);
  }
  const img = await sharp({ create: { width: COLS * CW, height: rows * CH, channels: 4, background: { r: 22, g: 48, b: 26, alpha: 1 } } }).composite(layers).raw().toBuffer({ resolveWithObject: true });
  const R = { data: img.data, width: img.info.width, height: img.info.height }, L = [];
  for (const t of texts) textOn(R, L, ...t);
  await sharp(R.data, { raw: { width: R.width, height: R.height, channels: 4 } }).png().toFile(`C:/zr3/aenor_pv/aenor_icons_${s + 1}.png`);
}
writeFileSync('C:/zr3/aenor_pv/aenor_icons.tsv', list.join('\n') + '\n');
console.log('ok', F.length);
