// The badge cut (lib/badge_cut.mjs, K159): synthetic sheets with known shapes on a key colour and on transparency.
// The fixtures are test geometry, not art: discs and bars with soft edges blended into the ground as a painting's edge would be.
import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { cutBadgeSheet, keySheet, BADGE } from './lib/badge_cut.mjs';

const MAGENTA = [255, 0, 255];
// A sheet of W x H on `ground` (alpha 255) or on transparency (ground null); shapes are [kind, cx, cy, size, rgb] with a 3 px soft edge.
function sheet(W, H, shapes, ground = MAGENTA) {
  const px = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) { if (ground) { px[i * 4] = ground[0]; px[i * 4 + 1] = ground[1]; px[i * 4 + 2] = ground[2]; px[i * 4 + 3] = 255; } }
  for (const [kind, cx, cy, s, rgb, s2] of shapes) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const d = kind === 'disc' ? Math.hypot(x + 0.5 - cx, y + 0.5 - cy) - s : Math.max(Math.abs(x + 0.5 - cx) - s, Math.abs(y + 0.5 - cy) - s2);
      const a = d <= -1.5 ? 1 : d >= 1.5 ? 0 : (1.5 - d) / 3;
      if (!a) continue;
      const i = (y * W + x) * 4;
      if (ground) { for (let c = 0; c < 3; c++) px[i + c] = Math.round(a * rgb[c] + (1 - a) * px[i + c]); }
      else { const pa = px[i + 3] / 255, na = a + pa * (1 - a); for (let c = 0; c < 3; c++) px[i + c] = Math.round((a * rgb[c] + pa * (1 - a) * px[i + c]) / na); px[i + 3] = Math.round(na * 255); }
    }
  }
  return px;
}
const png = (px, W, H) => sharp(px, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
const W = 600, H = 400;   // 3 x 2 cells of 200 x 200
const GOLD = [200, 160, 60], IRON = [70, 70, 80], RED = [180, 30, 30];

test('a keyed sheet cuts one badge per cell along its own outline, with no key colour left on any edge', async () => {
  const px = sheet(W, H, [
    ['disc', 100, 100, 70, GOLD], ['disc', 100, 100, 30, RED],      // cell 1: a ring with a core
    ['bar', 300, 100, 60, IRON, 40],                                  // cell 2: a plaque
    ['disc', 500, 100, 50, RED], ['disc', 560, 40, 8, GOLD],          // cell 3: a badge and a loose spark of its own cell
    ['bar', 100, 300, 30, GOLD, 80],                                  // cell 4: a tall shield
    ['disc', 300, 300, 60, IRON],                                     // cell 5
    ['disc', 450, 380, 1.2, GOLD],                                    // a speck in the unused sixth cell
  ]);
  const { pieces, report } = await cutBadgeSheet(await png(px, W, H), { cols: 3, keys: ['a', 'b', 'c', 'd', 'e'] });
  assert.equal(report.alpha, 'key');
  assert.deepEqual(report.key, MAGENTA);
  assert.equal(pieces.length, 5);
  assert.deepEqual(pieces.map(p => p.key), ['a', 'b', 'c', 'd', 'e']);
  assert.equal(report.cells[2].pieces, 2, 'the loose spark belongs to its badge');
  for (const p of pieces) {
    assert.equal(p.buf.length, BADGE.w * BADGE.h * 4);
    let minX = BADGE.w, maxX = -1, minY = BADGE.h, maxY = -1, pink = 0;
    for (let y = 0; y < BADGE.h; y++) for (let x = 0; x < BADGE.w; x++) {
      const i = (y * BADGE.w + x) * 4, a = p.buf[i + 3];
      if (!a) continue;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
      // no magenta cast: green far under both red and blue on a visible pixel would be key spill
      if (a > 16 && p.buf[i + 1] + 60 < p.buf[i] && p.buf[i + 1] + 60 < p.buf[i + 2]) pink++;
    }
    assert.equal(pink, 0, `${p.key}: key colour left on the edge`);
    assert.ok(minX >= BADGE.margin - 1 && maxX <= BADGE.w - BADGE.margin && minY >= BADGE.margin - 1 && maxY <= BADGE.h - BADGE.margin, `${p.key} keeps the margin`);
    assert.ok(maxY - minY + 1 >= BADGE.h - 2 * BADGE.margin - 2 || maxX - minX + 1 >= BADGE.w - 2 * BADGE.margin - 2, `${p.key} fills the frame on one axis`);
    // the corners of the frame are transparent: the outline is the painting's, not a box
    assert.equal(p.buf[3], 0, `${p.key} top-left corner`);
  }
  // the round badge stays round: transparent just inside its box corner
  const a = pieces[0].buf, cornerA = a[((4) * BADGE.w + 10) * 4 + 3];
  assert.equal(cornerA, 0, 'no drawn box around a round badge');
});

test('a piece that reaches into the next cell stays with its own badge', async () => {
  // cell 1 holds a lance that crosses into cell 2; cell 2's badge and its loose foot-piece span a box that takes in the lance's tip
  const px = sheet(W, H, [['disc', 90, 100, 50, IRON], ['bar', 170, 100, 110, GOLD, 5], ['disc', 400, 100, 40, RED], ['bar', 262, 180, 18, RED, 10]]);
  const { pieces } = await cutBadgeSheet(await png(px, W, H), { cols: 3, keys: ['lance', 'next'] });
  const next = pieces[1].buf;
  let gold = 0;
  for (let i = 0; i < next.length; i += 4) if (next[i + 3] > 128 && next[i + 1] > 120) gold++;
  assert.equal(gold, 0, 'no part of the lance is cut into the next badge');
});

test('two paintings that touch across a grid line are cut apart where they touch', async () => {
  // cell 1 and the cell below it (cell 4) hold discs whose rims meet near the grid line at y 200; cells 2, 3, 5 hold their own discs
  const px = sheet(W, H, [['disc', 100, 108, 92, GOLD], ['disc', 100, 292, 92, RED], ['disc', 300, 100, 60, IRON], ['disc', 500, 100, 60, GOLD], ['disc', 300, 300, 60, IRON]]);
  const { pieces, report } = await cutBadgeSheet(await png(px, W, H), { cols: 3, keys: ['a', 'b', 'c', 'd', 'e'] });
  assert.equal(pieces.length, 5);
  const box = report.cells.map(c => c.box);
  assert.ok(box[0][3] <= 204 && box[3][1] >= 196, `the cut falls where the discs touch: ${JSON.stringify([box[0], box[3]])}`);
  // the upper badge is gold, the lower red: no red in the upper cut, no gold in the lower
  const share = (buf, test) => { let n = 0, all = 0; for (let i = 0; i < buf.length; i += 4) if (buf[i + 3] > 200) { all++; if (test(buf, i)) n++; } return n / all; };
  assert.ok(share(pieces[0].buf, (b, i) => b[i] > 150 && b[i + 1] < 60) < 0.02, 'no red in the upper badge');
  assert.ok(share(pieces[3].buf, (b, i) => b[i + 1] > 130) < 0.02, 'no gold in the lower badge');
});

test('a sheet with its own alpha keeps that alpha, and the matte residue is cleared', async () => {
  const px = sheet(W, H, [['disc', 100, 100, 70, GOLD], ['disc', 300, 100, 60, IRON]], null);
  for (let i = 0; i < 40; i++) { const k = ((390 * W) + 10 + i) * 4; px[k] = 255; px[k + 1] = 200; px[k + 3] = 4; }   // residue at alpha 4
  const k = keySheet(px, W, H);
  assert.equal(k.alpha, 'sheet');
  assert.equal(k.px[((390 * W) + 20) * 4 + 3], 0);
  const { pieces, report } = await cutBadgeSheet(await png(px, W, H), { cols: 3, keys: ['a', 'b'] });
  assert.equal(report.alpha, 'sheet');
  assert.equal(pieces.length, 2);
});

test('an empty cell and a ground that is not one flat colour are refused', async () => {
  const px = sheet(W, H, [['disc', 100, 100, 70, GOLD]]);
  await assert.rejects(cutBadgeSheet(await png(px, W, H), { cols: 3, keys: ['a', 'b'] }), /no painting in cell 2/);
  const noisy = sheet(W, H, [['disc', 100, 100, 70, GOLD]]);
  for (let i = 0; i < W * H; i++) if (i % 3 === 0) { noisy[i * 4] = 20; noisy[i * 4 + 2] = 20; }
  await assert.rejects(cutBadgeSheet(await png(noisy, W, H), { cols: 3, keys: ['a'] }), /not one flat key colour/);
});
