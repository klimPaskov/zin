// Roster v2, tranche T3: the four wars of the first day on the chapters' sides (owner answer 26; plan.md section 4 step 7). It rewrites
// tools/content/data/first_wars.json:
//   the Hearth-Iron   Goldoroth, Doldes (the Dark Gate under its realm name) and Brakurg against Dondor, Blackton, Belonton and the Urdung
//                     (dark_lands.md section 9 and the realm table);
//   the Grey Ford     unchanged: Gunwyn, Thenon and Pellkith against Girdon, Werlendor and Saopon (west_lands.md);
//   the Seven Wells   Stabilo and Drak against Noris and Mostok; Rhumarae is free and outside the war (east_lands.md, its realm row);
//   the Runaways      Coldor, Horidor, Hendair and Grindok against Melkgard and Faaennar (cold_lands.md section 9); Dountumm is gone and
//                     Zhagrask (today's Portogalor) is not at war on the first day.
// A realm that joins a side takes the AI line and the opinion pairs of a fellow member of its side, with its own name. The file is plain
// two-space JSON, so the rewrite keeps its layout.
//
//   node tools/migrations/roster_v2_first_wars.mjs             dry run
//   node tools/migrations/roster_v2_first_wars.mjs --out DIR   writes DIR/tools/content/data/first_wars.json
//   node tools/migrations/roster_v2_first_wars.mjs --apply     writes the tree (only with the roster migration, plan.md section 12)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const FILE = 'tools/content/data/first_wars.json';
export const RENAME = { 'Dark Gate': 'Doldes' };
export const SIDES = {
  hearth_iron: { sideA: ['Goldoroth', 'Doldes', 'Brakurg'], sideB: ['Dondor', 'Belonton', 'Blackton', 'The Urdung'] },
  grey_ford: { sideA: ['Gunwyn', 'Thenon', 'Pellkith'], sideB: ['Girdon', 'Saopon', 'Werlendor'] },
  seven_wells: { sideA: ['Stabilo', 'Drak'], sideB: ['Noris', 'Mostok'] },
  runaways: { sideA: ['Coldor', 'Horidor', 'Hendair', 'Grindok'], sideB: ['Melkgard', 'Faaennar'] },
};

export function migrate(data) {
  const d = structuredClone(data);
  const rn = n => RENAME[n] ?? n;
  for (const w of d.wars) {
    const want = SIDES[w.key];
    if (!want) throw new Error(`first_wars: no sides for ${w.key}`);
    w.attacker = rn(w.attacker); w.defender = rn(w.defender);
    const oldA = w.sideA.map(rn), oldB = w.sideB.map(rn);
    const keep = new Set([...want.sideA, ...want.sideB]);
    w.ai = (w.ai ?? []).map(a => ({ ...a, who: rn(a.who), enemy: rn(a.enemy) })).filter(a => keep.has(a.who) && keep.has(a.enemy));
    w.opinions = (w.opinions ?? []).map(([a, b, m]) => [rn(a), rn(b), m]).filter(([a, b]) => keep.has(a) && keep.has(b));
    for (const [side, old, other] of [['sideA', oldA, want.sideB], ['sideB', oldB, want.sideA]]) {
      for (const n of want[side].filter(x => !old.includes(x))) {
        const mate = want[side].find(x => x !== n && old.includes(x) && x !== want[side][0]) ?? want[side][0];
        for (const a of w.ai.filter(a => a.who === mate)) w.ai.push({ ...a, who: n });
        for (const [x, y, m] of w.opinions.filter(([x, y]) => x === mate || y === mate)) w.opinions.push([x === mate ? n : x, y === mate ? n : y, m]);
      }
    }
    w.sideA = want.sideA; w.sideB = want.sideB;
    if (w.sideA[0] !== w.attacker || w.sideB[0] !== w.defender) throw new Error(`first_wars: ${w.key}: each side begins with its leader`);
  }
  return d;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const before = JSON.parse(readFileSync(path.join(ROOT, FILE), 'utf8'));
  const after = migrate(before);
  for (const w of after.wars) console.log(w.key, '|A', w.sideA.join(', '), '|B', w.sideB.join(', '), '| ai', w.ai.length, '| opinions', w.opinions.length);
  const out = process.argv.includes('--apply') ? ROOT : process.argv.includes('--out') ? path.resolve(process.argv[process.argv.indexOf('--out') + 1]) : null;
  if (out) { mkdirSync(path.dirname(path.join(out, FILE)), { recursive: true }); writeFileSync(path.join(out, FILE), JSON.stringify(after, null, 2) + '\n'); console.log('wrote', path.join(out, FILE)); }
}
