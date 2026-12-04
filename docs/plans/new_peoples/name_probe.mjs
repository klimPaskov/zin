// Name probe of the new-peoples proposal (docs/plans/new_peoples). Read-only: it builds the proposed dark-elf language
// Umbric in memory from the Elder Elvish forms and sound laws, runs the ZIN name generator on it, and checks compounds.
//   node docs/plans/new_peoples/name_probe.mjs . black+=ath grave+hall          (Umbric compounds; '=' marks a raw suffix)
//   PROBE=Nuril,Umbethir node docs/plans/new_peoples/name_probe.mjs .          (registry probe of finished names)
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const root = process.argv[2];
const lib = await import(pathToFileURL(path.join(root, 'tools/content/lib/language_generator.mjs')).href);
const laws = await import(pathToFileURL(path.join(root, 'tools/content/lib/sound_laws.mjs')).href);
const data = lib.loadNamingData();
const L = data.languages.languages;
const proto = data.languages.families.elvish.proto;
const LAWS = ['proto-language: Elder Elvish', 'ss > s', 'o > u', 's > sh before a vowel', 'w > v before a vowel', 'final -e > -eth', 'final vowel lost in words of two or more syllables'];
const parsed = laws.parseLaws(LAWS, { nuclei: ['ae', 'ia', 'ie', 'ea', 'ei', 'ai'] });
if (parsed.unknown.length) console.log('UNKNOWN', parsed.unknown);
const ap = w => laws.applyLaws(w, parsed);
const syl = structuredClone(L.sylvan);
const u = structuredClone(syl);
u.id = 'umbric'; u.name = 'Umbric'; u.endonym = 'Umbreth'; u.parent = 'elder';
u.sound_laws = LAWS.slice(1);
u.sound = { ...syl.sound, rules: ['names end in a consonant: -eth -ir -ath -un -ar', 'o darkens to u', 's before a vowel is sh'], signature: ['sh', 'eth', 'u for o', 'final vowel lost'] };
for (const [k, e] of Object.entries(u.elements)) {
  const f = ap(proto[k] ?? e.form);
  e.form = f; e.bound = f; e.origin = 'regular';
}
const sfx = { settlement: [['eth', 4, 'place'], ['ir', 3, 'great place'], ['un', 2, 'hollow'], ['lund', 2, 'haven']], region: [['ath', 4, 'country'], ['ira', 3, 'land'], ['durn', 1, 'land (chart)']], river: [['aer', 3, 'river'], ['uis', 2, 'water']], sea: [['uis', 2, 'water']], mountain: [['urneth', 2, 'peak']] };
u.suffixes = Object.fromEntries(Object.entries(sfx).map(([k, v]) => [k, v.map(([form, weight, gloss]) => ({ form, weight, gloss }))]));
u.person = structuredClone(syl.person);
u.person.male = { stems: ['vesh', 'kael', 'nur', 'umb', 'ish', 'dul', 'thar', 'shae', 'ur', 'vael', 'rud', 'ael'], endings: ['eth', 'ir', 'ath', 'un', 'iel', 'ar'] };
u.person.female = { stems: ['shae', 'ilys', 'nyel', 'ish', 'vael', 'umb'], endings: ['eth', 'ae', 'ys', 'ira'] };
u.person.house.stems = ['vesh', 'kael', 'umb', 'dul', 'shar', 'nur'];
u.person.house.suffixes = ['urin', 'ath', 'eth', 'ys'];
u.samples = { places: [], persons: [] };
u.established_names = [];
delete u.measured_capacity;
L.umbric = u;
const ctx = lib.buildContext(data);
const gen = lib.createNameGenerator(data, { context: ctx });
console.log('ELEMENTS', Object.entries(u.elements).map(([k, e]) => `${k}=${e.form}`).join(' '));
const out = { region: [], capital: [], m: [] };
for (let i = 0; i < 14; i++) out.region.push(gen.place({ language: 'umbric', kind: 'region', entityId: `dk-region-${i}` }).text);
for (let i = 0; i < 14; i++) out.capital.push(gen.place({ language: 'umbric', kind: 'city', size: 'capital', entityId: `dk-seat-${i}` }).text);
for (let i = 0; i < 14; i++) out.m.push(gen.person({ language: 'umbric', sex: 'm', entityId: `dk-m-${i}` }).text);
console.log(JSON.stringify(out, null, 1));
// Hand compounds through the language's own junctions, then the generator's checks.
const info = ctx.languages.get('umbric');
const pick = process.argv.slice(3);
for (const spec of pick) {
  const parts = spec.split('+').map(p => u.elements[p]?.form ?? p.replace(/^=/, ''));
  const text = lib.titleCase(parts.reduce((a, b) => lib.junction(info, a, b)));
  const v = lib.checkName(ctx, 'umbric', text, { kind: 'place' });
  console.log(spec.padEnd(28), text.padEnd(18), v.length ? JSON.stringify(v) : 'ok');
}
const reg = new lib.NameRegistry({ nearDistance: 1, minNearLength: 5 });
for (const [, e] of ctx.reserved) reg.reserve(e.name, e.source);
for (const n of (process.env.PROBE ?? '').split(',').filter(Boolean)) console.log('probe', n.padEnd(16), JSON.stringify(reg.probe(n, { language: 'umbric' })));
