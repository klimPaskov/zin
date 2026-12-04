// The game content of the roster additions (wave W5): the design per kind, the generated per-realm file, the merge into the roster loader and
// a dry promotion of all 139 rows through the country package, the start technologies and the order-of-battle planner.
//   node --test tools/content/additions_content.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Staged } from './lib/core.mjs';
import { ZIN } from './lib/paths.mjs';
import { loadRoster, countryTable, gamePeopleOf, LEGACY_SCAN } from './lib/roster.mjs';
import { loadDesign, loadRealmContent, checkDesign, composeContent, mergeContent, adjectiveOf, BEHAVIOUR_FILE, MEN_KIND } from './lib/additions_content.mjs';
import { kindKeyOf, baseCodeOf } from './lib/behaviour_code.mjs';
import { compileBanned, findBanned } from './lib/banned.mjs';
import { buildContent, render, focusTreesByPeople } from '../migrations/additions_content.mjs';
import { additionRowsOf } from './lib/addition_rows.mjs';
import { buildAdditionsContent } from './modules/additions_content.mjs';
import { buildCountryPackage, loadCountryTable, BARROW_FLAG, AUTONOMY } from './modules/countries.mjs';
import { prepareModel as prepareTech, technologyPackages, startFor } from './modules/technologies.mjs';
import { loadRaw, prepareModel as prepareForces, planCountry, divisionCount, characterOf } from './modules/forces.mjs';

const readJson = f => JSON.parse(readFileSync(f, 'utf8'));
const B = readJson(BEHAVIOUR_FILE), design = loadDesign();
// the rows are the roster additions, in `additions` while they wait and in `realms` once tools/migrations/promote_additions.mjs has moved them
const R = loadRoster(), content = loadRealmContent();
const rows = additionRowsOf(readJson(`${ZIN}/tools/content/data/world/roster.json`));
const base = R.countries.filter(c => !c.addition); // the first 155 realms
const cultures = readJson(`${ZIN}/tools/content/data/world/cultures.json`).cultures;
const banned = compileBanned(readJson(`${ZIN}/tools/content/data/banned_words.json`));
const textOk = s => findBanned(s, banned).length === 0;

test('The design covers every kind of the behaviour data and every number is in range', () => {
  assert.deepEqual(checkDesign(design, B), []);
  for (const k of Object.keys(B.kinds)) assert(design.kinds[k]?.desc, k);
  assert(design.kinds[MEN_KIND], 'the realms of men of the drawn regions');
});

test('Negative: a design with a missing kind, a bad group or an unknown doctrine is refused', () => {
  const bad = structuredClone(design);
  delete bad.kinds.kuthar;
  bad.kinds.trolls.army.mult = { cavalry_swarm: 2 };
  bad.kinds.orcs.start = { land: 'zin_gd_nothing' };
  bad.kinds.yeti.pop = 5;
  const problems = checkDesign(bad, B).join('\n');
  assert.match(problems, /kind kuthar of data\/behaviour.json has no entry/);
  assert.match(problems, /trolls: army.mult.cavalry_swarm/);
  assert.match(problems, /orcs: start.land/);
  assert.match(problems, /yeti: pop/);
});

test('The generated file is what the migration writes now, and every row has an entry', () => {
  const realms = buildContent({ rows, design, behaviour: B, cultures, focusTrees: focusTreesByPeople(), taken: new Set(base.map(c => c.adjective)) });
  assert.equal(realms.length, rows.length);
  assert.equal(content.size, rows.length);
  assert.equal(render(realms), readFileSync(`${ZIN}/tools/content/data/world/additions_content.json`, 'utf8'), 'run node tools/migrations/additions_content.mjs --apply');
  for (const r of rows) assert(content.has(r.key), r.key);
});

