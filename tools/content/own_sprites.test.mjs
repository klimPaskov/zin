// Own sprites (modules/own_sprites.mjs): every decision name, decision category and commander trait has a sprite of its own, declared once,
// and keeps the texture its entry showed before. The fixtures are small staged trees; the last test reads the committed name list
// (docs/plans/assets_bulk/sprite_map.json) that the assets lead installs by.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  mask, childBlocks, directScalar, declarations, localisedNames, planOwnSprites, applyOwnSprites, gfxText, manifestOf,
  GFX_FILE, MANIFEST_FILE, MAP_FILE, DECISION_PREFIX, CATEGORY_PREFIX, TRAIT_PREFIX, TRAIT_FALLBACK, MODIFIER_PREFIX, BOP_PREFIX,
} from './modules/own_sprites.mjs';
import { Staged } from './lib/core.mjs';

const buf = s => Buffer.from(s, 'utf8');
const spr = (name, texture, extra = '') => `\tspriteType = {\n\t\tname = "${name}"\n\t\ttexturefile = "${texture}"${extra}\n\t}\n`;

// A fake base game: one trait sprite (with lazy load) and the unknown-trait fallback.
function fakeGame() {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'own-sprites-game-'));
  mkdirSync(path.join(dir, 'interface'), { recursive: true });
  writeFileSync(path.join(dir, 'interface', 'traits.gfx'), `spriteTypes = {\n${spr('GFX_trait_old_guard', 'gfx/interface/traits/trait_old_guard.dds', '\n\t\tlegacy_lazy_load = no')}${spr(TRAIT_FALLBACK, 'gfx/interface/traits/trait_unknown.dds')}${spr('GFX_modifiers_vanilla_one', 'gfx/interface/occupation/vanilla_one.dds')}}\n`);
  return dir;
}

function fixture() {
  const files = new Map();
  files.set('common/decisions/zin_a.txt', buf(`# header with a "quote and { brace
zin_cat_a = {
	zin_d_alone = {
		icon = GFX_decision_zin_alone
		cost = 1
	}
	zin_d_two = {
		icon = GFX_decision_zin_pair
	}
	zin_d_two_cheap = {
		icon = zin_pair_cheap
	}
	zin_d_idea = {
		icon = GFX_idea_zin_thing
		available = { icon = nope }
	}
	zin_d_other = {
		icon = GFX_decision_zin_pair
	}
	zin_d_wide = {
		icon = GFX_decision_zin_used_twice
	}
	zin_d_wider = {
		icon = GFX_decision_zin_used_twice
	}
}
`));
  files.set('common/decisions/categories/zin_a.txt', buf(`zin_cat_a = {
	icon = zin_cat_a
	picture = GFX_decision_cat_picture_zin_cat_a
}
zin_cat_b = {
	icon = GFX_idea_zin_thing
}
zin_cat_c = {
	icon = GFX_idea_zin_thing
}
`));
  files.set('common/unit_leader/zin_t.txt', buf(`leader_traits = {
	old_guard = {
		type = land
	}
	zin_t_new = {
		type = land
	}
	zin_t_declared = {
		type = land
	}
}
`));
  files.set('common/dynamic_modifiers/zin_m.txt', buf(`zin_m_own = {
	icon = GFX_modifiers_zin_m_own
	stability_factor = 0.1
}
zin_m_a = {
	icon = GFX_modifiers_zin_shared
}
zin_m_b = {
	icon = GFX_modifiers_zin_shared
}
zin_m_idea = {
	icon = GFX_idea_zin_thing
}
zin_m_hidden = {
	stability_factor = 0.1
}
zin_m_vanilla = {
	icon = GFX_modifiers_vanilla_one
}
`));
  files.set('common/bop/zin_bop.txt', buf(`zin_bop = {
	left_side = zin_bop_l
	right_side = zin_bop_r
	side = {
		id = zin_bop_l
		icon = GFX_idea_zin_thing
		range = {
			id = zin_bop_l_range
		}
	}
	side = {
		id = zin_bop_r
		icon = GFX_bop_zin_bop_r_side
	}
}
`));
  files.set('interface/zin_a.gfx', buf(`spriteTypes = {
${spr('GFX_decision_zin_alone', 'gfx/interface/decisions/zin/alone.dds')}${spr('GFX_decision_zin_pair', 'gfx/interface/decisions/zin/pair.dds')}${spr('GFX_decision_zin_pair_cheap', 'gfx/interface/decisions/zin/pair_cheap.dds')}${spr('GFX_decision_zin_used_twice', 'gfx/interface/decisions/zin/twice.dds')}${spr('GFX_idea_zin_thing', 'gfx/interface/ideas/zin/thing.dds')}${spr('GFX_decision_category_zin_cat_a', 'gfx/interface/decisions/zin/cat_a.dds')}${spr('GFX_trait_zin_t_declared', 'gfx/interface/traits/zin/declared.dds')}${spr('GFX_modifiers_zin_m_own', 'gfx/interface/modifiers/m_own.dds')}${spr('GFX_modifiers_zin_shared', 'gfx/interface/modifiers/shared.dds')}${spr('GFX_bop_zin_bop_r_side', 'gfx/interface/bop/r.dds')}}
`));
  files.set('localisation/english/zin_a_l_english.yml', buf(`﻿l_english:
 zin_d_alone:0 "Stand Alone"
 zin_d_two:0 "Pair Up"
 zin_d_two_cheap:0 "Pair up"
 zin_d_idea:0 "Use the Idea"
 zin_d_other:0 "Another Pair"
 zin_d_wide:0 "Wide"
 zin_d_wider:0 "Wider"
`));
  return files;
}

