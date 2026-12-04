// Idea art (owner answer 182): new sheets are free-standing subjects on a magenta key, never tiles; shipped square sheets keep
// their square cut until their free redraw is accepted; every shipped square sheet has a planned free redraw.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { planIdeaSheets, ideaSheetJobs, CELLS_FILE, SUBJECTS_FILE } from './modules/idea_art.mjs';
import { hits, items } from './assets_bulk/shipped_lint.mjs';

const cells = JSON.parse(readFileSync(CELLS_FILE, 'utf8'));
const subjects = new Map(JSON.parse(readFileSync(SUBJECTS_FILE, 'utf8')).subjects.map(x => [x.key, x.subject]));

test('the planner plans every new idea sheet in the free form', () => {
  const sheets = planIdeaSheets([{ id: 'zin_aenor_x' }, { id: 'zin_culture_y' }], ['aenor']);
  assert.ok(sheets.every(s => s.method === 'free'));
});

test('a free sheet asks for loose subjects on magenta and never for a plate or tile', () => {
  const sheet = { sheet: 't', method: 'free', cols: 4, rows: 1, keys: ['a', 'b', 'c'] };
  const [job] = ideaSheetJobs([sheet], new Map([['a', 'a bell'], ['b', 'a bow'], ['c', 'a horn']]), 'x');
  assert.match(job.prompt, /#FF00FF/);
  assert.match(job.prompt, /no square tile, no plate, no frame, no box/);
  assert.doesNotMatch(job.prompt, /walnut|bronze rim|square plate/);
  assert.match(job.prompt, /Exactly 3 subjects, never more, in exactly 4 columns: the top row holds only three subjects at its left and its last place stays empty magenta/);
});

test('only accepted sheets are square, and each has a planned free redraw', () => {
  for (const s of cells.sheets.filter(x => x.method === 'square')) {
    assert.equal(s.status, 'accepted', `${s.sheet} is square but not shipped`);
    const r = cells.sheets.find(x => x.sheet === `${s.sheet}-free`);
    // The redraw takes the square's keys, less any idea the content has since retired.
    assert.ok(r && r.method === 'free' && r.keys.length && r.keys.every(k => s.keys.includes(k)), `${s.sheet} has no free redraw`);
  }
});

test('no idea subject asks for a firearm or an optic', () => {
  for (const [k, t] of subjects) assert.deepEqual(hits(t), [], k);
});

test('the shipped lint reads requests, not prohibitions, and splits numbered items', () => {
  assert.deepEqual(hits('No firearms, no spyglass or telescope.'), []);
  assert.equal(hits('a brass spyglass on a chart')[0].word, 'spyglass');
  assert.deepEqual(items('Sheet: 1) a bell; 2) a matchlock musket; 3) a horn').map(i => i.n), [1, 2, 3]);
});
