// F10a's spec map made by the build's own writer (tools/content/modules/map_fow.mjs buildFow: DXT5, full mip chain, the tree's format)
// with only seaAlphaCoast raised to the floor, so the test file is byte for byte what the build would ship with that setting. The coast
// ramp runs from seaAlphaCoast to seaAlphaOpen (52), so this is the same as a floor of FLOOR on all water, lakes included.
//   node f10a_fow.mjs <floor> <out.dds>      (reads the tree's map files only; writes only <out.dds>)
import { writeFileSync } from 'node:fs';
import { buildFow, DATA } from '../../../../tools/content/modules/map_fow.mjs';

const [floor, out] = [Number(process.argv[2]), process.argv[3]];
if (!(floor > 0) || !out) throw new Error('usage: node f10a_fow.mjs <floor> <out.dds>');
const files = new Map();
const r = buildFow({ add: (f, b) => files.set(f, b) }, { params: { ...DATA.fow, seaAlphaCoast: floor } });
writeFileSync(out, files.get(r.file));
console.log(JSON.stringify({ ...r, bytes: files.get(r.file).length }));