test('the scanner finds blocks and direct scalars, ignoring comments, strings and nested keys', () => {
  const src = fixture().get('common/decisions/zin_a.txt').toString('utf8'), m = mask(src);
  assert.equal(m.length, src.length);
  const cats = childBlocks(m);
  assert.deepEqual(cats.map(c => c.id), ['zin_cat_a']);
  const ds = childBlocks(m, cats[0].open + 1, cats[0].close);
  assert.deepEqual(ds.map(d => d.id), ['zin_d_alone', 'zin_d_two', 'zin_d_two_cheap', 'zin_d_idea', 'zin_d_other', 'zin_d_wide', 'zin_d_wider']);
  const idea = ds.find(d => d.id === 'zin_d_idea');
  assert.equal(directScalar(m, idea.open, idea.close, 'icon', src).value, 'GFX_idea_zin_thing', 'the icon inside available is not the decision icon');
  assert.equal(directScalar(m, ds[0].open, ds[0].close, 'cost', src).value, '1');
  assert.equal(directScalar(m, ds[0].open, ds[0].close, 'picture', src), null);
});

test('a sprite declaration is read as written, with its type and lazy-load flag', () => {
  const d = declarations(`spriteTypes = {\n\tspriteType = { name = "GFX_a" textureFile = "gfx/X/A.dds" legacy_lazy_load = no }\n\tframeAnimatedSpriteType = { name = "GFX_b" texturefile = "gfx/b.dds" noOfFrames = 4 }\n\t# spriteType = { name = "GFX_c" texturefile = "gfx/c.dds" }\n}`);
  assert.deepEqual(d, [{ name: 'GFX_a', type: 'spriteType', texture: 'gfx/X/A.dds', lazy: 'no' }, { name: 'GFX_b', type: 'frameAnimatedSpriteType', texture: 'gfx/b.dds', lazy: null }]);
});

test('names read through the localisation, a name with colour codes and calls is cleaned, one name is one group whatever its case', () => {
  const files = new Map([['localisation/english/x_l_english.yml', buf('﻿l_english:\n k:0 "§YSend§! the £gold [GetThing] word"\n'), ]]);
  assert.equal(localisedNames(files)('k'), 'Send the word');
  assert.equal(localisedNames(files)('missing'), null);
});

