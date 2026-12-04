// Tests of the promotion of the roster additions (tools/migrations/promote_additions.mjs): the plan moves rows whole, merges their flag
// cells, drops the `unused` notes of cultures that gain a realm and leaves the rest alone; running it again finds nothing.
//   node --test tools/migrations/promote_additions.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { plan, dropUnusedNotes, rewritePlanDoc, moveCourts, renderCourts } from './promote_additions.mjs';

const data = f => readFileSync(new URL(`../content/data/${f}`, import.meta.url), 'utf8');
const roster = JSON.parse(data('world/roster.json')), cells = JSON.parse(data('realm-flags-cells.json'));
const additionCells = JSON.parse(data('additions-flags-cells.json')), gameText = data('cultures_game.json');
const rows = roster.additions ?? [];

// A tiny hand-laid-out culture file in the layout of cultures_game.json.
const SAMPLE = `{
  "cultures": {
    "a": {
      "id": 1,
      "unit_group": "x",
      "unused": "Held only by roster additions that are not built yet (Foo); the note goes when the first of them moves to the realms."
    },
    "b": {
      "id": 2,
      "unit_group": "y",
      "unused": "Held only by roster additions that are not built yet (Bar); the note goes when the first of them moves to the realms."
    },
    "c": {
      "id": 3,
      "unit_group": "z"
    }
  }
}
`;

test('the unused note is cut with its comma, only for the named cultures, and the file stays valid JSON', () => {
  const { text, dropped } = dropUnusedNotes(SAMPLE, ['a', 'c', 'missing']);
  assert.deepEqual(dropped, ['a']);
  const j = JSON.parse(text);
  assert.equal(j.cultures.a.unused, undefined);
  assert.equal(j.cultures.a.unit_group, 'x');
  assert.ok(j.cultures.b.unused);
  assert.equal(dropUnusedNotes(text, ['a']).dropped.length, 0, 'a second cut finds nothing');
});

