// The Ember Lands in pictures (owner answer 272, 27 November 2026, on the demon round): "the ember lands is mostly lands of hell and
// suffering. No men live in the ember lands, only corrupted men and men who are no longer men. And why are all demons depicted as
// boars?" Shared by the batch lint (batch.mjs) and the single event brief (event_single.mjs):
//   isEmber(key, realm)   an item of an Ember Lands realm: its key or realm names a realm of the region ember_lands in
//                         tools/content/data/world/roster.json (key, tag or a former name such as Volgan), or the demons, the
//                         Nether or the Ember Lands themselves
//   emberFaults(subject)  what an Ember Lands subject must not ask for: ordinary men or women, a pastoral or green land
//   boarFault(subject)    more than one boar-headed demon (the twelve accepted kinds are spread, one boar at most)
//   EMBER_BRIEF, DEMON_KINDS_BRIEF   the lines the single event brief adds
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

const EMBER = (() => {
  const s = new Set(['demon', 'demons', 'nether', 'ember', 'ember_lands']);
  try {
    const r = JSON.parse(readFileSync(path.join(ROOT, 'tools/content/data/world/roster.json'), 'utf8'));
    for (const x of r.realms.filter(x => x.region === 'ember_lands')) {
      // the realm's name too: event namespaces use it where the key differs (Oxur's key is red_order, its events zin_regional_oxur_*)
      for (const w of [x.key, x.tag, x.name?.split(/[\s(]/)[0], ...(x.formerLabels ?? []).map(l => l.split(/[\s(]/)[0])]) if (w) s.add(w.toLowerCase());
    }
  } catch { /* no roster: only the region words */ }
  return s;
})();

// Mirolon's side keeps ordinary men (the lead, 27 November 2026, relaying the owner's answer 272 for the court portraits): Mirolon
// itself, its march lordship Gialven (once Nan, roster key nan, the storm-wayfinders of the Nan Mountains), Luminor, Gelon and the beacon
// isle Fornoro (docs/world/regions/ember_lands.md §1.2 and the realm table).
export const MIROLON_SIDE = new Set(['mirolon', 'nan', 'gialven', 'luminor', 'gelon', 'fornoro']);

export function isEmber(key, realm = '') {
  const words = `${key ?? ''} ${realm ?? ''}`.toLowerCase().replace(/--/g, ' ').split(/[\s,_-]+/);
  if (words.some(w => MIROLON_SIDE.has(w))) return false;
  const joined = `${key ?? ''} ${realm ?? ''}`.toLowerCase();
  return words.some(w => EMBER.has(w)) || /ember[_-]+lands/.test(joined);
}

// Ordinary folk: a man, woman, crowd or trade named without the corruption that marks every living soul of the Ember Lands.
const FOLK = /\b(men|women|man|woman|male and female|people|folk|townsfolk|crowds?|farmers?|peasants?|villagers?|children|treasurers?|merchants?|keepers?|clerks?|scribes?|traders?|envoys? of men|mourners?|priests?|pilgrims?|servants?|soldiers?|guards?|sailors?|fishermen|herders?|hunters?)\b/i;
const CORRUPT = /\b(corrupted|no longer men|pact-changed|half-changed|ash-scarred|hollowed|thralls?|branded|demon|demons|devils?|the dead|undead|orcs?|goblins?|ogres?)\b/i;
const PASTORAL = /\b(green|emerald|verdant|lush|meadows?|pastures?|orchards?|gardens?|blossoms?|flowers?|reeds?|reed-lined|farms?|farmland|wheat|grassy|grasslands?|spring)\b/i;

export function emberFaults(subject) {
  const t = String(subject ?? '');
  const out = [];
  const folk = t.match(FOLK);
  // A folk word next to its corruption ("corrupted men", "men who are no longer men") is the Ember Lands' own people.
  if (folk && !new RegExp(`(${CORRUPT.source})[^.;,:]{0,30}\\b${folk[0]}\\b|\\b${folk[0]}\\b[^.;,:]{0,30}(${CORRUPT.source})`, 'i').test(t)) {
    out.push(`an Ember Lands scene with ordinary ${folk[0]} (owner answer 272: no men live there, only corrupted men and men who are no longer men; name them so, or show demons, the dead or the realm's own people)`);
  }
  const p = t.match(PASTORAL);
  if (p) out.push(`an Ember Lands scene asks for "${p[0]}" (owner answer 272: a land of hell and suffering in ash, ember, blood-red, sulphur and black stone, never pastoral or green)`);
  return out;
}

export function boarFault(subject) {
  const t = String(subject ?? '');
  const n = (t.match(/\bboar[- ]?(headed|skulled|faced)?\b/gi) ?? []).length;
  if (n > 1 || /\bboar[- ](headed|skulled|faced)\s+([\w-]+\s+){0,3}(demons|raiders|courtiers|envoys|warriors|guards|soldiers|hosts?|crowds?|ranks|figures|kin|lords|riders|companies|recruits|brutes)\b/i.test(t)) return 'more than one boar-headed demon (owner answer 272: spread the demons over the twelve accepted kinds; one boar-headed figure at most, leading the scene)';
  return null;
}

// Kept short: a scene with demons, another people and the Ember Lands carries three anatomy blocks, and the tool takes 4000 characters
// (b184 burrikkrit_7 came to 4296 with the longer lines).
export const EMBER_BRIEF = 'The Ember Lands: hell and suffering in ash, embers, blood-red, sulphur and black stone, never green or pastoral; any human is a corrupted, branded, half-changed man.';
export const DEMON_KINDS_BRIEF = 'Each demon a different kind: goat-skulled, beaked, bat-faced, bull-skulled, bare-boned, a fat ancient lord, a robed scholar; one boar-headed at most.';
