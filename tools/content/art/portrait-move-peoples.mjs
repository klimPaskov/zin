// Moves characters between portrait pools when their people changes (K79/K86 and later), keeping the plan's checks satisfied.
//   node tools/content/art/portrait-move-peoples.mjs <moves.json> [--check]     (PORTRAIT_POOLS_FILE=<path> works on another copy of the plan)
// moves.json: { moves: [{ from: "<pool key>", to: "<pool key>", ids: ["<character id>", ...] }], hold: [{ id: "<held id>", reason: "...", from: "<pool key>", ids: [...] }] }
// A character leaves its old pool's `characters` list (or a held group's, `from: "held:<id>"`) and joins the end of the new pool's (or of a `held` entry, which the plan counts
// as planned). The script prints, for each target pool, its pictures, its characters and the largest number of one realm's characters,
// and fails when a realm has more characters than the pool has pictures or a picture would serve more than SERVE_CAP characters.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVE_CAP } from '../modules/portraits.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
// Only portrait_pools.json, the plan the build reads (portrait_pools.base.json is the older base of art/portrait_reassign.mjs and holds no members).
const FILES = [process.env.PORTRAIT_POOLS_FILE ?? path.join(here, '../data/world/portrait_pools.json')];
const [movesFile] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const check = process.argv.includes('--check');
const { moves = [], hold = [] } = JSON.parse(readFileSync(path.resolve(movesFile), 'utf8'));
let failed = false;
for (const file of FILES) {
  const isBase = file.endsWith('.base.json');
  const plan = JSON.parse(readFileSync(file, 'utf8'));
  const pools = new Map(plan.pools.map(p => [p.key, p]));
  // `from` is a pool key, or `held:<held id>` for a character of a held group.
  const take = (from, ids) => ids.map(id => {
    const list = from.startsWith('held:') ? plan.held.find(h => h.id === from.slice(5)).characters : pools.get(from).characters;
    const i = list.findIndex(c => c.id === id);
    if (i < 0) throw new Error(`${id} is not in ${from}`);
    return list.splice(i, 1)[0];
  });
  for (const m of moves) pools.get(m.to).characters.push(...take(m.from, m.ids));
  if (!isBase) for (const h of hold) {
    plan.held ??= [];
    const entry = plan.held.find(x => x.id === h.id) ?? plan.held[plan.held.push({ id: h.id, status: 'held', reason: h.reason, characters: [] }) - 1];
    entry.characters.push(...take(h.from, h.ids));
  }
  for (const m of moves) {
    const p = pools.get(m.to), byRealm = new Map();
    for (const c of p.characters) byRealm.set(c.tag, (byRealm.get(c.tag) ?? 0) + 1);
    const worst = Math.max(...byRealm.values()), uses = Math.ceil(p.characters.length / p.members.length);
    const bad = worst > p.members.length || uses > SERVE_CAP;
    if (bad) failed = true;
    console.log(JSON.stringify({ file: path.basename(file), pool: m.to, pictures: p.members.length, characters: p.characters.length, largestRealm: worst, perPicture: uses, ok: !bad }));
  }
  if (!check) writeFileSync(file, JSON.stringify(plan, null, 1) + '\n');
}
if (failed) { console.error('a pool is too small for its characters'); process.exitCode = 1; }