test('every entry gets a sprite of its own: decision names, categories, commander traits, state modifiers and balance-of-power sides, none shared, each declared once', () => {
  const game = fakeGame(), plan = planOwnSprites(fixture(), { rows: [], game });
  const all = [...plan.decision, ...plan.decision_category_icon, ...plan.commander_trait, ...plan.state_modifier.filter(r => r.sprite), ...plan.bop_side];
  const names = all.map(r => r.sprite.toLowerCase());
  assert.equal(new Set(names).size, names.length, 'no two names, categories or traits share a sprite');
  // Every entry is served by exactly one row.
  const entries = all.flatMap(r => r.entries.map(e => `${r.sprite.startsWith(TRAIT_PREFIX) ? 't' : r.sprite.startsWith(CATEGORY_PREFIX) ? 'c' : 'd'}:${e}`));
  assert.equal(new Set(entries).size, entries.length);
  assert.equal(plan.decision.reduce((a, r) => a + r.entries.length, 0), 7);
  assert.equal(plan.decision_category_icon.length, 3);
  assert.equal(plan.commander_trait.length, 3);
  // New sprites are declared exactly once each, and only the new ones.
  const newOnes = all.filter(r => r.new).map(r => r.sprite);
  assert.deepEqual(plan.declare.map(d => d.sprite).sort(), [...newOnes].sort());
  assert.equal(new Set(plan.declare.map(d => d.sprite.toLowerCase())).size, plan.declare.length);
});

test('decisions: a sprite that is already one name\'s own stays; the same name unifies onto one new sprite; a shared or foreign sprite is replaced', () => {
  const { decision } = planOwnSprites(fixture(), { rows: [], game: fakeGame() });
  const by = id => decision.find(r => r.entries.includes(id));
  assert.deepEqual(by('zin_d_alone'), { artKey: 'zin_d_alone', name: 'Stand Alone', sprite: 'GFX_decision_zin_alone', entries: ['zin_d_alone'], texture: 'gfx/interface/decisions/zin/alone.dds', new: false });
  // "Pair Up" and "Pair up" are one name: one sprite, the first decision of the name is its key, its texture is the first one's.
  const pair = by('zin_d_two');
  assert.deepEqual(pair.entries, ['zin_d_two', 'zin_d_two_cheap']);
  assert.equal(pair.sprite, `${DECISION_PREFIX}zin_d_two`);
  assert.equal(pair.artKey, 'zin_d_two');
  assert.equal(pair.texture, 'gfx/interface/decisions/zin/pair.dds');
  assert.deepEqual(pair.was, ['GFX_decision_zin_pair', 'GFX_decision_zin_pair_cheap']);
  // GFX_decision_zin_pair is also used by "Another Pair", so it is nobody's own: that decision moves off it too.
  assert.equal(by('zin_d_other').sprite, `${DECISION_PREFIX}zin_d_other`);
  assert.equal(by('zin_d_other').texture, 'gfx/interface/decisions/zin/pair.dds');
  // A decision on an idea picture gets a decision sprite with the idea's texture.
  assert.equal(by('zin_d_idea').sprite, `${DECISION_PREFIX}zin_d_idea`);
  assert.equal(by('zin_d_idea').texture, 'gfx/interface/ideas/zin/thing.dds');
  // Two names on one sprite: both move off it.
  assert.notEqual(by('zin_d_wide').sprite, by('zin_d_wider').sprite);
  assert.equal(by('zin_d_wide').texture, by('zin_d_wider').texture);
});

test('categories: an own GFX_decision_category_ sprite stays, an idea picture becomes the category\'s own sprite', () => {
  const { decision_category_icon: cats } = planOwnSprites(fixture(), { rows: [], game: fakeGame() });
  assert.deepEqual(cats.find(r => r.artKey === 'zin_cat_a'), { artKey: 'zin_cat_a', sprite: 'GFX_decision_category_zin_cat_a', entries: ['zin_cat_a'], texture: 'gfx/interface/decisions/zin/cat_a.dds', new: false });
  for (const id of ['zin_cat_b', 'zin_cat_c']) {
    const r = cats.find(x => x.artKey === id);
    assert.equal(r.sprite, `${CATEGORY_PREFIX}${id}`);
    assert.equal(r.texture, 'gfx/interface/ideas/zin/thing.dds');
    assert.equal(r.new, true);
  }
});