test('promoting every row moves them whole, in order, and merges one flag cell each', () => {
  if (!rows.length) return; // after the move there is nothing left to plan
  const p = plan({ roster, cells, additionCells, gameText });
  assert.equal(p.next.additions.length, 0);
  assert.equal(p.next.realms.length, roster.realms.length + rows.length);
  assert.deepEqual(p.next.realms.slice(roster.realms.length), rows, 'every field of every row is kept');
  assert.deepEqual(p.next.realms.slice(0, roster.realms.length), roster.realms);
  assert.equal(new Set(p.next.realms.map(r => r.tag)).size, p.next.realms.length, 'no tag twice');
  assert.deepEqual(p.noCell, [], 'every row has a flag cell');
  assert.equal(p.cells.length, cells.length + rows.length);
  assert.ok(p.cells.slice(cells.length).every(c => c.sheet.startsWith('additions/')));
  assert.match(p.next.additionsNote, /additions` is empty/u);
});

test('every culture the moved rows hold loses its unused note, and no other culture does', () => {
  if (!rows.length) return;
  const p = plan({ roster, cells, additionCells, gameText });
  const before = JSON.parse(gameText).cultures, after = JSON.parse(p.gameText).cultures;
  const held = new Set(p.next.realms.flatMap(r => [r.culture, r.cultureSecondary]).filter(Boolean));
  for (const k of Object.keys(before)) {
    assert.equal(Boolean(after[k].unused), Boolean(before[k].unused) && !held.has(k), k);
    const { unused: _a, ...rest } = after[k], { unused: _b, ...was } = before[k];
    assert.deepEqual(rest, was, `${k} keeps every other field`);
  }
});

test('--tags moves only the named rows and reports the ones that are not additions', () => {
  if (rows.length < 2) return;
  const [a, b] = rows;
  const p = plan({ roster, cells, additionCells, gameText, tags: [a.tag, 'ZZZ'] });
  assert.deepEqual(p.moving.map(r => r.tag), [a.tag]);
  assert.deepEqual(p.missing, ['ZZZ']);
  assert.equal(p.next.additions.length, rows.length - 1);
  assert.ok(p.next.additions.some(r => r.tag === b.tag));
  assert.match(p.next.additionsNote, new RegExp(`^${rows.length - 1} realms`, 'u'));
});

test('a second run on its own result moves nothing and changes nothing', () => {
  const p = plan({ roster, cells, additionCells, gameText });
  const again = plan({ roster: p.next, cells: p.cells, additionCells, gameText: p.gameText });
  assert.equal(again.moving.length, 0);
  assert.deepEqual(again.next.realms, p.next.realms);
  assert.equal(again.gameText, p.gameText);
  assert.deepEqual(again.cells, p.cells);
});

test('a row that is already a realm is refused', () => {
  const r = rows[0] ?? roster.realms[0];
  assert.throws(() => plan({ roster: { ...roster, realms: [...roster.realms, r], additions: [r] }, cells, additionCells, gameText }), /already a realm/u);
});

test('the plan document turns its opening and counts true', () => {
  const md = '# T\n\nWritten by `tools/migrations/roster_additions.mjs`. The rows are in x under `additions`, not `realms`: old.\n\nCounts: 122 old.\n\nEvery row above needs all of these before it moves to `realms`; the lead schedules them.\n';
  const done = rewritePlanDoc(md, { moved: 139, remaining: 0, realmCount: 294 });
  assert.match(done, /All 139 rows have moved/u);
  assert.match(done, /the roster has 294 realms/u);
  assert.match(done, /needed all of these before it moved/u);
  const part = rewritePlanDoc(md, { moved: 10, remaining: 129, realmCount: 165 });
  assert.match(part, /129 of the 139 rows are still/u);
  assert.match(part, /the lead schedules them/u);
});

test('a moved row keeps its capital mark, weight, source and overlord as written, with no site added', () => {
  for (const r of rows) {
    const moved = plan({ roster, cells, additionCells, gameText }).next.realms.find(x => x.key === r.key);
    for (const f of ['capital', 'weight', 'source', 'overlord']) assert.deepEqual(moved[f], r[f], `${r.key}.${f}`);
    assert.equal(moved.capital?.siteId, undefined, `${r.key} has no siteId`);
  }
});

test('courts follow their rows into the region file in roster order; a row without a court gets none', () => {
  const row = (key, region) => ({ key, region });
  const moving = [row('a', 'r1'), row('b', 'r1'), row('c', 'r2'), row('d', 'r2')];
  const pending = { r1: [{ key: 'b' }, { key: 'a' }], r2: [{ key: 'c' }, { key: 'z' }] };
  const target = { r1: [{ key: 'old' }], r2: [] };
  const m = moveCourts(moving, pending, target);
  assert.deepEqual(m.target.r1.map(c => c.key), ['old', 'a', 'b']);
  assert.deepEqual(m.target.r2.map(c => c.key), ['c']);
  assert.deepEqual(m.pending, { r1: [], r2: [{ key: 'z' }] });
  assert.deepEqual(m.moved, ['a', 'b', 'c']);
  assert.deepEqual(m.missing, ['d']);
  assert.deepEqual(target.r1.map(c => c.key), ['old'], 'the inputs are not changed');
  assert.throws(() => moveCourts([row('old', 'r1')], { r1: [{ key: 'old' }] }, target), /already has a court/u);
});

test('a court file keeps its indent and its line ends when courts are appended', () => {
  const list = [{ key: 'a', ruler: { id: 'x' } }], dump = (v, i, eol = '\n') => `${JSON.stringify(v, null, i)}\n`.replace(/\n/g, eol);
  assert.equal(renderCourts(list), dump(list, 2), 'a new file: two spaces, LF');
  assert.equal(renderCourts(list, dump([{ key: 'old' }], 2, '\r\n')), dump(list, 2, '\r\n'));
  assert.equal(renderCourts(list, dump([{ key: 'old' }], 1)), dump(list, 1));
});
