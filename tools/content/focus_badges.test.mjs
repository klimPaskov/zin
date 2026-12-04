// The focus badges (K159; modules/focus_art.mjs with data/focus_badges.json): branch families, badge sheet planning, briefs and the pack.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { focusFamilies, planFocusSheets, focusBadgeBriefs, badgePack, writeCellMap, readFocusTrees, shippedKeys, badgedKeys, BADGES, BADGE_PACK, PLANNED_NOTE, PLANNED_OPEN } from './modules/focus_art.mjs';

const fx = {
  families: {
    war: { name: 'WAR', palette: 'iron', variants: ['shield A', 'shield B'] },
    court: { name: 'COURT', palette: 'gold', variants: ['cartouche A', 'cartouche B', 'cartouche C'] },
  },
  materials: { men: '', elves: 'living branches' },
  bans: ['a fleur-de-lis', 'a harp on any field'],
  look: 'painted',
  trees: { t: { people: ['men'], branches: { court_head: 'court', war_head: 'war' } }, e: { people: ['kuthar'], branches: { a: 'war' } } },
};
// two roots (each a branch), a child under each, and a grandchild that names a second prerequisite group
const tree = { id: 't', focuses: [
  { key: 'court_head' }, { key: 'war_head' },
  { key: 'c1', prerequisite: [['court_head']] }, { key: 'w1', prerequisite: [['war_head']] },
  { key: 'w2', prerequisite: [['w1'], ['c1']] }, { key: 'c2', prerequisite: [['c1']] },
] };

test('a focus takes the family of the nearest branch head up its first prerequisite chain', () => {
  const f = focusFamilies(tree, fx);
  assert.deepEqual(Object.fromEntries(f), { court_head: 'court', war_head: 'war', c1: 'court', w1: 'war', w2: 'war', c2: 'court' });
  assert.throws(() => focusFamilies({ id: 'nope', focuses: [] }, fx), /no branch families for tree nope/);
});

test('a focus whose own subject is another family\'s takes that family, by whole words only (subjectFamilies)', () => {
  const fx2 = { ...fx, subjectFamilies: [{ family: 'court', match: '\\b(treasur\\w*|bankers?)\\b' }, { family: 'craft', match: '\\b(forges?|quarry|mines?)\\b' }] };
  const t = { id: 't', focuses: [{ key: 'war_head' }, ...['strait_treasury', 'forges_of_sonargur', 'toll_quarrel', 'forest_forgets', 'famine_stores'].map(key => ({ key, prerequisite: [['war_head']] }))] };
  const f = focusFamilies(t, fx2);
  assert.equal(f.get('strait_treasury'), 'court');
  assert.equal(f.get('forges_of_sonargur'), 'craft');
  for (const k of ['toll_quarrel', 'forest_forgets', 'famine_stores', 'war_head']) assert.equal(f.get(k), 'war', k);
});

test('no frame family asks for a key hue: badge sheets are drawn on magenta', () => {
  const key = /\b(purple|violet|indigo|magenta|pink|plum|lilac|mauve|lavender|fuchsia)\b/i;
  for (const [id, fam] of Object.entries(BADGES.families)) {
    assert(!key.test(fam.palette), `${id}: palette "${fam.palette}" names a key hue`);
    for (const v of fam.variants) assert(!key.test(v), `${id}: variant "${v}" names a key hue`);
  }
});

// A frame that puts light behind the badge (a starburst, rays, a glow, a halo) spills onto the magenta key and cannot be cut
// cleanly (b004: the OLD POWERS starburst and the FAITH lamp rays of 23 November 2026).
test('no frame family puts light behind the badge', () => {
  const light = /\b(starburst|sunburst|rays?|glow\w*|halo|radian\w*)\b/i;
  for (const [id, fam] of Object.entries(BADGES.families)) for (const v of fam.variants) assert(!light.test(v), `${id}: variant "${v}" puts light behind the badge`);
});

// An upright four-armed shape reads as a cross at the game's size (lane 5, b009: the "plain four-pointed compass star" read as a
// plus). Crossed weapons and tools in an X stay: the owner's standard (Aenor's badges, K195) carries them.
test('no frame family asks for a four-armed star or a plus', () => {
  // A compass rose of any count draws as four long points at the game's size (b016's FAR ROADS frames), so none is asked for.
  const plus = /\b(four-pointed|four-armed|plus sign|cruciform|compass (rose|star))\b/i;
  for (const [id, fam] of Object.entries(BADGES.families)) for (const v of fam.variants) assert(!plus.test(v), `${id}: variant "${v}" asks for a four-armed shape`);
});