test('commander traits: GFX_trait_<id> with the base game\'s texture, the unknown trait\'s where the base game has none, an own one stays', () => {
  const { commander_trait: traits } = planOwnSprites(fixture(), { rows: [], game: fakeGame() });
  const by = id => traits.find(r => r.artKey === id);
  assert.deepEqual(by('old_guard'), { artKey: 'old_guard', sprite: 'GFX_trait_old_guard', entries: ['old_guard'], texture: 'gfx/interface/traits/trait_old_guard.dds', new: true, was: ['GFX_trait_old_guard'] });
  assert.equal(by('zin_t_new').sprite, 'GFX_trait_zin_t_new');
  assert.equal(by('zin_t_new').texture, 'gfx/interface/traits/trait_unknown.dds');
  assert.match(by('zin_t_new').was[0], /the base game has no GFX_trait_zin_t_new/);
  assert.equal(by('zin_t_declared').new, false);
  assert.equal(by('zin_t_declared').texture, 'gfx/interface/traits/zin/declared.dds');
});

test('a source sprite whose picture an accepted sprite art row replaces is copied at its final texture', () => {
  const rows = [{ sprite: 'GFX_idea_zin_thing', family: 'idea_spirit', status: 'accepted' }];
  const { decision } = planOwnSprites(fixture(), { rows, game: fakeGame() });
  assert.equal(decision.find(r => r.entries.includes('zin_d_idea')).texture, 'gfx/interface/zin/art/idea_spirit/idea_zin_thing.dds');
});

