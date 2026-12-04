// The realms the owner's rulings make landlocked touch no sea on the map in the mod (K89: Hirolon lies inside the
// Hiloron ring, open only by the Hilorn Gap): no province of theirs shares a pixel edge with a sea province of
// map/definition.csv. Reads map/provinces.bmp, map/definition.csv and history/states.
//   node --test tools/politics/landlocked.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ZIN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
/** Landlocked realms and the ruling behind each. */
export const LANDLOCKED = Object.freeze({ HIR: 'K89 (5 November 2026): Hirolon is landlocked inside the Hiloron ring' });

/** Provinces of each landlocked realm that share an edge with a sea province: { tag: [[province, sea], ...] }. */
export function coastalProvinces(tags = Object.keys(LANDLOCKED)) {
  const colour = new Map(), sea = new Set();
  for (const line of readFileSync(path.join(ZIN, 'map/definition.csv'), 'utf8').split(/\r?\n/u)) {
    const f = line.split(';');
    if (f.length < 5 || !/^\d+$/u.test(f[0])) continue;
    colour.set((+f[1] << 16) | (+f[2] << 8) | +f[3], +f[0]);
    if (f[4] === 'sea') sea.add(+f[0]);
  }
  const ownerOf = new Map();
  for (const file of readdirSync(path.join(ZIN, 'history/states'))) {
    const t = readFileSync(path.join(ZIN, 'history/states', file), 'utf8');
    const owner = /\bowner\s*=\s*([A-Z0-9]{3})/u.exec(t)?.[1], ps = /provinces\s*=\s*\{([^}]*)\}/u.exec(t)?.[1];
    if (owner && ps && tags.includes(owner)) for (const p of ps.trim().split(/\s+/u)) ownerOf.set(+p, owner);
  }
  const bmp = readFileSync(path.join(ZIN, 'map/provinces.bmp'));
  const off = bmp.readUInt32LE(10), w = bmp.readInt32LE(18), h = Math.abs(bmp.readInt32LE(22)), row = Math.ceil((w * 3) / 4) * 4;
  const id = (x, y) => { const o = off + (h - 1 - y) * row + x * 3; return colour.get((bmp[o + 2] << 16) | (bmp[o + 1] << 8) | bmp[o]); };
  const found = Object.fromEntries(tags.map(t => [t, new Map()]));
  let above = new Array(w);
  for (let y = 0; y < h; y++) {
    const line = new Array(w);
    for (let x = 0; x < w; x++) line[x] = id(x, y);
    for (let x = 0; x < w; x++) {
      const a = line[x];
      for (const b of [x > 0 ? line[x - 1] : undefined, y > 0 ? above[x] : undefined]) {
        if (b === undefined || a === b) continue;
        for (const [p, q] of [[a, b], [b, a]]) if (ownerOf.has(p) && sea.has(q)) found[ownerOf.get(p)].set(p, q);
      }
    }
    above = line;
  }
  return Object.fromEntries(Object.entries(found).map(([t, m]) => [t, [...m]]));
}

test('the landlocked realms touch no sea province', () => {
  for (const [tag, list] of Object.entries(coastalProvinces())) assert.deepEqual(list, [], `${tag} (${LANDLOCKED[tag]}) touches the sea: ${JSON.stringify(list)}`);
});
