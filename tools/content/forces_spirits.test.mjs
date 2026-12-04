// Tests for the spirits, the sworn orders' refusal, the Oath of Peace and the contingents (modules/forces_spirits.mjs; plan
// docs/plans/forces_manpower/plan.md sections 3.4 and 3.8). They build warfare and forces from the roster as forces.test.mjs does, then
// the module on forces' realms, and the hired companies' module for the Book of Contracts.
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
import { buildHostCrisis, FILES as HOST_FILES } from './modules/host_crisis.mjs';
import { buildForcesSpirits, spiritData, spiritsOf, OATH_LAW_CLAUSE, FILES } from './modules/forces_spirits.mjs';
import { LAW_KEYS } from './modules/vanilla_removal.mjs';
import { SITUATIONS, soldiers } from './lib/manpower.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const countries = countryTable();
const { labels } = JSON.parse(await readFile(path.join(here, 'data/labels.json'), 'utf8'));
const table = await loadCountryTable(countries, `${ZIN}/docs/design/countries.csv`);
const assignment = new Map([...table].map(([t, v]) => [t, v.people]));
const staged = new Staged();
await buildWarfare(staged, { countries, pools: buildNames(new Staged(), countries, labels) });
const forces = await buildForces(staged, { countries, assignment, table });
await buildHostCrisis(staged, { hosts: forces.hosts, hired: forces.hired });
const out = await buildForcesSpirits(staged, { realms: forces.realms });
const text = rel => { const b = staged.files.get(rel); assert(b, `staged file ${rel}`); return b.toString('utf8'); };
const loc = text(FILES.loc);
const locKeys = new Set([...loc.matchAll(/^ ([\w.]+):0 "/gm)].map(m => m[1]));
const script = Object.values(FILES).filter(f => f.endsWith('.txt')).map(text).join('\n');
const S = SITUATIONS.spirits;
const startupOf = tag => { const fx = text(FILES.effects); const at = fx.indexOf(`\t\t${tag} = {`, fx.indexOf('zin_forces_startup = {')); return at < 0 ? null : fx.slice(at, fx.indexOf('\n\t\t}', at)); };

test('every realm gets the spirits of its basis and overlays on the first day, with their conditional parts', () => {
  const dm = text(FILES.modifiers);
  let granted = 0;
  for (const [tag, r] of forces.realms) {
    const spirits = spiritsOf(r), body = startupOf(tag);
    if (!spirits.length) { if (body) assert(!/add_ideas/.test(body), `${tag}: a spirit it has no basis for`); continue; }
    assert(body, `${tag}: no startup`);
    assert.match(body, new RegExp(`add_ideas = \\{ ${spirits.join(' ')} \\}`), `${tag}: ${spirits.join(' ')}`);
    for (const id of spirits) if (S.ideas[id].when) assert.match(body, new RegExp(`add_dynamic_modifier = \\{ modifier = ${id}_\\w+ \\}`), `${tag}: ${id}'s condition`);
    granted++;
  }
  assert(granted > 90, `${granted} realms with a spirit`);
  // Goodin is a martial frontier with a sworn order: both spirits; Noris keeps its brethren
  assert.match(startupOf('GOO'), /add_ideas = \{ zin_forces_watch zin_forces_sworn_brethren \}/);
  // each conditional part is enabled by its condition and leaves with its spirit
  for (const [cond, trig] of [['restless', 'has_war = no'], ['abroad', 'has_offensive_war = yes'], ['defended', 'has_defensive_war = yes']])
    assert.match(dm, new RegExp(`_${cond} = \\{[\\s\\S]*?enable = \\{\\s+${trig}\\s+\\}\\s+remove_trigger = \\{\\s+NOT = \\{ has_idea = zin_forces_\\w+ \\}`), cond);
  // the brethren's novices are men before the battalion scale
  assert.match(text(FILES.ideas), new RegExp(`weekly_manpower = ${soldiers(S.ideas.zin_forces_sworn_brethren.modifier.weekly_manpower)}\\b`));
  assert.equal(out.spirits, Object.keys(S.ideas).length);
});

test('an order with divisions refuses a declared war unless paid, and its divisions lose organisation for sixty days', () => {
  const fx = text(FILES.effects), oa = text(FILES.onActions), ev = text(FILES.events);
  const orders = [...forces.realms].filter(([, r]) => r.order);
  assert(orders.length > 0);
  for (const [tag, r] of [...forces.realms].filter(([, r]) => (r.overlays ?? []).includes('sworn_order'))) {
    const body = startupOf(tag);
    if (r.order) {
      assert.match(body, /set_country_flag = zin_forces_order/, `${tag}: the order flag`);
      // the template damage_units names is the one the order of battle defines and places
      assert.match(fx, new RegExp(`tag = ${tag}\\s+\\}\\s+damage_units = \\{\\s+template = "${r.order}"`), `${tag}: drain`);
      const oob = text(`history/units/${tag}_world.txt`);
      assert(oob.includes(`name = "${r.order}"`), `${tag}: the order's template`);
    } else assert(!body || !/zin_forces_order/.test(body), `${tag}: an order flag without divisions`);
  }
  assert.match(oa, /on_declare_war = \{[\s\S]*?has_country_flag = zin_forces_order[\s\S]*?NOT = \{ has_country_flag = zin_forces_order_refusing \}[\s\S]*?country_event = \{ id = zin_forces.1 \}/);
  const R = S.refusal;
  assert.match(ev, new RegExp(`add_political_power = -${R.cost}`));
  assert.match(ev, new RegExp(`set_country_flag = \\{ flag = zin_forces_order_refusing value = 1 days = ${R.pulses * R.everyDays} \\}`));
  // the hidden pulse drains while pulses remain and ends the refusal after the last
  assert.match(ev, /id = zin_forces.2[\s\S]*?hidden = yes[\s\S]*?zin_forces_refusal_pulses > 0[\s\S]*?zin_forces_order_drain = yes[\s\S]*?clr_country_flag = zin_forces_order_refusing/);
  assert.equal(R.pulses * R.everyDays, 60, 'sixty days');
});

test('the Oath of Peace closes the highest laws unless the realm defends, and Break the Oath opens them', async () => {
  for (const law of S.oath.laws) assert(LAW_KEYS.includes(law), `${law} is a law of the ladder`);
  const src = await readFile(path.join(here, 'modules/vanilla_removal.mjs'), 'utf8');
  assert.match(src, /SITUATIONS\.spirits\.oath\.laws\.includes\(key\)[^\n]*OATH_LAW_CLAUSE/);
  assert.match(OATH_LAW_CLAUSE, /has_idea = zin_forces_oath_of_peace[\s\S]*has_defensive_war = yes/);
  const dec = text(FILES.decisions);
  assert.match(dec, /zin_forces_break_oath = \{[\s\S]*?remove_ideas = zin_forces_oath_of_peace\s+remove_dynamic_modifier = \{ modifier = zin_forces_oath_of_peace_defended \}[\s\S]*?every_neighbor_country = \{\s+add_opinion_modifier = \{ target = ROOT modifier = zin_forces_oath_broken \}/);
  assert.match(text(FILES.opinions), new RegExp(`value = ${S.oath.neighbourOpinion}`));
  // the AI breaks it only while a defensive war is being lost
  assert.match(dec, /zin_forces_break_oath = \{[\s\S]*?ai_will_do = \{\s+base = 0\s+modifier = \{[^}]*has_defensive_war = yes\s+surrender_progress > /);
});

test('an overlord summons only a subject that owes a contingent: a timed muster, political power and autonomy', () => {
  const dec = text(FILES.decisions), C = S.contingent;
  const owing = Object.entries(SITUATIONS.realms).filter(([t, r]) => (r.overlays ?? []).includes('contingent') && forces.realms.has(t)).map(([t]) => t).sort();
  assert.match(dec, new RegExp(`targets = \\{ ${owing.join(' ')} \\}`));
  for (const t of owing) assert.match(startupOf(t), /set_country_flag = zin_forces_contingent/, t);
  assert.match(dec, /target_trigger = \{\s+FROM = \{\s+is_subject_of = ROOT\s+has_country_flag = zin_forces_contingent/);
  assert.match(dec, new RegExp(`add_timed_idea = \\{ idea = ${C.idea} days = ${C.days} \\}\\s+add_autonomy_ratio = \\{ value = ${C.autonomy} `));
  assert.match(dec, new RegExp(`zin_forces_summon_contingent = \\{[\\s\\S]*?cost = ${C.cost}`));
  assert.match(text(FILES.ideas), /zin_forces_contingent_summoned = \{[\s\S]*?conscription = 0.01\s+mobilization_speed = 0.25/);
});

test('a seller that keeps the Book of Contracts is paid for a renewed contract', () => {
  const fx = text(HOST_FILES.effects);
  const renew = fx.slice(fx.indexOf('zin_hire_renew = {'), fx.indexOf('zin_hire_add = {'));
  const sellers = [...forces.hired.values()].map(r => r.seller).filter(Boolean);
  assert(sellers.length > 0);
  for (const s of sellers) {
    assert.match(renew, new RegExp(`${s} = \\{\\s+if = \\{\\s+limit = \\{\\s+has_idea = zin_forces_book_of_contracts\\s+\\}\\s+add_political_power = ${SITUATIONS.companies.renew.sellerGain}`), s);
    assert(spiritsOf(forces.realms.get(s)).includes('zin_forces_book_of_contracts'), `${s} keeps the Book`);
  }
});

test('the staged files parse, use no unsupported operators, and name only known commands', async () => {
  for (const f of Object.values(FILES).filter(f => f.endsWith('.txt'))) {
    const t = text(f);
    assert.doesNotThrow(() => parse(t), f);
    assert(!/<=|>=/.test(t.replace(/#[^\n]*/g, '')), `${f}: <= or >=`);
  }
  const mine = new Set([...script.matchAll(/^(zin_\w+) = \{/gm)].map(m => m[1]));
  const extra = new Set(['add_namespace', 'option', 'immediate', 'is_triggered_only', 'timeout_days', 'allowed', 'visible', 'available', 'cost', 'complete_effect', 'ai_will_do',
    'targets', 'target_trigger', 'org_damage', 'ratio', 'army', 'template', 'value', 'localization', 'idea', 'days', 'flag', 'modifier', 'target', 'hidden', 'on_actions', 'on_startup', 'on_declare_war']);
  const unknown = (await unknownCommands([FILES.effects, FILES.decisions, FILES.events, FILES.onActions].map(text).join('\n'), mine)).filter(k => !extra.has(k) && !/^zin_\w+_/.test(k));
  assert.deepEqual(unknown, []);
  assert(!/\bon_monthly = \{|on_weekly = \{|on_daily = \{/.test(text(FILES.onActions)), 'no world-wide pulse');
});

test('everything shown is localised, and every decision and choice is weighted for the AI', () => {
  const dec = text(FILES.decisions), ev = text(FILES.events), cat = text(FILES.categories), ideas = text(FILES.ideas), dm = text(FILES.modifiers);
  for (const id of [...ideas.matchAll(/^\t\t(zin_\w+) = \{/gm), ...dm.matchAll(/^(zin_\w+) = \{/gm), ...dec.matchAll(/^\t(zin_\w+) = \{/gm)].map(m => m[1])) { assert(locKeys.has(id), id); assert(locKeys.has(`${id}_desc`), `${id}_desc`); }
  for (const id of [...cat.matchAll(/^(zin_\w+) = \{/gm)].map(m => m[1])) assert(locKeys.has(id), id);
  for (const k of [...script.matchAll(/(?:custom_effect_tooltip = |tooltip = |localization = )(zin_\w+)/g)].map(m => m[1])) assert(locKeys.has(k), k);
  for (const k of [...ev.matchAll(/(?:title|text|name) = (zin_forces\.[\w.]+)/g)].map(m => m[1])) assert(locKeys.has(k), k);
  assert(locKeys.has('zin_forces_oath_broken'));
  const weights = [...dec.matchAll(/ai_will_do = \{([\s\S]*?)\n\t\t\}/g)].map(m => m[1]);
  assert.equal(weights.length, out.decisions);
  for (const w of weights) assert.match(w, /modifier/);
  for (const e of ev.split(/\ncountry_event = \{/).slice(1)) { const opts = (e.match(/option = \{/g) ?? []).length; if (opts > 1) assert.equal((e.match(/ai_chance/g) ?? []).length, opts, e.slice(0, 40)); }
  assert(!/\b(capped|hardcoded|reworked|newly)\b/i.test(loc));
});

test('the data refuses a spirit that no basis gives and a spirit without a name', () => {
  const save = structuredClone(S);
  try {
    S.ideas.zin_forces_stray = { art: 'beacon', modifier: { stability_factor: 0.1 } };
    assert.throws(() => spiritData(), /given by no basis or overlay/);
    delete S.ideas.zin_forces_stray;
    SITUATIONS.bases.martial_frontier.spirit = 'zin_forces_unknown';
    assert.throws(() => spiritData(), /has no data/);
  } finally { SITUATIONS.spirits = save; SITUATIONS.bases.martial_frontier.spirit = 'zin_forces_watch'; }
});