test('the build step rewrites the icon lines, declares the new sprites once, stages the manifest, and keeps every other byte', () => {
  const staged = new Staged();
  for (const [k, v] of fixture()) staged.files.set(k, v);
  const before = fixture().get('common/decisions/zin_a.txt').toString('utf8');
  const out = applyOwnSprites(staged, { rows: [], game: fakeGame() });
  const after = staged.files.get('common/decisions/zin_a.txt').toString('utf8');
  assert.equal(after.replace(/GFX_decision_zin_d_[a-z_]+/g, 'X').split('\n').length, before.split('\n').length);
  assert.match(after, /zin_d_alone = \{\n\t\ticon = GFX_decision_zin_alone\n/);
  assert.match(after, /zin_d_two = \{\n\t\ticon = GFX_decision_zin_d_zin_d_two\n/);
  assert.match(after, /zin_d_two_cheap = \{\n\t\ticon = GFX_decision_zin_d_zin_d_two\n/);
  assert.match(after, /available = \{ icon = nope \}/, 'an icon key inside another block is left alone');
  assert.match(staged.files.get('common/decisions/categories/zin_a.txt').toString('utf8'), /zin_cat_b = \{\n\ticon = GFX_decision_category_zin_cat_b\n/);
  const gfx = staged.files.get(GFX_FILE).toString('utf8');
  for (const d of out.plan.declare) assert.equal(gfx.split(`name = "${d.sprite}"`).length - 1, 1, `${d.sprite} is declared once`);
  assert.match(gfx, /name = "GFX_trait_old_guard"\n\t\ttexturefile = "gfx\/interface\/traits\/trait_old_guard.dds"\n\t\tlegacy_lazy_load = no/);
  assert.equal(JSON.parse(staged.files.get(MANIFEST_FILE).toString('utf8')).counts.commander_trait.new, 2);
  // Every icon line the step wrote names a declared sprite, in the staged gfx or already.
  const declared = new Set([...staged.files].filter(([k]) => /^interface\/.*\.gfx$/.test(k)).flatMap(([, v]) => declarations(v.toString('utf8')).map(d => d.name.toLowerCase())));
  for (const r of [...out.plan.decision, ...out.plan.decision_category_icon]) assert.ok(declared.has(r.sprite.toLowerCase()), r.sprite);
  assert.throws(() => applyOwnSprites(staged, { rows: [], game: fakeGame() }), /declared nowhere/, 'a second pass over the same tree is refused, never a second declaration');
});

test('the step fails closed: a decision without a scalar icon, a doubled id, or a source sprite nobody declares', () => {
  const noIcon = fixture();
  noIcon.set('common/decisions/zin_b.txt', buf('zin_cat_b = {\n\tzin_d_bare = {\n\t\tcost = 1\n\t}\n}\n'));
  assert.throws(() => planOwnSprites(noIcon, { rows: [], game: fakeGame() }), /zin_d_bare .* has no icon line/);
  const twice = fixture();
  twice.set('common/decisions/zin_b.txt', buf('zin_cat_b = {\n\tzin_d_alone = {\n\t\ticon = GFX_decision_zin_alone\n\t}\n}\n'));
  assert.throws(() => planOwnSprites(twice, { rows: [], game: fakeGame() }), /zin_d_alone is defined twice/);
  const lost = fixture();
  lost.set('common/decisions/zin_b.txt', buf('zin_cat_b = {\n\tzin_d_lost = {\n\t\ticon = GFX_decision_zin_nowhere\n\t}\n}\n'));
  assert.throws(() => planOwnSprites(lost, { rows: [], game: fakeGame() }), /GFX_decision_zin_nowhere .* declared nowhere/);
  const clash = fixture();
  clash.set('interface/zin_b.gfx', buf(`spriteTypes = {\n${spr('GFX_decision_category_zin_cat_b', 'gfx/x.dds')}${spr('GFX_decision_category_zin_cat_c', 'gfx/y.dds')}}\n`));
  assert.throws(() => planOwnSprites(clash, { rows: [], game: fakeGame() }), /declared already/);
});

test('state modifiers: an own sprite stays, a shared, idea or base-game sprite becomes GFX_modifiers_<id>, a modifier with no icon line stays hidden', () => {
  const { state_modifier: mods } = planOwnSprites(fixture(), { rows: [], game: fakeGame() });
  const by = id => mods.find(r => r.artKey === id);
  assert.equal(mods.length, 6);
  assert.deepEqual(by('zin_m_own'), { artKey: 'zin_m_own', sprite: 'GFX_modifiers_zin_m_own', entries: ['zin_m_own'], texture: 'gfx/interface/modifiers/m_own.dds', new: false });
  for (const id of ['zin_m_a', 'zin_m_b']) { assert.equal(by(id).sprite, `${MODIFIER_PREFIX}${id}`); assert.equal(by(id).texture, 'gfx/interface/modifiers/shared.dds'); assert.deepEqual(by(id).was, ['GFX_modifiers_zin_shared']); }
  assert.equal(by('zin_m_idea').sprite, 'GFX_modifiers_zin_m_idea');
  assert.equal(by('zin_m_idea').texture, 'gfx/interface/ideas/zin/thing.dds');
  assert.equal(by('zin_m_vanilla').texture, 'gfx/interface/occupation/vanilla_one.dds', 'a base-game sprite is copied with its base-game texture');
  assert.deepEqual(by('zin_m_hidden'), { artKey: 'zin_m_hidden', sprite: null, entries: ['zin_m_hidden'], texture: null, new: false, hidden: true });
});

test('balance-of-power sides: an idea picture becomes GFX_bop_<id>_side, an own GFX_bop_ sprite stays', () => {
  const { bop_side: sides } = planOwnSprites(fixture(), { rows: [], game: fakeGame() });
  assert.deepEqual(sides.map(r => [r.artKey, r.sprite, r.new]), [['zin_bop_l', `${BOP_PREFIX}zin_bop_l_side`, true], ['zin_bop_r', 'GFX_bop_zin_bop_r_side', false]]);
  assert.equal(sides[0].texture, 'gfx/interface/ideas/zin/thing.dds');
});

test('the step rewrites modifier and side icon lines, never the icon of a hidden modifier, and still declares each sprite once', () => {
  const staged = new Staged();
  for (const [k, v] of fixture()) staged.files.set(k, v);
  const out = applyOwnSprites(staged, { rows: [], game: fakeGame() });
  const mods = staged.files.get('common/dynamic_modifiers/zin_m.txt').toString('utf8');
  assert.match(mods, /zin_m_a = \{\n\ticon = GFX_modifiers_zin_m_a\n/);
  assert.match(mods, /zin_m_own = \{\n\ticon = GFX_modifiers_zin_m_own\n/);
  assert.match(mods, /zin_m_hidden = \{\n\tstability_factor = 0.1\n\}/, 'a hidden modifier gains no icon line');
  assert.match(staged.files.get('common/bop/zin_bop.txt').toString('utf8'), /id = zin_bop_l\n\t\ticon = GFX_bop_zin_bop_l_side\n/);
  const gfx = staged.files.get(GFX_FILE).toString('utf8');
  for (const d of out.plan.declare) assert.equal(gfx.split(`name = "${d.sprite}"`).length - 1, 1, `${d.sprite} is declared once`);
  const sprites = [...out.plan.decision, ...out.plan.decision_category_icon, ...out.plan.commander_trait, ...out.plan.state_modifier, ...out.plan.bop_side].map(r => r.sprite).filter(Boolean).map(x => x.toLowerCase());
  assert.equal(new Set(sprites).size, sprites.length, 'no two entries of any family share a sprite');
  assert.equal(out.counts.state_modifier.hidden, 1);
});

test('gfxText and manifestOf are deterministic and complete', () => {
  const plan = planOwnSprites(fixture(), { rows: [], game: fakeGame() });
  assert.equal(gfxText(plan.declare), gfxText(plan.declare));
  const man = manifestOf(plan);
  assert.equal(man.counts.decision.entries, 7);
  assert.ok(man.about.includes('artKey'));
});

// The committed name list is the contract with the assets lead: it must be a valid, unshared mapping of every entry to one sprite.
test('the committed sprite map names every entry once, and no sprite twice', { skip: !existsSync(MAP_FILE) }, () => {
  const map = JSON.parse(readFileSync(MAP_FILE, 'utf8'));
  const seen = new Set(), entryKeys = new Set();
  for (const family of ['decision', 'decision_category_icon', 'commander_trait', 'state_modifier', 'bop_side']) {
    assert.ok(map[family].length > 0, family);
    for (const r of map[family]) {
      if (r.hidden) { assert.ok(r.sprite === null && r.texture === null && r.entries.length === 1, `${r.artKey}: a hidden modifier has no sprite`); continue; }
      assert.match(r.sprite, /^GFX_/);
      assert.ok(!seen.has(r.sprite.toLowerCase()), `${r.sprite} is named twice`);
      seen.add(r.sprite.toLowerCase());
      assert.ok(r.entries.length && r.artKey && r.texture, r.sprite);
      assert.ok(r.entries.includes(r.artKey) || family === 'decision', `${r.sprite}: art key is one of its entries`);
      for (const e of r.entries) { assert.ok(!entryKeys.has(`${family}:${e}`), `${family}:${e} is served twice`); entryKeys.add(`${family}:${e}`); }
      if (r.new) assert.ok(r.sprite.startsWith({ decision: DECISION_PREFIX, decision_category_icon: CATEGORY_PREFIX, commander_trait: TRAIT_PREFIX, state_modifier: MODIFIER_PREFIX, bop_side: BOP_PREFIX }[family]), r.sprite);
    }
  }
  assert.deepEqual(map.counts, manifestOf({ decision: map.decision, decision_category_icon: map.decision_category_icon, commander_trait: map.commander_trait, state_modifier: map.state_modifier, bop_side: map.bop_side }).counts);
});