test('a badge sheet lists its cells in branch order with each cell\'s family', () => {
  const [s] = planFocusSheets([tree], new Map(), fx);
  assert.equal(s.method, 'badge');
  assert.equal(s.sheet, 'focus-t-b01');
  assert.deepEqual(s.keys, ['t__court_head', 't__c1', 't__c2', 't__war_head', 't__w1', 't__w2']);
  assert.deepEqual(s.frames, ['court', 'court', 'court', 'war', 'war', 'war']);
});

test('a brief takes each family\'s frames in turn, names every subject and each family\'s colours once, and refuses gaps', () => {
  const [s] = planFocusSheets([tree], new Map(), fx);
  const subjects = new Map(s.keys.map(k => [k, `subject of ${k}`]));
  const [b] = focusBadgeBriefs([s], subjects, 't', fx);
  assert.match(b.brief, /1 \(COURT: cartouche A\): subject of t__court_head\./);
  assert.match(b.brief, /2 \(COURT: cartouche B\)/);
  assert.match(b.brief, /3 \(COURT: cartouche C\)/);
  assert.match(b.brief, /4 \(WAR: shield A\)/);
  assert.match(b.brief, /6 \(WAR: shield A\)/, 'the variants wrap around');
  assert.match(b.brief, /colours: COURT: gold; WAR: iron\./);
  assert.equal(b.style_pack, BADGE_PACK);
  subjects.delete('t__c2');
  assert.throws(() => focusBadgeBriefs([s], subjects, 't', fx), /no subject for t__c2/);
  assert.throws(() => focusBadgeBriefs([], subjects, 'e', fx), /no material for the people kuthar/);
});

test('the pack carries the look, the four-column grid the sheet list gives, and every ban', () => {
  const p = badgePack(fx);
  assert.match(p, /name = "zin_focus_badges"/);
  assert.match(p, /look = "painted"/);
  // Rows follow each sheet's list (f6285a65a: a sheet with empty places names each row's count), so the pack fixes the columns only.
  assert.match(p, /exact grid of 4 columns that the sheet's list gives, row by row/);
  for (const b of fx.bans) assert.ok(p.includes(JSON.stringify(b)), b);
});

test('an accepted round sheet stays in the cell map until all its keys are on accepted badge sheets', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'zin-cells-')), file = path.join(dir, 'cells.json');
  const round = { sheet: 'focus-t-01', tree: 't', method: 'medallion', cols: 4, rows: 1, keys: ['t__a', 't__b'], status: 'accepted' };
  const planned = { sheet: 'focus-t-02', tree: 't', method: 'medallion', cols: 4, rows: 1, keys: ['t__c'], status: 'planned' };
  writeFileSync(file, JSON.stringify({ sheets: [round, planned] }));
  const badge = { sheet: 'focus-t-b01', tree: 't', method: 'badge', cols: 4, rows: 1, keys: ['t__a', 't__b', 't__c'], frames: ['war', 'war', 'war'], status: 'planned' };
  let cells = writeCellMap([badge], file);
  assert.deepEqual(cells.sheets.map(s => s.sheet), ['focus-t-01', 'focus-t-b01'], 'the planned round sheet goes, the accepted one stays');
  const accepted = JSON.parse(readFileSync(file, 'utf8'));
  accepted.sheets[1].status = 'accepted';
  writeFileSync(file, JSON.stringify(accepted));
  cells = writeCellMap([badge], file);
  assert.deepEqual(cells.sheets.map(s => s.sheet), ['focus-t-b01'], 'the round sheet goes once its badges are accepted');
});

test('no family outline is round except the court\'s crowned oval cartouche (K159)', () => {
  // The lead's modern-read pass on e10c252d9 (4 December 2026): porthole rings, spiked rings and discs in wreaths came from the round
  // variants, so none is left; the court's crowned oval of gilded leaves is K159's approved cartouche and stays.
  const ROUND = /\b(ring|ringed|round|disc|wreath|circle|circular|porthole|oval|roundel|medallion)\b/i;
  const SMALL = /\b(round knobs|round brass boss|stone ring in its vault|wax seal)\b/i;
  for (const [name, f] of Object.entries(BADGES.families)) {
    assert.ok(Array.isArray(f.round), `${name} lists its round outlines`);
    assert.deepEqual(f.round, name === 'court' ? [4] : [], `${name}: only the court's crowned oval may be round`);
    f.variants.forEach((v, i) => {
      if (name === 'court' && i === 4) return;
      assert.ok(!ROUND.test(v.replace(SMALL, '')), `${name} variant ${i} reads as a round outline: ${v}`);
    });
  }
});

