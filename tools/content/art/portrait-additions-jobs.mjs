// Portrait jobs of the roster additions (wave W3 of docs/plans/owner_review_20261105/additions_content_plan.md).
//   node tools/content/art/portrait-additions-jobs.mjs     writes docs/plans/owner_review_20261105/portrait_jobs_additions.json
// For every realm of roster.json `additions` one ruler portrait (`ruler_<tag>`), and for every new people (a people of portrait_kinds.json)
// a pool of POOL_SIZE portraits (`pool_<people>_<n>`) for its other characters. A ruler of a people that already has pools (men, elves,
// goblins, orcs, trolls, yeti, dwarves, gnomes, dwarf goblins, demons) is drawn from that people's own axes. The brief follows
// hoi4-character-art-direction section 8: the anatomy and the clause first, then the member's own row of the variety matrix, the scale
// cue and the frame. An owner drawing is sent only when it names no other country: the two devil cards go to the one devil realm.
// Deterministic. The pictures are saved as art/source/portraits/v5/additions/<people>/<id>.png and wait for W1's people and culture
// data before they are wired (they are not in portrait_pools.json yet).
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PARTS } from './portrait-redraw-jobs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(here, '../../..');
const DATA = path.join(here, '../data/world');
const read = f => JSON.parse(readFileSync(path.join(DATA, f), 'utf8'));
const roster = read('roster.json'), { kinds } = read('portrait_kinds.json');
const { pick, AGE_MEN, FACE, NOSE, MARK, BEARD, EXPRESSION, ANGLE, LIGHT, STATION, BUILD, SKIN, PEOPLE_AXES, AGE_PEOPLE, NOUN, SCALE, PLAIN_PEOPLE, BARE, LONG_LIVED, styleFor, cap, anatomy, YETI_LOOK, ELF_PLAIN, AGE_LONG, PLAIN } = PARTS;
export const OUT = path.join(ROOT, 'docs/plans/owner_review_20261105/portrait_jobs_additions.json');
export const POOL_SIZE = 3;
// Pool pictures drawn after the courts were written (portrait_receipts/B*.json): the wearers of the new peoples outgrew three pictures at five
// wearers each. Pictures pool_<people>_4 onwards, one per extra.
export const EXTRA_POOL = { venkir: 7, streimai: 6, chalgwyn: 5, kuthar: 3, nurioth: 3, gwyrrith: 3, koldrok: 3, selaar: 3, ulvkarn: 3, ulazek: 3, meqqar: 3, iselwen: 3, tiruun: 1, rudthel: 1, suunaq: 1, dunorar: 1, baazir: 1, esiroth: 1, chorwyn: 1, tzurkan: 1, rundhrem: 1, hoolshiin: 1 };
// The sixth picture of six peoples serves one court character; its office goes into the brief (tranche B05).
export const OFFICE = { pool_koldrok_6: 'Watcher of the Pack-Ice, a lookout who stares over ice and wind', pool_meqqar_6: 'Pool-Keeper of the Lagoon, a keeper of still water', pool_ulvkarn_6: 'Keeper of the Newly Claimed, a wardlike overseer of new subjects', pool_iselwen_6: 'Answerer at the Dusk Door, one who speaks for the threshold', pool_ulazek_6: 'Seller of Cures, a healer-trader who carries remedies', pool_selaar_6: 'Watcher of the Oak Edge, a forest-border sentinel' };
const DISTINCT = ' It must look clearly different from the other pictures of its people: another head shape, colouring and clothing.';
// Drawings that name one realm only (cards 45 and 46, the devil of Ergos).
const DRAWINGS = { devils: ['IMG_20261023_115223', 'IMG_20261023_115319'] };
const CLAUSE = anatomy.clause;
// Peoples with no human face to carry an expression or to dress as a man would.
const HUMAN_KIND = new Set(['arcanists']);
const STERN = ['a stern stare', 'a cold flat stare', 'a grim set mouth', 'a proud raised chin', 'a suspicious squint', 'tired heavy-lidded eyes', 'a weary, watchful look'];
const FACELESS = new Set(['kuthar', 'kaar', 'zhavesh', 'gektor', 'hoolshiin', 'nyelith', 'chalgwyn', 'lumwen', 'nuurlen', 'rundhrem', 'devils']);

