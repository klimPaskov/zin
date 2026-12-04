// Owner answer 232: one asset per request. The rule module, the single focus and idea briefs, and the 1 x 1 cuts of a badge and a
// free subject standing alone on a magenta canvas.
import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { assertOneAsset, singles } from './assets_bulk/one_asset.mjs';
import { focusBadgeBriefs } from './modules/focus_art.mjs';
import { ideaSheetJobs, cutIdeaSheet } from './modules/idea_art.mjs';
import { cutBadgeSheet } from './lib/badge_cut.mjs';

test('assertOneAsset refuses anything but one asset', () => {
  assert.doesNotThrow(() => assertOneAsset('a', 1));
  assert.throws(() => assertOneAsset('a', 4), /answer 232/);
  assert.throws(() => assertOneAsset('a', 0), /answer 232/);
  assert.deepEqual(singles([1, 2]), [[1], [2]]);
});

const BADGES = {
  trees: { t: { people: ['men'] } },
  materials: { men: 'plain bronze' },
  families: { ring: { name: 'ring', palette: 'bronze and blue', variants: ['a plain ring'] } },
};

test('a single focus badge brief asks for one badge and no grid', () => {
  const [br] = focusBadgeBriefs([{ sheet: 's', keys: ['k'], frames: ['ring'], cols: 1, rows: 1 }], new Map([['k', 'a ship under sail']]), 't', BADGES);
  assert.match(br.brief, /^ONE NATIONAL FOCUS BADGE/);
  assert.match(br.brief, /The badge \(ring: a plain ring\): a ship under sail\./);
  assert.doesNotMatch(br.brief, /columns|rows|left to right/);
});

test('a single idea brief asks for one subject and no grid', () => {
  const [job] = ideaSheetJobs([{ sheet: 's', keys: ['k'], cols: 1, rows: 1 }], new Map([['k', 'a bronze helm']]), 'raw');
  assert.match(job.prompt, /ONE subject alone/);
  assert.match(job.prompt, /The subject is: a bronze helm\./);
  assert.doesNotMatch(job.prompt, /columns|1\) /);
});

// A dark disc with a light rim standing alone on magenta, the shape a single drawing comes back as.
async function loneSubject() {
  const svg = '<svg width="1536" height="1024" xmlns="http://www.w3.org/2000/svg"><rect width="1536" height="1024" fill="#ff00ff"/><path d="M768 150 L1100 512 L768 874 L436 512 Z" fill="#3a2a1a" stroke="#d8b060" stroke-width="18"/></svg>';
  return sharp(Buffer.from(svg)).png().toBuffer();
}

test('a 1 x 1 badge sheet cuts its one badge', async () => {
  const { pieces } = await cutBadgeSheet(await loneSubject(), { sheet: 's', cols: 1, rows: 1, keys: ['k'] });
  assert.equal(pieces.length, 1);
  assert.equal(pieces[0].key, 'k');
});

test('a 1 x 1 free idea sheet cuts its one subject', async () => {
  const pieces = await cutIdeaSheet(await loneSubject(), { sheet: 's', method: 'free', cols: 1, rows: 1, keys: ['k'] });
  assert.equal(pieces.length, 1);
  assert.ok(pieces[0].buf.length > 0);
});
