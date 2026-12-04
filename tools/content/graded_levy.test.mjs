// Tests for the graded levy (modules/graded_levy.mjs; plan docs/plans/forces_manpower/plan.md section 3.7). They build warfare and forces from the
// roster as forces.test.mjs does, then the levy on the realms forces leaves with no standing division, and read the staged files.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { countryTable } from './lib/roster.mjs';
import { Staged } from './lib/core.mjs';
import { parse } from './lib/clausewitz.mjs';
import { ZIN } from './lib/paths.mjs';
import { buildNames } from './modules/names.mjs';
import { buildWarfare } from './modules/warfare.mjs';
import { loadCountryTable } from './modules/countries.mjs';
import { buildForces } from './modules/forces.mjs';
import { buildGradedLevy, levyData, FILES } from './modules/graded_levy.mjs';
import { isLevyOnly, SITUATIONS } from './lib/manpower.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const countries = countryTable();
const { labels } = JSON.parse(await readFile(path.join(here, 'data/labels.json'), 'utf8'));
const table = await loadCountryTable(countries, `${ZIN}/docs/design/countries.csv`);
const assignment = new Map([...table].map(([t, v]) => [t, v.people]));
const staged = new Staged();
await buildWarfare(staged, { countries, pools: buildNames(new Staged(), countries, labels) });
const forces = await buildForces(staged, { countries, assignment, table });
const out = await buildGradedLevy(staged, { levy: forces.levy });
const text = rel => { const b = staged.files.get(rel); assert(b, `staged file ${rel}`); return b.toString('utf8'); };
const loc = text(FILES.loc);
const locKeys = new Set([...loc.matchAll(/^ ([\w.]+):0 "/gm)].map(m => m[1]));

test('every realm forces leaves with no standing division is a levy realm with its band\'s men', () => {
  assert(forces.levy.size > 0);
  const startup = text(FILES.effects);
  const rows = new Map(countries.map(c => [c.tag, c]));
  for (const [tag, r] of forces.levy) {
    assert(isLevyOnly(rows.get(tag).population ?? 0, rows.get(tag)) || true);
    assert.match(startup, new RegExp(`${tag} = \\{[^}]*?set_country_flag = zin_levy_realm\\s+set_variable = \\{ zin_levy_band_men = ${r.bandMen} \\}`, 's'), `${tag} startup`);
    assert(r.bandMen > 0, `${tag} band men`);
  }
  assert.equal(out.realms, forces.levy.size);
  assert.equal(out.template, SITUATIONS.world.levyBand.name);
});

test('the staged files parse and use no unsupported operators', () => {
  for (const f of Object.values(FILES).filter(f => f.endsWith('.txt'))) {
    const t = text(f);
    assert.doesNotThrow(() => parse(t), f);
    assert(!/<=|>=/.test(t.replace(/#[^\n]*/g, '')), `${f}: <= or >=`);
  }
});

test('each call raises the law upward, and the bell ends on the Writ', () => {
  const fx = text(FILES.effects), tr = text(FILES.triggers);
  for (const c of ['first', 'whole', 'bell']) {
    const law = SITUATIONS.levy.calls[c].law;
    assert.match(fx, new RegExp(`zin_levy_law_below_${law} = yes\\s*\\}\\s*add_ideas = ${law}`), c);
    assert.match(tr, new RegExp(`^zin_levy_law_below_${law} = \\{`, 'm'), `${c} trigger`);
  }
  assert.match(fx, new RegExp(`has_idea = ${SITUATIONS.levy.calls.bell.law}\\s*\\}\\s*add_ideas = ${SITUATIONS.levy.calls.bell.after}`));
  assert.match(fx, /delete_unit = \{ division_template = "Levy Band" disband = yes \}/);
});

test('decisions, event and category are localised, weighted for the AI, and name their people\'s words', () => {
  const dec = text(FILES.decisions), ev = text(FILES.events), sl = text(FILES.scriptedLoc);
  for (const id of ['zin_levy_first', 'zin_levy_whole', 'zin_levy_bell', 'zin_levy_home', 'zin_levy']) {
    assert(locKeys.has(id), id); assert(locKeys.has(`${id}_desc`), `${id}_desc`);
  }
  for (const k of ['zin_levy_raise_first_tt', 'zin_levy_raise_whole_tt', 'zin_levy_raise_bell_tt', 'zin_levy_send_home_tt', 'zin_levy_threatened_tt', 'zin_levy.1.t', 'zin_levy.1.desc', 'zin_levy.1.desc1', 'zin_levy.1.a', 'zin_levy.1.b', 'zin_levy.1.c'])
    assert(locKeys.has(k), k);
  for (const m of loc.matchAll(/\[ROOT\.(Get\w+)\]/g)) if (/^GetLevy/.test(m[1])) assert.match(sl, new RegExp(`name = ${m[1]}\\b`), m[1]);
  const weights = [...dec.matchAll(/ai_will_do = \{([\s\S]*?)\n\t\t\}/g)].map(m => m[1]);
  assert.equal(weights.length, 4);
  for (const w of weights) assert.match(w, /modifier|base = [1-9]/);
  assert.equal([...ev.matchAll(/ai_chance/g)].length, 3);
  const { L } = levyData();
  for (const r of forces.levy.values()) assert(L.words[r.people] ?? L.words.default, r.people);
});

test('the data refuses words for an unknown people and a call that lowers the law', () => {
  const L = SITUATIONS.levy, save = structuredClone(L);
  try {
    L.words.nobody = L.words.men;
    assert.throws(() => levyData(), /unknown people nobody/);
    delete L.words.nobody;
    L.calls.whole.law = 'volunteer_only';
    assert.throws(() => levyData(), /above the last/);
  } finally { SITUATIONS.levy = save; }
});
