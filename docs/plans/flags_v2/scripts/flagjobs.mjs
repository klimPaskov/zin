// Flags v3 (owner answer 247): turns the design writers' family files (production/v3/families_<group>.json, schema in production/v3/SPEC.md)
// into flag jobs for flagrun.mjs, one flag per request. Each job: the asset (TAG for the start government, TAG_<ideology> for the others),
// a brief in the accepted answer-220 frame, and up to 8 real references: the people's own library under docs/plans/flags_v2/references/,
// or under answer 200's rule the library of the nearest culture that left real banners (LIBRARY below), model banner first; a Shadow cell
// takes the dark library for its manner. The design checks of SPEC.md run again here and fail the group before any request.
//   node docs/plans/flags_v2/scripts/flagjobs.mjs <root> <families.json> <out jobs.json> [only TAG,TAG]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [root, famPath, out, onlyArg] = process.argv.slice(2);
const m = await import(pathToFileURL(`${root}/tools/content/heraldry/flags_v2.mjs`).href);
const fam = JSON.parse(fs.readFileSync(famPath, 'utf8'));
const lang = Object.fromEntries(JSON.parse(fs.readFileSync(`${root}/docs/plans/flags_v2/production/banner_language_188.json`, 'utf8')).peoples.map((p) => [p.id, p]));
const only = onlyArg ? new Set(onlyArg.split(',')) : null;

// The library each people draws on. Peoples with their own library use it; the rest take the nearest culture with real banners in their
// period manner, and the page names it.
const LIBRARY = {
  aenor_lake: 'aenor_lake', guilds: 'aenor_lake', charts: 'aenor_lake', corsairs: 'aenor_lake', orran: 'aenor_lake', men: 'aenor_lake', arcanists: 'aenor_lake',
  coast_elves: 'aenor_lake', forest_elves: 'aenor_lake', elves: 'aenor_lake', lumwen: 'aenor_lake', nyelith: 'aenor_lake', dark_elves: 'aenor_lake', mycids: 'aenor_lake', gnomes: 'aenor_lake',
  vale: 'vale', march: 'march',
  steppe: 'steppe', orcs: 'steppe', goblins: 'steppe', dwarf_goblins: 'steppe', caravan: 'steppe', noric: 'steppe', desert: 'steppe', shemaar: 'steppe', meqqar: 'steppe',
  baazir: 'steppe', kaar: 'steppe', dunorar: 'steppe', esiroth: 'steppe', zhavesh: 'steppe', taxum: 'steppe', hoolshiin: 'steppe', ushkaal: 'steppe', tzurkan: 'steppe',
  tzorrin: 'steppe', ulvkarn: 'steppe', sunhot: 'steppe', sunfolk: 'steppe', gala: 'steppe',
  north: 'north', dwarves: 'north', rundhrem: 'north', koldrok: 'north', venkir: 'north', kuthar: 'north', trolls: 'north', yeti: 'north', selaar: 'north', streimai: 'north',
  dondor: 'dondor', rudthel: 'dondor', groonar: 'dondor', ulazek: 'dondor',
  gunwyn: 'gunwyn', chalgwyn: 'gunwyn', gwyrrith: 'gunwyn', chorwyn: 'gunwyn', iselwen: 'gunwyn',
  mirolon: 'mirolon', nurioth: 'mirolon', nuurlen: 'mirolon', dark_orders: 'mirolon', devils: 'mirolon', demons: 'mirolon', rokas_people: 'mirolon', south_isles: 'mirolon',
  cold: 'cold', tiruun: 'cold', suunaq: 'cold',
};
// Field models where a library has no real banner of its own (answer 200; the lead, 24 November 2026).
const MODEL_FROM = {
  north: [['north', 'scottish_lion_banner'], ['aenor_lake', 'banderia_prutenorum_2v']],
  cold: [['aenor_lake', 'banderia_prutenorum_46v']],
  gunwyn: [['gunwyn', 'cadwalader'], ['dondor', 'bayeux_harold_death_scene57']],
  dondor: [['dondor', 'bayeux_harold_death_scene57']],
};
const REAL = new Set(['real_flag', 'banner_roll', 'manuscript_banner']);
const RANK = { real_flag: 0, banner_roll: 1, manuscript_banner: 2, period_art: 3 };
const manifest = (p) => {
  const f = `${root}/docs/plans/flags_v2/references/${p}/manifest.json`;
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).items.filter((i) => i.status !== 'rejected') : [];
};
// A transparent reference reaches the model as a black field; flatten_refs.py writes a copy on white, which is sent instead.
const rel = (f) => {
  const r = f.replace(/\\/g, '/').replace(/^.*?(docs\/plans\/)/, '$1');
  const m = /references\/([^/]+)\/([^/]+\.png)$/.exec(r);
  const flat = m && `docs/plans/flags_v2/references/_flat/${m[1]}__${m[2]}`;
  return flat && fs.existsSync(`${root}/${flat}`) ? flat : r;
};
function refs(people, shadow) {
  const lib = LIBRARY[people] ?? 'aenor_lake';
  let model = null;
  for (const [p, f] of MODEL_FROM[lib] ?? []) { model ??= manifest(p).find((i) => i.file.includes(f)); }
  const own = manifest(lib).sort((a, b) => (RANK[a.kind] ?? 4) - (RANK[b.kind] ?? 4));
  model ??= own.find((i) => i.model && REAL.has(i.kind)) ?? own.find((i) => REAL.has(i.kind)) ?? own[0];
  let rest = own.filter((i) => i.file !== model.file);
  // The north library's manner proxies are mostly photographs of carved stone, which drew blurred, glowing fields; keep its two drawn
  // pieces and take the rest of the manner from the banner rolls (worker 7, 27 November 2026).
  if (lib === 'north') {
    rest = [...rest.filter((i) => /oseberg_textile_drawing|bayeux_norse_ship/.test(i.file)), ...manifest('aenor_lake').filter((i) => REAL.has(i.kind))];
  }
  // The Hospitaller emblem (a white cross on black) drew Maltese crosses and black fields into Shadow flags; it is not sent.
  const dark = manifest('dark').filter((i) => !/hospitaller_cross_emblem/.test(i.file));
  const others = shadow ? [...rest.slice(0, 2), ...dark.slice(0, 4)] : rest.slice(0, 6);
  const nReal = others.filter((i) => REAL.has(i.kind)).length;
  return { lib, list: [model, ...others].map((i) => rel(i.file)),
    note: `field model ${rel(model.file).split('/').pop()} (${lib === people ? 'own library' : `borrowed from ${lib}`}); ${nReal} more real banners, ${others.length - nReal} manner proxies` };
}

