// The court data's fixed portrait sources (`portraitSource`) become named portraits once their pictures are installed
// (modules/portraits.mjs mergeSourcePortraits).
import test from 'node:test';
import assert from 'node:assert/strict';
import { mergeSourcePortraits, assignPortraits, tablePortraits, loadPortraitPools } from './modules/portraits.mjs';

const plan = () => ({
  named: [{ id: 'OLD_zin_ruler', name: 'Old', sprite: 'GFX_zin_portrait_ruler_old', file: 'gfx/leaders/zin/additions/ruler_old.dds', source: 'art/source/a.png' }],
  emblems: [{ id: 'e1', sprite: 'GFX_zin_portrait_add_e1', file: 'x.dds', source: 'art/source/e.png', characters: ['zin_x_reeve', 'zin_x_other'] }],
  pools: [{ key: 'men_x_male', size: 2, members: [{ n: 1, sprite: 'GFX_p1', file: 'p1.dds', source: 'art/source/s.png', cell: 0 }, { n: 2, sprite: 'GFX_p2', file: 'p2.dds', source: 'art/source/s.png', cell: 1 }],
    characters: [{ id: 'XYZ_zin_ruler', tag: 'XYZ' }, { id: 'zin_x_marshal', tag: 'XYZ' }] }],
});
const courts = [
  { tag: 'XYZ', ruler: { id: 'XYZ_zin_ruler', name: 'King X', portraitSource: 'art/source/portraits/v5/roster_v2/ruler_xyz.png' },
    heir: { id: 'zin_x_heir', name: 'Heir X', portraitSource: 'art/source/portraits/v5/aenor_fall/heir_x.png' },
    advisors: [{ id: 'zin_x_reeve', name: 'Reeve', portraitSource: 'art/source/portraits/v5/aenor_fall/zin_x_reeve.png' }],
    commanders: [{ id: 'zin_x_marshal', name: 'Marshal', portraitSource: 'art/source/portraits/v5/aenor_fall/zin_x_marshal.png' }],
    figures: [{ id: 'zin_x_other', name: 'Other' }] },
  { tag: 'OLD', ruler: { id: 'OLD_zin_ruler', name: 'Old', portraitSource: 'art/source/portraits/v5/roster_v2/ruler_old.png' } },
];

test('an installed portrait source becomes a named portrait: rulers by tag, the rest by id', () => {
  const out = mergeSourcePortraits(plan(), courts, () => true);
  const byId = new Map(out.named.map(n => [n.id, n]));
  assert.equal(byId.get('XYZ_zin_ruler').sprite, 'GFX_zin_portrait_ruler_xyz');
  assert.equal(byId.get('XYZ_zin_ruler').file, 'gfx/leaders/zin/additions/ruler_xyz.dds');
  assert.equal(byId.get('zin_x_heir').sprite, 'GFX_zin_portrait_zin_x_heir');
  assert.equal(byId.get('zin_x_reeve').source, 'art/source/portraits/v5/aenor_fall/zin_x_reeve.png');
  // a person who owes his own picture takes it over the picture the table names for the same id (another person's face)
  assert.equal(byId.get('OLD_zin_ruler').source, 'art/source/portraits/v5/roster_v2/ruler_old.png');
  assert.equal(out.named.filter(n => n.id === 'OLD_zin_ruler').length, 1);
});

test("until his own picture is installed, he wears no other person's named picture (the pending portrait of his people)", () => {
  const out = mergeSourcePortraits(plan(), courts, src => !src.endsWith('ruler_old.png'));
  assert.equal(out.named.some(n => n.id === 'OLD_zin_ruler'), false);
  assert.equal(assignPortraits(out).has('OLD_zin_ruler'), false);
});

test("the owner's own design for a character stays on its id whatever the court names", () => {
  const p = plan(); p.named[0].owner = 'owner-approved-design (K43)';
  for (const installed of [() => true, () => false]) {
    const out = mergeSourcePortraits(p, courts, installed);
    assert.equal(out.named.find(n => n.id === 'OLD_zin_ruler').source, 'art/source/a.png');
  }
});

test('an emblem keeps only wearers a court still holds, and an emblem nobody wears leaves the plan', () => {
  const p = plan(); p.emblems.push({ id: 'e2', sprite: 'GFX_zin_portrait_add_e2', file: 'y.dds', source: 'art/source/f.png', characters: ['zin_gone_a', 'zin_gone_b'] });
  p.emblems[0].characters.push('zin_gone_c');
  const out = mergeSourcePortraits(p, courts, () => false);
  assert.deepEqual(out.emblems.map(e => [e.id, e.characters]), [['e1', ['zin_x_reeve', 'zin_x_other']]]);
});

test('a named wearer leaves its pool and emblem lists, so the assignment gives it its own picture', () => {
  const out = mergeSourcePortraits(plan(), courts, () => true);
  assert.deepEqual(out.pools[0].characters, []);
  assert.deepEqual(out.emblems[0].characters, ['zin_x_other']);
  const assigned = assignPortraits(out);
  assert.equal(assigned.get('zin_x_marshal'), 'GFX_zin_portrait_zin_x_marshal');
  assert.equal(assigned.get('zin_x_reeve'), 'GFX_zin_portrait_zin_x_reeve');
  assert.ok(tablePortraits(out).has('GFX_zin_portrait_ruler_xyz'));
});

test('a source not yet installed adds nothing', () => {
  const before = plan(), out = mergeSourcePortraits(before, courts, () => false);
  assert.deepEqual(out.named, []);
  assert.deepEqual(out.pools, before.pools);
  assert.deepEqual(out.emblems, before.emblems);
});

test('the tree\'s plan loads with the court sources merged, and no sprite is named twice', () => {
  const p = loadPortraitPools();
  const sprites = p.named.map(n => n.sprite);
  assert.equal(new Set(sprites).size, sprites.length);
  assert.equal(new Set(p.named.map(n => n.id)).size, p.named.length);
});
