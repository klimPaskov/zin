// The Host and Navy overviews' empty-list notices as scripted GUIs (modules/ui_empty_lists.mjs; docs/plans/interface_r3/lane_d/README.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { GAME, ZIN } from './lib/paths.mjs';
import { EMPTY_LISTS, EMPTY, STATIC_FALLBACK, ATTACHED, parentOf, emptyListsGui, emptyListsScripted, buildEmptyLists } from './modules/ui_empty_lists.mjs';
import { parse } from './lib/clausewitz.mjs';
import { militaryOverrides } from './modules/ui_military.mjs';
import { Staged } from './lib/core.mjs';
import { lintGui, spriteIndex, locStrings, faceFont } from './lib/gui_lint.mjs';
import { loadEconomyWindows } from './modules/ui_layout.mjs';

const ARMY = 'interface/countryarmyview.gui';
const have = existsSync(`${GAME}/${ARMY}`);
const block = (text, name) => { const at = text.search(new RegExp(`\\n[\\t ]*name\\s*=\\s*"${name}"`)); assert.ok(at >= 0, `${name} exists`); let d = 0, i = at; for (; i < text.length; i++) { if (text[i] === '{') d++; else if (text[i] === '}' && --d < 0) break; } return text.slice(at, i); };

test('each list gets a scripted GUI attached to its own container, shown only for a realm with nothing in the list', { skip: !have }, () => {
  const scripted = emptyListsScripted(), gui = emptyListsGui();
  assert.equal(EMPTY_LISTS.length, 2);
  const army = militaryOverrides().files.get(ARMY);
  for (const l of EMPTY_LISTS) {
    const list = l.container.split('/')[1];
    assert.match(scripted, new RegExp(`${l.gui} = \\{\\n\\t\\tcontext_type = player_context\\n\\t\\twindow_name = "${l.window}"\\n\\t\\tparent_window_name = ${list}_instance\\n`), `${l.gui} is attached to ${list}_instance`);
    assert.equal(parentOf(l), `${list}_instance`);
    assert.match(scripted, new RegExp(`${l.gui} = \\{[\\s\\S]*?visible = \\{\\n\\t\\t\\tNOT = \\{ ${l.trigger} = \\{ size > 0 \\} \\}`), `${l.gui} shows only without ${l.trigger}`);
    assert.equal((army.match(new RegExp(`name = "${list}"`, 'g')) ?? []).length, 1, `${list} stands once in the overview`);
    assert.match(gui, new RegExp(`name = "${l.window}"`));
  }
  assert.doesNotMatch(army, /zin_(hosts|fleets)_empty_anchor/, 'no anchor container is left in the overview');
  // the static picture and line stay in the two lists while STATIC_FALLBACK holds (the lead: the fallback until the attach is proven in a capture),
  // and are gone once it is turned off; the Wings tab (no trigger counts wings) keeps its own
  for (const n of ['econ_army_units_empty', 'econ_army_units_empty_picture', 'econ_navy_units_empty', 'econ_navy_units_empty_picture']) assert.equal(new RegExp(`name = "${n}"`).test(army), STATIC_FALLBACK, `${n} stands exactly while the fallback is on`);
  assert.match(army, /name = "econ_air_units_empty"/);
  assert.match(army, /name = "econ_air_units_empty_picture"/);
  assert.match(scripted, /ai_enabled = \{ always = no \}/);
  assert.equal((scripted.match(/\{/g) ?? []).length, (scripted.match(/\}/g) ?? []).length, 'braces');
});

test('the scripted windows draw the picture and the line where the static elements stood, with sprites and text keys that exist', { skip: !have }, async () => {
  const gui = emptyListsGui(), windows = readFileSync(`${ZIN}/interface/zin_windows.gfx`, 'utf8'), econ = loadEconomyWindows();
  for (const l of EMPTY_LISTS) {
    assert.match(windows, new RegExp(`name = "${l.sprite}"`), `${l.sprite} is defined`);
    assert.ok(econ.loc[l.text], `${l.text} has English text`);
    const w = block(gui, l.window);
    assert.match(w, new RegExp(`position = \\{ x = ${EMPTY.picture[0]} y = ${EMPTY.picture[1]} \\}\\n\\t+spriteType = "${l.sprite}"`));
    assert.match(w, new RegExp(`position = \\{ x = ${EMPTY.text.at[0]} y = ${EMPTY.text.at[1]} \\}`));
  }
  // the 288 x 192 picture and the text fit the window, and the text fits its box with slack
  const f = await faceFont(EMPTY.text.font);
  assert.ok(EMPTY.picture[0] + 288 <= EMPTY.size[0] && EMPTY.picture[1] + 192 <= EMPTY.size[1], 'the picture fits the window');
  for (const l of EMPTY_LISTS) assert.ok(f.width(econ.loc[l.text]) + 2 <= EMPTY.text.w, `${l.text} fits ${EMPTY.text.w} px`);
  const found = await lintGui(gui, { file: 'interface/zin_empty_lists.gui', sprites: spriteIndex(), strings: locStrings({ staged: new Map(Object.entries({})) }), screen: { w: 1600, h: 900 } });
  assert.deepEqual(found.filter(x => x.rule !== 'L7' && x.rule !== 'L8').map(x => `${x.rule} ${x.message}`), []);
});