function brief(people, region, female, key, i, ruler) {
  const row = k => pick(k[1], key, i, k[0]), lines = [];
  const kind = kinds[people];
  if (HUMAN_KIND.has(people)) lines.push(`${cap(kinds[people].noun)}${ruler ? ', a ruler' : ''}: ${anatomy.peoples[people].features}.`);
  if (HUMAN_KIND.has(people)) {
    // A man of a guild: his own row of the human axes after the people's mark.
    lines.push(`This man: ${row(['age', AGE_MEN])}, ${row(['build', BUILD])}, ${row(['face', FACE])}, ${row(['nose', NOSE])}, ${row(['skin', SKIN[region] ?? SKIN.middle_lands])}, ${row(['mark', MARK])}, ${row(['plain', PLAIN])}; ${row(['expr', EXPRESSION])}, ${row(['angle', ANGLE])}. Clearly a man, a real imperfect face, not a model face.`);
  }
  else if (kind || people !== 'men' && people !== 'elves') {
    const a = anatomy.peoples[people], axes = kind?.axes ?? PEOPLE_AXES[people];
    const noun = kind?.noun ?? `${NOUN[people] ?? 'a being'}`;
    lines.push(`${cap(noun)}${ruler ? ', a ruler' : ''}, a non-human being: ${a.features}${PLAIN_PEOPLE[people] ? `; ${PLAIN_PEOPLE[people]}` : ''}.`);
    lines.push(`Not ${a.reject.join(', not ')}; ${CLAUSE}.`);
    // Siblings of one people cycle through the first axes in turn, so two rulers or pool members never share the leading look (pilot findings).
    const own = axes.map((ax, j) => (j < 2 && ax.length > 1 ? ax[(i + j * 2) % ax.length] : pick(ax, key, i, `ax${j}`)));
    // Pictures past the third of a pool (i = n + 10 > 13) repeat the cycle: their trailing axes are drawn afresh, so siblings still differ.
    if (!ruler && i > 13) for (let j = 2; j < axes.length; j++) own[j] = pick(axes[j], key, i, `late${j}`);
    if (!kind && !BARE.has(people) && !LONG_LIVED.has(people)) own.push(row(['age', AGE_PEOPLE]), row(['mark', MARK]));
    const sex = kind?.sex ?? (female ? 'female' : 'male');
    if (sex === 'female') own.unshift('clearly female, shown by long braided hair, earrings and a softer jaw');
    lines.push(`This individual: ${own.join(', ')}; ${FACELESS.has(people) ? '' : `${row(['expr', STERN])}, `}${row(['angle', ANGLE])}.`);
    if (kind?.scale) lines.push(kind.scale);
    else if (!kind && SCALE[people]) lines.push(SCALE[people]);
    if (ruler) lines.push("A ruler's bearing, shown by one distinct piece of regalia (a crown, circlet, torc, mantle, collar or helm) of a single material that suits its people, worn as its own body allows. No necklaces of seashells or fangs, no human tailoring that does not fit it.");
  } else {
    const skin = row(['skin', SKIN[region] ?? SKIN.middle_lands]);
    if (people === 'elves') {
      lines.push(`An elf of Aoaz${ruler ? ', a ruler' : ''}, a non-human being: ${anatomy.peoples.elves.features}. Not ${anatomy.peoples.elves.reject.join(', not ')}; ${CLAUSE}.`);
      lines.push(`Elves age slowly: ${row(['agel', AGE_LONG])}, ${row(['mark', MARK])}, ${row(['eplain', ELF_PLAIN])}. Clearly a man, a male elf with a heavy jaw and brow, not a model face. ${row(['expr', EXPRESSION])}, ${row(['angle', ANGLE])}.`);
    } else {
      lines.push(`A ${female ? 'woman' : 'man'} of Aoaz${ruler ? ', a ruler' : ''}, ${row(['age', AGE_MEN])}, ${row(['build', BUILD])}, with ${row(['face', FACE])}, ${row(['nose', NOSE])}, ${skin}, ${female ? 'hair pulled back under a plain cap' : row(['beard', BEARD])}, ${row(['mark', MARK])}.`);
      lines.push(`Expression: ${row(['expr', EXPRESSION])}; ${row(['angle', ANGLE])}. A real, imperfect, individual face, not a model face: ${row(['plain', PLAIN])}; ${female ? 'clearly a woman' : 'clearly a man'}. Dressed ${row(['station', STATION])}, with a ruler's mark of office (a chain, a circlet, a signet or a furred collar) and no embroidered bands.`);
    }
  }
  lines.push('Close head-and-shoulders portrait: the whole head (with horns, antlers, crest, crown or ears) inside the frame with a clear band of plain background above its highest point, about a tenth of the height, eyes at about 38% of the height, shoulders running off the sides and bottom. ' + cap(row(['light', LIGHT])) + '. Painterly oil portrait with visible brushwork. No cross, cross-shaped or four-armed ornament, no church vestments, no embroidered bands or panels on robes (K26). No text, no frame, no second figure' + (kind?.scale || SCALE[people] ? ' except the scale cue' : '') + '. Not resembling anyone from books, films or games.');
  return lines.join(' ').replace(/\s+/g, ' ').trim();
}