const GOV = { neutrality: 'Wild', democratic: 'Light', fascism: 'Dominion', communism: 'Shadow' };
// A cut or shaped fly, not the same words used of a charge (a notched tally, a torn page, a jagged crown).
const CUT = /\b(swallow-?tail\w*|pennon cut|pointed foot|v-cut|tails? at (the|its) fly|(notched|torn|jagged|ragged|cut|forked) (fly|edge|hem|foot))\b/i;
// The named-figure check of flags_v2.mjs predates answer 220; its list lacks figure kinds the owner accepted there (crosses, beings,
// thrones, discs and seals), so a design passes when either list names its figure.
const MORE = /\b(cross(es)?|patee|patée|moline|flory|demon|devil|lich|yeti|golem|chief|spirit|shade|ghost|wraith|wight|figure|warrior|warden|keeper|boss|elder|king|queen|lord|priest|seer|rider|knight|pikeman|archer|orc|goblin|hobgoblin|troll|giant|dwarf|elf|gnome|mycid|throne|seat|gem|seal|jar|urn|bell|cart|wheel|disc|discs|lamp|drum|book|scroll|banner|standard|ship|barge|boat|mask|totem|idol|kamon|cloud|sun|moon|stars?|crowns?|tree|skeleton|shadow|grave-wind|spiral|serpent|coil|coils|kite|stone|post|headdress|speaker|chest|wolfhound|hound|bundle|collar|spire|lightning|glass-born|wreath|ingot|egg|window|priests?|lyre|salamander|centaur|ember|ember-stone|mushroom|bale|lantern|lily|hatchment|pool|mother|nugget|mole|coven-mother|rings?|grass|honeycomb|harpy|hook|hood)\b/i;
const BANNED = /\b(birds?|eagles?|ravens?|crows?|hawks?|falcons?|owls?|swans?|fish|salmon|crescents?|pure white|white field|hands?)\b/i;
const bad = [];
const jobs = [];
let beasts = 0, cells = 0;
for (const r of fam.realms) {
  if (only && !only.has(r.tag)) continue;
  const lb = lang[r.people] ?? {};
  const manner = r.manner ?? lb.period ?? 'medieval banners of arms';
  const people = lb.people ?? r.people;
  let rb = 0;
  for (const c of r.cells) {
    if (c.arms === 'DRAWN') continue;
    cells++;
    if (c.kind === 'beast') { beasts++; rb++; }
    const cut = CUT.exec(c.arms), ban = BANNED.exec(c.arms);
    if (cut) bad.push(`${r.tag} ${c.gov}: a cut fly (${cut[0]})`);
    if (ban) bad.push(`${r.tag} ${c.gov}: a banned form (${ban[0]})`);
    const one = { X: { family: 'concept', start: 'x', arms: c.arms, ideology: { x: { arms: c.arms } } } };
    if (m.lintAbstract(one).length && !MORE.test(c.arms)) bad.push(`${r.tag} ${c.gov}: no named figure`);
    // lintCulture reads a pikeman's pike or a perch post as a fish; real fish are caught by BANNED above.
    bad.push(...m.lintCulture(c.arms).filter((f) => !/fish \((pike|perch)\)/.test(f)).map((f) => `${r.tag} ${c.gov}: ${f}`));
    const shadow = c.gov === 'communism';
    const R = refs(r.people, shadow);
    const title = shadow ? `the ${GOV[c.gov]} flag of ${r.name}, a realm of ${people}, fallen to ${c.dark_power ?? 'its dark power'}: that power's own sign drawn in the people's manner` : `the ${GOV[c.gov]} flag of ${r.name}, a realm of ${people}`;
    const brief = `One national flag for a medieval-fantasy strategy game: ${title}, painted in the manner of ${manner}. Reference 1 is a real banner: follow its field, colours and the way its charge sits, as a full rectangle without its cut, pole or setting. The other references are more real banners and period art: follow their drawing manner, how figures, crowns, crosses and buildings are stylised and the richness of their colours; never copy their arms, parchment, texture or aged colour. Paint flat, even colours exactly as named, edge to edge: no glow, halo, light rays or vignette, no darkening toward the edges, and no black where the flag names another colour. The flag: ${c.arms.replace(/\.$/, '')}. Its field is exactly as named, flat and even out to every edge: ${c.arms.split(/[;.]/)[0].trim()}.`;
    if (brief.length > 4000) bad.push(`${r.tag} ${c.gov}: brief ${brief.length}`);
    // A cosmetic flag names its own stand-in asset (the flag family takes only TAG or TAG_ideology); install renames the files to r.cosmetic.
    jobs.push({ asset: r.asset ?? (c.gov === r.start ? r.tag : `${r.tag}_${c.gov}`), cosmetic: r.cosmetic, tag: r.tag, gov: c.gov, start: r.start, people: r.people, cell: `${r.tag}-${c.gov}`,
      kind: c.kind, why: c.why, dark_power: c.dark_power, proposed: !!c.proposed, library: R.lib, refs_note: R.note, brief, references: R.list });
  }
  if (rb > 1) bad.push(`${r.tag}: ${rb} beasts among its governments`);
}
if (cells && beasts > Math.ceil(cells / 3)) bad.push(`beasts lead ${beasts} of ${cells} cells, more than a third`);
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
// OneDrive can hold the file for a moment (Errno 22 / UNKNOWN); retry the write.
for (let i = 0; ; i++) {
  try { fs.writeFileSync(out, JSON.stringify(jobs, null, 1) + '\n'); break; } catch (e) { if (i > 30) throw e; await new Promise((r) => setTimeout(r, 1000)); }
}
console.log(jobs.length, 'jobs;', beasts, 'beasts of', cells);
