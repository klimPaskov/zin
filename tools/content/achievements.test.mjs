// Tests for the achievements of Aoaz (modules/achievements.mjs, data/achievements.json, docs/achievements.md): the data is whole, every
// condition reads only flags, focuses, decisions, ideas, tags, scripted triggers and variables that the mod's script defines or sets, and
// the registry merges the deep past's nine under one unique_id.
// The references are checked against the applied script tree (common/, events/, history/) and, in build.mjs, against the staged build.
// Run: node --test tools/content/achievements.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Staged, GAME } from './lib/core.mjs';
import { countryTable } from './lib/roster.mjs';
import { parse } from './lib/clausewitz.mjs';
import { buildAchievements, loadAchievements, allAchievements, dataProblems, checkAchievementRefs, scriptIndex, eligibleTags, deedIndex, deedProblems, figureProblems, isDeedLine, FILES, TIERS } from './modules/achievements.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const countries = countryTable();
const D = loadAchievements();
const items = allAchievements(D);

// The applied script tree as a Map of repository path to bytes.
function appliedTree() {
  const files = new Map();
  const walk = dir => {
    for (const name of readdirSync(path.join(ZIN, dir))) {
      const rel = `${dir}/${name}`;
      if (statSync(path.join(ZIN, rel)).isDirectory()) walk(rel);
      else if (name.endsWith('.txt')) files.set(rel, readFileSync(path.join(ZIN, rel)));
    }
  };
  for (const d of ['common', 'events', 'history/countries']) walk(d);
  return files;
}

test('the data is whole: ids, tiers, texts, icons and conditions', () => {
  assert.deepEqual(dataProblems(D), []);
  assert.ok(items.length >= 100, `${items.length} achievements`);
  for (const t of TIERS) assert.ok(items.some(a => a.tier === t), `tier ${t} is used`);
});

test('every realm an achievement names is on the roster, and every people names at least one realm', () => {
  const tags = new Set(countries.map(c => c.tag));
  for (const a of items) {
    const e = eligibleTags(a.for, countries);
    if (e === null) continue;
    assert.ok(e.length > 0, `${a.id}: no eligible realm`);
    for (const t of e) assert.ok(tags.has(t), `${a.id}: ${t} is not on the roster`);
  }
});

let tree;
const applied = () => (tree ??= appliedTree());

test('every condition reads only what the applied script defines or sets', () => {
  const problems = checkAchievementRefs(applied(), D);
  assert.deepEqual(problems, []);
});