test('a held-back cell keeps its present icon and is planned again after the accepted sheets', () => {
  const [s] = planFocusSheets([tree], new Map(), fx);
  const accepted = { ...s, status: 'accepted', exclude: ['t__c2'] };
  const plan = planFocusSheets([tree], new Map(), fx, [accepted]);
  assert.equal(plan[0], accepted, 'the accepted sheet stays as it is');
  assert.deepEqual(plan.slice(1).map(p => [p.sheet, p.keys, p.status]), [['focus-t-b02', ['t__c2'], 'planned']]);
  assert.deepEqual(shippedKeys(accepted), ['t__court_head', 't__c1', 't__war_head', 't__w1', 't__w2']);
  assert.deepEqual([...badgedKeys([accepted])].sort(), ['t__c1', 't__court_head', 't__w1', 't__w2', 't__war_head']);
  // a round sheet that holds the held-back key stays in the cell map
  const dir = mkdtempSync(path.join(tmpdir(), 'zin-cells-')), file = path.join(dir, 'cells.json');
  const round = { sheet: 'focus-t-01', tree: 't', method: 'medallion', cols: 4, rows: 1, keys: ['t__c1', 't__c2'], status: 'accepted' };
  writeFileSync(file, JSON.stringify({ sheets: [round, accepted] }));
  const cells = writeCellMap(plan, file);
  assert.deepEqual(cells.sheets.map(x => x.sheet), ['focus-t-01', 'focus-t-b01', 'focus-t-b02']);
});

test('every shipped picture of an accepted sheet is the icon its focus names in the compiled focus files, with its sprite and texture', async () => {
  // The focus compiler once passed the tree object where the art keys want the tree id, and no accepted picture reached the game files.
  const { Staged } = await import('./lib/core.mjs');
  const { buildFocusTrees } = await import('./modules/focus_compiler.mjs');
  const staged = new Staged();
  await buildFocusTrees(staged, { warn: () => {} });
  const icons = new Map();   // sprite name -> the focus files that name it
  for (const k of [...staged.files.keys()].filter(f => f.startsWith('common/national_focus/'))) {
    for (const m of staged.files.get(k).toString().matchAll(/icon = (GFX_focus_zin_\S+)/g)) icons.set(m[1], [...(icons.get(m[1]) ?? []), k]);
  }
  const gfx = staged.files.get('interface/zin_focus_art.gfx')?.toString() ?? '';
  const cells = JSON.parse(readFileSync(new URL('./data/focus_art_cells.json', import.meta.url), 'utf8'));
  const trees = new Map(readFocusTrees().map(t => [t.id, new Map(t.focuses.map(f => [f.key, f]))]));
  const design = id => JSON.parse(readFileSync(new URL(`../../docs/design/focus/${id}.json`, import.meta.url), 'utf8'));
  const twoFace = new Map([...trees.keys()].map(id => [id, new Set(design(id).focuses.filter(f => typeof f.icon === 'object').map(f => f.key))]));
  let checked = 0;
  for (const s of cells.sheets.filter(x => x.method === 'badge' && x.status === 'accepted')) {
    for (const key of shippedKeys(s)) {
      if (key.startsWith('general_')) continue;
      const [tree, focus] = key.split('__');
      if (!trees.get(tree)?.has(focus) || twoFace.get(tree).has(focus)) continue;   // a removed focus, or a two-face icon, keeps its own icon
      // a pending focus (it waits on a place or realm of the roster) is left out of the compiled game, and its badge with it
      if (!staged.files.get(`common/national_focus/zin_${tree}.txt`)?.toString().includes(`id = zin_${tree}_${focus}\n`)) continue;
      const sprite = `GFX_focus_zin_${key}`;
      assert.ok(icons.get(sprite)?.includes(`common/national_focus/zin_${tree}.txt`), `${key}: the accepted badge is not the icon of zin_${tree}_${focus}`);
      assert.match(gfx, new RegExp(`name = "${sprite}"\\s*texturefile = "gfx/interface/goals/zin/focus/${key}\\.dds"`), `${key}: no sprite`);
      assert.ok(staged.files.has(`gfx/interface/goals/zin/focus/${key}.dds`), `${key}: no texture`);
      checked++;
    }
  }
  assert.ok(checked >= 100, `only ${checked} accepted badges checked`);
});

