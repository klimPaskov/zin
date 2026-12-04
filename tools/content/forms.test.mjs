// The forms of rule (owner answer 385; docs/plans/ideology_redesign/plan.md): eight groups with ZIN keys, five common and three bound,
// each on one of the engine's four AI temperaments; the old stance keys only as aliases; reach and start support by people; and no
// builder source or data naming the four retired groups where a script would read them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Staged } from './lib/core.mjs';
import { FORMS, FORM_KEYS, COMMON_FORMS, BOUND_FORMS, BOUND_REACH, STANCE_RENAME, OLD_GROUPS, OLD_GROUP_FORM, OLD_GROUP_TEST, FORM_KINDS, START_SUPPORT, stanceIdeology, normStance, reachOf, startSupport, buildIdeologies } from './modules/ideologies.mjs';
import { rekeyGovernments, REKEYED_VANILLA } from './modules/vanilla_removal.mjs';
import { KIT_PEOPLE } from './lib/roster.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..');
const AI = ['ai_democratic', 'ai_fascist', 'ai_communist', 'ai_neutral'];

test('eight forms: the five common and the three bound of answer 385, each on an engine AI temperament', () => {
  assert.deepEqual(COMMON_FORMS, ['crown', 'council', 'temple', 'wild', 'shadow']);
  assert.deepEqual(BOUND_FORMS, ['kinship', 'warhost', 'grave']);
  for (const [k, d] of Object.entries(FORMS)) {
    assert(AI.includes(d.ai), `${k}: ${d.ai}`);
    assert(Object.keys(d.stances).length > 0, `${k} has no stance`);
    for (const s of Object.keys(d.stances)) assert(s.startsWith(`zin_${k}_`), `${s} is not named for its form ${k}`);
  }
  for (const k of FORM_KEYS) assert(!OLD_GROUPS.includes(k));
  // Every form is in exactly one kind of rule, except the Wild, which stands alone.
  const inKinds = Object.values(FORM_KINDS).flat();
  assert.deepEqual([...inKinds, 'wild'].sort(), [...FORM_KEYS].sort());
  assert.equal(new Set(inKinds).size, inKinds.length);
});

test('the ideology file, its localisation and the kinds of rule', () => {
  const staged = new Staged();
  buildIdeologies(staged);
  const ideologies = staged.files.get('common/ideologies/00_ideologies.txt').toString();
  for (const k of FORM_KEYS) {
    assert.match(ideologies, new RegExp(`^\\t${k} = \\{`, 'm'), k);
    for (const s of Object.keys(FORMS[k].stances)) assert.match(ideologies, new RegExp(`^\\t\\t\\t${s} = \\{`, 'm'), s);
  }
  for (const g of OLD_GROUPS) assert.doesNotMatch(ideologies, new RegExp(`\\b${g}\\b`), g);
  for (const a of AI) assert.equal((ideologies.match(new RegExp(`\\b${a} = yes`, 'g')) ?? []).length, FORM_KEYS.filter(k => FORMS[k].ai === a).length, a);
  const loc = staged.files.get('localisation/replace/zin_ideologies_l_english.yml').toString();
  for (const k of FORM_KEYS) for (const key of [k, `${k}_noun`, `${k}_desc`, ...Object.keys(FORMS[k].stances)]) assert.match(loc, new RegExp(`^ ${key}:`, 'm'), key);
  const triggers = staged.files.get('common/scripted_triggers/zin_forms.txt').toString();
  for (const [kind, forms] of Object.entries(FORM_KINDS)) for (const f of forms) assert.match(triggers, new RegExp(`zin_rules_by_${kind} = \\{[^}]*has_government = ${f}`, 's'));
  for (const f of BOUND_FORMS) assert.match(triggers, new RegExp(`zin_can_reach_${f} = \\{\\s*has_country_flag = zin_reach_${f}`));
});

test('old stances are read as their new keys and name a real stance of the same meaning', () => {
  for (const [old, now] of Object.entries(STANCE_RENAME)) {
    assert(stanceIdeology[now], `${old} -> ${now} is not a stance`);
    assert.equal(normStance(old), now);
    assert(!stanceIdeology[old], `${old} is still a stance`);
  }
  assert.equal(stanceIdeology.zin_temple_sanctuary, 'temple');
  assert.equal(stanceIdeology.zin_grave_dominion, 'grave');
  assert.equal(stanceIdeology.zin_kinship_elder, 'kinship');
  assert.equal(normStance('zin_shadow_dread'), 'zin_shadow_dread');
});

test('reach: the common forms for all, a bound form only for its peoples or a realm that starts in it', () => {
  for (const p of KIT_PEOPLE) {
    const r = reachOf(p, 'wild');
    for (const f of COMMON_FORMS) assert(r.includes(f), `${p} cannot reach ${f}`);
    for (const f of BOUND_FORMS) assert.equal(r.includes(f), BOUND_REACH[f].includes(p), `${p} ${f}`);
  }
  assert(reachOf('men', 'grave').includes('grave'));
  assert(!reachOf('men', 'crown').includes('kinship'));
  for (const peoples of Object.values(BOUND_REACH)) for (const p of peoples) assert(KIT_PEOPLE.includes(p), `${p} is not a game people`);
});