export function buildAdditionJobs() {
  const jobs = [], people = new Set();
  for (const a of roster.additions) {
    people.add(a.people);
    const key = `ruler.${a.people}`, id = `ruler_${a.tag.toLowerCase()}`;
    const idx = roster.additions.filter(x => x.people === a.people).findIndex(x => x.tag === a.tag);
    const drawings = (DRAWINGS[a.people] ?? []).map(img => ({ path: `docs/reference/originals/owner-drawings/${img}.jpg`, role: 'subject_anchor', drawing: img }));
    jobs.push({
      id, tag: a.tag, realm: a.name, kind: 'ruler', people: a.people, region: a.region, priority: 1,
      out: `art/source/portraits/v5/additions/${a.people}/${id}.png`,
      references: [...drawings, ...(a.people === 'yeti' ? [YETI_LOOK] : [])], style_refs: styleFor(a.region),
      idempotency_key: `or20261105-${id}-a`, brief: brief(a.people, a.region, false, key, idx, true),
    });
  }
  for (const p of kinds ? Object.keys(kinds).filter(k => people.has(k)) : []) {
    for (let n = 1; n <= POOL_SIZE + (EXTRA_POOL[p] ?? 0); n++) {
      const id = `pool_${p}_${n}`, key = `pool.${p}`;
      const drawings = (DRAWINGS[p] ?? []).map(img => ({ path: `docs/reference/originals/owner-drawings/${img}.jpg`, role: 'subject_anchor', drawing: img }));
      jobs.push({
        id, kind: 'pool', people: p, priority: 2, out: `art/source/portraits/v5/additions/${p}/${id}.png`,
        references: drawings, style_refs: styleFor('middle_lands'), idempotency_key: `or20261105-${id}-a`,
        brief: brief(p, 'middle_lands', kinds[p].sex === 'female', key, n + 10, false) + (OFFICE[id] ? ` Its office: ${OFFICE[id]}; show it by one plain attribute of the office, not by a crown.${DISTINCT}` : ''),
      });
    }
  }
  jobs.sort((x, y) => x.priority - y.priority || x.people.localeCompare(y.people, 'en') || x.id.localeCompare(y.id, 'en'));
  for (const j of jobs) if (j.brief.length > 4000) throw new Error(`${j.id}: brief is ${j.brief.length} characters (the limit is 4000)`);
  return jobs;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const jobs = buildAdditionJobs();
  writeFileSync(OUT, JSON.stringify({ schema: 'zin-portrait-additions-jobs/1', generator: 'tools/content/art/portrait-additions-jobs.mjs', family: 'leader_portrait', provider: 'chatgpt_login', model: 'gpt-6-luna', feature_slug: 'owner_review_portraits', jobs }, null, 1) + '\n');
  const by = {}; for (const j of jobs) by[j.kind] = (by[j.kind] ?? 0) + 1;
  console.log(JSON.stringify({ jobs: jobs.length, by, withDrawings: jobs.filter(j => j.references.some(r => r.drawing)).length }));
}
