// Tags for the realms that roster v2 gains after pass 13 (deterministic; run from the repository root):
//   - Aenor's fall realms (the lore lane's K180 C1 list: k180_c1_fall_tags.json in the lead group's shared notes folder);
//   - the realms of the owner's map labels (answer 268; docs/plans/world_build/label_realms.json, status new or on_map); a label realm
//     that a later answer rules out or renames leaves the draft (answer 296).
// Both sets are taken in one pass against today's roster, the draft, vanilla, the reserved words and every Workshop and sibling mod's
// country tags, so no two collide, and written into docs/plans/roster_v2_build/new_tags_draft.json, where the roster v2 apply reads a new
// realm's tag. A realm with a tag of today keeps it. Nothing builds with these tags before the tag-ceiling proof (the lead).
//   node docs/plans/world_build/scripts/merge_tags.mjs <fall_tags.json> [--apply]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const { deriveTag, refused, candidates } = await import(pathToFileURL(path.join(ROOT, 'tools/content/lib/tags.mjs')).href);
const rd = rel => JSON.parse(readFileSync(path.join(ROOT, rel), 'utf8'));
const [fallFile] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const apply = process.argv.includes('--apply');

const roster = rd('tools/content/data/world/roster.json').realms;
const draftPath = 'docs/plans/roster_v2_build/new_tags_draft.json';
const draft = rd(draftPath);
const v2 = new Map(rd('docs/world/roster/roster_v2.json').realms.map(r => [r.key, r]));
const taken = new Set([...roster.map(r => r.tag), ...draft.tags.map(t => t.tag)]);
// every Workshop and sibling mod's country tags
const scan = dir => {
  if (!existsSync(dir)) return;
  for (const m of readdirSync(dir)) {
    const ct = path.join(dir, m, 'common', 'country_tags');
    if (!existsSync(ct)) continue;
    for (const f of readdirSync(ct)) for (const x of readFileSync(path.join(ct, f), 'latin1').matchAll(/^\s*([A-Z][A-Z0-9]{2})\s*=/gm)) taken.add(x[1]);
  }
};
scan('C:/Program Files (x86)/Steam/steamapps/workshop/content/394360');
scan(path.join(ROOT, '..'));
// 0. label realms that an answer has since ruled out or renamed (answer 296: Cream and Tritons Purasula have no realm, Lerenwaith becomes
// Kelvarn) leave the draft, so their tags go free; a renamed realm takes a tag of its new name in step 2 (its old tag is free for it)
const live = new Set(rd('docs/plans/world_build/label_realms.json').candidates.filter(c => c.status === 'new' || c.status === 'on_map').map(c => c.key));
// (a label realm the roster v2 table now carries, such as Mp'E or Perloja from labelled.json, keeps its row)
const drop = draft.tags.filter(t => (t.source || '').startsWith('answer 268') && !live.has(t.key) && !v2.has(t.key));
for (const t of drop) taken.delete(t.tag);
const haveKey = new Set(draft.tags.filter(t => !drop.includes(t)).map(t => t.key));
const add = [], problems = [];
// 1. Aenor's fall: the lore lane's tags, checked again here
const fall = JSON.parse(readFileSync(fallFile, 'utf8')).rows;
for (const r of fall) {
  const today = v2.get(r.key)?.today?.tag;
  if (today) { if (today !== r.tag) problems.push(`${r.key}: today's tag ${today}, the list says ${r.tag}`); continue; }
  if (haveKey.has(r.key)) continue;
  const why = taken.has(r.tag) ? 'taken' : refused(r.tag, taken);
  if (why) { problems.push(`${r.key} (${r.name}): ${r.tag} refused: ${why}`); continue; }
  taken.add(r.tag); haveKey.add(r.key);
  add.push({ key: r.key, name: r.name, land: v2.get(r.key)?.land ?? 'middle_lands', kind: r.kind, targetStates: null, tag: r.tag, firstCandidate: r.tag, fallback: false, source: `the lore lane, K180 C1 (${r.basis || 'derived'})` });
}
// 2. the realms of the owner's labels
for (const c of rd('docs/plans/world_build/label_realms.json').candidates.filter(c => c.status === 'new' || c.status === 'on_map')) {
  if (haveKey.has(c.key) || v2.get(c.key)?.today?.tag) continue;
  const first = candidates(c.name)[0];
  let tag = deriveTag(c.name, taken);
  // a short name with no free derived candidate takes three of its own letters in order (the lore lane's Ardan RDN; RNE, BGL, GDR),
  // then its first two letters with a third from its own letters again
  if (!tag) {
    const L = c.name.toUpperCase().replace(/[^A-Z]/g, '');
    const trip = [];
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) trip.push(L[i] + L[j] + L[k]);
    for (const a of L) trip.push(L.slice(0, 2) + a);
    tag = trip.find(t => !taken.has(t) && !refused(t, taken)) ?? null;
  }
  if (!tag) { problems.push(`${c.key} (${c.name}): no free tag`); continue; }
  taken.add(tag); haveKey.add(c.key);
  add.push({ key: c.key, name: c.name, land: c.region, kind: 'ordinary realm', targetStates: Number(c.states ?? 1), tag, firstCandidate: first, fallback: tag !== first, source: 'answer 268: a realm of the owner\'s map labels (docs/plans/world_build/label_realms.json)' });
}
// 2b. realms an answer cuts from a roster realm (docs/plans/world_build/split_realms.json; answer 299: the Bloodsap Wood)
for (const c of rd('docs/plans/world_build/split_realms.json').realms) {
  if (haveKey.has(c.key)) continue;
  const tag = deriveTag(c.name.replace(/^The /, ''), taken);
  if (!tag) { problems.push(`${c.key} (${c.name}): no free tag`); continue; }
  taken.add(tag); haveKey.add(c.key);
  add.push({ key: c.key, name: c.name, land: c.land, kind: 'strange realm', targetStates: c.target, tag, firstCandidate: candidates(c.name.replace(/^The /, ''))[0], fallback: false, source: `answer ${c.answer}: cut from ${c.cutFrom} (docs/plans/world_build/split_realms.json)` });
}
// 2c. realms a chapter adds on the map after the draft (answer 398: Seyrun and the Unrelieved), with no tag of today and none in the draft;
// the wild pseudo-realms (wild_<land>) take none
for (const r of v2.values()) {
  if (!r.onMap || r.today?.tag || haveKey.has(r.key) || r.key.startsWith('wild_')) continue;
  const bare = r.name.replace(/^The /, '');
  const tag = deriveTag(bare, taken);
  if (!tag) { problems.push(`${r.key} (${r.name}): no free tag`); continue; }
  taken.add(tag); haveKey.add(r.key);
  add.push({ key: r.key, name: r.name, land: r.land, kind: r.kind, targetStates: r.states?.target ?? null, tag, firstCandidate: candidates(bare)[0], fallback: tag !== candidates(bare)[0], source: `a chapter realm (${r.source})` });
}
const tags = add.map(a => a.tag);
if (new Set(tags).size !== tags.length) problems.push('duplicate tags among the new rows');
console.log(JSON.stringify({ fall: add.filter(a => a.source.startsWith('the lore')).length, labels: add.filter(a => a.source.startsWith('answer')).length, added: add.map(a => `${a.key} ${a.tag}`), dropped: drop.map(t => `${t.key} ${t.tag}`), problems }, null, 1));
if (apply && !problems.length) {
  draft.tags = draft.tags.filter(t => !drop.includes(t));
  draft.tags.push(...add);
  writeFileSync(path.join(ROOT, draftPath), JSON.stringify(draft, null, 1) + '\n');
  console.log('wrote', draftPath, draft.tags.length);
}