test('the registry parses, holds one unique_id, the deep past and every achievement, and the text has its BOM', async () => {
  const staged = new Staged();
  staged.text(FILES.deepPast, `# deep past\nunique_id = ${D.uniqueId}\nzin_ach_two_counts = {\n\tpossible = { always = yes }\n\thappened = { always = no }\n}\n`);
  const r = await buildAchievements(staged, { countries });
  assert.ok(!staged.files.has(FILES.deepPast), 'the deep past file is merged away');
  const t = staged.files.get(FILES.registry).toString('utf8');
  assert.doesNotThrow(() => parse(t));
  assert.equal((t.match(/^unique_id = /gm) ?? []).length, 1);
  assert.equal((t.match(/\{/g) ?? []).length, (t.match(/\}/g) ?? []).length);
  assert.ok(!/<=|>=/.test(t.replace(/#.*$/gm, '')));
  assert.deepEqual(r.deepIds, ['zin_ach_two_counts']);
  for (const a of items) assert.match(t, new RegExp(`^${a.id} = \\{$`, 'm'), a.id);
  for (const a of items) assert.match(t, new RegExp(`^${a.id} = \\{\\n\\t(?:hidden = yes\\n\\t)?possible = \\{\\n\\t\\thas_start_date < ${D.startBefore.replace(/\./g, '\\.')}`, 'm'), `${a.id} is possible only from the start`);
  const loc = staged.files.get(FILES.loc);
  assert.deepEqual([...loc.subarray(0, 3)], [0xef, 0xbb, 0xbf]);
  const lt = loc.toString('utf8');
  for (const a of items) { assert.ok(lt.includes(` ${a.id}_NAME:`), `${a.id} name`); assert.ok(lt.includes(` ${a.id}_DESC:`), `${a.id} desc`); }
});

test('names are unique and descriptions say what to do', () => {
  const names = new Map();
  for (const a of items) {
    assert.ok(!names.has(a.name), `${a.id}: the name "${a.name}" is also ${names.get(a.name)}`);
    names.set(a.name, a.id);
    assert.ok(a.desc.length > 30 && a.desc.length < 400, `${a.id}: description length ${a.desc.length}`);
  }
});

test('every trigger a condition uses is documented by the installed game (scripted triggers, tags and event targets aside)', () => {
  const docs = path.join(GAME, 'documentation');
  const known = new Set([...readFileSync(path.join(docs, 'triggers_documentation.md'), 'utf8').matchAll(/^## ([A-Za-z_0-9]+)$/gm)].map(m => m[1]));
  // Logic blocks, the iterator limit and the capital scope are script syntax, not documented triggers (vanilla uses capital_scope in triggers).
  for (const k of ['AND', 'OR', 'NOT', 'NOR', 'NAND', 'limit', 'capital_scope']) known.add(k);
  // Plain values read through check_variable (documentation/dynamic_variables_documentation.md).
  const vars = new Set([...readFileSync(path.join(docs, 'dynamic_variables_documentation.md'), 'utf8').matchAll(/^### ([a-z_0-9]+)$/gm)].map(m => m[1]));
  for (const a of items) {
    for (const line of [...(a.possible ?? []), ...a.happened]) {
      const body = line.replace(/check_variable = \{ (?:global\.)?([a-z_0-9]+) [<>=]+ [^}]+\}/g, (m, v) => { if (!v.startsWith('zin_')) assert.ok(vars.has(v), `${a.id}: ${v} is not a documented variable`); return ''; });
      for (const m of body.matchAll(/([A-Za-z_:0-9]+) [=<>]/g)) {
        const k = m[1];
        if (/^zin_/.test(k) || /^[A-Z][A-Z0-9]{2}$/.test(k) || k.startsWith('event_target:')) continue;
        assert.ok(known.has(k), `${a.id}: ${k} is not a trigger of the installed game`);
      }
    }
  }
});

test('the reference check finds an unknown flag, focus and tag', () => {
  const files = new Map([['common/country_tags/x.txt', Buffer.from('AEN = "countries/AEN.txt"\n')], ['common/scripted_effects/x.txt', Buffer.from('a = { set_global_flag = zin_known }\n')]]);
  const fake = { sections: [{ key: 's', items: [{ id: 'zin_ach_x', for: ['AEN', 'QQQ'], happened: ['has_global_flag = zin_known', 'has_global_flag = zin_unknown', 'has_completed_focus = no_such_focus'] }] }] };
  const p = checkAchievementRefs(files, fake);
  assert.ok(p.some(l => l.includes('zin_unknown')));
  assert.ok(p.some(l => l.includes('no_such_focus')));
  assert.ok(p.some(l => l.includes('QQQ')));
  assert.ok(!p.some(l => l.includes('zin_known ')));
});

test('the system page lists every achievement', () => {
  const doc = readFileSync(path.join(ZIN, 'docs', 'achievements.md'), 'utf8');
  for (const a of items) assert.ok(doc.includes(`\`${a.id}\``), `${a.id} is listed in docs/achievements.md`);
});

// Owner answer 241: "achievements should be meaningful and not that you get tons of them by not doing anything".
test("a hands-off run earns none: every achievement asks for a deed of the player's own", () => {
  assert.deepEqual(deedProblems(D, deedIndex(applied())), []);
});

test('the deed index counts a focus, a decision, a later event option and a war declaration, and not a first option or the world', () => {
  const files = new Map([
    ['common/decisions/x.txt', Buffer.from('cat = {\n\tdec_a = {\n\t\tcomplete_effect = { set_country_flag = f_decision zin_eff_a = yes }\n\t}\n}\n')],
    ['common/scripted_effects/x.txt', Buffer.from('zin_eff_a = { set_country_flag = f_called }\nzin_eff_b = { set_country_flag = f_uncalled }\n')],
    ['events/x.txt', Buffer.from('country_event = {\n\tid = x.1\n\toption = { name = a set_country_flag = f_first }\n\toption = { name = b set_country_flag = f_second }\n}\n')],
    ['common/on_actions/x.txt', Buffer.from('on_actions = { on_declare_war = { effect = { set_country_flag = f_war } } on_monthly = { effect = { set_country_flag = f_world } } }\n')],
  ]);
  const d = deedIndex(files);
  for (const f of ['f_decision', 'f_called', 'f_second', 'f_war']) assert.ok(d.flags.has(f), f);
  for (const f of ['f_uncalled', 'f_first', 'f_world']) assert.ok(!d.flags.has(f), f);
  const a = { for: ['AEN'], possible: ['NOT = { any_controlled_state = { zin_is_site_parim = yes } }'] };
  assert.ok(isDeedLine('any_controlled_state = { zin_is_site_parim = yes }', a, d));
  assert.ok(!isDeedLine('any_controlled_state = { zin_is_site_selen = yes }', a, d), 'a place not guarded at the start is no deed');
  assert.ok(!isDeedLine('has_global_flag = zin_ending_lost_cause', a, d), 'a world flag is no deed');
  assert.ok(isDeedLine('LER = { capital_scope = { is_controlled_by = ROOT } }', a, d));
  assert.ok(!isDeedLine('AEN = { capital_scope = { is_controlled_by = ROOT } }', a, d), 'its own seat is no deed');
});

// Owner answer 241: "you shouldn't get einar achievements if you don't even know about him in a campaign".
test('every achievement about Einar, his company or the watch asks what the realm knows of him', () => {
  assert.deepEqual(figureProblems(D), []);
  assert.ok(D.knowledge.zin_ach_knows_einar.any.length > 10);
});