test('a plate that a kind tree names is defined with its shine once the build writes the focus art after the kind trees', async () => {
  // The kind trees (lane W4c) compile after buildFocusTrees; while it wrote the sprite files itself, the 250 accepted badges of
  // shared_chorwyn, dunorar, esiroth, kaar, lumwen and rundhrem were named by their focuses and defined by no gfx (asset gate, 28 Nov).
  const { Staged } = await import('./lib/core.mjs');
  const { buildFocusTrees } = await import('./modules/focus_compiler.mjs');
  const { buildFocusKindsC } = await import('./modules/focus_kinds_c.mjs');
  const { buildFocusArt } = await import('./modules/focus_art.mjs');
  const staged = new Staged();
  await buildFocusTrees(staged, { warn: () => {}, deferArt: true });
  assert.equal(staged.files.has('interface/zin_focus_art.gfx'), false, 'deferArt leaves the sprite files to the caller');
  await buildFocusKindsC(staged, { warn: () => {} });
  await buildFocusArt(staged, { warn: () => {} });
  const gfx = staged.files.get('interface/zin_focus_art.gfx')?.toString() ?? '';
  const shine = staged.files.get('interface/zin_focus_art_shine.gfx')?.toString() ?? '';
  const defined = new Set([...gfx.matchAll(/name = "(GFX_focus_zin_\S+?)"/g)].map(m => m[1]));
  const shines = new Set([...shine.matchAll(/name = "(GFX_focus_zin_\S+?)_shine"/g)].map(m => m[1]));
  const kinds = new Set(['chorwyn', 'dunorar', 'esiroth', 'kaar', 'lumwen', 'rundhrem']);
  let named = 0;
  for (const k of [...staged.files.keys()].filter(f => f.startsWith('common/national_focus/'))) {
    for (const m of staged.files.get(k).toString().matchAll(/icon = (GFX_focus_zin_shared_([a-z]+)__\S+)/g)) {
      if (!kinds.has(m[2])) continue;
      assert.ok(defined.has(m[1]), `${m[1]} (${k}): no sprite`);
      assert.ok(shines.has(m[1]), `${m[1]} (${k}): no shine sprite`);
      named++;
    }
  }
  assert.ok(named >= 240, `only ${named} kind-tree plates named`);
});

test('every tree has its branch families, and Aenor\'s planned sheets brief within the tool\'s limit', () => {
  const trees = readFocusTrees();
  for (const t of trees) assert.ok(BADGES.trees[t.id], `${t.id} has branch families`);
  const sheets = planFocusSheets(trees).filter(s => s.tree === 'aenor');
  assert.ok(sheets.length >= 10);
  const subjects = new Map(JSON.parse(readFileSync(new URL('./data/focus_art_subjects.json', import.meta.url), 'utf8')).subjects.map(x => [x.key, x.subject]));
  for (const b of focusBadgeBriefs(sheets, subjects, 'aenor')) assert.ok(b.brief.length <= 4000, `${b.sheet}: ${b.brief.length}`);
});

test('answers 169, 174 and 179: the planned sheets are in production; the cell map carries the note and every tree is open', () => {
  const cells = JSON.parse(readFileSync(new URL('./data/focus_art_cells.json', import.meta.url), 'utf8'));
  assert.equal(cells.planned, PLANNED_NOTE);
  assert.match(PLANNED_NOTE, /in production on the owner's word/);
  assert.equal(PLANNED_OPEN, null);
  // The note survives a rewrite of the cell map, and a planned sheet is still in it.
  const dir = mkdtempSync(path.join(tmpdir(), 'zin-cells-')), file = path.join(dir, 'cells.json');
  const planned = { sheet: 'focus-t-b01', tree: 't', method: 'badge', cols: 4, rows: 1, keys: ['t__a'], frames: ['war'], status: 'planned' };
  const out = writeCellMap([planned], file);
  assert.equal(out.planned, PLANNED_NOTE);
  assert.equal(JSON.parse(readFileSync(file, 'utf8')).planned, PLANNED_NOTE);
  assert.deepEqual(out.sheets.map(s => [s.sheet, s.status]), [['focus-t-b01', 'planned']]);
  // A production sheet is planned until the assets lead accepts it on the pieces route (lib/accepted_pieces.mjs).
  assert(cells.sheets.filter(s => s.status === 'planned' || s.route === 'pieces').length > 400, 'the production sheets of the other realms are kept');
});
