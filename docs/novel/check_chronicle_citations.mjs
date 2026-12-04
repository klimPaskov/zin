// Checks that every heading of the novel's notes (outline.md, story_bible.md, ...) cited by the in-game Chronicle still exists under
// that title and has text of its own. Run it after renaming or renumbering any heading in docs/novel/:
//   node docs/novel/check_chronicle_citations.mjs
// It exits 1 and lists each broken citation (entry id, note, heading); repoint those in tools/content/data/chronicle/entries/ and
// run node --test tools/content/chronicle.test.mjs. A heading cited by its title alone survives renumbering; a part heading
// ("Part One: The Waste") has no text of its own and cannot be cited.
import { loadChronicle, indexVault, vaultFilesFrom, sectionOf } from '../../tools/content/modules/chronicle.mjs';

const EMPTY = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
const data = loadChronicle(), vault = indexVault(vaultFilesFrom(null));
const broken = [];
let checked = 0;
for (const e of data.entries) for (const p of e.parts ?? []) for (const q of p.paragraphs ?? []) for (const s of q.sources ?? []) {
  if (!/^Novel\//.test(s.note ?? '')) continue;
  checked++;
  const note = vault.get(s.note), key = note && sectionOf(note, s), sec = note?.sections.get(key);
  if (!note) broken.push(`${e.id}: ${s.note} is gone`);
  else if (!sec) broken.push(`${e.id}: ${s.note} has no heading "${s.section}"`);
  else if (sec.sha256 === EMPTY) broken.push(`${e.id}: ${s.note} "${key}" has no text of its own`);
}
if (broken.length) {
  console.error(`${broken.length} of ${checked} Chronicle citations of the novel are broken:\n  ${broken.join('\n  ')}`);
  process.exit(1);
}
console.log(`All ${checked} Chronicle citations of the novel resolve.`);
