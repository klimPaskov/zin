// ZIN is English only (K136): modules/language_copies.mjs gives the nine other languages ZIN's English text.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { Staged } from './lib/core.mjs';
import { parseLocText, headerOf } from './lib/loc_parse.mjs';
import { copyName, languageCopy, buildLanguageCopies, checkLanguageCopies, OTHER_LANGUAGES, worldEnglishFiles } from './modules/language_copies.mjs';
import { ZIN } from './lib/paths.mjs';

const bom = s => Buffer.from('\uFEFF' + s, 'utf8');

test('a copy keeps every byte but the language of its header', () => {
  const src = bom('l_english:\n zin_a: "Crown and §YCouncil§!"\n zin_b: "Say \\"aye\\"\\n"\n');
  const out = languageCopy(src, 'german');
  assert.equal(headerOf(out.toString('utf8')), 'l_german');
  assert.deepEqual(parseLocText(out.toString('utf8')).map(e => [e.key, e.value]), parseLocText(src.toString('utf8')).map(e => [e.key, e.value]));
  const body = b => b.toString('utf8').split('\n').slice(1).join('\n');
  assert.equal(body(out), body(src), 'every line after the header is the same');
  assert.throws(() => languageCopy(bom(' zin_a: "x"\n'), 'german'), /0 l_english headers/);
});

test('copy names keep the source path without the language folder', () => {
  assert.equal(copyName('localisation/english/zin_air_l_english.yml'), 'zin_air');
  assert.equal(copyName('localisation/english/sub/zin_x_l_english.yml'), 'sub_zin_x');
  assert.equal(copyName('localisation/replace/world_l_english.yml'), 'replace_world');
  assert.equal(copyName('localisation/german/zin_air_l_german.yml'), null);
});

test('every English file without copies of its own gets one per language, and the reachable vanilla keys go to every language', () => {
  const staged = new Staged();
  staged.add('localisation/english/zin_air_l_english.yml', bom('l_english:\n zin_air_a: "Skies"\n'));
  staged.add('localisation/replace/zin_tech_l_english.yml', bom('l_english:\n TECH: "Lore"\n'));
  for (const l of OTHER_LANGUAGES) staged.add(`localisation/replace/zin_tech_l_${l}.yml`, bom(`l_${l}:\n TECH: "Lore"\n`));
  const scan = { reachableVanilla: new Map([['POLITICAL_POWER', 'Political Power'], ['QUOTE', 'He said "go"']]) };
  const r = buildLanguageCopies(staged, { scan, world: [] });
  assert.deepEqual(r.skipped, ['localisation/replace/zin_tech_l_english.yml']);
  assert.equal(r.copies, OTHER_LANGUAGES.length);
  for (const l of OTHER_LANGUAGES) {
    const copy = staged.files.get(`localisation/replace/00_zin_en_zin_air_l_${l}.yml`).toString('utf8');
    assert.equal(headerOf(copy), `l_${l}`);
    const v = parseLocText(staged.files.get(`localisation/replace/00_zin_vanilla_en_l_${l}.yml`).toString('utf8'));
    assert.deepEqual(v.map(e => [e.key, e.value]), [['POLITICAL_POWER', 'Political Power'], ['QUOTE', 'He said "go"']]);
  }
});

test('the checkout\'s English files all copy cleanly (one header each)', () => {
  const english = [];
  const walk = d => { for (const e of readdirSync(path.join(ZIN, d), { withFileTypes: true })) { const r = `${d}/${e.name}`; if (e.isDirectory()) walk(r); else if (r.endsWith('_l_english.yml')) english.push(r); } };
  walk('localisation/english'); walk('localisation/replace');
  assert.ok(english.length > 100);
  for (const rel of english) languageCopy(readFileSync(path.join(ZIN, rel)), 'french');
  assert.deepEqual(worldEnglishFiles(), ['localisation/replace/world_l_english.yml']);
});

test('X13 holds every copy to its English file and the vanilla file to reachable keys ZIN does not define', () => {
  const staged = new Staged();
  staged.add('localisation/english/zin_air_l_english.yml', bom('l_english:\n zin_air_a: "Skies"\n POLITICAL_POWER: "Sway"\n'));
  const scan = { reachableVanilla: new Map([['POLITICAL_POWER', 'Political Power'], ['WAR_SUPPORT', 'War Support']]) };
  const result = buildLanguageCopies(staged, { scan, world: [] });
  const vanilla = parseLocText(staged.files.get('localisation/replace/00_zin_vanilla_en_l_german.yml').toString('utf8')).map(e => e.key);
  assert.deepEqual(vanilla, ['WAR_SUPPORT'], 'a key ZIN rewrote leaves the vanilla file');
  assert.deepEqual(checkLanguageCopies(staged, { result, scan }), []);
  staged.files.set('localisation/replace/00_zin_en_zin_air_l_french.yml', bom('l_french:\n zin_air_a: "Ciel"\n POLITICAL_POWER: "Sway"\n'));
  staged.files.set('localisation/replace/00_zin_en_gone_l_french.yml', bom('l_french:\n'));
  const f = checkLanguageCopies(staged, { result, scan });
  assert.deepEqual(f.map(x => [x.file.split('/').pop(), x.detail]), [['00_zin_en_zin_air_l_french.yml', 'differs from localisation/english/zin_air_l_english.yml'], ['00_zin_en_gone_l_french.yml', 'a copy with no English source']]);
});