test('start support sums to 100 and gives nothing to a form the realm cannot reach', () => {
  for (const [form, row] of Object.entries(START_SUPPORT)) assert.equal(Object.values(row).reduce((a, b) => a + b, 0), 100, form);
  for (const p of KIT_PEOPLE) for (const form of FORM_KEYS) {
    const reach = reachOf(p, form), s = startSupport(form, reach);
    assert.equal(Object.values(s).reduce((a, b) => a + b, 0), 100, `${p} ${form}`);
    for (const k of Object.keys(s)) assert(reach.includes(k), `${p} ${form} gives ${k}`);
    assert(s[form] >= 50, `${p} ${form} rules with ${s[form]}`);
    if (!['shadow', 'grave'].includes(form)) assert(!s.shadow && !s.grave, `${p} ${form} starts with dark support`);
  }
});

test('docs/design/countries.csv names a real stance and its form for every realm', () => {
  const rows = readFileSync(path.join(ROOT, 'docs/design/countries.csv'), 'utf8').split(/\r?\n/).slice(1).filter(Boolean);
  assert(rows.length > 300);
  for (const row of rows) {
    const [tag, , , form, stance] = row.split(',');
    assert(stanceIdeology[stance], `${tag}: ${stance}`);
    assert.equal(form, stanceIdeology[stance], tag);
  }
});

test('every stance in the realm data resolves to a stance of the forms', () => {
  const dir = path.join(HERE, 'data/world/characters'), bad = [];
  const visit = (v, where) => {
    if (Array.isArray(v)) v.forEach(x => visit(x, where));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) { if (k === 'stance' && typeof x === 'string' && !stanceIdeology[normStance(x)]) bad.push(`${where}: ${x}`); else visit(x, where); }
  };
  for (const f of readdirSync(dir).filter(n => n.endsWith('.json'))) visit(JSON.parse(readFileSync(path.join(dir, f), 'utf8')), f);
  assert.deepEqual(bad, []);
});

// Where a script reads a government: these never name a retired group in builder code or data.
const SCRIPT_USE = new RegExp(`\\b(has_government|ruling_party|ideology|pc_is_forced_government_to|kneel_government)\\W{1,6}(${OLD_GROUPS.join('|')})\\b|party_popularity(_100)?@(${OLD_GROUPS.join('|')})\\b|\\b(${OLD_GROUPS.join('|')}) = \\[|\\b(${OLD_GROUPS.join('|')}) [<>] ([0-9]|\\$\\{)`);
// Files that keep the old words for another reason: the flag pipeline's prompts of the flags drawn on the old groups, the vanilla UI
// inventory and reskin (vanilla sprite names), the old roster's field (read through OLD_GROUP_FORM), the text tokens and glossary
// (the vanilla words they rename), the forms module itself.
const KEEP = [/^data\/world\/(heraldry(_v2)?|legacy_countries)\.json$/, /^data\/ui\//, /^data\/text\//, /^data\/(glossary|banned_words)\.json$/, /^heraldry\//, /^lib\/ui_plan\.mjs$/, /^modules\/ideologies\.mjs$/, /\.test\.mjs$/, /^node_modules\//, /^fixtures\//];
test('no builder source or data names a retired ideology group where a script reads it', () => {
  const bad = [];
  const walk = rel => {
    for (const e of readdirSync(path.join(HERE, rel), { withFileTypes: true })) {
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (KEEP.some(k => k.test(r))) continue;
      if (e.isDirectory()) walk(r);
      else if (/\.(mjs|mts|json)$/.test(e.name)) {
        const lines = readFileSync(path.join(HERE, r), 'utf8').split('\n');
        lines.forEach((l, i) => { if (SCRIPT_USE.test(l)) bad.push(`${r}:${i + 1}`); });
      }
    }
  };
  walk('');
  // The design files the compilers read (focus trees and their raw script) follow the same rule.
  const design = path.join(ROOT, 'docs/design');
  const walkDesign = dir => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) walkDesign(abs);
      else if (e.name.endsWith('.json')) readFileSync(abs, 'utf8').split('\n').forEach((l, i) => { if (SCRIPT_USE.test(l)) bad.push(`${path.relative(ROOT, abs)}:${i + 1}`); });
    }
  };
  walkDesign(design);
  assert.deepEqual(bad, []);
});

test('the kept vanilla files are rekeyed to the forms that inherit the old groups', () => {
  const { text, n } = rekeyGovernments('limit = { has_government = democratic NOT = { has_government = fascism } }\nset_politics = { ruling_party = neutrality }\nideology = communism\n# still democratic\n');
  assert.equal(n, 4);
  assert.equal(text, `limit = { has_government = ${OLD_GROUP_FORM.democratic} NOT = { has_government = ${OLD_GROUP_FORM.fascism} } }\nset_politics = { ruling_party = wild }\nideology = shadow\n# still democratic\n`);
  assert.equal(REKEYED_VANILLA.length, 4);
  for (const [g, t] of Object.entries(OLD_GROUP_TEST)) assert(t.includes(g === 'neutrality' ? 'wild' : 'zin_rules_by_'), g);
});
