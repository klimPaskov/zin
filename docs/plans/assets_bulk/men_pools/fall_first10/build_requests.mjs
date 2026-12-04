// Builds the request files for the fall's first ten (owner answer 378, lead 29 November 2026 and 4 December 2026).
// Each man's subject comes from men_pools/aenor_fall_subjects_*.json; the painted style line and the crop
// closing follow the fall's briefs. The style anchors are accepted human portraits from the k285 men's pool,
// and the brief states that they set the painting style only. Keys take the next free version in the ledger.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../..');
const MEN = path.join(ROOT, 'docs/plans/assets_bulk/men_pools');
const OUT = path.join(MEN, 'fall_first10');

const TEN = [
  ['ruler_lumesul_behind', 'parim'],
  ['zin_dolard_derrin', 'parim'],
  ['ruler_draneras_behind', 'leimon'],
  ['zin_vurnel_halric', 'leimon'],
  ['zin_otesel_orsel', 'arcedor'],
  ['zin_merandor_irvel', 'merandor'],
  ['zin_korel_lomar', 'eronola'],
  ['zin_nolkesir_cormel', 'torenor'],
  ['zin_maelekaer_sandrel', 'avenora'],
  ['zin_aenor_hadrel', 'avenora'],
];

const STYLE = 'Painted medieval-fantasy portrait in ZIN\'s own painted style: visible brushwork, simplified planes, a little stylisation of the features, warm illustrated colour with a painter\'s hand; not a photograph, not a film still, no photoreal or glossy skin, no beauty lighting, no model\'s jaw.';
const ANCHOR_NOTE = 'The style reference sets the painting style only, not the face, costume, backdrop or the man\'s marks.';
const CLOSING = 'A head-and-shoulders portrait composed for a 156 by 210 crop: the top of the skull about 6 percent of the picture height below the top edge, the head from crown to chin about 47 percent of the height, the shoulders run off the sides and bottom, the face not touching the frame. No second figure, no text, no border, no cross on any crown or badge, no spyglass, monocle, buttons or peaked cap.';
const ANCHORS = ['art/source/portraits/v5/men/men_caravan_princes_male_2_k285.png', 'art/source/portraits/v5/men/men_caravan_princes_male_5_k285.png'];

// the subject files, by id
const subjects = {};
for (const f of readdirSync(MEN).filter(n => /^aenor_fall_subjects_.*\.json$/.test(n))) {
  for (const s of JSON.parse(readFileSync(path.join(MEN, f), 'utf8')).subjects) subjects[s.id] = s.subject;
}

// the next free version of each key, from the image ledger
const ledger = readFileSync(path.join(ROOT, '.hoi4-imagegen/ledger.jsonl'), 'utf8').split('\n').filter(Boolean);
const keys = new Set();
for (const l of ledger) { try { const d = JSON.parse(l); const k = d.data?.idempotency_key; if (k) keys.add(k); } catch {} }
function nextVersion(id) {
  const prefix = `k285_aenor_fall_${id}-v`;
  let max = 0;
  for (const k of keys) if (k.startsWith(prefix)) max = Math.max(max, Number(k.slice(prefix.length)) || 0);
  return max + 1;
}

const built = [];
for (const [id, realm] of TEN) {
  const subject = subjects[id];
  if (!subject) throw new Error(`no subject for ${id}`);
  const v = nextVersion(id);
  const key = `k285_aenor_fall_${id}-v${v}`;
  const brief = `Create one Hearts of Iron IV leader portrait of a human man, a real human face, of the ${realm} set of Aenor's fall. ${subject} ${STYLE} ${ANCHOR_NOTE} ${CLOSING}`;
  const req = {
    family: 'leader_portrait', provider: 'chatgpt_login', model: 'gpt-6-luna', feature_slug: 'k285_aenor_fall',
    asset: id, approve: true, idempotency_key: key, brief,
    references: ANCHORS.map(p => ({ path: p, role: 'style_anchor' })),
  };
  writeFileSync(path.join(OUT, `${id}.request-v${v}.json`), JSON.stringify(req, null, 1) + '\n');
  built.push(`${id} ${key}`);
}
console.log(built.join('\n'));