test('Adjectives and seats: unique, plain, and free of the banned words', () => {
  const adj = new Map(), seats = new Map();
  for (const c of base) adj.set(c.adjective.toLowerCase(), c.name);
  const names = new Set([...base, ...rows].map(r => r.name.toLowerCase()));
  for (const c of content.values()) {
    const a = c.adjective.toLowerCase();
    assert(!adj.has(a), `${c.key}: the adjective ${c.adjective} is ${adj.get(a)}'s`);
    adj.set(a, c.key);
    assert(/^[\p{L}][\p{L}'-]*$/u.test(c.adjective), `${c.key}: ${c.adjective}`);
    assert(textOk(c.adjective), `${c.key}: banned adjective ${c.adjective}`);
    const s = c.capital.name.toLowerCase();
    assert(!seats.has(s), `${c.key}: the seat ${c.capital.name} is ${seats.get(s)}'s`);
    assert(!names.has(s) || c.key === 'abyss', `${c.key}: the seat repeats a realm name`);
    seats.set(s, c.key);
    assert(textOk(c.capital.name), `${c.key}: banned seat ${c.capital.name}`);
    assert([...c.capital.name].every(ch => ch.charCodeAt(0) < 256), `${c.key}: ${c.capital.name} is not Windows-1252`);
  }
  for (const d of Object.values(design.kinds)) if (d.desc) assert(textOk(d.desc));
  assert.throws(() => adjectiveOf('Aenor', new Set(['aenorian', 'aenorish', 'aenori', 'aenorese', 'aenoric']), 'x'), /no adjective is free/);
});

test('Every row resolves to a code, a focus tree where its people has one, and a population that its states and kind give', () => {
  const trees = focusTreesByPeople();
  for (const r of rows) {
    const c = content.get(r.key), kind = kindKeyOf(r, B) ?? MEN_KIND;
    assert.equal(c.kind, kind, r.key);
    // a realm of men of the drawn regions has no behaviour code unless it is a subject (the dominions of Aenor are V)
    assert(['H', 'R', 'T', 'V'].includes(c.code) || (c.kind === MEN_KIND && c.code === null), `${r.key}: ${c.code}`);
    assert.equal(c.code, baseCodeOf(r, B));
    assert.equal(c.population, Math.round((r.weight.targetStates * (design.byKey[r.key]?.pop ?? design.kinds[kind].pop)) / 100) * 100, r.key);
    assert(c.focusTree, `${r.key} (${r.people}) has no shared tree`);
    if (trees[r.people]) assert.equal(c.focusTree, trees[r.people], r.key);
    assert.equal(c.focusTier, 'shared');
    assert.deepEqual(c.peoples, { [r.people]: 1 });
    assert.equal(c.governmentNote, cultures[r.culture]?.government ?? null, `${r.key}: the government note is its culture's`);
    assert(c.start.stability >= 0.5 && c.start.stability <= 0.7 && c.start.war >= 0.1 && c.start.war <= 0.35, r.key);
  }
  // the behaviour code moves the start setup: a hostile realm is readier for war than a trader of the same kind
  const t = composeContent({ ...rows[0], behaviour: 'T' }, { design, behaviour: B, cultures, focusTrees: trees }), h = composeContent({ ...rows[0], behaviour: 'H' }, { design, behaviour: B, cultures, focusTrees: trees });
  assert(h.start.war > t.start.war && h.army.garrison > t.army.garrison);
});

test('The roster loader fills the gaps of a row and keeps what the row has; the 156 realms (the first 155 and Oxur, K107) are read as they stood', () => {
  const row = { ...rows[0], capital: { point: [1, 2] } }, merged = mergeContent(row, content.get(row.key));
  assert.equal(merged.politicalForm, content.get(row.key).politicalForm);
  assert.equal(merged.capital.name, content.get(row.key).capital.name);
  assert.deepEqual(merged.capital.point, [1, 2]);
  const own = mergeContent({ ...row, politicalForm: 'republic', capital: { name: 'Own Seat' } }, content.get(row.key));
  assert.equal(own.politicalForm, 'republic'); assert.equal(own.capital.name, 'Own Seat');
  assert.equal(mergeContent(row, undefined), row);
  assert.equal(base.length, 156);
  for (const c of base) assert(c.kind === null && c.start === null && c.army === null, c.name);
});

test('The kind text is staged: a flag line, a name and a description per kind', () => {
  const staged = new Staged();
  assert.deepEqual(buildAdditionsContent(staged), { kinds: Object.keys(B.kinds).length });
  const file = [...staged.files].find(([k]) => k.endsWith('zin_additions_l_english.yml'));
  assert(file, 'a localisation file');
  const text = file[1].toString('utf8');
  for (const k of Object.keys(B.kinds)) for (const key of [`zin_kind_${k}:`, `zin_realm_kind_${k}:`, `zin_realm_kind_${k}_desc:`]) assert(text.includes(` ${key}`), key);
});

// ----------------------------------------------------------------------------------------------------- a dry promotion of every row
// The map lane has not seated the additions, so a donor realm lends its states: each promoted realm takes the first N states of a large realm's
// geography. What is checked is the data path: country package, start technologies, forces.
const donorName = 'Aenor';
const raw = await loadRaw();
const donor = base.find(c => c.name === donorName), donorGeo = raw.geography.countries[donor.tag];
const promoted = rows.map(r => {
  const c = content.get(r.key), n = r.weight.targetStates, states = Array.from({ length: n }, (_, i) => donorGeo[i % donorGeo.length]);
  raw.geography.countries[r.tag] = structuredClone(states);
  return {
    ...donor, ...mergeContent(r, c), tag: r.tag, key: r.key, name: r.name, adjective: c.adjective, endonym: null, region: r.region, regionName: R.regions[r.region], scan: LEGACY_SCAN[r.region],
    people: r.people, gamePeople: gamePeopleOf(r.people), peoples: c.peoples, culture: r.culture, cultureSecondary: r.cultureSecondary ?? null, language: r.language ?? null, capital: c.capital.name,
    capitalState: states[0].id, states: n, stateIds: states.map(s => s.id), overlord: null, overlordKey: r.overlord ?? null, overlordTag: null, subjectType: r.subjectType ?? null,
    focusTier: 'shared', heraldry: null, stance: null, kind: c.kind, behaviourCode: c.code, start: c.start, army: c.army,
  };
});
const all = [...base, ...promoted];
raw.cultures = { countries: all.map(c => ({ country: c.name, tag: c.tag, region: c.regionName, people: c.people, culture: c.culture, culture_secondary: c.cultureSecondary, language: c.language, dialect: null, faith: c.faith })) };
const table = await loadCountryTable(all, `${ZIN}/docs/design/countries.csv`);
const assignment = new Map([...table].map(([t, v]) => [t, v.people]));
const techModel = await prepareTech({ countries: all, assignment });
const packages = technologyPackages(techModel);
const starts = { packages, countries: Object.fromEntries(all.map(c => [c.name, { people: assignment.get(c.tag), ...startFor(techModel, packages, c, assignment.get(c.tag)) }])) };
const forces = await prepareForces({ countries: all, assignment, table, startPackages: starts }, raw);

test('Every promoted realm gets a start package, its kind\'s extras and doctrine, and the dead their own line', () => {
  for (const c of promoted) {
    const s = starts.countries[c.name];
    for (const e of c.start.extras) assert(s.technologies.includes(e), `${c.name}: ${e}`);
    assert(s.landGrandDoctrine, `${c.name}: a land doctrine`);
    if (c.start.land) assert.equal(s.landGrandDoctrine, c.start.land, c.name);
  }
  for (const c of promoted.filter(x => x.gamePeople === 'the_dead')) {
    assert.equal(starts.countries[c.name].package, 'grave_host', c.name);
    assert(starts.countries[c.name].technologies.includes('grave_binding'), c.name);
  }
  assert.equal(starts.countries.Puvulan.package, 'dominion'); assert.equal(starts.countries["Umbravel"].package, 'mistake');
});

test('Every promoted realm plans an order of battle that fits its kind and code', () => {
  const plans = new Map(promoted.map(c => [c.tag, planCountry(forces, c)]));
  for (const c of promoted) {
    const p = plans.get(c.tag);
    // a realm under the floor of the standing army keeps no division and a levy band (docs/specs/04_mechanics/manpower_and_forces.md)
    if (p.situation.levyOnly) { assert.equal(p.divisions.length, 0, c.name); assert(p.levyBand, `${c.name}: no levy band`); continue; }
    assert(p.divisions.length >= 1, `${c.name} (${c.kind}) has no division: ${p.notes.join('; ')}`);
    assert.equal(p.situation.divisionsBefore, divisionCount(forces, c), c.name);
    assert(p.divisions.length <= divisionCount(forces, c), `${c.name}: its people keep at most the formula's divisions`);
    for (const d of p.divisions) assert(forces.templates.has(d.template), `${c.name}: ${d.template}`);
    if (c.army.sea === 0) assert.equal(p.ships.length, 0, `${c.name} keeps no fleet`);
  }
  const by = kind => promoted.filter(c => c.kind === kind).map(c => plans.get(c.tag)).filter(p => p.divisions.length);
  const share = (p, re) => p.divisions.filter(d => re.test(d.template)).length / p.divisions.length;
  // Esiroth ride, the dwarves wear heavy iron and the rest follow the kit
  for (const p of by('esiroth')) if (p.divisions.length > 3) assert(share(p, /riders/) >= 0.4, 'Esiroth are mostly riders');
  // the barrow dead field barrow hosts and watches, never a man's template
  for (const p of by('kuthar')) assert(p.divisions.every(d => /^barrow_/.test(d.template)), `Kuthar: ${p.divisions.map(d => d.template)}`);
  // a raider is less garrisoned than a hostile realm of the same kit
  const mean = (kind) => { const ps = by(kind); return ps.reduce((a, p) => a + p.divisions.filter(d => /garrison|watch|wall/.test(d.template)).length / p.divisions.length, 0) / ps.length; };
  assert(mean('venkir') <= mean('tzurkan') + 1e-9, 'raiders keep fewer garrisons than hostile realms');
  assert.equal(plans.size, 156, 'the 139 additions of K94 and K96 and the 19 realms of K128, less the three K161 folded into Selen, and Eilaar (K178)');
});

test('The dead keep their manpower share of the kind, and no realm of men is told it is dead', () => {
  const kuthar = promoted.find(c => c.kind === 'kuthar');
  assert.equal(characterOf(forces, kuthar).garrison, 0.35, 'a hostile (0.15) barrow-king (0.2) is garrisoned');
  assert(divisionCount(forces, promoted.find(c => c.key === 'liotus')) >= 8, 'a great land of men fields a real army');
});

test('The country package writes a start history for every promoted realm, with the dead\'s flag and the subjects\' autonomy', () => {
  const staged = new Staged();
  const subjects = promoted.map(c => ({ ...c, overlordKey: c.overlordKey }));
  const byKey = new Map([...base, ...subjects].map(c => [c.key, c]));
  for (const c of subjects) if (c.overlordKey) { c.overlord = byKey.get(c.overlordKey)?.name ?? null; c.overlordTag = byKey.get(c.overlordKey)?.tag ?? null; }
  const out = buildCountryPackage(staged, { countries: [...base, ...subjects], table, starts });
  assert.equal(out.realms, 156 + 156);
  const history = c => [...staged.files].find(([k]) => k.startsWith(`history/countries/${c.tag} - `))[1].toString('utf8');
  const dead = subjects.find(c => c.kind === 'kuthar'), men = subjects.find(c => c.key === 'liotus');
  assert(history(dead).includes(`set_country_flag = ${BARROW_FLAG}`));
  assert(!history(men).includes(BARROW_FLAG));
  assert(!history(base.find(c => c.name === 'Puvulan')).includes(BARROW_FLAG));
  assert(history(men).includes('set_research_slots = 3'));
  const hostile = subjects.find(c => c.behaviourCode === 'H'), trader = subjects.find(c => c.behaviourCode === 'T' && c.kind === 'gnomes');
  assert(history(hostile).includes(`set_war_support = ${hostile.start.war}`));
  assert(trader.start.war < hostile.start.war);
  const aenor = history(base.find(c => c.name === 'Aenor'));
  for (const s of subjects.filter(c => c.overlordKey === 'aenor')) assert(aenor.includes(`target = ${s.tag}`), `${s.name} is a subject of Aenor`);
  const ler = history(base.find(c => c.name === 'Lerendor'));
  assert(ler.includes('autonomous_state = autonomy_puppet'), 'a plain vassal');
  assert.equal(AUTONOMY.vassal, 'autonomy_puppet');
});

test('Determinism: the same data gives the same content twice', () => {
  const a = render(buildContent({ rows, design, behaviour: B, cultures, focusTrees: focusTreesByPeople(), taken: new Set(base.map(c => c.adjective)) }));
  const b = render(buildContent({ rows, design, behaviour: B, cultures, focusTrees: focusTreesByPeople(), taken: new Set(base.map(c => c.adjective)) }));
  assert.equal(a, b);
});
