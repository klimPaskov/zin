// Tests for the peoples' systems (modules/peoples_systems.mjs, docs/specs/04_mechanics/peoples/00_framework.md section 11).
// They build the module alone into one Staged and read the generated script; no full build is needed.
// Run: node --test tools/content/peoples_systems.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Staged } from './lib/core.mjs';
import { countryTable } from './lib/roster.mjs';
import { buildPeoplesSystems, BUILT } from './modules/peoples_systems.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const ZIN = path.resolve(here, '../..');
const countries = countryTable();
const staged = new Staged();
const out = await buildPeoplesSystems(staged, { countries });
const text = rel => staged.files.get(rel)?.toString('utf8') ?? '';
const strip = t => t.replace(/#.*$/gm, '');
const mine = [...staged.files.keys()].filter(f => f.endsWith('.txt'));

test('Every roster people has a spec, and every realm gets its folk flag at the start', () => {
  const peoples = [...new Set(countries.map(c => c.people))];
  for (const p of peoples) assert.ok(existsSync(path.join(ZIN, 'docs/specs/04_mechanics/peoples', `${p}.md`)), `${p} has a spec`);
  const on = strip(text('common/on_actions/zin_pp.txt'));
  for (const c of countries) assert.match(on, new RegExp(`\\b${c.tag} = \\{ set_country_flag = zin_folk_${c.people} \\}`), `${c.name} gets zin_folk_${c.people}`);
});

test('The systems add no every-country monthly, weekly or daily on_action', () => {
  for (const rel of mine) assert.doesNotMatch(strip(text(rel)), /\bon_(monthly|weekly|daily)\b/, rel);
});

test('Every built people has its category, its decisions, its events and its pulse', () => {
  const cats = strip(text('common/decisions/categories/zin_pp.txt'));
  for (const p of out.built) {
    assert.match(cats, new RegExp(`^zin_pp_${p} = \\{`, 'm'), `category of ${p}`);
    assert.ok(text(`common/decisions/zin_pp_${p}.txt`).length > 0, `decisions of ${p}`);
    assert.ok(text(`events/zin_pp_${p}.txt`).length > 0, `events of ${p}`);
    assert.match(strip(text('common/scripted_effects/zin_pp_common.txt')), new RegExp(`zin_pp_${p}_pulse = yes`), `pulse of ${p} is dispatched`);
  }
  assert.equal(out.built.length, BUILT.length, 'every listed people is built');
});

test('The People\'s Ways: every passed picture ships as its DDS and sprite, stands at the foot, and cuts the ways plate short above it', async () => {
  const { readFile } = await import('node:fs/promises');
  const { ddsInfo } = await import('./lib/dds_info.mjs');
  const pp = await import('./modules/peoples_panel.mjs');
  const table = JSON.parse(await readFile(path.join(ZIN, pp.PICTURE_TABLE), 'utf8')).pictures;
  const gui = text('interface/zin_pp_panel.gui'), sg = strip(text('common/scripted_guis/zin_pp_panel.txt')), fill = strip(text('common/scripted_effects/zin_pp_panel.txt'));
  const gfx = text('interface/zz_zin_pp_pictures.gfx'), sl = strip(text('common/scripted_localisation/zin_pp_panel.txt'));
  assert.ok(table.length > 0);
  for (const pic of table) {
    const key = pp.PICTURE_KEYS[pic.people] ?? pic.people, [w, h] = pic.size;
    const dds = staged.files.get(pic.file);
    assert.ok(dds, `${pic.file} is staged`);
    const info = ddsInfo(dds);
    assert.deepEqual([info.format, info.width, info.height], ['a8r8g8b8', w, h], `${pic.file}`);
    assert.match(gfx, new RegExp(`name = "${pic.sprite}"\\s+texturefile = "${pic.file}"`), `${pic.sprite} sprite`);
    assert.match(sl, new RegExp(`localization_key = zin_pp_panel_picture_s_${key}\\b`), `${key} picture by scripted localisation`);
    assert.match(fill, new RegExp(`set_country_flag = zin_pp_panel_pic_${h}\\b`), `${key} fill sets its height`);
    // the group: 8 px over the age band, its height the picture's; the plate of the ways for that height ends 8 px above it
    assert.match(gui, new RegExp(`name = "zin_pp_panel_picture_${h}"\\s+position = \\{ x = 16 y = -${h + 76} \\}\\s+size = \\{ width = 464 height = ${h} \\}`), `${key} picture group`);
    assert.match(gui, new RegExp(`name = "zin_pp_panel_way_plate_${h}"\\s+position = \\{ x = 16 y = 44 \\}\\s+size = \\{ width = 464 height = -${h + 8} \\}`), `${key} ways plate`);
    for (const n of [`zin_pp_panel_picture_${h}_icon`, `zin_pp_panel_way_plate_${h}`, `zin_pp_panel_ways_${h}_grid`]) assert.match(sg, new RegExp(`${n}_visible = \\{\\s*has_country_flag = zin_pp_panel_pic_${h}\\s*\\}`), `${n} gate`);
    assert.match(sg, new RegExp(`zin_pp_panel_ways_${h}_grid = \\{\\s*array = zin_pp_panel_ways`), `${h} ways list`);
  }
  assert.match(sg, /zin_pp_panel_way_plate_visible = \{\s*NOT = \{ has_country_flag = zin_pp_panel_has_picture \}\s*\}/, 'the full-height plate without a picture');
});

test('The retired peoples build nothing: no category, decision, event, panel mark or Fifth Age stage (answers 338, 346)', async () => {
  const { RETIRED } = await import('./modules/peoples_systems.mjs');
  const { PANEL_MARKS, PANEL_TIE_TITLES, PANEL_BRINGS } = await import('./modules/peoples/panel_marks.mjs');
  const { FIFTH_KEYS } = await import('./modules/peoples/fifth.mjs');
  const keys = [...RETIRED, 'orveil'];  // the iselwen module builds under the Orveil's key
  const all = mine.map(text).join('\n');
  for (const k of keys) {
    assert.ok(!BUILT.includes(k), `${k} is not built`);
    assert.ok(![...staged.files.keys()].some(f => f.includes(`zin_pp_${k}.`) || f.includes(`zin_pp_${k}_`)), `no file of ${k}`);
    assert.doesNotMatch(all, new RegExp(`\\bzin_pp_${k}_`), `nothing of ${k} in the script`);
    for (const t of [PANEL_MARKS, PANEL_TIE_TITLES, PANEL_BRINGS]) assert.ok(!(k in t), `no panel data for ${k}`);
    assert.ok(!FIFTH_KEYS.includes(k), `no Fifth Age stage for ${k}`);
  }
});

test('Every decision weighs its AI and does something beyond a plain modifier', () => {
  const substance = /\b(zin_pp_[a-z_]+ = yes|transfer_state_to|set_autonomy|annex_country|add_claim_by|create_faction|add_to_faction|country_event|activate_mission|add_manpower|add_equipment_to_stockpile|set_state_flag|add_timed_idea|add_dynamic_modifier|add_resource|give_guarantee|add_ideas|diplomatic_relation|clear_variable|set_capital|add_core_of)\b/;
  for (const rel of mine.filter(f => f.startsWith('common/decisions/zin_pp_'))) {
    const t = strip(text(rel));
    const decisions = [...t.matchAll(/^\t(zin_pp_[a-z0-9_]+) = \{([\s\S]*?)^\t\}/gm)];
    assert.ok(decisions.length > 0, `${rel} has decisions`);
    for (const [, id, body] of decisions) {
      assert.match(body, /ai_will_do = \{/, `${id} has an AI weight`);
      const acts = [...body.matchAll(/(complete_effect|remove_effect|timeout_effect) = \{([\s\S]*?)\n\t\t\}/g)].map(m => m[2]).join('\n');
      assert.match(acts, substance, `${id} changes something real`);
    }
  }
});

test('The risen host of Raise the Field: its sub-unit exists, the grave binding unlocks it, and every realm that raises it knows the binding', async () => {
  const { readFile, readdir } = await import('node:fs/promises');
  const zin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const theDead = (await import('./modules/peoples/the_dead.mjs')).default;
  const countries = countryTable();
  const byName = new Map(countries.map(c => [c.name, c]));
  const p = theDead({ tagOf: n => byName.get(n)?.tag });
  const { unit, binding, cells } = p.hostTemplate;
  const units = (await Promise.all((await readdir(path.join(zin, 'common/units'))).filter(f => f.endsWith('.txt')).map(f => readFile(path.join(zin, 'common/units', f), 'utf8')))).join('\n');
  assert.match(units, new RegExp(`\\n\\t${unit} = \\{`), `${unit} is a sub-unit of common/units`);
  const techs = (await Promise.all((await readdir(path.join(zin, 'common/technologies'))).filter(f => f.endsWith('.txt')).map(f => readFile(path.join(zin, 'common/technologies', f), 'utf8')))).join('\n');
  const tech = techs.split(new RegExp(`\\n\\t${binding} = \\{`))[1] ?? '';
  assert.match(tech.split(/\n\t[a-z_]+ = \{/)[0], new RegExp(`enable_subunits = \\{[^}]*\\b${unit}\\b`), `${binding} unlocks ${unit}`);
  assert.ok(cells > 0 && p.constants.host_cols <= 5 && p.constants.host_rows <= 5, 'the template fits the 5 by 5 grid');
  assert.ok(p.constants.host_per_raise <= p.constants.host_cap, 'a raise stays under the cap');
  // the spawn is guarded by the binding, and the template is made before the first create_unit
  const eff = p.effects.zin_pp_dead_raise_host;
  assert.match(eff, new RegExp(`has_tech = ${binding}`));
  assert.ok(eff.indexOf('division_template = {') < eff.indexOf('create_unit'), 'the template comes before the spawn');
});

test('The People\'s Ways: every people\'s tier words sit at its value\'s marks, its ties\' heading fits its band, and its words never meet', async () => {
  const m = await import('./modules/peoples_systems.mjs');
  const panel = await import('./modules/peoples_panel.mjs');
  const { PANEL_MARKS } = await import('./modules/peoples/panel_marks.mjs');
  const countries = countryTable();
  const byName = new Map(countries.map(c => [c.name, c]));
  const people = await m.loadPeople(m.BUILT, { countries, byName, tagOf: n => byName.get(n)?.tag });
  for (const p of people) {
    const marks = PANEL_MARKS[p.key] ?? [];
    if (!p.values[0]) assert.equal(marks.length, 0, `${p.key} has no value of its own, so no marks`);
    assert.ok(marks.length <= panel.PANEL.marks, `${p.key}: at most ${panel.PANEL.marks} marks`);
    for (let i = 1; i < marks.length; i++) assert.ok(marks[i][0] > marks[i - 1][0], `${p.key}: marks rise`);
    for (const [at, , gives] of marks) {
      assert.ok(at > 0 && at <= (p.values[0].max ?? 100), `${p.key}: the mark at ${at} sits on the value's own scale`);
      assert.ok(gives && !/[.]$/.test(gives), `${p.key}: the mark at ${at} says what it gives, as a clause`);
    }
    if (p.ties.length) assert.ok(panel.tieTitle(p).length <= 44, `${p.key}: the ties' heading fits its band (${panel.tieTitle(p)})`);
    // what it brings: two lines for every people, every modifier in the panel's words
    const { one, two } = panel.bringsLines(p);
    assert.ok(one.length && two.length, `${p.key}: what it brings has two lines`);
    // every way ends on a word that always holds, so a row is never blank
    for (const { d } of panel.waysOf(p)) assert.equal(panel.wayStatus(p, d).at(-1)[0], 'always = yes', `${d.id}: its status has a last word`);
  }
});

test('The People\'s Ways: no generated scripted GUI, fill or interface key starts with a comma (an array body joined by blk)', async () => {
  const m = await import('./modules/peoples_systems.mjs');
  const panel = await import('./modules/peoples_panel.mjs');
  const countries = countryTable();
  const byName = new Map(countries.map(c => [c.name, c]));
  const people = await m.loadPeople(m.BUILT, { countries, byName, tagOf: n => byName.get(n)?.tag });
  const texts = { 'scripted_guis/zin_pp_panel.txt': panel.panelScriptedGui(), 'interface/zin_pp_panel.gui': panel.panelGui(people) };
  for (const [file, text] of Object.entries(texts)) {
    const bad = text.split('\n').map(l => l.replace(/#.*$/, '')).filter(l => /(^|[}\]"\w])\s*,\s*[A-Za-z_]/.test(l.replace(/"[^"]*"/g, '""')) || /^\s*,/.test(l));
    assert.deepEqual(bad, [], `${file}: a key starts with a comma`);
  }
  // the scripted GUI's visibility triggers: one block per key, each on its own line
  const trig = texts['scripted_guis/zin_pp_panel.txt'];
  assert.ok((trig.match(/^\s*zin_pp_panel_[a-z0-9_]+_visible = \{/gm) ?? []).length > 19, 'every gated element has its own visibility trigger');
});

test('The People\'s Ways: every line of What it brings fits its box in the panel\'s own face', async () => {
  const m = await import('./modules/peoples_systems.mjs');
  const panel = await import('./modules/peoples_panel.mjs');
  const { faceFont } = await import('./lib/gui_lint.mjs');
  const font = await faceFont('hoi_18mbs');
  assert.ok(font, 'the panel face hoi_18mbs is readable');
  const countries = countryTable();
  const byName = new Map(countries.map(c => [c.name, c]));
  const people = await m.loadPeople(m.BUILT, { countries, byName, tagOf: n => byName.get(n)?.tag });
  for (const p of people) {
    const { one, two } = panel.bringsLines(p);
    for (const [, t] of [...one, ...two]) {
      const n = font.wrap(t.replace(/\[\?[^\]]+\]/g, '+00.0%'), panel.PANEL.cw - 4).length;
      assert.ok(n <= panel.PANEL.brings.most, `${p.key}: "${t}" takes ${n} lines`);
    }
  }
});

test('Every cosmetic name of the peoples has its flag in three sizes, its three names, and a verb or event that sets it', async () => {
  const { existsSync } = await import('node:fs');
  const { COSMETIC } = await import('./modules/peoples/cosmetic.mjs');
  const m = await import('./modules/peoples_systems.mjs');
  const zin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const countries = countryTable();
  const byName = new Map(countries.map(c => [c.name, c]));
  const people = await m.loadPeople(m.BUILT, { countries, byName, tagOf: n => byName.get(n)?.tag });
  const loc = Object.assign({}, ...people.map(p => p.loc));
  const script = JSON.stringify(people.map(p => [p.decisions, p.events]));
  for (const [id, [tag]] of Object.entries(COSMETIC)) {
    for (const dir of ['', 'medium/', 'small/']) assert.ok(existsSync(path.join(zin, 'gfx/flags', dir, `${tag}.tga`)), `${id}: gfx/flags/${dir}${tag}.tga`);
    for (const k of [tag, `${tag}_DEF`, `${tag}_ADJ`]) assert.ok(loc[k], `${id}: ${k} is localised`);
    assert.ok(script.includes(`set_cosmetic_tag = ${tag}`), `${id}: something sets ${tag}`);
  }
});

test('Every people has a Fifth Age stage, shown only once the age turns', async () => {
  const m = await import('./modules/peoples_systems.mjs');
  const { FIFTH_KEYS } = await import('./modules/peoples/fifth.mjs');
  const { countryTable } = await import('./lib/roster.mjs');
  const countries = countryTable();
  const byName = new Map(countries.map(c => [c.name, c]));
  const people = await m.loadPeople(m.BUILT, { countries, byName, tagOf: n => byName.get(n)?.tag });
  assert.equal(FIFTH_KEYS.length, people.length, 'one stage per built people');
  for (const p of people) {
    const late = p.decisions.filter(d => d.fifth);
    assert.ok(late.length > 0, `${p.key} has a Fifth Age verb`);
    for (const d of late) assert.match(d.visible, /zin_pp_fifth_age = yes/, `${d.id} waits for the Fifth Age`);
  }
});

test('The peoples\' systems are gated behind ZIN_PEOPLES, off by default', async () => {
  const { readFile } = await import('node:fs/promises');
  const { realmScripts } = await import('./modules/realm_life.mjs');
  // the pulse line exists only on the gated branch of realm life's batch
  assert.match(realmScripts.toString(), /peoples \? \[[^\]]*zin_pp_pulse = yes/);
  const build = await readFile(new URL('./build.mjs', import.meta.url), 'utf8');
  assert.match(build, /const peoplesOn = process\.env\.ZIN_PEOPLES === '1';/);
  assert.match(build, /buildRealmLife\(staged, \{[^}]*peoples: peoplesOn \}\)/);
  assert.match(build, /if \(peoplesOn\) \{\n\s*const peoplesSystems = /);
  assert.match(build, /\.\.\.\(peoplesOn \? \['peoples'\] : \[\]\)/);
});