test('the module stages the two files only while the attach is proven (playtest F5: an unparented window drew over the flag), with the builder header', () => {
  const staged = new Staged();
  buildEmptyLists(staged);
  // without a parent the game finds, the static picture and line must stay in the lists
  if (!ATTACHED) { assert.equal(staged.files.size, 0); assert.equal(STATIC_FALLBACK, true, 'the static fallback stays while the scripted windows are off'); return; }
  assert.deepEqual([...staged.files.keys()].sort(), ['common/scripted_guis/zin_empty_lists.txt', 'interface/zin_empty_lists.gui']);
  for (const b of staged.files.values()) assert.match(b.toString(), /^# Generated by the ZIN content builder \(tools\/content\/modules\/ui_empty_lists\.mjs/);
});

// The b2 capture's error log (23 November 2026): "Parent window for zin_empty_hosts is not found" for the first build, whose parent was an anchor
// container nested a level further in. A scripted GUI is attached by `parent_window_token` (one of the thirty the installed documentation lists)
// or by `parent_window_name`: a container's own name when it is an independent window, the name and `_instance` when it is nested in one
// (hoi4_wiki/scripted_gui_modding.md, "Parent window"). Whether the engine finds the parent is shown only in the game; this holds what the
// files can show: every ZIN scripted GUI names a parent the files define, once, in the form that rule gives.
const walkGui = dir => readdirSync(dir, { withFileTypes: true }).flatMap(d => (d.isDirectory() ? walkGui(path.join(dir, d.name)) : d.name.endsWith('.gui') ? [path.join(dir, d.name)] : []));
const containersOf = text => {
  const out = [], visit = (es, depth) => {
    for (const e of es) {
      if (!Array.isArray(e.v)) continue;
      const n = e.v.find(x => String(x.k).toLowerCase() === 'name' && !Array.isArray(x.v));
      if (/^(containerwindowtype|windowtype)$/i.test(e.k) && n) out.push({ name: String(n.v).replace(/"/g, ''), independent: depth === 1, depth });
      visit(e.v, depth + 1);
    }
  };
  for (const root of parse(text)) if (Array.isArray(root.v)) visit(root.v, 1);
  return out;
};

test('every ZIN scripted GUI is attached to a parent that exists: a token the game lists, or a container named once in the form the engine takes', { skip: !have }, () => {
  const doc = readFileSync(`${GAME}/common/scripted_guis/_documentation.md`, 'utf8');
  const tokens = new Set(/token must be one of the following:\s*\n\s*#\s*([^\n]+)/.exec(doc)[1].split(',').map(t => t.trim()).filter(Boolean));
  assert.equal(tokens.size, 30, 'the thirty tokens of the installed documentation');
  // the windows as the build writes them (the overrides and this module's), else the applied copies, over the base game's
  const gui = new Map();
  for (const root of [GAME, ZIN]) for (const f of walkGui(`${root}/interface`)) gui.set(path.relative(root, f).split(path.sep).join('/').toLowerCase(), readFileSync(f, 'latin1'));
  for (const [rel, text] of [...militaryOverrides().files, ['interface/zin_empty_lists.gui', emptyListsGui()]]) gui.set(rel.toLowerCase(), text);
  const where = new Map();
  for (const [rel, text] of gui) for (const c of containersOf(text)) where.set(c.name, [...(where.get(c.name) ?? []), { rel, independent: c.independent, depth: c.depth }]);
  const scripted = new Map(readdirSync(`${ZIN}/common/scripted_guis`).filter(f => /^zin_.*\.txt$/.test(f)).map(f => [f, readFileSync(`${ZIN}/common/scripted_guis/${f}`, 'latin1')]));
  if (ATTACHED) scripted.set('zin_empty_lists.txt', emptyListsScripted()); else scripted.delete('zin_empty_lists.txt');
  let named = 0, tokened = 0;
  for (const [file, text] of scripted) {
    for (const m of text.matchAll(/parent_window_token\s*=\s*(\w+)/g)) { tokened++; assert.ok(tokens.has(m[1]), `${file}: ${m[1]} is not a token the game lists`); }
    for (const m of text.matchAll(/parent_window_name\s*=\s*"?(\w+)"?/g)) {
      named++;
      const instance = m[1].endsWith('_instance'), name = m[1].replace(/_instance$/, ''), hits = where.get(name) ?? [];
      assert.equal(hits.length, 1, `${file}: ${name} is a container of ${hits.length} windows (${hits.map(h => h.rel).join(', ')}), it must be one`);
      // the one nesting the wiki shows is a container standing directly in an independent window (depth 2); the first build's anchor stood
      // two levels in (depth 3, in a list of the window) and the game did not find it
      assert.ok(hits[0].depth <= 2, `${file}: ${name} stands ${hits[0].depth} levels deep, past the one level in an independent window that the wiki's example shows`);
      assert.equal(instance, !hits[0].independent, `${file}: ${name} is ${hits[0].independent ? 'an independent window, named without _instance' : 'nested in a window, named with _instance'}`);
    }
  }
  assert.ok(named >= (ATTACHED ? 2 : 0) && tokened >= 10, `${named} named parents and ${tokened} tokens were read`);
  // the two lists' parents are the list containers that stand directly in countryarmyview, an independent window of its own
  for (const l of EMPTY_LISTS) {
    const list = l.container.split('/')[1];
    assert.deepEqual(where.get(list).map(h => h.rel), ['interface/countryarmyview.gui'], `${list} stands in the army view only`);
  }
  assert.equal(where.get('countryarmyview').length, 1);
  assert.ok(where.get('countryarmyview')[0].independent, 'countryarmyview is an independent window');
});
