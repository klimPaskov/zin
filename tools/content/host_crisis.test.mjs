// Tests for a host beyond its means and the hired companies (modules/host_crisis.mjs; plan docs/plans/forces_manpower/plan.md sections 3.5
// and 3.6). They build warfare and forces from the roster as forces.test.mjs does, then the module on forces' hosts and hired companies.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { countryTable } from './lib/roster.mjs';
import { Staged } from './lib/core.mjs';
import { parse } from './lib/clausewitz.mjs';
import { ZIN } from './lib/paths.mjs';
import { unknownCommands } from './lib/mech_court_lib.mjs';
import { buildNames } from './modules/names.mjs';
import { buildWarfare } from './modules/warfare.mjs';
import { loadCountryTable } from './modules/countries.mjs';
import { buildForces } from './modules/forces.mjs';
import { buildHostCrisis, hostData, FILES } from './modules/host_crisis.mjs';
import { SITUATIONS } from './lib/manpower.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const countries = countryTable();
const { labels } = JSON.parse(await readFile(path.join(here, 'data/labels.json'), 'utf8'));
const table = await loadCountryTable(countries, `${ZIN}/docs/design/countries.csv`);
const assignment = new Map([...table].map(([t, v]) => [t, v.people]));
const staged = new Staged();
await buildWarfare(staged, { countries, pools: buildNames(new Staged(), countries, labels) });
const forces = await buildForces(staged, { countries, assignment, table });
const out = await buildHostCrisis(staged, { hosts: forces.hosts, hired: forces.hired });
const text = rel => { const b = staged.files.get(rel); assert(b, `staged file ${rel}`); return b.toString('utf8'); };
const loc = text(FILES.loc);
const locKeys = new Set([...loc.matchAll(/^ ([\w.]+):0 "/gm)].map(m => m[1]));
const script = Object.values(FILES).filter(f => f.endsWith('.txt')).map(text).join('\n');

test('every realm with the host overlay is a host with its means, crisis and starting arrears', () => {
  const fx = text(FILES.effects);
  const listed = Object.entries(SITUATIONS.realms).filter(([, r]) => (r.overlays ?? []).includes('host_beyond_means')).map(([t]) => t).sort();
  assert.deepEqual([...forces.hosts.keys()].sort(), listed);
  for (const [tag, h] of forces.hosts) {
    assert(h.means > 0 && h.means <= h.divisions, `${tag}: means ${h.means} of ${h.divisions}`);
    assert.match(fx, new RegExp(`${tag} = \\{[^}]*?set_country_flag = zin_host_crisis\\s+set_country_flag = zin_host_${h.crisis.variant}`, 's'), `${tag} startup`);
    assert.match(fx, new RegExp(`${tag} = \\{[\\s\\S]*?set_variable = \\{ zin_host_means = ${h.means} \\}\\s+set_variable = \\{ zin_host_arrears = ${h.crisis.arrears} \\}`), `${tag} means and arrears`);
  }
  assert.equal(forces.hosts.get('KLU').crisis.arrears, 10, 'the Klungori Guard starts ten months unpaid');
  // Goldoroth's war host is larger than its people keep at peace; Aenor pays from the Golden Court's treasury
  assert(forces.hosts.get('GOL').means < forces.hosts.get('GOL').divisions);
  assert.match(fx, /AEN = \{[^}]*?set_country_flag = zin_host_paid_by_treasury/s);
  assert.match(fx, /zin_economy_add_gold = yes/);
});

test('every hired company is created at the start with its own id where forces placed it, and the ids never collide', () => {
  const fx = text(FILES.effects);
  const listed = Object.entries(SITUATIONS.realms).filter(([, r]) => (r.overlays ?? []).includes('hired_companies')).map(([t]) => t);
  for (const t of listed) if (!forces.hired.has(t)) assert.fail(`${t}: hired companies without a company in the order of battle`);
  const ids = new Map();
  for (const [tag, r] of forces.hired) {
    const body = fx.slice(fx.indexOf(`\t\t${tag} = {`, fx.indexOf('zin_hire_startup = {')));
    for (const d of r.divisions) assert.match(body, new RegExp(`division_template = \\\\"${r.company}\\\\"[^\\n]*\\n\\s*owner = ${tag}\\s+prioritize_location = ${d.province}`), `${tag} company at ${d.province}`);
    assert.match(body, new RegExp(`set_variable = \\{ zin_hire_count = ${r.divisions.length} \\}`), `${tag} count`);
    // the order of battle keeps the template and none of the divisions
    const oob = text(`history/units/${tag}_world.txt`);
    assert(oob.includes(`name = "${r.company}"`), `${tag}: template`);
    assert(!new RegExp(`division_template = "${r.company}"`).test(oob), `${tag}: a company among the units`);
  }
  for (const m of fx.matchAll(/create_unit = \{[\s\S]*?owner = (\w+)[\s\S]*?id = (\d+)/g)) {
    if (m[1] === 'PREV') continue;
    assert(!ids.has(m[2]) || ids.get(m[2]) === m[1], `id ${m[2]} for two realms`);
    ids.set(m[2], m[1]);
  }
  // every id a company may be created with is one the dismissal deletes
  const created = new Set([...fx.matchAll(/\bid = (\d+)/g)].map(m => m[1]));
  const dismissed = new Set([...fx.slice(fx.indexOf('zin_hire_dismiss = {')).matchAll(/delete_unit = \{ id = (\d+) \}/g)].map(m => m[1]));
  for (const id of created) assert(dismissed.has(id), `id ${id} is never dismissed`);
  assert.equal(out.companies, [...forces.hired.values()].reduce((a, r) => a + r.divisions.length, 0));
});

test('the staged files parse, use no unsupported operators, and name only known commands', async () => {
  for (const f of Object.values(FILES).filter(f => f.endsWith('.txt'))) {
    const t = text(f);
    assert.doesNotThrow(() => parse(t), f);
    assert(!/<=|>=/.test(t.replace(/#[^\n]*/g, '')), `${f}: <= or >=`);
  }
  const mine = new Set([...script.matchAll(/^(zin_\w+) = \{/gm)].map(m => m[1]));
  const extra = new Set(['regiments', 'support', 'division_template', 'x', 'y', 'stockpile_ratio', 'capital_scope', // the frame of decisions and events
    'add_namespace', 'option', 'immediate', 'is_triggered_only', 'timeout_days', 'allowed', 'visible', 'available', 'cost', 'days_re_enable', 'complete_effect', 'ai_will_do']);
  const unknown = (await unknownCommands([FILES.effects, FILES.decisions, FILES.events, FILES.triggers].map(text).join('\n'), mine)).filter(k => !extra.has(k) && !/^zin_men_|^zin_support_|^zin_\w+_/.test(k));
  assert.deepEqual(unknown, []);
});

test('each realm runs on its own month, with no world-wide pulse', () => {
  const oa = text(FILES.onActions);
  assert(!/\bon_monthly = \{|on_weekly = \{|on_daily = \{/.test(oa));
  for (const tag of forces.hosts.keys()) assert.match(oa, new RegExp(`on_monthly_${tag} = \\{[\\s\\S]*?zin_host_monthly = yes`), tag);
  for (const tag of forces.hired.keys()) assert.match(oa, new RegExp(`on_monthly_${tag} = \\{[\\s\\S]*?zin_hire_monthly = yes`), tag);
});

test('the arrears raise the Reckoning chain at its months, and never on enemy land', () => {
  const { H, C } = hostData();
  const fx = text(FILES.effects), tr = text(FILES.triggers), ev = text(FILES.events);
  for (const [id, at] of [[3, H.reckoning.at], [2, H.mutiny.at], [1, H.petition.at]]) {
    assert.match(fx, new RegExp(`zin_host_arrears > ${at - 1} \\}[\\s\\S]{0,120}country_event = \\{ id = zin_host.${id} \\}`), `event ${id}`);
    assert.match(ev, new RegExp(`id = zin_host.${id}\\b`));
  }
  assert.match(tr, /zin_host_arrears_grow = {[^]*?NOT = { zin_host_on_enemy_land = yes }/);
  for (const v of Object.keys(H.variants)) assert.match(tr, new RegExp(`has_country_flag = zin_host_${v}`), v);
  for (const [id, below] of [[13, C.loyalty.turncoat], [12, C.loyalty.desert], [11, C.loyalty.demand]]) assert.match(fx, new RegExp(`zin_hire_loyalty < ${below} \\}[\\s\\S]{0,120}country_event = \\{ id = zin_host.${id} \\}`), `event ${id}`);
});

test('the modifiers read the variables the refresh sets, and everything shown is localised and weighted', () => {
  const dm = text(FILES.modifiers), fx = text(FILES.effects), dec = text(FILES.decisions), ev = text(FILES.events), cat = text(FILES.categories);
  for (const v of [...dm.matchAll(/= (zin_\w+)$/gm)].map(m => m[1])) assert.match(fx, new RegExp(`set_variable = \\{ ${v} = `), v);
  for (const id of [...dm.matchAll(/^(zin_\w+) = \{/gm)].map(m => m[1])) { assert(locKeys.has(id), id); assert(locKeys.has(`${id}_desc`), `${id}_desc`); }
  for (const id of [...dec.matchAll(/^\t(zin_\w+) = \{/gm)].map(m => m[1])) { assert(locKeys.has(id), id); assert(locKeys.has(`${id}_desc`), `${id}_desc`); }
  for (const id of [...cat.matchAll(/^(zin_\w+) = \{/gm)].map(m => m[1])) assert(locKeys.has(id), id);
  for (const k of [...script.matchAll(/(?:custom_effect_tooltip = |tooltip = )(zin_\w+)/g)].map(m => m[1])) assert(locKeys.has(k), k);
  for (const k of [...ev.matchAll(/(?:title|desc|name) = (zin_host\.[\w.]+)/g)].map(m => m[1])) assert(locKeys.has(k), k);
  assert.equal(out.decisions, 7);
  const weights = [...dec.matchAll(/ai_will_do = \{([\s\S]*?)\n\t\t\}/g)].map(m => m[1]);
  assert.equal(weights.length, 7);
  for (const w of weights) assert.match(w, /modifier|base = [1-9]/);
  // every event with a choice weighs it for the AI
  for (const e of ev.split(/\ncountry_event = \{/).slice(1)) { const opts = (e.match(/option = \{/g) ?? []).length; if (opts > 1) assert.equal((e.match(/ai_chance/g) ?? []).length, opts, e.slice(0, 40)); }
  assert(!/\b(capped|hardcoded|reworked|newly)\b/i.test(loc));
});

test('the data refuses a variant with no growth rule and a Reckoning out of order', () => {
  const H = SITUATIONS.host, save = structuredClone(H);
  try {
    H.variants.parade_army.grows = 'moon';
    assert.throws(() => hostData(), /unknown rule moon/);
    H.variants.parade_army.grows = 'treasury';
    H.mutiny.at = H.reckoning.at;
    assert.throws(() => hostData(), /must rise/);
  } finally { SITUATIONS.host = save; }
});
