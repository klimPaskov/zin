// Roster v2: the operations that write ownership_v2.json into the map's state histories (docs/plans/roster_v2_build/plan.md, section 4
// step 3; the lead's go of 22 November 2026). It reads tools/content/data/world/ownership_v2.json and today's history/states, and writes
// the arguments of one hoi4.map_rewrite call with a single `update_states` operation (owner, controller, cores and claims per state):
//   owner and controller  the state's holder in ownership_v2.json; a wild state has none (it is unowned land, as today's 22 are);
//   cores                 the new owner, and the cores of the realms that start without land and are released in play (Leimon, Arcedor,
//                         Eronola, Torenor, Aenoro, Dolpar, Mustnom, Hrakbrund), which keep their cores where they have them today;
//   claims                none: the histories add claims only where a chapter names a dispute (tranche T3).
// Only states whose owner, controller, cores or claims change are listed. The call runs on a scratch modRoot outside the tree, never on
// the live workspace (the map skill's scratch route), under the machine's heavy-job slot; tools/migrations/roster_v2_ownership_write.md
// says how. Nothing here writes the tree.
//
//   node tools/migrations/roster_v2_ownership_write.mjs OUT.json [--mod DIR]    the arguments (deterministic), read from DIR (default the tree)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const RELEASED = new Set(['LEI', 'ARO', 'ERO', 'IFO', 'ORH', 'DOL', 'MUS', 'HRA']);

export function stateHistory(text) {
  const id = Number(/\bid\s*=\s*(\d+)/.exec(text)?.[1]);
  // the history block by its braces (it may stand before or after `provinces`)
  let h = '';
  const at = /\bhistory\s*=\s*\{/.exec(text);
  if (at) { let depth = 0, i = at.index + at[0].length - 1; const start = i + 1; for (; i < text.length; i++) { if (text[i] === '{') depth++; else if (text[i] === '}' && --depth === 0) break; } h = text.slice(start, i); }
  const owner = /\bowner\s*=\s*([A-Za-z0-9]{3})/.exec(h)?.[1] ?? null;
  const controller = /\bcontroller\s*=\s*([A-Za-z0-9]{3})/.exec(h)?.[1] ?? null;
  const cores = [...h.matchAll(/\badd_core_of\s*=\s*([A-Za-z0-9]{3})/g)].map(m => m[1]);
  const claims = [...h.matchAll(/\badd_claim_by\s*=\s*([A-Za-z0-9]{3})/g)].map(m => m[1]);
  return { id, owner, controller, cores, claims };
}

export function operations(mod = ROOT) {
  const own = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/ownership_v2.json'), 'utf8'));
  const dir = path.join(mod, 'history/states');
  const today = new Map();
  for (const f of readdirSync(dir).filter(n => n.endsWith('.txt'))) { const s = stateHistory(readFileSync(path.join(dir, f), 'utf8')); today.set(s.id, s); }
  const updates = [], problems = [];
  for (const s of own.states) {
    const t = today.get(s.id);
    if (!t) { problems.push(`state ${s.id}: no state file`); continue; }
    const owner = s.holder === 'wild' ? null : s.tag;
    if (s.holder !== 'wild' && !owner) { problems.push(`state ${s.id}: ${s.holder} has no tag`); continue; }
    const cores = [...new Set([...(owner ? [owner] : []), ...t.cores.filter(c => RELEASED.has(c))])].sort();
    const same = t.owner === owner && t.controller === owner && JSON.stringify([...new Set(t.cores)].sort()) === JSON.stringify(cores) && t.claims.length === 0;
    if (same) continue;
    updates.push({ stateId: s.id, changes: { owner, controller: owner, cores, claims: [] } });
  }
  updates.sort((a, b) => a.stateId - b.stateId);
  return { args: { operations: [{ id: 'roster-v2-ownership', kind: 'update_states', summary: 'Roster v2: every state to its holder in ownership_v2.json; wild states unowned', updates }] }, problems, count: updates.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = process.argv[2];
  const mod = process.argv.includes('--mod') ? process.argv[process.argv.indexOf('--mod') + 1] : ROOT;
  const r = operations(mod);
  console.log(`${r.count} states change; problems ${r.problems.length}`); for (const p of r.problems.slice(0, 20)) console.log('  ' + p);
  if (out && !r.problems.length) writeFileSync(out, JSON.stringify(r.args, null, 1) + '\n');
}
